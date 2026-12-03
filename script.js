// ===== script.js =====

// 1. mobile menu button
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// close menu when a link is clicked
var allLinks = document.querySelectorAll(".nav-links a");
for (var i = 0; i < allLinks.length; i++) {
  allLinks[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

// 2. show / hide full itinerary
var toggleBtn = document.getElementById("toggleBtn");
var moreDays = document.getElementById("moreDays");

toggleBtn.addEventListener("click", function () {
  moreDays.classList.toggle("show");
  if (moreDays.classList.contains("show")) {
    toggleBtn.textContent = "Show Less";
  } else {
    toggleBtn.textContent = "Show Full Itinerary";
  }
});

// 3. form validation
var form = document.getElementById("inquiryForm");
var msg = document.getElementById("form-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var pack = document.getElementById("package").value;

  msg.className = "error";

  if (name === "") {
    msg.textContent = "Please enter your name.";
  } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    msg.textContent = "Please enter a valid email.";
  } else if (phone.length !== 10 || isNaN(phone)) {
    msg.textContent = "Phone number must be 10 digits.";
  } else if (pack === "") {
    msg.textContent = "Please select a package.";
  } else {
    msg.className = "success";
    msg.textContent = "Thank you " + name + "! We will contact you soon.";
    form.reset();
  }
});

// 4. back to top button
var topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
