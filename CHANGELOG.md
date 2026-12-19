# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic
Versioning](https://semver.org/spec/v2.0.0.html).

--------------------------------------------------------------------------------

## [1.0.1] - 2026-12-19

### Changed

- Cleaned up the `init` boilerplate files.

### Fixed

- Added missing development scripts to the release binary.

## [1.0.0] - 2026-12-19

### Added

- Added path normalisation to `getContentOutputPath` and `getContentOutputURL`.
- Added path normalisation to `formatOutputFilePath`.
- Added path normalisation to `removeTrailingSlash`.
- Added path normalisation to `getContentTemplate`.
- Added path normalisation to `getPartialTemplates`.
- Added `DIRECTORIES` constants to `generate` and `serve` scripts.
- Added scheduling for file changes when file watching.
- Added file logging to the Web Socket Server reload messaging.
- Added a call to `generate` on the first call of `serve` script.
- Added debugging to the `init` boilerplate files.
- Added `HandlebarsTemplateContextType` and `RenderContextType` types.

### Changed

- Replaced the `tap-node` test runner with `node:test` and improved code
  coverage reporting.
- Replaced path string concatenation in `findFiles` with `path.join`. 

### Removed

- Removed relative path usage from `getWebsiteGeneratorConfig`.
- Removed relative file paths from fixtures.
- Removed trailing slashes from `DIRECTORIES` constants.
- Removed the `section.children` property from the `page` template variable.

### Fixed

- Fixed the `switch` block in the `website-generator` bin script.

## [1.0.0-beta.2] - 2026-09-28

### Added

- Added an `init` script to `packages/website-generator`.
- Added documentation around helpers.
- Added `--help` and `--version` arguments to the command line tool.
- Added documentation for the command line tool.
- Added a `build` script to `packages/website-generator`.

### Changed

- Updated the Node.js version in the GitHub `docs` workflow.
- Updated the installation instructions in README to match the documentation.
- Removed section divider logic from `getPageTitle` (i.e. "Page / Section"),
  which is used to populate the `page.title` template variable.

### Removed

- Removed the default script from `packages/website-generator`.

### Fixed

- Fixed error handling within `readFile` so that a website could be generated
  without a `website-generator.config.json` file.

## [1.0.0-beta.1] - 2026-09-20

### Changed

- Updated the URL provided in the documentation's installation instructions.

## [1.0.0-beta] - 2026-09-18

### Added

- Added a `serve` script to `packages/website-generator`.
- Added documentation around additional Handlebars.js helpers available for use
  in templates.
- Added documentation around developing and building website-generator locally
  with `npm link` for use in other local projects.

### Changed

- Upgraded Node.js to `24.15.0`.
- Added the `@website-generator` prefix to all package names.
- Changed the version in `package.json` for `@website-generator/monorepo`
  to `0.0.0`.
- Deprecated `.node-version` in favour of `mise.toml`
- Upgraded `typescript` to `6.0.3` for `packages/website-generator` and
  `website`.
- Updated Docusaurus to `3.10.2`.
- Updated `@types/node` to `24.2.0` for `packages/website-generator`.
- Updated the organisation of pages and sections across the documentation
  website.
- Updated the documentation around templates, types of templates, the template
  lookup, variables and helpers.

### Removed

- Removed `npm` from `mise.toml`.

### Fixed

- Corrected the version listed in `package.json` for
  `packages/website-generator`.
- Resolved an issue with running `npm install` by updating the version of the
  `@tsconfig/node24` package from `20.1.4` to `24.0.0`.
- Fixed an issue with the template lookup where the Markdown front matter
  `title` was being passed to `getContentTemplate` instead of the Markdown file
  name.

## [1.0.0-alpha.10] - 2025-06-14

### Changed

- Upgraded Node.js to `^24.2.0` and npm to `^11.3.0`.

### Fixed

- Fixed the `website-generator` bin script.

## [1.0.0-alpha.9] - 2024-05-19

### Added

- Added `removeComments` to `tsconfig.json`.
- Added the `nyc` package to enable code coverage reporting.
- Installed the Docusaurus package to `website`
- Added source map support to `packages/website-generator`.

### Changed

- Moved the `generate` method out of `index.ts`.
- Updated the export of `index.ts` to use a default export.
- Updated `tsconfig.json` in `packages/website-generator` to use
  `@tsconfig/node20`.
- Upgraded `typescript` to `5.4.5` for `packages/website-generator` and `website`.
- Aligned the required node version across all packages to `^20.10.0`.
- Aligned the required npm version across all packages to `^10.2.3`.
- Moved the `generatorContent` method outside of `index.ts`.
- Moved the `generatorErrorDocuments` method outside of `index.ts`.
- Moved the `generateStaticFiles` method outside of `index.ts`.
- Moved the `clean` method in `index.ts` to its own utility.
- Upgraded Node.js to `20.10.0` and npm to `10.2.3`.
- Set up a monorepo structure.
- Moved documentation from `packages/website-generator/README.md` to `website`.
- Updated all instances of the `master` branch to `main`.
- Structured TypeScript module declarations in `packages/website-generator` as
  type packages.
- Improved code coverage reporting for `packages/website-generator` to use
  source maps.


### Removed

- The `index.test.ts` test file.
- An unused test script.
- The `callback` argument from `utils/readFile`.
- Unused `stylelint` dependency.

### Fixed

- Reset the `existsSync` stub in `utils/findFiles.test.ts`.

--------------------------------------------------------------------------------

## [1.0.0-alpha.8] - 2022-09-22

### Changed

- Upgraded Node.js to `16.17.0` and npm to `8.15.0`.
- Updated the `clean` method to ignore exceptions if the build path does not
  exist.
- Upgraded `postcss` to `8.4.16`.
- Upgraded `dompurify` to `2.3.4`.
- Upgraded `@ltd/j-toml` to `1.35.2`.
- Upgraded `jsdom` to `20.0.0`.
- Made the `proxyquire` dev dependency version static.
- Upgraded `typescript` to `4.8.3`.

--------------------------------------------------------------------------------

## [1.0.0-alpha.7] - 2022-09-18

### Fixed

- Fixed an unclosed `id` HTML attribute on footnote refs so that the `href`
  attribute will now work.


--------------------------------------------------------------------------------

## [1.0.0-alpha.6] - 2022-07-23

### Added

- Added support for named pages and a home page in the template lookup.

### Fixed

- Fixed the `ascending` argument for the `sort` Handlebars.js helper to use hash
  arguments, e.g. `{{#sort object 'property' ascending=true}}`.

--------------------------------------------------------------------------------

## [1.0.0-alpha.5] - 2022-02-12

### Added

- Added improvements to project documentation in the README.

### Fixed

- Fixed a missing dependency to `postcss` by adding it in `package.json`.
- Fixed an error in `findFiles` that is caused by certain directories not
  existing, e.g. `./helpers/`.

--------------------------------------------------------------------------------

## [1.0.0-alpha.4] - 2022-02-12

### Added

- Added a `markdownify` Handlebars.js helper.
- Added support for custom Handlebars.js helpers to be loaded from the
  `./helpers/` directory.

### Fixed

- Fixed footnote linking by including a `fnref` id on inline footnote links.

--------------------------------------------------------------------------------

## [1.0.0-alpha.3] - 2022-01-30

### Added

- Added improvements to project documentation in the README.

--------------------------------------------------------------------------------

## [1.0.0-alpha.2] - 2021-08-20

### Added

- Added support for configurable 404 page titles by setting a value for
  `errorDocument404Title` in `website-generator.config.json`.

### Security

- Added `npm@1.27.0` as the preferred npm engine.

--------------------------------------------------------------------------------

## [1.0.0-alpha] - 2021-06-07

### Added

- Everything.

[Unreleased]: https://github.com/dfranklinau/website-generator/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/dfranklinau/website-generator/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-beta.2...v1.0.0
[1.0.0-beta.2]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-beta.1...v1.0.0-beta.2
[1.0.0-beta.1]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-beta...v1.0.0-beta.1
[1.0.0-beta]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.10...v1.0.0-beta
[1.0.0-alpha.10]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.9...v1.0.0-alpha.10
[1.0.0-alpha.9]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.8...v1.0.0-alpha.9
[1.0.0-alpha.8]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.7...v1.0.0-alpha.8
[1.0.0-alpha.7]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.6...v1.0.0-alpha.7
[1.0.0-alpha.6]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.5...v1.0.0-alpha.6
[1.0.0-alpha.5]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.4...v1.0.0-alpha.5
[1.0.0-alpha.4]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.3...v1.0.0-alpha.4
[1.0.0-alpha.3]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha.2...v1.0.0-alpha.3
[1.0.0-alpha.2]: https://github.com/dfranklinau/website-generator/compare/v1.0.0-alpha...v1.0.0-alpha.2
[1.0.0-alpha]: https://github.com/dfranklinau/website-generator/releases/tag/v1.0.0-alpha
