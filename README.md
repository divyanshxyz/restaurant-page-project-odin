**Restaurant Page Project**

A small single-page restaurant website built for The Odin Project. The app uses Webpack to bundle separate modules for the Home, Menu, and Contact views, along with their styles and assets.

**What is included**
- Separate view modules for [home](src/home.js), [menu](src/menu.js), and [contact](src/contact.js).
- Dedicated CSS files for each view in [src](src/).
- A shared Webpack base config plus dev and production configs: [webpack.common.js](webpack.common.js), [webpack.dev.js](webpack.dev.js), and [webpack.prod.js](webpack.prod.js).
- A custom HTML template at [src/template.html](src/template.html) used by `html-webpack-plugin`.

**Requirements**
- Node.js and npm installed locally.

**Install**

```bash
npm install
```

**Scripts**
- `npm run dev` starts the Webpack dev server.
- `npm run build` creates a production build in `dist/`.
- `npm run deploy` pushes `dist/` to the `gh-pages` branch.

**Run locally**

```bash
npm run dev
```

Then open `http://localhost:8080/`.

If port 8080 is already in use, stop the other server first or change the dev server port in [webpack.dev.js](webpack.dev.js).

**Build output**
- Production assets are written to `dist/`.
- The output HTML is generated from [src/template.html](src/template.html).

**Project structure**
- [package.json](package.json) - scripts and dev dependencies
- [webpack.common.js](webpack.common.js) - shared Webpack config
- [webpack.dev.js](webpack.dev.js) - dev server config
- [webpack.prod.js](webpack.prod.js) - production config
- [src/index.js](src/index.js) - app bootstrap and view switching
- [src/home.js](src/home.js) - home view
- [src/menu.js](src/menu.js) - menu view
- [src/contact.js](src/contact.js) - contact view

**Notes**
- The Webpack config files use ES module syntax.
- If Node shows a module type warning, adding `"type": "module"` to [package.json](package.json) will remove it.

Built as part of The Odin Project: Restaurant Page.