// Percentage coordinates for clickable hotspots overlaid on launcher screenshots.
window.VYLOX_HOTSPOTS = {
  labels: {
    home: "Home",
    content: "Content Hub",
    custom: "Customization",
    library: "Library"
  },

  // Shared sidebar across all screenshots
  sidebar: [
    { left: 2.5, top: 25.6, width: 18.0, height: 5.0, action: "nav", target: "home", label: "Open Home" },
    { left: 2.5, top: 31.0, width: 18.0, height: 5.0, action: "nav", target: "content", label: "Open Content Hub" },
    { left: 2.5, top: 36.4, width: 18.0, height: 5.0, action: "nav", target: "custom", label: "Open Customization" },
    { left: 2.5, top: 41.8, width: 18.0, height: 5.0, action: "nav", target: "library", label: "Open Library" },
    { left: 2.5, top: 88.5, width: 18.0, height: 7.5, action: "play", target: "Test", label: "Play Test (1.21.10)" }
  ],

  // Per-screen interactive buttons
  screens: {
    home: [
      { left: 27.5, top: 26.8, width: 8.0, height: 5.2, action: "play", target: "Test", label: "Play Now" },
      { left: 89.2, top: 52.8, width: 7.5, height: 3.6, action: "nav", target: "library", label: "Open Library" }
    ],
    content: [],
    custom: [],
    library: [
      { left: 26.8, top: 42.6, width: 9.7, height: 4.8, action: "play", target: "Test", label: "Play Test" },
      { left: 50.6, top: 42.6, width: 9.7, height: 4.8, action: "play", target: "Vanilla", label: "Play Vanilla" },
      { left: 74.4, top: 42.6, width: 9.7, height: 4.8, action: "play", target: "PvP", label: "Play PvP" },
      { left: 26.8, top: 66.8, width: 9.7, height: 4.8, action: "play", target: "Latest", label: "Play Latest Version" }
    ]
  }
};
