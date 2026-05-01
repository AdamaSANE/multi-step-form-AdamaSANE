const steps = document.querySelectorAll(".form-step");
const indicators = document.querySelectorAll(".step");
const form = document.getElementById("multi-form");
const success = document.getElementById("success");

let currentStep = 0;

// Show step
function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle("active", i === index);
    indicators[i].classList.toggle("active", i === index);
  });
}

// Validation functions
function validateStep1() {
  let valid = true;
  const name = document.getElementById("name");
  const email = document.getElementById("email");

  if (name.value.trim().length < 3) {
    showError(name, "Name must be at least 3 characters");
    valid = false;
  } else clearError(name);

  if (!email.value.includes("@")) {
    showError(email, "Enter a valid email");
    valid = false;
  } else clearError(email);

  return valid;
}

function validateStep2() {
  let valid = true;
  const password = document.getElementById("password");
  const confirm = document.getElementById("confirm-password");

  if (password.value.length < 6) {
    showError(password, "Password must be at least 6 characters");
    valid = false;
  } else clearError(password);

  if (password.value !== confirm.value) {
    showError(confirm, "Passwords do not match");
    valid = false;
  } else clearError(confirm);

  return valid;
}

function showError(input, message) {
  input.nextElementSibling.textContent = message;
}

function clearError(input) {
  input.nextElementSibling.textContent = "";
}

// Navigation buttons
form.addEventListener("click", (e) => {
  if (e.target.classList.contains("next")) {
    if (
      (currentStep === 0 && !validateStep1()) ||
      (currentStep === 1 && !validateStep2())
    )
      return;

    currentStep++;
    showStep(currentStep);

    if (currentStep === 2) {
      document.querySelector(".summary").textContent =
        `Name: ${name.value}, Email: ${email.value}`;
    }
  }

  if (e.target.classList.contains("prev")) {
    currentStep--;
    showStep(currentStep);
  }
});

// Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.classList.add("hidden");
  success.classList.remove("hidden");
});

showStep(currentStep);
