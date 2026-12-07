import { rendrePlant } from "./ui.js";
import { dashbordStatistic } from "./dashbored.js"

let selectedCategory = ''
let searchValue = ''
let sortValue = ''

export function filterCategory(plants) {
    const category = document.getElementById('categories')
    if (!category) return;

    category.addEventListener('change', (e) => {
        selectedCategory = e.target.value;
        dispalyChanges(plants)
    })
}

export function filterByName(plants) {
    const seach = document.getElementById('search-bar')
    if (!seach) return;

    seach.addEventListener('input', (e) => {
        searchValue = e.target.value.toLowerCase().trim()
        dispalyChanges(plants)
    })
}

export function sort(plants) {
    const trier = document.getElementById('trier')
    if (!trier) return;

    trier.addEventListener('change', (e) => {
        sortValue = e.target.value
        dispalyChanges(plants)
    })
}

export function dispalyChanges(plants) {
    let filterPlants = [...plants]

    if (selectedCategory !== "") {
        filterPlants = filterPlants.filter((plant) =>
            plant.category === selectedCategory
        )
    }

    if (searchValue !== "") {
        filterPlants = filterPlants.filter((plant) =>
            plant.name.toLowerCase().startsWith(searchValue) ||
            plant.scientificName.toLowerCase().startsWith(searchValue)
        )
    }

    if (sortValue === "alph-croi") {
        filterPlants.sort((a, b) => a.name.localeCompare(b.name))
        //     const nom1 = a.name.toLowerCase()
        //     const nom2 = b.name.toLowerCase()
        //     if (nom1 > nom2) return 1
        //     if (nom1 < nom2) return -1
        //     return 0;
        // })
    }
    if (sortValue === "alpha-decroi") {
        filterPlants.sort((a, b) => b.name.localeCompare(a.name))
        //     const nom1 = a.name.toLowerCase()
        //     const nom2 = b.name.toLowerCase()
        //     if (nom1 < nom2) return 1
        //     if (nom1 > nom2) return -1
        //     return 0;
        // })
    }
    if (sortValue === "prix-crois") {
        filterPlants.sort((a, b) => a.price - b.price)
    }
    if (sortValue === "prix-decroi") {
        filterPlants.sort((a, b) => b.price - a.price)
    }
    if (sortValue === "stock-crois") {
        filterPlants.sort((a, b) => a.quantity - b.quantity)
    }
    if (sortValue === "stock-decroi") {
        filterPlants.sort((a, b) => b.quantity - a.quantity)
    }

    rendrePlant(filterPlants)
    dashbordStatistic(filterPlants)

}