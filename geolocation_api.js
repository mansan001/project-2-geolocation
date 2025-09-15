const x = document.getElementById("demo");
const link = document.getElementById("link");
const status_indicator = document.getElementById("status_indicator");
const startTrackingBtn = document.getElementById("start_tracking");
const stopTrackingBtn = document.getElementById("stop_tracking");

startTrackingBtn.innerText = "Start Tracking";

stopTrackingBtn.disabled = true;
startTrackingBtn.disabled = false;

let watchId;

function getLocation() {
  if (navigator.geolocation) {
    watchId = navigator.geolocation.watchPosition(success, error);
  } else { 
    x.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function success(position) {

  startTrackingBtn.innerText = "Tracking Success";

  startTrackingBtn.disabled = false;

  status_indicator.innerText = "Active";
  status_indicator.style.color = "green";

  const latitude  = position.coords.latitude;
  const longitude = position.coords.longitude;
  const accuracy = position.coords.accuracy;
  const altitude = position.coords.altitude ?? "You are not above or on the water.";
  const heading = position.coords.heading ?? "You are not moving";
  const speed = position.coords.speed ?? "You are not moving";
  const timestamp = position.timestamp;

  const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

  x.innerHTML = 
  `Latitude: ${latitude}°, <br>
  Longitude: ${longitude}°, <br>
  Accuracy: ${accuracy}<br>
  Altitude: ${altitude}<br>
  Heading: ${heading}<br>
  Speed: ${speed}<br>
  Timestamp: ${ new Date(timestamp) }`;

  link.innerHTML = `<a href="${mapLink}" target="_blank">View on Google Maps</a>`;
  stopTrackingBtn.disabled = false;
}

function stopTracking() {
  startTrackingBtn.innerText = "Restart Tracking";

  status_indicator.innerText = "Tracking Stopped";
  status_indicator.style.color = "red";

  x.innerHTML = "Tracking stopped.";
  link.innerHTML = "";
  stopTrackingBtn.disabled = true;
  navigator.geolocation.clearWatch(watchId);
}

function error() {
  startTrackingBtn.innerText = "Start Tracking";
  startTrackingBtn.disabled = false;
  status_indicator.innerText = "Error";
  status_indicator.style.color = "red";
  stopTrackingBtn.disabled = true;

  alert("Sorry, no position available.");
}

function startLocation() {

  const loader = document.getElementById('dotsLoader');

  startTrackingBtn.innerText = "Starting...";
  status_indicator.innerText = "Initializing";
  status_indicator.style.color = "blue";
  x.innerHTML = "Preparing to track location...";

  // Show loader, hide result
  loader.style.display = 'block';
  
  // Simulate loading for 2.5 seconds
  setTimeout(() => {
      // Hide loader, show result
      loader.style.display = 'none';
      getLocation();
  }, 1500);
}

function endLocation(){
  const loader = document.getElementById('dotsLoader');

  startTrackingBtn.innerText = "Closing...";
  status_indicator.innerText = "Initializing";
  status_indicator.style.color = "re";
  x.innerHTML = "Turning off tracker...";

  // Show loader, hide result
  loader.style.display = 'block';
  
  // Simulate loading for 2.5 seconds
  setTimeout(() => {
      // Hide loader, show result
      loader.style.display = 'none';
      stopTracking();
  }, 1500);
}

//POLISH THINGS