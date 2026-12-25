# Roshidere Companion 1.1

A SillyTavern panel for the Roshidere Living World card (made for V5.4, and still works with V5.2 and V5.3). It shows where you are, who is there and everyone's romance meter, with pictures and a map.

It uses no tokens. It only reads the header and hearts lines the card already writes. It adds nothing to the prompt, calls no model and loads every picture from its own folder.

## New in 1.2.0: SillyTavern and Lumiverse, and a real window

- **One folder for both apps.** The same GitHub repository installs in SillyTavern and in Lumiverse.
- **It behaves like a window.** Drag it by its top, pull any edge or corner to resize it. Double-click the top to put it back. It remembers its place and size. Maps and picture windows do the same on a wide screen.

**Lumiverse:** Extensions → Install from Source → paste the link of your repository. It needs no permissions.
**SillyTavern:** Extensions → Install extension → paste the same link.

The files must lie at the top of the repository: `spindle.json` and `manifest.json` have to be visible on its first page, not inside a folder. If Lumiverse says "No spindle.json found", that is the reason.

## Install

1. Unzip. You get one folder called `Roshidere-Companion`.
2. Put that folder in `SillyTavern/data/default-user/extensions/`. If you use another user name, use that folder instead of `default-user`.
3. Reload SillyTavern. The panel appears at the top right.
4. When SillyTavern asks whether the card may use its regex scripts, allow it. They draw the bars in the chat.

To update later, replace the folder.

## What it does

- **Chat:** replies show romance bars only for people in the scene. The full roster box under each reply is hidden. It is still in the message, so the card keeps working. You can bring it back in the settings.
- **Panel:** people in the scene on top, everyone else below with their current number. If the card forgets to list someone, the last known number stays. Swipes, edits and deleted messages correct themselves.
- **Tap a person:** a bigger portrait, how their meter moved, and other looks. Changing the look pins it for this chat.
- **Outfits by arc:** the same page lists what that person wears in each arc, with the current arc on top and a portrait beside it. The list comes from the card and is stored in the extension, so it costs no tokens.
- **Portraits** follow the volume you are in and the kind of scene: uniform, day clothes, yukata, maid café, winter coat.
- **Places** use day, sunset or night pictures when there are some. Arrows show more.
- **Map:** tap the small map. There is a city map, the Seirei campus, and the coast and mountains for the trips. A pink dot marks you. While travelling it draws the route.
- **Strip above each reply:** tap it to look back at that scene.
- **Settings (gear):** wrong place, order of the list, colour pictures only, copy everyone's numbers for a new chat.

## Good to know

- The novels never give a street map. The city layout is ours, built from the walking times and districts in the card.
- No usable picture was found for Aoi, Nao, Riho, Kirika, Misu, Taiki, Ryuuichi, Mikhail, Asae, Natsu and Kanau. They show a coloured symbol.
- Family members, other adults and Kanau never get a meter, as in the card.
- To use your own picture for a place or person, replace the file with the same name in `images/`.
- Picture sources are in `CREDITS.md`.

## New in 1.1

- Outfits by arc on every main character's page.
- Tapping an old meter change now opens that scene when SillyTavern has not loaded the message yet. Before, nothing happened.
- Deleting the message you were looking back at returns the panel to now.
- Taiki's full name is shown and recognised.
