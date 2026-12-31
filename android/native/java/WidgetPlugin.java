package io.github.luvremak.m3r4k1;

import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// The app tells the home-screen widget what's playing; the widget's buttons come back here as "action" events.
@CapacitorPlugin(name = "M3Widget")
public class WidgetPlugin extends Plugin {
    static WidgetPlugin instance;

    @Override
    public void load() { instance = this; }

    @Override
    protected void handleOnDestroy() { if (instance == this) instance = null; }

    @PluginMethod
    public void update(PluginCall call) {
        SharedPreferences p = getContext().getSharedPreferences(PlayerWidget.PREFS, Context.MODE_PRIVATE);
        p.edit()
            .putString("title", call.getString("title", ""))
            .putString("artist", call.getString("artist", ""))
            .putBoolean("playing", Boolean.TRUE.equals(call.getBoolean("playing", false)))
            .putString("cover", call.getString("cover", ""))
            .apply();
        PlayerWidget.refreshAll(getContext());
        call.resolve();
    }

    static boolean send(String action) {
        WidgetPlugin p = instance;
        if (p == null || p.getBridge() == null) return false;
        JSObject o = new JSObject();
        o.put("action", action);
        p.notifyListeners("action", o, true);
        return true;
    }
}
