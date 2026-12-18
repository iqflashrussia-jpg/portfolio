var P1io = Power1.easeInOut,
    P1i = Power1.easeIn,
    P1o = Power1.easeOut,
    P3io = Power3.easeInOut,
    P3i = Power3.easeIn,
    P3o = Power3.easeOut,
    bo = Back.easeOut,
    bio = Back.easeInOut,
    no = Power0.easeNone;

var showVideo,
    setupUI,
    closeVideo,
    expand,
    winWidth,
    winHeight,
    banOffset,
    onMouseIn,
    onMouseOut,
    onClick,
    onCloseClick,
    resWin,
    banHide,
    vidWidth,
    vidHeight,
    racio,
    videoSize,
    vidX,
    vidY,
    setSize;

TweenMax.set(video, {autoAlpha:1});

setSize = function() {

winWidth = document.body.clientWidth;
winHeight = document.body.clientHeight;
racio = winWidth/winHeight;
vidWidth = parseInt(video_size_cont.getBoundingClientRect().width);
vidHeight = parseInt(video_size_cont.getBoundingClientRect().height);
vidX = parseInt(video_size_cont.getBoundingClientRect().left);
vidY = parseInt(video_size_cont.getBoundingClientRect().top);
banOffset = winWidth;

TweenMax.set(video, {css:{left: vidX + 'px'}});
TweenMax.set(video, {css:{top: vidY + 'px'}});
TweenMax.set(video, {width: vidWidth + 'px'});
TweenMax.set(video, {height: vidHeight + 'px'});

};

setSize();


onCloseClick = function() {


};

// resize window
resWin = function() {

    setSize();

    TweenMax.set(exp_bnr, {css:{width:winWidth + 'px'}});

    if (racio >= 1.3) {
        TweenMax.set(cont, {y:-40});
        TweenMax.set(video, {css:{top: vidY - 80 + 'px'}});
    } else if (racio < 1.3) {
        TweenMax.set(cont, {y:0});
        TweenMax.set(video, {css:{top: vidY + 'px'}});
    }

};


function func() {
      resWin();
      TweenMax.set(video, {autoAlpha:1});
    }

    setTimeout(func, 1000);


window.addEventListener('resize', resWin);

exp_close.addEventListener( "click" , onCloseClick);


