/* ==========================================
   SPORIFY v0.4
   UI Generator
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadFeaturedAlbums();
    loadRecentSongs();
    loadPopularArtists();

});

/* ===========================
   Featured Albums
=========================== */

function loadFeaturedAlbums() {

    const container = document.getElementById("featuredAlbums");

    if (!container) return;

    container.innerHTML = "";

    featuredAlbums.forEach(album => {

        container.innerHTML += `

        <div class="music-card">

            <img src="${album.cover}" alt="${album.title}">

            <div class="card-info">

                <h3>${album.title}</h3>

                <p>${album.artist}</p>

            </div>

        </div>

        `;

    });

}

/* ===========================
   Recently Played
=========================== */

function loadRecentSongs() {

    const container = document.getElementById("recentSongs");

    if (!container) return;

    container.innerHTML = "";

    recentSongs.forEach(song => {

        container.innerHTML += `

        <div class="music-card">

            <img src="${song.cover}" alt="${song.title}">

            <div class="card-info">

                <h3>${song.title}</h3>

                <p>${song.artist}</p>

            </div>

        </div>

        `;

    });

}

/* ===========================
   Popular Artists
=========================== */

function loadPopularArtists() {

    const container = document.getElementById("popularArtists");

    if (!container) return;

    container.innerHTML = "";

    popularArtists.forEach(artist => {

        container.innerHTML += `

        <div class="artist-card">

            <img src="${artist.image}" alt="${artist.name}">

            <h3>${artist.name}</h3>

            <p>${artist.role}</p>

        </div>

        `;

    });

}