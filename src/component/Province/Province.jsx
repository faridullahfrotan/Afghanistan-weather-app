
import { RxCross2 } from "react-icons/rx";
import { CiTempHigh, CiCloudOn } from "react-icons/ci";
import { RiCelsiusFill } from "react-icons/ri";
import { FaDroplet, FaSearchengin } from "react-icons/fa6";
import { GiBlaster } from "react-icons/gi";
import { IoMdRainy } from "react-icons/io";
import { useEffect, useState } from 'react'
import Loader from '../Loader/Loader.jsx';
import Cities from './ProvinceData.js'
function Province({name,city,latitude,longitude,onClose }) {
    const [weatherData, setWeatherData] = useState(null);
    const [isLoading , setIsLoading] = useState(true)

    
    useEffect(() => {
        const controller = new AbortController()
        if (latitude == null || longitude == null) return;

        const fetchWeatherData = async () => {
            try {
                setIsLoading(true)
                const params = new URLSearchParams({
                    latitude: latitude,
                    longitude: longitude,
                    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,cloud_cover",
                    hourly: "precipitation_probability",
                    daily: "precipitation_probability_max",
                    forecast_days: '2',
                    timezone: "Asia/Kabul"
                });

                const url = `https://api.open-meteo.com/v1/forecast?${params}`;
                const response = await fetch(url,{signal:controller.signal});
                const data = await response.json();
 
                if (!response.ok) {
                    return;
                }

                setWeatherData(data);

                console.log(data)

            } catch (error) {
                console.log("Fetch Error:", error);
            }finally{
                setIsLoading(false)
            }
        };

        fetchWeatherData();

        console.log(weatherData?.current?.weather_code)
        return () => {
            controller.abort()
        }

    }, [latitude, longitude]);

    return (
        <div className="w-[100%] md:w-[45%] h-max backdrop-blur-sm bg-green/10 p-6 pb-13 border-1 border-gray-600 rounded-sm text-white text-md md:text-2xl gap-y-10">

            <button className="fixed top-2 left-2 rounded-md bg-red-600 text-3xl cursor-pointer"
                onClick={onClose}
            ><RxCross2 /></button>

            <h1 className="text-center text-3xl my-2 font-bold">{name}</h1>
            <h3 className="text-center text-xl  font-bold">{city}</h3>

            <div className="flex items-center justify-between border-b-2 border-white py-1 mt-10 md:mt-4">
                <div className="flex items-center justify-center">
                    <i className=""><CiTempHigh /></i>
                    <span>دمای فعلی :</span>
                </div>
                <div className="flex items-center justify-center ltr">{isLoading || !weatherData? <Loader /> : <><RiCelsiusFill />{weatherData?.current?.temperature_2m}</>}</div>
            </div>
            <div className="flex items-center justify-between border-b-2 border-white py-1 mt-10 md:mt-4">
                <div className="flex items-center justify-center">
                    <i className=""><CiCloudOn /></i>
                    <span> وضیعت آسمان:</span>
                </div>
                <div className="flex items-center justify-center ">{isLoading || !weatherData?(<Loader/>):(`${weatherData?.current?.weather_code === 0 ? "آسمان صاف" : weatherData?.current?.weather_code === 1 ? "عمدتاً صاف" : weatherData?.current?.weather_code === 2 ? "نیمه‌ابری" : weatherData?.current?.weather_code === 3 ? "ابری" : weatherData?.current?.weather_code === 45 ? "غبار" : weatherData?.current?.weather_code === 48 ? "مه یخ‌زننده" : weatherData?.current?.weather_code === 51 ? "نم‌نم باران خفیف" : weatherData?.current?.weather_code === 53 ? "نم‌نم باران متوسط" : weatherData?.current?.weather_code === 55 ? "نم‌نم باران شدید" : weatherData?.current?.weather_code === 56 ? "نم‌نم باران یخ‌زننده خفیف" : weatherData?.current?.weather_code === 57 ? "نم‌نم باران یخ‌زننده شدید" : weatherData?.current?.weather_code === 61 ? "باران خفیف" : weatherData?.current?.weather_code === 63 ? "باران متوسط" : weatherData?.current?.weather_code === 65 ? "باران شدید" : weatherData?.current?.weather_code === 66 ? "باران یخ‌زننده خفیف" : weatherData?.current?.weather_code === 67 ? "باران یخ‌زننده شدید" : weatherData?.current?.weather_code === 71 ? "برف خفیف" : weatherData?.current?.weather_code === 73 ? "برف متوسط" : weatherData?.current?.weather_code === 75 ? "برف شدید" : weatherData?.current?.weather_code === 77 ? "دانه‌های برف" : weatherData?.current?.weather_code === 80 ? "رگبار باران خفیف" : weatherData?.current?.weather_code === 81 ? "رگبار باران متوسط" : weatherData?.current?.weather_code === 82 ? "رگبار باران شدید" : weatherData?.current?.weather_code === 85 ? "رگبار برف خفیف" : weatherData?.current?.weather_code === 86 ? "رگبار برف شدید" : weatherData?.current?.weather_code === 95 ? "طوفان تندری" : weatherData?.current?.weather_code === 96 ? "طوفان تندری همراه با ژاله خفیف" : weatherData?.current?.weather_code === 99 ? "طوفان تندری همراه با ژاله شدید" : "وضعیت نامشخص"}`)}</div>
            </div>
            <div className="flex items-center justify-between border-b-2 border-white py-1 mt-10 md:mt-4">
                <div className="flex items-center justify-center">
                    <i className=""><FaDroplet /> </i>
                    <span> رطوبت:</span>
                </div>
                <div className="flex items-center justify-center ">{isLoading || !weatherData?(<Loader/>):(`${weatherData?.current?.relative_humidity_2m}%`)}</div>
            </div>
            <div className="flex items-center justify-between border-b-2 border-white py-1 mt-10 md:mt-4">
                <div className="flex items-center justify-center">
                    <i className=""><GiBlaster /></i>
                    <span>سرعت باد :</span>
                </div>
                <div className="flex items-center justify-center ">{isLoading || !weatherData?(<Loader/>):(`${weatherData?.current?.wind_speed_10m} کیلو متر/ساعت`)}</div>
            </div>
            <div className="flex items-center justify-between border-b-2 border-white py-1 mt-10 md:mt-4">
                <div className="flex items-center justify-center">
                    <i className=""><IoMdRainy /></i>
                    <span>احتمال بارنده گی امروز :</span>
                </div>
                <div className="flex items-center justify-center ">{isLoading || !weatherData?(<Loader/>):(`${weatherData?.daily?.precipitation_probability_max?.[0] ?? "--"}%`)}</div>
            </div>
            <div className="flex items-center justify-between border-b-2 border-white py-1 mt-10 md:mt-4">
                <div className="flex items-center justify-center">
                    <i className=""><IoMdRainy /></i>
                    <span>احتمال بارنده گی فردا :</span>
                </div>
                <div className="flex items-center justify-center ">{isLoading || !weatherData?(<Loader/>):(`${weatherData?.daily?.precipitation_probability_max?.[1] ?? "--"}%`)}</div>
            </div>
        </div>
    );
}

export default Province;