// script.js

function toggleMenu() {
  var nav = document.getElementById("nav");
  var open = nav.classList.toggle("open");
  document.getElementById("menuButton").setAttribute("aria-expanded", open ? "true" : "false");
}

function showAnswer(id) {
  var box = document.getElementById(id);
  var button = box.previousElementSibling;
  var opening = box.style.display != "block";

  box.style.display = opening ? "block" : "none";
  if (button) {
    button.setAttribute("aria-expanded", opening ? "true" : "false");
  }
}

// back to top button
function goToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.onscroll = function () {
  var button = document.getElementById("topButton");
  if (!button) {
    return;
  }
  if (window.scrollY > 300) {
    button.style.display = "block";
  } else {
    button.style.display = "none";
  }
};

// contact form check
function checkForm() {
  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var message = document.getElementById("message").value.trim();
  var agree = document.getElementById("agree").checked;
  var result = document.getElementById("formMessage");

  if (name == "") {
    result.innerHTML = "Please enter your name.";
    return false;
  }

  // no < or > so nobody can sneak html or scripts in
  if (hasBadCharacters(name) || hasBadCharacters(message)) {
    result.innerHTML = "Sorry, the characters < and > are not allowed.";
    return false;
  }

  if (phone == "") {
    result.innerHTML = "Please enter your phone number.";
    return false;
  }

  var digits = phone.replace(/ /g, "");
  if (isNaN(digits) || digits.length < 10) {
    result.innerHTML = "Phone number should be numbers only, at least 10 digits.";
    return false;
  }

  if (message == "") {
    result.innerHTML = "Please write a message.";
    return false;
  }

  if (message.length > 500) {
    result.innerHTML = "Your message is too long (500 characters max).";
    return false;
  }

  if (agree == false) {
    result.innerHTML = "Please tick the box so we can use your details to reply.";
    return false;
  }

  // nothing is sent anywhere yet
  result.innerHTML = "Thank you " + name + ". We'll ring you back soon.";
  document.getElementById("contactForm").reset();
  return false;
}

function hasBadCharacters(text) {
  if (text.indexOf("<") != -1 || text.indexOf(">") != -1) {
    return true;
  }
  return false;
}
