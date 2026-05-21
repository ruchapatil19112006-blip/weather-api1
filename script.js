async function getWeather(){

  const city =
  document.getElementById("city").value;

  const apiKey = "702d305166329a6ea9506f67c7d739f1";

  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    const response = await fetch(url);

    const data = await response.json();

    if(data.cod == "404"){
      alert("City not found");
      return;
    }

    if(data.cod == "401"){
      alert("Invalid API Key");
      return;
    }

    document.getElementById("cityName").innerText =
    data.name + ", " + data.sys.country;

    document.getElementById("temp").innerText =
    Math.round(data.main.temp) + "°C";

    document.getElementById("condition").innerText =
    data.weather[0].main;

    document.getElementById("humidity").innerText =
    data.main.humidity + "%";

    document.getElementById("wind").innerText =
    data.wind.speed + " km/h";

    document.getElementById("visibility").innerText =
    (data.visibility / 1000) + " km";

    const icon =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    document.getElementById("weatherIcon").src =
    icon;

  }

  catch(error){

    console.log(error);

    alert("Error fetching weather");
  }
}