# Palm & Tide — Virtual Tourist Resort (A-Frame WebXR)

Built for **CEIS273 — End of Semester Practical Exams** (UMaT).

## Included Features
1. **Facilities (5 zones):** Reception & Concierge, Ocean-Breeze Eco-Chalets (2 units), Shoreline Dining Pavilion, Infinity Pool & Fountain Deck, and Garden/Palms.
2. **ECS Architecture:** Custom A-Frame components (`resort-chalet`, `resort-table`, `resort-garden`, `resort-spin`, `resort-water`, `resort-info`, `resort-controls`).
3. **Lighting & Atmosphere:** Directional sunlight, hemisphere/ambient fill, warm interior point lights, and a **Day / Sunset / Night** toggle.
4. **Interactivity & Navigation:** WASD/arrow movement, mouse look, clickable 3D info totems, and a bottom teleport bar.
5. **Environmental Effects:** Animated water UV ripples, fountain pulse, and rotating ceiling fan.
6. **Performance:** Procedural canvas textures (no heavy external assets), low-poly primitives, and reusable component prefabs.

## Running Locally
Serve the folder over HTTP (required for WebXR/modules):
```bash
npx serve .
# or
python -m http.server 8080
```
