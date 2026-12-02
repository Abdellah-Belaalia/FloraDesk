export function storage(){
    return JSON.parse(localStorage.getItem("dataStocked")) || [];
}

export function saveStorage(data){
    localStorage.setItem("dataStocked", JSON.stringify(data))
}

export function Getsave(){
    return localStorage.getItem("weatherOfCity") || "SAFI";
}

export function saveCity(city){
    localStorage.setItem("weatherOfCity", city)
}