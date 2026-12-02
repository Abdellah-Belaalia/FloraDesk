import { getData } from "./api.js"
import { rendrePlant, popupAjouter, setupCard } from "./ui.js"


const plants = await getData()
rendrePlant(plants)
popupAjouter(plants)
setupCard(plants)