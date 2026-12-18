var P1io = Power1.easeInOut,
    P1i = Power1.easeIn,
    P1o = Power1.easeOut,
    P2io = Power2.easeInOut,
    P2i = Power2.easeIn,
    P2o = Power2.easeOut,
    P3io = Power3.easeInOut,
    P3i = Power3.easeIn,
    P3o = Power3.easeOut,
    no = Power0.easeNone;

var white = document.getElementById('white'),
    logo_nokia = document.getElementById('logo_nokia'),
    logo_android = document.getElementById('logo_android'),
    legal = document.getElementById('legal'),
    go_tagline = document.getElementById('go_tagline'),
    go_subline = document.getElementById('go_subline'),
    tagline_1 = document.getElementById('tagline_1'),
    tagline_2 = document.getElementById('tagline_2'),
    tagline_3 = document.getElementById('tagline_3'),
    btn = document.getElementById('btn'),
    btn_out = document.getElementById('btn_out'),
    btn_in = document.getElementById('btn_in'),
    hand = document.getElementById('hand'),
    finger = document.getElementById('finger'),
    ball = document.getElementById('ball'),
    phone = document.getElementById('phone'),
    shadow = document.getElementById('shadow'),
    pasport = document.getElementById('pasport'),
    glass = document.getElementById('glass'),
    hat = document.getElementById('hat'),
    beach = document.getElementById('beach'),
    white_beach = document.getElementById('white_beach'),
    board = document.getElementById('board'),

    timeline = new TimelineMax();

// btn_go
var onMouseIn = function() {

    TweenMax.to(btn_out, 0.5, {autoAlpha:0, ease:P1io});
    TweenMax.to(btn_in, 0.5, {autoAlpha:1, ease:P1io});

};

var onMouseOut = function() {

    TweenMax.to(btn_out, 0.5, {autoAlpha:1, ease:P1io});
    TweenMax.to(btn_in, 0.5, {autoAlpha:0, ease:P1io});

};

btn_go.addEventListener( "mouseover" , onMouseIn);
btn_go.addEventListener( "mouseout" , onMouseOut);

// btn_play
var onMousePlayIn = function() {

    timeline.play();
    mainLink.removeEventListener( "mouseover" , onMousePlayIn);

};

mainLink.addEventListener( "mouseover" , onMousePlayIn);

TweenMax.set([mainLink], {autoAlpha:0});

function func() {

    TweenMax.to(mainLink, 0.5, {autoAlpha:1, ease:no});

}

setTimeout(func, 1000);

var timeCount = function() {

  var timerId = setTimeout(function() {

    onMousePlayIn();
    clearTimeout(timerId);

  }, 5000);

}

timeCount();

function fadeSub() {
    TweenMax.to(go_subline, 0.5, {autoAlpha:0, ease:P1io});
}

timeline
.call(function () {

    TweenMax.to(go_subline, 0.5, {autoAlpha:1, repeat:4, repeatDelay:0.5, yoyo:true, ease:P1io, onComplete:fadeSub});

})

.add('repeat')
.set([go_subline], {autoAlpha:0})
.set([hand], {y:-160})
.set([finger], {y:-200})

.add('white')
.to(white, 0.5, {autoAlpha:0, ease:P1io}, 'white')

.call(function () {

    timeCount();
    timeline.stop();

})

.add('power')
.to(go_tagline, 0.5, {autoAlpha:0, ease:P1io}, 'power')
.to(go_subline, 0.5, {autoAlpha:0, ease:P1io}, 'power')

.add('hand')
.from(hand, 1, {y:'+=560', ease: SlowMo.ease.config(0.4, 0.4, false)}, 'hand')
.from(finger, 1, {y:'+=300', ease: SlowMo.ease.config(0.4, 0.4, false)}, 'hand')
.from(phone_screen, 1, {autoAlpha:0, ease:P1io}, 'hand+=1')
.from(ball, 1, {x:'+=200', y:'+=0', ease:P1io}, 'hand+=1')

.add('obj_in', '-=1')
.from(glass, 1, {x:'-=100', ease:P1io}, 'obj_in')

.from(pasport, 1, {y:'-=200', ease:P1io}, 'obj_in')

.from(hat, 1, {x:'-=100', y:'+=150', ease:P1io}, 'obj_in')

.add('obj_out', '+=1')

.to(glass, 1, {x:'-=100', ease:P1io}, 'obj_out')

.to(pasport, 1, {y:'-=100', ease:P1io}, 'obj_out')

.to(hat, 1, {x:'-=150', y:'+=150', ease:P1io}, 'obj_out')

.to(ball, 1, {scaleX:2, scaleY:2, x:100, y:-100, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj_out')

.from(white_beach, 0.5, {autoAlpha:0, ease:P1io}, 'obj_out')
.from(white_beach_top, 0.5, {autoAlpha:0, ease:P1io}, 'obj_out')
.from(beach, 0.5, {autoAlpha:0, ease:P1io}, 'obj_out')
.to(shadow, 0.2, {autoAlpha:0, ease:P1io}, 'obj_out')

.to(phone, 0.5, {scaleX:0.7, scaleY:0.9, x:'+=40', y:'-=25', rotation:'+=7', autoAlpha:0, ease:P1io}, 'obj_out')
.from(phone_3d, 0.5, {autoAlpha:0, ease:P1io}, 'obj_out')

.staggerFrom([txt_1_1,txt_1_2], 1, {autoAlpha:0, x:'+=10', ease:P1io}, 0.5, 'obj_out+=1')

.add('tagline_2', '+=2')
.staggerTo([txt_1_1,txt_1_2], 0.5, {autoAlpha:0, ease:P1io}, 0.2, 'tagline_2')
.staggerFrom([tagline_2,logo_android], 1, {autoAlpha:0, x:'+=10', ease:P1io}, 0.5, 'tagline_2+=1')

.add('tagline_3', '+=2')
.staggerTo([tagline_2,logo_android], 0.5, {autoAlpha:0, ease:P1io}, 0.2, 'tagline_3')
.staggerFrom([tagline_3,btn], 1, {autoAlpha:0, x:'+=10', ease:P1io}, 0.5, 'tagline_3+=1')

.add('legal', '+=2')
.staggerTo([tagline_3,btn], 0.5, {autoAlpha:0, ease:P1io}, 0.2, 'legal')
.staggerFrom([legal], 1, {autoAlpha:0, ease:P1io}, 0, 'legal+=1')

//.call(function () {timeline.stop();})

.add('fin', '+=4')
.to(white, 1, {autoAlpha:1, ease:no}, 'fin')

.call(function () {
    mainLink.addEventListener( "mouseover" , onMousePlayIn);
    timeline.seek('repeat');
})
;
