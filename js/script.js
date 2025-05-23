// Select the menu toggle button and the navigation container
const menuToggle = document.getElementById('menu-toggle');
const navRight = document.getElementById('nav-right');

// Add a click event listener to the hamburger menu
menuToggle.addEventListener('click', function () {
    navRight.classList.toggle('show'); // Add or remove the 'show' class
});

$(document).ready(function(){
        $('.owl-carousel').owlCarousel({
    loop:true,
    margin:10,
    nav:false,
    autoplay:true,
    autoplayTimeout:3000,
    responsive:{
    0:{
        items:1
    },
    600:{
        items:1
    },
    1800:{
        items:1
    }
    }
    })
});
document.addEventListener("DOMContentLoaded", function () {
    const signupContainer = document.getElementById("signup-container");
    const dropdownMenu = document.getElementById("dropdown-menu");
    const dropdownItems = document.querySelectorAll(".dropdown-item");

    if (signupContainer && dropdownMenu) {
        // Show/hide dropdown on click
        signupContainer.addEventListener("click", function (event) {
            event.stopPropagation(); // Prevent event bubbling
            dropdownMenu.classList.toggle("show");
        });

        // Close dropdown when clicking outside
        document.addEventListener("click", function (event) {
            if (!signupContainer.contains(event.target)) {
                dropdownMenu.classList.remove("show");
            }
        });

        // Redirect functionality
        dropdownItems.forEach((item) => {
            item.addEventListener("click", function () {
                let userType = item.textContent.trim().toLowerCase();
                let pageMap = {
                    "patient": "patient_login.html",
                    "doctor": "doctor_login.html",
                    "admin": "admin_login.html"
                };
                if (pageMap[userType]) {
                    window.location.href = pageMap[userType];
                }
            });
        });
    } else {
        console.error("Signup container or dropdown menu not found!");
    }
});
