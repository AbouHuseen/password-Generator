const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copy-btn ");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const uppercaseCheck = document.getElementById("Uppercase");
const lowercaseCheck = document.getElementById("Lowercase");
const numbersCheck = document.getElementById("Numbers");
const symbolsCheck = document.getElementById("Symbols");
const generateBtn = document.getElementById("generate-btn");
const strengthLabel = document.getElementById("strength-label");
const strengthBar = document.querySelector(".strength-bar");

const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

lengthInput.addEventListener("input", () => {
  lengthValue.textContent = lengthInput.value;
  generatePassword();
});

function generatePassword() {
  let availableChars = "";

  if (uppercaseCheck.checked) availableChars += uppercaseChars;
  if (lowercaseCheck.checked) availableChars += lowercaseChars;
  if (numbersCheck.checked) availableChars += numberChars;
  if (symbolsCheck.checked) availableChars += symbolChars;

  if (availableChars === "") {
    passwordInput.value = "";
    updateStrength(0);
    return;
  }

  let generatedPassword = "";
  const passwordLength = parseInt(lengthInput.value);

  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * availableChars.length);
    generatedPassword += availableChars[randomIndex];
  }

  passwordInput.value = generatedPassword;
  checkPasswordStrength(generatedPassword);
}

function checkPasswordStrength(password) {
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 14) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  updateStrength(score);
}

function updateStrength(score) {
  if (score <= 2) {
    strengthLabel.textContent = "Weak";
    strengthLabel.style.color = "#ff4757";
    strengthBar.style.width = "33%";
    strengthBar.style.backgroundColor = "#ff4757";
  } else if (score <= 4) {
    strengthLabel.textContent = "Medium";
    strengthLabel.style.color = "#ffa502";
    strengthBar.style.width = "66%";
    strengthBar.style.backgroundColor = "#ffa502";
  } else {
    strengthLabel.textContent = "Strong";
    strengthLabel.style.color = "#2ed573";
    strengthBar.style.width = "100%";
    strengthBar.style.backgroundColor = "#2ed573";
  }
}

copyBtn.addEventListener("click", () => {
  const password = passwordInput.value;
  if (!password) return;

  navigator.clipboard.writeText(password).then(() => {
    copyBtn.className = "fas fa-check";
    copyBtn.style.color = "#2ed573";

    setTimeout(() => {
      copyBtn.className = "far fa-copy";
      copyBtn.style.color = "#a0aec0";
    }, 2000);
  });
});

generateBtn.addEventListener("click", generatePassword);

generatePassword();
