// vérifie si le navigateur supporte le format de la vidéo
const supportsVideo = !!document.createElement("video").canPlayType;

// si oui :
if (supportsVideo) {
  const videoContainer = document.getElementById("videoContainer");
  const video = document.getElementById("video");
  const videoControls = document.getElementById("video-controls");

  // cache les video controls par défaut
  video.controls = false;
  // affiche les controls personnalisés
  videoControls.style.display = "flex";

  const playPause = document.getElementById("play-pause");
  const mute = document.getElementById("mute");
  const volume = document.getElementById("volume-range");
  const progressBar = document.getElementById("progress");
  const displayDuration = document.getElementById("duration");
  const fullscreen = document.getElementById("fullscreen");

  // play & pause
  playPause.addEventListener("click", handlePlay); // click sur le bouton
  video.addEventListener("click", handlePlay); // click sur la vidéo
  function handlePlay(e) {
    if (video.paused || video.ended) {
      video.play();
      e.target.children[0].src = "./ressources/pause.svg";
      videoControls.classList.remove("active");
    } else {
      video.pause();
      e.target.children[0].src = "./ressources/play.svg";
      videoControls.classList.add("active");
    }
  }

  // mute
  mute.addEventListener("click", handleMute);
  function handleMute(e) {
    if (!video.muted) {
      video.muted = true;
      e.target.children[0].src = "./ressources/mute.svg";
    } else {
      video.muted = false;
      e.target.children[0].src = "./ressources/unmute.svg";
    }
  }

  // volume
  volume.addEventListener("input", handleVolume);
  function handleVolume(e) {
    video.volume = Math.floor(e.target.value) / 100;
    if (video.volume === 0) {
      mute.children[0].src = "./ressources/mute.svg";
    } else {
      mute.children[0].src = "./ressources/unmute.svg";
    }
  }

  // barre de progression
  // **** réglage de l'attribut max = durée de la vidéo
  video.addEventListener("loadedmetadata", () => {
    progressBar.setAttribute("max", video.duration);
  });
  // **** mise à jour de la barre de progression en fonction de la position de lecture
  video.addEventListener("timeupdate", () => {
    // **** il arrive que l'attribut max soit mal calculé lors du chargement des metadata
    if (!progress.getAttribute("max")) {
      progressBar.setAttribute("max", video.duration);
    }
    progressBar.value = video.currentTime;
    displayTime(video.currentTime);
  });
  // **** affichage numérique du temps de lecture / durée de la vidéo
  function displayTime(current) {
    const duration = {
      minutes: Math.floor(video.duration / 60),
      secondes: Math.ceil(video.duration % 60),
    };
    const timer = {
      minutes: Math.floor(current / 60),
      secondes: Math.ceil(current % 60),
    };

    displayDuration.textContent = `${timer.minutes}:${
      timer.secondes < 10 ? "0" + timer.secondes : timer.secondes
    } / ${duration.minutes}:${
      duration.secondes < 10 ? "0" + duration.secondes : duration.secondes
    }`;
  }

  // changement de la position de lecture en cliquant sur la barre de progression
  progressBar.addEventListener("click", skipAhead);
  function skipAhead(e) {
    const rect = progressBar.getBoundingClientRect();
    const pos = (e.pageX - rect.left) / progress.offsetWidth;

    video.currentTime = pos * video.duration;
  }

  // plein écran
  // **** si le navigateur ne prend pas en charge le mode plein écran, on cache le bouton
  if (!document.fullscreenEnabled) {
    fullscreen.style.display = "none";
  }

  // ****
  fullscreen.addEventListener("click", handlefullscreen); // click sur le bouton
  video.addEventListener("dblclick", handlefullscreen); // double click sur la vidéo
  function handlefullscreen(e) {
    if (document.fullscreenElement !== null) {
      document.exitFullscreen();
      setFullscreenData(false);
    } else {
      videoContainer.requestFullscreen();
      setFullscreenData(true);
    }
  }

  function setFullscreenData(state) {
    videoContainer.setAttribute("data-fullscreen", !!state);
  }

  document.addEventListener("fullscreenchange", (e) => {
    setFullscreenData(!!document.fullscreenElement);
  });
}
