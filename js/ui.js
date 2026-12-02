import { valideForm } from "./validation.js"
import { createPlant, deletePlant } from "./data.js"

function cardHead(plant){
    const head = document.createElement("div");
    head.className = "relative"

    const img = document.createElement("img")
    img.src = plant.image;
    img.alt = plant.image;
    img.className = "object-cover w-full h-32 rounded-2xl"

    head.appendChild(img)

    if(plant.quantity <= 5){
        const badge = document.createElement("span")
        badge.textContent = "Stock critique";
        badge.className = "absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-lg font-semibold"

        head.appendChild(badge)
    }

    return head;

}

function cardButtons(){
    const btnDiv = document.createElement("div");
    btnDiv.className = "flex flex-row gap-2"

    const editBtn = document.createElement("button")
    editBtn.className = "edit-btn bg-green-600 rounded-xl h-8 w-8"
    editBtn.dataset.action = "edit";
    const iconEdit = document.createElement("i")
    iconEdit.className = "far fa-edit text-white"
    editBtn.appendChild(iconEdit)

    const deleteBtn = document.createElement("button")
    deleteBtn.className = "delete-btn bg-red-600 rounded-xl h-8 w-8"
    deleteBtn.dataset.action = "delete";
    const icondelete = document.createElement("i")
    icondelete.className = "far fa-trash-alt text-white"
    deleteBtn.appendChild(icondelete)

    btnDiv.append(editBtn, deleteBtn);

    return btnDiv;
}

function plantInfo(plant){
    const divInfo = document.createElement("div");
    divInfo.className = "plant-info"

    const titre = document.createElement("h3")
    titre.className = "font-bold"
    titre.textContent = plant.name

    const snTitre = document.createElement("p")
    snTitre.className = "flex justify-between items-center"
    snTitre.textContent = `SN : ${plant.scientificName}`

    const categorie = document.createElement("span")
    categorie.className = "bg-[#8B5E3C] text-white text-xs rounded-xl w-fit px-1.5 py-1 font-bold";
    categorie.textContent = plant.category;
    snTitre.appendChild(categorie)

    const divChiffre = document.createElement("div")
    divChiffre.className = "chiffre flex justify-between mt-2"

    const prix = document.createElement("p")
    prix.className = "prix font-bold text-lg"
    prix.textContent = `${plant.price} DH`
    
    const stock = document.createElement("p")
    stock.className = "stock italic text-lg"
    stock.textContent = `${plant.quantity} en stock`

    const button = cardButtons()

    divChiffre.append(prix, stock, button)

    divInfo.append(titre, snTitre, divChiffre)

    return divInfo;
}

export function cardCreate(plant){
    const card = document.createElement("div")
    card.className = "card px-3 py-2 bg-white rounded-xl"
    card.dataset.id = plant.id

    card.append(cardHead(plant), plantInfo(plant))

    return card;
}

export function rendrePlant(plants){
    const cardSpace = document.querySelector(".card-space")
    const emptyZone = document.getElementById("zone-none")

    cardSpace.innerHTML = "";

    if(plants.length === 0){
        emptyZone.classList.remove("hidden")
        return;
    }
    emptyZone.classList.add("hidden")

    plants.forEach(plant => {
        const card = cardCreate(plant)
        cardSpace.appendChild(card)
    });
}

export function setupCard(plants){
    const cardSpace = document.querySelector(".card-space")
    if(!cardSpace) return;

    cardSpace.addEventListener("click", (e)=>{
        const btn = e.target.closest("[data-action]")
        if(!btn) return;

        const action = btn.dataset.action
        const card = btn.closest(".card")
        const plantId = card.dataset.id;

        if(action === "delete"){
            const confirm = window.confirm("Voulez-vous supprimer cette plant");
            if(confirm){
                deletePlant(plants, plantId)
            }
        } else if (action === "edit")
            console.log("Edit", plantId)
    })
}

export function creationPopup() {
    const popup = document.createElement('div')

    popup.classList.add(
        "popup-ajouter",
        "fixed",
        "inset-0",
        "bg-black",
        "flex",
        "items-center",
        "justify-center",
        "z-50"
    )

    popup.innerHTML = ` <form id="form-ajouter" class="flex flex-col w-1/2 maw-w-md gap-2 p-6 bg-white border border-[#D5E0D5] rounded-2xl max-h-[90vh] overflow-y-auto">
  <h2 class="text-xl font-bold text- mb-2 text-[#2F6B3F]">Ajouter une plante</h2>

  <input type="text" id="name" placeholder="Nom commun" class="p-2 rounded-lg border border-[#D5E0D5] outline-none">
  <p id="errorNom" class="text-red-500"></p>
  <input type="text" id="scientificName" placeholder="Nom scientifique" class="p-2 rounded-lg border border-[#D5E0D5] outline-none">
  <p id="errorScientific" class="text-red-500"></p>
  <input type="text" id="category" placeholder="Catégorie" class="p-2 rounded-lg border border-[#D5E0D5] outline-none">
  <p id="errorCategory" class="text-red-500"></p>
  <input type="text" id="exposition" placeholder="Exposition" class="p-2 rounded-lg border border-[#D5E0D5] outline-none">
  <p id="errorExposition" class="text-red-500"></p>
  <input type="text" id="prix" placeholder="Prix unitaire" class="p-2 rounded-lg border border-[#D5E0D5] outline-none">
  <p id="errorPrix" class="text-red-500"></p>
  <input type="text" id="quantity" placeholder="Quantité en stock" class="p-2 rounded-lg border border-[#D5E0D5] outline-none">
  <p id="errorQuantity" class="text-red-500"></p>
  <input type="text" id="image" placeholder="URL image (optionnelle)" class="p-2 rounded-lg border border-[#D5E0D5] outline-none">
  <p id="errorQuantity" class="text-red-500"></p>

  <div class="flex justify-end gap-2 mt-2">
    <button type="button" id="btn-annuler" class="px-4 py-2 rounded-lg bg-gray-200 font-semibold">Annuler</button>
    <button type="submit" class="px-4 py-2 rounded-lg bg-[#2F6B3F] font-semibold text-white">Ajouter</button>
  </div>

</form>
 `;

    document.body.appendChild(popup)

    return popup;

}

export function popupAjouter(plants) {
    const ajouterBtn = document.getElementById('ajouter')

    if (!ajouterBtn) return;

    ajouterBtn.addEventListener('click', () => {

        const popup = creationPopup();

        popup.querySelectorAll("input").forEach((i)=>{
            i.addEventListener("input", ()=> valideForm())
        })

        const btnAnnuler = document.getElementById('btn-annuler')

        btnAnnuler.addEventListener('click', () => {
            popup.remove()
        });

        const form = document.getElementById('form-ajouter')

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const isAdded =  createPlant(plants);

            if(isAdded){
                form.reset();
                popup.remove();
            }
        })
    });
}