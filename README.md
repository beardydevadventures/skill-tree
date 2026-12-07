# Skill Tree

A React skill tree for exploring front-end development skills.

![Skill Tree Screenshot](https://matthewaisthorpe.com.au/wp-content/uploads/2020/04/skill-tree.jpg)

## Development

Use Node.js 22.22.2+, 24.15+, or 26+ with npm.

```sh
npm ci
npm start
npm run lint
npm test
npm run build
```

The development and production-preview entry point is `/skill-tree/`.
After building, run `npm run preview` to serve the contents of `build/`.

GitHub Pages publishing remains a separate, manual `npm run deploy`
command. It builds and publishes the same `build/` directory to `gh-pages`.
