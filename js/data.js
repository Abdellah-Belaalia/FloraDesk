import { valideForm } from "./validation.js";
import { saveStorage } from "./storage.js";
import { rendrePlant } from "./ui.js";
import { dispalyChanges } from "./search.js";
import { dashbordStatistic } from "./dashbored.js";

const DEFAULT_IMG = "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"

export function createPlant(plants) {
    if (!valideForm()) return false;

    const name = document.getElementById("name").value.trim()
    const scientificName = document.getElementById("scientificName").value.trim()
    const category = document.getElementById("category").value.trim()
    const exposition = document.getElementById("exposition").value.trim()
    const price = Number(document.getElementById("prix").value.trim())
    const quantity = Number(document.getElementById("quantity").value.trim())
    const image = document.getElementById("image").value.trim()

    const newPlant = {
        id: `plt-${Date.now()}`,
        name,
        scientificName,
        category,
        exposition,
        price,
        quantity,
        image: image || DEFAULT_IMG
    };

    plants.unshift(newPlant);
    saveStorage(plants);
    rendrePlant(plants);
    dispalyChanges(plants)
    dashbordStatistic(plants)

    return true;
}

export function editPlant(plants, plantId) {

    if (!valideForm()) return;

    const choosedPlant = plants.find(plant => plant.id === plantId);
    if (!choosedPlant) return;

    const name = document.getElementById('name')
    const scientificName = document.getElementById('scientificName')
    const category = document.getElementById('category')
    const exposition = document.getElementById('exposition')
    const prix = document.getElementById('prix')
    const quantity = document.getElementById('quantity')
    const image = document.getElementById('image')

    const updatedPlant = {
        name: name.value,
        scientificName: scientificName.value,
        category: category.value,
        exposition: exposition.value,
        price: Number(prix.value),
        quantity: Number(quantity.value),
        image: image.value || DEFAULT_IMG
    }

    choosedPlant.name = updatedPlant.name
    choosedPlant.scientificName = updatedPlant.scientificName
    choosedPlant.category = updatedPlant.category
    choosedPlant.exposition = updatedPlant.exposition
    choosedPlant.price = updatedPlant.price
    choosedPlant.quantity = updatedPlant.quantity
    choosedPlant.image = updatedPlant.image

    saveStorage(plants);
    rendrePlant(plants);
    dispalyChanges(plants);
    dashbordStatistic(plants)

    return true;
}

export function deletePlant(plants, id) {
    const plantIndex = plants.findIndex((plant) => plant.id === id)

    if (plantIndex !== -1) {
        plants.splice(plantIndex, 1)
        saveStorage(plants);
        rendrePlant(plants);
        dispalyChanges(plants);
        dashbordStatistic(plants)

    }
}