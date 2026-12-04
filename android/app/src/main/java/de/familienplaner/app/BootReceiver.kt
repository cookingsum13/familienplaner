package de.familienplaner.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

/** Startet den Planer nach einem Neustart und nach einem Update. */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val start = Intent(context, MainActivity::class.java)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        try {
            context.startActivity(start)
        } catch (_: Exception) {
            // Als Startbildschirm kommt der Planer ohnehin von selbst.
        }
    }
}
