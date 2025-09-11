const x = document.getElementById("demo");
const link = document.getElementById("link");

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.watchPosition(success, error);
  } else { 
    x.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function success(position) { 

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
    
}

function error() {
  alert("Sorry, no position available.");
}