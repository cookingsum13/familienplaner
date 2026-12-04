package de.familienplaner.app

import android.app.Activity
import android.app.ActivityManager
import android.app.admin.DevicePolicyManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.Build
import android.provider.Settings
import android.util.Log

/**
 * Sperre wie bei Kinderprofilen: Funktioniert nur, wenn die App als
 * Geräte-Besitzer (Device Owner) eingerichtet ist. Ohne das läuft der Planer
 * trotzdem im Vollbild, lässt sich aber verlassen.
 */
object Kiosk {
    const val ALEXA = "com.amazon.dee.app"

    // Apps, die aus dem Planer heraus geöffnet werden dürfen:
    // Alexa und die Bildauswahl für Profilfotos.
    private val ALLOWED_EXTRA = arrayOf(
        ALEXA,
        "com.android.documentsui",
        "com.google.android.documentsui",
        "com.google.android.providers.media.module",
        "com.android.providers.media.module",
        "com.sec.android.gallery3d",
        "com.google.android.apps.photos",
    )

    fun admin(c: Context) = ComponentName(c, AdminReceiver::class.java)

    private fun dpm(c: Context) =
        c.getSystemService(Context.DEVICE_POLICY_SERVICE) as DevicePolicyManager

    fun isOwner(c: Context): Boolean = dpm(c).isDeviceOwnerApp(c.packageName)

    fun isLocked(c: Context): Boolean {
        val am = c.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
        return if (Build.VERSION.SDK_INT >= 23) {
            am.lockTaskModeState != ActivityManager.LOCK_TASK_MODE_NONE
        } else {
            @Suppress("DEPRECATION")
            am.isInLockTaskMode
        }
    }

    /** Richtet Sperre, Startbildschirm und Bildschirm-an beim Laden ein. */
    fun lock(a: Activity) {
        if (!isOwner(a)) return
        val dpm = dpm(a)
        val admin = admin(a)
        try {
            dpm.setLockTaskPackages(admin, arrayOf(a.packageName, *ALLOWED_EXTRA))
            if (Build.VERSION.SDK_INT >= 28) {
                // Home-Taste bleibt, führt aber immer zurück in den Planer.
                dpm.setLockTaskFeatures(admin, DevicePolicyManager.LOCK_TASK_FEATURE_HOME)
            }
            val home = IntentFilter(Intent.ACTION_MAIN).apply {
                addCategory(Intent.CATEGORY_HOME)
                addCategory(Intent.CATEGORY_DEFAULT)
            }
            dpm.addPersistentPreferredActivity(admin, home, ComponentName(a, MainActivity::class.java))
            if (Build.VERSION.SDK_INT >= 23) {
                dpm.setKeyguardDisabled(admin, true)
                dpm.setStatusBarDisabled(admin, true)
            }
            val plugged = BatteryManager.BATTERY_PLUGGED_AC or
                BatteryManager.BATTERY_PLUGGED_USB or
                BatteryManager.BATTERY_PLUGGED_WIRELESS
            dpm.setGlobalSetting(admin, Settings.Global.STAY_ON_WHILE_PLUGGED_IN, plugged.toString())
        } catch (e: Exception) {
            Log.w("FPKiosk", "Richtlinien nicht gesetzt", e)
        }
        if (!isLocked(a)) {
            try {
                a.startLockTask()
            } catch (e: Exception) {
                Log.w("FPKiosk", "Sperre nicht gestartet", e)
            }
        }
    }

    /** Hebt die Sperre auf, bis der Planer das nächste Mal geöffnet wird. */
    fun unlock(a: Activity) {
        try {
            if (isLocked(a)) a.stopLockTask()
        } catch (e: Exception) {
            Log.w("FPKiosk", "Sperre nicht beendet", e)
        }
        if (!isOwner(a)) return
        val dpm = dpm(a)
        val admin = admin(a)
        try {
            dpm.clearPackagePersistentPreferredActivities(admin, a.packageName)
            if (Build.VERSION.SDK_INT >= 23) {
                dpm.setKeyguardDisabled(admin, false)
                dpm.setStatusBarDisabled(admin, false)
            }
        } catch (e: Exception) {
            Log.w("FPKiosk", "Richtlinien nicht zurückgesetzt", e)
        }
    }

    /** Entfernt den Geräte-Besitzer ganz, danach lässt sich die App deinstallieren. */
    fun removeOwner(a: Activity) {
        unlock(a)
        if (isOwner(a)) {
            @Suppress("DEPRECATION")
            dpm(a).clearDeviceOwnerApp(a.packageName)
        }
    }
}
