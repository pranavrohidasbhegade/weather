async function getWeatherData() {

    const cityName = document.querySelector("#cityInput").value;

    if (!cityName) {
        alert("Please enter a city name");
        return;
    }

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=ca018df54353f065aaed7d802825b8be`
        );

        const data = await response.json();

        if (data.cod != 200) {
            document.querySelector("#dataResult").innerHTML =
                `<div class="alert alert-danger">City Not Found</div>`;
            return;
        }

        renderData(data);

        document.querySelector("#cityInput").value = "";

    } catch (error) {

        document.querySelector("#dataResult").innerHTML =
            `<div class="alert alert-danger">Something went wrong</div>`;
    }
}

function renderData(data) {

    changeBackground(data.weather[0].main);
    changeAnimation(data.weather[0].main);
    changeAnimation(data.weather[0].main);

    document.querySelector("#dataResult").innerHTML = `

    <div class="card shadow">
        <div class="card-body text-center">

            <h3>${data.name}, ${data.sys.country}</h3>

            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <h1>${data.main.temp}°C</h1>

            <p class="text-capitalize">
                ${data.weather[0].description}
            </p>

            <div class="row mt-3">

                <div class="col-6">
                    <h6>💧 Humidity</h6>
                    <p>${data.main.humidity}%</p>
                </div>

                <div class="col-6">
                    <h6>💨 Wind</h6>
                    <p>${data.wind.speed} m/s</p>
                </div>

                <div class="col-6">
                    <h6>🤒 Feels Like</h6>
                    <p>${data.main.feels_like}°C</p>
                </div>

                <div class="col-6">
                    <h6>🌍 Pressure</h6>
                    <p>${data.main.pressure} hPa</p>
                </div>

                <div class="col-6">
                    <h6>☁ Clouds</h6>
                    <p>${data.clouds.all}%</p>
                </div>

                <div class="col-6">
                    <h6>👁 Visibility</h6>
                    <p>${data.visibility / 1000} km</p>
                </div>

            </div>

        </div>
    </div>
    `;
}

function changeBackground(weather) {

    const body = document.getElementById("weatherBody");

    body.className = "";

    if (weather.includes("Clear")) {
        body.classList.add("sunny");
    }
    else if (weather.includes("Cloud")) {
        body.classList.add("cloudy");
    }
    else if (weather.includes("Rain") || weather.includes("Drizzle")) {
        body.classList.add("rainy");
    }
    else if (weather.includes("Snow")) {
        body.classList.add("snowy");
    }
    else {
        body.classList.add("night");
    }
}


function changeAnimation(weather){

    const video = document.getElementById("bgVideo");

    video.style.display = "block";

    if(weather.includes("Rain") || weather.includes("Drizzle")){
        video.src = "./rain.mp4";
    }
    else if(weather.includes("Cloud")){
        video.src = "./cloudy.mp4";
    }
    else if(weather.includes("Clear")){
        video.src = "./sunny.mp4";
    }
    else{
        video.src = "./cloudy.mp4";
    }

    video.load();

    video.play().catch(err => console.log(err));
}
    document
    .querySelector("#cityInput")
    .addEventListener("keypress", function(e){

        if(e.key === "Enter"){
            getWeatherData();
        }

    });
    function updateClock(){
        document.getElementById("clock").innerHTML =
            new Date().toLocaleString();
    }
    
    setInterval(updateClock,1000);
    updateClock();
    