# MIDNIGHT APEX 3D

**3D Highway Arcade Racing Web Game** built with Three.js, real studio `.glb` supercar & JDM 3D models, real recorded car engine/exhaust audio, and mobile-first touch controls tuned for Android phones (including Redmi 13C) and desktop browsers.

**Play Live:** https://ryuzetsu2212.github.io/midnight-apex-3d/

## Features
- **8 Real Studio 3D `.GLB` Cars** (Draco + Meshopt compressed, lazy-loaded per car for smooth mobile RAM usage):
  - **Ferrari 458 Spider** (V8)
  - **Lamborghini Centenario Roadster** (V12)
  - **Nissan Skyline GT-R R34** (RB26)
  - **McLaren P1** (V8TT Hybrid)
  - **Porsche 911 Carrera 4S** (Flat-6)
  - **BMW M3 GTR E46** (Race V8)
  - **Honda NSX-R 1992** (VTEC V6)
  - **Nissan GT-R R35 NISMO** (VR38)
  - Plus custom `.GLB` / `.GLTF` car model uploader in the Garage!
- **Real Recorded Car Audio Engine (Web Audio API):**
  - Multi-band real RPM engine loops (low / mid / high / redline / overrun + V8 rumble layer)
  - Real recorded Ferrari 458, Lamborghini V12, and Nissan GT-R exhaust rev clips (`🔊 REV` button in Garage)
  - Real gear-shift, road roll, tire screech, crash impacts, and acoustic tunnel reverb
- **Asphalt-9-Style Highway Action:**
  - Wet neon-reflective asphalt, red/white curbs, illuminated LED tunnels, Jump Ramps with Airtime/360° spins, Blue & Gold Nitro bottles
  - **2-Stage Nitro + Purple Shockwave** (double-tap NOS/Space to unleash Shockwave & Knockdown traffic)
  - **3 Locations:** Tokyo Bay Neon, Dubai Golden Coast, Alpine Tunnel Run
  - **3 Modes:** Asphalt Rush, Rival Duel (1v1), Free Cruise
- **Mobile & Desktop Controls:**
  - Enlarged touch steering buttons (`◀ ▶`), Slider steering, or Tilt steering + `GAS` / `BRK` / `NOS`
  - Keyboard: `WASD` / `Arrow Keys`, `Space` / `Shift` (double-tap for Shockwave), `C` Camera, `P` Pause, `M` Mute

## Local Development
```bash
npm install
node build.mjs
python3 -m http.server 8080 --directory docs
```
