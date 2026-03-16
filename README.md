# DDG → Google Chrome Extension

A minimal Chrome extension that lets you quickly repeat a DuckDuckGo
search on Google.

It adds:

-   a **`G` button** next to the DuckDuckGo search field
-   a **`Ctrl + G` keyboard shortcut**

Both open the same search query on Google in a new tab.

------------------------------------------------------------------------

## Features

-   Works directly on DuckDuckGo search pages
-   Adds a lightweight **Google shortcut button**
-   Supports **keyboard shortcut (`Ctrl+G`)**
-   Opens results in a **new tab**
-   No tracking
-   No external dependencies
-   Very small (\~30 lines of JavaScript)

------------------------------------------------------------------------

## Installation

1.  Clone or download this repository:

``` bash
git clone https://github.com/yourname/ddg-google-extension.git
```

or download the ZIP and extract it.

2.  Open the Chrome extensions page:

```{=html}
<!-- -->
```
    chrome://extensions

3.  Enable **Developer Mode** (top right).\
4.  Click **Load unpacked**.\
5.  Select the extension folder.

The extension will now be active on DuckDuckGo.

------------------------------------------------------------------------

## Usage

1.  Go to DuckDuckGo.
2.  Search for something.
3.  Use either:

-   the **G button** next to the search box
-   or press **Ctrl + G**

Your search will open in **Google** in a new tab.

------------------------------------------------------------------------

## Project Structure

    ddg-google/
    │
    ├── manifest.json
    ├── content.js
    └── README.md

**manifest.json** -- Defines the extension and injects the script on
DuckDuckGo pages.\
**content.js** -- Adds the button and keyboard shortcut.

------------------------------------------------------------------------

## Permissions

This extension only runs on:

    https://duckduckgo.com/*

No data is collected or transmitted.

------------------------------------------------------------------------

## Why?

DuckDuckGo is great for privacy, but sometimes you may want to quickly
compare results with Google. This extension provides a fast one-click
way to do that without copying the search query manually.

------------------------------------------------------------------------

## License

MIT
