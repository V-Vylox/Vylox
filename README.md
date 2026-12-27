# Vylox Launcher — Website

Official landing page for **Vylox Launcher**.

## Project Structure

```text
vylox-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── config.js       # Links, protocol scheme, and download toggle
│   ├── hotspots.js     # Clickable area coordinates over screenshots
│   └── main.js         # UI logic, preview switching, and launch check
└── assets/
    ├── logo.png
    └── screenshots/
        ├── home.png
        ├── content.png
        ├── custom.png
        └── library.png
```

## Enabling the Download Button

When the first `.exe` release is published on GitHub Releases, edit `js/config.js`:

```js
window.VYLOX_CONFIG = {
  githubUrl: "https://github.com/V-Vylox",
  discordUrl: "https://discord.gg/vzzePKkxW5",
  protocolScheme: "vylox://launch",
  downloadReady: true,
  downloadUrl: "https://github.com/V-Vylox/<repo>/releases/latest"
};
```

## Deploy with GitHub Pages

1. Push these files to a public repository under `V-Vylox`.
2. Open **Settings → Pages**.
3. Set **Source** to **Deploy from a branch** → `main` → `/ (root)`.
4. Save — your site will go live automatically.
