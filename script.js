const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const symbols = document.getElementById("symbols");
const numbers = document.getElementById("numbers");
const input = document.getElementById("password-container");
const generate = document.getElementById("generate");
const passwordLength = document.getElementById("password-length");

function generateRandomPasswordString(settings) {
    let passwordString = "";

    if (settings.uppercase) {
        passwordString += "ABCDEFGHIJKLMNOPQRSTWXYZ";
    }

    if (settings.lowercase) {
        passwordString += "abcdefghijklmnopqrstuvwxyz";
    }

    if (settings.numbers) {
        passwordString += "0123456789";
    }

    if (settings.symbols) {
        passwordString += "@!#$%^&*-+";
    }

    return passwordString;
}

function generateRandomPassword(passwordSettings) {
    const settings = passwordSettings();
    const passString = generateRandomPasswordString(settings);
    let password = "";
    const length = settings.length;

    if (!passString) {
        return password;
    }

    for (let i = 0; i < length; i++) {
        const current = Math.floor(Math.random() * (passString.length - 1));
        password += passString[current];
    }

    return password;
}

function getPasswordSettings() {
    let passwordSettings = {
        uppercase: uppercase.checked,
        lowercase: lowercase.checked,
        symbols: symbols.checked,
        numbers: numbers.checked,
        length: passwordLength.value
    };

    return passwordSettings;
}

const password = generateRandomPassword(getPasswordSettings);
input.value = password;

generate.addEventListener("click", () => {
    const password = generateRandomPassword(getPasswordSettings);
    input.value = password;
});

passwordLength.addEventListener("change", (event) => {
    const currentLength = document.getElementById("Current-Length");
    currentLength.innerText = event.target.value;
});
