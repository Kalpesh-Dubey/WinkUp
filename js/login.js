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





