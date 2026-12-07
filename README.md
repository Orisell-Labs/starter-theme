# Orisell Starter theme

The theme [Orisell](https://orisell.com) gives new stores. Copy it, make it yours, zip it, upload it.

It is a complete theme, not a skeleton: home, product, collection, cart, checkout, customer account, blog, search and error pages are all there.

Its templates are written in [Orilet](https://github.com/Orisell-Labs/theme-docs/blob/main/docs/03-template-language.md) (Orisell Language for Expressive Templates), the Orisell template language.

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

## What is inside

```text
theme/
  theme.json     name, version, theme settings and style presets
  layouts/       base.html, the shell of every page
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
| How settings become CSS variables | `snippets/tokens.html` |
| The overall look | `assets/theme.css` |
| One section's look | `assets/section-<name>.css` |
| What is on the home page | `templates/home.json` |
| Header and footer | `sections/header.html`, `sections/footer.html`, `groups/` |
| Product cards | `snippets/product-card.html`, `snippets/catalog-card.html` |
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
