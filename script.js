const pages = ["home", "closet", "today", "result"];
const navLinks = document.querySelectorAll("nav a");

// list of every piece of clothing, with the weather and occasion it suits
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

let myCloset = [];

let currentType = "top";

// goes through my closet and checks if this item is in it
function isInCloset(name) {
  for (let i = 0; i < myCloset.length; i++) {
    if (myCloset[i] === name) {
      return true;
    }
  }
  return false;
}

function removeFromCloset(name) {
  const newList = [];
  for (let i = 0; i < myCloset.length; i++) {
    if (myCloset[i] !== name) {
      newList.push(myCloset[i]);
    }
  }
  myCloset = newList;
}

function itemExists(name) {
  for (let i = 0; i < clothes.length; i++) {
    if (clothes[i].name.toLowerCase() === name.toLowerCase()) {
      return true;
    }
  }
  return false;
}

function makeTypeButton(type) {
  const button = document.createElement("button");
  button.className = "category-button";
  button.textContent = type.label;

  if (type.id === currentType) {
    button.classList.add("selected");
  }

  button.addEventListener("click", function () {
    currentType = type.id;
    showCloset();
  });

  return button;
}

function makeTile(item) {
  const tile = document.createElement("button");
  tile.className = "tile";
  tile.textContent = item.name;

  if (isInCloset(item.name)) {
    tile.classList.add("selected");
  }

  tile.addEventListener("click", function () {
    if (isInCloset(item.name)) {
      removeFromCloset(item.name);
    } else {
      myCloset.push(item.name);
    }
    showCloset();
  });

  return tile;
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
  for (let i = 0; i < types.length; i++) {
    typeButtons.appendChild(makeTypeButton(types[i]));
  }

  tiles.innerHTML = "";
  for (let i = 0; i < clothes.length; i++) {
    if (clothes[i].type === currentType) {
      tiles.appendChild(makeTile(clothes[i]));
    }
  }
}

function addItem() {
  const input = document.querySelector("#new-piece");
  const name = input.value.trim();

  if (name === "") {
    return;
  }

  if (!itemExists(name)) {
    clothes.push({
      name: name,
      type: currentType,
      minTemp: -10,
      maxTemp: 120,
      minFormal: 1,
      maxFormal: 3,
      waterproof: false
    });
  }

  if (!isInCloset(name)) {
    myCloset.push(name);
  }

  input.value = "";
  showCloset();
}

function addSampleCloset() {
  for (let i = 0; i < sampleItems.length; i++) {
    if (!isInCloset(sampleItems[i])) {
      myCloset.push(sampleItems[i]);
    }
  }
  showCloset();
}

document.querySelector("#add-button").addEventListener("click", addItem);
document.querySelector("#sample-button").addEventListener("click", addSampleCloset);

const weatherOptions = [
  { id: "clear", label: "Clear" },
  { id: "cloudy", label: "Cloudy" },
  { id: "rainy", label: "Rainy" }
];

const occasionOptions = [
  { id: "hangout", label: "Hanging out", formality: 1 },
  { id: "class", label: "Class or work", formality: 2 },
  { id: "date", label: "Date", formality: 2 },
  { id: "formal", label: "Formal", formality: 3 }
];

const vibeOptions = [
  { id: "comfy", label: "Comfy" },
  { id: "polished", label: "Polished" },
  { id: "bold", label: "Bold" }
];

const choices = {
  temp: 64,
  unit: "F",
  weather: "clear",
  occasion: "class",
  vibe: "comfy"
};

function showTemp() {
  const text = document.querySelector("#temp-text");
  if (choices.unit === "F") {
    text.textContent = choices.temp + "°F";
  } else {
    text.textContent = Math.round((choices.temp - 32) * 5 / 9) + "°C";
  }
}

function makeChoiceButton(boxId, options, choiceName, option) {
  const button = document.createElement("button");
  button.className = "choice-button";
  button.textContent = option.label;

  if (choices[choiceName] === option.id) {
    button.classList.add("selected");
  }

  button.addEventListener("click", function () {
    choices[choiceName] = option.id;
    showChoiceButtons(boxId, options, choiceName);
  });

  return button;
}

function showChoiceButtons(boxId, options, choiceName) {
  const box = document.querySelector("#" + boxId);
  box.innerHTML = "";

  for (let i = 0; i < options.length; i++) {
    box.appendChild(makeChoiceButton(boxId, options, choiceName, options[i]));
  }
}

function getLabel(options, id) {
  for (let i = 0; i < options.length; i++) {
    if (options[i].id === id) {
      return options[i].label;
    }
  }
  return "";
}

function sliderMoved(event) {
  choices.temp = Number(event.target.value);
  showTemp();
}

function unitClicked(event) {
  if (choices.unit === "F") {
    choices.unit = "C";
  } else {
    choices.unit = "F";
  }
  event.target.textContent = "°" + choices.unit;
  showTemp();
}

function findClicked() {
  const message = document.querySelector("#choice-message");

  if (myCloset.length === 0) {
    message.textContent = "Add a few pieces to your closet first. You can try the sample closet.";
    return;
  }

  message.textContent =
    "Your choices: " + document.querySelector("#temp-text").textContent + ", " +
    getLabel(weatherOptions, choices.weather).toLowerCase() + ", " +
    getLabel(occasionOptions, choices.occasion).toLowerCase() + ", " +
    getLabel(vibeOptions, choices.vibe).toLowerCase() + ".";
}

document.querySelector("#temp-slider").addEventListener("input", sliderMoved);
document.querySelector("#unit-button").addEventListener("click", unitClicked);
document.querySelector("#find-button").addEventListener("click", findClicked);

showTemp();
showChoiceButtons("weather-buttons", weatherOptions, "weather");
showChoiceButtons("occasion-buttons", occasionOptions, "occasion");
showChoiceButtons("vibe-buttons", vibeOptions, "vibe");

function showPage() {
  let name = location.hash.slice(1);

  let found = false;
  for (let i = 0; i < pages.length; i++) {
    if (pages[i] === name) {
      found = true;
    }
  }
  if (!found) {
    name = "home";
  }

  for (let i = 0; i < pages.length; i++) {
    const page = document.querySelector("#v-" + pages[i]);
    if (pages[i] === name) {
      page.classList.add("on");
    } else {
      page.classList.remove("on");
    }
  }

  for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === "#" + name) {
      navLinks[i].classList.add("active");
    } else {
      navLinks[i].classList.remove("active");
    }
  }

  if (name === "closet") {
    showCloset();
  }
}

window.addEventListener("hashchange", showPage);
showPage();