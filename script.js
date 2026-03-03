function controlarVideo() {
  // 1. Encontra o vídeo pelo ID que você deu no HTML
  var video = document.getElementById("meuvideo");

  // 2. Se o vídeo estiver pausado, ele dá play. Se não, ele pausa.
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}