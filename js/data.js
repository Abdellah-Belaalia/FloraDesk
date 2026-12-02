import { valideForm } from "./validation.js";
import { saveStorage } from "./storage.js";
import { rendrePlant } from "./ui.js";

const DEFAULT_IMG = "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"

export function createPlant(plants){
    if(!valideForm()) return false;

    const name = document.getElementById("name").value.trim()
    const scientificName = document.getElementById("scientificName").value.trim()
    const category = document.getElementById("category").value.trim()
    const exposition = document.getElementById("exposition").value.trim()
    const price = document.getElementById("prix").value.trim()
    const quantity = document.getElementById("quantity").value.trim()
    const image = document.getElementById("image").value.trim()

    const newPlant = {
        id : `plt-${Date.now()}`,
        name,
        scientificName,
        category,
        exposition,
        price,
        quantity,
        image : image || DEFAULT_IMG
    };

    plants.unshift(newPlant);
    saveStorage(plants);
    rendrePlant(plants);

    return true;
}


export function deletePlant(plants, id){
    const plantIndex = plants.findIndex((plant)=> plant.id === id)

    if(plantIndex !== -1){
        plants.splice(plantIndex, 1)
        saveStorage(plants)
        rendrePlant(plants)
    }
}