import { saveStorage, storage } from "./storage.js"

export async function getData() {
    try {
        if (localStorage.getItem("dataStocked")) 
            return storage();

        const res = await fetch("./data/plants.json");
        if (!res.ok) {
            if(res.status === 404){
                throw new Error("Plant introuvable (404)")
            }
            else if(res.status === 500){
                throw new Error("Serveur cassé, essayer utlerieurement (500)")
            }
            else{
                throw new Error(`Erreur HTTP : ${res.status}`)
            }
        }
        const data = await res.json()
        console.log(data)
        saveStorage(data);
        return data
    }
    catch (error){
        console.log(error)
        return [];
    }
}

export async function getPosition(ville = "Safi") {
  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`)
    if (!res.ok) {
      if (res.status === 404) {
        throw new Error("Ville introuvable (404)")
      }
      else if (res.status === 500) {
        throw new Error("Serveur cassé (500)")
      }
      else {
        throw new Error(`HTTP : ${res.status}`)
      }
    }
    const data = await res.json()
    console.log(data)
    if (!data.results) {
      return null
    }

    const latitude = data.results[0].latitude
    const longitude = data.results[0].longitude
    const name = data.results[0].name

    return { longitude, latitude, name }
  }
  catch (error) {
    console.log(error)
  }
}

export async function getVille(latitude, longitude) {
  try{
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,dew_point_2m,cloud_cover,pressure_msl,wind_speed_10m,precipitation,weather_code&daily=precipitation_probability_max,temperature_2m_max,temperature_2m_min,sunrise,sunset&forecast_days=1&timezone=auto`)
  
    if(!res.ok) throw new Error (`Error HTPP : ${res.status}`)

    const data = await res.json()
    console.log(data)
    return { current: data.current, daily: data.daily }
  }
  catch(error){
    console.log(error)
    return null
  }
}