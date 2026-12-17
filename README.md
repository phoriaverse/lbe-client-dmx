# SOUND SPACE DMX Client and Editor

`dmx-client/` plays clock-synchronised lighting shows and streams editor previews through
Art-Net or an ENTTEC DMX USB Pro Mk2. `dmx-editor/` provides the 3D room/fixture editor,
video preview and `.show` baking.

The PavoTube setup uses eight Nanlite PavoTube II 30XR tubes via ENTTEC DMX OUT 1 and a
Godox TimoLink TX. It includes the office rig, a purple Unison sequence for the Lissajous
intro, fixture-brightness previews and playback controls that exit Identify/Walk.

Start with [PavoTube setup and playback](PAVOTUBE_SETUP.md). The saved intro is 26.4 seconds,
starting 18 seconds into the visual source, with a Dolby-rendered 5.1 soundtrack in the
companion MP4. Video, room model and baked show binaries are supplied separately in
`Lissajous-Intro-Lucas-2026-11-24.zip`; the setup guide lists where to put them.

For the general tools, see the [client README](dmx-client/README.md) and
[editor README](dmx-editor/README.md). Both use Bun; physical USB output also needs Node.js,
and baking needs FFmpeg/FFprobe. Each app provides `bun test` and `bun run typecheck`.
The client's normal tests use local UDP sockets; the real-USB test is opt-in and requires
exclusive access to the adapter.

## Interface assets

The [SOUND SPACE brand kit](https://app.notion.com/p/42469192f39881ef8f3ed5e80485d1f4)
supplies the warm SS_001 wordmark for dark backgrounds. The client and editor
share the [local stylesheet, logo, fonts and licences](dmx-client/src/web/brand/).
The editor bundles these through its HTML entry point. The client serves them through
[`web-assets.ts`](dmx-client/src/web-assets.ts). Both interfaces work offline.
