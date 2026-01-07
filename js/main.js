/* ================================
   FLOOR NAVIGATION
================================ */
function showFloor(floorIndex) {
  const floors = document.querySelectorAll(".floor-content");
  floors.forEach(floor => floor.classList.remove("active"));

  const buttons = document.querySelectorAll(".floor-btn");
  buttons.forEach(btn => btn.classList.remove("active"));

  document.getElementById("floor-" + floorIndex).classList.add("active");
  buttons[floorIndex].classList.add("active");
}

/* ================================
   SMOOTH SCROLL
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });

      const navbarCollapse = document.querySelector(".navbar-collapse");
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        navbarCollapse.classList.remove("show");
      }
    }
  });
});

/* ================================
   NAVBAR SHADOW ON SCROLL
================================ */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar.style.boxShadow =
    window.scrollY > 50
      ? "0 5px 20px rgba(0,0,0,0.3)"
      : "0 2px 10px rgba(0,0,0,0.1)";
});

/* ================================
   SCROLL ANIMATION
================================ */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
);

document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".store-card, .event-card, .dining-card, .facility-card")
    .forEach(card => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      card.style.transition = "0.6s ease";
      observer.observe(card);
    });
});

/* ================================
   VIDEO MODAL (STORE + EVENT)
================================ */
function openVideoModal(title, type, src) {
  document.getElementById("videoModalTitle").innerText = title;

  let html = "";

  if (type === "youtube") {
    html = `<iframe width="100%" height="400" src="${src}" allowfullscreen></iframe>`;
  } else if (type === "mp4") {
    html = `
      <video width="100%" height="400" controls autoplay>
        <source src="${src}" type="video/mp4">
      </video>
    `;
  }

  document.getElementById("videoModalBody").innerHTML = html;

  new bootstrap.Modal(document.getElementById("videoModal")).show();
}

document
  .getElementById("videoModal")
  .addEventListener("hidden.bs.modal", () => {
    document.getElementById("videoModalBody").innerHTML = "";
  });

/* ================================
   STORES (DYNAMIC + FILTER + VIDEO)
================================ */
const storeContainer = document.getElementById("storeContainer");

function renderStores(list) {
  storeContainer.innerHTML = "";

  list.forEach(store => {
    storeContainer.innerHTML += `
      <div class="col-lg-3 col-md-4 col-sm-6">
        <div class="card store-card h-100"
             style="cursor:pointer"
             onclick='openStoreModal(${JSON.stringify(store)})'>
          <img src="${store.image}" class="card-img-top" alt="${store.name}">
          <div class="card-body text-center">
            <h5>${store.name}</h5>
            <span class="badge bg-success">${store.floor}</span>
          </div>
        </div>
      </div>
    `;
  });
}

renderStores(stores);

function filterStores(floor) {
  if (floor === "All") renderStores(stores);
  else renderStores(stores.filter(s => s.floor === floor));
}

/* ================================
   EVENTS (DYNAMIC + VIDEO MODAL)
================================ */
const eventContainer = document.getElementById("eventContainer");

function renderEvents() {
  eventContainer.innerHTML = "";

  events.forEach(event => {
    eventContainer.innerHTML += `
      <div class="col-md-6">
        <div class="card event-card h-100">
          <div class="position-relative">
            <iframe src="${event.videoSrc}" height="220" width="100%"
              style="pointer-events:none;"></iframe>
            <button
              class="btn btn-danger position-absolute top-50 start-50 translate-middle"
              onclick="openVideoModal(
                '${event.title}',
                '${event.videoType}',
                '${event.videoSrc}'
              )">
              ▶ Watch
            </button>
          </div>
          <div class="card-body">
            <h5>${event.title}</h5>
            <p class="text-muted">${event.date} | ${event.time}</p>
            <p>${event.description}</p>
          </div>
        </div>
      </div>
    `;
  });
}

renderEvents();
function openStoreModal(store) {
  document.getElementById("storeModalTitle").innerText = store.name;

  document.getElementById("storeModalBody").innerHTML = `
    <div class="row g-3">
      <div class="col-md-6">
        <img src="${store.image}" class="img-fluid rounded mb-3" alt="${store.name}">
        
        ${
          store.mapImage
            ? `<img src="${store.mapImage}" class="img-fluid rounded"
                 alt="Floor Map">`
            : ""
        }
      </div>

      <div class="col-md-6">
        <h4>${store.name}</h4>
        <p class="text-muted">${store.description}</p>

        <p><strong>📍 Floor:</strong> ${store.floor}</p>
        <p><strong>⏰ Timings:</strong> ${store.timings || "10:00 AM – 10:00 PM"}</p>
        <p><strong>☎ Contact:</strong> ${store.phone || "Information Desk"}</p>

        <a href="${store.visitUrl || '#'}"
           class="btn btn-primary mt-2"
           target="_blank">
          🛒 Visit Store
        </a>
      </div>
    </div>
  `;

  new bootstrap.Modal(document.getElementById("storeModal")).show();
}
