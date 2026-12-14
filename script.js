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

// the outfit being shown on the result page
let currentOutfit = null;

// how many times I've shuffled, the limit, whether I've logged this outfit,
// and how many times I've worn each piece (it resets when the page reloads)
let shufflesUsed = 0;
const maxShuffles = 3;
let outfitLogged = false;
const wearCounts = {};

/* ---------- Outfit rules ---------- */

// how formal the chosen occasion is (1 to 3)
function getFormality() {
  for (let i = 0; i < occasionOptions.length; i++) {
    if (occasionOptions[i].id === choices.occasion) {
      return occasionOptions[i].formality;
    }
  }
  return 2;
}

// Rule 1: does this item suit the weather and the occasion?
// relax 0 = check both, 1 = ignore the occasion, 2 = ignore the temperature too
function itemFits(item, relax) {
  const formality = getFormality();

  if (relax < 2) {
    if (choices.temp < item.minTemp || choices.temp > item.maxTemp) {
      return false;
    }
  }

  if (relax < 1) {
    if (item.minFormal > formality || item.maxFormal < formality) {
      return false;
    }
  }

  return true;
}

// make a list of items I own, of one type, that fit
function getCandidates(type, relax) {
  const list = [];

  for (let i = 0; i < clothes.length; i++) {
    const item = clothes[i];
    if (item.type === type && isInCloset(item.name) && itemFits(item, relax)) {
      list.push(item);
    }
  }

  // Rule 2: when it rains, use waterproof layers and shoes available
  if (choices.weather === "rainy" && (type === "layer" || type === "shoes")) {
    const waterproofItems = [];
    for (let i = 0; i < list.length; i++) {
      if (list[i].waterproof) {
        waterproofItems.push(list[i]);
      }
    }
    if (waterproofItems.length > 0) {
      return waterproofItems;
    }
  }

  return list;
}

// how many times have I worn this piece?
function getWearCount(name) {
  if (wearCounts[name] === undefined) {
    return 0;
  }
  return wearCounts[name];
}

// words for the result page, like "worn 2 times"
function describeWear(name) {
  const count = getWearCount(name);
  if (count === 0) {
    return "not worn yet";
  }
  if (count === 1) {
    return "worn 1 time";
  }
  return "worn " + count + " times";
}

// Rule: least worn first. Keep only the items worn the fewest times.
function keepLeastWorn(list) {
  let lowest = getWearCount(list[0].name);
  for (let i = 0; i < list.length; i++) {
    if (getWearCount(list[i].name) < lowest) {
      lowest = getWearCount(list[i].name);
    }
  }

  const result = [];
  for (let i = 0; i < list.length; i++) {
    if (getWearCount(list[i].name) === lowest) {
      result.push(list[i]);
    }
  }
  return result;
}

// Rule 3: the vibe decides which item gets picked
function chooseFrom(list) {
  list = keepLeastWorn(list);
  let best = [];

  if (choices.vibe === "comfy") {
    let lowest = 3;
    for (let i = 0; i < list.length; i++) {
      if (list[i].minFormal < lowest) {
        lowest = list[i].minFormal;
      }
    }
    for (let i = 0; i < list.length; i++) {
      if (list[i].minFormal === lowest) {
        best.push(list[i]);
      }
    }
  } else if (choices.vibe === "polished") {
    let highest = 1;
    for (let i = 0; i < list.length; i++) {
      if (list[i].maxFormal > highest) {
        highest = list[i].maxFormal;
      }
    }
    for (let i = 0; i < list.length; i++) {
      if (list[i].maxFormal === highest) {
        best.push(list[i]);
      }
    }
  } else {
    best = list;
  }

  const number = Math.floor(Math.random() * best.length);
  return best[number];
}

// pick one item of a type. If nothing fits, loosen the rules a little.
function pickForType(type, outfit, label) {
  for (let relax = 0; relax < 3; relax++) {
    const list = getCandidates(type, relax);

    if (list.length > 0) {
      if (relax === 1) {
        outfit.notes.push("Nothing in your " + label + " matched the occasion exactly, so I ignored that rule.");
      }
      if (relax === 2) {
        outfit.notes.push("Nothing in your " + label + " was made for this weather, so dress in layers.");
      }
      return chooseFrom(list);
    }
  }

  outfit.notes.push("You haven't added any " + label + " yet.");
  return null;
}

// put the whole outfit together
function buildOutfit() {
  const outfit = { top: null, bottom: null, layer: null, shoes: null, notes: [] };

  outfit.top = pickForType("top", outfit, "tops");

  // a dress doesn't need bottoms
  if (outfit.top === null || outfit.top.name !== "Dress") {
    outfit.bottom = pickForType("bottom", outfit, "bottoms");
  }

  // Rule 4: add a layer when it's cool or rainy
  if (choices.temp < 68 || choices.weather === "rainy") {
    outfit.layer = pickForType("layer", outfit, "layers");
  }

  outfit.shoes = pickForType("shoes", outfit, "shoes");

  return outfit;
}

// get the name of an item, or "" if there isn't one
function nameOf(item) {
  if (item === null) {
    return "";
  }
  return item.name;
}

// are two outfits exactly the same?
function sameOutfit(a, b) {
  return nameOf(a.top) === nameOf(b.top) &&
    nameOf(a.bottom) === nameOf(b.bottom) &&
    nameOf(a.layer) === nameOf(b.layer) &&
    nameOf(a.shoes) === nameOf(b.shoes);
}

// make an outfit. If wantDifferent is true, try not to repeat the last one.
function makeOutfit(wantDifferent) {
  let outfit = buildOutfit();

  if (wantDifferent && currentOutfit !== null) {
    let tries = 0;
    while (sameOutfit(outfit, currentOutfit) && tries < 10) {
      outfit = buildOutfit();
      tries++;
    }
  }
  
  currentOutfit = outfit;
  outfitLogged = false;
  showResult();
}

// colors for the picture, taken from the site's palette
const outfitColors = ["#5C6B4F", "#3B2F26", "#8A9A7B", "#A89F8D", "#1A1A18"];

// pick a color for a piece of clothing from the list above
function colorFor(item) {
  if (item === null) {
    return "#CFC8B8";
  }
  const number = item.name.length % outfitColors.length;
  return outfitColors[number];
}

// color the boxes to match the outfit
function drawOutfit() {
  const top = document.querySelector("#figure-top");
  const bottom = document.querySelector("#figure-bottom");
  const shoes = document.querySelector("#figure-shoes");

  // the top, with the layer shown as a thicker colored border
  top.style.backgroundColor = colorFor(currentOutfit.top);
  if (currentOutfit.layer !== null) {
    top.style.borderColor = colorFor(currentOutfit.layer);
  } else {
    top.style.borderColor = colorFor(currentOutfit.top);
  }

  // a dress 
  if (currentOutfit.top !== null && currentOutfit.top.name === "Dress") {
    top.style.height = "190px";
    bottom.style.display = "none";
  } else {
    top.style.height = "90px";

    if (currentOutfit.bottom === null) {
      bottom.style.display = "none";
    } else {
      bottom.style.display = "block";
      bottom.style.backgroundColor = colorFor(currentOutfit.bottom);

      if (currentOutfit.bottom.name === "Shorts") {
        bottom.style.height = "50px";
      } else if (currentOutfit.bottom.name === "Skirt") {
        bottom.style.height = "70px";
      } else {
        bottom.style.height = "110px";
      }
    }
  }

  shoes.style.backgroundColor = colorFor(currentOutfit.shoes);
}

// show the outfit on the result page
function showResult() {
  const list = document.querySelector("#result-list");
  const notes = document.querySelector("#result-notes");
  list.innerHTML = "";

  const parts = [
    { label: "Top", item: currentOutfit.top },
    { label: "Bottom", item: currentOutfit.bottom },
    { label: "Layer", item: currentOutfit.layer },
    { label: "Shoes", item: currentOutfit.shoes }
  ];

  for (let i = 0; i < parts.length; i++) {
    if (parts[i].item !== null) {
      const row = document.createElement("li");

      const label = document.createElement("span");
      label.className = "piece-type";
      label.textContent = parts[i].label;
      row.appendChild(label);

      row.appendChild(document.createTextNode(parts[i].item.name));

      const worn = document.createElement("span");
      worn.className = "worn-count";
      worn.textContent = describeWear(parts[i].item.name);
      row.appendChild(worn);

      list.appendChild(row);
    }
  }

  let text = "";
  for (let i = 0; i < currentOutfit.notes.length; i++) {
    text = text + currentOutfit.notes[i] + " ";
  }
  notes.textContent = text;
  drawOutfit();
  showWhy();
  updateButtons();
}


// the "Why this outfit?" list explains every rule in plain words
function showWhy() {
  const list = document.querySelector("#why-list");
  list.innerHTML = "";

  let weatherText = "Weather: at " + document.querySelector("#temp-text").textContent;
  if (choices.weather === "rainy") {
    weatherText = weatherText + " with rain";
  }
  weatherText = weatherText + ", I only used pieces made for that.";

  const reasons = [
    weatherText,
    "Occasion: " + getLabel(occasionOptions, choices.occasion) + " limits the choices to pieces that suit it.",
    "Least worn first: I picked the pieces you have worn the fewest times.",
    "Only your closet: nothing here is for sale, and nothing links to a store."
  ];

  for (let i = 0; i < reasons.length; i++) {
    const item = document.createElement("li");
    item.textContent = reasons[i];
    list.appendChild(item);
  }
}

// update the shuffle button, the wear button and the message
function updateButtons() {
  const shuffleButton = document.querySelector("#shuffle-button");
  const wearButton = document.querySelector("#wear-button");
  const message = document.querySelector("#wear-message");
  const shufflesLeft = maxShuffles - shufflesUsed;

  if (shufflesLeft > 0) {
    shuffleButton.textContent = "Shuffle (" + shufflesLeft + " left)";
    shuffleButton.disabled = false;
  } else {
    shuffleButton.textContent = "Shuffle";
    shuffleButton.disabled = true;
  }

  wearButton.disabled = outfitLogged;

  if (outfitLogged) {
    message.textContent = "Logged. These pieces go to the back of the line next time.";
  } else if (shufflesLeft <= 0) {
    message.textContent = "You've seen enough. Wear one.";
  } else {
    message.textContent = "";
  }
}

// when "Find my outfit" is clicked
function findClicked() {
  const message = document.querySelector("#choice-message");

  if (myCloset.length === 0) {
    message.textContent = "Add a few pieces to your closet first. You can try the sample closet.";
    return;
  }

  message.textContent = "";
  shufflesUsed = 0;
  makeOutfit(false);
  location.hash = "result";
}

// when "Shuffle" is clicked
function shuffleClicked() {
  if (shufflesUsed >= maxShuffles) {
    return;
  }
  shufflesUsed++;
  makeOutfit(true);
}

// when "I'll wear this" is clicked, add 1 to each piece's count
function wearClicked() {
  const pieces = [currentOutfit.top, currentOutfit.bottom, currentOutfit.layer, currentOutfit.shoes];

  for (let i = 0; i < pieces.length; i++) {
    if (pieces[i] !== null) {
      wearCounts[pieces[i].name] = getWearCount(pieces[i].name) + 1;
    }
  }

  outfitLogged = true;
  showResult();
}

document.querySelector("#shuffle-button").addEventListener("click", shuffleClicked);

document.querySelector("#temp-slider").addEventListener("input", sliderMoved);
document.querySelector("#unit-button").addEventListener("click", unitClicked);
document.querySelector("#find-button").addEventListener("click", findClicked);

showTemp();
showChoiceButtons("weather-buttons", weatherOptions, "weather");
showChoiceButtons("occasion-buttons", occasionOptions, "occasion");
showChoiceButtons("vibe-buttons", vibeOptions, "vibe");

function showPage() {
  let name = location.hash.slice(1);

  // if the address doesn't match a page, go home
  let found = false;
  for (let i = 0; i < pages.length; i++) {
    if (pages[i] === name) {
      found = true;
    }
  }
  if (!found) {
    name = "home";
  }

  // the result page needs an outfit, so go to Today if there isn't one yet
  if (name === "result" && currentOutfit === null) {
    name = "today";
  }

  // show the chosen page and hide the others
  for (let i = 0; i < pages.length; i++) {
    const page = document.querySelector("#v-" + pages[i]);
    if (pages[i] === name) {
      page.classList.add("on");
    } else {
      page.classList.remove("on");
    }
  }

  // highlight the matching link in the nav bar
  for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === "#" + name) {
      navLinks[i].classList.add("active");
    } else {
      navLinks[i].classList.remove("active");
    }
  }

  // draw the closet whenever we land on that page
  if (name === "closet") {
    showCloset();
  }
}

/* ---------- Before you buy anything ---------- */
function checkBeforeBuying() {
  const input = document.querySelector("#buy-input");
  const result = document.querySelector("#buy-result");
  const words = input.value.toLowerCase().split(" ");
  const matches = [];

  for (let i = 0; i < clothes.length; i++) {
    if (isInCloset(clothes[i].name)) {
      let found = false;

      for (let j = 0; j < words.length; j++) {
        let word = words[j];

        // turn "jackets" into "jacket"
        if (word.length > 3 && word.endsWith("s")) {
          word = word.slice(0, word.length - 1);
        }

        if (word.length > 2 && clothes[i].name.toLowerCase().indexOf(word) !== -1) {
          found = true;
        }
      }

      if (found) {
        matches.push(clothes[i].name);
      }
    }
  }

  if (matches.length === 0) {
    result.textContent = "Nothing like it in your closet yet. If you still want it tomorrow, you will know it is not just the rush.";
    return;
  }

  let names = "";
  for (let i = 0; i < matches.length; i++) {
    names = names + matches[i];
    if (i < matches.length - 1) {
      names = names + ", ";
    }
  }
  result.textContent = "You already own " + matches.length + " like this: " + names + ".";
}

document.querySelector("#wear-button").addEventListener("click", wearClicked);
document.querySelector("#buy-button").addEventListener("click", checkBeforeBuying);

window.addEventListener("hashchange", showPage);
showPage();