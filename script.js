const tabs = document.querySelectorAll(".tab");
const form = document.getElementById("authForm");
const nameField = document.getElementById("nameField");
const email = document.getElementById("email");
const nameInput = document.getElementById("name");
const password = document.getElementById("password");
const emailError = document.getElementById("emailError");
const nameError = document.getElementById("nameError");
const passError = document.getElementById("passError");
const helperText = document.getElementById("helperText");
let mode = "login";

const setMode = (next) => {
  mode = next;
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === mode));
  nameField.hidden = mode === "login";
  helperText.textContent =
    mode === "login" ? "No backend, UI demo only." : "Create account UI (demo).";
  clearErrors();
};

const clearErrors = () => {
  emailError.textContent = "";
  nameError.textContent = "";
  passError.textContent = "";
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setMode(tab.dataset.mode));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  let valid = true;
  if (!email.value.includes("@")) {
    emailError.textContent = "Enter a valid email.";
    valid = false;
  }
  if (mode === "signup" && nameInput.value.trim().length < 3) {
    nameError.textContent = "Name must be at least 3 characters.";
    valid = false;
  }
  if (password.value.length < 6) {
    passError.textContent = "Password must be 6+ characters.";
    valid = false;
  }

  if (valid) {
    helperText.textContent =
      mode === "login" ? "Login success (demo)." : "Account created (demo).";
    form.reset();
    nameField.hidden = mode === "login";
  }
});
