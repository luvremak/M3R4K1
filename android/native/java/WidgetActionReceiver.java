package io.github.luvremak.m3r4k1;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

// A widget button was tapped: tell the app. If the app isn't running, open it.
public class WidgetActionReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        String a = intent.getStringExtra("action");
        if (a == null) return;
        if (WidgetPlugin.send(a)) return;
        try {
            Intent open = new Intent(c, MainActivity.class);
            open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            c.startActivity(open);
        } catch (Throwable ignored) { }
    }
}
