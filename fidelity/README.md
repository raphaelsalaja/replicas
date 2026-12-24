# Fidelity

Checks each replica against the real app it copies, value by value.

- `targets/<style>.ts` lists the states to compare: where the real element lives, how to reach the state, and the matching replica element. A part selector can end in `::before` or `::after` when one side draws that part with a pseudo-element.
- `references/<style>/<slug>/<state>-<theme>.json` holds the computed values read from the real app. The cropped `.png` next to it stays out of git, because screenshots of logged-in apps can show account details. Find it locally or in the capture run's `references-<style>` artifact.
- The `Fidelity` workflow diffs every replica against those references on each pull request, comments a summary and uploads side-by-side compare pages in the `fidelity-report` artifact. Running the workflow by hand recaptures the references and opens a pull request when the real apps change. The captures and the diff run on macOS, because many styles set text in its system font.

## Matching a style exactly

A part comparison only covers the two or three elements a target names, so a component can pass while most of what it shows is wrong. A reference that has `marks` is held to more: every run of text, icon and box painted inside the first part is compared by position, size, colour and shape. To bring a style up to that:

1. Capture its references on a Mac. Linux has none of the system fonts, so text draws in DejaVu Sans and every size measured from it is wrong. The capture refuses those.
2. Point the first part of each target at the whole component, not at a piece of it. Padding, borders and alignment around the piece go unchecked otherwise.
3. Give the component the same content as the real example. Export `<Name>Specimen` from `apps/docs/specimens/<style>.tsx` and set the target's replica url to `/fixture/<slug>?specimen=<Name>`. Without that, most differences are only different words. A specimen's overall width is compared too.
4. Draw the app's own icons with a CSS mask on the shared svg. The reference JSON has each icon's `svg`.
5. Fix what `pnpm fidelity:check <style>` still lists. Each line is a value to copy.

When the real app's example wraps the component in an element the replica doesn't have, set `frame` on the part to measure both from the matching outer element.

Then look at what `fidelity:check` prints under "pictures differ". The values only cover the CSS properties the probe reads, so two sides can agree on every one and still look different: a faded parent, a blend mode, a mask, or a font file without the app's stylistic sets. The check compares the two screenshots and names solid patches that differ, ignoring the thin edges antialiasing leaves. It never fails a run. Each patch is either different content, such as another photo, or a property to add to `fidelity/lib/probe.ts`. It needs the reference `.png`, so it only runs where the references were captured.

An `ignore` hides a difference for good, so only list a property when it differs and the two still look the same, such as padding the real app puts on a parent.

## Login sessions

Styles whose targets sit behind a login need a saved session before the capture job can reach them.

`fidelity:login` opens Google Chrome, Vivaldi or Dia, the first one installed, in its own profile under `.match/fidelity/login`, and connects only after you press Enter. Google won't sign in to a browser that Playwright launched, so this lets Google sign-in work. Set `FIDELITY_BROWSER` to another Chromium browser's executable to use that one. With none installed, it falls back to Playwright's Chromium.

```sh
pnpm fidelity:login linear
base64 < .match/fidelity/auth/linear.json | gh secret set STORAGE_STATE_LINEAR
```

`FIDELITY_ENV` holds the variables the target URLs read, such as `LINEAR_WORKSPACE` and `LINEAR_ISSUE`, one `NAME=value` per line for every style:

```sh
printf 'LINEAR_WORKSPACE=acme\nLINEAR_ISSUE=ENG-1\n' | gh secret set FIDELITY_ENV
```

Sessions expire. When a capture run reports the login page instead of the app, run the two commands again.

## Saved pages

Linear is measured from pages saved out of a signed-in browser, so nobody has to be signed in while its references are captured. A page is saved once and can be opened again offline, as often as needed.

- A saved page is `.match/fidelity/pages/<style>/<page>-<theme>.json`: the page's HTML, its stylesheets and fonts, and the values typed into it. That folder stays out of git, because a page holds whatever the account holds.
- To save one, open the app in a 1280x720 window, paste `fidelity/save.js` into the browser's console and run `savePage("issues")`. Do it once in light and once in dark, then move the two files there.
- A target opens one with `reference: { page: "issues" }` in place of a `url`. Setup steps work as usual. Hover and keyboard focus work too, because the stylesheets are there.
- A saved page runs no scripts. Anything the app does from a script, such as opening a menu, has to be open when the page is saved. How it moves is recorded separately, as below. Animations the stylesheet runs by itself still play, so a target's `motion` steps can replay those.
- `trueScale: true` on a style captures at the screen's real 2x scale, where Chromium keeps half-pixel borders and text heights.

Nothing personal may reach `references/`, which is public:

- Swap words someone wrote for neutral ones in a setup step, before anything is measured, and give the specimen the same words. `words()` in `targets/linear.ts` does this.
- Swap photos for a plain grey picture, with `plainPhoto`.
- Swap the app's own icons for a plain square of the same size, with `plain()`. Their size, place and colour are then compared, but not their drawing. The small marks a component draws itself, such as a chevron or a tick, are compared in full.
- A part that ignores `marks` keeps none, so its words aren't stored.

Search the new references for names, emails and ids before committing them.

## Recorded motion

Many apps move their popups from a script, so a saved page can't replay them. Record them once in the live app:

1. Paste `fidelity/save.js` into the console, as for saving a page.
2. Run `recordMotion("menu", "<selector of the part that moves>")`. Open the popup, wait a moment, then close it.
3. Run `recordMotion.stop()`. It returns the opacity and scale of every frame, opening and closing, as JSON.
4. Put that in `fidelity/motion/<style>.json`, and point a target at it with `motion: { part: "Popup", reference: [], replica: [steps that open it], close: [steps that close it], recorded: "menu" }`.

The check plays the replica and sets it against the recording. Every frame the app drew has to be a value the replica passes through within 17 ms of that moment, give or take 0.04 of opacity and 0.0012 of scale. The replica is played at a tenth of its speed and timed by the clock the browser animates to, so a slow machine reads the same values as a fast one. If it still misses a frame, it's played again, and the smoothest take counts.

## Desktop apps

Cursor and Codex can't run in CI. Capture them on a Mac with the app installed, then commit the references:

```sh
pnpm fidelity:desktop cursor
pnpm fidelity:desktop codex
```

Each run starts a separate instance of the app with remote debugging on, using its own profile in `.match/fidelity/desktop/<style>`, so your normal window is untouched.

- Cursor starts signed out in that profile, so only the sign-in screen is captured until you sign in there once.
- Codex reads its login from `~/.codex`, so it opens signed in.
- Neither app follows an emulated colour scheme, so desktop targets are light only. Dark needs a theme switch inside the app.
- The references are captured on macOS, and CI compares them there, fonts included. Linux can't render the system font, so a diff run there marks the rendered font of desktop targets, and of any web reference rendered in a macOS system font such as SF or Menlo, as not verified. Text in those fonts is wider there too, so its sizes differ.
- A font the replica can't ship, such as Grok's X VF, goes in the style's `proprietaryFonts`. Its rendered font is not verified on any platform. The replica falls back to the system font, so text can wrap differently on Linux, where heights in those targets are not verified. Where only some of a site's pages use such a font, as Clerk's docs do, name it in the target's `foreignFont` instead: the position and size of each piece of text, and of the parts themselves, are then not verified, while the words, size, weight, colour, icons and boxes still have to match.
- An `outline: auto` focus ring draws in the platform's own colour, so its colour isn't compared when both sides use it.

## Working locally

With the docs running on port 3000:

```sh
pnpm fidelity:reference geist   # capture references from the real web app
pnpm fidelity:check geist       # capture the replica and list every value that differs
```

`FIDELITY_WORKERS` sets how many pages `fidelity:reference` captures at once (4 by default).

`fidelity:check` takes any number of slugs after the style. `fidelity:reference` and `fidelity:desktop` take an optional slug and state, such as `pnpm fidelity:reference geist button primary-focus-visible`, to recapture one target without rewriting the rest.

## Focus states

Reach keyboard focus with a `{ tabTo: selector }` setup step on both sides, not `force: ["focus-visible"]`. The step focuses the element, then presses Shift+Tab and Tab so the browser treats it as keyboard focus, and keeps pressing Tab until the element or something inside it has focus. Forcing the pseudo-class misses rings that an app draws from attributes its JavaScript sets on keyboard focus, and rings drawn on a wrapper through `:focus-within`. Map the part that paints the ring, which may be a wrapper or a pseudo-element. Where the real app shows no ring after a click, add a `focus-pointer` state that clicks the element instead.

Both use the same headless Chromium. Capture references and the replica in the same browser: Chromium versions round 0.5px borders differently, which shifts heights by a pixel.

## How values are compared

- Lengths match within 0.5px, marks within 0.25px, colours within a few channels, and durations exactly.
- The replica stands on the same background colour as the reference, and a clear box reads the same as one filled to match what is behind it.
- A fill or ring drawn on a `::before` or `::after` that covers the whole element is folded into the element's Fill and Shadow. That way a replica that paints the same thing on the element itself still matches.
- A pseudo-element that paints nothing is ignored.
- Transitions are compared as one list of property, duration, easing and delay.
- Text properties are skipped on elements with no text of their own.
- Gaps are skipped on elements with one child.
- A radius of at least half the box counts as a pill on both sides.
- A part that a target animates leaves its transitions to the Motion rows.
- Motion the reference never recorded is Not Verified, not a failure.
- Animations pair with their closest match on the other side, so the same property animating more than once is compared one to one. A target's `motion.ignore` drops animations whose `property duration easing` starts with a listed prefix, for motion that belongs to content only one side has.
- A sampled duration is skipped when the reference also recorded that property exactly. A keyframe value that still holds a `var()` is Not Verified.
- When the reference has a sub-pixel border that the current Chromium draws as 1px, the element's height and width, and its pseudo-elements', allow that difference.
- Off macOS, a `::placeholder` height measured in a macOS system font is Not Verified, like the rendered font.

## Status in fidelity.json

Every style has every component, and `fidelity.json` lists them all. When the real app has no such component, mark it `concept`: `from` says which of the app's parts it is designed from, and `note` says where the app was searched. A concept has no target and no references, and the site and its prompts say it isn't copied from the app.

`measured` means a reference exists for the component and the latest diff passes. `scripts/check-contract.mjs --results .match/fidelity/results` enforces that for every style with a file in `fidelity/targets`. For a style without one, the same problems are warnings until its targets are written. Anything not yet backed by a reference stays `partial` or `derived`. The check lists those as not verified, and warns when a component passes but hasn't been marked `measured` yet.
