package com.fluentbridge.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.widget.RemoteViews;

public class FluentBridgeWidgetProvider extends AppWidgetProvider {

    private static final String PREFS_NAME = "CapacitorStorage";
    private static final String KEY_STREAK = "fb_widget_streak";
    private static final String KEY_NEXT_CLASS = "fb_widget_next_class";

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String streakRaw = prefs.getString(KEY_STREAK, "0");
        String nextClassRaw = prefs.getString(KEY_NEXT_CLASS, "");

        String streakText = "Ofensiva: " + (streakRaw != null && !streakRaw.isEmpty() ? streakRaw : "0") + " dias";
        String nextClassText = (nextClassRaw != null && !nextClassRaw.trim().isEmpty())
            ? "Próxima aula: " + nextClassRaw.trim()
            : "Pronto para praticar hoje";

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_fluentbridge);
        views.setTextViewText(R.id.widget_title, "FluentBridge");
        views.setTextViewText(R.id.widget_streak, streakText);
        views.setTextViewText(R.id.widget_next_class, nextClassText);

        Intent intent = new Intent(context, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pendingIntent = PendingIntent.getActivity(context, 0, intent, flags);
        views.setOnClickPendingIntent(R.id.widget_open_btn, pendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }
}
