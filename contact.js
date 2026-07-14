// Contact form validation
// Checks each field on submit and shows an error message if something
// is missing or formatted incorrectly.

const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

function setValid(groupId, isValid) {
  const group = document.getElementById(groupId);
  if (isValid) {
    group.classList.remove("invalid");
  } else {
    group.classList.add("invalid");
  }
}

function isValidEmail(value) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(value);
}

function isValidPhone(value) {
  const phonePattern = /^[0-9+\-\s]{7,15}$/;
  return phonePattern.test(value);
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isFormValid = true;

  if (nameInput.value.trim() === "") {
    setValid("name-group", false);
    isFormValid = false;
  } else {
    setValid("name-group", true);
  }

  if (!isValidEmail(emailInput.value.trim())) {
    setValid("email-group", false);
    isFormValid = false;
  } else {
    setValid("email-group", true);
  }

  if (!isValidPhone(phoneInput.value.trim())) {
    setValid("phone-group", false);
    isFormValid = false;
  } else {
    setValid("phone-group", true);
  }

  if (messageInput.value.trim() === "") {
    setValid("message-group", false);
    isFormValid = false;
  } else {
    setValid("message-group", true);
  }

  if (isFormValid) {
    formSuccess.style.display = "block";
    contactForm.reset();
  } else {
    formSuccess.style.display = "none";
  }
});
