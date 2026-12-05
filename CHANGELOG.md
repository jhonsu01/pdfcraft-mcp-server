# Changelog

## [1.0.4] - 2026-12-05
### Fixed
- `PDFCRAFT_DIR` naming a folder called like the app (e.g. `D:\Tools\PdfCraft`) was taken for the macOS executable and
  the folder above it was searched, so `pdfcraft-cli` was not found. Now that only happens when the folder does not
  hold the CLI.
### Added
- PdfCraft is also found in `C:\Program Files\ArtCraft\PdfCraft`, where the ArtCraft Launcher installs the Craft apps.
### Verified
- Windows 11: unit tests (new install-detection tests fail on 1.0.3) and every end-to-end check pass.

## [1.0.3] - 2026-10-13
### Added
- DeepSeek Harness: the plugin folder in the Craft Bridges marketplace is also a Harness bundle (`cordis.patch.yml`
  inserting Harness's own MCP client, `@deepseek-ai/dsh-mcp-client`, over stdio with a 1-hour tool timeout).
  Install it with `github:jhonsu01/craft-marketplace#path:/plugins/pdfcraft-mcp-server` in *Plugins → Add plugin*.
- Server instructions: when the app has a tool that delivers files (`present` in Harness), also call it with the
  output files, so they appear as cards that open in the app.
### Verified
- DeepSeek Harness 0.2.0-rc.2 on Windows 11: installed from GitHub, tools listed as `mcp__<server>__<tool>`, outputs
  shown as cards that open in Harness's viewer. Windows 11 and Debian 12 end-to-end checks pass.

## [1.0.2] - 2026-10-13
### Added
- Every result that names output files now carries `files_markdown`: ready-made links (percent-encoded `file:///`
  URLs) to each file and folder written, and the server instructions ask the assistant to show them as given. Paths
  with spaces, accents or parentheses no longer break the links, so agent apps (Codex, SunsamCode, Claude...) can
  open every output from the chat, also when a tool writes many files.
### Verified
- Windows 11 and Debian 12 (Docker): 29/29 end-to-end checks each (new: every `files_markdown` link is a valid
  `file:///` URL to an existing output); the `.mcpb` and the Codex plugin tested unpacked.

## [1.0.1] - 2026-10-10
### Added
- Codex (OpenAI) plugin: each release also ships `pdfcraft-mcp-server-<version>-codex.zip` with
  `.codex-plugin/plugin.json` and `.mcp.json` (a local stdio server, `node ./dist/bundle.cjs`), built by
  `npm run pack:codex` from the same bundle and manifest as the `.mcpb`. The plugin is also listed in the
  [Craft Bridges](https://github.com/jhonsu01/craft-marketplace) Codex marketplace, which delivers updates.
- No changes to the tools.
### Verified
- Windows 11 and Debian 12 (Docker): all end-to-end checks pass; the `.mcpb` and the Codex plugin tested
  unpacked; the plugin installed from the marketplace with the Codex CLI and a tool call answered.

## [1.0.0] - 2026-10-09
### Added
- MCP server on PdfCraft's own headless engine (`pdfcraft-cli mcp`), one private engine per job, calls sent
  one at a time so document ids carry from one call to the next.
- 21 tools: `get_pdf_info`, `extract_text`, `render_pages`, `split_pdf`, `merge_pdfs`, `extract_pages`,
  `edit_pages`, `create_pdf`, `add_content` (watermarks, headers/footers, backgrounds, text, images, links),
  `protect_pdf`, `redact_pdf`, `fill_form`, `sign_pdf`, `convert_pdf` (Word, HTML, RTF, text, images, PDF/A),
  `optimize_pdf`, `ocr_pdf`, `compare_pdfs`, `list_pdf_tools`, `run_pdf_tools` (any of the 131 engine tools,
  `$docs` / `$steps` references), `open_in_pdfcraft`, `get_pdfcraft_status`.
- Windows, macOS and Linux: the installation is found without setup (Program Files, deb/rpm in /usr/bin,
  tar.gz in /opt/pdfcraft/bin, PdfCraft.app plus the CLI zip, PATH); `PDFCRAFT_DIR`, `PDFCRAFT_CLI`,
  `PDFCRAFT_APP`, `PDFCRAFT_ROOT` settings.
- Input schemas use plain arrays only (no JSON Schema tuples), so APIs that reject tuples accept every tool.
- README in 9 languages.
### Verified
- Windows 11 and Debian 12 (Docker, headless, PdfCraft 0.4.0 tar.gz): 28/28 end-to-end checks each.
  macOS is supported by the same code paths but not yet tested on a Mac. OCR needs PdfCraft's models.
