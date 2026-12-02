// Tabs: show the linked instrument or restore the saved selection.
const instrumentTabs = Array.from(document.querySelectorAll(".instrument-tab"));
const instrumentPanels = document.querySelectorAll(".instrument-panel");

function selectInstrument() {
    const fragment = window.location.hash;
    let saved;
    try {
        saved = localStorage.getItem("tempo-instrument");
    } catch (error) {
        saved = null;
    }
    const linkedTab = instrumentTabs.find((tab) => tab.hash === fragment);
    const savedTab = instrumentTabs.find((tab) => tab.hash === saved);
    let selectedTab = instrumentTabs[0];

    if (linkedTab) {
        selectedTab = linkedTab;
    } else if (savedTab) {
        selectedTab = savedTab;
    }

    for (const tab of instrumentTabs) {
        if (tab === selectedTab) {
            tab.setAttribute("aria-current", "true");
        } else {
            tab.removeAttribute("aria-current");
        }
    }

    for (const panel of instrumentPanels) {
        panel.classList.toggle("is-hidden", "#" + panel.id !== selectedTab.hash);
    }

    try {
        localStorage.setItem("tempo-instrument", selectedTab.hash);
    } catch (error) {
        return;
    }
}

window.addEventListener("hashchange", selectInstrument);
selectInstrument();

// Accordion: open a lesson and close the previously opened lesson.
const lessonButtons = document.querySelectorAll(".lesson-toggle");

function toggleLesson(event) {
    const clicked = event.currentTarget;
    const shouldOpen = clicked.getAttribute("aria-expanded") === "false";

    for (const button of lessonButtons) {
        const isOpen = button === clicked && shouldOpen;
        const lesson = document.getElementById(button.getAttribute("aria-controls"));
        lesson.classList.toggle("is-open", isOpen);
        button.setAttribute("aria-expanded", isOpen);
    }
}

for (const button of lessonButtons) {
    button.addEventListener("click", toggleLesson);
}

// Practice Timer: run one countdown and let the visitor pause or reset it.
const practiceDuration = document.querySelector("#practice-duration");
const practiceTime = document.querySelector("#practice-time");
const practiceStatus = document.querySelector("#practice-status");
const practiceStart = document.querySelector("#practice-start");
const practicePause = document.querySelector("#practice-pause");
let remainingSeconds = Number(practiceDuration.value) * 60;
let practiceInterval = null;

function showPracticeTime() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    practiceTime.textContent = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

function pausePractice() {
    clearInterval(practiceInterval);
    practiceInterval = null;
    practiceStart.disabled = false;
    practicePause.disabled = true;
}

function resetPractice() {
    pausePractice();
    remainingSeconds = Number(practiceDuration.value) * 60;
    practiceStatus.textContent = "";
    showPracticeTime();
}

function countPracticeSecond() {
    remainingSeconds--;
    showPracticeTime();

    if (remainingSeconds === 0) {
        pausePractice();
        practiceStatus.textContent = "Practice completed!";
    }
}

function startPractice() {
    if (practiceInterval !== null) {
        return;
    }
    if (remainingSeconds === 0) {
        resetPractice();
    }

    practiceInterval = setInterval(countPracticeSecond, 1000);
    practiceStart.disabled = true;
    practicePause.disabled = false;
}

practiceStart.addEventListener("click", startPractice);
practicePause.addEventListener("click", pausePractice);
document.querySelector("#practice-reset").addEventListener("click", resetPractice);
practiceDuration.addEventListener("change", resetPractice);
resetPractice();
