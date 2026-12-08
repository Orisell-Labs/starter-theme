# Orisell Starter theme

**Orilet: Orisell Language for Expressive Templates**

The theme [Orisell](https://orisell.com) gives new stores. Copy it, make it yours, zip it, upload it.

It is a complete theme, not a skeleton: home, product, collection, cart, checkout, customer account, blog, search and error pages are all there.

Its templates are written in [Orilet](https://github.com/Orisell-Labs/theme-docs/blob/main/docs/03-template-language.md), the Orisell template language, and are the `.ori` files in `layouts`, `sections`, `blocks` and `snippets`. Themes written earlier with `.html` templates keep working.

## Quick start

**1. Get a copy.** Download or clone this repository. The theme is the `theme` folder; everything outside it is just for you.

**2. Change something.** For example, give it your own name in `theme/theme.json`, and a new default brand colour (the `primary_color` setting).

**3. Zip the `theme` folder.**

Windows (PowerShell or Command Prompt):

```powershell
tar -a -c -f my-theme.zip theme
```

macOS or Linux:

```bash
cd theme && zip -r ../my-theme.zip . -x '.*' '*/.*'
```

Or in Windows File Explorer, right-click the `theme` folder and compress it to a ZIP.

**4. Upload it.**

- To a test store: [admin.orisell.com/developers](https://admin.orisell.com/developers), **Themes**, **Import a package**. Create a sandbox store first if you have none.
- To your own store: [admin.orisell.com](https://admin.orisell.com), **Themes**, **Add theme**, **Import a theme**.

**5. Preview it.** An uploaded theme is not live. Preview it, adjust it in the visual builder, and make it live only when you are happy.

### Two ways to get a refused upload

- **Do not upload the "Download ZIP" file from GitHub.** It contains this README next to the theme. Zip the `theme` folder yourself.
- **Do not use `Compress-Archive` in Windows PowerShell 5.1.** It writes backslashes inside the ZIP, which the platform refuses.

## Or preview with the command line

With [`@orisell/cli`](https://github.com/Orisell-Labs/cli) (needs Node.js 22 or newer) you can skip the ZIP while you work. Run these in your copy of this repository; the tool picks up the `theme` folder.

```bash
npm install -g @orisell/cli
orisell login
orisell theme dev --store your-test-store
```

It works with sandbox stores only, and only you can see the preview.

## Editor setup

Any text editor works. Orilet is HTML with `{! ... !}` tags, so tell your editor to treat `.ori` files as HTML. In VS Code, add this to your `settings.json`:

```jsonc
{
  "files.associations": { "*.ori": "html" }
}
```

**VS Code extension.** The Orilet extension is on the Visual Studio Marketplace ([listing](https://marketplace.visualstudio.com/items?itemName=orisell.orilet), publisher `orisell`, id `orisell.orilet`). Search for `orisell.orilet` in the Extensions view. With the extension you do not need the setting above (remove it, because it takes priority over the extension).

## What is inside

```text
theme/
  theme.json     name, version, theme settings and style presets
  layouts/       base.ori, the shell of every page
  templates/     22 page templates (home, product, collection, cart, checkout, account, blog ...)
  groups/        header and footer
  sections/      40 sections
  blocks/        32 blocks you can place inside sections
  snippets/      26 reusable pieces
  assets/        CSS and JavaScript
  locales/       English (en) and Urdu (ur)
```

- **The `custom` section** is the free-form one: an empty band that accepts any block, nested up to 8 levels.
- **Sections marked `"legacy": true`** (14 of them, such as `hero` and `faq`) still work, but the builder no longer offers them for new pages. Build new things from the `custom` section and blocks.
- **Theme settings** cover colours (light and dark), fonts (system fonts only, nothing to download), layout, buttons, cards, cart behaviour and social links.

## Where to change what

| I want to change | Look in |
|---|---|
| Colours, fonts, spacing defaults | `theme.json` |
| How settings become CSS variables | `snippets/tokens.ori` |
| The overall look | `assets/theme.css` |
| One section's look | `assets/section-<name>.css` |
| What is on the home page | `templates/home.json` |
| Header and footer | `sections/header.ori`, `sections/footer.ori`, `groups/` |
| Product cards | `snippets/product-card.ori`, `snippets/catalog-card.ori` |
| Fixed texts | `locales/en.json`, `locales/ur.json` |

Most files begin with a comment that explains what they do and which settings they use.

## Before you change these

The builder protects the sections a store needs to sell: `checkout`, `cart`, `product-detail` and `header`. Keep those file names. Forms must keep `forms.<name>.action` and `forms.<name>.csrf_field`.

## Check your work

Open your uploaded theme in the code editor and look at **Problems**. This starter has no errors and no warnings; try to keep it that way.

Importing a ZIP makes sure the theme loads, but does not run theme check.

## Learn more

- [Theme developer documentation](https://github.com/Orisell-Labs/theme-docs)
- [Tutorial: build a section](https://github.com/Orisell-Labs/theme-docs/blob/main/docs/14-tutorial.md)
- [orisell.com](https://orisell.com) · [admin.orisell.com](https://admin.orisell.com) · [hello@orisell.com](mailto:hello@orisell.com)

---

© Orisell. All rights reserved. Licence to be announced.
