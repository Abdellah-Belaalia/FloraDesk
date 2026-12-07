export function dashbordStatistic(plants){
    console.log(plants.length);
     plants.length
    let inStock = plants.filter((plant)=> plant.quantity > 0)
    let totalRefer = inStock.length
    document.getElementById('count-refer').textContent = totalRefer;

    let unitValue = plants.reduce((acc, plant)=> acc + Number(plant.quantity), 0)
    document.getElementById('count-unit').textContent = unitValue;

    // let unitValue = plants.filter((plant)=> Number(plant.quantity) <= 5).length
    // document.getElementById('count-unit').textContent = unitValue;

    let stockValue = plants.reduce((acc, plant)=> acc + Number(plant.price) * Number(plant.quantity), 0)
    document.getElementById('count-valeur').textContent = `${stockValue.toFixed(2)} DH`;

}