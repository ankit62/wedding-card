# Wedding Invitation — Full-Screen Visual Page

A lightweight, mobile-first page with five vertically stacked full-screen scenes. It uses plain HTML, CSS, and JavaScript; there are no frameworks or external media URLs.

## Project files

```text
wedding-invitation/
├── index.html
├── README.md
├── assets/
│   └── img/
│       ├── page1.jpeg
│       ├── page2.mp4
│       ├── page3.jpeg
│       ├── page4.jpeg
│       └── page5.jpeg
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Add your media

Copy your five files into `assets/img/` and preserve these exact names:

- `page1.jpeg`
- `page2.mp4`
- `page3.jpeg`
- `page4.jpeg`
- `page5.jpeg`

The HTML references these relative paths directly. No placeholder files are included.

## Run locally

Some browsers restrict media access when a page is opened directly from `file://`. Run a local static server from the project directory instead.

With Python installed:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Stop the server with `Ctrl+C`.

Alternatively, use the Live Server extension in your editor.

## Video visibility and autoplay

The JavaScript observes the second section using `IntersectionObserver` with a threshold of `0.8`. When at least 80% of that section is visible, it attempts to play `page2.mp4`; below 80%, it pauses the video. The video is muted, inline, metadata-preloaded, and looped to support autoplay on mobile browsers. The `play()` promise is handled because browser policies or media errors can still prevent playback.

If the video cannot autoplay, the page remains usable and no play button or other UI is added. A missing image or video leaves its scene black instead of displaying a broken-media icon.

## Notes

- Each scene uses `100dvh` where supported, with a `100vh` fallback.
- Media uses `object-fit: cover`, so it fills the screen without distortion; some cropping is expected when source and screen aspect ratios differ.
- CSS scroll snapping uses `proximity` to keep touch scrolling natural.
- For a cinematic result, use appropriately composed source media for both portrait and landscape screens.
