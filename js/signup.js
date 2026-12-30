// Password toggle logic
const password = document.querySelector("#password");
const toggleBtn = document.querySelector(".password-toggle");
const eyeOn = document.querySelector(".eye-on");
const eyeOff = document.querySelector(".eye-off");

toggleBtn.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        eyeOn.classList.add("hidden");
        eyeOff.classList.remove("hidden");


    }
    else {
        password.type = "password";
        eyeOn.classList.remove("hidden");
        eyeOff.classList.add("hidden");
    }
}
);

// Confirm password toggle logic:

const confirmPassword = document.querySelector("#cpassword");
const cToggleBtn = document.querySelector(".c-password-toggle");
const cEyeOn = document.querySelector(".c-eye-on");
const cEyeOff = document.querySelector(".c-eye-off");
cToggleBtn.addEventListener("click", () => {
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        cEyeOn.classList.add("c-hidden");
        cEyeOff.classList.remove("c-hidden");


    }
    else {
        confirmPassword.type = "password";
        cEyeOn.classList.remove("c-hidden");
        cEyeOff.classList.add("c-hidden");
    }
}
);

//Form validation
const form = document.querySelector(".signup-form");
const fname = document.querySelector("#name");
const email = document.querySelector("#email");
const fnameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const confirmPasswordError = document.querySelector("#confirm-password-error");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    fnameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";

    fname.classList.remove("input-error");
    email.classList.remove("input-error");
    password.classList.remove("input-error");
    confirmPassword.classList.remove("input-error");



    const fullname = fname.value.trim();
    const inputEmail = email.value.trim();
    const inputPassword = password.value;
    const inputConfirmPassword = confirmPassword.value;

    //name validation
    let isValid = true;

    if (fullname === "") {
        fnameError.textContent = "Name is required.";
        fname.classList.add("input-error");
        isValid = false;
    } else if (fullname.length > 30) {
        fnameError.textContent = "Name can't be more than 20 characters";
        fname.classList.add("input-error");
        isValid = false;

    }

    //email validation

    if (inputEmail === "") {
        emailError.textContent = "Email is required";
        email.classList.add("input-error");
        isValid = false;
    }
    else if (email.validity.typeMismatch) {
        emailError.textContent = "Email is invalid.";
        email.classList.add("input-error");
        isValid = false;
    }


    if (inputPassword === "") {
        passwordError.textContent = "Password is required";
        password.classList.add("input-error");
        isValid = false;

    }
    else if (inputPassword.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters long.";
        password.classList.add("input-error");
        isValid = false;

    }
    if (inputConfirmPassword === "") {
        confirmPasswordError.textContent = "Confirm Password is required";
        confirmPassword.classList.add("input-error");
        isValid = false;
    }
    else if (inputPassword !== inputConfirmPassword) {
        confirmPasswordError.textContent = "The password and confirm password must be same.";
        password.classList.add("input-error");
        confirmPassword.classList.add("input-error");
        isValid = false;
    }

    if (isValid) {
        try {
            const response = await
                fetch("http://localhost:5000/signup", {
                    method: "post",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        fullname: fullname,
                        email: inputEmail,
                        password: inputPassword
                    })
                });
            const data = await response.json();
            if (response.status === 409) {
                emailError.textContent = data.message;
                email.classList.add("input-error");
            } else if (response.status === 201) {
                window.location.href = "../html/login.html";
            } else {
                alert(data.message || "something went wrong");
            }

        }
        catch (error) {
            alert("unable to connect. Please try again.")
        }
    }

})
