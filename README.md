**Restaurant Page Project**

A minimal single-page restaurant website scaffolded for practicing JavaScript module bundling with Webpack. This repository contains modular JS entry points for `home`, `menu`, and `contact` views and corresponding CSS files, bundled using a simple `webpack` setup with an HTML template.

**Features**
- **Modular JS:** `home`, `menu`, and `contact` are implemented as separate modules under [src](src/).
- **CSS modules:** Each view has its own CSS file in [src](src/) for focused styling.
- **Webpack config:** Basic bundling and dev server configuration live in [webpack.config.js](webpack.config.js).
- **HTML template:** A template file is provided at [src/template.html](src/template.html) and used by `html-webpack-plugin`.

**Prerequisites**
- **Node.js:** Install Node.js (LTS recommended). Verify with `node -v` and `npm -v`.

**Quick Setup**
- **Install dependencies:**

```bash
npm install
```

- Note: dev dependencies such as `webpack`, `webpack-cli`, `webpack-dev-server`, `style-loader`, `css-loader`, `html-webpack-plugin`, and `html-loader` are already listed in `package.json`.

**Recommended npm scripts**
Add the following scripts to the `scripts` section of [package.json](package.json) to simplify common tasks:

```json
"scripts": {
  "start": "webpack serve --open --mode development",
  "dev": "webpack --mode development --watch",
  "build": "webpack --mode production",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

Run them with:

```bash
npm run start   # start dev server and open browser
npm run dev     # build in development and watch for changes
npm run build   # create production bundle in /dist
```

**Project Structure**
- **root:**
  - [package.json](package.json) — project manifest and devDependencies
  - [webpack.config.js](webpack.config.js) — bundler configuration
  - [README.md](README.md) — this file
- **src/**
  - [index.js](src/index.js) — main entry glue-file that wires views
  - [home.js](src/home.js) — home view logic
  - [menu.js](src/menu.js) — menu view logic
  - [contact.js](src/contact.js) — contact view logic
  - [home.css](src/home.css) — styles for home
  - [menu.css](src/menu.css) — styles for menu
  - [contact.css](src/contact.css) — styles for contact
  - [template.html](src/template.html) — HTML template used by the plugin

**How it works (high level)**
- `webpack` reads the entry point defined in `webpack.config.js` (by default `src/index.js`), bundles JavaScript and CSS via `css-loader` and `style-loader`, and injects the resulting assets into `dist/index.html` using `html-webpack-plugin` and `src/template.html`.

**Development tips**
- Edit view modules in `src/` and the dev server will reload (or rebuild) depending on your script choice.
- To add a new view: create a new JS module + CSS, export a function that returns/attaches DOM nodes, and import it in `src/index.js`.

**Troubleshooting**
- If the dev server fails to start, ensure you have compatible Node and npm versions and that `webpack-dev-server` is installed locally (it is listed in `devDependencies`).
- If styles are not applied, confirm `css-loader` and `style-loader` are configured in `webpack.config.js`.

**Contributing**
- Contributions welcome. Open an issue or submit a pull request with a short description of the change and why it helps the project.

**License & Credits**
- **Author:** divyanshxyz (see [package.json](package.json))
- **License:** ISC (see [package.json](package.json))

---
Created as a small practice project to learn Webpack and modular front-end development.

---
Built as part of The Odin Project: Restaurant Page.