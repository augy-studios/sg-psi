// What is liquid glass here: the tray, the dialogs and what floats over the
// map or a chart. The cards are content, so they stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [
    ".glass-btn",
    ".tray-tab",
    ".modal",
    ".status", // glass in the Map view only, see style.css
    ".map-controls .segmented",
    ".map-controls .toggle-btn",
    ".leaflet-bar",
    ".leaflet-popup-content-wrapper",
    ".chart-tip",
  ],
});
