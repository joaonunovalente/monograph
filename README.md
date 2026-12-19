<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->

<div align="center">

[![Live Site][website-shield]][website-url]
[![Website Status][website-status-shield]][website-url]
[![Astro][astro-shield]][astro-url]
[![License][license-shield]][license-url]

</div>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://monograph.joaonunovalente.com">
    <img src="public/favicon.svg" alt="Monograph logo" width="80" height="80">
  </a>

<h3 align="center">Monograph</h3>

  <p align="center">
    A programming journal about building software, the decisions behind it, and the lessons learned along the way.
    <br />
    <a href="https://monograph.joaonunovalente.com"><strong>Visit the site »</strong></a>
    <br />
    <br />
    <a href="https://monograph.joaonunovalente.com/posts/">Read the archive</a>
    &middot;
    <a href="https://github.com/joaonunovalente/monograph/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/joaonunovalente/monograph/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li>
      <a href="#usage">Usage</a>
      <ul>
        <li><a href="#writing-a-post">Writing a post</a></li>
        <li><a href="#configuration">Configuration</a></li>
        <li><a href="#scripts">Scripts</a></li>
      </ul>
    </li>
    <li><a href="#project-structure">Project Structure</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

[![Monograph banner][product-banner]](https://monograph.joaonunovalente.com)

**Monograph** is the personal programming journal of [João Nuno Valente](https://joaonunovalente.com). It documents what he is building, how it is being built, and what is learned along the way. It also collects essays and shorter notes on technology.

The site is a static blog built with Astro and Tailwind CSS. Posts are written in Markdown or MDX, and the whole experience — search, feeds, archives, and reading modes — is generated at build time. There is no database, no server-side application, and no tracking.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

- [![Astro][astro-badge]][astro-url]
- [![Tailwind CSS][tailwind-badge]][tailwind-url]
- [![TypeScript][typescript-badge]][typescript-url]
- [![MDX][mdx-badge]][mdx-url]
- [![Cloudflare][cloudflare-badge]][cloudflare-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

To get a local copy up and running, follow these steps.

### Prerequisites

- Node.js `22.12.0` or newer
- npm

```sh
node --version
npm --version
```

### Installation

1. Clone the repository
   ```sh
   git clone https://github.com/joaonunovalente/monograph.git
   ```
2. Enter the project directory
   ```sh
   cd monograph
   ```
3. Install the dependencies
   ```sh
   npm install
   ```
4. Start the development server
   ```sh
   npm run dev
   ```
5. Open `http://localhost:4321` in your browser

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE -->

## Usage

### Writing a post

Posts live in `src/content/posts/<slug>/index.mdx` (or `.md`). Each post declares its metadata in frontmatter:

```yaml
---
title: "Writing a post in Monograph"
excerpt: "A short summary shown in listings and feeds."
category: "Basics"
date: 2026-09-22
author:
  name: "João Nuno Valente"
  role: "Author"
cover:
  src: "./cover.jpg"
  alt: "Description of the cover image"
  creditName: "Photographer via Unsplash"
  creditUrl: "https://unsplash.com/..."
featured: true
draft: false
---
```

Notes:

- `category` must match one of the entries in `src/config/categories.ts`.
- `draft: true` hides a post from listings, feeds, search, and the sitemap.
- `featured: true` surfaces the post in the home sidebar.
- `cover` is optional and only appears on the post itself.
- Reading time is calculated automatically from the post body.

### Configuration

| File                       | Purpose                                                                        |
| -------------------------- | ------------------------------------------------------------------------------ |
| `src/config/site.ts`       | Site name, description, author, social links, navigation, and contact settings |
| `src/config/categories.ts` | Available categories and their descriptions                                    |
| `src/config/code.ts`       | Shiki code-block themes for light and dark mode                                |
| `src/content.config.ts`    | Frontmatter schema for posts                                                   |
| `astro.config.mjs`         | Astro integrations, sitemap, MDX, and build info                               |
| `wrangler.jsonc`           | Cloudflare build and static asset configuration                                |

### Scripts

| Command                 | Description                              |
| ----------------------- | ---------------------------------------- |
| `npm run dev`           | Start the local development server       |
| `npm run build`         | Build the production site into `dist/`   |
| `npm run preview`       | Preview the production build locally     |
| `npm run check`         | Run Astro's type and content checks      |
| `npm run release:check` | Run checks, build, and verify formatting |
| `npm run format`        | Format the project with Prettier         |
| `npm run format:check`  | Check formatting without writing changes |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- PROJECT STRUCTURE -->

## Project Structure

```text
.
├── public/                 # Static assets (fonts, favicon, social image)
├── src/
│   ├── components/         # Header, footer, post cards, MDX components
│   ├── config/             # Site, category, and code-theme configuration
│   ├── content/posts/      # Markdown and MDX posts
│   ├── icons/              # Bundled Bootstrap and Simple Icons
│   ├── layouts/            # Base page layout
│   ├── lib/                # Post querying and formatting helpers
│   ├── pages/              # Routes: home, archive, categories, search, RSS, etc.
│   └── styles/             # Global Tailwind and design tokens
├── astro.config.mjs
├── wrangler.jsonc
└── package.json
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->

## Roadmap

Monograph is a personal project, so its roadmap follows whatever is being built or written next. Site-level improvements and fixes are tracked in the [open issues](https://github.com/joaonunovalente/monograph/issues).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->

## Contributing

Monograph is a personal, proprietary project, so code contributions are not being accepted.

Please do not open pull requests with unsolicited changes.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->

## License

© 2026 João Nuno Valente. All rights reserved. This project is proprietary: no rights to use, copy, modify, or distribute it are granted. See [LICENSE](LICENSE) for the full terms.

The site is derived from the MIT-licensed [Monograph theme](https://github.com/xocothemes/monograph). The upstream license and the licenses of bundled fonts, icons, and demo images are reproduced in [NOTICE](NOTICE).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

[João Nuno Valente](https://joaonunovalente.com)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->

## Acknowledgments

- [Astro](https://astro.build/) for the static site framework
- [Tailwind CSS](https://tailwindcss.com/) for the styling foundation
- [Xoco Themes](https://xocothemes.com) for the original [Monograph theme](https://github.com/xocothemes/monograph)
- [Vercel](https://vercel.com/font) for the Geist and Geist Mono typefaces
- [Bootstrap Icons](https://icons.getbootstrap.com/) and [Simple Icons](https://simpleicons.org/) for the icon sets
- [Shiki](https://shiki.style/) for build-time syntax highlighting
- [Unsplash](https://unsplash.com/) photographers credited in each post

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[website-shield]: https://img.shields.io/badge/Live-Monograph-blue?style=for-the-badge&logo=astro&logoColor=white
[website-url]: https://monograph.joaonunovalente.com
[website-status-shield]: https://img.shields.io/website?url=https%3A%2F%2Fmonograph.joaonunovalente.com&label=Website&up_message=up&down_message=down&style=for-the-badge
[astro-shield]: https://img.shields.io/badge/Astro-7-FF5D01?style=for-the-badge&logo=astro&logoColor=white
[astro-url]: https://astro.build/
[tailwind-url]: https://tailwindcss.com/
[license-shield]: https://img.shields.io/badge/License-All%20Rights%20Reserved-red?style=for-the-badge
[license-url]: https://github.com/joaonunovalente/monograph/blob/main/LICENSE
[product-banner]: docs/monograph-theme.png
[astro-badge]: https://img.shields.io/badge/Astro-FF5D01?style=for-the-badge&logo=astro&logoColor=white
[tailwind-badge]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[typescript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[typescript-url]: https://www.typescriptlang.org/
[mdx-badge]: https://img.shields.io/badge/MDX-1B1F24?style=for-the-badge&logo=mdx&logoColor=white
[mdx-url]: https://mdxjs.com/
[cloudflare-badge]: https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white
[cloudflare-url]: https://www.cloudflare.com/
