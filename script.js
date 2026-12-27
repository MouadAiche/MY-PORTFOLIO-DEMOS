
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation toggle
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

















/* ==============================
   INVENTORY DATA
============================== */

const vehicles = [
    {
        brand: "Porsche",
        name: "911 Carrera",
        category: "sports",
        year: "2024",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
        mileage: "2,500 km",
        transmission: "Automatic",
        fuel: "Petrol",
        price: "€125,000",
        badge: "FEATURED"
    },
    {
        brand: "Mercedes-Benz",
        name: "AMG GT",
        category: "sports",
        year: "2024",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85",
        mileage: "1,800 km",
        transmission: "Automatic",
        fuel: "Petrol",
        price: "€145,000",
        badge: "NEW ARRIVAL"
    },
    {
        brand: "Range Rover",
        name: "Sport Autobiography",
        category: "suv",
        year: "2023",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85",
        mileage: "8,000 km",
        transmission: "Automatic",
        fuel: "Hybrid",
        price: "€98,000",
        badge: "POPULAR"
    },
    {
        brand: "BMW",
        name: "M4 Competition",
        category: "sports",
        year: "2024",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85",
        mileage: "3,200 km",
        transmission: "Automatic",
        fuel: "Petrol",
        price: "€92,000",
        badge: "FEATURED"
    },
    {
        brand: "Mercedes-Benz",
        name: "S-Class",
        category: "sedan",
        year: "2023",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=85",
        mileage: "6,500 km",
        transmission: "Automatic",
        fuel: "Hybrid",
        price: "€115,000",
        badge: "PREMIUM"
    },
    {
        brand: "BMW",
        name: "X7 M Sport",
        category: "suv",
        year: "2024",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=85",
        mileage: "4,100 km",
        transmission: "Automatic",
        fuel: "Diesel",
        price: "€105,000",
        badge: "NEW ARRIVAL"
    }
];


/* ==============================
   RENDER VEHICLES
============================== */

const inventoryGrid = document.getElementById("inventoryGrid");
const vehicleCount = document.getElementById("vehicleCount");

function renderVehicles(category = "all") {

    const filteredVehicles = category === "all"
        ? vehicles
        : vehicles.filter(vehicle => vehicle.category === category);

    vehicleCount.textContent =
        `${String(filteredVehicles.length).padStart(2, "0")} VEHICLES`;

    inventoryGrid.innerHTML = filteredVehicles.map(vehicle => `
        <article class="vehicle-card">

            <div class="vehicle-image">

                <img
                    src="${vehicle.image}"
                    alt="${vehicle.brand} ${vehicle.name}"
                    loading="lazy"
                >

                <span class="vehicle-badge">
                    ${vehicle.badge}
                </span>

                <span class="vehicle-year">
                    ${vehicle.year}
                </span>

            </div>

            <div class="vehicle-info">

                <p class="vehicle-brand">
                    ${vehicle.brand}
                </p>

                <h3 class="vehicle-name">
                    ${vehicle.name}
                </h3>

                <div class="vehicle-specs">

                    <div class="vehicle-spec">
                        Mileage
                        <span>${vehicle.mileage}</span>
                    </div>

                    <div class="vehicle-spec">
                        Transmission
                        <span>${vehicle.transmission}</span>
                    </div>

                    <div class="vehicle-spec">
                        Fuel
                        <span>${vehicle.fuel}</span>
                    </div>

                </div>

                <div class="vehicle-footer">

                    <div class="vehicle-price">
                        <small>STARTING FROM</small>
                        ${vehicle.price}
                    </div>

                    <a href="#contact" class="vehicle-details">
                        View Details ↗
                    </a>

                </div>

            </div>

        </article>
    `).join("");

}


/* ==============================
   CATEGORY FILTERS
============================== */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        // Filter vehicles
        const category = button.dataset.filter;

        renderVehicles(category);

    });

});


/* ==============================
   INITIALIZE INVENTORY
============================== */

renderVehicles();



















/* =========================================
   VELOCE — CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const submitButton =
            contactForm.querySelector(".atelier-submit");

        submitButton.disabled = true;

        submitButton.querySelector("span:first-child")
            .textContent = "MESSAGE RECEIVED";

        formStatus.textContent =
            "Thank you for contacting VELOCE. Your demo enquiry has been validated.";

        contactForm.reset();

        setTimeout(() => {

            submitButton.disabled = false;

            submitButton.querySelector("span:first-child")
                .textContent = "REQUEST AN INTRODUCTION";

            formStatus.textContent = "";

        }, 4000);

    });

}
