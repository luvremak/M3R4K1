// Bundled into www/next/js/capnative.js for the Android app only (esbuild, see build-www.sh)
import { Capacitor } from '@capacitor/core';
import { Filesystem } from '@capacitor/filesystem';
import { App } from '@capacitor/app';
import { MediaSession } from '@capgo/capacitor-media-session';
import { Share } from '@capacitor/share';
import { registerPlugin } from '@capacitor/core';
const M3Widget = registerPlugin('M3Widget');
window.M3Native = { Capacitor, Filesystem, App, MediaSession, Share, M3Widget };
