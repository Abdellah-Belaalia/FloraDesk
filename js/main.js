import { getData } from "./api.js"
import { rendrePlant, popupAjouter, setupCard, rendreCategories } from "./ui.js"


const plants = await getData()
rendrePlant(plants)
rendreCategories(plants)
popupAjouter(plants)
setupCard(plants)