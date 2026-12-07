const emailInput = document.querySelector('#email');
const emailError = document.querySelector('#email-error');

emailInput.addEventListener("input", () => {
    const emailValue = emailInput.value;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const emailIsValid = emailRegex.test(emailValue);

    if (emailIsValid) {
        emailError.classList.add('validError');
        emailError.classList.remove('invalidError');
    } else {
        emailError.classList.add('invalidError');
        emailError.classList.remove('validError');
    }
})

