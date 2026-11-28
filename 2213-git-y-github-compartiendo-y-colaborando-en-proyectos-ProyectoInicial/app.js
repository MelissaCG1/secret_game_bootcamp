let secretNumber = 0;
let attempts = 0;
let drawnNumbers = [];
let maxNumber = 50;

console.log(secretNumber);

function setElementText(element, text) {
    let htmlElement = document.querySelector(element);
    htmlElement.innerHTML = text;
    return;
}

function checkGuess() {
    let userGuess = parseInt(document.getElementById('userGuess').value);
    
    if (userGuess === secretNumber) {
        setElementText('p',`You guessed the secret number in ${attempts} ${(attempts === 1) ? 'attempt' : 'attempts'}!`);
        document.getElementById('restart').removeAttribute('disabled');
    } else {
        //The guess was incorrect.
        if (userGuess > secretNumber) {
            setElementText('p','The secret number is lower than your guess.');
        } else {
            setElementText('p','The secret number is higher than your guess.');
        }
        attempts++;
        clearInput();
    }
    return;
}

function clearInput() {
    document.querySelector('#userGuess').value = '';
}

function generateSecretNumber() {
    let generatedNumber =  Math.floor(Math.random()*maxNumber)+1;

    console.log(generatedNumber);
    console.log(drawnNumbers);
    //Check whether all possible numbers have been drawn
    if (drawnNumbers.length == maxNumber) {
        setElementText('p','All possible numbers have already been drawn.');
    } else {
        //Check whether the generated number is already in the list
        if (drawnNumbers.includes(generatedNumber)) {
            return generateSecretNumber();
        } else {
            drawnNumbers.push(generatedNumber);
            return generatedNumber;
        }
    }
}

function initializeGame() {
    setElementText('h1','Secret Number Game!');
    setElementText('p',`Enter a number from 1 to ${maxNumber}.`);
    secretNumber = generateSecretNumber();
    attempts = 1;
}

function restartGame() {
    //Clear the input
    clearInput();
    //Display the range of numbers
    //Generate a random number
    //Reset the attempt count
    initializeGame();
    //Disable the restart button
    document.querySelector('#restart').setAttribute('disabled','true');
    
}

initializeGame();