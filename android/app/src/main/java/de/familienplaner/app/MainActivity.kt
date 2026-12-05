package de.familienplaner.app

import android.annotation.SuppressLint
import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.provider.Settings
import android.text.InputType
import android.view.Gravity
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.Toast
import androidx.webkit.WebViewAssetLoader

/**
 * Der Planer: eine Vollbild-Ansicht der Web-Oberfläche, die in der App steckt.
 * Fünfmal schnell auf die Uhr oben links tippen öffnet die Tablet-Einstellungen.
 */
class MainActivity : Activity() {

    private lateinit var web: WebView
    private lateinit var prefs: Prefs
    private val handler = Handler(Looper.getMainLooper())
    private val taps = ArrayDeque<Long>()
    private var fileCallback: ValueCallback<Array<Uri>>? = null
    private var dialogOpen = false

    private val assetLoader by lazy {
        WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
    }

    private val updateLoop = object : Runnable {
        override fun run() {
            Updater.check(this@MainActivity, manual = false)
            handler.postDelayed(this, UPDATE_EVERY_MS)
        }
    }

    private fun startUrl(): String =
        "https://${WebViewAssetLoader.DEFAULT_DOMAIN}/assets/web/index.html" +
            if (prefs.bath) "#bad" else ""

    @SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        prefs = Prefs(this)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        web = WebView(this)
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            @Suppress("DEPRECATION")
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            textZoom = 100
            allowFileAccess = false
            allowContentAccess = true
        }
        web.setBackgroundColor(0xFFF3EBDD.toInt())
        web.webViewClient = PlannerClient()
        web.webChromeClient = PlannerChrome()
        web.addJavascriptInterface(Bridge(), "FPNative")

        // Unsichtbare Fläche über der Uhr für die Tablet-Einstellungen.
        val corner = View(this)
        corner.setOnClickListener { onCornerTap() }

        val root = FrameLayout(this)
        root.addView(web, FrameLayout.LayoutParams(-1, -1))
        val size = (110 * resources.displayMetrics.density).toInt()
        root.addView(corner, FrameLayout.LayoutParams(size * 2, size, Gravity.TOP or Gravity.START))
        setContentView(root)

        if (savedInstanceState == null) web.loadUrl(startUrl()) else web.restoreState(savedInstanceState)
        handler.postDelayed(updateLoop, FIRST_UPDATE_MS)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    override fun onResume() {
        super.onResume()
        hideSystemBars()
        Kiosk.lock(this)
        web.onResume()
    }

    override fun onPause() {
        web.onPause()
        super.onPause()
    }

    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        web.destroy()
        super.onDestroy()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideSystemBars()
    }

    @Deprecated("Zurück-Taste bleibt im Planer")
    override fun onBackPressed() {
        if (web.canGoBack()) web.goBack()
        // Sonst nichts: Der Planer wird nicht mit der Zurück-Taste verlassen.
    }

    private fun hideSystemBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            window.insetsController?.let {
                it.hide(WindowInsets.Type.systemBars())
                it.systemBarsBehavior = WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            }
        } else {
            @Suppress("DEPRECATION")
            window.decorView.systemUiVisibility = (
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY or
                    View.SYSTEM_UI_FLAG_FULLSCREEN or
                    View.SYSTEM_UI_FLAG_HIDE_NAVIGATION or
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE or
                    View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION or
                    View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                )
        }
    }

    // ---------- Tablet-Einstellungen ----------

    private fun onCornerTap() {
        val now = SystemClock.elapsedRealtime()
        taps.addLast(now)
        while (taps.isNotEmpty() && now - taps.first() > 3_000) taps.removeFirst()
        if (taps.size >= 5) {
            taps.clear()
            askPin { showMenu() }
        }
    }

    private fun askPin(onOk: () -> Unit) {
        if (dialogOpen) return
        val input = EditText(this).apply {
            inputType = InputType.TYPE_CLASS_NUMBER or InputType.TYPE_NUMBER_VARIATION_PASSWORD
            hint = "PIN"
        }
        dialogOpen = true
        AlertDialog.Builder(this)
            .setTitle("Tablet-Einstellungen")
            .setMessage("Bitte die Eltern-PIN eingeben.")
            .setView(input)
            .setPositiveButton("OK") { _, _ ->
                if (input.text.toString() == prefs.pin) onOk()
                else toast("Falsche PIN")
            }
            .setNegativeButton("Abbrechen", null)
            .setOnDismissListener { dialogOpen = false; hideSystemBars() }
            .show()
    }

    private fun showMenu() {
        val owner = Kiosk.isOwner(this)
        val status = if (owner) "Sperre ist eingerichtet" else "Sperre ist noch nicht eingerichtet"
        val items = arrayOf(
            "Planer neu laden",
            "Nach Update suchen",
            if (prefs.bath) "Umschalten auf Wand-Tablet" else "Umschalten auf Bad-Tablet",
            "PIN ändern",
            "Planer verlassen (bis zum nächsten Öffnen)",
            "Sperre ganz entfernen (zum Deinstallieren)",
        )
        dialogOpen = true
        AlertDialog.Builder(this)
            .setTitle("Familienplaner ${BuildConfig.VERSION_NAME} · $status")
            .setItems(items) { _, which ->
                when (which) {
                    0 -> web.loadUrl(startUrl())
                    1 -> Updater.check(this, manual = true)
                    2 -> {
                        prefs.bath = !prefs.bath
                        web.loadUrl(startUrl())
                    }
                    3 -> changePin()
                    4 -> leave()
                    5 -> confirmRemove()
                }
            }
            .setNegativeButton("Schließen", null)
            .setOnDismissListener { dialogOpen = false; hideSystemBars() }
            .show()
    }

    private fun changePin() {
        val input = EditText(this).apply {
            inputType = InputType.TYPE_CLASS_NUMBER or InputType.TYPE_NUMBER_VARIATION_PASSWORD
            hint = "Neue PIN, mindestens 4 Ziffern"
        }
        AlertDialog.Builder(this)
            .setTitle("Neue PIN")
            .setView(input)
            .setPositiveButton("Speichern") { _, _ ->
                val pin = input.text.toString()
                if (pin.length >= 4) {
                    prefs.pin = pin
                    toast("PIN geändert")
                } else {
                    toast("Die PIN braucht mindestens 4 Ziffern.")
                }
            }
            .setNegativeButton("Abbrechen", null)
            .setOnDismissListener { hideSystemBars() }
            .show()
    }

    private fun leave() {
        Kiosk.unlock(this)
        toast("Planer entsperrt. Beim nächsten Öffnen ist er wieder gesperrt.")
        startActivity(Intent(Settings.ACTION_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }

    private fun confirmRemove() {
        AlertDialog.Builder(this)
            .setTitle("Sperre ganz entfernen?")
            .setMessage(
                "Danach ist der Planer eine normale App und lässt sich deinstallieren. " +
                    "Zum erneuten Sperren muss er wieder per Computer eingerichtet werden.",
            )
            .setPositiveButton("Entfernen") { _, _ ->
                Kiosk.removeOwner(this)
                toast("Sperre entfernt.")
            }
            .setNegativeButton("Abbrechen", null)
            .setOnDismissListener { hideSystemBars() }
            .show()
    }

    private fun openAlexa() {
        val intent = packageManager.getLaunchIntentForPackage(Kiosk.ALEXA)
        if (intent == null) {
            toast("Die Alexa-App ist auf diesem Tablet nicht installiert.")
            return
        }
        try {
            startActivity(intent)
        } catch (e: Exception) {
            toast("Die Alexa-App ließ sich nicht öffnen.")
        }
    }

    private fun toast(text: String) = Toast.makeText(this, text, Toast.LENGTH_LONG).show()

    // ---------- Web-Oberfläche ----------

    /** Schnittstelle für die Web-Oberfläche: window.FPNative */
    inner class Bridge {
        @JavascriptInterface fun version(): String = BuildConfig.VERSION_NAME
        @JavascriptInterface fun device(): String = if (prefs.bath) "bad" else "wand"
        @JavascriptInterface fun openAlexa() = runOnUiThread { this@MainActivity.openAlexa() }
        @JavascriptInterface fun adminMenu() = runOnUiThread { askPin { showMenu() } }
    }

    private inner class PlannerClient : WebViewClient() {
        override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
            assetLoader.shouldInterceptRequest(request.url)

        // Fremde Seiten öffnen sich nicht im Planer.
        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
            request.url.host != WebViewAssetLoader.DEFAULT_DOMAIN

        @Deprecated("Für Android vor 7")
        override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean =
            Uri.parse(url).host != WebViewAssetLoader.DEFAULT_DOMAIN
    }

    private inner class PlannerChrome : WebChromeClient() {
        // Bildauswahl für Profilfotos.
        override fun onShowFileChooser(
            view: WebView,
            callback: ValueCallback<Array<Uri>>,
            params: FileChooserParams,
        ): Boolean {
            fileCallback?.onReceiveValue(null)
            fileCallback = callback
            return try {
                @Suppress("DEPRECATION")
                startActivityForResult(params.createIntent(), REQ_FILE)
                true
            } catch (e: Exception) {
                fileCallback = null
                false
            }
        }
    }

    @Deprecated("Einfachster Weg ohne AndroidX-Activity")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        @Suppress("DEPRECATION")
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == REQ_FILE) {
            fileCallback?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode, data))
            fileCallback = null
        }
    }

    companion object {
        private const val REQ_FILE = 42
        private const val FIRST_UPDATE_MS = 60_000L
        private const val UPDATE_EVERY_MS = 6 * 60 * 60 * 1000L
    }
}
