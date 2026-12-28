# M3R4K1 · meraki blues

> *meraki* (μεράκι): to do something with soul, creativity and love, leaving a piece of yourself in it.

A dot-matrix music player for the music you actually own, on **Windows**, **Linux** and your **phone**. Drop in your MP3s and WAVs, give every track its own cover and story, queue things up exactly how you like (even the same song five times in a row), then beam the whole library to your phone by scanning a code.

![M3R4K1 on Windows](build/preview.png)

<p align="center"><img src="build/preview-phone.png" width="300" alt="M3R4K1 on a phone"></p>

---

## Features

**Home**
- Music only: **Made for you** mixes, then a vibe. Every genre in your library gets its own tile (Pop, Rock, Synthwave…), plus *Everything* and *Favorites*
- Recently added albums and your most played songs underneath
- Home never shows sounds, subliminals or anything with a daily goal, so it stays plain if someone looks over your shoulder

**Made for you** (new in 2.4)
- *On repeat*, *Forgotten favourites*, *Your morning sound* and *Your night loops*, rebuilt from what you actually play, on your device only
- Play, shuffle, or save a mix as a normal playlist

**Loops, nights and goals** (new in 2.4)
- **Seamless loop:** a track loops with no gap or click at the seam
- **Loop rules:** right-click the repeat button (or *Loop this…* in a song's menu) for *forever*, *3, 5, 10 or 21 times*, or *30 min* up to *8 hours (all night)*
- **Daily goal:** give a track a goal like 3 listens a day; the Sounds page (Sounds tab on the phone) shows today's goals and your streak
- **Night report:** anything that plays between 22:00 and 07:00 counts as a night, with hours, loops and what played. Last night shows on the Sounds page, every night in **Sounds stats**
- **Sounds stats** (a button on the Sounds page) has your streak, a calendar, the last 14 nights, time with sounds and subliminals, and your journal. The main Stats page is music only and never shows any of it
- **Calendar and journal:** each day shows whether you hit your goals, had a night session or wrote something. Rate how you feel (1–5) and write a note. It all stays on the device and is never sent anywhere, not even to your own devices

**The new phone app** (in testing at [luvremak.github.io/M3R4K1/next](https://luvremak.github.io/M3R4K1/next/))
- Rebuilt from scratch next to the old one, which stays as it is until you switch. It brings over your library the first time and plays your songs from the old app's storage, so nothing is copied twice
- Saves each song, playlist and setting on its own (the old app saved everything as one big record), reads a song's file only when it plays, and opens locked instead of empty if storage can't be read
- Every downloaded file is size-checked and fetched again if it arrived cut short; songs that didn't arrive are listed by name
- Friends & devices: a dropped connection pauses a transfer and it carries on when both are back; a send always ends with a clear message
- Loops, loop rules, the sleep timer and a sound under your music run on the audio itself, so they keep working with the screen off

**Computer 2.5.4**
- Same improved Friends & devices connection as the new phone app: transfers pause and continue instead of failing when the connection drops, every file is size-checked, and a send can never hang. Works with the old phone app too

**Your data stays safe** (2.5.2)
- Every time the phone gets music from the computer over Wi‑Fi, songs that exist only on the phone are copied to the computer first (same song, same playlists). If the phone ever loses its data, getting music from the computer once brings everything back
- The phone app asks Chrome to protect its storage, and shows a *Protect your music* card on Home until that's granted. Chrome only grants it reliably once M3R4K1 is added to the home screen
- Receiving, adding and shrinking songs stop before the phone gets so full that Chrome starts deleting saved website data
- If Chrome ever fails to hand over the saved library when the app opens, M3R4K1 now opens read-only and changes nothing, instead of starting empty and saving that over your music (the cause of the random wipes in 2.5.3 and earlier)
- If the app is open twice (home-screen app and a Chrome tab), the older copy stops saving and reloads, so it can't write old data back
- The phone keeps a second copy of its library info from the day before, and the computer never saves an empty library over a full one

**Two-way sync** (new in 2.5)
- **Pairing is automatic:** the first time your phone gets music from the computer with Send to phone, the two add each other as *my device* (if Friends & devices is on on both). No codes to type. After that they sync on their own whenever both are on
- Your own devices (added in Friends & devices as *my device*) swap plays, favourites, playlists (new, changed and deleted) and music stats whenever both are on. A phone also syncs every time it gets music from the computer over Wi‑Fi
- The newest change wins, per song and per playlist. Playlists keep every song even if one device doesn't have some of them
- Sounds and subliminal stats, nights, daily goals, code names and the journal only sync if you turn on *Also sync Sounds stats and the journal* (off by default)
- Nothing goes to a server, and friends never get any of it. Settings → Privacy → *Sync now* / *Last synced*

**Edit many songs at once** (new in 2.5, computer)
- Select songs (Ctrl/Shift-click), then *Edit* in the bar at the bottom. Change artist, album artist, year, genre, type, favourite, tags (add to all / remove from all), the cover, find-and-replace in titles (like removing "(Official Video)"), or number them 1–N in the order shown. Only what you touch changes

**Automatic backups** (new in 2.5, computer)
- Once a day M3R4K1 saves a copy of your library file (playlists, albums, tags, sections, lyrics, stats, settings) and keeps the last 7. Settings → Library → *Backups…* to restore one, back up now, or open the folder. A restore first backs up the current state, so it can be undone. Music files and covers aren't copied

**Unify covers**
- In an album, *Unify covers* (album page on the computer, or the checkbox in Edit album on both apps) makes every song use the album cover. The songs' own covers are deleted. Nothing changes unless you choose it

**Discreet mode** (new in 2.4)
- Give a song a **code name** in Edit details. With Discreet mode on (for sounds only or everything), M3R4K1 shows the code name, and the real title, artist and cover stay out of the window title, the taskbar, your lock screen and system media controls
- You can also hide **Sounds** from the sidebar (or the phone's tab bar)

**Mini player** (new in 2.4, computer)
- The little window button in the player bar opens a small always-on-top player with the cover, play/pause, skip and a seek bar. Drag it anywhere; it remembers where

**Updates** (new in 2.4, computer)
- Settings → Privacy → *Check now* asks GitHub for the newest version. If there is one, *Update and restart* downloads it and swaps it in (portable .exe and AppImage). It never checks on its own unless you turn that on, and nothing about you is sent

**Sounds**
- A separate place for rain, ocean, café or any ambience files you add. They stay out of your music and loop until you stop them
- Use the Genre field as a category (Rain, Nature…). Any song can be moved to Sounds and back
- **Arrange:** click *Arrange* on the Sounds page (tap it on the phone) to drag sounds into any order. You can add, rename and delete sections, and drag a whole section with its sounds. Sort and Undo are there too. New sounds join the section named after their category, and the layout goes to your phone with the rest of your library

**Your library**
- **Albums & singles:** albums show as folders, followed by the songs that aren't in an album. Also **All songs** and **Genres** tabs
- **Select several songs** with Ctrl/Shift-click (or *Select* on the phone), then play, queue, add to an album or playlist, favorite, move or delete them together
- **No duplicates:** adding a song you already have is skipped; re-uploading an album reuses the songs you already have
- Formats: **MP3, WAV, FLAC, M4A/AAC, OGG and Opus**
- Add songs by dragging them onto the window, or with **Upload album** / **Add songs**
- Reads title, artist, album, year, genre and embedded cover art automatically
- No tags? `Artist - Title.mp3` file names are split for you
- Songs are copied into the app's own folder, so they keep working if you move the originals (you can turn this off)
- **Choose where your music is stored** (Settings → Library → *Where your music is stored*), for example on drive D. M3R4K1 copies everything there, checks every file, switches over, and only then removes the old copies. You can move it back to the default folder any time
- **Find duplicates** (Settings → Library): songs that are in the library twice, as the same file or the same title and artist. You pick which copy stays; its plays, favourite, tags and playlist spots are merged into it
- **From a link:** paste an **Internet Archive** link (archive.org/details/…) to add a whole album or recording (MP3 or FLAC), or a direct link to an audio file. You can also just press Ctrl+V with a link copied. Streaming sites like YouTube or Spotify aren't supported
- Fast with big libraries: thousands of songs open instantly

**Make every track yours**
- Edit title, artist, album, year, genre and a free-text description
- Set a cover image by choosing a file, dropping an image or pasting one from the clipboard
- Swap a track's audio file without losing its details
- Mark favorites ♥

**Albums**
- **Upload album:** pick an album folder (or drag it onto the window) and M3R4K1 builds the album for you:
  - Songs come in track order, read from the tags, with `CD1`/`CD2` sub-folders included.
  - Title, artist, year and genre come from the tags, falling back to the folder name.
  - The cover comes from an image in the folder (`cover.jpg`, `folder.jpg`, `front.png`…) or the art embedded in the songs.
  - You can check and edit everything before saving.
- **Upload album from files:** pick an album's songs instead of a folder
- Each album has its own page: cover, title, artist, year, genre and a description (liner notes, the story behind it)
- Drag songs to change the track order. Songs without their own art show the album cover
- Add or move songs between albums, remove songs from an album, or delete an album (keeping or deleting its songs)
- **Group by album tag:** turn songs you already have into albums in one click

**The queue**
- Add the same song as many times as you want
- Duplicate any queue item, or use *Add to queue several times…* and type a number
- Play next, drag to reorder, shuffle what's coming up, clear upcoming

**Playlists & organizing**
- Name, description and cover for each playlist. Tracks can appear more than once
- **Sections:** add headers inside a playlist (*Warm-up*, *Side A*, *Late night*…), each with an optional note. Play, shuffle, sort, collapse, rename or remove a section on its own
- **Organize** menu:
  - **Sort** by title, artist, album, album track order, genre, year, length, plays or date added. With sections, each section is sorted on its own.
  - **Reverse** the order, or **shuffle the order** so it stays shuffled.
  - **Split into sections** by artist, album, genre, tag, year, decade or month added.
  - **Remove duplicates**, or remove all sections.
  - **Reset** a playlist to the order you added songs in.
- **Undo** any of these (up to 15 steps back)
- **Smart playlists:** build one from rules, such as *Tag is chill*, *Genre contains pop*, *Plays more than 5* or *Added in the last 30 days*. Match all rules or any of them, pick an order (including a random mix you can re-roll) and an optional limit. It updates by itself as your library changes, and **Freeze** turns it into a normal playlist
- **Tags:** make your own coloured labels (chill, gym, rainy day…) and give a song as many as you like. Every tag gets its own page, a tile in *Library → Tags*, and can become a smart playlist in one click. Search finds songs by tag too
- **Group by** in *All songs*: show your songs in groups by artist, album, genre, tag, year, decade or month added

**Arrange your library**
- On *Library → Albums & singles*, click **Arrange** (tap it on the phone) and drag albums and singles into any order
- Make your own sections (*Summer*, *Old favourites*, *For the gym*…), rename or delete them, and drag a whole section with everything in it
- **Sort…** inside every section by name, artist, year or plays, or make sections automatically by artist, genre, decade or year. **Undo** goes back up to 15 steps, and you can always return to Albums / Singles
- Outside Arrange mode, each section can be played, shuffled or collapsed. New albums and singles show up at the top of their section
- The layout goes to your phone with the rest of your library

**Artists & filters**
- *Library → Artists*: every artist gets a tile and a page with their albums and their songs, most played first. "A feat. B" and "A, B" count for both artists
- From an artist's page, play, shuffle, queue, or make a smart playlist that follows the artist
- Right-click (or ⋯) any song and choose **Go to artist**
- *All songs* has a **Filter**: show only one artist, album, tag or genre. It works together with search, sort and group by

**Drag and drop everywhere**
- Pick up any song (or a whole selection) and a **dock** pops up: drop it on *Queue*, *Play next*, *Favorite*, any tag, any playlist, *New tag* or *New playlist*
- Drag songs into and out of sections; drag a **section header** to move the whole section with its songs
- Drag songs onto a playlist, *Queue* or *Favorites* in the sidebar, and drag playlists in the sidebar to reorder them
- Drag the queue and album track order, drop files, folders, album folders, cover images and library files onto the window
- **On the phone:** hold a song for a moment, then drag it onto the dock. Hold without moving to open its menu instead. Use the ⠿ handle to rearrange playlists, sections, albums and the queue

**Playback**
- Shuffle, repeat all and repeat one
- Keyboard media keys work
- Picks up where you left off, same song, same second
- **Equalizer** (the sliders button in the player bar): 10 bands, presets (Bass boost, Deep bass, Treble, Vocal, Pop, Rock, Electronic, Acoustic, Loudness, Night) and a separate **bass boost**. Your own tweaks are kept as *Custom*

**Lyrics**
- Put `song.lrc` next to `song.mp3` before adding it and the lyrics come along. Lyrics built into the file are read too
- Or paste them, or load an .lrc file, in a song's edit window (right-click → *Add lyrics…*)
- **L** (or *Lyrics* in the Now playing panel) opens a big lyrics view: with timed .lrc lyrics the current line lights up in your accent colour and scrolls along; click any line to jump there
- Lyrics go to your phone too, where they show in Now Playing

**Stats**
- *Stats* in the sidebar (More → *Your stats* on the phone), music only: hours listened, top songs, artists, albums and genres, your busiest hour, and dot charts by month and by hour of the day
- Pick this month, last month, this year, earlier years or all time. Sounds are counted separately
- Counting starts with this version

**Look**
- Dot-matrix design with five themes: **Dark, OLED black, Warm grey, Light and Cream**
- Accent colour: pick a dot, or slide to **any colour** you like
- **Colour from the cover:** the accent follows the cover of the song that's playing (can be turned off)
- **Dot font:** Light, Regular, Bold or Square dots
- **Visualizers** (Settings → Appearance), each one on or off on its own, as many as you like:
  - **Pulsing cover:** the little cover in the player bar turns into dots that pulse with the beat
  - **Date tile:** shows dancing bars while music plays, and the date again on pause
  - **Song that is playing:** its number in lists turns into tiny bars
  - **Playlist you are playing:** tiny bars next to it in the sidebar
  - **Glyph light strips:** dots along the panel edges light up with the music
  - **Behind the lyrics:** a soft field of dots breathes behind them
  - **Taskbar icon:** shows tiny bars while music plays, even with the window minimised (a small badge on Windows)
- **Glyph mode:** press **G** (or the wave button on the Now playing panel) and the whole screen becomes dots dancing to the music, as **Bars**, a **Ring** around the cover or a **Wave**, with the song and a clock. *Full screen* fills the monitor; Esc leaves
- Now-playing panel with a dot-ring timer, play counter and the track's story

**On your phone**
- The same library, albums, queue (duplicates included), playlists (with sections), smart playlists, tags, covers and descriptions
- All the organizing tools work on the phone too: sections, Organize, smart playlists, tags, group by, and hold-and-drag
- **Sleep timer** (Now Playing or More): stop after 15–90 minutes or at the end of the song, with a 20-second fade-out
- **Sound under your music:** play rain or any sound quietly under your songs, with its own volume slider. It loops with no gap (two copies cross-fade) and pauses when your music pauses
- **Storage page** (More → See what's using space): how much space is used, your biggest songs, and which are *on computer* (safe to remove) or *only here*, plus biggest albums and songs not played in 3 months
- **Phone-size copies** (new in 2.5, on the Storage page): shrink songs to Opus right on the phone (Small 96 kbps, Phone size 128 kbps, Rich 160 kbps). A 4-minute 320 kbps MP3 goes from about 9.6 MB to about 3.8 MB, a FLAC from about 25–30 MB to the same 3.8 MB. Nothing is uploaded anywhere. Songs from the computer keep their full-quality original there; for songs that are only on the phone, shrinking replaces the only copy. Turn on *Shrink new songs automatically* to shrink everything that arrives
- **Download my library:** when you scan the code with your phone's camera, the page that opens has a big *Download my library* button. Chrome downloads everything as one file like any normal download, which is more reliable than sending straight into the app. Then open the file and choose **Share → M3R4K1**, or use *Receive → Import library file*
- **Share → M3R4K1:** once the app is installed, it shows up when you share a `.m3r4k1` file from Telegram, Files or Downloads, and imports it straight away
- **Back up this phone** (More): saves every song, cover, playlist, album, tag and layout into one `.m3r4k1` file in Downloads, or shares it (Drive, Telegram…). Import it on the computer (*Import library file*) or on another phone
- Upload an album straight from the phone: pick its songs and the order, title and cover come from their tags
- Edit songs and covers, make playlists, add MP3s already on the phone
- Plays offline and in the background, with lock-screen controls
- Equalizer with presets and bass boost, Glyph mode (full-screen dot visualizer that keeps the screen on), and lyrics in a card under the cover that follow the song, with a full-screen view
- Installs to your home screen like a normal app (Android and iPhone)

## Friends & devices: send music with a code

**Privacy first:** Friends & devices is **off** until you turn it on. While it's off, M3R4K1 connects to nothing at all, and you can still send music privately as a file (USB stick, Bluetooth, Quick Share, Signal). When it's on, your device talks to public Nostr relays so contacts can find you: they never see your music, names or files, but like any server they see your IP address and when you're online. Turn it off anytime in Send (computer) or Friends & devices (phone).

Every M3R4K1 (computer or phone) has its own code, like `K7QX-4PDZ`. Add someone once, and from then on sending music is one click: no accounts, no server, no Wi-Fi setup.

**Add someone (once):**
1. Computer: click **Send** in the sidebar → **Add someone**. Phone: **More → Friends & devices → Add someone**.
2. Type their code, or on the phone tap **Scan their code** and point it at their screen. Tick **This is my own device** if it's your phone or your other computer.
3. They see a request and tap **Accept**. M3R4K1 has to be open on both, and both need internet.

**Send:** right-click a song, a selection, an album or a playlist → **Send to…** (phone: ⋯ → **Send to…**, or the send button on a playlist or album). Pick who. A friend sees "Maks wants to send you music" and taps Accept; your own devices take it straight away.

**Get from your own device:** in the Send window (phone: ⋯ next to it), **Get…** shows what's on your other device. Tick *Everything new*, or some playlists and albums.

**If they're offline**, the button becomes **Send as file**: you get one `.m3r4k1` file to send on Telegram, Quick Share or anything else, and they open it with M3R4K1.

How it works: the two devices find each other through public Nostr relays (using [Trystero](https://github.com/dmotz/trystero)), then the music goes straight from one device to the other over an encrypted WebRTC connection. Only the short "here I am" message touches the relays. Pairing creates a secret that only your two devices know. On most home and office internet this connects directly; some mobile networks block direct connections, and then **Send as file** is the way. On Windows, if a firewall prompt asks whether M3R4K1 can use the network, allow it.

## Getting your library onto your phone (same Wi-Fi, the old way)

![Send to phone](build/preview-send.png)

**Over Wi-Fi (Android, Chrome):**
1. On the computer, click **Send** in the sidebar, then **Old way: phone on the same Wi-Fi**. A dotted QR code appears.
2. Point your phone's normal **camera app** (or Google Lens) at it and open the link. A M3R4K1 page from your computer opens in Chrome.
3. Tap **Receive on this phone**. The M3R4K1 app opens in a new tab and songs, albums, covers, descriptions and playlists copy over. Keep both screens open until it says done.

The first time, that page asks for your phone app's link (e.g. `your-name.github.io/m3r4k1`) once. Both devices need to be on the same Wi-Fi (not a guest network).

**If nothing happens on the phone,** your computer's firewall is almost always the cause:
- **Windows:** click **Fix firewall** in that window once (it asks for admin rights).
- **Linux:** see *Phone can't connect* below.

Sending again later only copies what's new or changed.

**With a file (iPhone, no Wi-Fi, or another computer):**
1. In the Send window, click **Save as a file** (or Settings → Library → Export library file). You get one `.m3r4k1` file with every song, album, cover, description and playlist.
2. Move it where you need it (Quick Share, USB stick, Telegram, Google Drive…).
3. Import it:
   - **Phone:** tap **Receive → Import library file** and pick it.
   - **Another computer (Windows or Linux):** drag the file onto the M3R4K1 window, or go to **Settings → Library → Import library file**.

Importing only adds what's missing. Songs already in that library are skipped and nothing gets overwritten, so it's safe to import the same file twice. The export file is also a handy backup.

## Keyboard shortcuts (Windows)

| Keys | Action |
|---|---|
| `Space` | Play / pause |
| `Ctrl` + `→` / `←` | Next / previous track |
| `→` / `←` | Skip 5 seconds forward / back |
| `Ctrl` + `↑` / `↓` | Volume up / down |
| `M` | Mute |
| `Q` | Open the queue |
| `L` | Lyrics |
| `G` | Glyph mode (full-screen visualizer) |
| `Ctrl` + `O` | Add music |
| `Ctrl` + `F` | Search |

Right-click any song for everything else.

## Running it

### Windows
Download `M3R4K1-Portable-<version>.exe` from the Releases page and double-click it. Nothing to install.

The exe isn't code-signed, so Windows SmartScreen may show *"Windows protected your PC"* the first time. Click **More info → Run anyway**.

Your library, covers and settings live in `%APPDATA%\M3R4K1`. If you used the earlier *Tunebox* build, your library is copied over automatically on first launch.

### Linux (Bazzite, Fedora, SteamOS, Ubuntu, Arch…)
Download `M3R4K1-<version>-x86_64.AppImage`. It's one file and nothing gets installed into the system, so it works on immutable systems like Bazzite.

1. Make it runnable: right-click the file → **Properties → Permissions** → tick **Is executable** (or run `chmod +x M3R4K1-*.AppImage`).
2. Double-click it.

To get it in your app menu with an icon, open **Gear Lever** (comes with Bazzite) and drop the AppImage onto it. It moves the file to `~/AppImages` and creates the menu entry.

The AppImage uses the new static runtime, so it doesn't need the old `libfuse2` library that Fedora Atomic is removing. If an AppImage ever refuses to start, run it with `--appimage-extract-and-run`, or use the `M3R4K1-<version>-x64.tar.gz` build instead: unpack it anywhere and run `./m3r4k1`.

Your library lives in `~/.config/M3R4K1`.

**Phone can't connect (Send to phone):** Bazzite and Fedora use firewalld. If the phone can't reach your computer, open M3R4K1's ports once:
```bash
sudo firewall-cmd --permanent --add-port=47321-47330/tcp && sudo firewall-cmd --reload
```

### Phone (one-time setup with GitHub Pages)
The phone app is the `docs/` folder: a web app that installs to your home screen. It needs to be hosted on HTTPS once. GitHub Pages does that for free:

1. Push this repository to GitHub.
2. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, then pick **main** and **/docs**, and save.
3. After a minute your phone app is live at `https://YOUR-NAME.github.io/m3r4k1/`.
4. Open that link on your phone:
   - **Android (Chrome):** menu ⋮ → **Install app** (or **Add to Home screen**)
   - **iPhone (Safari):** Share → **Add to Home Screen**

Optional: paste that link into the desktop app under **Settings → Phone → Phone app address**. Then scanning the Send to phone code with the phone's normal camera opens the app and starts the transfer straight away.

Your music on the phone is stored inside the app on your phone, not online. Nothing is uploaded anywhere: the transfer goes directly from your computer to your phone over your own Wi-Fi.

## Building from source

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm start          # run in development
npm run dist       # build the Windows portable exe + installer into dist/
npm run dist:linux # build the Linux AppImage + tar.gz into dist/
```

The phone app in `docs/` needs no build step. To try it locally, serve the folder (for example `npx serve docs`) and open it on `http://localhost`. When you change it, bump `CACHE` in `docs/sw.js` so installed phones pick up the new version.

Built with Electron, [music-metadata](https://github.com/borewit/music-metadata), [node-qrcode](https://github.com/soldair/node-qrcode) and [Trystero](https://github.com/dmotz/trystero). `renderer/vendor/trystero.js` and `docs/vendor/trystero.js` are a bundle of Trystero 0.27 (`npx esbuild entry.mjs --bundle --format=iife --global-name=Trystero`); `renderer/p2p.js` and `docs/p2p.js` are the same file.

## Credits

- Dot-matrix type: [Doto](https://github.com/oliverlalan/Doto) by Oliver Lalan (SIL Open Font License)
- Labels: [Space Mono](https://github.com/googlefonts/spacemono) by Colophon Foundry (SIL Open Font License)
- QR scanning on the phone: [jsQR](https://github.com/cozmo/jsQR) (Apache License 2.0)
- Direct connections: [Trystero](https://github.com/dmotz/trystero) by Dan Motzenbecker (MIT)
- Tag reading on the phone: [jsmediatags](https://github.com/aadsm/jsmediatags) (BSD 3-Clause)
- Design inspired by the dot-matrix aesthetic of Nothing OS. M3R4K1 is an independent project and isn't affiliated with Nothing.
