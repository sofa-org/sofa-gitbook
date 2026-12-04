# SOFA GitBook Documentation

![GitBook](https://img.shields.io/badge/GitBook-Documentation-blue)

SOFA GitBook is the official documentation repository for [SOFA](https://www.sofa.org/). This repository contains the source files for the SOFA documentation, which is managed and published using [GitBook](https://www.gitbook.com/). The documentation covers technical guides, API references, and integration tutorials to help developers and users understand and work with the SOFA ecosystem.

## Overview

- **Structured Documentation:** Written in Markdown, one folder per language.
- **Navigation:** Each language has its own `SUMMARY.md`; `LANGS.md` lists the languages.
- **Hosting:** Built with [HonKit](https://github.com/honkit/honkit) and published to GitHub Pages by the deploy workflow on every push to `main`.
- **Contract data:** `static/*.json` is read by DefiLlama adapters directly from the `main` branch. Keep file paths and key names stable.

## Project Structure

```
sofa-gitbook/
├── LANGS.md         # Language list
├── book.json        # HonKit configuration file
├── en/              # English (source of truth); other languages mirror this layout
│   ├── SUMMARY.md   # Table of contents
│   └── README.md    # Landing page
├── static/          # Images and contract address JSON
├── scripts/         # Data check, post-build redirects
└── styles/
```

## Building the Documentation

```bash
git clone https://github.com/sofa-org/sofa-gitbook.git
cd sofa-gitbook
npm install
npm run check    # validate static/*.json
npm run serve    # preview at http://localhost:4000
npm run build    # write the site to _book/
```

## Online Documentation

The official documentation is available at

[SOFA Documentation](https://docs.sofa.org/)

## Contributing
We welcome contributions to improve our documentation. To contribute:

### 1. Fork the repository

### 2. Create a new branch

```bash
git checkout -b feature/your-feature-name
```

### 3. Make your changes
Update the Markdown files as needed.

### 4. Add all your changes

```bash
git add .
```

### 5. Commit your changes

```bash
git commit -m "Describe your changes"
```

### 6. Push the branch to your fork

```bash
git push origin feature/your-feature-name
```

### 7. Submit a Pull Request on GitHub for review.
Please ensure that your contributions follow the existing style and structure, and that you test locally before submitting a pull request.

## License
This project is licensed under the MIT License. 

