
// Smart Campus Guide - JavaScript

// 1. Show Facility Details
function showDetails(place, location) {
    alert(
        "🏫 Smart Campus Guide\n\n" +
        "Facility: " + place +
        "\nLocation: " + location
    );
}

// 2. Search Campus Facilities
function searchPlace() {

    let input = document.getElementById("search")
        .value.toLowerCase().trim();

    let cards = document.querySelectorAll(
        ".card[data-name]"
    );

    let result = document.getElementById("result");

    // Check empty search
    if (input === "") {
        result.innerHTML =
            "⚠️ Please enter a facility name.";
        return;
    }

    let found = false;

    cards.forEach(card => {

        let name = card.getAttribute("data-name");

        if (name.includes(input)) {

            card.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            card.style.border = "3px solid #2878b5";

            result.innerHTML =
                "✅ Facility found: " +
                card.querySelector("h3").innerText;

            found = true;

            // Remove highlight after 2.5 seconds
            setTimeout(() => {
                card.style.border = "none";
            }, 2500);
        }
    });

    if (!found) {
        result.innerHTML =
            "❌ Sorry! Facility not found.";
    }
}

// 3. Search using Enter Key
document.addEventListener("DOMContentLoaded", function() {

    let searchInput = document.getElementById("search");

    if (searchInput) {
        searchInput.addEventListener(
            "keypress",
            function(event) {

                if (event.key === "Enter") {
                    searchPlace();
                }

            }
        );
    }

});

// 4. Campus Welcome Message
console.log("Welcome to Smart Campus Guide!");

// 5. Display Current Year
document.addEventListener("DOMContentLoaded", function() {

    let footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML =
            "© " + new Date().getFullYear() +
            " Smart Campus Guide | All Rights Reserved";
    }

});
