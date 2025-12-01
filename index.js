console.log("Welcome to Spotify");

// Initialize Variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let timeStamps = document.querySelectorAll('.timeStamp');
let shuffle = false;
let shuffleBtn;

let songs = [
    { songName: "Go-NEFFEX", filePath: "songs/1.mp3", coverPath: "covers/1.png" },
    { songName: "Bom Diggy", filePath: "songs/2.mp3", coverPath: "covers/2.png" },
    { songName: "Ishare Tere", filePath: "songs/3.mp3", coverPath: "covers/3.png" },
    { songName: "The Hummaa song", filePath: "songs/4.mp3", coverPath: "covers/4.png" },
    { songName: "Mat pooch", filePath: "songs/5.mp3", coverPath: "covers/5.png" },
    { songName: "Patola", filePath: "songs/6.mp3", coverPath: "covers/6.png" },
    { songName: "Lal Ghagra", filePath: "songs/7.mp3", coverPath: "covers/7.png" },
    { songName: "Kheech Meri Photo", filePath: "songs/8.mp3", coverPath: "covers/8.png" },
    { songName: "Pani Wala Dance", filePath: "songs/9.mp3", coverPath: "covers/9.png" },
    { songName: "High Heels", filePath: "songs/10.mp3", coverPath: "covers/10.png" }
];

// Set cover and song names
songItems.forEach((element,i)=>{
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
    let tempAudio = new Audio(songs[i].filePath);
    tempAudio.addEventListener('loadedmetadata',()=>{
        element.querySelector(".total").innerText = formatTime(tempAudio.duration);
    });
});

function formatTime(sec){
    if(isNaN(sec)) return "0:00";
    let minutes = Math.floor(sec/60);
    let seconds = Math.floor(sec%60);
    if(seconds<10) seconds="0"+seconds;
    return `${minutes}:${seconds}`;
}

function updateSongTime(){
    let currentTimeSpan = timeStamps[songIndex].querySelector(".current");
    currentTimeSpan.innerText = formatTime(audioElement.currentTime);
}

// Master Play/Pause
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.replace('fa-circle-play','fa-circle-pause');
        gif.style.opacity=1;
        document.getElementById(songIndex).classList.replace('fa-circle-play','fa-circle-pause');
    } else {
        audioElement.pause();
        masterPlay.classList.replace('fa-circle-pause','fa-circle-play');
        gif.style.opacity=0;
        document.getElementById(songIndex).classList.replace('fa-circle-pause','fa-circle-play');
    }
});

audioElement.addEventListener('timeupdate',()=>{
    if(!isNaN(audioElement.duration)){
        myProgressBar.value = (audioElement.currentTime/audioElement.duration)*100;
        updateSongTime();
    }
});

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value*audioElement.duration/100;
});

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach(element=>{
        element.classList.replace('fa-circle-pause','fa-circle-play');
    });
}

function playSong(index){
    makeAllPlays();
    let icon = document.getElementById(index);
    if(icon) icon.classList.replace('fa-circle-play','fa-circle-pause');
    audioElement.src = songs[index].filePath;
    masterSongName.innerText = songs[index].songName;
    audioElement.currentTime=0;
    audioElement.play();
    gif.style.opacity=1;
    masterPlay.classList.replace('fa-circle-play','fa-circle-pause');
    songIndex=index;
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach(element=>{
    element.addEventListener('click',(e)=>{
        let index=parseInt(e.target.id);
        if(songIndex===index){
            if(audioElement.paused){
                audioElement.play();
                e.target.classList.replace('fa-circle-play','fa-circle-pause');
                masterPlay.classList.replace('fa-circle-play','fa-circle-pause');
                gif.style.opacity=1;
            } else {
                audioElement.pause();
                e.target.classList.replace('fa-circle-pause','fa-circle-play');
                masterPlay.classList.replace('fa-circle-pause','fa-circle-play');
                gif.style.opacity=0;
            }
        } else {
            playSong(index);
        }
    });
});

function getNextIndex(){
    if(shuffle){
        let nextIndex;
        do{
            nextIndex=Math.floor(Math.random()*songs.length);
        } while(nextIndex===songIndex);
        return nextIndex;
    } else {
        return (songIndex>=songs.length-1)?0:songIndex+1;
    }
}

document.getElementById('next').addEventListener('click',()=>playSong(getNextIndex()));
document.getElementById('previous').addEventListener('click',()=>{
    let prevIndex = (songIndex<=0)?songs.length-1:songIndex-1;
    playSong(prevIndex);
});

audioElement.addEventListener('ended',()=>playSong(getNextIndex()));

// Shuffle button
shuffleBtn=document.createElement('i');
shuffleBtn.className='fas fa-3x fa-random';
shuffleBtn.id='shuffle';
shuffleBtn.style.color='white';
shuffleBtn.style.marginLeft='10px';
document.querySelector('.icons').appendChild(shuffleBtn);
shuffleBtn.addEventListener('click',()=>{
    shuffle=!shuffle;
    shuffleBtn.style.color = shuffle ? '#1DB954':'white';
});
