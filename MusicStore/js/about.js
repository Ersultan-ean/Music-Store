// R4: Validate the demo consultation, show inline messages and clear it on success.
const consultationForm = document.querySelector("#consultation-form");
const consultationStatus = document.querySelector("#consultation-status");
const consultationFields = consultationForm.querySelectorAll("input, select, textarea");

const requiredMessages = {
    name: "Please enter your name.",
    email: "Please enter your email.",
    instrument: "Please choose a musical instrument.",
    date: "Please choose a consultation date.",
    message: "Please enter a message."
};

const consultationDate = document.querySelector("#consultation-date");
const consultationMessage = document.querySelector("#consultation-message");
const messageCount = document.querySelector("#message-count");

function updateDateMinimum() {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    consultationDate.min = today.getFullYear() + "-" + month + "-" + day;
}

function updateMessageCount() {
    messageCount.textContent = consultationMessage.value.length + " / " + consultationMessage.maxLength;
}

function isValidName(name) {
    const alphabet = "abcdefghijklmnopqrstuvwxyzабвгдеёжзийклмнопрстуфхцчшщъыьэюяәғқңөұүһі";
    const separators = " '’‐‑-";
    let letterCount = 0;

    for (const character of name.toLowerCase()) {
        if (alphabet.includes(character)) {
            letterCount++;
        } else if (!separators.includes(character)) {
            return false;
        }
    }

    return letterCount >= 2;
}

function messageFor(field) {
    const value = field.value.trim();
    if (value === "") {
        return requiredMessages[field.name];
    }
    if (field.name === "name" && !isValidName(field.value)) {
        return "Use at least two English, Russian or Kazakh letters. Spaces, hyphens and apostrophes are allowed.";
    }
    if (field.validity.typeMismatch) {
        return "Enter an email like name@mail.kz.";
    }
    if (field === consultationDate && field.validity.rangeUnderflow) {
        return "Choose today or a later date.";
    }
    if (field === consultationMessage && field.value.length > field.maxLength) {
        return "Keep your message to 300 characters.";
    }
    return "";
}

function showError(field, message) {
    const error = document.querySelector("#" + field.id + "-error");
    error.textContent = message;
    const hasError = message !== "";
    field.classList.toggle("invalid", hasError);
    field.setAttribute("aria-invalid", hasError);
}

function validateField(event) {
    const field = event.currentTarget;
    showError(field, messageFor(field));
}

function updateField(event) {
    const field = event.currentTarget;
    consultationStatus.textContent = "";
    if (field.classList.contains("invalid")) {
        showError(field, messageFor(field));
    }
}

for (const field of consultationFields) {
    field.addEventListener("blur", validateField);
    field.addEventListener("input", updateField);
}

function validateForm(event) {
    event.preventDefault();
    updateDateMinimum();
    consultationStatus.textContent = "";
    let firstInvalid = null;

    for (const field of consultationFields) {
        const message = messageFor(field);
        showError(field, message);
        if (message !== "" && firstInvalid === null) {
            firstInvalid = field;
        }
    }

    if (firstInvalid !== null) {
        firstInvalid.focus();
        return;
    }

    const data = new FormData(consultationForm);
    consultationStatus.textContent = "Thanks, " + data.get("name").trim() +
        ". Your demo consultation is booked.";
    consultationForm.reset();
    updateMessageCount();
}

consultationForm.addEventListener("submit", validateForm);

consultationDate.addEventListener("focus", updateDateMinimum);
consultationMessage.addEventListener("input", updateMessageCount);
updateDateMinimum();
