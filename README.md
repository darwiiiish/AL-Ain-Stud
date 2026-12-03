# Al Ain Stud — HCS

## CCTV camera planner

`Reports/cams_loc/` is a static web page: walk the stable in 3D, place CCTV cameras and see what each one covers.

- Open `Reports/cams_loc/index.html` in a browser, or serve that folder with any static server.
- Deployed on Vercel. `vercel.json` serves `Reports/cams_loc` as the site root, with no build step.

### Changing the planner

The page runs `assets/app.js`, which is built from `source/main.js`. After you edit the source, rebuild it:

```
cd tools
npm install
npm run bundle
```

Commit the rebuilt `assets/app.js` together with the source.

### Camera plan and rack

- **Area cameras** (top of the camera list) sets how many area cameras you want, 0 to 105. They are placed for the most coverage and the
  coverage is shown next to it. Every box always keeps its own camera. The rack moves to its best spot after each change.
- The plan is in `source/plan.js`: area cameras ranked so the best layout for n cameras is the first n, their coverage for every n,
  and one indoor camera per horse box. Default: 15 area cameras. It comes from the coverage optimizer in `tools/coverage/`:
  `npm run plan`, then open `tools/coverage/index.html` in a browser. After about 20 seconds it prints a new `plan.js`
  (and `window.__coverageSource`, the contents of `assets/coverage_data.js`).
  It samples the site every 1 m at 1 m height and checks line of sight against walls and roofs. Cameras are 4 MP at 62 px/m
  (EN 62676-4 "observe"). Living quarters, WCs, kitchens and offices are left out for privacy.
  Each box camera is the wall spot, aim and lens that sees every food and water surface in its box and the most of the box.
- The rack holds PoE switches (one per 24 cameras), a router and a recording PC that records like an NVR (no separate NVR or UPS).
- **Best spot** places the single network rack in the room that gives the shortest total cable. Runs over 90 m are shown in red;
  on site they need a PoE extender.
- The ground each camera sees is shaded green: the selected camera, or every camera with **Coverage**. For planned cameras it comes
  from `assets/coverage_data.js` (made by the optimizer, walls block the view); a moved camera is worked out in the 3D view.
- **Export** (top bar) downloads the layout as a spreadsheet (CSV): one row per camera plus one for the rack, with
  East_m / North_m / Height_m (metres from the site centre), Pan_bearing_deg (compass), Tilt_down_deg, Field_of_view_deg, Range_m
  (Lens_mm and Cable_m are for reference). Edit it, e.g. in Excel, and load it back with ⋯ → Import edited file.
  Kind is area, box or rack. Comma or semicolon separated files both work.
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
