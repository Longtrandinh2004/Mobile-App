# Frontend screen split implementation plan

## Goal

Rebuild the 3IN1 prototype as independently navigable Expo screens, with shared frontend components and no backend dependency during this phase.

## Scope

Included: screen routing, presentation, local/static platform data, responsive layout, and navigation between screens.

Deferred: authentication, API calls, persistent user data, and backend services.

## Route plan

| Screen | Expo Router file | Notes |
| --- | --- | --- |
| Home | `src/app/(tabs)/index.tsx` | Entry screen and links to platform content |
| Platforms | `src/app/platforms/index.tsx` | Directory/list of available platforms |
| YouTube | `src/app/youtube.tsx` | Frontend shell for YouTube content |
| BBC | `src/app/bbc.tsx` | Frontend shell for BBC content |
| Spotify | `src/app/spotify.tsx` | Frontend shell for Spotify content |

Adjust this route map after inspecting the actual HTML, especially if it contains additional screens or the platforms belong in tabs.

## Shared code plan

- `src/components/`: reusable headers, cards, buttons, and layout wrappers.
- `src/data/platforms.ts`: typed static descriptions and display metadata for platform screens.
- `assets/`: local logos and images used by the screens.
- `src/app/`: route components only; keep general-purpose components outside this directory.

## Implementation sequence

1. Inventory the prototype's screens, assets, shared visual elements, and links.
2. Create the route files and confirm each route can be opened.
3. Extract repeated UI into components and repeated content into data.
4. Recreate the visual layouts and connect the routes.
5. Check responsive behavior and screen scrolling, applying `.agents/skills/fix-rn-overflow/SKILL.md` where needed.
6. Document remaining differences from the prototype and any checks not performed.

## Acceptance checks

- Each planned screen has its own route file.
- Navigation reaches every screen and can return to the relevant parent or home screen.
- Shared visual elements are implemented once and reused.
- Long content can scroll and important controls remain reachable on small screens.
- Screens use local/static frontend data and do not require backend services to render.
