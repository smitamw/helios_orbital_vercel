# Helios Orbital Works

A near-future 3D spacecraft designer and orbital/deep-space flight simulator built with **Three.js**, **TypeScript**, and **Vite**.

## Features

- **Vehicle Assembly Bay (VAB)**
  - Build spacecraft with inline stack, sideways-node, and radial (`1×`–`4×` symmetry) attachment, offset/rotate gizmos, and custom hull paint schemes.
  - **Customizable Habitats**: Adjust deck count (1–8 floors), diameter (3–12 m), and radiation shielding material/thickness (Borated HDPE, Water, Lunar Regolith, Tungsten-Boron), with an interior cutaway view.
  - **Near-Future Propulsion & Systems**: Solid-Core & Gas-Core Nuclear Thermal Rockets (NTR), live-tunable VASIMR magnetoplasma drives, Hall-effect ion thrusters, vacuum Methalox engines, fission reactors, solar wings, RTGs, glowing thermal radiators, nuclear shadow shields, aerobrake TPS heat shields, lifting wings, parachutes, and landing legs.
  - **Live Engineering Telemetry**: Real-time delta-v, wet/dry mass, CoM/CoP stability overlays, electrical power, thermal rejection, and radiation dose checks across LEO, Cislunar, Mars, Jupiter, and Solar Particle Event environments.
  - **Blueprints & Save Codes**: Includes 7 preset ships (*Ares-IV*, *Vanguard-VII*, *Hermes-X*, *Selene-III*, *Helios-IX*, *Prometheus*, *Artemis-II*), local browser saving, and shareable `HOW1:` save codes / JSON import & export.
- **Orbital & Deep-Space Flight Simulator**
  - Orbital mechanics and SOI transitions across the **Sun, Earth, Moon, Mars, and Jupiter**, with quick orbit/aerobrake/descent insertion presets and up to `100,000×` time warp.
  - **Atmospheric Entry & Surface Landing**: Multi-layer planetary atmospheres, aerodynamic drag/lift/heating, thermal protection limits, drogue/main parachutes, telescoping landing gear, and procedural LOD terrain.
  - **Flight HUD**: KSP-style 3D Navball (orbital & surface velocity modes), SAS attitude guidance, Solar Map View, and live power, thermal, eclipse, and radiation belt/solar storm simulation.

## Tech Stack

- **Three.js** (`^0.172.0`) — 3D rendering, procedural spacecraft/terrain meshes, custom atmosphere & lensflare shaders
- **TypeScript** (`^5.7.2`) — Strict-mode simulation, orbital physics, and UI logic
- **Vite** (`^6.0.11`) — Dev server and production bundler

## Controls

| Mode | Input | Action |
| --- | --- | --- |
| **Global** | `U` | Toggle HUD visibility |
| **VAB** | `1` / `2` / `3` | Select / Offset / Rotate gizmo (`Shift` for 5° snap) |
| **VAB** | `W A S D Q E` | Rotate part 90° during placement |
| **VAB** | `Del` / `Esc` | Delete selected part / cancel placement |
| **Flight** | `Shift` / `Ctrl` / `Z` / `X` | Throttle up / down / full / cut |
| **Flight** | `W A S D Q E` | Manual pitch, yaw, and roll (RCS & reaction wheels) |
| **Flight** | `T` | Toggle SAS On / Off |
| **Flight** | `,` / `.` | Decrease / increase time warp |
| **Flight** | `M` / `V` | Toggle Solar Map View / cycle camera mode |
| **Flight** | `G` / `P` / `/` | Toggle landing gear / parachutes / aero forces overlay |

## Project Structure

```text
├── index.html               # App shell, VAB & Flight HUD markup
├── public/textures/         # Planetary, Milky Way & solar textures
└── src/
    ├── main.ts              # Application entry point & UI controller
    ├── types.ts             # Shared craft, part & telemetry types
    ├── styles.css           # HUD and VAB styling
    ├── data/                # Part catalog, preset ships & save-code codec
    ├── scene/               # Three.js VAB/flight scenes, meshes, shaders & terrain LOD
    ├── simulation/          # Vessel engineering analysis & orbital/aero physics
    └── ui/                  # 3D-projected Navball canvas renderer
```

## Local Development & Deployment

```bash
npm install
npm run dev      # Start Vite dev server (http://localhost:5173)
npm run build    # Type-check with tsc and build production bundle to dist/
npm run preview  # Preview the production build locally
```

The app is a static Vite build deployed on **Vercel** (`npm run build`, output directory `dist`).
