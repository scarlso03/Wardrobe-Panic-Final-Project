/* =====================================================
   WARDROBE PANIC
   Sections:
   1. Pages
   2. Data (clothes and options)
   3. Things the site remembers
   4. Closet page
   5. Today page
   6. Outfit rules
   7. Result page
   8. Button actions
   9. Before you buy anything
   10. Store mode demo
   11. Switching pages
   12. Start
   ===================================================== */


/* ---------- 1. Pages ---------- */
const pages = ["home", "closet", "today", "result"];
const navLinks = document.querySelectorAll("nav a");


/* ---------- 2. Data ---------- */

// list of every piece of clothing, with the weather and occasion it suits
// minTemp / maxTemp: the temperatures it works for (°F)
// minFormal / maxFormal: 1 = casual, 3 = formal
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

// the four kinds of clothes, for the buttons on the closet page
const types = [
  { id: "top", label: "Tops" },
  { id: "bottom", label: "Bottoms" },
  { id: "layer", label: "Layers" },
  { id: "shoes", label: "Shoes" }
];

// what the "Try a sample closet" button adds
const sampleItems = [
  "White tee", "Striped tee", "Oxford shirt", "Sweater", "Jeans", "Black pants", "Chinos",
  "Denim jacket", "Cardigan", "Trench coat", "Rain jacket", "Sneakers", "Boots", "Loafers"
];

// the choices on the Today page
const weatherOptions = [
  { id: "clear", label: "Clear" },
  { id: "cloudy", label: "Cloudy" },
  { id: "rainy", label: "Rainy" }
];

// formality: 1 = casual, 2 = in between, 3 = formal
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

// colors for the picture, from the site's palette
const outfitColors = ["#5C6B4F", "#3B2F26", "#8A9A7B", "#A89F8D", "#1A1A18"];


/* ---------- 3. Things the site remembers ---------- */
// (they reset when the page reloads)

// the names of the clothes I own
let myCloset = [];

// which kind of clothes the closet page is showing
let currentType = "top";

// what the person picked on the Today page
const choices = {
  temp: 64,
  unit: "F",
  weather: "clear",
  occasion: "class",
  vibe: "comfy"
};

// the outfit being shown on the result page
let currentOutfit = null;

// how many times I've shuffled, the limit, and whether I've logged this outfit
let shufflesUsed = 0;
const maxShuffles = 3;
let outfitLogged = false;

// how many times I've worn each piece
const wearCounts = {};


/* ---------- 4. Closet page ---------- */

// goes through my closet and checks if this item is in it
function isInCloset(name) {
  for (let i = 0; i < myCloset.length; i++) {
    if (myCloset[i] === name) {
      return true;
    }
  }
  return false;
}

// takes an item out of my closet
function removeFromCloset(name) {
  const newList = [];
  for (let i = 0; i < myCloset.length; i++) {
    if (myCloset[i] !== name) {
      newList.push(myCloset[i]);
    }
  }
  myCloset = newList;
}

// checks if an item is already in the clothes list (ignores capital letters)
function itemExists(name) {
  for (let i = 0; i < clothes.length; i++) {
    if (clothes[i].name.toLowerCase() === name.toLowerCase()) {
      return true;
    }
  }
  return false;
}

// makes a button for tops, bottoms, layers or shoes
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

// makes a tile for one piece of clothing
function makeTile(item) {
  const tile = document.createElement("button");
  tile.className = "tile";
  tile.textContent = item.name;

  // a fake store price (only visible in store mode)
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

// draws the whole closet page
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

// adds a piece the person typed in
function addItem() {
  const input = document.querySelector("#new-piece");
  const name = input.value.trim();

  if (name === "") {
    return;
  }

  // a new piece works in any weather and for any occasion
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

// fills the closet with the sample pieces
function addSampleCloset() {
  for (let i = 0; i < sampleItems.length; i++) {
    if (!isInCloset(sampleItems[i])) {
      myCloset.push(sampleItems[i]);
    }
  }
  showCloset();
}


/* ---------- 5. Today page ---------- */

// shows the temperature in °F or °C
function showTemp() {
  const text = document.querySelector("#temp-text");
  if (choices.unit === "F") {
    text.textContent = choices.temp + "°F";
  } else {
    text.textContent = Math.round((choices.temp - 32) * 5 / 9) + "°C";
  }
}

// makes one choice button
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

// shows a row of choice buttons and highlights the chosen one
function showChoiceButtons(boxId, options, choiceName) {
  const box = document.querySelector("#" + boxId);
  box.innerHTML = "";

  for (let i = 0; i < options.length; i++) {
    box.appendChild(makeChoiceButton(boxId, options, choiceName, options[i]));
  }
}

// finds the label for a chosen id, like "class" gives "Class or work"
function getLabel(options, id) {
  for (let i = 0; i < options.length; i++) {
    if (options[i].id === id) {
      return options[i].label;
    }
  }
  return "";
}

// when the slider moves
function sliderMoved(event) {
  choices.temp = Number(event.target.value);
  showTemp();
}

// when the °F / °C button is clicked
function unitClicked(event) {
  if (choices.unit === "F") {
    choices.unit = "C";
  } else {
    choices.unit = "F";
  }
  event.target.textContent = "°" + choices.unit;
  showTemp();
}


/* ---------- 6. Outfit rules ---------- */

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

// makes a list of items I own, of one type, that fit
function getCandidates(type, relax) {
  const list = [];

  for (let i = 0; i < clothes.length; i++) {
    const item = clothes[i];
    if (item.type === type && isInCloset(item.name) && itemFits(item, relax)) {
      list.push(item);
    }
  }

  // Rule 2: when it rains, use waterproof layers and shoes if I have them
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

// Rule 3: least worn first. Keep only the items worn the fewest times.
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

// Rule 4: the vibe decides which of the remaining items gets picked
function chooseFrom(list) {
  list = keepLeastWorn(list);
  let best = [];

  if (choices.vibe === "comfy") {
    // keep the most casual items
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
    // keep the most formal items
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
    // bold: any item can be picked
    best = list;
  }

  const number = Math.floor(Math.random() * best.length);
  return best[number];
}

// picks one item of a type. If nothing fits, loosen the rules a little.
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

// Rule 5: put the whole outfit together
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

// gets the name of an item, or "" if there isn't one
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

// makes an outfit. If wantDifferent is true, try not to repeat the last one.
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


/* ---------- 7. Result page ---------- */

// picks a color for a piece of clothing from the palette
function colorFor(item) {
  if (item === null) {
    return "#CFC8B8";
  }
  const number = item.name.length % outfitColors.length;
  return outfitColors[number];
}

// colors the boxes in the picture to match the outfit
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

// shows the outfit on the result page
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

// updates the shuffle button, the wear button and the message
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


/* ---------- 8. Button actions ---------- */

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


/* ---------- 9. Before you buy anything ---------- */

// looks for pieces in my closet that are like the thing I'm thinking of buying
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


/* ---------- 10. Store mode demo (only when the visitor asks) ---------- */
let storeTimer = null;
const originalIntro = document.querySelector(".intro").textContent;

// turns the site into a shopping site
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

  // runs this function every half second
  storeTimer = setInterval(function () {
    secondsLeft--;

    // the sale never really ends, so the countdown starts over
    if (secondsLeft < 0) {
      secondsLeft = 9;
    }

    stripTime.textContent = "00:0" + secondsLeft;
  }, 500);
}

// goes back to the calm site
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


/* ---------- 11. Switching pages ---------- */
function showPage() {
  let name = location.hash.slice(1);

  // if the address doesn't match a page, goes home
  let found = false;
  for (let i = 0; i < pages.length; i++) {
    if (pages[i] === name) {
      found = true;
    }
  }
  if (!found) {
    name = "home";
  }

  // the result page needs an outfit, so goes to Today if there isn't one yet
  if (name === "result" && currentOutfit === null) {
    name = "today";
  }

  // shows the chosen page and hides the others
  for (let i = 0; i < pages.length; i++) {
    const page = document.querySelector("#v-" + pages[i]);
    if (pages[i] === name) {
      page.classList.add("on");
    } else {
      page.classList.remove("on");
    }
  }

  // highlights the matching link in the nav bar
  for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === "#" + name) {
      navLinks[i].classList.add("active");
    } else {
      navLinks[i].classList.remove("active");
    }
  }

  // the closet whenever landing on that page
  if (name === "closet") {
    showCloset();
  }
}


/* ---------- 12. Start ---------- */

// connects every button to its action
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

// draws the Today page choices, then show the right page
showTemp();
showChoiceButtons("weather-buttons", weatherOptions, "weather");
showChoiceButtons("occasion-buttons", occasionOptions, "occasion");
showChoiceButtons("vibe-buttons", vibeOptions, "vibe");
showPage();