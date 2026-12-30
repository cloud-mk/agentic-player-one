# GPT handbook regression checks

These development checks do not add dependencies to the handbooks. Readers can still open the HTML and Markdown directly.

With Node.js 20 or newer and an installed Chromium, Chrome or Edge:

```sh
npm ci --prefix gpt
npm test --prefix gpt
```

Set `GPT_BROWSER_BIN` if the browser is not in a standard location. Set `GPT_TEST_ARTIFACTS` to choose the directory for the temporary browser profile; it is removed after the checks. Without that variable the tests use the ignored `gpt/.test-artifacts/` directory.

The checks open both HTML files with `file://` while offline. They verify all 84 copied prompts against Markdown, chapter names, iteration inputs and action boundaries, source-return navigation, terminology interaction, internal links and script errors. They do not execute any development, GitHub, publishing or deletion instructions contained in the prompts.
