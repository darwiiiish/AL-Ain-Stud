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
