/* ======================
   LOCAL STORAGE SETUP
====================== */
let stores = JSON.parse(localStorage.getItem("stores")) || [];
let events = JSON.parse(localStorage.getItem("events")) || [];

/* ======================
   STORE MANAGEMENT
====================== */
const storeList = document.getElementById("storeList");

function renderStores() {
  storeList.innerHTML = "";
  stores.forEach((s, i) => {
    storeList.innerHTML += `
      <li class="list-group-item d-flex justify-content-between">
        ${s.name} (${s.floor})
        <button class="btn btn-sm btn-danger" onclick="deleteStore(${i})">Delete</button>
      </li>
    `;
  });
}

function addStore() {
  stores.push({
    name: sName.value,
    description: sDesc.value,
    floor: sFloor.value,
    image: sImage.value,
    videoType: sType.value,
    videoSrc: sVideo.value
  });

  localStorage.setItem("stores", JSON.stringify(stores));
  renderStores();
}

function deleteStore(i) {
  stores.splice(i, 1);
  localStorage.setItem("stores", JSON.stringify(stores));
  renderStores();
}

/* ======================
   EVENT MANAGEMENT
====================== */
const eventList = document.getElementById("eventList");

function renderEvents() {
  eventList.innerHTML = "";
  events.forEach((e, i) => {
    eventList.innerHTML += `
      <li class="list-group-item d-flex justify-content-between">
        ${e.title} (${e.date})
        <button class="btn btn-sm btn-danger" onclick="deleteEvent(${i})">Delete</button>
      </li>
    `;
  });
}

function addEvent() {
  events.push({
    title: eTitle.value,
    date: eDate.value,
    time: eTime.value,
    description: eDesc.value,
    videoType: eType.value,
    videoSrc: eVideo.value
  });

  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
}

function deleteEvent(i) {
  events.splice(i, 1);
  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
}

/* ======================
   INIT
====================== */
renderStores();
renderEvents();
