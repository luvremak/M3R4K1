package io.github.luvremak.m3r4k1;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.widget.RemoteViews;

// The home-screen widget: cover, title, artist, and previous / play-pause / next.
public class PlayerWidget extends AppWidgetProvider {
    static final String PREFS = "m3widget";
    static final String ACTION = "io.github.luvremak.m3r4k1.WIDGET_ACTION";

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) m.updateAppWidget(id, build(c));
    }

    static void refreshAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, PlayerWidget.class));
        if (ids != null && ids.length > 0) m.updateAppWidget(ids, build(c));
    }

    static Bitmap cover(String path) {
        if (path == null || path.isEmpty()) return null;
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            BitmapFactory.decodeFile(path, o);
            int s = 1;
            while (o.outWidth / (s * 2) >= 240 && o.outHeight / (s * 2) >= 240) s *= 2;
            BitmapFactory.Options o2 = new BitmapFactory.Options();
            o2.inSampleSize = s;
            Bitmap b = BitmapFactory.decodeFile(path, o2);
            if (b == null) return null;
            if (b.getWidth() > 320 || b.getHeight() > 320) {
                float k = 320f / Math.max(b.getWidth(), b.getHeight());
                b = Bitmap.createScaledBitmap(b, Math.round(b.getWidth() * k), Math.round(b.getHeight() * k), true);
            }
            return b;
        } catch (Throwable t) {
            return null;
        }
    }

    static RemoteViews build(Context c) {
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.m3_widget);
        String title = p.getString("title", "");
        boolean has = title != null && !title.isEmpty();
        v.setTextViewText(R.id.w_title, has ? title : "M3R4K1");
        v.setTextViewText(R.id.w_artist, has ? p.getString("artist", "") : "Tap to open");
        v.setImageViewResource(R.id.w_play, p.getBoolean("playing", false) ? R.drawable.m3w_pause : R.drawable.m3w_play);
        Bitmap b = cover(p.getString("cover", ""));
        if (b != null) v.setImageViewBitmap(R.id.w_cover, b);
        else v.setImageViewResource(R.id.w_cover, R.mipmap.ic_launcher);

        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent openPi = PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        v.setOnClickPendingIntent(R.id.w_root, openPi);
        v.setOnClickPendingIntent(R.id.w_text, openPi);
        v.setOnClickPendingIntent(R.id.w_cover, openPi);
        v.setOnClickPendingIntent(R.id.w_play, action(c, "play", 1));
        v.setOnClickPendingIntent(R.id.w_prev, action(c, "prev", 2));
        v.setOnClickPendingIntent(R.id.w_next, action(c, "next", 3));
        return v;
    }

    static PendingIntent action(Context c, String a, int code) {
        Intent i = new Intent(c, WidgetActionReceiver.class);
        i.setAction(ACTION);
        i.putExtra("action", a);
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }
}
