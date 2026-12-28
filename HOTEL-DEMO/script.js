
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

function closeMenu() {
    navLinks.classList.remove("show");
    menuToggle.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.classList.toggle("open", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});

navItems.forEach((link) => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("click", (event) => {

    const clickedInside =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInside) {
        closeMenu();
    }

});


/* =========================================
   BOOKING FORM
========================================= */

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const bookingForm = document.getElementById("bookingForm");


// Local date formatter
function getLocalDate(date) {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// Set today's minimum date
const today = getLocalDate(new Date());

checkin.min = today;
checkout.min = today;


// Update checkout date
checkin.addEventListener("change", () => {

    if (!checkin.value) return;

    const nextDay = new Date(checkin.value + "T12:00:00");

    nextDay.setDate(nextDay.getDate() + 1);

    const minimumCheckout = getLocalDate(nextDay);

    checkout.min = minimumCheckout;

    if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = "";
    }

});


// Submit booking
bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const arrival = checkin.value;
    const departure = checkout.value;

    const guests = document.getElementById("guests").value;

    if (!arrival || !departure) {
        alert("Please select your arrival and departure dates.");
        return;
    }

    if (departure <= arrival) {
        alert("Check-out must be after check-in.");
        return;
    }

    alert(
        `YOUR STAY AT ÉLORA\n\n` +
        `Check-in: ${arrival}\n` +
        `Check-out: ${departure}\n` +
        `Guests: ${guests}\n\n` +
        `Thank you for choosing ÉLORA!\n` +
        `This is a portfolio demo booking.`
    );

});






















/* =========================================
   ROOMS & SUITES INTERACTION
========================================= */

const rooms = [

    {
        number: "01 — 03",
        category: "SIGNATURE SUITE",
        title: 'The <em>Serenity</em><br>Suite.',
        description:
            "A quiet retreat with soft natural textures, generous living spaces and thoughtful details designed to make every moment feel effortless.",
        size: "48 m²",
        view: "Garden View",
        guests: "2 Guests",
        price: "€280",
        image:
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=90",
        alt: "Élora Serenity Suite"
    },

    {
        number: "02 — 03",
        category: "PREMIUM RESIDENCE",
        title: 'The <em>Mediterranean</em><br>Residence.',
        description:
            "Inspired by the beauty of coastal living, this spacious residence combines warm materials, understated luxury and beautiful natural surroundings.",
        size: "65 m²",
        view: "Sea View",
        guests: "3 Guests",
        price: "€390",
        image:
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=90",
        alt: "Élora Mediterranean Residence"
    },

    {
        number: "03 — 03",
        category: "EXCLUSIVE COLLECTION",
        title: 'The <em>Grand</em><br>Escape.',
        description:
            "Our most exceptional private retreat. Discover generous interiors, refined details and an atmosphere designed for unforgettable stays.",
        size: "92 m²",
        view: "Private Terrace",
        guests: "4 Guests",
        price: "€560",
        image:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90",
        alt: "Élora Grand Escape"
    }

];


const roomOptions = document.querySelectorAll(".room-option");

const featuredImage = document.getElementById("featuredRoomImage");
const roomNumber = document.getElementById("roomNumber");
const roomCategory = document.getElementById("roomCategory");
const roomTitle = document.getElementById("roomTitle");
const roomDescription = document.getElementById("roomDescription");

const roomSize = document.getElementById("roomSize");
const roomView = document.getElementById("roomView");
const roomGuests = document.getElementById("roomGuests");
const roomPrice = document.getElementById("roomPrice");


function changeRoom(index) {

    const room = rooms[index];

    if (!room) return;

    // Update image
    featuredImage.style.opacity = "0";

    const newImage = new Image();

    newImage.onload = () => {
        featuredImage.src = room.image;
        featuredImage.alt = room.alt;

        requestAnimationFrame(() => {
            featuredImage.style.opacity = "1";
        });
    };

    newImage.onerror = () => {
        featuredImage.style.opacity = "1";
    };

    newImage.src = room.image;

    // Update content
    roomNumber.textContent = room.number;
    roomCategory.textContent = room.category;
    roomTitle.innerHTML = room.title;
    roomDescription.textContent = room.description;

    roomSize.textContent = room.size;
    roomView.textContent = room.view;
    roomGuests.textContent = room.guests;
    roomPrice.textContent = room.price;

    // Update active selector
    roomOptions.forEach((option, i) => {
        option.classList.toggle("active", i === index);
    });

}


// Add click events
roomOptions.forEach((option) => {

    option.addEventListener("click", () => {

        const index = Number(option.dataset.room);

        changeRoom(index);

    });

});
