const userInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const resultArea = document.getElementById("result");

const checkForPalindrome = (input) => {
const originalInput = input; // Store for later output

  if (input === "") {
    alert("Please input a value");
    return;
  }
  
  resultArea.replaceChildren()
  
  const lowerCaseStr = input.replace(/[^A-Za-z0-9]/gi, '').toLowerCase();
  let resultMsg = `${originalInput} ${
    lowerCaseStr === [...lowerCaseStr].reverse().join('') ? 'is' : 'is not'
  } a palindrome.`;

  const pTag = document.createElement('p');
  pTag.className = 'user-input';
  pTag.innerText = resultMsg;
  resultArea.appendChild(pTag);

  
};

checkBtn.addEventListener('click', () => {
  checkForPalindrome(userInput.value);
  userInput.value = '';
});

userInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    checkForPalindrome(userInput.value);
    userInput.value = '';
  }
});
