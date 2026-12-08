const pages = ["home", "closet", "today", "result"];
const navLinks = document.querySelectorAll("nav a");

const clothes = [
  { name: "Tank top", type: "top", minTemp: 78, maxTemp: 120, minFormal: 1, maxFormal: 2, waterproof: false },
  { name: "White tee", type: "top", minTemp: 65, maxTemp: 120, minFormal: 1, maxFormal: 2, waterproof: false },
  { name: "Striped tee", type: "top", minTemp: 62, maxTemp: 120, minFormal: 1, maxFormal: 1, waterproof: false },
  { name: "Blouse", type: "top", minTemp: 55, maxTemp: 120, minFormal: 2, maxFormal: 3, waterproof: false },
  { name: "Oxford shirt", type: "top", minTemp: 50, maxTemp: 110, minFormal: 2, maxFormal: 3, waterproof: false },
  { name: "Dress", type: "top", minTemp: 62, maxTemp: 120, minFormal: 1, maxFormal: 3, waterproof: false },
  { name: "Sweater", type: "top", minTemp: 30, maxTemp: 66, minFormal: 1, maxFormal: 3, waterproof: false },
  { name: "Hoodie", type: "top", minTemp: 30, maxTemp: 62, minFormal: 1, maxFormal: 1, waterproof: false },

  { name: "Jeans", type: "bottom", minTemp: 30, maxTemp: 85, minFormal: 1, maxFormal: 2, waterproof: false },
  { name: "Black pants", type: "bottom", minTemp: 30, maxTemp: 110, minFormal: 2, maxFormal: 3, waterproof: false },
  { name: "Chinos", type: "bottom", minTemp: 45, maxTemp: 100, minFormal: 2, maxFormal: 3, waterproof: false },
  { name: "Shorts", type: "bottom", minTemp: 75, maxTemp: 120, minFormal: 1, maxFormal: 1, waterproof: false },
  { name: "Skirt", type: "bottom", minTemp: 55, maxTemp: 120, minFormal: 1, maxFormal: 3, waterproof: false },
  { name: "Joggers", type: "bottom", minTemp: 30, maxTemp: 75, minFormal: 1, maxFormal: 1, waterproof: false },

  { name: "Denim jacket", type: "layer", minTemp: 55, maxTemp: 75, minFormal: 1, maxFormal: 2, waterproof: false },
  { name: "Cardigan", type: "layer", minTemp: 45, maxTemp: 70, minFormal: 1, maxFormal: 3, waterproof: false },
  { name: "Blazer", type: "layer", minTemp: 50, maxTemp: 80, minFormal: 2, maxFormal: 3, waterproof: false },
  { name: "Trench coat", type: "layer", minTemp: 40, maxTemp: 65, minFormal: 2, maxFormal: 3, waterproof: true },
  { name: "Rain jacket", type: "layer", minTemp: 35, maxTemp: 75, minFormal: 1, maxFormal: 2, waterproof: true },
  { name: "Puffer coat", type: "layer", minTemp: -10, maxTemp: 42, minFormal: 1, maxFormal: 2, waterproof: true },
  { name: "Wool coat", type: "layer", minTemp: -10, maxTemp: 50, minFormal: 2, maxFormal: 3, waterproof: false },

  { name: "Sneakers", type: "shoes", minTemp: 40, maxTemp: 120, minFormal: 1, maxFormal: 2, waterproof: false },
  { name: "Boots", type: "shoes", minTemp: -10, maxTemp: 65, minFormal: 1, maxFormal: 3, waterproof: true },
  { name: "Loafers", type: "shoes", minTemp: 45, maxTemp: 100, minFormal: 2, maxFormal: 3, waterproof: false },
  { name: "Sandals", type: "shoes", minTemp: 75, maxTemp: 120, minFormal: 1, maxFormal: 2, waterproof: false },
  { name: "Flats", type: "shoes", minTemp: 55, maxTemp: 100, minFormal: 2, maxFormal: 3, waterproof: false }
];

const types = [
  { id: "top", label: "Tops" },
  { id: "bottom", label: "Bottoms" },
  { id: "layer", label: "Layers" },
  { id: "shoes", label: "Shoes" }
];

const sampleItems = [
  "White tee", "Striped tee", "Oxford shirt", "Sweater", "Jeans", "Black pants", "Chinos",
  "Denim jacket", "Cardigan", "Trench coat", "Rain jacket", "Sneakers", "Boots", "Loafers"
];

let myCloset = JSON.parse(localStorage.getItem("myCloset")) || [];
let addedItems = JSON.parse(localStorage.getItem("addedItems")) || [];
let currentType = "top";

function makeItem(name, type) {
  return {
    name: name,
    type: type,
    minTemp: -10,
    maxTemp: 120,
    minFormal: 1,
    maxFormal: 3,
    waterproof: false
  };
}

addedItems.forEach((item) => {
  clothes.push(makeItem(item.name, item.type));
});

function save() {
  localStorage.setItem("myCloset", JSON.stringify(myCloset));
  localStorage.setItem("addedItems", JSON.stringify(addedItems));
}

function showCloset() {
  const count = document.querySelector("#count");
  const typeButtons = document.querySelector("#categories");
  const tiles = document.querySelector("#tiles");

  if (myCloset.length === 1) {
    count.textContent = "1 piece added";
  } else {
    count.textContent = myCloset.length + " pieces added";
  }

  typeButtons.innerHTML = "";
  types.forEach((type) => {
    const button = document.createElement("button");
    button.className = "category-button";
    button.textContent = type.label;
    if (type.id === currentType) {
      button.classList.add("selected");
    }
    button.addEventListener("click", () => {
      currentType = type.id;
      showCloset();
    });
    typeButtons.appendChild(button);
  });

  tiles.innerHTML = "";
  clothes
    .filter((item) => item.type === currentType)
    .forEach((item) => {
      const tile = document.createElement("button");
      tile.className = "tile";
      tile.textContent = item.name;
      if (myCloset.includes(item.name)) {
        tile.classList.add("selected");
      }
      tile.addEventListener("click", () => {
        if (myCloset.includes(item.name)) {
          myCloset = myCloset.filter((name) => name !== item.name);
        } else {
          myCloset.push(item.name);
        }
        save();
        showCloset();
      });
      tiles.appendChild(tile);
    });
}

document.querySelector("#add-button").addEventListener("click", () => {
  const input = document.querySelector("#new-piece");
  const name = input.value.trim();
  if (name === "") {
    return;
  }

  const exists = clothes.some((item) => item.name.toLowerCase() === name.toLowerCase());
  if (!exists) {
    addedItems.push({ name: name, type: currentType });
    clothes.push(makeItem(name, currentType));
  }
  if (!myCloset.includes(name)) {
    myCloset.push(name);
  }

  input.value = "";
  save();
  showCloset();
});

document.querySelector("#sample-button").addEventListener("click", () => {
  sampleItems.forEach((name) => {
    if (!myCloset.includes(name)) {
      myCloset.push(name);
    }
  });
  save();
  showCloset();
});

function showPage() {
  let name = location.hash.slice(1);

  if (!pages.includes(name)) {
    name = "home";
  }

  pages.forEach((page) => {
    document.querySelector("#v-" + page).classList.toggle("on", page === name);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + name);
  });

  if (name === "closet") {
    showCloset();
  }
}

window.addEventListener("hashchange", showPage);
showPage();