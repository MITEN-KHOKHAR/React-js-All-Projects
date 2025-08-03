import React, { useEffect, useRef, useState } from 'react'

import clear_icon from '../assets/clear.png'
import cloud_icon from '../assets/cloud.png'
import humidity_icon from '../assets/humidity.png'
import rain_icon from '../assets/rain.png'
import wind_icon from '../assets/wind.png'
import drizzle_icon from '../assets/drizzle.png'
import snow_icon from '../assets/snow.png'
import scattered_clouds_icon from '../assets/scattered-clouds.png'
import errorImg from '../assets/alert.png'



function Weather() {

    const inputWeatherRef = useRef()
    const [weatherDataShow, setWeatherDataShow] = useState(false);


    const allIcons = {
        "01d": clear_icon,
        "01n": clear_icon,
        "02d": cloud_icon,
        "02n": cloud_icon,
        "03d": cloud_icon,
        "03n": cloud_icon,
        "04d": drizzle_icon,
        "04n": drizzle_icon,
        "09d": rain_icon,
        "09n": rain_icon,
        "10d": rain_icon,
        "10n": rain_icon,
        "13d": snow_icon,
        "13n": snow_icon,
    }

    const search = async (city) => {

        if (city === "") {
            alert('Please Enter Your City Name')
            return;
        }

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);

            const iconLists = allIcons[data.weather[0].icon] || clear_icon;

            setWeatherDataShow({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: iconLists
            })



        } catch (error) {
            setWeatherDataShow(false)
            alert("You are rong typing in city Name")

        }
    }



    {/* 
    useEffect(() => {
    }, [setWeatherDataShow]); */}


    return (
        <>
            <div className="overflow-auto rounded-lg pt-2">
                <div className="mx-auto max-w-md px-6 py-5 dark:border-x-sky-950">
                    <h1 className='text-center text-5xl font-bold text-amber-500 pb-8'>Weather Api</h1>
                    <div className="flex items-end space-x-2">
                        <div className="flex-grow">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Search City</label>
                            <div className="mt-1">
                                <input ref={inputWeatherRef} type="text" name="search" className="block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20 text-white" />
                            </div>
                        </div>
                        <button onClick={() => search(inputWeatherRef.current.value)} className="rounded-md bg-sky-500 px-5 py-2.5 text-sm leading-5 font-semibold text-white hover:bg-sky-700 flex items-center space-x-2">
                            <svg className="h-5 w-5 fill-gray-300" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path>
                            </svg>
                        </button>
                    </div>

                    {weatherDataShow ? <>
                        <div className="pt-0 pb-3 rounded-lg m-3">
                            <img src={weatherDataShow.icon} alt="" className='weather-icon' />
                            <p className='temperature'>{weatherDataShow.temperature}°C</p>
                            <p className='location'>{weatherDataShow.location}</p>
                            <div className='weather-data-show'>
                                <div className='col'>
                                    <img src={humidity_icon} alt="" />
                                    <div>
                                        <p>{weatherDataShow.humidity} %</p>
                                        <span>Humidity</span>
                                    </div>
                                </div>{/* <!--end of col--> */}

                                <div className='col'>
                                    <img src={wind_icon} alt="" />
                                    <div>
                                        <p>{weatherDataShow.windSpeed} Km/h</p>
                                        <span>Humidity</span>
                                    </div>
                                </div>{/* <!--end of col--> */}
                            </div>
                        </div>
                    </> : <></>}
                </div>
            </div >

        </>
    )
}
export default Weather;