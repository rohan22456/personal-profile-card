# Midnight Aurora

A responsive personal profile card for **Rohan Raj**, Frontend Developer. The front highlights JavaScript, React.js and Tailwind CSS. Visitors can flip the card to read a short introduction, copy Rohan’s email address or download his contact details.

## Run locally

Download or clone the project, keep the files together and open [index.html](index.html) in a modern browser. The page works offline without a package manager, build step or local server.

## Features

| Control | Behaviour |
| --- | --- |
| Sun or moon | Switches between dark and light themes. The card starts in dark mode and remembers the selection when browser storage is available. |
| About me / Back to profile | Flips between the skills and biography while keeping both contact actions available. |
| Copy email | Copies the address and displays a confirmation. If clipboard access is blocked, the card selects the address for manual copying. |
| Save contact | Downloads `Rohan-Raj.vcf`, a vCard containing the name, role and email address. |

## Implementation

The page uses semantic HTML, CSS and vanilla JavaScript. React.js and Tailwind CSS appear as profile skills. The page has no runtime framework dependencies.

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Profile content, inline RR monogram, skill icons and controls |
| [style.css](style.css) | Theme colours, responsive layout, typography and flip animation |
| [profile.js](profile.js) | Theme persistence, pointer interaction, card state, clipboard handling and vCard generation |
| [aurora.svg](aurora.svg) | Violet and cyan artwork that responds to pointer movement on hover-capable devices |

## Accessibility

- Native buttons and a download link support keyboard navigation with visible focus indicators.
- The hidden card face uses `inert` to keep it out of the tab order and accessibility tree.
- A polite live region announces clipboard feedback.
- The `prefers-reduced-motion` setting disables animated transitions and pointer-driven background movement.

## Customisation

- **Email** — Edit the read-only input’s `value` in [index.html](index.html). Both contact actions use this value.
- **Name and role** — Update the page title, accessible label, profile text, monogram and download filename in [index.html](index.html). Update the vCard fields `N`, `FN` and `TITLE` in [profile.js](profile.js) as well.
- **Appearance** — Edit the colour variables under `:root` and `[data-theme=light]` in [style.css](style.css).

## Manual test checklist

1. Check both card faces at 320 px and at desktop width. Confirm the content stays readable without horizontal scrolling.
2. Switch themes and reload the page. If storage is enabled, the selected theme should persist.
3. Use Tab to reach each control and Enter to activate it. Check that the focus indicator remains visible.
4. Try **Copy email** with clipboard access allowed and blocked. Verify the copied or selected address.
5. Open the downloaded vCard in a text editor and compare its fields with the profile.
6. Enable reduced motion in the operating system and verify that switching faces is immediate.

## Development and credits

Rohan Raj used OpenAI Codex for code generation, design iteration, debugging and accessibility checks.

Inter and Space Grotesk are bundled locally under the SIL Open Font License 1.1. Keep the [Inter licence](inter-LICENSE.txt) and [Space Grotesk licence](space-grotesk-LICENSE.txt) with their respective font files when redistributing the project.
