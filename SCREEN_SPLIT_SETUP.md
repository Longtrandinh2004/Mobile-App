# Frontend screen split setup process

This document describes how to turn the 3IN1 HTML prototype into separate screens in this Expo app. The HTML is a visual and content reference. It does not override the repository's `AGENTS.md`, Expo Router conventions, or the `fix-rn-overflow` skill.

## 1. Confirm the source

Keep a copy of the prototype in the project or provide it in an accessible location. Record the screens and shared elements it contains. The prototype named in the request lists Home, Platforms, YouTube, BBC, and Spotify, but the file itself was not available in the workspace when this plan was written.

## 2. Map screens to routes

Use Expo Router files under `MyReactNativeApp/src/app/`:

| Screen | Suggested route file | URL |
| --- | --- | --- |
| Home | `(tabs)/index.tsx` | `/` |
| Platforms | `platforms/index.tsx` | `/platforms` |
| YouTube | `youtube.tsx` | `/youtube` |
| BBC | `bbc.tsx` | `/bbc` |
| Spotify | `spotify.tsx` | `/spotify` |

Put a screen in the tab navigator only if it should be persistently available in the bottom tab bar. Keep detail screens as stack routes.

## 3. Extract shared frontend pieces

- Put repeated UI such as headers, platform tiles, buttons, and content cards in `src/components/`.
- Put platform labels, descriptions, and local asset references in `src/data/platforms.ts`.
- Keep images and icons in `assets/` and reference them from components or data as appropriate.
- Keep route files focused on screen composition and screen-specific state.

## 4. Implement in small steps

1. Inspect the prototype and list each screen's content, navigation destinations, and repeated UI.
2. Create route files and make sure every route renders on its own.
3. Build shared components and move repeated content into data.
4. Recreate each screen's layout and connect navigation with Expo Router `Link` or `router`.
5. Handle loading, empty, and unavailable content states in the frontend. Leave service calls and backend integration for a later step.
6. Apply the `fix-rn-overflow` skill to screens that clip, spill, or cannot scroll.

## 5. Check the result

Review each route at a narrow phone size and a wider layout. Check that text wraps, buttons remain reachable, and long screens scroll from top to bottom. For scrolling or clipping issues, follow `.agents/skills/fix-rn-overflow/SKILL.md`. Report any device or emulator checks that could not be performed.

## Suggested project layout

```text
MyReactNativeApp/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx
│   │   │   └── index.tsx
│   │   ├── platforms/index.tsx
│   │   ├── youtube.tsx
│   │   ├── bbc.tsx
│   │   └── spotify.tsx
│   ├── components/
│   └── data/platforms.ts
└── assets/
```

The route files are independent screens; shared components and data remain reusable. This keeps the frontend ready for backend integration without coupling the screen layouts to a specific service.
