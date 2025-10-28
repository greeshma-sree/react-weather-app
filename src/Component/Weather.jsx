import React, { useState } from 'react'
import { FaSearch } from "react-icons/fa";

function Weather() {
    const [city, setCity] = useState("");       // user input city
    const [weather, setWeather] = useState(null);

    const API_KEY = "c8fa566e4bbe5947284e7db90f3a3d6f";

    const fetchWeather = () => {
        if (!city) return; // avoid empty search
        fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.cod === 200) {
                    setWeather(data);
                    console.log(data);

                } else {
                    setWeather(null);
                    alert("City not found!");
                }
            })
            .catch((error) => console.error("Error fetching weather:", error));
    };

    return (
        <>
            <section style={{ backgroundImage: "url(https://static.vecteezy.com/system/resources/thumbnails/043/408/893/small/an-approaching-thunderstorm-in-a-flowering-rapeseed-field-photo.jpg)", backgroundSize: "cover", backgroundRepeat: 'no-repeat', width: "100%", height: "690px" }}>

                <div className="row">
                    <div className="col-12 col-md-4" ></div>
                    <div className="col-12 col-md-4 border py-5 rounded my-5 text-center">

                        <input type="text" className='bg-light' value={city}
                            onChange={(e) => setCity(e.target.value)} />
                        <button
                            onClick={fetchWeather}
                            style={{ padding: "5px 15px", borderRadius: "2px", marginLeft:"10px"}}
                        >
                            Search
                        </button>



                        <img src="https://cdn-icons-png.flaticon.com/512/1779/1779940.png" alt="" width={"40%"} />
                        <div style={{ marginTop: "20px", color: "white" }}>
                            <h3>
                                {weather?.name}, {weather?.sys?.country}
                            </h3>
                            <h1>{weather?.main?.temp ? Math.round(weather.main.temp) + "°C" : ""}</h1>
                            <p>{weather?.weather?.[0]?.description}</p>
                            <p>{weather?.main?.humidity ? `Humidity: ${weather.main.humidity}%` : ""}</p>
                            <p>{weather?.wind?.speed ? `Wind Speed: ${weather.wind.speed} km/h` : ""}</p>
                        </div>

                    </div>


                    <div></div>
                    <div className="col-12 col-md-4"></div>
                </div>
            </section >

        </>
    )
}

export default Weather