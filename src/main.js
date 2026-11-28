let showScoreHome = document.getElementById("score-home");
let showScoreGuest = document.getElementById("score-guest");

let totalScoreHome = 0;
let totalScoreGuest = 0;

function highScore() {
    if (totalScoreGuest > totalScoreHome) {
        showScoreGuest.classList.add("highlight") ;
        showScoreHome.classList.remove("highlight") ;
    } else if ( totalScoreHome > totalScoreGuest ) {
        showScoreHome.classList.add("highlight") ;
        showScoreGuest.classList.remove("highlight") ;
    } else {
        showScoreHome.classList.remove("highlight");
        showScoreGuest.classList.remove("highlight");
    }
}

function increasePlusOne() {
    totalScoreHome += 1;
    showScoreHome.textContent = totalScoreHome;
    highScore();
}

function increasePlusTwo() {
    totalScoreHome += 2;
    showScoreHome.textContent = totalScoreHome;
    highScore();
}

function increasePlusThree() {
    totalScoreHome += 3;
    showScoreHome.textContent = totalScoreHome;
    highScore();
}

function increasePlusOneGuest() {
    totalScoreGuest += 1;
    showScoreGuest.textContent = totalScoreGuest;
    highScore();
}

function increasePlusTwoGuest() {
    totalScoreGuest += 2;
    showScoreGuest.textContent = totalScoreGuest;
    highScore();
}

function increasePlusThreeGuest() {
    totalScoreGuest += 3;
    showScoreGuest.textContent = totalScoreGuest;
    highScore();
}

function startNewGame() {
    totalScoreHome = 0;
    totalScoreGuest = 0;

    showScoreHome.textContent = 0;
    showScoreGuest.textContent = 0;

    showScoreHome.classList.remove("highlight");
    showScoreGuest.classList.remove("highlight");
}

document
    .getElementById("home-plus-one")
    .addEventListener("click", increasePlusOne);

document
    .getElementById("home-plus-two")
    .addEventListener("click", increasePlusTwo);

document
    .getElementById("home-plus-three")
    .addEventListener("click", increasePlusThree);

document
    .getElementById("guest-plus-one")
    .addEventListener("click", increasePlusOneGuest);

document
    .getElementById("guest-plus-two")
    .addEventListener("click", increasePlusTwoGuest);

document
    .getElementById("guest-plus-three")
    .addEventListener("click", increasePlusThreeGuest);

document
    .getElementById("new-game")
    .addEventListener("click", startNewGame);