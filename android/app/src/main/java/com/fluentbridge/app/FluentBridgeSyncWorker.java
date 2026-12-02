package com.fluentbridge.app;

import android.content.Context;
import android.content.SharedPreferences;
import androidx.annotation.NonNull;
import androidx.work.Worker;
import androidx.work.WorkerParameters;
import java.net.HttpURLConnection;
import java.net.URL;

public class FluentBridgeSyncWorker extends Worker {

    private static final String HEALTH_URL = "https://fluentbridge-api.silaswf.workers.dev/api/health";
    private static final String PREFS_NAME = "CapacitorStorage";
    private static final String KEY_LAST_SYNC = "fb_bg_sync_last_at";

    public FluentBridgeSyncWorker(@NonNull Context context, @NonNull WorkerParameters workerParams) {
        super(context, workerParams);
    }

    @NonNull
    @Override
    public Result doWork() {
        HttpURLConnection connection = null;
        try {
            URL url = new URL(HEALTH_URL);
            connection = (HttpURLConnection) url.openConnection();
            connection.setRequestMethod("GET");
            connection.setConnectTimeout(10000);
            connection.setReadTimeout(10000);

            int code = connection.getResponseCode();
            if (code >= 200 && code < 400) {
                SharedPreferences prefs = getApplicationContext()
                    .getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
                prefs.edit()
                    .putString(KEY_LAST_SYNC, String.valueOf(System.currentTimeMillis()))
                    .apply();
                return Result.success();
            }
            return Result.retry();
        } catch (Exception e) {
            return Result.retry();
        } finally {
            if (connection != null) {
                connection.disconnect();
            }
        }
    }
}
