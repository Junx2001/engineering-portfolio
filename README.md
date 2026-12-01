# Joharisoa Ratsirarson — Engineering portfolio

A single-page portfolio for senior software engineering and CI/CD work. A Node.js build renders the profile, project history and engineering practices into static HTML. Navigation and pipeline details work without JavaScript. The print button opens the browser’s print dialog with a résumé layout.

## Development

Use Node.js 24 or newer. There are no external package dependencies.

- Run `node serve.mjs --dev` for a local development server on port 3000. Refresh the page after editing.
- Run `node build.mjs` to regenerate the root HTML and the deployable `dist/` directory.
- Run `node serve.mjs` to preview the production build on port 4173.
- The generated root `index.html` can also be opened directly alongside `portfolio.css` and `portfolio.js`.

## Editing

Edit career information in `src/data/portfolio.ts` and its interfaces in `src/types/index.ts`. Page sections and the terrain illustration are in `src/render.mjs`. The responsive layout and print rules live in `portfolio.css`. Rebuild after changes.
## 📄 License

This project is licensed under the [MIT License](LICENSE).

```
MIT License

Copyright (c) 2024 Alex Morgan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

