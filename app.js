// Примерни продукти
const products = [
  {name:"Кухня Модерна", image:"images/kitchen1.svg", price:"1200 лв"},
  {name:"Спалня Комфорт", image:"images/bedroom1.svg", price:"900 лв"},
  {name:"Гардероб Елегант", image:"images/wardrobe1.svg", price:"700 лв"}
];

const grid = document.getElementById("productsGrid");
if(grid){
  products.forEach(p=>{
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `<img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3><p>${p.price}</p>`;
    grid.appendChild(div);
  });
}