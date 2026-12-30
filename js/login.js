// Password Toggle Button:
const password = document.querySelector("#password");
const eyeIcon = document.querySelector(".eye");
const eyeOffIcon = document.querySelector(".eye-off");
const toggleBtn = document.querySelector(".password-toggle")
toggleBtn.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        eyeIcon.classList.add("hidden");
        eyeOffIcon.classList.remove("hidden");
    } else {
        password.type = "password";
        eyeOffIcon.classList.add("hidden");
        eyeIcon.classList.remove("hidden");
    }
}
);

// Form Validation:

const form = document.querySelector(".login-form");
const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");


form.addEventListener("submit", (event) => {

    event.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";

    emailInput.classList.remove("input-error");
    password.classList.remove("input-error");

    const emailValue = emailInput.value.trim();
    const passwordValue = password.value;

    let isValid = true;

    if (emailValue === "") {
        emailError.textContent = "Email is required.";
        emailInput.classList.add("input-error");
        isValid = false;
    }
    else if (emailInput.validity.typeMismatch) {
        emailError.textContent = "Email is invalid.";
        emailInput.classList.add("input-error");
        isValid = false;
    }
    if (passwordValue === "") {
        passwordError.textContent = "Password is required.";
        password.classList.add("input-error");
        isValid = false;
    }
    if (isValid) {
        console.log("Form is valid");
    }

});

