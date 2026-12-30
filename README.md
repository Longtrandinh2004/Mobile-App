<<<<<<< HEAD
# 3IN1 – Mobile App

**3IN1** is an Expo (React Native) application that brings three everyday needs—**reading news**, **watching videos**, and **listening to music**—into a single app powered by web platforms (BBC News, YouTube, Spotify, and more).

> **Current Status:** Phase 1 (Frontend with static data & local `AsyncStorage` recents) is implemented. Backend API and real account authentication are planned for Phases 2–3. See [`docs/frontend-screen-split/TASKS.md`](docs/frontend-screen-split/TASKS.md) for the full roadmap.

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** (LTS version recommended) and **npm**
- **Git** (optional, for cloning/version control)
- One of the following to run the app:
  - A modern **web browser** (fastest way to preview)
  - **Expo Go** app on your Android or iOS phone (same Wi-Fi as your computer)
  - **Android Studio** (Android emulator) or **Xcode** (iOS simulator on macOS)

---

## Getting Started

All Expo commands must be run inside the **`MyReactNativeApp/`** folder.

### 1. Move into the app directory

```bash
cd MyReactNativeApp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npx expo start
```

After Metro Bundler starts, choose where to open the app:

| Platform | How to open |
| --- | --- |
| **Web browser** | Press `w` in the terminal (or run `npm run web`) |
| **Android Emulator** | Press `a` in the terminal (or run `npm run android`) |
| **iOS Simulator (macOS)** | Press `i` in the terminal (or run `npm run ios`) |
| **Physical phone** | Scan the QR code shown in the terminal using **Expo Go** |

> **Note:** On **web**, clicking a platform opens its official website in a new browser tab (since `react-native-webview` only runs on native mobile). On **Android/iOS**, it opens inside the in-app WebView screen (`/player`).

---

## Useful Commands

Run these from inside `MyReactNativeApp/`:

```bash
# Type-check with TypeScript (note: example/ is a leftover starter folder)
npx tsc --noEmit

# Lint app source code
npx eslint src

# Install SDK-compatible Expo packages (always prefer this over npm install <pkg>)
npx expo install <package-name>

# Diagnose dependency/config issues
npx expo-doctor

# Verify web production bundle
npx expo export --platform web
```

---

## Project Structure

```text
Mobile-App/
├── README.md                          # This guide
├── SCREEN_SPLIT_SETUP.md              # Screen-splitting notes
├── docs/
│   └── frontend-screen-split/
│       ├── README.md                  # Frontend screen split plan
│       └── TASKS.md                   # Phased task checklist (Vietnamese)
├── .agents/
│   └── skills/fix-rn-overflow/        # Layout overflow & scrolling checklist
└── MyReactNativeApp/                  # Expo Router application (SDK 58)
    ├── app.json                       # Expo app configuration
    ├── eas.json                       # EAS Build configuration
    ├── package.json                   # Dependencies & scripts
    ├── tsconfig.json                  # TypeScript config (paths: @/* -> ./src/*)
    ├── assets/                        # App icons, splash screen, Spotify logo
    ├── example/                       # Unused Expo starter reference files
    └── src/
        ├── app/                       # Expo Router routes ONLY (file-based routing)
        │   ├── _layout.tsx            # Root layout (fonts, SplashScreen, providers, Stack)
        │   ├── (tabs)/
        │   │   ├── _layout.tsx        # Tab navigator wrapper (custom BottomNav used)
        │   │   ├── index.tsx          # Home screen (/)
        │   │   └── about.tsx          # Legacy unused tab route (hidden)
        │   ├── platforms/
        │   │   └── index.tsx          # Platform directory with category filters (/platforms)
        │   ├── bbc.tsx                # BBC News detail screen (/bbc)
        │   ├── youtube.tsx            # YouTube detail screen (/youtube)
        │   ├── spotify.tsx            # Spotify detail screen (/spotify)
        │   ├── login.tsx              # Login screen (/login)
        │   ├── signup.tsx             # Sign up screen (/signup)
        │   ├── player.tsx             # In-app WebView player (/player)
        │   └── info_screen.tsx        # Legacy redirect -> /spotify
        ├── components/                # Reusable UI components
        │   ├── BottomNav.tsx          # Bottom navigation (Home / Platforms)
        │   ├── CategoryCard.tsx       # Cream category cards on Home
        │   ├── FormField.tsx          # Input field with error state & password eye toggle
        │   ├── Header.tsx             # Top bar ('brand' & 'back' variants)
        │   ├── OutlineButton.tsx      # Secondary outlined pill button
        │   ├── PlatformDetailScreen.tsx # Shared layout for BBC, YouTube & Spotify
        │   ├── PlatformTile.tsx       # Rounded white logo tile (48 / 64 / 76)
        │   ├── PrimaryButton.tsx      # Primary orange pill button
        │   ├── QuickLinks.tsx         # Direct shortcut rows on detail screens
        │   └── StepsCard.tsx          # Numbered guide card on detail screens
        ├── context/
        │   └── RecentsContext.tsx     # Local "Recently Opened" state (AsyncStorage, max 3)
        ├── data/
        │   └── platforms.ts           # Static catalog of 9 platforms, categories, steps & links
        ├── theme/
        │   ├── colors.ts              # App color palette
        │   └── spacing.ts             # Spacing, radii, min touch targets & font names
        └── utils/
            └── openPlatform.ts        # Opens external URL in new tab (web) or /player (native)
```

---

## Screen & Route Map

| Screen | Route file | URL | Notes |
| --- | --- | --- | --- |
| Home | `src/app/(tabs)/index.tsx` | `/` | 3 category cards, recently opened (local), link to all platforms |
| Platforms | `src/app/platforms/index.tsx` | `/platforms` | Filter by All / News / Video / Music |
| BBC News | `src/app/bbc.tsx` | `/bbc` | Uses `PlatformDetailScreen` |
| YouTube | `src/app/youtube.tsx` | `/youtube` | Uses `PlatformDetailScreen` |
| Spotify | `src/app/spotify.tsx` | `/spotify` | Uses `PlatformDetailScreen` |
| Login | `src/app/login.tsx` | `/login` | Client-side validation (API planned in Phase 3) |
| Sign up | `src/app/signup.tsx` | `/signup` | Client-side validation (API planned in Phase 3) |
| Web Player | `src/app/player.tsx` | `/player` | Native WebView (`url` & `title` params); web fallback button |

---

## Tech Stack

- **Expo SDK 58** & **Expo Router** (file-based navigation with typed routes)
- **React 19** / **React Native 0.88** / **TypeScript 6**
- **Google Fonts**: Bricolage Grotesque (headings) & Figtree (body)
- **`@react-native-async-storage/async-storage`** (local recent platforms)
- **`react-native-webview`** (embedded web player on Android/iOS)
- **`@expo/vector-icons`** (`Ionicons`)

---

## Troubleshooting

- **"No `package.json` found" / command fails:** Make sure you ran `cd MyReactNativeApp` first.
- **TypeScript shows errors in `example/`:** The `example/` folder contains leftover starter files that are not used by the app. Focus on errors inside `src/`.
- **Login / Sign up doesn't create a real account yet:** Expected for Phase 1. Form validation works locally; backend integration is scheduled in Phase 2–3.
- **Route types feel out of date after adding a file under `src/app/`:** Restart `npx expo start` so Expo Router regenerates `.expo/types/router.d.ts`.
- **UI overflow or clipping on small screens:** Refer to `.agents/skills/fix-rn-overflow/SKILL.md`.
=======

>>>>>>> 4ad806ca0ba63cd572bccef740a1f5d2d3940440
