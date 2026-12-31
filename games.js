// নতুন game add করতে শুধু এই list-এ একটা block যোগ করো।
// icon : thumbnail না থাকলে card-এ দেখানো emoji
// hosted: Roy-এর live hosted game হলে true দাও
// url  : game-এর link (https://...) অথবা নিজের folder (games/my-game/index.html)
const GAMES = [
  {
    id: "desk-duel", title: "Desk Duel", category: "Multiplayer",
    description: "বন্ধুর সঙ্গে মুখোমুখি হও—ডেস্কের লড়াইয়ে কে জিতবে?",
    url: "https://desk-duel-kgpd.onrender.com", thumb: "", icon: "⚔️", hosted: true, newTab: false
  },
  {
    id: "crease-clash", title: "Crease Clash", category: "Multiplayer",
    description: "ক্রিকেটের মাঠে নামো—দেখাও তোমার ব্যাটিং স্কিল!",
    url: "https://crease-clash.onrender.com", thumb: "", icon: "🏏", hosted: true, newTab: false
  },
  {
    id: "chor-dakat-babu-police", title: "Chor Dakat Babu Police", category: "Multiplayer",
    description: "চোর, ডাকাত, বাবু নাকি পুলিশ—তোমার ভাগ্যে কে আছে?",
    url: "https://chor-dakat-babu-police-vmnw.onrender.com", thumb: "", icon: "🕵️", hosted: true, newTab: false
  },
  {
    id: "dot-tap", title: "Dot Tap", category: "Multiplayer",
    description: "২০ সেকেন্ডে যত বেশি পারো dot tap করো। Roy Games-এর ছোট্ট demo!",
    url: "games/demo/index.html", thumb: "", icon: "🔴", hosted: false, newTab: false
  }
];
