
// =========================================
// SEVEN WONDERS - COMPLETE WEBSITE JAVASCRIPT
// =========================================

// 1. DESTINATION INFORMATION
const wonders = [
  {
    id: "christ",
    name: "Christ the Redeemer",
    country: "Brazil",
    description: "A famous statue overlooking Rio de Janeiro.",
    map: "Christ the Redeemer Brazil",
    image: "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "wall",
    name: "Great Wall of China",
    country: "China",
    description: "A historic wall crossing beautiful mountain landscapes.",
    map: "Great Wall of China",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "petra",
    name: "Petra",
    country: "Jordan",
    description: "An ancient city carved into rose-coloured sandstone cliffs.",
    map: "Petra Jordan",
    image: "https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "machu",
    name: "Machu Picchu",
    country: "Peru",
    description: "An ancient Inca city surrounded by the Andes Mountains.",
    map: "Machu Picchu Peru",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "colosseum",
    name: "Colosseum",
    country: "Italy",
    description: "A remarkable ancient Roman amphitheatre.",
    map: "Colosseum Rome Italy",
    image: "https://cdn-imgix.headout.com/media/images/59d4ef22d864fbdb71574fe03f538195-7148-Rome-EntrytoColosseum-PalatineHill-RomanForum-17.jpg"
  },
  {
    id: "chichen",
    name: "Chichen Itza",
    country: "Mexico",
    description: "A famous Maya archaeological site and stepped pyramid.",
    map: "Chichen Itza Mexico",
    image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "taj",
    name: "Taj Mahal",
    country: "India",
    description: "A celebrated marble monument in Agra, India.",
    map: "Taj Mahal Agra India",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=85"
  }
];

// 2. PAGE NAVIGATION
const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll("[data-page]");
const navigation = document.getElementById("navigation");

function showPage(pageName) {
  pages.forEach(page => page.classList.remove("active-page"));

  const selectedPage = document.getElementById(pageName);
  if (selectedPage) selectedPage.classList.add("active-page");

  document.querySelectorAll("nav button").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageName);
  });

  if (navigation) navigation.classList.remove("open");

  if (pageName === "explorer") {
    init3D();
    setTimeout(resize3D, 150);
  }
}

navButtons.forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

document.getElementById("menuToggle")?.addEventListener("click", () => {
  navigation?.classList.toggle("open");
});

// 3. DESTINATION CARDS
function createDestinationCard(wonder) {
  return `
    <article class="destination-card">
      <img src="${wonder.image}" alt="${wonder.name}" loading="lazy"
           onerror="this.style.display='none'">
      <div class="card-content">
        <h3>${wonder.name}</h3>
        <p>${wonder.country}</p>
        <p>${wonder.description}</p>
        <button class="outline-btn" onclick="openWonder('${wonder.id}')">
          Explore
        </button>
      </div>
    </article>
  `;
}

function renderDestinationCards(list, targetId) {
  const target = document.getElementById(targetId);
  if (target) target.innerHTML = list.map(createDestinationCard).join("");
}

renderDestinationCards(wonders.slice(0, 4), "homeCards");
renderDestinationCards(wonders, "destinationCards");

document.getElementById("destinationSearch")?.addEventListener("input", event => {
  const query = event.target.value.toLowerCase();

  const filtered = wonders.filter(wonder =>
    wonder.name.toLowerCase().includes(query) ||
    wonder.country.toLowerCase().includes(query)
  );

  renderDestinationCards(filtered, "destinationCards");
});

function openWonder(id) {
  showPage("explorer");
  selectModel(id);
}

// 4. PHOTO GALLERY
const galleryPhotos = [
  {
    id: "christ",
    title: "Christ the Redeemer",
    url: "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "christ",
    title: "Rio de Janeiro View",
    url: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "christ",
    title: "Brazil Mountains",
    url: "https://images.unsplash.com/photo-1544989164-31dc3c645987?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "wall",
    title: "Great Wall of China",
    url: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "wall",
    title: "Great Wall Mountain View",
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "petra",
    title: "Petra Treasury",
    url: "https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "petra",
    title: "Jordan Desert",
    url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "machu",
    title: "Machu Picchu Ruins",
    url: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "machu",
    title: "Andes Mountains",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "taj",
    title: "Taj Mahal",
    url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "taj",
    title: "Taj Mahal Reflection",
    url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "chichen",
    title: "El Castillo Pyramid",
    url: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "chichen",
    title: "Chichen Itza Ancient Ruins",
    url: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "chichen",
    title: "Mayan Pyramid View",
    url: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "chichen",
    title: "Ancient Mexican Architecture",
    url: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "chichen",
    title: "Chichen Itza Landscape",
    url: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "chichen",
    title: "Maya Heritage",
    url: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "colosseum",
    title: "Roman Colosseum",
    url: "https://cdn-imgix.headout.com/media/images/59d4ef22d864fbdb71574fe03f538195-7148-Rome-EntrytoColosseum-PalatineHill-RomanForum-17.jpg"
  },
  {
    id: "colosseum",
    title: "Colosseum Exterior",
    url: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "colosseum",
    title: "Ancient Roman Architecture",
    url: "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "colosseum",
    title: "Rome Historic Buildings",
    url: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "colosseum",
    title: "Colosseum at Sunset",
    url: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1100&q=85"
  },
  {
    id: "colosseum",
    title: "Ancient Rome",
    url: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=1100&q=85"
  }
];

let visiblePhotos = galleryPhotos.slice();
let currentPhotoIndex = 0;

function renderGallery(filter = "all") {
  visiblePhotos = filter === "all"
    ? galleryPhotos.slice()
    : galleryPhotos.filter(photo => photo.id === filter);

  const galleryGrid = document.getElementById("galleryGrid");
  if (!galleryGrid) return;

  galleryGrid.innerHTML = visiblePhotos.map((photo, index) => `
    <div class="gallery-item" data-index="${index}">
      <img src="${photo.url}" alt="${photo.title}" loading="lazy">
    </div>
  `).join("");

  galleryGrid.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      openLightbox(Number(item.dataset.index));
    });
  });
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("selected");
    });

    button.classList.add("selected");
    renderGallery(button.dataset.filter);
  });
});

function openLightbox(index) {
  currentPhotoIndex = index;
  updateLightbox();
  document.getElementById("lightbox")?.classList.add("open");
}

function updateLightbox() {
  const photo = visiblePhotos[currentPhotoIndex];
  if (!photo) return;

  document.getElementById("lightboxImage").src = photo.url;
  document.getElementById("lightboxCaption").textContent = photo.title;
}

function changePhoto(direction) {
  if (!visiblePhotos.length) return;

  currentPhotoIndex =
    (currentPhotoIndex + direction + visiblePhotos.length) %
    visiblePhotos.length;

  updateLightbox();
}

document.getElementById("closeLightbox")?.addEventListener("click", () => {
  document.getElementById("lightbox").classList.remove("open");
});

document.getElementById("previousPhoto")?.addEventListener("click", () => changePhoto(-1));
document.getElementById("nextPhoto")?.addEventListener("click", () => changePhoto(1));

document.addEventListener("keydown", event => {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  if (event.key === "Escape") lightbox.classList.remove("open");

  if (lightbox.classList.contains("open")) {
    if (event.key === "ArrowRight") changePhoto(1);
    if (event.key === "ArrowLeft") changePhoto(-1);
  }
});

renderGallery();

// 5. GOOGLE MAPS
const mapSelect = document.getElementById("mapSelect");

if (mapSelect) {
  wonders.forEach(wonder => {
    const option = document.createElement("option");
    option.value = wonder.map;
    option.textContent = `${wonder.name} - ${wonder.country}`;
    mapSelect.appendChild(option);
  });

  function updateMap() {
    const place = encodeURIComponent(mapSelect.value);
    document.getElementById("mapFrame").src =
      `https://maps.google.com/maps?q=${place}&output=embed`;
  }

  mapSelect.addEventListener("change", updateMap);
  updateMap();
}

// 6. TRAVEL PLANNER
const travelDestination = document.getElementById("travelDestination");

if (travelDestination) {
  wonders.forEach(wonder => {
    const option = document.createElement("option");
    option.value = wonder.name;
    option.textContent = `${wonder.name}, ${wonder.country}`;
    travelDestination.appendChild(option);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

document.getElementById("generatePlan")?.addEventListener("click", () => {
  const name = document.getElementById("travellerName").value.trim() || "Traveller";
  const destination = travelDestination.value;
  const date = document.getElementById("travelDate").value || "Not selected";
  const days = Math.max(1, Math.min(30,
    Number(document.getElementById("travelDays").value) || 3
  ));

  let plan = `
    <h3>Your Travel Plan</h3>
    <p>Welcome, ${escapeHTML(name)}!</p>
    <p><strong>Destination:</strong> ${escapeHTML(destination)}</p>
    <p><strong>Travel date:</strong> ${escapeHTML(date)}</p>
    <p><strong>Duration:</strong> ${days} days</p>
    <hr>
  `;

  for (let day = 1; day <= days; day++) {
    let activity;

    if (day === 1) {
      activity = "Arrival and local exploration";
    } else if (day === 2) {
      activity = "Visit the main landmark and nearby attractions";
    } else if (day === days) {
      activity = "Shopping, relaxation and departure";
    } else {
      activity = "Explore local culture, food and nearby attractions";
    }

    plan += `<p><strong>Day ${day}:</strong> ${activity}</p>`;
  }

  document.getElementById("planOutput").innerHTML = plan;
});

// 7. WEATHER EXPLORER
const weatherResult = document.getElementById("weatherResult");
const weatherCity = document.getElementById("weatherCity");
const temperatureUnit = document.getElementById("temperatureUnit");

function weatherCodeDescription(code) {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing fog",
    51: "Light drizzle",
    53: "Drizzle",
    55: "Heavy drizzle",
    61: "Light rain",
    63: "Rain",
    65: "Heavy rain",
    71: "Light snow",
    73: "Snow",
    75: "Heavy snow",
    80: "Rain showers",
    81: "Rain showers",
    82: "Heavy rain showers",
    95: "Thunderstorm"
  };

  return descriptions[code] || "Weather conditions";
}

async function loadWeather(city) {
  if (!city.trim()) {
    weatherResult.textContent = "Please enter a city name.";
    return;
  }

  weatherResult.textContent = "Loading weather information...";

  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    if (!response.ok) throw new Error("Could not search for that city.");

    const geoData = await response.json();

    if (!geoData.results || !geoData.results.length) {
      throw new Error("City not found. Please try another city.");
    }

    const place = geoData.results[0];

    await loadWeatherByCoordinates(
      place.latitude,
      place.longitude,
      `${place.name}${place.country ? ", " + place.country : ""}`
    );

  } catch (error) {
    weatherResult.textContent = error.message || "Weather could not be loaded.";
  }
}

async function loadWeatherByCoordinates(latitude, longitude, placeName) {
  weatherResult.textContent = "Loading forecast...";

  try {
    const unit = temperatureUnit.value;
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&temperature_unit=${unit}&timezone=auto`
    );

    if (!response.ok) throw new Error("Could not load the weather forecast.");

    const data = await response.json();
    const current = data.current;
    const daily = data.daily;
    const symbol = unit === "fahrenheit" ? "°F" : "°C";

    const forecastHTML = daily.time.map((date, index) => {
      const dayName = new Date(date + "T12:00:00").toLocaleDateString(
        "en-US", { weekday: "short" }
      );

      return `
        <div class="forecast-day">
          ${dayName}
          <strong>${weatherCodeDescription(daily.weather_code[index])}</strong>
          ${Math.round(daily.temperature_2m_max[index])}${symbol}
          <br>
          <span>${Math.round(daily.temperature_2m_min[index])}${symbol}</span>
        </div>
      `;
    }).join("");

    weatherResult.innerHTML = `
      <div class="weather-main">
        <div>
          <strong>${escapeHTML(placeName)}</strong>
          <p>${weatherCodeDescription(current.weather_code)}</p>
          <p>Feels like ${Math.round(current.apparent_temperature)}${symbol}</p>
        </div>
        <div class="weather-temp">${Math.round(current.temperature_2m)}${symbol}</div>
      </div>
      <p>Humidity: ${current.relative_humidity_2m}%</p>
      <p>Wind speed: ${current.wind_speed_10m} km/h</p>
      <p>Precipitation: ${current.precipitation} mm</p>
      <h4>5-Day Forecast</h4>
      <div class="forecast-grid">${forecastHTML}</div>
      <p class="muted">Weather data provided by Open-Meteo.</p>
    `;

  } catch (error) {
    weatherResult.textContent = error.message || "Unable to retrieve weather.";
  }
}

document.getElementById("checkWeather")?.addEventListener("click", () => {
  loadWeather(weatherCity.value);
});

weatherCity?.addEventListener("keydown", event => {
  if (event.key === "Enter") loadWeather(weatherCity.value);
});

temperatureUnit?.addEventListener("change", () => {
  if (weatherCity.value.trim()) loadWeather(weatherCity.value);
});

document.getElementById("useMyLocation")?.addEventListener("click", () => {
  if (!navigator.geolocation) {
    weatherResult.textContent = "Your browser does not support location access.";
    return;
  }

  weatherResult.textContent = "Requesting your location...";

  navigator.geolocation.getCurrentPosition(
    position => {
      loadWeatherByCoordinates(
        position.coords.latitude,
        position.coords.longitude,
        "Your current location"
      );
    },
    () => {
      weatherResult.textContent =
        "Location access was not available. Enter a city name instead.";
    }
  );
});

// 8. WORLD CLOCKS
const clockGrid = document.getElementById("clockGrid");
const clockCity = document.getElementById("clockCity");
const timeFormat = document.getElementById("timeFormat");

let clockLocations = [
  { zone: "Asia/Kolkata", name: "Sivakasi, India" },
  { zone: "America/Sao_Paulo", name: "Rio de Janeiro, Brazil" },
  { zone: "Africa/Cairo", name: "Cairo, Egypt" },
  { zone: "Asia/Shanghai", name: "Beijing, China" },
  { zone: "America/Lima", name: "Lima, Peru" }
];

function renderClocks() {
  if (!clockGrid) return;

  clockGrid.innerHTML = clockLocations.map((clock, index) => `
    <div class="clock-card">
      <button class="remove-clock" data-remove="${index}" title="Remove clock">×</button>
      <strong>${escapeHTML(clock.name)}</strong>
      <div class="clock-time" id="clockTime${index}">--:--:--</div>
      <div class="clock-date" id="clockDate${index}">Loading date...</div>
    </div>
  `).join("");

  updateClocks();

  clockGrid.querySelectorAll(".remove-clock").forEach(button => {
    button.addEventListener("click", () => {
      clockLocations.splice(Number(button.dataset.remove), 1);
      renderClocks();
    });
  });
}

function updateClocks() {
  clockLocations.forEach((clock, index) => {
    const timeElement = document.getElementById(`clockTime${index}`);
    const dateElement = document.getElementById(`clockDate${index}`);

    if (!timeElement || !dateElement) return;

    const is24 = timeFormat?.value === "24";
    const format = is24 ? "en-GB" : "en-US";

    timeElement.textContent = new Intl.DateTimeFormat(format, {
      timeZone: clock.zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: !is24
    }).format(new Date());

    dateElement.textContent = new Intl.DateTimeFormat("en-US", {
      timeZone: clock.zone,
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(new Date());
  });
}

document.getElementById("addClock")?.addEventListener("click", () => {
  const [zone, name] = clockCity.value.split("|");

  if (clockLocations.some(clock => clock.zone === zone)) {
    alert("This city clock is already displayed.");
    return;
  }

  clockLocations.push({ zone, name });
  renderClocks();
});

timeFormat?.addEventListener("change", updateClocks);

renderClocks();
setInterval(updateClocks, 1000);

// 9. CURRENCY CONVERTER
document.getElementById("convertCurrency")?.addEventListener("click", async () => {
  const amount = Number(document.getElementById("amount").value);
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const output = document.getElementById("currencyResult");

  if (!Number.isFinite(amount) || amount < 0) {
    output.textContent = "Please enter a valid amount.";
    return;
  }

  output.textContent = "Converting...";

  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);

    if (!response.ok) throw new Error("Exchange rates are unavailable.");

    const data = await response.json();

    if (!data.rates || !data.rates[to]) {
      throw new Error("This currency conversion is not available.");
    }

    const converted = amount * data.rates[to];

    output.innerHTML = `
      <strong>${amount.toLocaleString()} ${from}</strong>
      <p class="weather-temp">${converted.toLocaleString(undefined, {
        maximumFractionDigits: 2
      })} ${to}</p>
      <small>Rates are estimates and may change.</small>
    `;

  } catch (error) {
    output.textContent = error.message || "Conversion failed. Please try again.";
  }
});

// =========================================
// 10. 3D LANDMARK EXPLORER
// =========================================

let scene, camera, renderer, controls;
let landmarkGroup = null;
let threeReady = false;
let animationStarted = false;
let currentModel = "christ";

const modelInfo = {
  christ: {
    name: "Christ the Redeemer",
    description: "A large statue of Jesus Christ standing above Rio de Janeiro, Brazil."
  },
  wall: {
    name: "Great Wall of China",
    description: "A winding stone wall with watchtowers across mountainous terrain."
  },
  petra: {
    name: "Petra",
    description: "A monumental sandstone facade carved into a rocky cliff in Jordan."
  },
  machu: {
    name: "Machu Picchu",
    description: "An Inca settlement with stone buildings and green mountain terraces."
  },
  colosseum: {
    name: "Colosseum",
    description: "The ancient Roman amphitheatre with repeated arches and stone levels."
  },
  chichen: {
    name: "Chichen Itza",
    description: "A Maya stepped pyramid with a broad staircase and temple at its summit."
  },
  taj: {
    name: "Taj Mahal",
    description: "A white marble mausoleum with a central dome and four minarets."
  }
};

// MATERIALS
function material(colour, roughness = 0.9) {
  return new THREE.MeshStandardMaterial({
    color: colour,
    roughness: roughness,
    metalness: 0.02
  });
}

const darkStone = material(0x746452);
const mediumStone = material(0x89745b);
const deepStone = material(0x51463b);
const sandstone = material(0x956044);
const sandstoneDark = material(0x653d2d);
const darkGreen = material(0x344c37);
const green = material(0x536b43);
const robeMaterial = material(0xd5c1c5);
const robeShadow = material(0x927d85);
const skinMaterial = material(0x98745d);
const marble = material(0xb9b5a9);
const marbleShadow = material(0x77766b);
const goldMaterial = material(0x9d793c);

// BASIC 3D HELPERS
function addMesh(parent, geometry, mat, x, y, z) {
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function box(parent, x, y, z, sx, sy, sz, mat) {
  return addMesh(
    parent,
    new THREE.BoxGeometry(sx, sy, sz),
    mat, x, y, z
  );
}

function cylinder(parent, x, y, z, top, bottom, height, mat, segments = 24) {
  return addMesh(
    parent,
    new THREE.CylinderGeometry(top, bottom, height, segments),
    mat, x, y, z
  );
}

function sphere(parent, x, y, z, sx, sy, sz, mat) {
  const mesh = addMesh(
    parent,
    new THREE.SphereGeometry(1, 24, 18),
    mat, x, y, z
  );
  mesh.scale.set(sx, sy, sz);
  return mesh;
}

function cone(parent, x, y, z, radius, height, mat, segments = 24) {
  return addMesh(
    parent,
    new THREE.ConeGeometry(radius, height, segments),
    mat, x, y, z
  );
}

function beam(parent, start, end, radius, mat) {
  const direction = new THREE.Vector3().subVectors(end, start);

  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.8, radius, direction.length(), 12),
    mat
  );

  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.clone().normalize()
  );

  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeBase(group) {
  cylinder(group, 0, -0.12, 0, 3.5, 3.7, 0.24, deepStone, 64);
  cylinder(group, 0, 0.02, 0, 3.35, 3.5, 0.12, goldMaterial, 64);
  cylinder(group, 0, 0.12, 0, 3.2, 3.35, 0.12, deepStone, 64);
}

// =========================================
// CHRIST THE REDEEMER - IMPROVED 3D MODEL
// =========================================

function createChrist(group) {
  makeBase(group);

  // STONE PEDESTAL
  box(group, 0, 0.43, 0, 1.65, 0.42, 1.45, deepStone);
  box(group, 0, 0.70, 0, 1.35, 0.14, 1.2, mediumStone);
  box(group, 0, 0.84, 0, 1.15, 0.14, 1.05, darkStone);

  // PEDESTAL DETAILS
  for (let x of [-0.52, 0.52]) {
    box(group, x, 0.48, 0.74, 0.12, 0.25, 0.025, mediumStone);
  }

  // ROBE BODY
  addMesh(
    group,
    new THREE.CylinderGeometry(0.52, 0.78, 2.15, 32),
    robeMaterial,
    0, 1.95, 0
  );

  // SHOULDERS
  sphere(group, 0, 2.85, 0, 0.82, 0.42, 0.42, robeMaterial);

  // ROBE FOLDS
  for (let i = 0; i < 9; i++) {
    const x = -0.43 + i * 0.108;

    const fold = box(
      group, x, 1.93, 0.49,
      0.035, 1.72, 0.025,
      i % 2 === 0 ? robeShadow : robeMaterial
    );

    fold.rotation.z = x * 0.12;
  }

  // COLLAR
  cylinder(group, 0, 2.91, 0, 0.27, 0.32, 0.15, robeShadow, 24);

  // NECK
  cylinder(group, 0, 3.12, 0, 0.15, 0.17, 0.32, skinMaterial, 24);

  // HEAD
  sphere(group, 0, 3.48, 0, 0.25, 0.34, 0.23, skinMaterial);

  // HAIR
  sphere(group, 0, 3.59, -0.035, 0.255, 0.27, 0.23, deepStone);

  // FACE DETAILS
  sphere(group, 0, 3.46, 0.205, 0.035, 0.045, 0.025, deepStone);
  sphere(group, -0.09, 3.51, 0.205, 0.025, 0.025, 0.018, deepStone);
  sphere(group, 0.09, 3.51, 0.205, 0.025, 0.025, 0.018, deepStone);

  // ARM HELPER
  function taperedArm(start, end, startRadius, endRadius, mat) {
    const direction = new THREE.Vector3().subVectors(end, start);

    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(
        endRadius,
        startRadius,
        direction.length(),
        20
      ),
      mat
    );

    mesh.position.copy(start).add(end).multiplyScalar(0.5);

    mesh.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    );

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    return mesh;
  }

  // BOTH OUTSTRETCHED ARMS
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Vector3(side * 0.48, 2.88, 0);
    const elbow = new THREE.Vector3(side * 1.30, 3.00, 0);
    const wrist = new THREE.Vector3(side * 1.95, 3.12, 0);
    const palm = new THREE.Vector3(side * 2.08, 3.13, 0);

    // SLEEVES
    taperedArm(shoulder, elbow, 0.30, 0.23, robeMaterial);
    taperedArm(elbow, wrist, 0.23, 0.13, robeMaterial);

    // SLEEVE FOLDS
    beam(
      group,
      new THREE.Vector3(side * 0.85, 3.12, 0.10),
      new THREE.Vector3(side * 1.25, 3.17, 0.10),
      0.025,
      robeShadow
    );

    // HAND PALM
    sphere(
      group,
      palm.x, palm.y, palm.z,
      0.22, 0.105, 0.10,
      skinMaterial
    );

    // FOUR FINGERS
    for (let finger = 0; finger < 4; finger++) {
      const y = 3.08 + finger * 0.045;

      beam(
        group,
        new THREE.Vector3(side * 2.15, y, 0),
        new THREE.Vector3(side * 2.37, y + 0.025, 0),
        0.035,
        skinMaterial
      );
    }

    // THUMB
    beam(
      group,
      new THREE.Vector3(side * 2.10, 3.08, 0),
      new THREE.Vector3(side * 2.19, 2.96, 0),
      0.045,
      skinMaterial
    );
  }

  // FRONT ROBE DETAIL
  beam(
    group,
    new THREE.Vector3(-0.12, 2.75, 0.49),
    new THREE.Vector3(0.18, 1.30, 0.65),
    0.045,
    robeShadow
  );

  // LOWER ROBE BORDER
  cylinder(group, 0, 0.91, 0, 0.77, 0.79, 0.10, robeShadow, 32);
}

// =========================================
// GREAT WALL OF CHINA
// =========================================

function createWall(group) {
  makeBase(group);

  for (let i = 0; i < 13; i++) {
    const x = -2.65 + i * 0.44;
    const z = Math.sin(i * 0.65) * 0.7;
    const y = 0.35 + Math.abs(Math.sin(i * 0.65)) * 0.15;

    box(group, x, y, z, 0.55, 0.38, 0.65,
      i % 2 ? mediumStone : darkStone);

    box(group, x, y + 0.23, z, 0.58, 0.08, 0.69, deepStone);

    if (i % 3 === 0) {
      box(group, x, y + 0.48, z, 0.58, 0.6, 0.65, mediumStone);
      box(group, x, y + 0.8, z, 0.7, 0.1, 0.78, sandstoneDark);
      cone(group, x, y + 0.98, z, 0.42, 0.28, sandstoneDark);
    }
  }

  for (let i = 0; i < 7; i++) {
    cone(group, -2.7 + i * 0.9, 0.75 + (i % 2) * 0.25, -1.0,
      0.9, 1.7 + (i % 3) * 0.3, darkGreen, 5);
  }
}

// =========================================
// PETRA
// =========================================

function createPetra(group) {
  makeBase(group);

  box(group, 0, 1.6, -0.2, 4.7, 3.0, 0.45, sandstoneDark);

  for (let i = 0; i < 8; i++) {
    cone(group, -2.1 + i * 0.6, 3.3 + (i % 3) * 0.18, -0.3,
      0.65, 1.0 + (i % 2) * 0.3, sandstone, 5);
  }

  box(group, 0, 1.65, 0.08, 1.15, 1.9, 0.12, sandstoneDark);
  cylinder(group, 0, 2.6, 0.08, 0.58, 0.58, 0.15, sandstone, 32);

  for (const x of [-1.55, -0.8, 0.8, 1.55]) {
    cylinder(group, x, 1.85, 0.15, 0.13, 0.16, 1.65, mediumStone, 16);
    cylinder(group, x, 2.72, 0.15, 0.22, 0.22, 0.16, sandstone, 16);
    cylinder(group, x, 0.98, 0.15, 0.23, 0.23, 0.16, sandstone, 16);
  }

  const pediment = new THREE.BufferGeometry();
  const vertices = new Float32Array([
    -2.0, 2.85, 0.18,
    2.0, 2.85, 0.18,
    0, 3.8, 0.18
  ]);

  pediment.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
  pediment.setIndex([0, 1, 2]);
  pediment.computeVertexNormals();

  const triangle = new THREE.Mesh(pediment, sandstone);
  group.add(triangle);

  box(group, 0, 2.85, 0.15, 4.1, 0.16, 0.3, mediumStone);
}

// =========================================
// MACHU PICCHU
// =========================================

function createMachu(group) {
  makeBase(group);

  cone(group, -1.6, 1.5, -1.1, 1.7, 3.4, darkGreen, 5);
  cone(group, 1.6, 1.7, -1.2, 1.8, 3.8, green, 5);
  cone(group, 0, 2.0, -1.8, 1.6, 4.0, darkGreen, 5);

  for (let level = 0; level < 4; level++) {
    const width = 5.4 - level * 0.65;

    box(group, 0, 0.4 + level * 0.35, 0.35 - level * 0.15,
      width, 0.22, 2.1 - level * 0.2, green);
  }

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const x = -1.75 + col * 1.15;
      const z = -0.2 + row * 0.7;

      box(group, x, 1.65 + (row % 2) * 0.15, z,
        0.85, 0.85, 0.65, mediumStone);

      box(group, x, 2.1 + (row % 2) * 0.15, z,
        0.9, 0.08, 0.7, deepStone);

      box(group, x, 1.65 + (row % 2) * 0.15, z + 0.34,
        0.22, 0.5, 0.04, deepStone);
    }
  }
}

// =========================================
// COLOSSEUM
// =========================================

function createColosseum(group) {
  makeBase(group);

  for (let level = 0; level < 3; level++) {
    const radius = 2.45 - level * 0.2;
    const y = 0.75 + level * 0.65;

    const ring = addMesh(
      group,
      new THREE.CylinderGeometry(radius, radius, 0.65, 48, 1, true),
      mediumStone, 0, y, 0
    );

    ring.material.side = THREE.DoubleSide;

    const inner = addMesh(
      group,
      new THREE.CylinderGeometry(
        radius - 0.35, radius - 0.35, 0.65, 48, 1, true
      ),
      darkStone, 0, y, 0
    );

    inner.material.side = THREE.DoubleSide;

    for (let i = 0; i < 18; i++) {
      const angle = (i / 18) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      box(group, x, y, z, 0.22, 0.5, 0.22, deepStone);
    }
  }

  cylinder(group, 0, 0.65, 0, 1.6, 1.6, 0.18, deepStone, 48);
}

// =========================================
// CHICHEN ITZA
// =========================================

function createChichen(group) {
  makeBase(group);

  for (let level = 0; level < 7; level++) {
    const width = 4.8 - level * 0.57;
    const depth = 3.8 - level * 0.45;

    box(group, 0, 0.35 + level * 0.32, 0,
      width, 0.35, depth,
      level % 2 ? mediumStone : sandstone);
  }

  for (let step = 0; step < 8; step++) {
    box(group, 0, 0.35 + step * 0.29, 1.9 - step * 0.25,
      0.75, 0.28, 0.55, deepStone);
  }

  box(group, 0, 2.75, 0, 1.0, 0.55, 0.9, sandstoneDark);
  box(group, 0, 3.05, 0, 1.15, 0.12, 1.0, mediumStone);
}

// =========================================
// TAJ MAHAL
// =========================================

function createTaj(group) {
  makeBase(group);

  box(group, 0, 0.55, 0, 4.6, 0.35, 4.0, marbleShadow);
  box(group, 0, 0.78, 0, 4.3, 0.15, 3.7, marble);

  box(group, 0, 1.65, 0, 2.8, 1.65, 2.5, marble);
  box(group, 0, 2.5, 0, 2.9, 0.18, 2.6, marbleShadow);

  sphere(group, 0, 2.85, 0, 0.95, 0.85, 0.95, marble);
  cylinder(group, 0, 3.52, 0, 0.13, 0.16, 0.22, marbleShadow);
  cone(group, 0, 3.75, 0, 0.12, 0.35, goldMaterial);

  for (const x of [-1.85, 1.85]) {
    for (const z of [-1.45, 1.45]) {
      cylinder(group, x, 1.7, z, 0.13, 0.18, 2.0, marble, 20);
      cylinder(group, x, 2.75, z, 0.2, 0.2, 0.12, marbleShadow, 20);
      cone(group, x, 2.95, z, 0.19, 0.42, marble, 20);
      cone(group, x, 3.2, z, 0.07, 0.18, goldMaterial, 16);
    }
  }

  box(group, 0, 1.5, 1.27, 0.65, 1.05, 0.04, deepStone);

  for (const x of [-0.95, 0.95]) {
    box(group, x, 1.8, 1.27, 0.32, 0.7, 0.04, marbleShadow);
  }
}

// =========================================
// 3D MODEL COLLECTION
// =========================================

const modelBuilders = {
  christ: createChrist,
  wall: createWall,
  petra: createPetra,
  machu: createMachu,
  colosseum: createColosseum,
  chichen: createChichen,
  taj: createTaj
};

// =========================================
// 3D SCENE SETUP
// =========================================

function init3D() {
  if (threeReady) return;

  const viewer = document.getElementById("threeViewer");

  if (!window.THREE || !THREE.OrbitControls) {
    document.getElementById("viewerLoading").textContent =
      "3D library could not load. Check your internet connection and refresh.";
    return;
  }

  if (!viewer || !viewer.clientWidth || !viewer.clientHeight) return;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x171512);

  camera = new THREE.PerspectiveCamera(
    45,
    viewer.clientWidth / viewer.clientHeight,
    0.1,
    100
  );

  camera.position.set(7, 5, 9);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false
  });

  renderer.setSize(viewer.clientWidth, viewer.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.72;

  viewer.appendChild(renderer.domElement);

  const ambient = new THREE.HemisphereLight(
    0x77736a, 0x17130e, 0.48
  );
  scene.add(ambient);

  const mainLight = new THREE.DirectionalLight(0xffd9a0, 1.05);
  mainLight.position.set(5, 8, 6);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.width = 1024;
  mainLight.shadow.mapSize.height = 1024;
  scene.add(mainLight);

  const softLight = new THREE.DirectionalLight(0x7888a0, 0.28);
  softLight.position.set(-5, 3, -4);
  scene.add(softLight);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(3.9, 64),
    material(0x25221d)
  );

  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.27;
  floor.receiveShadow = true;
  scene.add(floor);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.35, 0.035, 12, 90),
    goldMaterial
  );

  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.13;
  scene.add(ring);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 5;
  controls.maxDistance = 17;
  controls.maxPolarAngle = Math.PI / 2.05;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.1;
  controls.target.set(0, 1.5, 0);

  threeReady = true;

  const loading = document.getElementById("viewerLoading");
  if (loading) loading.style.display = "none";

  selectModel(currentModel);

  if (!animationStarted) {
    animationStarted = true;
    animate3D();
  }
}

// =========================================
// SELECT A 3D LANDMARK
// =========================================

function selectModel(id) {
  if (!modelBuilders[id]) return;

  currentModel = id;

  if (!threeReady) {
    init3D();
    if (!threeReady) return;
  }

  if (landmarkGroup) {
    scene.remove(landmarkGroup);

    landmarkGroup.traverse(object => {
      if (object.geometry) object.geometry.dispose();
    });
  }

  landmarkGroup = new THREE.Group();
  scene.add(landmarkGroup);

  modelBuilders[id](landmarkGroup);

  const info = modelInfo[id];

  document.getElementById("modelLabel").textContent = info.name;
  document.getElementById("modelDescription").textContent = info.description;

  document.querySelectorAll(".model-choice").forEach(button => {
    button.classList.toggle("selected", button.dataset.model === id);
  });

  // BETTER CHRIST THE REDEEMER CAMERA ANGLE
  if (id === "christ") {
    camera.position.set(6.5, 4.8, 9);
    controls.target.set(0, 2.0, 0);
  } else {
    camera.position.set(7, 5, 9);
    controls.target.set(0, 1.5, 0);
  }

  controls.update();
  updateRotationButton();
}

// =========================================
// 3D ANIMATION
// =========================================

function animate3D() {
  requestAnimationFrame(animate3D);

  if (!renderer || !scene || !camera) return;

  if (landmarkGroup && controls && controls.autoRotate) {
    landmarkGroup.rotation.y += 0.0008;
  }

  controls.update();
  renderer.render(scene, camera);
}

function resize3D() {
  if (!renderer || !camera) return;

  const viewer = document.getElementById("threeViewer");
  if (!viewer) return;

  const width = viewer.clientWidth;
  const height = viewer.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

// =========================================
// 3D MODEL BUTTONS
// =========================================

document.getElementById("modelButtons")?.addEventListener("click", event => {
  const button = event.target.closest(".model-choice");
  if (!button) return;

  selectModel(button.dataset.model);
});

// =========================================
// PAUSE AND RESUME ROTATION
// =========================================

function updateRotationButton() {
  if (!controls) return;

  document.getElementById("rotationButton").textContent =
    controls.autoRotate ? "Ⅱ Pause Rotation" : "▶ Resume Rotation";
}

document.getElementById("rotationButton")?.addEventListener("click", () => {
  if (!controls) return;

  controls.autoRotate = !controls.autoRotate;
  updateRotationButton();
});

// =========================================
// RESET CAMERA
// =========================================

document.getElementById("resetView")?.addEventListener("click", () => {
  if (!camera || !controls) return;

  if (currentModel === "christ") {
    camera.position.set(6.5, 4.8, 9);
    controls.target.set(0, 2.0, 0);
  } else {
    camera.position.set(7, 5, 9);
    controls.target.set(0, 1.5, 0);
  }

  controls.update();
});

window.addEventListener("resize", resize3D);

// =========================================
// START WEBSITE
// =========================================

showPage("home");
