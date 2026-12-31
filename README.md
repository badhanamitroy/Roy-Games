# Roy Games

## Run
`index.html` double-click করলেই চলবে।

## Game add
`games.js`-এর `GAMES` list-এ একটা block যোগ করো:

```js
{
  id: "my-game", title: "My Game", category: "Multiplayer",
  description: "A short description of the game.",
  url: "https://my-game.example.com", thumb: "", icon: "🎮",
  hosted: true, newTab: false
}
```

- `id` unique রাখো; `category` নতুন হলে sidebar-এ নিজে থেকেই যোগ হবে।
- Live hosted game হলে `hosted: true` দাও; এর URL সরাসরি `url`-এ বসাও।
- `thumb`-এ image path দিলে সেটি card cover হবে; না দিলে `icon` দেখাবে।
- কোনো game iframe-এ না চললে `newTab: true` দাও।
- নিজের game রাখতে `games/<name>/index.html` বানিয়ে সেটির path `url`-এ বসাও।
- খসড়া game-এর `url` ফাঁকা রাখলে সেটি “Coming soon” হিসেবে দেখাবে।

## Deploy (free)
- Vercel: GitHub-এ push করে import করো (Framework: Other, build command ফাঁকা)।
- অথবা GitHub Pages: Settings > Pages > Deploy from branch।
