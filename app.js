const API_BASE = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY_STORAGE = "taqs-openweather-api-key";

const elements = {
  searchForm: document.querySelector("#search-form"),
  cityInput: document.querySelector("#city-input"),
  searchButton: document.querySelector("#search-button"),
  settingsToggle: document.querySelector("#settings-toggle"),
  settingsPanel: document.querySelector("#settings-panel"),
  keyForm: document.querySelector("#key-form"),
  apiKeyInput: document.querySelector("#api-key-input"),
  keyFeedback: document.querySelector("#key-feedback"),
  message: document.querySelector("#message"),
  weatherCard: document.querySelector("#weather-card"),
  emptyState: document.querySelector("#empty-state"),
  cityName: document.querySelector("#city-name"),
  weatherDate: document.querySelector("#weather-date"),
  weatherArt: document.querySelector("#weather-art"),
  temperature: document.querySelector("#temperature"),
  feelsLike: document.querySelector("#feels-like"),
  condition: document.querySelector("#condition"),
  humidity: document.querySelector("#humidity"),
  windSpeed: document.querySelector("#wind-speed"),
  pressure: document.querySelector("#pressure"),
};

const conditionNames = {
  Thunderstorm: "عواصف رعدية",
  Drizzle: "رذاذ",
  Rain: "ممطر",
  Snow: "ثلوج",
  Mist: "شبورة",
  Smoke: "دخان",
  Haze: "شبورة",
  Dust: "أتربة",
  Fog: "ضباب",
  Sand: "عاصفة ترابية",
  Ash: "رماد بركاني",
  Squall: "رياح شديدة",
  Tornado: "إعصار",
  Clear: "صافي",
  Clouds: "غائم",
};

const weatherIllustrations = {
  sun: `<svg viewBox="0 0 200 200" fill="none">
    <circle cx="101" cy="99" r="40" fill="#F8BC59" opacity=".18"/>
    <circle cx="101" cy="99" r="31" fill="#F6B64F"/>
    <circle cx="101" cy="99" r="24" fill="#FFD47A"/>
    <g stroke="#ECA13B" stroke-width="5" stroke-linecap="round">
      <path d="M101 27v14M101 157v14M29 99h14M159 99h14M50 48l10 10m82 82 10 10m0-102-10 10m-82 82-10 10"/>
    </g>
    <circle cx="92" cy="96" r="2" fill="#B77429"/><circle cx="110" cy="96" r="2" fill="#B77429"/>
    <path d="M94 106q7 7 14 0" stroke="#B77429" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  partly: `<svg viewBox="0 0 200 200" fill="none">
    <circle cx="124" cy="70" r="34" fill="#F6B64F"/>
    <circle cx="124" cy="70" r="44" fill="#F8BC59" opacity=".17"/>
    <g stroke="#ECA13B" stroke-width="4" stroke-linecap="round">
      <path d="M124 12v11m0 94v11M66 70h11m94 0h11m-20.9-41.1-7.8 7.8m-66.5 66.5-7.8 7.8m82.1 0-7.8-7.8m-66.5-66.5-7.8-7.8"/>
    </g>
    <path d="M53 142h88a24 24 0 0 0 0-48 31 31 0 0 0-59-5 27 27 0 0 0-29 53Z" fill="#DCEDEC"/>
    <path d="M53 139h88a21 21 0 0 0 2-42 28 28 0 0 0-55-3 24 24 0 0 0-35 45Z" fill="#fff"/>
  </svg>`,
  clouds: `<svg viewBox="0 0 200 200" fill="none">
    <ellipse cx="104" cy="153" rx="66" ry="12" fill="#6BA8A5" opacity=".1"/>
    <path d="M50 145h99a27 27 0 0 0 0-54 34 34 0 0 0-65-5 30 30 0 0 0-34 59Z" fill="#D8E9E8"/>
    <path d="M49 138h101a23 23 0 0 0 0-46 30 30 0 0 0-58-4 26 26 0 0 0-43 50Z" fill="#F4F9F8"/>
    <path d="M52 132h95a20 20 0 0 0 1-40 27 27 0 0 0-52-4 23 23 0 0 0-44 44Z" fill="#fff"/>
  </svg>`,
  rain: `<svg viewBox="0 0 200 200" fill="none">
    <ellipse cx="101" cy="157" rx="62" ry="10" fill="#6BA8A5" opacity=".1"/>
    <path d="M48 124h103a27 27 0 0 0 0-54 34 34 0 0 0-66-5 30 30 0 0 0-37 59Z" fill="#D6E4E6"/>
    <path d="M50 117h98a23 23 0 0 0 0-46 30 30 0 0 0-59-3 26 26 0 0 0-39 49Z" fill="#F6FAFA"/>
    <path d="m70 135-7 17m37-17-7 17m37-17-7 17" stroke="#64AFC1" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 135l-3 7m37-7-3 7m37-7-3 7" stroke="#A8D9DE" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  snow: `<svg viewBox="0 0 200 200" fill="none">
    <path d="M48 119h103a27 27 0 0 0 0-54 34 34 0 0 0-66-5 30 30 0 0 0-37 59Z" fill="#D6E4E6"/>
    <path d="M50 112h98a23 23 0 0 0 0-46 30 30 0 0 0-59-3 26 26 0 0 0-39 49Z" fill="#F6FAFA"/>
    <g stroke="#83B9C1" stroke-width="2.5" stroke-linecap="round">
      <path d="M69 137v17m-7-4 14-9m-14 0 14 9"/>
      <path d="M104 137v17m-7-4 14-9m-14 0 14 9"/>
      <path d="M139 137v17m-7-4 14-9m-14 0 14 9"/>
    </g>
  </svg>`,
  storm: `<svg viewBox="0 0 200 200" fill="none">
    <path d="M48 115h103a27 27 0 0 0 0-54 34 34 0 0 0-66-5 30 30 0 0 0-37 59Z" fill="#CAD9DD"/>
    <path d="M50 108h98a23 23 0 0 0 0-46 30 30 0 0 0-59-3 26 26 0 0 0-39 49Z" fill="#E8F0F0"/>
    <path d="m103 113-20 27h17l-7 26 29-34h-19l12-19h-12Z" fill="#E9AC45" stroke="#D7912D" stroke-linejoin="round"/>
    <path d="m67 137-5 12m70-12-5 12" stroke="#64AFC1" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  mist: `<svg viewBox="0 0 200 200" fill="none">
    <circle cx="101" cy="77" r="25" fill="#DCE9E8"/>
    <path d="M39 104h124M49 122h103M39 140h124M57 158h87" stroke="#9BBDBB" stroke-width="7" stroke-linecap="round"/>
    <path d="M50 104h91M63 122h83M50 140h96M71 158h69" stroke="#F7FBFA" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
};

let activeRequest = 0;

function getApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE)?.trim() ?? "";
  } catch {
    return "";
  }
}

function setMessage(text, kind = "error") {
  elements.message.textContent = text;
  elements.message.classList.toggle("is-info", kind === "info");
  elements.message.hidden = false;
}

function clearMessage() {
  elements.message.hidden = true;
  elements.message.textContent = "";
  elements.message.classList.remove("is-info");
}

function getIllustration(weatherId, main) {
  if (weatherId >= 200 && weatherId < 300) return weatherIllustrations.storm;
  if (weatherId >= 300 && weatherId < 600) return weatherIllustrations.rain;
  if (weatherId >= 600 && weatherId < 700) return weatherIllustrations.snow;
  if (weatherId >= 700 && weatherId < 800) return weatherIllustrations.mist;
  if (weatherId === 800) return weatherIllustrations.sun;
  if (weatherId === 801 || weatherId === 802) return weatherIllustrations.partly;
  if (main === "Clouds") return weatherIllustrations.clouds;
  return weatherIllustrations.mist;
}

function formatCityTime(timezoneOffset) {
  const cityTime = new Date(Date.now() + timezoneOffset * 1000);
  return new Intl.DateTimeFormat("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(cityTime);
}

function renderWeather(data) {
  const weather = data.weather[0];
  const city = data.name;
  const country = data.sys?.country;
  const description = conditionNames[weather.main] ?? weather.description;
  const formattedTemp = (value) => Math.round(value).toLocaleString("ar-EG");

  elements.cityName.textContent = country ? `${city}، ${country}` : city;
  elements.weatherDate.textContent = formatCityTime(data.timezone);
  elements.weatherArt.innerHTML = getIllustration(weather.id, weather.main);
  elements.temperature.textContent = formattedTemp(data.main.temp);
  elements.feelsLike.textContent = formattedTemp(data.main.feels_like);
  elements.condition.textContent = description;
  elements.humidity.textContent = `${data.main.humidity.toLocaleString("ar-EG")}٪`;
  elements.windSpeed.textContent = Number(data.wind.speed).toLocaleString("ar-EG", {
    maximumFractionDigits: 1,
  });
  elements.pressure.textContent = data.main.pressure.toLocaleString("ar-EG");

  elements.weatherCard.hidden = false;
  elements.emptyState.hidden = true;
}

function getErrorMessage(status) {
  if (status === 404) return "المدينة غير موجودة. اتأكد من كتابة الاسم وجرب تاني.";
  if (status === 401) return "مفتاح API غير صحيح أو لسه مش متفعّل. راجع المفتاح من الإعدادات.";
  if (status === 429) return "وصلت للحد المسموح من الطلبات. حاول تاني بعد شوية.";
  return "حصلت مشكلة أثناء جلب بيانات الطقس. حاول تاني.";
}

async function searchCity(city) {
  const apiKey = getApiKey();
  if (!apiKey) {
    elements.settingsPanel.hidden = false;
    elements.settingsToggle.setAttribute("aria-expanded", "true");
    elements.apiKeyInput.focus();
    setMessage("أضف مفتاح OpenWeatherMap من الإعدادات عشان تبدأ البحث.");
    return;
  }

  const requestId = ++activeRequest;
  elements.searchButton.disabled = true;
  elements.searchButton.querySelector("span").textContent = "جاري البحث";
  clearMessage();

  try {
    const url = new URL(API_BASE);
    url.search = new URLSearchParams({
      q: city,
      appid: apiKey,
      units: "metric",
      lang: "ar",
    });

    const response = await fetch(url);
    if (!response.ok) {
      if (requestId === activeRequest) setMessage(getErrorMessage(response.status));
      return;
    }

    const data = await response.json();
    if (requestId === activeRequest) renderWeather(data);
  } catch {
    if (requestId === activeRequest) {
      setMessage("تعذر الاتصال بخدمة الطقس. اتأكد من اتصالك بالإنترنت وحاول تاني.");
    }
  } finally {
    if (requestId === activeRequest) {
      elements.searchButton.disabled = false;
      elements.searchButton.querySelector("span").textContent = "ابحث";
    }
  }
}

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = elements.cityInput.value.trim();
  if (city) searchCity(city);
});

elements.settingsToggle.addEventListener("click", () => {
  const isExpanded = elements.settingsToggle.getAttribute("aria-expanded") === "true";
  elements.settingsToggle.setAttribute("aria-expanded", String(!isExpanded));
  elements.settingsPanel.hidden = isExpanded;
  if (!isExpanded) {
    elements.apiKeyInput.value = getApiKey();
    elements.apiKeyInput.focus();
  }
});

elements.keyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const apiKey = elements.apiKeyInput.value.trim();

  if (!apiKey) {
    elements.keyFeedback.textContent = "اكتب مفتاح API الأول.";
    return;
  }

  try {
    localStorage.setItem(API_KEY_STORAGE, apiKey);
    elements.keyFeedback.textContent = "اتحفظ المفتاح على جهازك.";
    clearMessage();
  } catch {
    elements.keyFeedback.textContent = "تعذر حفظ المفتاح في المتصفح.";
  }
});
