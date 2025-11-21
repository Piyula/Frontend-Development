const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const volume = document.getElementById('volume');
const title = document.getElementById('title');
const artist = document.getElementById('artist');

// Songs list
const songs = [
    { title: "Kannodu Kanbathellam", artist: "Nithyasree Mahadevan", src: "music/kannodu.mp3" },
    { title: "Kannukul Pothivaippen", artist: "Vijay Prakash", src: "music/kannukull.mp3" },
    { title: "Gananayakaya", artist: "Shankar Mahadevan", src: "music/song3.mp3" }
];

let songIndex = 0;

// Load song
function loadSong(index) {
    const song = songs[index];
    audio.src = song.src;
    title.innerText = song.title;
    artist.innerText = song.artist;
}

// Play
function playSong() {
    audio.play();
    playBtn.innerText = "⏸️";
}

// Pause
function pauseSong() {
    audio.pause();
    playBtn.innerText = "▶️";
}

// Play/Pause button
playBtn.addEventListener('click', () => {
    audio.paused ? playSong() : pauseSong();
});

// Previous
prevBtn.addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    playSong();
});

// Next
nextBtn.addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    playSong();
});

// Auto Next after song ends (AUTOPLAY)
audio.addEventListener('ended', () => {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    playSong();
});

// Progress bar update
audio.addEventListener('timeupdate', () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
});

// Seek on progress click
progress.addEventListener('input', () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume control
volume.addEventListener('input', () => {
    audio.volume = volume.value / 100;
});

// Initial load
loadSong(songIndex);
