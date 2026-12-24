# Al Ain Stud — HCS

## CCTV setup page (the site)

`Reports/cams_loc/index.html` is the page Vercel serves: the 2D site plan with every camera, the installation phases
(perimeter, left outdoor and corridors, right side, left stalls, right stalls) to turn on or off, camera views, the cable plan,
the switch-port player and the shopping list in EGP. It is one self-contained file (no build step).

- **Edit stalls** adds or removes one stall camera at a time, or moves one to another stall.
- **Remove all stall cameras** (under the phases, and in Edit stalls) takes every box camera out in one click: the two stall
  phases go off and stalls added by hand are cleared, so only the outdoor, corridor and barn cameras stay.
- Choices are kept in the browser (`studcctv` in local storage).

## 3D CCTV camera planner (older)

The 3D planner below is kept at `Reports/cams_loc/3d.html` (open `/3d.html` on the site).

`Reports/cams_loc/` is a static web page: walk the stable in 3D, place CCTV cameras and see what each one covers.

- Open `Reports/cams_loc/3d.html` in a browser, or serve that folder with any static server.
- Deployed on Vercel. `vercel.json` serves `Reports/cams_loc` as the site root, with no build step.

### Changing the planner

The page runs `assets/app.js`, which is built from `source/main.js`. After you edit the source, rebuild it:

```
cd tools
npm install
npm run bundle
```

Commit the rebuilt `assets/app.js` together with the source.

### Rollout phases

The cameras go live in six phases, not all at once. **We are in phase 1–6** (top of the camera panel) sets the phase you are in now (it is remembered):
only the cameras live by then show in the list, the 3D view and the coverage, with the count and the share of the site ground they see.
**All** shows every phase; **List: New this phase** narrows the list to the cameras that go live in that phase. Each card carries its `P1`–`P6` tag.

- Phase 1 is 10 cameras: 2 boxes (one in each block, A7 and B23) and the 8 area cameras that see the most of the site.
- Area cameras follow the optimizer's ranking in `source/plan.js` (the first n are the best layout for n), so each phase takes the next slice
  (ranks 1–8, 9–10, 11–12, 13–14, 15–16, 17–18) and the layout is as good as it can be at every step. Boxes go in the stable's order.
- Which camera is in which phase is in `Reports/cams_loc/source/phases.js`. The default plan is 18 area cameras + 45 boxes = 63.
- In a phase, everything counts only the live cameras: the camera count, the list, the 3D view and map, the coverage, and the
  Network card (switch ports, Cat6, warnings, Best layout). The **Area cameras** counter is set by the phase (pick **All** to change it).
- A saved layout with fewer area cameras than the phases need (an older save, or the count lowered under All) gets the plan's
  18 ranked area cameras back when a phase is picked; its boxes stay.
- Coverage is one figure everywhere: the share of the site's ground (1 m cells, private rooms left out) the cameras see,
  walls and roofs blocking the view.

### Camera plan and rack

- **Area cameras** (top of the camera list) sets how many area cameras you want, 0 to 105. They are placed for the most coverage and the
  coverage is shown next to it. Every box always keeps its own camera. Switches and rack are re-placed after each change (pinned ones stay).
- The plan is in `source/plan.js`: area cameras ranked so the best layout for n cameras is the first n, their coverage for every n,
  and one indoor camera per horse box. Default: 15 area cameras. It comes from the coverage optimizer in `tools/coverage/`:
  `npm run plan`, then open `tools/coverage/index.html` in a browser. After about 20 seconds it prints a new `plan.js`
  (and `window.__coverageSource`, the contents of `assets/coverage_data.js`).
  It samples the site every 1 m at 1 m height and checks line of sight against walls and roofs. Cameras are 4 MP at 62 px/m
  (EN 62676-4 "observe"). Living quarters, WCs, kitchens and offices are left out for privacy.
  Each box camera is the wall spot, aim and lens that sees every food and water surface in its box and the most of the box.
- **Network** (top of the right panel), as installed: one rack with the **core switch and the server**, and **5 PoE switches**
  on walls around the site. Every camera is cabled (Cat6) to a switch; every switch has one uplink to the core switch.
  - The panel shows the Cat6 needed (and how many 305 m boxes), split into camera runs and switch uplinks, plus warnings:
    camera runs over 90 m (PoE extender), uplinks over 90 m (fibre), cameras without a free port.
  - Each switch row: where it is, cameras / ports, its cable. Click a row (or its tag in 3D) to see only its cameras.
    Pin, Move (click its real wall: it snaps to the nearest mount spot and is pinned), Go there. − / + changes the
    number of switches, Ports sets 8 / 16 / 24 / 48.
  - **PoE switches** can be 0: every camera is then cabled straight to the server in the rack. The rack row shows the cameras
    on it / Ports (Ports is then the server's), the cable is counted camera → rack, and Best layout puts the rack where the
    cameras' cable is shortest. A 0 is saved and kept.
  - **Best layout** puts every switch that is not pinned on the wall spot that needs the least cable, and the rack
    (unless pinned) in the room with the shortest uplinks. Cameras go to the nearest switch with a free port.
  - Switch spots are in `source/switch_spots.js`: walls at 2.2 m in aisles, passages, tack rooms, stores and service rooms,
    never in a horse box, a wash bay or living quarters. They come from the site model: `npm run spots`.
  - Cables (top bar): camera runs in their switch's colour, uplinks white (blue = fibre), red = over 90 m. From
    Overview they show through the roofs. Runs are estimated along the roof space at 3 m plus 3 m slack each.
- The ground each camera sees is shaded green: the selected camera, or every camera with **Coverage**. For planned cameras it comes
  from `assets/coverage_data.js` (made by the optimizer, walls block the view); a moved camera is worked out in the 3D view.
- **Export** (top bar) downloads the layout as a spreadsheet (CSV): one row per camera (with its switch), one per switch and one for the rack, with
  East_m / North_m / Height_m (metres from the site centre), Pan_bearing_deg (compass), Tilt_down_deg, Field_of_view_deg, Range_m
  (Lens_mm and Cable_m are for reference). Edit it, e.g. in Excel, and load it back with ⋯ → Import edited file.
  Kind is area, box, switch or rack. Switches in an imported file stay where the file puts them (pinned). Comma or semicolon separated files both work.
- Saved layouts use the browser key `hcs_alain_stud_cams_v5`.

### Light by design

- Only the selected camera shows its view. Every planned camera ships with a prepared picture in
  `assets/views_data.js`, so selecting a camera costs no 3D work. A camera is only rendered live after you change it,
  or when you walk into its view.
- The 3D view is only drawn when something changes (you move, or a camera or the rack changes), so it costs nothing while idle.
- On software graphics (no GPU) the planner lowers resolution and turns off shadows. Without 3D graphics at all, it opens a
  2D plan view with the same cameras, pictures, rack, cables and report.
- After changing the default plan (`source/plan.js`), rebuild (`npm run bundle`) and refresh the pictures:
  `python tools/export_views.py`.
