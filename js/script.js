/* ==========================================
   SPORIFY v0.3
   Main JavaScript
========================================== */

console.clear();

console.log("%c🎵 SPORIFY", "color:#1ED760;font-size:24px;font-weight:bold;");
console.log("%cVersion : v0.3", "color:white;font-size:14px;");
console.log("%cStatus  : Premium Homepage Loaded", "color:#1ED760;font-size:14px;");

const playNowButton = document.querySelector(".play-now");

if (playNowButton) {

    playNowButton.addEventListener("click", () => {

        alert("🎵 Welcome to SPORIFY!\n\nThe music engine will be added in v0.5.");

    });

}

const browseButton = document.querySelector(".browse");

if (browseButton) {

    browseButton.addEventListener("click", () => {

        alert("🎧 Browse feature coming in v0.4!");

    });

}

const profileButton = document.querySelector(".profile");

if (profileButton) {

    profileButton.addEventListener("click", () => {

        alert("👤 User Profile\n\nRJ");

    });

}