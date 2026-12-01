import { saveStorage, storage } from "./storage.js"

export async function getData() {
    try {
        if (localStorage.getItem("dataStocked")) 
            return storage();

        const res = await fetch("./data/plants.json");
        if (!res.ok) {
            if(res.status === 404){
                throw new Error("Plant introuvable")
            }
            if(res.status === 500){
                throw new Error("Serveur cassé, essayer utlerieurement")
            }
        }
        const data = await res.json()
        console.log(data)
        saveStorage(data);
    }
    catch (error){
        console.log(error)
    }
}