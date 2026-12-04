export function valideForm() {
    const regexName = /^[A-Za-zÀ-ÿ0-9\s-]{4,30}$/;
    const regexScientific = /^[A-Za-zÀ-ÿ0-9\s-]{4,50}$/;
    const regexCategory = /^[A-Za-zÀ-ÿ\s-]{4,40}$/;
    const regexExposition = /^[A-Za-zÀ-ÿ\s-]{4,40}$/;
    const regexQuantity = /^\d+$/;
    const regexPrice = /^\d+(?:[.]\d{1,2})?$/;
    const regexUrl = /^(https?:\/\/(?:[A-Za-z0-9-.]+\.)+[A-Za-z]{2,}(?::\d{1,5})?(?:[\/?#]\S*)?)?$/;

    const name = document.getElementById('name')
    const scientificName = document.getElementById('scientificName')
    const category = document.getElementById('category')
    const exposition = document.getElementById('exposition')
    const prix = document.getElementById('prix')
    const quantity = document.getElementById('quantity')
    const image = document.getElementById('image')

    const errorNom = document.getElementById('errorNom')
    const errorScientific = document.getElementById('errorScientific')
    const errorCategory = document.getElementById('errorCategory')
    const errorExposition = document.getElementById('errorExposition')
    const errorPrix = document.getElementById('errorPrix')
    const errorQuantity = document.getElementById('errorQuantity')
    const errorImage = document.getElementById('errorImage')

    let valide = true

    if (regexName.test(name.value.trim())) {
        errorNom.textContent = ""
    } else {
        errorNom.textContent = "Entrer un nom valid";
        valide = false;
    }

    if (regexScientific.test(scientificName.value.trim())) {
        errorScientific.textContent = ""
    } else {
        errorScientific.textContent = "Entrer un nom scientifique valid";
        valide = false;;
    }

    if (regexCategory.test(category.value.trim())) {
        errorCategory.textContent = ""
    } else {
        errorCategory.textContent = "Entrer un nom valid";
        valide = false;
    }

    if (regexExposition.test(exposition.value.trim())) {
        errorExposition.textContent = ""
    } else {
        errorExposition.textContent = "Entrer un nom valid";
        valide = false;
    }

    if (regexPrice.test(prix.value.trim())) {
        errorPrix.textContent = ""
    } else {
        errorPrix.textContent = "Entrer un prix valid et utiliser une point (.)";
        valide = false;
    }

    if (regexQuantity.test(quantity.value.trim())) {
        errorQuantity.textContent = ""
    } else {
        errorQuantity.textContent = "Entrer un nom valid";
        valide = false;
    }
    
    if (regexUrl.test(image.value.trim())) {
        errorImage.textContent = ""
    } else {
        errorImage.textContent = "Entrer une URL valid";
        valide = false;
    }

    return valide;
}