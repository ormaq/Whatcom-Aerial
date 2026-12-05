# Whatcom County Aerial Photography Catalog

[Browse the catalog](https://ormaq.github.io/Whatcom-Aerial/).

This catalog brings together aerial surveys, satellite missions, orthophoto products and archival finding aids for Whatcom County, Washington. Entries identify survey dates, camera or image characteristics, original agencies, contractors and archives when the sources establish them. Some records describe regional photography extending beyond the county. A single flight can appear in more than one archive or provide the source for a later map.

## Finding a project

Search by year, place, photographer, flight unit, camera or lens number, roll number or project name. Use the decade menu to narrow the list. The EarthExplorer checkbox hides entries that are also listed there. Selecting a project gives it a shareable link. On a small screen, use **Browse projects** to return to the list.

Several records link directly to a historic flight index. On a map, numbered flight lines and exposures can help identify photographs to request from the archive. Sheet numbers and the extent of a partial scan are described where known.

## Reading the coverage information

- **EarthExplorer** entries give the number of frames in the reviewed regional export and the number of usable frame footprints that intersect Whatcom County. Where all four corners repeat the camera-center position, the catalog reports centers inside the county. The ground area photographed by those frames is uncertain. Counts apply to the reviewed export.
- **NOAA and National Geodetic Survey** entries are organized by film roll. Their counts use the Whatcom County code in NOAA’s annual photo index. One roll can contain additional photographs assigned to other counties. Links lead to the annual geographic index and the analog-film archive notice.
- **State, county and commercial collections** distinguish the flying contractor, the agency that commissioned or originally held the photography, and the archive that can supply it when that history is known. Notes identify dates taken from flight indexes, film margins, map revisions and publication records.

## Running and maintaining the site

Open `index.html` in a browser. The catalog uses static HTML, CSS and JavaScript and runs without a build step. `data.js` contains the public project records. `app.js` handles search, filtering, navigation and project display. Keep each project's `slug` stable when editing its title so that shared links continue to work.

The `assets/` directory holds small map previews. Records link to the original high-resolution sheets in the repository's historical `indexs/` directory and to external archives. These links require an internet connection.
