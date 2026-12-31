package io.github.luvremak.m3r4k1;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(WidgetPlugin.class); // the home-screen widget
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
    }
}
