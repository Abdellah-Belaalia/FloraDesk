import { rendreWeather } from "./ui.js"

const searchBtn = document.querySelector('#meteo')
const searchBar = document.querySelector('#meteo-bar')
const loader = document.querySelector('#meteo-loader')

export function showSpinner() {
    loader.classList.remove("hidden")
}
export function hideSpinner() {
    loader.classList.add("hidden")
}
export function getMeteo() {
    searchBtn.addEventListener('click', async () => {
        const ville = searchBar.value.toLowerCase().trim()
        if (!ville) return

        showSpinner()
        setTimeout(async()=>{
            rendreWeather(ville)
            hideSpinner()
        }, 1000)
        }
    )}