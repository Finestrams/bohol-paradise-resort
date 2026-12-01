// SELECT HTML ELEMENTS

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");
const header = document.querySelector(".header");
const navLinks = document.querySelectorAll(".navbar a");


// ENABLE THE MOBILE MENU

header.classList.add("menu-ready");


// OPEN AND CLOSE THE MENU

function setMenu(open) {

    menuToggle.classList.toggle("active", open);
    navbar.classList.toggle("active", open);

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
    );

}


// HAMBURGER BUTTON CLICK

menuToggle.addEventListener("click", function () {

    const isOpen = navbar.classList.contains("active");

    setMenu(!isOpen);

});


// CLOSE MENU WHEN A LINK IS CLICKED

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        setMenu(false);

    });

});


// CLOSE MENU USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" &&
        navbar.classList.contains("active")) {

        setMenu(false);
        menuToggle.focus();

    }

});


// RESET MENU WHEN RETURNING TO DESKTOP

window.matchMedia("(max-width: 1100px)")
    .addEventListener("change", function () {

        setMenu(false);

    });
    // BOOKING INQUIRY SYSTEM

const rooms = {

    standard: {
        name: "Standard Room",
        price: 1500,
        capacity: 2
    },

    deluxe: {
        name: "Deluxe Room",
        price: 2500,
        capacity: 2
    },

    family: {
        name: "Family Room",
        price: 3500,
        capacity: 4
    }

};
const bookingForm = document.getElementById("booking-form");

const roomType = document.getElementById("room-type");

const checkIn = document.getElementById("check-in");

const checkOut = document.getElementById("check-out");

const guests = document.getElementById("guests");

const bookingResult = document.getElementById("booking-result");

const roomButtons = document.querySelectorAll(".room-button");

// AUTOMATIC ROOM SELECTION

roomButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        roomType.value = button.dataset.room;

        bookingResult.textContent = "";

        bookingResult.classList.remove("error");

    });

});
// DATE VALIDATION

function getLocalDate(date) {

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1)
        .padStart(2, "0");

    const day = String(date.getDate())
        .padStart(2, "0");

    return `${year}-${month}-${day}`;

}

const today = getLocalDate(new Date());

checkIn.min = today;

checkOut.min = today;


checkIn.addEventListener("change", function () {

    if (!checkIn.value) {
        checkOut.min = today;
        return;
    }

    const nextDay = new Date(
        checkIn.valueAsNumber + 86400000
    );

    checkOut.min = nextDay
        .toISOString()
        .split("T")[0];

    if (checkOut.value < checkOut.min) {

        checkOut.value = "";

    }

});
// BOOKING CALCULATION

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    bookingResult.classList.remove("error");

    const selectedRoom = rooms[roomType.value];

    const guestCount = Number(guests.value);

    const nights = Math.round(
        (checkOut.valueAsNumber -
         checkIn.valueAsNumber) / 86400000
    );


    // CHECK ROOM SELECTION

    if (!selectedRoom) {

        showBookingError("Please select a room.");

        return;

    }


    // CHECK BOOKING DATES

    if (checkIn.value < today ||
        !Number.isFinite(nights) ||
        nights <= 0) {

        showBookingError(
            "Please select valid check-in and check-out dates."
        );

        return;

    }


    // CHECK ROOM CAPACITY

    if (guestCount < 1 ||
        guestCount > selectedRoom.capacity) {

        showBookingError(
            selectedRoom.name +
            " accommodates a maximum of " +
            selectedRoom.capacity + " guests."
        );

        return;

    }


    // CALCULATE TOTAL COST

    const totalCost = nights * selectedRoom.price;

    const formattedCost = totalCost.toLocaleString(
        "en-PH",
        {
            style: "currency",
            currency: "PHP"
        }
    );


    // DISPLAY BOOKING SUMMARY

    bookingResult.textContent =
        `Booking Summary\n\n` +
        `Room: ${selectedRoom.name}\n` +
        `Check-in: ${checkIn.value}\n` +
        `Check-out: ${checkOut.value}\n` +
        `Guests: ${guestCount}\n` +
        `Number of nights: ${nights}\n` +
        `Estimated total: ${formattedCost}\n\n` +
        `Demonstration only. No reservation has been made.`;

});


// DISPLAY ERROR MESSAGE

function showBookingError(message) {

    bookingResult.classList.add("error");

    bookingResult.textContent = message;

}


// CLEAR OLD RESULTS WHEN DETAILS CHANGE

bookingForm.addEventListener("input", function () {

    bookingResult.textContent = "";

    bookingResult.classList.remove("error");

});
// INITIALIZE LUCIDE ICONS

if (window.lucide) {
    lucide.createIcons();
}