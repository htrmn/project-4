const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const albumPrevious = document.querySelector("#album-previous");
const albumNext = document.querySelector("#album-next");
const albumDots = document.querySelectorAll(".carousel-dot");

if (albumPrevious && albumNext && albumDots.length) {
  const albums = [
    {
      week: "[12/14/26 - 12/21/26]",
      title: "Cold Visions [2024]",
      artist: "Bladee",
      image: "images/cold_visions.jpg",
      genre: "Rage, Trap, Experimental Hip-Hop, Cloud Rap",
      reason: "Bladee isn’t new to exploring themes such as existentialism, addiction, spirituality, and depression in his works. Cold Visions however takes all these themes and turns them up to 11. The heavy and chaotic production with the constant ad-libs flood the busy soundscape of this album, and makes this listening experience feel like a culmination of everything that Bladee has been building up in his entire discography. A few standout songs for me are “END OF THE ROAD BOYZ”, “DON’T DO DRUGZ”, and “FALSE”. These 3 songs showcase the variety of sounds that this album has to offer, while still retaining the unmistakable sound that Bladee is known for. If this is your first time listening to Bladee, it might be a bit much, but when I was introduced to this album when it first dropped back in April 2024, I fell in love instantly.",
      label: "this week's album"
    },
    {
      week: "[12/7/26 - 12/14/26]",
      title: "Unmusique [2025]",
      artist: "Lucy Bedroque",
      image: "images/unmusique.jpg",
      genre: "Rage, Digicore, Experimental Hip-Hop, EDM",
      reason: "Lucy Bedroque’s heavenly local layering and underrated rapping prowess are put on full display in this incredible album. Songs like “Ultraviolet” and “Ouija” are loud, bumping, and unapologetically distorted. Other songs like “Yes, You May” and “Made In Italy” show off Lucy’s range as an artist and his incredible singing voice. Having gone to a Lucy Bedroque concert recently, the experience only further solidified Lucy as one of my favorite artists. I believe there is a song here for any rap or r&b fan as this album blurs the lines between genres. Whether you are looking for loud bangers, silky smooth vocals, or atmospheric and droning songs, Unmusique delivers in spades.",
      label: "last week's album"
    },
    {
      week: "[11/30/26 - 12/7/26]",
      title: "Pretti [2024]",
      artist: "Prettifun",
      image: "images/pretti.jpg",
      genre: "Rage, Trap, Hyperpop, Digicore",
      reason: "Pretti is largely self produced by Prettifun. Reflecting the bright and colorful album cover art, this album has lots of sugary production and sounds like if a video game were translated to an album. Prettifun’s recognizable high pitched vocals pair perfectly with his inspired production, culminating in a highly unique experience. This album is just plain fun to listen to. It’s high energy, uplifting, and makes you want to nod your head along with the flows. My absolute favorite song from the album is “Rita”, a more laid back track that still retains that signature video gamey sound that I heavily associate with this album. If there was one song I had to choose that perfectly encapsulates Prettifun as an artist, it would have to be “Light”. This song blew up, and subsequently put him on the map for a lot of people that are more in tune with the underground scene.",
      label: "album from two weeks ago"
    }
  ];
  const albumWeekLabel = document.querySelector("#album-week-label");
  const albumTitle = document.querySelector("#album-title");
  const albumArtist = document.querySelector("#album-artist");
  const albumReason = document.querySelector("#album-reason");
  const albumCover = document.querySelector("#album-cover");
  const albumGenre = document.querySelector("#album-genre");
  let currentAlbum = 0;

  const showAlbum = (index) => {
    currentAlbum = (index + albums.length) % albums.length;
    const album = albums[currentAlbum];
    const previousAlbum = (currentAlbum + albums.length - 1) % albums.length;
    const nextAlbum = (currentAlbum + 1) % albums.length;

    albumWeekLabel.textContent = album.week;
    albumTitle.textContent = album.title;
    albumArtist.textContent = album.artist;
    albumReason.textContent = album.reason;
    albumCover.src = album.image;
    albumCover.alt = `${album.title} album cover by ${album.artist}`;
    albumGenre.textContent = album.genre;
    albumPrevious.setAttribute("aria-label", `Show ${albums[previousAlbum].label}`);
    albumNext.setAttribute("aria-label", `Show ${albums[nextAlbum].label}`);

    albumDots.forEach((dot, dotIndex) => {
      if (dotIndex === currentAlbum) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  albumPrevious.addEventListener("click", () => showAlbum(currentAlbum - 1));
  albumNext.addEventListener("click", () => showAlbum(currentAlbum + 1));
  albumDots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => showAlbum(dotIndex));
  });

  showAlbum(currentAlbum);
}
