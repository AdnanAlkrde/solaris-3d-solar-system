# SOLARIS – Team Development Guide

## 1. Project Overview

**Project Name:** SOLARIS  
**Project Description:** Interactive 3D Solar System Simulation

**Technologies:**
- React
- Vite
- JavaScript
- Three.js
- React Three Fiber
- React Three Drei
- CSS

## 2. Team Responsibilities

### Student 1 – Team Leader & 3D Developer

Responsible for:
- Creating the 3D solar system scene.
- Building the Sun and eight planets.
- Creating planetary orbits.
- Adding Saturn's rings.
- Creating the starfield background.
- Implementing camera controls.
- Integrating the simulation and UI.
- Reviewing and merging Pull Requests.

Assigned files:
- `src/scene/`
- `src/App.jsx`

### Student 2 – Physics & Simulation Developer

Responsible for:
- Collecting astronomical data.
- Implementing planetary orbital calculations.
- Implementing planetary rotation.
- Managing simulation time.
- Implementing play, pause, reset, and speed controls.

Assigned files:
- `src/data/planetData.js`
- `src/simulation/`
- `src/hooks/useSimulation.js`

### Student 3 – UI/UX Developer

Responsible for:
- Designing the application interface.
- Creating the header and control panel.
- Building planet selection.
- Displaying planet information.
- Creating the comparison panel.
- Making the interface responsive.

Assigned files:
- `src/components/`
- `src/styles/`

## 3. Project Structure

```text
src/
├── assets/
├── components/
├── data/
├── hooks/
├── scene/
├── simulation/
├── styles/
├── App.jsx
└── main.jsx
```

## 4. Shared Integration Interfaces

The team will use consistent naming conventions.

### Simulation Functions

- `getPlanetPosition(planet, elapsedDays)`
- `getPlanetRotation(planet, elapsedDays)`
- `advanceSimulationTime(...)`
- `createSimulationController(...)`

Planet position format:

```js
{
  x: 10,
  y: 0,
  z: 5
}
```

### Scene Component

`SolarSystemScene` will receive:
- `planets`
- `elapsedDays`
- `selectedPlanetId`
- `showOrbits`
- `onSelectPlanet`

### UI Components

`ControlPanel` will receive:
- `isPlaying`
- `speed`
- `onPlay`
- `onPause`
- `onReset`
- `onSpeedChange`

`PlanetSelector` will receive:
- `planets`
- `selectedPlanetId`
- `onSelectPlanet`

`PlanetInfo` will receive:
- `planet`

**Important:** Function signatures and data structures must be agreed upon before implementation. Any changes must be communicated to the team.

## 5. GitHub Workflow

Main branch:
- `main`

Development branches:
- `feature/3d-scene`
- `feature/physics`
- `feature/ui`

Rules:
1. Never commit directly to `main`.
2. Each student works on their assigned branch.
3. Use clear commit messages.
4. Push completed work to GitHub.
5. Create a Pull Request.
6. The Team Leader reviews and merges changes.

## 6. Development Guidelines

- Use clear and consistent JavaScript naming.
- Keep components focused on one responsibility.
- Avoid modifying files assigned to another student.
- Test your work before submitting it.
- Communicate integration problems early.

## 7. Scientific Accuracy

The simulation will use astronomical data and mathematical models for planetary movement.

Visual sizes and distances may be scaled for better presentation and visibility.

Any simplifications, such as circular orbital approximations, must be explained in the final report.

## 8. Final Deliverables

- Working interactive 3D solar system.
- Eight planets and the Sun.
- Planetary orbital and rotational motion.
- Interactive camera controls.
- Simulation time controls.
- Planet information interface.
- Technical report.
- Screenshots and demonstration.