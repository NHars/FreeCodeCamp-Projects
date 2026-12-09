const userInput = document.getElementById('user-input');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDiv = document.getElementById('results-div');

const checkValidNumber = input => {
  if (input === "") {
    alert('Please provide a phone number');
    return;
  }
  const phoneRegex = /^1?[-\s]?(\(\d{3}\)|\d{3})[-\s]?\d{3}[-\s]?\d{4}$/;

      if (phoneRegex.test(input)) {
        return `Valid US number: ${input}`;
      } else {
        return `Invalid US number: ${input}`;
      }
};

    checkBtn.addEventListener('click', () => {
      const input = userInput.value.trim();
      const result = checkValidNumber(input);

      if (result !== null) {
        resultsDiv.innerHTML = `<p>${result}</p>`;
      }
    });

    clearBtn.addEventListener('click', () => {
      userInput.value = "";
      resultsDiv.innerHTML = "";
    });
