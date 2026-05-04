const songs = [
    {
        title: "Adi Jivunnu",
        artist: "MassWala",
        src: "Songs/Adi_Jivunnu_[MassWala.Com].mp3"
    },
    {
        title: "Ennoda Laila",
        artist: "MassWala",
        src: "Songs/Ennoda_Laila_[MassWala.Com].mp3"
    },
    {
        title: "Travelling Soldier",
        artist: "MassWala",
        src: "Songs/Travelling_Soldier_[MassWala.Com].mp3"
    }
];

let songIndex = 0;
let audio = new Audio(songs[songIndex].src);
let isPlaying = false;

const playPauseIcon = document.getElementById('play-pause-icon');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeBar = document.getElementById('volume-bar');

const playbarTitle = document.getElementById('playbar-title');
const playbarArtist = document.getElementById('playbar-artist');
const playbarImg = document.getElementById('playbar-img');

// Absolute paths to generated images
const coverPaths = [
    "file:///C:/Users/DELL/.gemini/antigravity/brain/01a5c4e9-7671-4bbf-8be9-97b5ae4f612b/album_cover_1_1777922379673.png", 
    "file:///C:/Users/DELL/.gemini/antigravity/brain/01a5c4e9-7671-4bbf-8be9-97b5ae4f612b/album_cover_2_1777922397686.png", 
    "file:///C:/Users/DELL/.gemini/antigravity/brain/01a5c4e9-7671-4bbf-8be9-97b5ae4f612b/album_cover_3_1777922412635.png"
];

function init() {
    // We update image src dynamically
    document.getElementById('card-img-0').src = coverPaths[0];
    document.getElementById('card-img-1').src = coverPaths[1];
    document.getElementById('card-img-2').src = coverPaths[2];
    loadSong(songIndex);
}

function loadSong(index) {
    audio.src = songs[index].src;
    playbarTitle.innerText = songs[index].title;
    playbarArtist.innerText = songs[index].artist;
    playbarImg.src = coverPaths[index];
    
    // Reset progress bar until loaded
    progressBar.value = 0;
    currentTimeEl.innerText = "0:00";
    
    // Set duration when metadata is loaded
    audio.addEventListener('loadedmetadata', () => {
        durationEl.innerText = formatTime(audio.duration);
        progressBar.max = audio.duration;
    });
}

function togglePlayPause() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong(songIndex);
    }
}

function playSong(index) {
    if (index !== songIndex) {
        songIndex = index;
        loadSong(songIndex);
    }
    audio.play().then(() => {
        isPlaying = true;
        playPauseIcon.classList.remove('fa-play');
        playPauseIcon.classList.add('fa-pause');
    }).catch(e => {
        console.error("Audio playback failed: ", e);
    });
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playPauseIcon.classList.remove('fa-pause');
    playPauseIcon.classList.add('fa-play');
}

function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songIndex);
    if(isPlaying) playSong(songIndex);
}

function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songIndex);
    if(isPlaying) playSong(songIndex);
}

// Update Progress Bar
audio.addEventListener('timeupdate', () => {
    if (!isNaN(audio.duration) && isPlaying) {
        progressBar.value = audio.currentTime;
        currentTimeEl.innerText = formatTime(audio.currentTime);
    }
});

// Seek Song
progressBar.addEventListener('input', () => {
    audio.currentTime = progressBar.value;
    if (!isPlaying) {
        currentTimeEl.innerText = formatTime(progressBar.value);
    }
});

// Auto play next song
audio.addEventListener('ended', nextSong);

// Volume Control
volumeBar.addEventListener('input', () => {
    audio.volume = volumeBar.value / 100;
});

// Format Time Helper
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// Global play accessible from HTML
window.playSong = playSong;
window.togglePlayPause = togglePlayPause;
window.prevSong = prevSong;
window.nextSong = nextSong;

// Init
window.onload = init;
