import { getData } from "./api.js"
import { rendrePlant, popupAjouter } from "./ui.js"


const plants = await getData()
rendrePlant(plants)
popupAjouter(plants)
