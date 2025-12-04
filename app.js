const passwordInput = document.getElementById("passwordInput");
const barFill = document.getElementById("barFill");
const strengthText = document.getElementById("strengthText");
const suggestionsBox = document.getElementById("suggestions");
const suggestedBox = document.getElementById("suggestedBox");
const copyBtn = document.getElementById("copyBtn");

passwordInput.addEventListener("input", () => {
    const pass = passwordInput.value;
    checkStrength(pass);
    suggestBetterPassword(pass);
});

function checkStrength(password) {
    let score = 0;
    let tips = [];

    if (password.length >= 8) score++; else tips.push("Use at least 8 characters.");
    if (/[0-9]/.test(password)) score++; else tips.push("Add a number.");
    if (/[A-Z]/.test(password)) score++; else tips.push("Add an uppercase letter.");
    if (/[^A-Za-z0-9]/.test(password)) score++; else tips.push("Include a special character.");

    updateBar(score);
    showTips(tips);
}

function updateBar(score) {
    let width = "0%";
    let color = "red";
    let text = "Weak";

    if (score === 1) width = "25%";
    if (score === 2) { width = "50%"; color = "orange"; text = "Moderate"; }
    if (score === 3) { width = "75%"; color = "gold"; text = "Good"; }
    if (score === 4) { width = "100%"; color = "green"; text = "Strong"; }

    barFill.style.width = width;
    barFill.style.background = color;
    strengthText.textContent = text;
}

function showTips(tips) {
    if (tips.length === 0) {
        suggestionsBox.textContent = "Your password is strong.";
        return;
    }
    suggestionsBox.innerHTML = tips.map(t => "• " + t).join("<br>");
}

function suggestBetterPassword(pass) {
    if (pass.length === 0) {
        suggestedBox.textContent = "Type a password to get a strong suggestion.";
        return;
    }

    let suggested = pass;

    if (!/[0-9]/.test(suggested)) suggested += Math.floor(Math.random() * 90 + 10);
    if (!/[A-Z]/.test(suggested)) suggested = "A" + suggested;
    if (!/[^A-Za-z0-9]/.test(suggested)) {
        const symbols = "!@#$%^&*?";
        suggested += symbols[Math.floor(Math.random() * symbols.length)];
    }
    if (suggested.length < 10) suggested += "Xy";

    suggestedBox.textContent = suggested;
}

copyBtn.addEventListener("click", () => {
    const text = suggestedBox.textContent;

    navigator.clipboard.writeText(text).then(() => {
        copyBtn.textContent = "Copied!";
        setTimeout(() => copyBtn.textContent = "Copy Suggested Password", 1200);
    });
});
