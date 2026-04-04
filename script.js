let input = "";
const screen = document.getElementById('screen');
const vaultPage = document.getElementById('vault-page');
const insidePage = document.getElementById('inside-page');

const PIN_LENGTH = 6;
const CORRECT_PIN = "030526"; 

function press(num) {
    if(input.length < PIN_LENGTH) {
        input += num;
        updateDisplay();
    }
}

function updateDisplay() {
    let dots = "";
    for(let i=0; i<PIN_LENGTH; i++) {
        dots += (i < input.length) ? "♥ " : "_ ";
    }
    screen.innerText = dots.trim();
}

function clearScreen() {
    input = "";
    updateDisplay();
    screen.style.color = "var(--accent-purple)";
}

function unlock() {
    if(input === CORRECT_PIN) {
        screen.style.color = "#70e000";
        screen.innerText = "OPENING";
        
        // Waits a second for the "Opening" animation
        setTimeout(() => {
            vaultPage.classList.add('hidden');
            insidePage.classList.remove('hidden');
        }, 800);
    } else {
        screen.style.color = "#ff4d6d";
        screen.innerText = "ERROR";
        setTimeout(clearScreen, 1000);
    }
}

function lockVault() {
    insidePage.classList.add('hidden');
    vaultPage.classList.remove('hidden');
    clearScreen();
}

const letterPage = document.getElementById('letter-page');

function openLetter() {
    // Hide the vault contents
    document.getElementById('inside-page').classList.add('hidden');
    // Shows full-screen letter
    const letterPage = document.getElementById('letter-page');
    letterPage.classList.remove('hidden');
    
}

function closeLetter() {
    const letterPage = document.getElementById('letter-page');
    const insidePage = document.getElementById('inside-page');
    
    // Hides the letter
    letterPage.classList.add('hidden');
    
    // Makes sure that the inside page (the heart/welcome screen) stays visible
    insidePage.classList.remove('hidden');
}

function lockVault() {
    // Reset everything back to the PIN screen
    document.getElementById('inside-page').classList.add('hidden');
    document.getElementById('vault-page').classList.remove('hidden');
    input = ""; // Clear the pin
    updateDisplay();
}

function closeLetter() {
    const letterPage = document.getElementById('letter-page');
    const gifOverlay = document.getElementById('gif-overlay');
    const insidePage = document.getElementById('inside-page');

    // 1. Hides the letter immediately
    letterPage.classList.add('hidden');

    // 2. Shows the GIF overlay
    gifOverlay.classList.remove('hidden');

    // 3. After 3 seconds, hides the GIF and go back to the heart screen
    setTimeout(() => {
        gifOverlay.classList.add('hidden');
        insidePage.classList.remove('hidden');
    }, 5000); 
}