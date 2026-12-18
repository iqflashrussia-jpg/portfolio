var P1io = Power1.easeInOut,
    P1i = Power1.easeIn,
    P1o = Power1.easeOut,
    P3io = Power3.easeInOut,
    P3i = Power3.easeIn,
    P3o = Power3.easeOut,
    bo = Back.easeOut,
    bio = Back.easeInOut,
    no = Power0.easeNone;

TweenMax.set(txt_2, {autoAlpha:0, x:50, y:-15});

// btn_open
onMouseIn = function() {

    TweenMax.to(fr_top, 1, {rotation:-25, transformOrigin:'0% 100%', ease:P1io});
    TweenMax.to(fr_bot, 1, {rotation:25, transformOrigin:'0% 0%', ease:P1io});
    TweenMax.to(txt_1, 1, {autoAlpha:0, x:-50, ease:P1io});
    TweenMax.to(logo_wt, 1, {scale:0.7, transformOrigin:'50% 50%', x:-60, y:-10, ease:P1io});
    TweenMax.to(txt_2, 1, {autoAlpha:1, x:-5, ease:P1io});
    TweenMax.to(tv_pic_cont, 1, {scale:0.7, transformOrigin:'50% 50%', x:-75, y:-90, ease:P1io});
    //TweenMax.to(lt, 1, {autoAlpha:0, ease:P1io});

};

onMouseOut = function() {

    TweenMax.to(fr_top, 1, {rotation:0, transformOrigin:'0% 100%', ease:P1io});
    TweenMax.to(fr_bot, 1, {rotation:0, transformOrigin:'0% 0%', ease:P1io});
    TweenMax.to(txt_1, 1, {autoAlpha:1, x:0, ease:P1io});
    TweenMax.to(logo_wt, 1, {scale:1, transformOrigin:'50% 50%', x:0, y:0, ease:P1io});
    TweenMax.to(txt_2, 1, {autoAlpha:0, x:50, ease:P1io});
    TweenMax.to(tv_pic_cont, 1, {scale:1, transformOrigin:'50% 50%', x:0, y:0, ease:P1io});
    //TweenMax.to(lt, 1, {autoAlpha:0.3, ease:P1io});

};

mainLink.addEventListener( "mouseover" , onMouseIn);
mainLink.addEventListener( "mouseout" , onMouseOut);
