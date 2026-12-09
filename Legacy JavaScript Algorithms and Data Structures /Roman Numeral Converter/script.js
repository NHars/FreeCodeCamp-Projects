document.getElementById('convert-btn').addEventListener('click', function () {
  const numberInput = document.getElementById('number');
  const outputDiv = document.getElementById('output');

  const decimalNumber = parseInt(numberInput.value, 10);

if (isNaN(decimalNumber)) {
    outputDiv.textContent = 'Please enter a valid number';
    outputDiv.classList.remove('hidden');
    return;
  }

  if (decimalNumber <= 0) {
    outputDiv.textContent = 'Please enter a number greater than or equal to 1';
    outputDiv.classList.remove('hidden');
    return;
  }

  if (decimalNumber > 3999) {
    outputDiv.textContent = 'Please enter a number less than or equal to 3999';
    outputDiv.classList.remove('hidden');
    return;
  }

  const romanNumeral = convertToRoman(decimalNumber);

  outputDiv.textContent = romanNumeral;
  outputDiv.classList.remove('hidden');
});

function convertToRoman(num) {
  const romanNumerals = [
    ["M", 1000],
    ["CM", 900],
    ["D", 500],
    ["CD", 400],
    ["C", 100],
    ["XC", 90],
    ["L", 50],
    ["XL", 40],
    ["X", 10],
    ["IX", 9],
    ["V", 5],
    ["IV", 4],
    ["I", 1]
  ];

  let roman = "";

  for (const [symbol, value] of romanNumerals) {
    while (num >= value) {
      roman += symbol;
      num -= value;
    }
  }

  return roman;
}