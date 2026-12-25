# SharpCorners

A [Vencord](https://vencord.dev) theme that makes Discord square: it removes border radii across the interface and replaces round avatars and status badges with square ones. It defines no colors or fonts, so it can be combined with any palette theme.

The sharp-corner rules are derived from [Gruvbox Sharp](https://github.com/round-panda/gruvbox-sharp) by round-panda (Liang Zhang), MIT licensed. See [Credits and license](#credits-and-license).

## What it does

- Sets `border-radius: 0 !important` on all elements, including scrollbar thumbs and tracks
- Removes Discord's circular SVG avatar/status masks and applies square clip paths for 20/24/32/40/80/120px avatars and status badges
- Removes the status badge's circular mask so it renders as a square, and draws its outline using the active theme's background colors:
  `--vc-sharp-status-stroke` → `--background-base-lowest` → `--app-frame-background` → `--background-secondary` → `--background-primary` → `--background-tertiary` → `transparent`

If your theme doesn't define those variables, or the status outline should match a different surface, override it in Quick CSS:

```css
:root {
  --vc-sharp-status-stroke: #000000;
}
```

## Install as a theme

### Online theme (recommended)

1. Open **Vencord → Themes → Online Themes**.
2. Paste this direct link into the text box:
   ```text
   https://raw.githubusercontent.com/1215-tech/SharpCorners/main/SharpCorners.theme.css
   ```
3. Click outside the text box to save. The theme applies immediately.

`raw.githubusercontent.com` is already allowed by Vencord's CSP, so no extra configuration is needed. To stop using the theme, remove the link from the same text box.

### Local theme

1. Download `SharpCorners.theme.css`.
2. Place it in your Vencord themes folder:
   - Flatpak Discord: `~/.var/app/com.discordapp.Discord/config/Vencord/themes/`
   - Other Vencord installs: the `themes` folder inside your Vencord data directory (typically `~/.config/Vencord/themes/`)
   - On desktop, **Vencord → Themes → Local Themes → Open Themes Folder** opens the folder; click **Load missing Themes** after copying the file.
3. Enable **SharpCorners** under **Vencord → Themes → Local Themes**.

### Compatibility

- Sets no colors or fonts, so it works alongside palette themes such as Gruvbox Sharp. Enabling both is harmless because the rules overlap.
- Vencord applies themes in this order: Online Themes, then Local Themes (in enabled order), then Quick CSS. If another theme forces a corner radius with a more specific selector and `!important`, that rule wins on those elements.
- The status outline reads CSS variables, so it follows whichever theme is active.

## Optional: install as a userplugin

This repository also contains a Vencord userplugin entry using `managedStyle`, which lets you toggle SharpCorners from **Vencord → Plugins** instead of Themes. It requires building Vencord from source:

1. Clone and install Vencord:

   ```sh
   git clone https://github.com/Vendicated/Vencord
   cd Vencord
   pnpm i
   ```

2. Copy the plugin folder into Vencord's `src/userplugins/`:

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

There is no need to enable both the theme and the plugin; they apply the same CSS.

## Files

- `SharpCorners.theme.css` — standalone Vencord/BetterDiscord theme with metadata header
- `src/userplugins/sharpCorners/index.ts` — Vencord userplugin definition
- `src/userplugins/sharpCorners/sharp.css` — stylesheet imported by the userplugin
- `LICENSE` — MIT license with the upstream copyright notice

## Credits and license

- Sharp-corner CSS derived from [Gruvbox Sharp](https://github.com/round-panda/gruvbox-sharp) by round-panda (Liang Zhang), licensed under the MIT License.
- Theme packaging and userplugin by iris, licensed under the MIT License.

See [LICENSE](LICENSE), which includes the original copyright notice.
