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



// function parcategory(){
//   let categories = {}
//   plants.forEach((plant)=> {
//     if(!categories[plant.category]){
//       categories[plant.category] = 1 
//     } else {
//       categories[plant.category]++
//     }
//   })
//  return categories
// }
// console.log(parcategory())
// function long(){
//   let count = 0
//   let name = ""
//   let prix = 0
//   plants.forEach((plant)=>{
//     let test = plant.name.length
//     if( test > count){
//       count = test
//       name = plant.name
//       prix = plant.price
//     }
//   })
//   return {name, prix}
// }
// console.log(long());
// function sorty(){
//   return [...plants].sort((a, b)=> b.price - a.price).map((plant)=> plant.price)
// }
// console.log(sorty())
// function tatal(){
//   let p = 0
//   plants.forEach((plant)=>{
//     if(plant.category === "Succulente"){
//       p += plant.price
//     }
//   })
//   return p
// }
// console.log(tatal());
// function plantStock(){
//   let maxStock = 0
//   let name = ""
//   let quantity = 0
//   plants.forEach((plant)=>{
//     if(plant.quantity > maxStock){
//       maxStock = plant.quantity
//       name = plant.name
//       quantity = plant.quantity
//     }
//   })
//   return {name, quantity}
// }
// console.log(plantStock());
// const price = plants.map((plant)=>{
//   if(plant.category === "Aromatique")
// { return
// {
//     ...plant,
//     price : plant.price + 10
//   }
// }
//   return plant
// })
// console.log(price);
// function uniquecategory(){
//   const array = []
//   plants.forEach((plant)=> {
//     if(!array.includes(plant.category)){
//       array.push(plant.category)
//     }
//   })
//   return array
// }
// console.log(uniquecategory());
// function prixStock(price, stock){
//   return plants.filter((plant)=> plant.price === price && plant.quantity <= stock)
// }
// function recherch(lettre){
//   let name = []
//   plants.forEach(plant => {
//     if(plant.name.startsWith(lettre))
//       name.push(plant)
//   });
//   return name
// }
// const cPlant = plants.filter((plant) => {
//   return plant.name.startsWith("C")
// });
// console.log(cPlant.length)
// function calcule(quantity){
//   let count = 0
//   plants.forEach((plant) => {
//     if(plant.quantity == quantity)
//       count++
//   });
// return count
// }
// function expositinFilter(exposition){
//   return plants.filter((plant)=> plant.exposition === exposition)
// }
// function calcule(){
//   console.log((plants.filter((plant)=> plant.category === "Aromatique")).length)
// }
// calcule()
// const category = plants.filter((plant)=>{
  //   return plant.category === "Aromatique"
  // })