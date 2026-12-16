// main.js

// pages
const pages = ["home", "closet", "today", "result"];
const navLinks = document.querySelectorAll("nav a");

// every piece of clothing and what it works for
// temps are in °F, formal goes from 1 (casual) to 3 (formal)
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

// the buttons on the closet page
const types = [
  { id: "top", label: "Tops" },
  { id: "bottom", label: "Bottoms" },
  { id: "layer", label: "Layers" },
  { id: "shoes", label: "Shoes" }
];

// what the sample closet button adds
const sampleItems = [
  "White tee", "Striped tee", "Oxford shirt", "Sweater", "Jeans", "Black pants", "Chinos",
  "Denim jacket", "Cardigan", "Trench coat", "Rain jacket", "Sneakers", "Boots", "Loafers"
];

// choices on the today page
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

// colors for the outfit picture
const outfitColors = ["#5C6B4F", "#3B2F26", "#8A9A7B", "#A89F8D", "#1A1A18"];

// things the site remembers (they reset when the page reloads)
let myCloset = [];
let currentType = "top";

const choices = {
  temp: 64,
  unit: "F",
  weather: "clear",
  occasion: "class",
  vibe: "comfy"
};

let currentOutfit = null;
let shufflesUsed = 0;
const maxShuffles = 3;
let outfitLogged = false;
const wearCounts = {};


// closet page

// check if the item is in my closet
function isInCloset(name) {
  for (let i = 0; i < myCloset.length; i++) {
    if (myCloset[i] === name) {
      return true;
    }
  }
  return false;
}

// take an item out of my closet
function removeFromCloset(name) {
  const newList = [];
  for (let i = 0; i < myCloset.length; i++) {
    if (myCloset[i] !== name) {
      newList.push(myCloset[i]);
    }
  }
  myCloset = newList;
}

// check if the item is already in the clothes list
function itemExists(name) {
  for (let i = 0; i < clothes.length; i++) {
    if (clothes[i].name.toLowerCase() === name.toLowerCase()) {
      return true;
    }
  }
  return false;
}

// make a button for tops, bottoms, layers or shoes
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

// make a tile for one piece of clothing
function makeTile(item) {
  const tile = document.createElement("button");
  tile.className = "tile";
  tile.textContent = item.name;

  // fake price, only shows in store mode
  const price = document.createElement("span");
  price.className = "fake-price";
  price.innerHTML = "<b>50% OFF</b> <s>$70.00</s> $35.00 · ONLY 2 LEFT!";
  tile.appendChild(price);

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

// show the closet page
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

// add a piece I typed in
function addItem() {
  const input = document.querySelector("#new-piece");
  const name = input.value.trim();

  if (name === "") {
    return;
  }

  // new pieces work in any weather and occasion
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

// fill the closet with the sample pieces
function addSampleCloset() {
  for (let i = 0; i < sampleItems.length; i++) {
    if (!isInCloset(sampleItems[i])) {
      myCloset.push(sampleItems[i]);
    }
  }
  showCloset();
}


// today page

// show the temperature in °F or °C
function showTemp() {
  const text = document.querySelector("#temp-text");
  if (choices.unit === "F") {
    text.textContent = choices.temp + "°F";
  } else {
    text.textContent = Math.round((choices.temp - 32) * 5 / 9) + "°C";
  }
}

// make one choice button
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

// show a row of choice buttons
function showChoiceButtons(boxId, options, choiceName) {
  const box = document.querySelector("#" + boxId);
  box.innerHTML = "";

  for (let i = 0; i < options.length; i++) {
    box.appendChild(makeChoiceButton(boxId, options, choiceName, options[i]));
  }
}

// get the label for an id, like "class" gives "Class or work"
function getLabel(options, id) {
  for (let i = 0; i < options.length; i++) {
    if (options[i].id === id) {
      return options[i].label;
    }
  }
  return "";
}

// slider moved
function sliderMoved(event) {
  choices.temp = Number(event.target.value);
  showTemp();
}

// °F / °C button clicked
function unitClicked(event) {
  if (choices.unit === "F") {
    choices.unit = "C";
  } else {
    choices.unit = "F";
  }
  event.target.textContent = "°" + choices.unit;
  showTemp();
}


// outfit rules

// how formal the occasion is (1 to 3)
function getFormality() {
  for (let i = 0; i < occasionOptions.length; i++) {
    if (occasionOptions[i].id === choices.occasion) {
      return occasionOptions[i].formality;
    }
  }
  return 2;
}

// rule 1: does it fit the weather and the occasion?
// relax 0 checks both, 1 ignores the occasion, 2 ignores the temperature too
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

// list the pieces I own of one type that fit
function getCandidates(type, relax) {
  const list = [];

  for (let i = 0; i < clothes.length; i++) {
    const item = clothes[i];
    if (item.type === type && isInCloset(item.name) && itemFits(item, relax)) {
      list.push(item);
    }
  }

  // rule 2: when it rains, use waterproof layers and shoes if I have them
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

// how many times I wore this piece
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

// rule 3: least worn first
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

// rule 4: the vibe picks from what is left
function chooseFrom(list) {
  list = keepLeastWorn(list);
  let best = [];

  if (choices.vibe === "comfy") {
    // most casual pieces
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
    // most formal pieces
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
    // bold, any piece
    best = list;
  }

  const number = Math.floor(Math.random() * best.length);
  return best[number];
}

// pick one piece of a type, loosen the rules if nothing fits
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

// rule 5: put the outfit together
function buildOutfit() {
  const outfit = { top: null, bottom: null, layer: null, shoes: null, notes: [] };

  outfit.top = pickForType("top", outfit, "tops");

  // a dress doesn't need bottoms
  if (outfit.top === null || outfit.top.name !== "Dress") {
    outfit.bottom = pickForType("bottom", outfit, "bottoms");
  }

  // add a layer when it's cool or rainy
  if (choices.temp < 68 || choices.weather === "rainy") {
    outfit.layer = pickForType("layer", outfit, "layers");
  }

  outfit.shoes = pickForType("shoes", outfit, "shoes");

  return outfit;
}

// name of an item, or nothing if there isn't one
function nameOf(item) {
  if (item === null) {
    return "";
  }
  return item.name;
}

// check if two outfits are the same
function sameOutfit(a, b) {
  return nameOf(a.top) === nameOf(b.top) &&
    nameOf(a.bottom) === nameOf(b.bottom) &&
    nameOf(a.layer) === nameOf(b.layer) &&
    nameOf(a.shoes) === nameOf(b.shoes);
}

// make an outfit, try not to repeat the last one when shuffling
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


// result page

// pick a color for a piece
function colorFor(item) {
  if (item === null) {
    return "#CFC8B8";
  }
  const number = item.name.length % outfitColors.length;
  return outfitColors[number];
}

// color the boxes in the picture
function drawOutfit() {
  const top = document.querySelector("#figure-top");
  const bottom = document.querySelector("#figure-bottom");
  const shoes = document.querySelector("#figure-shoes");

  // top, with the layer as the thick border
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

// the why this outfit list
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

// update the shuffle button, wear button and message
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


// button actions

// find my outfit clicked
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

// shuffle clicked
function shuffleClicked() {
  if (shufflesUsed >= maxShuffles) {
    return;
  }
  shufflesUsed++;
  makeOutfit(true);
}

// i'll wear this clicked, add 1 to each piece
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


// before you buy anything

// look for pieces I own that are like what I want to buy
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

        // "jackets" becomes "jacket"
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


// store mode
let storeTimer = null;
const originalIntro = document.querySelector(".intro").textContent;

// turn the site into a shopping site
function startStoreMode() {
  const banner = document.querySelector("#sale-banner");
  const button = document.querySelector("#banner-button");
  const stripTime = document.querySelector("#strip-time");
  let secondsLeft = 9;

  document.body.classList.add("store-mode");
  document.querySelector(".intro").textContent = "UP TO 80% OFF SITEWIDE. SHOP NOW!";
  banner.classList.remove("calm");
  banner.textContent = "";
  button.disabled = true;
  stripTime.textContent = "00:09";

  // repeat every half second
  storeTimer = setInterval(function () {
    secondsLeft--;

    // the sale never ends, so it restarts
    if (secondsLeft < 0) {
      secondsLeft = 9;
    }

    stripTime.textContent = "00:0" + secondsLeft;
  }, 500);
}

// go back to the calm site
function stopStoreMode() {
  const banner = document.querySelector("#sale-banner");
  const button = document.querySelector("#banner-button");

  clearInterval(storeTimer);
  document.body.classList.remove("store-mode");
  document.querySelector(".intro").textContent = originalIntro;
  banner.textContent = "You have enough. (Sale banners are built to rush you.)";
  banner.classList.add("calm");
  button.disabled = false;
}


// switching pages
function showPage() {
  let name = location.hash.slice(1);

  // unknown address goes home
  let found = false;
  for (let i = 0; i < pages.length; i++) {
    if (pages[i] === name) {
      found = true;
    }
  }
  if (!found) {
    name = "home";
  }

  // no outfit yet, so go to today
  if (name === "result" && currentOutfit === null) {
    name = "today";
  }

  // show this page, hide the others
  for (let i = 0; i < pages.length; i++) {
    const page = document.querySelector("#v-" + pages[i]);
    if (pages[i] === name) {
      page.classList.add("on");
    } else {
      page.classList.remove("on");
    }
  }

  // highlight the link in the nav bar
  for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === "#" + name) {
      navLinks[i].classList.add("active");
    } else {
      navLinks[i].classList.remove("active");
    }
  }

  // draw the closet when we get to that page
  if (name === "closet") {
    showCloset();
  }
}


// start

// connect the buttons
document.querySelector("#add-button").addEventListener("click", addItem);
document.querySelector("#sample-button").addEventListener("click", addSampleCloset);
document.querySelector("#buy-button").addEventListener("click", checkBeforeBuying);
document.querySelector("#temp-slider").addEventListener("input", sliderMoved);
document.querySelector("#unit-button").addEventListener("click", unitClicked);
document.querySelector("#find-button").addEventListener("click", findClicked);
document.querySelector("#shuffle-button").addEventListener("click", shuffleClicked);
document.querySelector("#wear-button").addEventListener("click", wearClicked);
document.querySelector("#banner-button").addEventListener("click", startStoreMode);
document.querySelector("#signup-no").addEventListener("click", stopStoreMode);
window.addEventListener("hashchange", showPage);

// draw the today page and show the right page
showTemp();
showChoiceButtons("weather-buttons", weatherOptions, "weather");
showChoiceButtons("occasion-buttons", occasionOptions, "occasion");
showChoiceButtons("vibe-buttons", vibeOptions, "vibe");
showPage();