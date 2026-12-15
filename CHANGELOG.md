# Change Log
All notable changes to this project will be documented in this file.
This project adheres to [Semantic Versioning](http://semver.org/).

## Unreleased

## [0.2.0] - 2026-12-15
### Changed
- **Breaking:** require Node.js 22 or newer for `image-size` 2.3.

### Fixed
- Update `image-size` to address CVE-2025-71330 ([#29](https://github.com/posthtml/posthtml-img-autosize/issues/29)).
- Reject the processing promise when a remote image cannot be decoded.

## [0.1.5] - 2020-06-08
### Fixed
- Round `width` and `height` to whole numbers.
- Fix images fetching via HTTPS ([#15]).

## [0.1.4] - 2019-03-20
### Added
- Option `questionMarkAsVersion` for handling images with a version in their URL.

## [0.1.3] — 2018-06-28
### Fixed
- Skip images where neither width nor height is "auto".
- Refactor code and fix some minor bugs ([#13]).

## [0.1.2] - 2018-02-25
### Added
- Added support for file paths relative to HTML file.
- Changed supported Node version (now 4).
- Removed dependency "Bluebird", using native Promises.

## [0.1.1] - 2016-01-19
### Added
- Autosize remote images.
- Autosize BMP, SVG, TIFF, and WebP.


[0.1.5]: https://github.com/posthtml/posthtml-img-autosize/compare/0.1.4...0.1.5
[0.1.4]: https://github.com/posthtml/posthtml-img-autosize/compare/0.1.3...0.1.4
[0.1.3]: https://github.com/posthtml/posthtml-img-autosize/compare/0.1.2...0.1.3
[0.1.2]: https://github.com/posthtml/posthtml-img-autosize/compare/0.1.1...0.1.2
[0.1.1]: https://github.com/posthtml/posthtml-img-autosize/compare/0.1.0...0.1.1

[#13]: https://github.com/posthtml/posthtml-img-autosize/pull/13
[#15]: https://github.com/posthtml/posthtml-img-autosize/pull/15
