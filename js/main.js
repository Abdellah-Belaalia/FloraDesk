import { getData } from "./api.js"
import { dashbordStatistic } from "./dashbored.js"
import { filterCategory, filterByName, sort } from "./search.js"
import { rendrePlant, popupAjouter, setupCard, rendreCategories } from "./ui.js"


const plants = await getData()
rendrePlant(plants)
dashbordStatistic(plants)
rendreCategories(plants)
popupAjouter(plants)
setupCard(plants)
filterCategory(plants);
filterByName(plants)
sort(plants)