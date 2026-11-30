# Mapa
Interactive map editor/viewer made in JavaScript.

## Features

### Content

- Categories: Group pins into categories with custom colors and icons.
- Areas: Pins can also represent areas, defined as polygons.
- Rich text descriptions: Add descriptions in plain text, or by linking TXT, HTML or MD files.
- Obsidian integration: Link pins to Obsidian notes; view its contents directly on the map.

### Maps

- Multiple views: Satellite, political, topographic, you name it.
- Multiple units: View your maps in kilometres, metres, miles, or nautical miles.

### UI

- Edit mode: Add and edit pins directly on the app. Or just edit the JSON file.
- Search: Quickly search pins by name.
- Filter: Easily show and hide categories.
- Dark mode: Obviously.

## Dependencies

None.

## Installation

Assuming you have [npm](https://www.npmjs.com/) installed, run:

```sh
npm install mapa@git+https://github.com/Zokaru/mapa
```

## Usage

Link CSS and JS:

```html
<link rel="stylesheet" href="src/mapa.css">
<script src="src/mapa.js"></script>
```

Then create a container for the map:

```html
<div id="mapa"></div>
```

And initialize it:

```js
const mapa = new Mapa('#mapa', {
    maps: [
        { path: 'map-terrain.svg', name: 'Terrain' },
        { path: 'map-political.svg', name: 'Political' }
    ],
    data: 'path/to/file',
    unit: 'km',
    edit: true,
});
```

As shown above, a map is initializad with the following parameters:

- maps: Paths to JPG, PNG, WEBP images or SVG files used to display as the map views.
- data: Path to the Mapa data file, stored as a JSON file. For new projects, a file will be created in localstorage.
- unit: Unit system used to display distances on the map. km, m, mi, and nmi are supported. Default: km.
- edit: If true, edit mode is enabled in the UI. Default: false.

## Credits

Icons by Vitaly Belousov (https://icons.download).

## License

This project is licensed under the GNU General Public License Version 3: [LICENSE](/LICENSE).
