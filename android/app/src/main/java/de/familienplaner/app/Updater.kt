package de.familienplaner.app

import android.app.Activity
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInstaller
import android.os.Build
import android.util.Log
import android.widget.Toast
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

/**
 * Holt neue Versionen von den GitHub-Releases des Repositorys.
 * Als Geräte-Besitzer installiert Android das Update ohne Rückfrage.
 */
object Updater {
    const val TAG = "FPUpdate"
    @Volatile private var running = false

    fun check(a: Activity, manual: Boolean) {
        if (running) return
        running = true
        thread(name = "update-check") {
            try {
                val json = JSONObject(
                    get("https://api.github.com/repos/${BuildConfig.UPDATE_REPO}/releases/latest"),
                )
                val code = json.getString("tag_name").substringAfterLast('-').toIntOrNull()
                if (code == null || code <= BuildConfig.VERSION_CODE) {
                    if (manual) toast(a, "Der Planer ist aktuell (Version ${BuildConfig.VERSION_NAME}).")
                    return@thread
                }
                val assets = json.getJSONArray("assets")
                var apkUrl: String? = null
                for (i in 0 until assets.length()) {
                    val asset = assets.getJSONObject(i)
                    if (asset.getString("name").endsWith(".apk")) {
                        apkUrl = asset.getString("browser_download_url")
                    }
                }
                if (apkUrl == null) {
                    if (manual) toast(a, "In der neuen Version fehlt die App-Datei.")
                    return@thread
                }
                if (manual) toast(a, "Lade Version 1.0.$code …")
                val file = File(a.cacheDir, "update.apk")
                download(apkUrl, file)
                install(a, file)
            } catch (e: Exception) {
                Log.w(TAG, "Update-Prüfung fehlgeschlagen", e)
                if (manual) toast(a, "Update hat nicht geklappt: ${e.message}")
            } finally {
                running = false
            }
        }
    }

    private fun open(url: String): HttpURLConnection {
        val c = URL(url).openConnection() as HttpURLConnection
        c.connectTimeout = 15_000
        c.readTimeout = 60_000
        c.setRequestProperty("User-Agent", "Familienplaner-App")
        c.setRequestProperty("Accept", "application/vnd.github+json, application/octet-stream")
        if (c.responseCode !in 200..299) throw IllegalStateException("HTTP ${c.responseCode}")
        return c
    }

    private fun get(url: String): String =
        open(url).inputStream.bufferedReader().use { it.readText() }

    private fun download(url: String, file: File) {
        open(url).inputStream.use { input ->
            file.outputStream().use { output -> input.copyTo(output) }
        }
    }

    private fun install(context: Context, file: File) {
        val installer = context.packageManager.packageInstaller
        val params = PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL)
        params.setAppPackageName(context.packageName)
        val sessionId = installer.createSession(params)
        val session = installer.openSession(sessionId)
        try {
            session.openWrite("update.apk", 0, file.length()).use { out ->
                file.inputStream().use { it.copyTo(out) }
                session.fsync(out)
            }
            var flags = PendingIntent.FLAG_UPDATE_CURRENT
            if (Build.VERSION.SDK_INT >= 31) flags = flags or PendingIntent.FLAG_MUTABLE
            val pending = PendingIntent.getBroadcast(
                context,
                sessionId,
                Intent(context, InstallReceiver::class.java).setPackage(context.packageName),
                flags,
            )
            session.commit(pending.intentSender)
        } finally {
            session.close()
        }
    }

    private fun toast(a: Activity, text: String) {
        a.runOnUiThread { Toast.makeText(a, text, Toast.LENGTH_LONG).show() }
    }
}
