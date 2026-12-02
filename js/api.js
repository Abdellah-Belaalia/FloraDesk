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