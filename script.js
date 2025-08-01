document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const passwordDisplay = document.getElementById('password-display');
    const lengthInput = document.getElementById('length');
    const lengthValue = document.getElementById('length-value');
    const uppercaseInput = document.getElementById('uppercase');
    const lowercaseInput = document.getElementById('lowercase');
    const numbersInput = document.getElementById('numbers');
    const symbolsInput = document.getElementById('symbols');
    const generateButton = document.getElementById('generate-button');
    const copyButton = document.getElementById('copy-button');
    const strengthRadios = document.querySelectorAll('input[name="strength"]');
    const customizationInputs = [lengthInput, uppercaseInput, lowercaseInput, numbersInput, symbolsInput];

    // Preset Profiles
    const strengthProfiles = {
        weak:       { length: 8,  uppercase: true, lowercase: true, numbers: false, symbols: false },
        medium:     { length: 12, uppercase: true, lowercase: true, numbers: true,  symbols: false },
        strong:     { length: 16, uppercase: true, lowercase: true, numbers: true,  symbols: true },
        veryStrong: { length: 24, uppercase: true, lowercase: true, numbers: true,  symbols: true }
    };

    const charSets = {
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        numbers: '0123456789',
        symbols: '!@#$%^&*()_+[]{}|;:,.<>?'
    };

    // --- Event Listeners ---
    strengthRadios.forEach(radio => radio.addEventListener('change', applyProfileAndGenerate));
    generateButton.addEventListener('click', generatePassword);

    // Add listeners for all customization controls
    customizationInputs.forEach(input => {
        const eventType = input.type === 'range' ? 'input' : 'change';
        input.addEventListener(eventType, handleCustomization);
    });
    
    copyButton.addEventListener('click', () => {
        if (!passwordDisplay.textContent || passwordDisplay.textContent === "Select options") return;
        navigator.clipboard.writeText(passwordDisplay.textContent).then(() => {
            copyButton.textContent = '✅';
            setTimeout(() => { copyButton.textContent = '📋'; }, 1500);
        });
    });

    // --- Core Functions ---
    function applyProfileAndGenerate(event) {
        const profile = strengthProfiles[event.target.value];
        lengthInput.value = profile.length;
        lengthValue.textContent = profile.length;
        uppercaseInput.checked = profile.uppercase;
        lowercaseInput.checked = profile.lowercase;
        numbersInput.checked = profile.numbers;
        symbolsInput.checked = profile.symbols;
        generatePassword();
    }
    
    function handleCustomization() {
        // When user customizes, de-select the preset radio button
        strengthRadios.forEach(radio => radio.checked = false);
        // Update the length display in real-time
        if (this.id === 'length') {
            lengthValue.textContent = this.value;
        }
        generatePassword();
    }

    function generatePassword() {
        const length = parseInt(lengthInput.value);
        let characterPool = '';
        let guaranteedChars = [];
        let password = '';

        if (uppercaseInput.checked) { characterPool += charSets.uppercase; guaranteedChars.push(getRandomChar(charSets.uppercase)); }
        if (lowercaseInput.checked) { characterPool += charSets.lowercase; guaranteedChars.push(getRandomChar(charSets.lowercase)); }
        if (numbersInput.checked) { characterPool += charSets.numbers; guaranteedChars.push(getRandomChar(charSets.numbers)); }
        if (symbolsInput.checked) { characterPool += charSets.symbols; guaranteedChars.push(getRandomChar(charSets.symbols)); }
        
        if (characterPool === '') {
            passwordDisplay.textContent = 'Select options';
            return;
        }

        const remainingLength = length - guaranteedChars.length;
        for (let i = 0; i < remainingLength; i++) {
            password += getRandomChar(characterPool);
        }

        password = (password + guaranteedChars.join('')).split('').sort(() => 0.5 - Math.random()).join('');
        passwordDisplay.textContent = password;
    }

    function getRandomChar(charSet) {
        return charSet[Math.floor(Math.random() * charSet.length)];
    }

    // --- Initial Setup ---
    function initialize() {
        document.querySelector('input[name="strength"]:checked').dispatchEvent(new Event('change'));
    }

    initialize();
});