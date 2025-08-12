    console.log('Hello World');
    let songindex=0;
    let audioelement=new Audio('songs/1.mp3');
    let masterplay=document.getElementById('masterplay');
    let myprogressbar=document.getElementById('myprogressbar');
    let gif=document.getElementById('gif');
    let giftext=document.getElementById('giftext');
    let songitems=Array.from(document.getElementsByClassName('songitem'));
    let songs = [
        {songname: "Warriyo - Mortals [NCS Release]", filepath: "songs/1.mp3", coverpath: "covers/1.jpg"},
        {songname: "Cielo - Huma-Huma", filepath: "songs/2.mp3", coverpath :"covers/2.jpg"},
        {songname: "DEAF KEV - Invincible [NCS Release]-320k", filepath: "songs/3.mp3", coverpath: "covers/3.jpg"},
        {songname: "Different Heaven & EH!DE - My Heart [NCS Release]", filepath: "songs/4.mp3", coverpath :"covers/4.jpg"},
        {songname: "Janji-Heroes-Tonight-feat-Johnning-NCS-Release", filepath: "songs/5.mp3", coverpath: "covers/5.jpg"},
        {songname: "Rabba - Salam-e-Ishq", filepath: "songs/2.mp3", coverpath :"covers/6.jpg"},
        {songname: "Sakhiyaan - Salam-e-Ishq", filepath: "songs/2.mp3", coverpath: "covers/7.jpg"},
        {songname: "Bhula Dena - Salam-e-Ishq", filepath: "songs/2.mp3", coverpath :"covers/8.jpg"},
        {songname: "Tumhari Kasam - Salam-e-Ishq", filepath: "songs/2.mp3", coverpath :"covers/9.jpg"},
        {songname: "Na Jaana - Salam-e-Ishq", filepath: "songs/4.mp3", coverpath :"covers/10.jpg"},
    ]
    songitems.forEach((element,i)=>{
        // console.log(element,i);
        element.getElementsByTagName("img")[0].src=songs[i].coverpath
        element.getElementsByClassName("songname")[0].innerText=songs[i].songname;
    }

    )
    masterplay.addEventListener('click',()=>{
        if(audioelement.paused ||audioelement.currentTime<=0){
            audioelement.play();
            masterplay.classList.remove('fa-play-circle');
            masterplay.classList.add('fa-pause-circle');
            gif.style.opacity=1;
        }
        else{
            audioelement.pause();
            masterplay.classList.remove('fa-pause-circle');
            masterplay.classList.add('fa-play-circle');
            gif.style.opacity=0;
        }
    })
    audioelement.addEventListener('timeupdate',()=>{
        progress = parseInt((audioelement.currentTime/audioelement.duration)*100);
        myprogressbar.value=progress;
    })
    myprogressbar.addEventListener('change' ,()=>{
        audioelement.currentTime=(myprogressbar.value *audioelement.duration)/100;
    })
   const makeallplays=()=>{
        Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
           element.classList.remove('fa-pause-circle');
    element.classList.add('fa-play-circle');

          })
        

    }
    Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
        element.addEventListener('click',(e)=>{
            makeallplays();
            songindex=parseInt(e.target.id);
            e.target.classList.remove('fa-play-circle');
            e.target.classList.add('fa-pause-circle');
            audioelement.src=`songs/${songindex+1}.mp3`;
            giftext.innerText=songs[songindex].songname;
            audioelement.currentTime=0;
            audioelement.play();
            gif.style.opacity=1;
            masterplay.classList.remove('fa-play-circle');
            masterplay.classList.add('fa-pause-circle');

        

        })

    })
    document.getElementById('next').addEventListener('click',()=>{
        if(songindex>=9){
            songindex=0;
        }
        else{
            songindex+=1;
        }
        audioelement.src=`songs/${songindex+1}.mp3`;
            audioelement.currentTime=0;
            giftext.innerText=songs[songindex].songname;
            audioelement.play();
            gif.style.opacity=1;
            masterplay.classList.remove('fa-play-circle');
            masterplay.classList.add('fa-pause-circle');
    })
    document.getElementById('previous').addEventListener('click',()=>{
        if(songindex<=0){
            songindex=9;
        }
        else{
            songindex-=1;
        }
        audioelement.src=`songs/${songindex+1}.mp3`;
            audioelement.currentTime=0;
            giftext.innerText=songs[songindex].songname;
            audioelement.play();
            gif.style.opacity=1;
            masterplay.classList.remove('fa-play-circle');
            masterplay.classList.add('fa-pause-circle');
    })