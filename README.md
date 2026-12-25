# RoadSense V1 – College Prototype

A responsive traffic-monitoring dashboard built with HTML, CSS, JavaScript and Leaflet.

## Features
- Interactive OpenStreetMap view
- Fictional demo participant markers
- Optional browser geolocation after clicking **My location**
- Demo traffic density, speed and vehicle figures
- Add demo participants
- Responsive dashboard layout

## Important limitations
- Demo vehicles and traffic figures are simulated, not real traffic observations.
- The browser location is displayed locally on the map; this version does not upload it to a server or share it with other users.
- The prototype does not yet connect to traffic APIs, cameras, a backend, or a database.
- Map tiles require an internet connection.
- Browser geolocation generally requires HTTPS or localhost and user permission.

## Run the project

### Option 1: VS Code
1. Extract the ZIP.
2. Open the `RoadSense_V1` folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html`.
5. Choose **Open with Live Server**.

### Option 2: Python local server
Open a terminal in this folder and run:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## Test on your phone
To test GPS on an Android phone, the site must be served over HTTPS or from localhost. For a phone accessing a development server on another device, use a secure HTTPS preview/deployment. Open the site in Chrome and tap **My location**, then grant permission if you want to test it.

## Project structure

```text
RoadSense_V1/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Next development phase
1. Create a FastAPI backend.
2. Add PostgreSQL/PostGIS.
3. Add authenticated test-user sessions.
4. Add explicit location-sharing controls.
5. Send temporary GPS updates to the backend.
6. Display only opted-in participants.
7. Add traffic API and authorized camera integrations later.

## Privacy design
Location sharing must be off by default, clearly explained, user-controlled and easy to stop. Avoid storing precise location histories unless there is a clear need and an appropriate retention policy.
