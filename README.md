<div align="center">

# 🃏 KARTU SIJI - THE GAME 🃏

### *Mas Muza & Sahra Cantik Battlefield*

**Fast. Loud. Friendship-testing.**
A free online card game for 2 to 4 players. Make a room, send the link, and let the battle begin.

`Version 2.1`

</div>

> 🎴 **Fan-made & original.** KARTU SIJI has its own name, its own artwork and its own twisted rules. It's not affiliated with or endorsed by any commercial card game publisher.

---

## 😈 Why it's different

Plenty of games ask you to play one card at a time. This one lets you go **wild**:

- 🔥 **Multi-play:** dump several cards with the same number or symbol in a single turn. The *last card you place* decides the color.
- 💥 **Stacking:** someone hits you with a +2? Hit back with a +2 or a +4. Someone hits you with a +4? Only another +4 will save you. The pile keeps growing until somebody has to eat it all.
- 🧠 **Strategic passing:** draw once, then keep or pass. Hoarding a Wild for the perfect moment is allowed.
- 😱 **The SIJI! showdown:** down to one card? You have **3 seconds** to shout it before anyone can catch you. And if you do get caught, you can fight your way out with a game of rock paper scissors. ✊✋✌️

## ✨ Features

| | |
|---|---|
| 🌐 **Online multiplayer** | Invite links and room codes, 2 to 4 players |
| 🙈 **Secret hands** | The server keeps everyone's cards private |
| 💡 **Move hints** | Every possible move glows, so you never have to hunt for a legal play |
| 🔷 **Clear turn marker** | Your cards get a bright outline and a **YOUR TURN** sign |
| ✊ **Catch duels** | Caught without calling SIJI? Submit, or challenge your catcher to rock paper scissors |
| ⏸️ **Pause & reconnect** | Lost connection? The game freezes, and you jump back in exactly where you left off |
| ⏱️ **Turn timer** | Think fast, with a countdown bar on every turn |
| 💬 **Always-on mini chat** | The latest messages stay on screen, plus emoji bubbles over each player |
| 🏅 **Two game modes** | Play for points, or race to a number of round wins |
| 🎨 **3D-style cards** | Shadows, animations and sound effects (with a mute button) |
| 📱 **Works everywhere** | Desktop and mobile browsers, nothing to install |

## 🎮 How to play

**Goal:** be the first to get rid of all your cards.

On your turn, play a card that matches the top card by **color**, **number** or **symbol**, or drop a **Wild**. Can't play? Draw one card, then play it or pass.

| Card | What it does |
|---|---|
| ⊘ **Skip** | The next player loses their turn |
| ⇄ **Reverse** | Flips direction (with 2 players it works as a Skip) |
| **+2** | Next player draws 2, unless they stack |
| ★ **Wild** | Play it any time and pick the color |
| **+4 Wild** | Wild plus a +4 punch, with no restrictions and no challenges |

### 💡 Glows and outlines

The game tells you what you can do:

| You see | It means |
|---|---|
| 🟡 **Gold glow** on a card | You can play it |
| 🌈 **Rainbow glow** on a Wild | You can play it as a Wild |
| 🔵 **Cyan glow** on the draw pile | You can draw |
| 🩷 **Pink glow** on **Pass** | You can pass (after drawing) |
| 🟢 **Green glow** on **Play** | Your selection is ready to play |
| 🔷 **Bright outline** on your cards | It's your turn |

### 😱 SIJI! and the catch duel

When you play down to **one card**, a short window opens (3 seconds by default).

1. **Press SIJI! in time** and you're safe.
2. **Another player presses Catch first?** The game freezes and you choose:
   - **Submit:** draw the penalty cards (2 by default).
   - **Challenge:** play rock paper scissors against your catcher, with 3 seconds to pick.
     - **Win** and you draw nothing. 🎉
     - **Lose** and you draw double the penalty (4 cards by default). 😬
     - **Tie** and you go again.
3. **Nobody presses at all?** You simply draw the penalty cards.

If you don't choose within 5 seconds, you submit automatically.

### 🏅 Game modes

| Mode | How you win |
|---|---|
| **Points** | The round winner scores the points left in opponents' hands. Numbers are face value, Skip, Reverse and +2 are worth 20, and Wild and +4 are worth 50. First to the score cap wins. |
| **Round wins** | Each round win is worth 1 point. First to the chosen number of round wins takes the match. |

If the winning card is a +2 or +4, the next player still draws those cards before the round ends.

### 🔥 Custom rules (each can be switched on or off)

- **Multi-play:** play several cards with the same number or symbol in one turn. The first card must be a legal play, and the **last card you place sets the active color**. Plain Wilds are always single plays.
  - Multiple Skips skip one player each.
  - Each Reverse flips direction (two cancel out).
  - Multiple +2 or +4 cards add their draw amounts together.
- **Stacking draw cards (equal or higher only):** when you face a pending draw, you can answer with one card of the same or higher value, in any color.
  - A +2 can be answered with a +2 or a +4.
  - A +4 can only be answered with a +4.
  - The total keeps growing, and the player who can't answer draws all of it.
- **No Wild +4 restrictions:** it can be played any time, and there are no challenges.

### ⏸️ Pause, timer and chat

- The **⏸ button** in the top-left corner pauses the game for everyone. If a player loses connection, the game pauses by itself and resumes when they return, when anyone presses **Resume**, or when the maximum pause time runs out.
- The **turn timer** counts down on each turn. If it runs out, you draw a card and your turn passes (or you take a pending penalty).
- The **mini chat bar** at the bottom left always shows the latest messages. Type into it, or open the emoji tray and send a bubble that floats over your name.

## ⚙️ Everything is adjustable

The room creator sets the rules in the lobby:

| Option | Default |
|---|---|
| Max players | 4 |
| Game mode | Points |
| Score cap to win (Points mode) | 500 |
| Round wins needed (Round wins mode) | 3 |
| Starting cards | 7 |
| SIJI! window | 3 seconds |
| SIJI! penalty | 2 cards |
| Turn timer | 30 seconds (0 = off) |
| Max pause time | 120 seconds |
| Multi-play (numbers, Skip, Reverse, +2, +4) | On |
| Stacking (equal or higher) | On |

## 🚀 Run it yourself

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm start
```

Open `http://localhost:3000` and you're in.

## ☁️ Put it online (example: Railway)

1. Push these files to a GitHub repository.
2. On [Railway](https://railway.com), create a project and deploy from your repository.
3. Open the service's **Settings**, go to **Networking**, and click **Generate Domain**.
4. Open your new address, create a room and send the invite link to your friends. 🎉

Any host that runs Node.js and supports WebSockets will work. Every time you push to GitHub, it redeploys on its own.

> ⚠️ **Heads up:** rooms live in the server's memory, so a restart or redeploy ends any running match. Free plans may also nap when nobody is playing, so the first visit can take a minute to wake up.

## 🧰 What's inside

| File | Job |
|---|---|
| `server.js` | The brain: rooms, rules, timers, catch duels, pause and reconnect, chat |
| `index.html` | The face: cards, glows, animations, sounds and everything you see |
| `package.json` | Project settings and the one dependency (`ws`) |

## 🛠️ Built with

Node.js and [`ws`](https://github.com/websockets/ws) · plain HTML, CSS and JavaScript · Web Audio · Google Fonts (Bungee, Nunito, Pacifico)

## 📜 License

Add the license of your choice here (for example, MIT).

---

<div align="center">

**Made with ❤️ for game nights and friendly rivalry.**

*Now go shout SIJI! before your friends catch you.* 😎

</div>
