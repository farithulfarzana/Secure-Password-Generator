// DOM Elements
const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthValEl = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');

// Character sets
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

// Update length display value when slider moves
lengthEl.addEventListener('input', (e) => {
    lengthValEl.innerText = e.target.value;
});

// Generate password event
generateEl.addEventListener('click', () => {
    const length = +lengthEl.value; // convert to number
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    resultEl.innerText = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
});

// Generate password function
function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';
    let allowedChars = '';

    if (lower) allowedChars += lowerChars;
    if (upper) allowedChars += upperChars;
    if (number) allowedChars += numberChars;
    if (symbol) allowedChars += symbolChars;

    // Handle case where no checkboxes are selected
    if (allowedChars.length === 0) {
        return 'Select an option!';
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        generatedPassword += allowedChars[randomIndex];
    }

    return generatedPassword;
}

// Copy to clipboard
clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;
    if (!password || password === 'Select an option!') return;

    navigator.clipboard.writeText(password).then(() => {
        const originalText = clipboardEl.innerText;
        clipboardEl.innerText = 'Copied!';
        setTimeout(() => {
            clipboardEl.innerText = originalText;
        }, 2000);
    });
});