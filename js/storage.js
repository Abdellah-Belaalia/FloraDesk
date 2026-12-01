export function storage(){
    return JSON.parse(localStorage.getItem("dataStocked")) || [];
}

export function saveStorage(data){
    localStorage.setItem("dataStocked", JSON.stringify(data))
}