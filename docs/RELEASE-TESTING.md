# LarriVerse release testing: start here

The current candidate has 40 playable games and an 82-image desktop/mobile gallery (the lobby and each cabinet in both viewports). KidsCoin has six twenty-question lessons; each practice round asks three questions. Repair Café has a saved sixty-repair journey.

Automated checks provide evidence. The hands-on desktop, physical-phone, gallery, print, and final release checks remain human decisions.

## 1. Confirm the live candidate

Open [Deployment Readiness](https://larrinamsalva.github.io/larriverse-arcade/qa/readiness.html). Confirm **5/5**, **40/40** routes, and hidden private files. Keep the displayed source commit with your test notes. If it changes during testing, confirm which build the reports and gallery describe before final approval.

## 2. Test on the desktop or laptop

Open [Guided QA](https://larrinamsalva.github.io/larriverse-arcade/qa/), select **Desktop or laptop browser**, and enter the actual device/browser and tester name or initials.

Start with these recent changes, then complete all 40 cabinet tasks shown by the console:

| Game | Check during play |
| --- | --- |
| KidsCoin Family | Six lessons show 20 questions each and 120 total. Open learning without a parent PIN, finish a three-question round, and confirm a chore reward still waits for parent approval. |
| Repair Café | Complete representative repairs, try a later step first, read the feedback, and confirm the sixty-repair journey saves and resumes. |
| Traffic Town | Check representative signs from the 120-sign, twelve-chapter journey, including saved progress and explanations. |
| Street Safety Scout | Complete two fifteen-stop routes, confirm three scenes from each of the five safety zones per route, and verify the second route uses unseen scenarios. |
| Weather Watchers | Check all four ranks in the sixty-challenge journey, including sky scenes and forecast panels in light and dark themes. |
| Garden Grow & Harvest | Check all four ranks in the eighty-challenge journey, including tools, plants, harvesting, and freshness guidance in light and dark themes. |
| Bubble Resonance | Shoot and clear a field, check visible numbered bubbles and aim, cross a chapter boundary, and inspect the illustrated scenes in light, dark, and high contrast. The complete journey has eighty stages. |
| Dino Discovery, Spider Scout, Helping Hands | Follow the respective picture-world checks in the [full release checklist](RELEASE-CHECKLIST.md), including science or first-aid content review by an appropriate human reviewer. |
| Creature Catcher and Road Trip Quest | Change the learning path, play, reload, and confirm the selected path and local progress persist. |

Complete the six device-wide checks: controls, accessibility, backup/restore, privacy, sound, and device comfort. Review the Goals, Learning Day, Passport, and Family Report print output using the [full release checklist](RELEASE-CHECKLIST.md). Mark only checks you actually completed. Export the desktop QA JSON once the report is complete.

## 3. Test on a real phone

Open the same [Guided QA link](https://larrinamsalva.github.io/larriverse-arcade/qa/) in the phone's normal browser and select **Physical phone browser**. Use the real phone/browser description and tester name or initials.

Complete all 40 cabinet tasks with touch, then all six device-wide checks. Include scrolling, orientation, enlarged text, contrast, reduced motion, sound, and backup/restore. Desktop mobile emulation cannot supply this report. Export the phone QA JSON and move it to the computer using your usual trusted method.

## 4. Review the gallery

Download the successful Browser QA gallery artifact, or use a verified gallery review pack prepared from the same candidate. Extract the ZIP and open `gallery-review/index.html` when using the prepared test pack; GitHub's gallery-only artifact places `index.html` at its root.

Inspect all 82 images for readable controls, clipping, useful alt text, and private data. The gallery begins pending. Approve or reject each image based on your inspection, complete the five gallery checks, and export the gallery approval JSON only when every image has genuinely passed.

## 5. Keep these three files

| Evidence file | Produced by |
| --- | --- |
| Desktop QA JSON | Guided QA on the actual desktop/laptop |
| Physical-phone QA JSON | Guided QA on the actual touch-capable phone |
| Gallery approval JSON | The offline gallery review |

Open the [Release Room](https://larrinamsalva.github.io/larriverse-arcade/qa/release-room.html), check the deployment identity, and import all three files. Resolve every failure before exporting its private evidence bundle.

Import that bundle into [Final Approval](https://larrinamsalva.github.io/larriverse-arcade/qa/release-approval.html). Make the final human decision only after the required play, touch, sound, accessibility, backup, privacy, visual, and print checks are complete. Keep the evidence private until the repository's documented release process is ready to use it.

A green automated run, a reachable route, or this guide does not mark a human check as passed. The existing approval verifier, image hashes, code ancestry, and release workflow remain required before a formal release tag.
