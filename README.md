# ☀️ SOLARIS — Interactive 3D Solar System

\<p align="center">   \<strong>Explore the Solar System in an Interactive 3D Experience\</strong> \</p>

\<p align="center">   \<a href="[https://adnanalkrde.github.io/solaris-3d-solar-system/](https://adnanalkrde.github.io/solaris-3d-solar-system/)">     \<img src="[https://img.shields.io/badge/🚀\_Live_Demo-Explore_Solaris-8B5CF6?style=for-the-badge](https://img.shields.io/badge/🚀_Live_Demo-Explore_Solaris-8B5CF6?style=for-the-badge)" alt="Live Demo"/>   \</a>   \<a href="[https://github.com/AdnanAlkrde/solaris-3d-solar-system](https://github.com/AdnanAlkrde/solaris-3d-solar-system)">     \<img src="[https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge\&logo=github)" alt="GitHub Repository"/>   \</a> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=flat\&logo=react\&logoColor=black)" alt="React"/>   \<img src="[https://img.shields.io/badge/Three.js-3D_Rendering-black?style=flat&logo=threedotjs](https://img.shields.io/badge/Three.js-3D_Rendering-black?style=flat\&logo=threedotjs)" alt="Three.js"/>   \<img src="[https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-8-646CFF?style=flat\&logo=vite\&logoColor=white)" alt="Vite"/>   \<img src="[https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat\&logo=javascript\&logoColor=black)" alt="JavaScript"/>   \<img src="[https://img.shields.io/badge/Status-Completed-success?style=flat](https://img.shields.io/badge/Status-Completed-success?style=flat)" alt="Project Status"/> \</p>

---

## 🌌 About The Project

**SOLARIS** is an interactive 3D Solar System simulation built with React and Three.js.

The project provides an immersive way to explore the Sun and the eight planets through a real-time 3D environment. Users can navigate through space, observe planetary motion, focus on individual planets, and explore astronomical information through an interactive interface.

SOLARIS combines 3D visualization, orbital mechanics, and interactive user interface components into one educational experience.

## 📸 Project Screenshots

Explore the main interfaces of SOLARIS:

### 🌌 Interactive 3D Solar System

\<p align="center">   \<img src="public/screenshots/solar-system.png" alt="SOLARIS Interactive 3D Solar System" width="100%"/> \</p>

### 🌍 Planet Information

\<p align="center">
&#x20; \<img src="public/screenshots/planet-information.png" alt="Planet Information Interface" width="100%"/>
\</p>

### 🪐 Planet Comparison

\<p align="center">
&#x20; \<img src="public/screenshots/planet-comparison.png" alt="Planet Comparison Interface" width="100%"/>
\</p>

---

## ✨ Features

### 🪐 Interactive 3D Solar System

- Explore the Sun and all eight planets.
- View planetary orbits in a 3D environment.
- Observe planetary axial rotation.
- Explore Saturn's distinctive rings.
- Navigate through a star-filled space environment.

### 🎮 Interactive Controls

- Play, pause, and reset the simulation.
- Adjust simulation speed.
- Rotate, zoom, and pan around the 3D scene.
- Toggle planetary orbit paths.
- Show or hide planet labels.
- Select a planet to focus the camera on it.
- Reset the camera to the overall Solar System view.

### 🔭 Planet Information

- Explore individual planet information.
- View astronomical properties stored in the project dataset.
- Compare planets through the comparison interface.

### 🌠 Visual Experience

- Real-time 3D rendering.
- Planet textures and lighting.
- Responsive interface styling.
- Smooth camera transitions.

## 🛠️ Built With

| Technology        | Purpose                                        |
| ----------------- | ---------------------------------------------- |
| React 19          | User interface and component architecture      |
| Three.js          | 3D graphics and rendering                      |
| React Three Fiber | React renderer for Three.js                    |
| React Three Drei  | 3D helpers and controls                        |
| JavaScript        | Simulation logic and application functionality |
| CSS3              | Layout, styling, and responsive design         |
| Vite              | Development server and build tooling           |
| ESLint            | Code quality and linting                       |

## 🚀 Getting Started

Follow these steps to run SOLARIS on your local machine.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (Node.js 22 or newer recommended)
- npm
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/AdnanAlkrde/solaris-3d-solar-system.git
```

### 2. Navigate to the Project Folder

```bash
cd solaris-3d-solar-system
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the local URL displayed in your terminal.

Usually:

```text
http://localhost:5173/
```

## 📦 Available Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the development server         |
| `npm run build`   | Builds the application for production |
| `npm run preview` | Previews the production build locally |
| `npm run lint`    | Runs ESLint checks                    |

## 📁 Project Structure

```text
solaris-3d-solar-system/
│
├── public/
│   ├── planets/                 # Planet texture assets
│   └── screenshots/             # Project screenshots
│       ├── solar-system.png
│       ├── planet-information.png
│       └── planet-comparison.png
│
├── src/
│   ├── components/              # UI components
│   ├── data/                    # Planetary data
│   ├── hooks/                   # Custom React hooks
│   ├── scene/                   # Three.js 3D scene
│   ├── simulation/              # Orbital and rotation mechanics
│   ├── styles/                  # Application styles
│   │
│   ├── App.jsx                  # Main application
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🧮 Orbital Mechanics

SOLARIS uses mathematical calculations to represent planetary movement.

The simulation includes:

- Kepler's equation for calculating orbital positions.
- Newton–Raphson iteration to solve Kepler's equation.
- Orbital periods and eccentricity values.
- Planetary rotation calculations.
- Axial tilt data.

The simulation is designed as an educational visualization rather than a precision astronomical simulator.

**Scientific Visualization Note:** Planet sizes and orbital distances are visually adjusted to make the Solar System easier to explore. Therefore, the displayed proportions and distances are not to scale. Astronomical values are represented separately in the planetary dataset.

## 👥 Team Project

SOLARIS was developed as a collaborative university project by a team of three students.

The project combines several areas of development:

- 3D scene development.
- Orbital mechanics and simulation logic.
- User interface and user experience.

The team used Git and GitHub for version control, feature branches, and collaborative development.

## 🌍 Live Demo

Explore the deployed application:

\<p align="center">
&#x20; \<a href="[https://adnanalkrde.github.io/solaris-3d-solar-system/](https://adnanalkrde.github.io/solaris-3d-solar-system/)">
&#x20;   \<strong>🚀 Launch SOLARIS\</strong>
&#x20; \</a>
\</p>

## 🎯 Project Goals

- Demonstrate the use of Three.js in a React application.
- Apply mathematical concepts to simulate planetary motion.
- Build an interactive 3D environment.
- Practice component-based development and software architecture.
- Gain experience with collaborative development using Git and GitHub.

---

\<p align="center">
&#x20; \<strong>Made with ☀️ and curiosity about the universe.\</strong>
\</p>

\<p align="center">
&#x20; © SOLARIS — Interactive 3D Solar System
\</p>
