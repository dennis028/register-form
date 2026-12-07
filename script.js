const emailInput = document.querySelector('#email');
const emailError = document.querySelector('#email-error');

const telefoneInput = document.querySelector('#telefone');
const telefoneError = document.querySelector('#telefone-error');

const cpfInput = document.querySelector('#cpf');
const cpfError = document.querySelector('#cpf-error');

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function atualizarMensagemErroEmail(input, errorElement, isValid, message) {
    const valor = input.value.trim();

    if (valor === '') {
        errorElement.classList.remove('show', 'invalidError', 'validError');
        return;
    }

    errorElement.textContent = message;

    if (isValid) {
        errorElement.classList.remove('show', 'invalidError');
    } else {
        errorElement.classList.add('show', 'invalidError');
        errorElement.classList.remove('validError');
    }
}

function validarCPF(valor) {
    const cpf = valor.replace(/\D/g, '');

    if (cpf.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i), 10) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(9), 10)) return false;

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i), 10) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(10), 10)) return false;

    return true;
}

emailInput.addEventListener('input', () => {
    const emailIsValid = emailRegex.test(emailInput.value.trim());
    atualizarMensagemErroEmail(emailInput, emailError, emailIsValid, 'Insira seu e-mail válido');
});

telefoneInput.addEventListener('input', () => {
    let digitos = telefoneInput.value.replace(/\D/g, '').slice(0, 11);
    if (digitos.length > 6) {
        digitos = digitos.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    } else if (digitos.length > 2) {
        digitos = digitos.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    } else if (digitos.length > 0) {
        digitos = digitos.replace(/^(\d{0,2})/, '($1');
    }
    telefoneInput.value = digitos;

    const atualTelefone = telefoneInput.value.replace(/\D/g, '');

    atualizarMensagemErroEmail(telefoneInput, telefoneError, atualTelefone.length === 11, 'Insira um telefone válido');
});

cpfInput.addEventListener('input', () => {
    let digitos = cpfInput.value.replace(/\D/g, '').slice(0, 11);
    if (digitos.length > 9) {
        digitos = digitos.replace(/^(\d{3})(\d{3})(\d{3})(\d{0,2})/, '$1.$2.$3-$4');
    } else if (digitos.length > 6) {
        digitos = digitos.replace(/^(\d{3})(\d{3})(\d{0,3})/, '$1.$2.$3');
    } else if (digitos.length > 3) {
        digitos = digitos.replace(/^(\d{3})(\d{0,3})/, '$1.$2');
    }
    cpfInput.value = digitos;

    const cpfIsValid = validarCPF(cpfInput.value);

    atualizarMensagemErroEmail(cpfInput, cpfError, cpfIsValid, 'Insira um CPF válido');
});