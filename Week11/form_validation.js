const usernameEl = document.querySelector("#username");
const emailEl = document.querySelector("#email");
const passwordEl = document.querySelector("#password");

const usernameError = document.querySelector("#usernameError");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");

const formElement = document.querySelector("#myForm");

function validateUsername() {
  const username = usernameEl.value.trim();

  if (username.length < 3 || username.length > 15) {
    usernameError.textContent =
      "Username must be 3-15 characters long.";
    return false;
  }

  usernameError.textContent = "";
  return true;
}

function validateEmail() {
  const email = emailEl.value.trim();
  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  if (!emailPattern.test(email)) {
    emailError.textContent =
      "Please enter a valid email address.";
    return false;
  }

  emailError.textContent = "";
  return true;
}

function validatePassword() {
  const password = passwordEl.value;

  if (password.length < 8) {
    passwordError.textContent =
      "Password must be at least 8 characters long.";
    return false;
  }

  passwordError.textContent = "";
  return true;
}

usernameEl.addEventListener("input", validateUsername);
emailEl.addEventListener("input", validateEmail);
passwordEl.addEventListener("input", validatePassword);

formElement.addEventListener("submit", (event) => {
  const usernameIsValid = validateUsername();
  const emailIsValid = validateEmail();
  const passwordIsValid = validatePassword();

  const formIsValid =
    usernameIsValid &&
    emailIsValid &&
    passwordIsValid;

  if (!formIsValid) {
    event.preventDefault();
  }
});