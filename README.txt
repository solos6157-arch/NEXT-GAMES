NEXPLAY GAMING WEBSITE — QUICK START

FOLDER GUIDE
- index.html       Main website page
- style.css        Website design and responsive layout
- script.js        Search, category filters, and Play buttons
- games.json       Game names, descriptions, thumbnail paths, and play links
- assets/logo/     Put your website SVG logo here (logo.svg)
- assets/games/    Put each game's logo/thumbnail here

ADD YOUR REAL GAME LINK
1. Open games.json with VS Code or Notepad.
2. Find "playUrl": "PASTE_YOUR_GAME_LINK_HERE"
3. Replace PASTE_YOUR_GAME_LINK_HERE with your full game URL, including https://
   Example: "playUrl": "https://example.com/my-game"
4. Save the file and refresh the website. Clicking Play now opens that URL in a new tab.

ADD ANOTHER GAME
Copy the first game object in games.json, paste a comma between objects, then change:
- title: the game's name
- description: short description
- category: action, casual, or puzzle (these power the filter buttons)
- tagline: small label above the game name
- platform: small label beside the Play button
- image: path to the game's logo/thumbnail inside assets/games/
- playUrl: direct link where the game should open

IMPORTANT: games.json must remain valid JSON. Use double quotes around keys and text, and do not leave a comma after the final object.

PREVIEW ON WINDOWS
For the most reliable preview, open the folder in VS Code and use the Live Server extension:
1. Install "Live Server" in VS Code if you don't have it.
2. Right-click index.html.
3. Select "Open with Live Server".

You can also upload the whole folder to GitHub Pages or another static website host. Keep the folder structure intact.
The website sends visitors to your existing game link; it does not host or convert the game itself.
