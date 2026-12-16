# Bhumi — personal memory book

A responsive, static scrapbook website. It uses plain HTML, CSS and JavaScript: no build step and no framework required.

## Open locally

1. Keep the folder structure intact.
2. Double-click `index.html` to preview in a browser. For best results, use VS Code with the Live Server extension and choose **Open with Live Server**.

## Add the opening photograph

1. Put the exact original eyes photograph in `assets/opening/`.
2. Open `site.js`.
3. Set `const openingPhoto = "your-exact-filename.jpg";` (use the real extension).
4. Save and refresh the preview.

## Add photographs, screenshots, videos and voice messages

Put files in the relevant chapter folder under `assets/`. Then add an item to that chapter's `media` array in `site.js`:

- Image: `{ type: "image", file: "chat-screenshot.png", caption: "", alt: "Instagram conversation" }`
- Video: `{ type: "video", file: "call-memory.mp4", caption: "" }`
- Voice/audio: `{ type: "audio", file: "voice-message.m4a", caption: "Voice message" }`

Example: `media:[{type:"image",file:"first-hey.png",caption:"The first Hey"}]`

For Chapter 12, use `assets/mid-semester/` for the five original Shubman Gill posters and the video-call images/clips. Add them to Chapter 12's `media` array. Do not place those clips in the final chapter.

For the final conversation screenshot, put the original file in `assets/final-conversation/` and set `finalScreenshot` in `site.js`. The site is intentionally not populated with placeholder or invented media.

## Folders

- `opening/` — exact opening eyes photograph
- `early-conversations/` — first chats and Snapchat
- `music/` — playlists and Blend
- `first-meeting/` — first gym meeting
- `breaking-point/` — calls, ritual and misunderstanding
- `waiting/` — waiting period
- `reconnecting/` — aloo parantha snap and later conversations
- `mid-semester/` — five Shubman Gill posters and video-call memories
- `reflection/` — reflection material
- `final-conversation/` — final messages only
- `videos/` — optional shared video storage
- `voice-messages/` — optional shared audio storage

## Important privacy note

A private GitHub repository does **not** make a deployed website private. A public or unlisted deployment URL may be accessible to anyone who obtains it. `noindex` is a request to search engines, not access control. Do not add private photographs or chats to a public deployment until the access arrangement has been chosen and tested. For restricted access, put the site behind a real authentication layer such as Cloudflare Access, or use a host's supported access controls.

## Before publishing

Review every screenshot for phone numbers, handles, unrelated names and other identifying information. Confirm that you are comfortable sharing each person's photos and messages with the intended audience. Do not publish until the owner has reviewed the finished site.
