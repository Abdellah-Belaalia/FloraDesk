import { getData } from "./api.js"

getData()

const btn = document.getElementById('ajouter')

btn.addEventListener('click', function(){
  const btnAjout = btn.closest()
  console.log(btnAjout, "délégué masalhech")
})