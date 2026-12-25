# SharpCorners (Vencord userplugin)

This folder contains the optional Vencord userplugin version of SharpCorners. For the theme version (recommended) and full documentation, see the [repository README](../../../README.md).

The plugin uses Vencord's `managedStyle` API so toggling **SharpCorners** under **Vencord → Plugins** enables or disables the stylesheet automatically. `sharp.css` is the same stylesheet used by `SharpCorners.theme.css`.

## Installing as a userplugin

1. Clone and install Vencord:

   ```sh
   git clone https://github.com/Vendicated/Vencord
   cd Vencord
   pnpm i
   ```

2. Copy this folder into Vencord's userplugins directory:

   ```sh
   cp -r /path/to/DiscordPlugin/src/userplugins/sharpCorners /path/to/Vencord/src/userplugins/
   ```

3. Build Vencord:

   ```sh
   pnpm build
   ```

4. Copy the build output to your client (back up the originals first):
   - Vencord-patched Discord: replace `patcher.js`, `preload.js`, `renderer.js`, `renderer.css` in `~/.config/Vencord/dist/`
   - Vesktop: replace `vencordDesktopMain.js`, `vencordDesktopPreload.js`, `vencordDesktopRenderer.js`, `vencordDesktopRenderer.css` in Vesktop's `vencordFiles` directory

5. Restart the client and enable **SharpCorners** under **Vencord → Plugins**.

## License

MIT. The sharp-corner rules are derived from [Gruvbox Sharp](https://github.com/round-panda/gruvbox-sharp) by round-panda (Liang Zhang); see the `LICENSE` file at the repository root for the full notice.
