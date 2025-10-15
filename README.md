# 🧩 2048 Game (React + Node.js)

A fully functional implementation of the **2048 Game** built using **React.js**. The goal of the game is to slide and merge tiles to reach **2048**.

---

## 🎯 Objective

Develop an interactive, graphical version of the classic **2048 puzzle game**, where players can move tiles using arrow keys or GUI controls. The GUI dynamically updates the board, tracks the score, and allows restarting the game.

---

## 🧱 Features

* ✅ **4x4 default board** (configurable for different sizes)
* 🎮 **Arrow key controls** (Up, Down, Left, Right)
* 🔢 **Tiles merge automatically** when equal numbers meet
* 💥 **Score tracking** based on merged tiles
* 🎲 **Random tile (2 or 4)** added after each move
* 🚫 **Game over** when no moves are left
* 🏆 **You Win!** message when reaching 2048
* 🔁 **Restart button** to reset the game instantly
* 💡 **Functional, modular, and reusable code structure**
* 🎨 **Graphical User Interface (GUI)** using React + TailwindCSS

---

## 🧠 Tech Stack

| Layer        | Technology                                       |
| ------------ | ------------------------------------------------ |
| **Frontend** | React.js, Tailwind CSS                           |
| **Language** | JavaScript (ES6+)                                |

---

## ⚙️ Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/inkersal501/2048-game.git
   cd 2048-game
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the app**

   ```bash
   npm start
   ```

4. **Open in browser**

   * Go to **[Link](https://2048-game-inkersal501.vercel.app/)**

---

## 🕹️ Gameplay Instructions

1. Use your **arrow keys** (⬆️⬇️⬅️➡️) to move tiles.
2. When two tiles with the same number collide, they **merge** into one with their sum.
3. After every move, a new tile (2 or 4) appears in an empty spot.
4. **Keep merging tiles** until you reach **2048**.
5. If no valid moves remain, the game ends with a **Game Over** message.
6. Click **Restart** to start a new game.

---

## 🧩 Code Overview

### 1. `App.jsx`

* Handles game state (board, score, and game-over status).
* Captures keypress events to trigger moves.
* Updates the GUI after every move.
* Includes restart and game-over logic.

### 2. `gameLogic.js`

* Contains all **functional logic**:

  * Sliding tiles
  * Combining tiles
  * Adding random tiles
  * Transposing the board for vertical movement
* Follows **pure functional programming** principles.

### 3. `Board.jsx`

* Renders a 4x4 grid layout.
* Displays tiles with dynamic colors and numbers.
* Automatically updates when board state changes.

---

## 🧮 Scoring System

* When two tiles merge (e.g., 4 + 4 → 8), the value of the merged tile is **added to the score**.
* The score persists until restart.

---

## 🚀 Deployment

To deploy as a static web app:

```bash
npm run build
```

Then serve the build folder using:

```bash
npm install -g serve
serve -s build
```

---

## 📦 Folder Structure

```
2048-game/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Board.jsx
│   ├── utils/
│   │   └── gameLogic.js
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

---

## 🧠 Implementation Highlights

* The **movement logic** uses matrix transposition to reuse the same function for both horizontal and vertical moves.
* The game board is **immutable**, ensuring pure functions and predictable state updates.
* The GUI is **reactive** — state changes automatically trigger re-renders.

---

## 🏁 Future Enhancements

* Smooth **animations** for tile movement
* Different **color themes** for each tile value
* Local storage for **score persistence**
* Configurable board sizes (e.g., 5x5, 6x6)

---

## 👨‍💻 Author

**Inkersal Mahendran** 

[linkedin.com/in/inkersal-mahendran/](https://www.linkedin.com/in/inkersal-mahendran/)

---

## 📄 License

This project is open-source and available under the **MIT License**
