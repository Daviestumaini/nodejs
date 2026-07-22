// First run: npm install generate-password

const generator = require('generate-password');

function createPassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    excludeSimilarCharacters: true,
  });

  console.log(password);
  return password;
}

createPassword();