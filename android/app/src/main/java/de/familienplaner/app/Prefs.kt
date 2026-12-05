package de.familienplaner.app

import android.content.Context

class Prefs(context: Context) {
    private val p = context.getSharedPreferences("familienplaner", Context.MODE_PRIVATE)

    /** PIN für die Tablet-Einstellungen. Bitte nach dem Einrichten ändern. */
    var pin: String
        get() = p.getString("pin", "1234") ?: "1234"
        set(v) = p.edit().putString("pin", v).apply()

    /** true = Bad-Tablet (#bad), false = Wand-Tablet. */
    var bath: Boolean
        get() = p.getBoolean("bath", false)
        set(v) = p.edit().putBoolean("bath", v).apply()
}
