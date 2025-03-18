# Whatcom County Aerial Photography Catalog

This project provides a simple web-based catalog for Whatcom County aerial photography series.

## Getting Started

1. **Clone or Download** this repository.
2. Open `index.html` in your browser.
3. Ensure `styles.css` is in the same directory for styling.
4. Use a `data.js` file that sets `seriesData` as shown in the example.

## Key Files

- **index.html**: Main entry point of the application.
- **styles.css**: Basic styles for layout and design.
- **data.js**: Holds the `seriesData` array, which the catalog uses.
- **scripts**: JavaScript is included within `index.html`, populating the catalog and controlling the info panel.

## Usage

- Click on a year/series entry to see more details.
- Click the “Hide EarthExplorer” button to hide entries whose `flightPathLink` is `EarthExplorer`.
- If a `flightPathLink` is an image name (e.g. `1943.jpg`), it links to `indexs/1943.jpg`.

Enjoy browsing the aerial photography records!
