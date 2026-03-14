# Math Safari 🧮🐘

Math Safari is a full-stack web application designed to make learning mathematics fun and interactive.
The project uses a **Node.js backend**, **Vite frontend**, and **MongoDB database**, all containerized using **Docker** and **Docker Compose**.

---

# 🚀 Tech Stack

Frontend

* Vite
* JavaScript
* HTML / CSS

Backend

* Node.js
* Express.js

Database

* MongoDB

DevOps

* Docker
* Docker Compose

---

# 📂 Project Structure

```
Math_Safari/
│
├── Dockerfile               # Frontend Dockerfile
├── docker-compose.yml
├── package.json
│
├── backend/
│   ├── Dockerfile
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the `backend` folder.

```
MONGODB_URI=mongodb://mongo:27017/math-safari
PORT=8000
```

---

# 🐳 Running with Docker

### 1. Build and Start Containers

From the project root directory run:

```
docker compose up --build
```

This will start:

* Frontend container
* Backend container
* MongoDB container

---

### 2. Access the Application

Frontend

```
http://localhost:5173
```

Backend API

```
http://localhost:8000
```

MongoDB

```
mongodb://localhost:27017
```

---

# 🛑 Stop Containers

```
docker compose down
```

---

# 🔧 Development Mode

The containers mount the local project folders as volumes, so changes made locally will reflect inside the containers without rebuilding.

---

# 📦 Docker Services

| Service  | Port  | Description             |
| -------- | ----- | ----------------------- |
| frontend | 5173  | Vite development server |
| backend  | 8000  | Node.js API             |
| mongo    | 27017 | MongoDB database        |

---

# 🧪 Useful Commands

Build containers

```
docker compose build
```

View running containers

```
docker ps
```

View logs

```
docker compose logs
```

---

# 📜 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

Developed by **Your Name**
