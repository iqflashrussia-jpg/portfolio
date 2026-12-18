var vid = $('#vid').get(0),
    vidPlay = $('#vid_play'),
    vidMute = $('#vid_mute'),
    vidFs = $('#vid_fullscreen');

var percFlag = 0,
    timesPaused = 0,
    timesStarted = -1;

var onClickPlay = function (e) {
    e.preventDefault();
    if (vid.paused) {
        vid.play();
        vidPlay.removeClass('video__play');
        vidPlay.addClass('video__pause');
        if (timesPaused == 1) {
            sendPixel('playbackResumed');
        }
    } else {
        vid.pause();
        vidPlay.addClass('video__play');
        vidPlay.removeClass('video__pause');
        if (timesPaused == 0) {
            sendPixel('playbackPaused');
        }
        timesPaused++;
    }
};

vidPlay.click(onClickPlay);

$(vid).click(onClickPlay);

vidFs.click(function (e) {
    e.preventDefault();
    if (vid.requestFullscreen) {
        vid.requestFullscreen();
        enableSound();
    } else if (vid.msRequestFullscreen) {
        vid.msRequestFullscreen();
        enableSound();
    } else if (vid.mozRequestFullScreen) {
        vid.mozRequestFullScreen();
        enableSound();
    } else if (vid.webkitRequestFullscreen) {
        vid.webkitRequestFullscreen();
        enableSound();
    }
});

vidMute.click(function (e) {
    e.preventDefault();
    if (vid.muted) {
       enableSound();
    } else {
        vid.muted = true;
        vidMute.addClass('video__mute');
        vidMute.removeClass('video__mute-off');
        sendPixel('volumeOff');
    }
});

$(vid).on('play', function(){
    timesStarted++;
    if (timesStarted == 0) sendPixel('playbackStarted');
});
$(vid).on('timeupdate', onTimeUpdate);
$(vid).on('ended', onVidEnded);
$(window).on("blur", function(e){
    if (!vid.paused) {
        vid.pause();
        vidPlay.addClass('video__play');
        vidPlay.removeClass('video__pause');
    }
});
$(window).on("focus", function(e){
    if (vid.paused) {
        vid.play();
        vidPlay.removeClass('video__play');
        vidPlay.addClass('video__pause');
    }
});


$(document).on("fullscreenchange", FShandler);
$(document).on("webkitfullscreenchange", FShandler);
$(document).on("mozfullscreenchange", FShandler);
$(document).on("MSFullscreenChange", FShandler);

$(window).on('message', onGotMessage);

function onVidEnded(e){
    // $(vid).play();
    sendPixel('playbackCompleted');
    setTimeout(function(){vid.play()}, 100);
}


function onTimeUpdate(e){
    var perc = Math.round(vid.currentTime/vid.duration*100);
    onVideoProgress(perc, vid);
}

function onVideoProgress(progress, trg){
    if ((progress >= 25 && percFlag === 0) || (progress >= 50 && percFlag === 1) || (progress >= 75 && percFlag === 2) || (progress >= 99 && percFlag === 3)) {
        percFlag += 1;
        sendPixel('playheadReachedValue', 25*percFlag);
    }
}

function FShandler(e){
    if (!(document.fullscreenElement || document.webkitFullscreenElement ||
        document.mozFullscreenElement || document.MSFullscreenElement)){
        sendPixel('fullscreenOff');
    } else {
        sendPixel('fullscreenOn');
    }
}

function enableSound(){
    if (vid.muted) {
        vid.muted = false;
        vidMute.removeClass('video__mute');
        vidMute.addClass('video__mute-off');
        sendPixel('volumeOn');
    }
}


function sendPixel(eventName, params){
    var eventString = eventName + (params ? ('::' + params) : '');
    parent.postMessage('canvasevent:' + eventString, '*');
}

function onGotMessage(event){
    if(event.originalEvent.data == "canvas:close"){
        vid.pause();
        vidPlay.addClass('video__play');
        vidPlay.removeClass('video__pause');
    } else if(event.originalEvent.data == "canvas:click"){
        vid.play();
        vidPlay.removeClass('video__play');
        vidPlay.addClass('video__pause');
    }
}
// init
vid.play();
vidPlay.removeClass('video__play');
vidPlay.addClass('video__pause');
