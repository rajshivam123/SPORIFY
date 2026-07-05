/* ==========================================
   SPORIFY Configuration
========================================== */

const CONFIG = {

    CLIENT_ID: "1f676f1fe0da46a981ab3d3d7b298b62",

    REDIRECT_URI: "http://127.0.0.1:5500/index.html",

    AUTH_ENDPOINT: "https://accounts.spotify.com/authorize",

    RESPONSE_TYPE: "code",

    SCOPES: [
        "user-read-private",
        "user-read-email",
        "user-top-read",
        "user-read-playback-state",
        "user-modify-playback-state"
    ]

};