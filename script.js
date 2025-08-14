let prog = document.getElementById("prog")
let song = document.getElementById("song")
let control = document.getElementById("control")

song.onloadedmetadata = function(){
    prog.max = song.duration;
    prog.value = song.currentTime;
}
function playp(){
    if(control.classList.contains("fa-pause")){
        song.pause()
        control.classList.remove('fa-pause')
        control.classList.add('fa-play')
    }
    else{ song.play()
    control.classList.remove('fa-play')
        control.classList.add('fa-pause')
   
    }
}
if(song.play()){
    setInterval(()=>{
        prog.value = song.currentTime
    },500)
}
prog.onchange = function(){
    song.play()
    song.currentTime = prog.value;
     control.classList.add('fa-pause')
      control.classList.remove('fa-play')
       
}
