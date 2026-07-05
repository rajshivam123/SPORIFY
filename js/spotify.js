/* ==========================================
   SPORIFY Spotify Login
========================================== */

function loginWithSpotify() {

    const authURL =
        CONFIG.AUTH_ENDPOINT +
        "?client_id=" + CONFIG.CLIENT_ID +
        "&response_type=" + CONFIG.RESPONSE_TYPE +
        "&redirect_uri=" + encodeURIComponent(CONFIG.REDIRECT_URI) +
        "&scope=" + encodeURIComponent(CONFIG.SCOPES.join(" "));

    window.location.href = authURL;

}

console.log("✅ Spotify Engine Loaded");