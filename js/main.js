import { getData } from "./api.js"
import { rendrePlant } from "./ui.js"

const plants = await getData()
rendrePlant(plants)
