// RoadSense V1 - frontend-only college prototype.
// Demo markers are fictional. Browser location is requested only after a user clicks "My location".
const map = L.map('map', { zoomControl: true }).setView([9.5916, 76.5222], 13); // Kottayam demo centre
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const demoPoints = [
  {name:'Demo user 01', lat:9.5942, lng:76.5200, speed:28},
  {name:'Demo user 02', lat:9.5887, lng:76.5261, speed:34},
  {name:'Demo user 03', lat:9.5990, lng:76.5158, speed:21},
  {name:'Demo user 04', lat:9.5825, lng:76.5310, speed:38},
  {name:'Demo user 05', lat:9.6050, lng:76.5290, speed:17},
  {name:'Demo user 06', lat:9.5765, lng:76.5145, speed:31},
  {name:'Demo user 07', lat:9.6110, lng:76.5060, speed:25},
  {name:'Demo user 08', lat:9.5688, lng:76.5240, speed:42}
];
const markers = L.layerGroup().addTo(map);
let ownMarker = null;
let ownAccuracy = null;
let extraUsers = 0;

function makeIcon(color) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<span style="display:block;width:13px;height:13px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 1px 7px #18304a66"></span>`,
    iconSize:[13,13], iconAnchor:[6,6]
  });
}
function renderDemoUsers() {
  markers.clearLayers();
  demoPoints.forEach((p) => {
    L.marker([p.lat,p.lng], {icon:makeIcon('#20ad80')})
      .bindPopup(`<div class="popup-title">${p.name}</div><div class="popup-sub">Simulated participant · ${p.speed} km/h</div>`)
      .addTo(markers);
  });
  document.getElementById('connectedCount').textContent = demoPoints.length + 4 + extraUsers;
  document.getElementById('vehicleCount').textContent = 30 + demoPoints.length + extraUsers;
}
renderDemoUsers();

function toast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 3000);
}

document.getElementById('locateBtn').addEventListener('click', () => {
  if (!navigator.geolocation) {
    toast('Geolocation is not supported by this browser.');
    return;
  }
  toast('Requesting location permission…');
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const {latitude, longitude, accuracy} = position.coords;
      if (ownMarker) map.removeLayer(ownMarker);
      if (ownAccuracy) map.removeLayer(ownAccuracy);
      ownMarker = L.marker([latitude, longitude], {icon:makeIcon('#3978ed')})
        .bindPopup(`<div class="popup-title">Your device</div><div class="popup-sub">Location shared only in this browser view · Accuracy approx. ${Math.round(accuracy)} m</div>`)
        .addTo(map).openPopup();
      ownAccuracy = L.circle([latitude, longitude], {radius:accuracy, color:'#3978ed', fillColor:'#3978ed', fillOpacity:.08, weight:1}).addTo(map);
      map.setView([latitude, longitude], 16);
      toast(`Your location found (accuracy about ${Math.round(accuracy)} m).`);
    },
    (error) => {
      const messages = {
        1:'Location permission was denied. You can enable it in browser settings.',
        2:'Your location is currently unavailable. Try again outdoors.',
        3:'Location request timed out. Please try again.'
      };
      toast(messages[error.code] || 'Could not get your location.');
    },
    {enableHighAccuracy:true, timeout:15000, maximumAge:5000}
  );
});

document.getElementById('demoBtn').addEventListener('click', () => {
  extraUsers++;
  const center = map.getCenter();
  const lat = center.lat + (Math.random() - .5) * .025;
  const lng = center.lng + (Math.random() - .5) * .025;
  const name = `Demo user ${String(demoPoints.length + extraUsers).padStart(2,'0')}`;
  demoPoints.push({name,lat,lng,speed:20 + Math.floor(Math.random()*25)});
  renderDemoUsers();
  toast(`${name} added. This is simulated data.`);
});

document.getElementById('refreshBtn').addEventListener('click', () => {
  const density = 35 + Math.floor(Math.random()*50);
  document.getElementById('densityPercent').textContent = density + '%';
  document.getElementById('densityBar').style.width = density + '%';
  document.getElementById('densityValue').textContent = density > 70 ? 'Busy' : density > 45 ? 'Moderate' : 'Clear';
  document.getElementById('speedValue').textContent = 20 + Math.floor(Math.random()*22);
  document.getElementById('updatedAt').textContent = new Date().toLocaleTimeString();
  toast('Demo dashboard refreshed.');
});

document.getElementById('routeInfoBtn').addEventListener('click', () => {
  toast('Next phase: connect a routing service and compare estimated travel times.');
});

document.getElementById('updatedAt').textContent = new Date().toLocaleTimeString();
