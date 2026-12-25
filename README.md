# MIDNIGHT APEX 3D

Game balap jalan tol 3D bergaya *Shuto Expressway / Wangan* yang ringan untuk HP (**Redmi 13C / Android Chrome**) maupun PC.

**Main langsung:** https://ryuzetsu2212.github.io/midnight-apex-3d/

## Fitur
- **4 mobil 3D ikonik** (bisa dirotasi 360° di Garasi Showroom):
  - **VELOCE V12** *(terinspirasi Lamborghini Aventador / Revuelto)*
  - **SCUDERIA F8** *(terinspirasi Ferrari F8 / 488)*
  - **SKYLINE R34** *(terinspirasi Nissan GT-R R34)*
  - **SUPRA MK4** *(terinspirasi Toyota Supra A80)*
  - Mendukung **import model `.GLB` / `.GLTF` sendiri** di tab `STYLE` -> `+ .GLB`.
- **Kustomisasi & Tuning:** 10 cat metalik, 5 gaya velg, 7 warna neon underglow, dan upgrade Engine / Turbo-NOS / Handling / Brakes.
- **3 Mode Balap:** Highway Rush, Rival Duel (1v1 3.5 km), Free Cruise.
- **3 Waktu:** Midnight Neon, Golden Sunset, Dawn Mist.
- **Audio Web Audio Prosedural:** suara mesin berbeda per mobil (V12, V8, RB26, 2JZ) + turbo flutter (*blow-off valve*).
- **Optimasi Mobile:** ukuran build ~776 KB, *adaptive DPR*, pilihan kualitas `AUTO / LOW / MED / HIGH`, kontrol sentuh `Buttons / Drag Slider / Tilt`, opsi `Auto-Gas`, *Fullscreen* & PWA (*Add to Home Screen*).

## Kontrol
- **HP / Sentuh:** Tombol kiri (`◀ ▶`), kanan (`GAS`, `BRK`, `NOS`). Ganti mode ke Slider/Tilt lewat ikon `⚙️`.
- **PC / Keyboard:** `WASD` / Panah, `Space` / `Shift` (Nitro), `C` (Kamera), `P` / `Esc` (Pause), `R` (Restart), `M` (Mute).

## Build Lokal
```bash
npm install
node build.mjs
```
Hasil build statis ditulis ke `dist/` (dan disalin ke `docs/` untuk GitHub Pages).
