
import { useState } from "react";
const API_KEY = '154ce9c4290971119d1e19bac1a4e4ad'
import './App.css'
function WeatherApp() {
  const [cityName,setCityName]=useState('')
  const [data,setData]=useState(null)
  const [loading,setLoading]=useState(false)
  const [errMsg,setErrMsg]=useState('')

  async function fetchWeatherData() {
    if(!cityName.trim()){return setErrMsg("please enter city name") }

      setLoading(true)
      setErrMsg('')

    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      cityName)}&appid=${API_KEY}&units=metric`

      const response = await fetch(url)
      if(!response.ok){
        const errJson = await fetch().catch(()=> null)
        setErrMsg(errJson?.message || 'Error fetching weather')
        setLoading(false)
        return
      }

      const json = await response.json()
      setData(json)
    }catch(e){
      errMsg('An error occurred while fetching weather data.',e)
    }finally{
      setLoading(false)
    }


  }

  function handleKeydown(e){
    if(e.key === 'Enter'){
      fetchWeatherData()
    }
  }
  if(loading){return <p>Loading!!!</p> }
  if(!errMsg === ''){return <p>Error</p> }

  return (  
    <main className="container">
      <div className="search">
        <input type="text" onChange={(e)=> setCityName(e.target.value)} onKeyDown={handleKeydown} 
        placeholder="enter city name" value={cityName} className="input-search"
        />
        <button onClick={fetchWeatherData} className="btn" >Search</button>
      </div>

      <div className="results">
        <p className="date">{new Date().toLocaleDateString()}</p>
        {errMsg && <p className="error">{errMsg}</p> }
        {loading &&<p className="loading">Loading...</p>}
        {data && (
          <div className="weather-card">
            <h3 id="name-city">{data.name}</h3>
            <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} 
                  alt={data.weather[0].description} />

              <div>
              <p>High</p>
              <p className="highs-temp">{Math.round(data.main.temp_max)}°C</p>
              </div>
              <div>
              <p>Low</p>
              <p className="lows-temp">{Math.round(data.main.temp_min)}°C</p>
              </div>
              
          </div>
        )}

      </div>
      
    </main>
  );
}

export default WeatherApp 

