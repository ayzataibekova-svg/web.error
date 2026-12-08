// Получаем элементы со страницы
const input = document.querySelector("#cityInput");
const button = document.querySelector("#loadBtn");
const output = document.querySelector("#output");

// Когда нажимаем кнопку → вызываем функцию getWeather
button.addEventListener("click", getWeather);

async function getWeather() {
  const city = input.value.trim();

  if (!city) {
    output.textContent = "Введите название города!";
    return;
  }

  output.textContent = "Ищу город...";

  try {
    // 1. Находим координаты города (геокодинг)
    const geoResponse = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(city) +
        "&count=1&language=ru&format=json"
    );

    if (!geoResponse.ok) {
      output.textContent = "Ошибка геокодинга";
      return;
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      output.textContent = "Город не найден";
      return;
    }

    // Берём первый найденный город
    const place = geoData.results[0];

    const lat = place.latitude;
    const lon = place.longitude;

    output.textContent = "Нашёл город, загружаю погоду...";

    // 2. Загружаем погоду по координатам
    const weatherResponse = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" +
        lat +
        "&longitude=" +
        lon +
        "&current=temperature_2m&timezone=auto"
    );

    if (!weatherResponse.ok) {
      output.textContent = "Ошибка загрузки погоды";
      return;
    }

    const weatherData = await weatherResponse.json();

    const temperature = weatherData.current.temperature_2m;
    const cityName = place.name;
    const country = place.country;

    // 3. Показываем результат
    output.textContent =
      "Сейчас в городе " +
      cityName +
      ", " +
      country +
      " " +
      temperature +
      "°C";
  } catch (error) {
    output.textContent = "Ошибка сети или сервера";
    console.error(error);
  }
}
