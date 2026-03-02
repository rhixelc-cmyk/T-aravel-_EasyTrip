// HERO SLIDER
const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide() {
  slides.forEach(s => s.classList.remove("active"));
  slides[current].classList.add("active");
  current = (current + 1) % slides.length;
}

setInterval(showSlide, 4000);
// NAVIGATION
function scrollTopPage() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToStates() {
  document.getElementById("states").scrollIntoView({ behavior: "smooth" });
}

function scrollToOffers() {
  document.getElementById("offers").scrollIntoView({ behavior: "smooth" });
}

function scrollToAbout() {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
}

function goHome(section = null) {
  if (section) {
    window.location.href = "index.html#" + section;
  } else {
    window.location.href = "index.html";
  }
}

// DATA
const states = [
  {
    name:"Luzon",
    image:"https://pia.gov.ph/wp-content/uploads/2024/01/DOT-eyes-Central-Luzon-as-compelling-distinctive-tourism-destination-1.jpg",
    description:"Luzon is best for mountains, heritage, and cool climate adventures.",
    municipalities:[
      {name:"Cavite",dest:["People’s Park in the Sky, Sky Ranch, Taal Volcano View)"]},
      {name:"Batangas",dest:["Taal Volcano, Taal Lake, Volcano Island"]},
      {name:"Bengeut - Baguio",dest:["Burnham Park, Mines View Park, Camp John Hay"]},
      {name:"Launion",dest:["San Juan Beach, Surfing Area, Ma-Cho Temple"]},
      {name:"Ilocos Sur",dest:["Calle Crisologo, Vigan Heritage Village, Plaza Salcedo"]}
    ]
  },
  {
    name:"Visayas",
    image:"https://t4.ftcdn.net/jpg/14/97/12/73/240_F_1497127349_2kBLRkZiO1r7bOwavKrvCGJBN78xRK20.jpg",
    description:"Visayas is perfect for beaches, festivals, and oceanlife.",
    municipalities:[
      {name:"Cebu City",dest:["Magellan’s Cross, Basilica del Santo Niño, Fort San Pedro"]},
      {name:"Aklan Malay",dest:["Boracay White Beach, Puka Beach, Willy’s Rock"]},
      {name:"Bohol Carmen",dest:["Chocolate Hills, Chocolate Hills View Deck, Sagbayan Peak"]},
      {name:"Bohol Panglao",dest:["Alona Beach, Dumaluan Beach, Balicasag Island"]},
      {name:"Cebu Badian",dest:["Kawasan Falls, Canyoneering, Matutinao River"]}
    ]
  },
  {
    name:"Mindanao",
    image:"https://lp-cms-production.imgix.net/2022-02/iStock-1357455727%20RFC.jpg",
    description:"Mindanao boasts nature adventures, culture, and island escapes.",
    municipalities:[
      {name:"Davao",dest:["Eden Park","Samal","Phil Eagle Center"]},
      {name:"Camiguin",dest:["White Island","Sunken Cemetery","Ardent Spring"]},
      {name:"Cagayan de Oro",dest:["White Water Rafting","Mapawa","Macahambus"]},
      {name:"Zamboanga",dest:["Pink Beach","Fort Pilar","Paseo del Mar"]},
      {name:"General Santos",dest:["Sarangani Bay","Tuna Museum","Gensan Plaza"]}
    ]
  }
];

// LOAD STATES
const stateGrid = document.getElementById("stateGrid");
states.forEach(state=>{
  const card=document.createElement("div");
  card.className="card";
  card.innerHTML=`<h3>${state.name}</h3><p>${state.description}</p>`;
  card.onclick=()=>openState(state);
  stateGrid.appendChild(card);
});

function openState(state){
  document.getElementById("statePage").classList.remove("hidden");
  document.getElementById("stateTitle").innerText = state.name;
  document.getElementById("stateImage").src = state.image;
  document.getElementById("stateDescription").innerText = state.description;

  const muniGrid=document.getElementById("municipalityGrid");
  muniGrid.innerHTML="";
  state.municipalities.forEach(m=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<h4>${m.name}</h4>`;
    card.onclick=()=>openMunicipality(m);
    muniGrid.appendChild(card);
  });

  document.getElementById("destinationGrid").innerHTML="";
  document.getElementById("destinationHeader").classList.add("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
}

function openMunicipality(m){
  const destGrid=document.getElementById("destinationGrid");
  destGrid.innerHTML="";
  document.getElementById("destinationHeader").classList.remove("hidden");
  m.dest.forEach(d=>{
    destGrid.innerHTML+=`
      <div class="card">
        <h4>${d}</h4>
      </div>
    `;
  });
  destGrid.scrollIntoView({behavior:"smooth"});
}

// NAVIGATION
function scrollTopPage(){window.scrollTo({top:0,behavior:"smooth"});}
function scrollToStates(){document.getElementById("states").scrollIntoView({behavior:"smooth"});}
function scrollToOffers(){document.getElementById("offers").scrollIntoView({behavior:"smooth"});}
function scrollToAbout(){document.getElementById("about").scrollIntoView({behavior:"smooth"});}

// APPS
function openApp(app){
const links={
booking:"https://www.booking.com",
maps:"https://maps.google.com",
translate:"https://translate.google.com",
exchange:"https://www.xe.com",
grab:"https://www.grab.com/ph/",
klook:"https://www.klook.com",
skyscanner:"https://www.skyscanner.com",
trip:"https://www.tripadvisor.com"
};
window.open(links[app],"_blank");}

function openState(state){
  document.getElementById("stateView").classList.remove("hidden");
  document.getElementById("stateHero").style.backgroundImage = `url(${state.image})`;
  document.getElementById("stateName").innerText = state.name;
  document.getElementById("stateDesc").innerText = state.description;

  const list = document.getElementById("municipalityList");
  list.innerHTML = "";

  state.municipalities.forEach(m=>{
    list.innerHTML += `
      <div class="municipality-item" onclick='openMunicipality(${JSON.stringify(m)})'>
        <img src="https://source.unsplash.com/400x300/?philippines">
        <div class="municipality-info">
          <h3>${m.name}</h3>
          <p>Explore culture, attractions and adventure spots.</p>
        </div>
      </div>
    `;
  });
}

function closeState(){
  document.getElementById("stateView").classList.add("hidden");
}

function openMunicipality(m){
  document.getElementById("municipalityView").classList.remove("hidden");
  document.getElementById("municipalityName").innerText = m.name;
  document.getElementById("municipalityDesc").innerText = "Top travel destination in the Philippines.";

  const list = document.getElementById("destinationList");
  list.innerHTML="";

  m.dest.forEach(d=>{
    list.innerHTML += `
      <div class="destination-card" onclick="openDestination('${d}')">
        <h3>${d}</h3>
        <p>Beautiful and must-visit place.</p>
      </div>
    `;
  });
}

function closeMunicipality(){
  document.getElementById("municipalityView").classList.add("hidden");
}

function openDestination(name){
  document.getElementById("destinationView").classList.remove("hidden");
  document.getElementById("destinationName").innerText = name;
  document.getElementById("destinationDesc").innerText = "Full details about this destination coming soon.";
  document.getElementById("destinationHero").style.backgroundImage =
    "url('https://source.unsplash.com/1600x900/?tropical')";
}

function closeDestination(){
  document.getElementById("destinationView").classList.add("hidden");
}

