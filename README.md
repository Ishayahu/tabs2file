# Tabs to File (Вкладки в файл)

A minimal browser extension that exports open tabs to a local UTF-8 text file with one click.

[Chrome Web Store](https://chromewebstore.google.com/detail/ehiokdgjmbbdicieodialhkhhfgagidc)

## Usage

Click the extension toolbar button and choose where to save `openedTabs.txt`. The intended format is `title|URL`, one tab per line, across all open windows.

## Development

In Chrome, open `chrome://extensions`, enable Developer mode, and load this directory as an unpacked extension. No build or external dependencies are required.

## Permissions and privacy

- `tabs`: read tab titles and URLs.
- `downloads`: save the export locally.

The original implementation makes no network requests, but logs URLs to the developer console. Exported files may contain sensitive browsing information.

## Status

The imported v1.0 source is the historical baseline. Known defects and Firefox support are tracked in Issues. Firefox compatibility is not yet verified. The store package has not been independently compared with these sources.

## License

MIT.
