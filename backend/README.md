# Math Safari Backend

Simple Node.js + Express backend for tracking game levels in Math Safari.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string:
```
MONGODB_URI=mongodb://localhost:27017/math-safari
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### GET `/api/level/:gameType`
Get the current level for a game type.

**Parameters:**
- `gameType`: One of `addition`, `subtraction`, or `sequencing`

**Response:**
```json
{
  "gameType": "addition",
  "currentLevel": 1,
  "lastAccuracy": 0,
  "updatedAt": "2026-02-17T10:00:00.000Z"
}
```

**Note:** If the game doesn't exist, it will be created automatically with `currentLevel: 1`.

---

### POST `/api/level/update`
Update the level based on game accuracy.

**Request Body:**
```json
{
  "gameType": "addition",
  "accuracy": 85
}
```

**Response:**
```json
{
  "gameType": "addition",
  "currentLevel": 2,
  "lastAccuracy": 85,
  "updatedAt": "2026-02-17T10:00:00.000Z"
}
```

**Level Increase Logic:**
- If `accuracy >= 80` AND `currentLevel < 3` → level increases by 1
- Otherwise → level stays the same
- Maximum level is 3

## Game Types

- `addition`
- `subtraction`
- `sequencing`

## Default Behavior

- All games start at level 1
- Maximum level is 3
- Level increases only when accuracy ≥ 80%
