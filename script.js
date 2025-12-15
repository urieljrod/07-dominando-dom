let generateBtn = document.getElementById('generate');
let passwordField = document.getElementById('password');
let copyBtn = document.getElementById('copy');

generateBtn.addEventListener('click', function () {
  let length = parseInt(document.getElementById('length').value);
  let useUpper = document.getElementById('uppercase').checked;
  let useLower = document.getElementById('lowercase').checked;
  let useNumbers = document.getElementById('numbers').checked;
  let useSymbols = document.getElementById('symbols').checked;

  let chars = '';

  if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (useLower) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (useNumbers) chars += '0123456789';
  if (useSymbols) chars += '!@#$%^&*()_+-={}[]<>?';

  if (chars === '') {
    passwordField.value = 'Selecciona al menos una opción';
    return;
  }

  let password = '';

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  passwordField.value = password;
});

copyBtn.addEventListener('click', function () {
  passwordField.select();
  document.execCommand('copy');
});
