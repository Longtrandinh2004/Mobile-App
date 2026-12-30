---
name: fix-rn-overflow
description: Diagnose and fix layout overflow, clipped or unreachable content in React Native / Expo screens (native and web). Use when content is cut off under the header or at the bottom, a screen cannot scroll, elements spill outside their container, or the user says "bị tràn", "bị che", "bị cắt", "không cuộn được".
---

# Fix React Native / Expo layout overflow

## Workflow
1. Read the whole screen file, its `StyleSheet`, and the parent `_layout.tsx` (header options) before editing.
2. Find the root cause in the checklist below. State it in one or two sentences.
3. Apply the smallest fix. Do not change colors, text, navigation or features.
4. Verify and report what was checked and what was not.

## Checklist
| Symptom | Likely cause | Fix |
|---|---|---|
| Top AND bottom cut off, cannot scroll to them | `justifyContent: 'center'` on a fixed `flex: 1` View or on a ScrollView `style` | Use a `ScrollView`; put layout in `contentContainerStyle` with `flexGrow: 1` |
| Bottom unreachable | Root is a `View`, or `contentContainerStyle` uses `flex: 1` | Root `ScrollView`; use `flexGrow: 1`, never `flex: 1`, on the content container |
| Content hidden under header | `headerTransparent` or absolute header | Remove it, or pad by the header height |
| Content under notch / home indicator | No safe area handling | `useSafeAreaInsets()` from `react-native-safe-area-context` |
| Horizontal spill | Fixed `width`, long text in a row | `width: '100%'` + `maxWidth`; `flexShrink: 1` on the text wrapper |
| Image too big | Fixed pixel size | `width: '100%'`, `maxWidth`, `aspectRatio` |

## Required screen structure
```tsx
<ScrollView
  style={{ flex: 1 }}
  contentContainerStyle={{ flexGrow: 1, alignItems: 'center', padding: 16, paddingBottom: 32 }}
>
  {/* logo, description, steps card, links, button */}
</ScrollView>
```

## Rules
- One vertical scroller per screen. A short, static `FlatList` inside the `ScrollView` keeps `scrollEnabled={false}`, or is replaced with `.map()`.
- Do not hide the problem with `overflow: 'hidden'`, negative margins or hardcoded screen heights.
- Content that scrolls past the header is normal. It is a bug only if it cannot be scrolled back into view.

## Verify
- Web: test at about 360x640, 390x844 and a wide short window.
- Scroll to the very top (full logo visible) and very bottom (full button visible).
- If a device or emulator is available, check there too; otherwise say it was not tested.