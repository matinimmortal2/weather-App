    const form = document.getElementById("weather-form");
    const cityName = document.getElementById("city-name");
    const weatherStatus = document.getElementById("weather-status");
    const temperature = document.getElementById("temperature");
    const extraPill = document.getElementById("extra-pill");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const city = data.get("city")?.toString().trim();
      if (!city) return;

      // Mock values for now; swap with real API response later.
      const mockTemp = "23°";
      const mockFeelsLike = "21°";
      const mockStatus = "آفتابی با ابر پراکنده";

      cityName.textContent = city;
      weatherStatus.textContent = mockStatus;
      temperature.textContent = mockTemp;
      extraPill.textContent = `احساس واقعی: ${mockFeelsLike}`;
    })