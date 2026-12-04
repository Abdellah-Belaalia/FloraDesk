import { getData } from "./api.js"
import { dashbordStatistic } from "./dashbored.js"
import { filterCategory, filterByName, sort } from "./search.js"
import { rendrePlant, popupAjouter, setupCard, rendreCategories, rendreWeather } from "./ui.js"


const plants = await getData()
rendrePlant(plants)
dashbordStatistic(plants)
rendreCategories(plants)
popupAjouter(plants)
setupCard(plants)
filterCategory(plants);
filterByName(plants)
sort(plants)

const searchBtn = document.querySelector('#meteo')
const searchBar = document.querySelector('#meteo-bar')







searchBtn.addEventListener('click', async () => {
  const ville = searchBar.value.toLowerCase().trim()
  if(!ville) return
  await rendreWeather(ville)
}
)

rendreWeather()
