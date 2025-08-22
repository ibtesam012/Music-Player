let songName = document.querySelector("#song-name");
let songSinger = document.querySelector("#song-singer");
let songImage = document.querySelector(".song-image");
let playPauseImg = document.querySelector("#play-pause");
let volumeRange = document.querySelector("#volume-range");
let songRange = document.querySelector("#song-duration");
let volSvg = document.querySelector("#vol-svg");
let index = 0;
let playingSong = false;
let track = document.createElement("audio");
let songs = [
  {
    name: " Ve Kamleya",
    path: "image/song1.mp3.aac",
    image: "image/image1.jfif",
    singer: "Arijit singh",
  },
  {
    name: "We Rollin",
    path: "image/song2.mp3.aac",
    image: "image/image3.jpeg",
    singer: "Shubhneet Singh",
  },
];
function loadTrack(index) {
  track.src = songs[index].path;
  songName.innerHTML = songs[index].name;
  songSinger.innerHTML = songs[index].singer;
  songImage.style = `background-image: url("${songs[index].image}");`;
  volume();
  duration();
  setInterval(() => {
    songRange.max = track.duration;
    songRange.value = track.currentTime;
  }, 1000);
  track.load();
}
loadTrack(index);
function playpause() {
  if (playingSong == false) {
    playSong();
  } else {
    pauseSong();
  }
}
function playSong() {
  track.play();
  playingSong = true;
  playPauseImg.src = "./image/pause.png";
}
function pauseSong() {
  track.pause();
  playingSong = false;
  playPauseImg.src = "./image/play.png";
}
function nextSong() {
  if (index < songs.length - 1) {
    index++;
  } else {
    index = 0;
  }
  loadTrack(index);
  playSong();
}
function previousSong() {
  if (index > 0) {
    index--;
    loadTrack(index);
    playSong();
  } else {
    index = songs.length - 1;
    loadTrack(index);
    playSong();
  }
}
function volume() {
  track.volume = volumeRange.value / 100;
  if (volumeRange.value == 0) {
    volSvg.src = "./image/mute.png";
  } else {
    volSvg.src = "./image/volume.png";
  }
}
function duration() {
  track.currentTime = songRange.value;
}
