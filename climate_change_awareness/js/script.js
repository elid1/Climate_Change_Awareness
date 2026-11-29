// Climate Change Awareness — external JavaScript file
// This function opens and closes the mobile navigation menu.
const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const menuIsOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(menuIsOpen));
    menuButton.textContent = menuIsOpen ? "Close" : "Menu";
  });
}

// This function handles the sample contact form. It provides feedback only;
// the student project does not transmit or save visitor information.
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const visitorName = document.querySelector("#visitor-name").value.trim();
    const feedback = document.querySelector("#form-feedback");

    if (visitorName) {
      feedback.textContent = `Thank you, ${visitorName}! Your sample message has been received in this browser.`;
      contactForm.reset();
    } else {
      feedback.textContent = "Please enter your name before submitting.";
    }
  });
}
