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
    new_nokia = document.getElementById('new_nokia'),

    tagline = document.getElementById('tagline'),
    txt_1_1 = document.getElementById('txt_1_1'),
    txt_1_2 = document.getElementById('txt_1_2'),
    txt_1_3 = document.getElementById('txt_1_3'),
    txt_1_4 = document.getElementById('txt_1_4'),
    txt_1_5 = document.getElementById('txt_1_5'),

    btn = document.getElementById('btn'),
    btn_out = document.getElementById('btn_out'),
    btn_in = document.getElementById('btn_in'),

    name_1 = document.getElementById('name_1'),
    name_2 = document.getElementById('name_2'),
    go_tagline = document.getElementById('go_tagline'),
    go_subline = document.getElementById('go_subline'),

    phone_round_cont = document.getElementById('phone_round_cont'),
    phone_round = document.getElementById('phone_round'),

    friends = document.getElementById('friends'),
    white_rect = document.getElementById('white_rect'),

    obj_1_cont = document.getElementById('obj_1_cont'),
    obj_1 = document.getElementById('obj_1'),

    obj_2_cont = document.getElementById('obj_2_cont'),
    obj_2 = document.getElementById('obj_2'),

    obj_3_cont = document.getElementById('obj_3_cont'),
    obj_3 = document.getElementById('obj_3'),

    obj_4_cont = document.getElementById('obj_4_cont'),
    obj_4 = document.getElementById('obj_4'),

    obj_5_cont = document.getElementById('obj_5_cont'),
    obj_5 = document.getElementById('obj_5'),

    obj_6_cont = document.getElementById('obj_6_cont'),
    obj_6 = document.getElementById('obj_6'),

    obj_7_cont = document.getElementById('obj_7_cont'),
    obj_7 = document.getElementById('obj_7'),

    phone_cont = document.getElementById('phone_cont'),
    phone = document.getElementById('phone'),
    screen = document.getElementById('screen'),
    frnds = document.getElementById('frnds'),

    shadow = document.getElementById('shadow'),
    grd = document.getElementById('grd'),
    bg = document.getElementById('bg'),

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

    TweenMax.to(phone, 2, {scaleX:0.9, scaleY:0.9, transformOrigin:"50% 50%", repeat:1, yoyo:true, ease:P1io});

    TweenMax.to(obj_1, 3, {scaleX:0.9, scaleY:0.9, transformOrigin:"50% 50%", repeat:1, yoyo:true, ease:P1io});
    TweenMax.to(obj_2, 3, {scaleX:1.2, scaleY:1.2, transformOrigin:"50% 50%", repeat:1, yoyo:true, ease:P1io});
    TweenMax.to(obj_3, 3, {scaleX:1.2, scaleY:1.2, transformOrigin:"50% 50%", repeat:1, yoyo:true, ease:P1io});
    TweenMax.to(obj_4, 3, {scaleX:1.3, scaleY:1.3, transformOrigin:"50% 50%", repeat:1, yoyo:true, ease:P1io});
    TweenMax.to(obj_5, 3, {scaleX:0.9, scaleY:0.9, transformOrigin:"50% 50%", repeat:1, yoyo:true, ease:P1io});
    TweenMax.to(obj_6, 3, {scaleX:1.2, scaleY:1.2, transformOrigin:"50% 50%", repeat:1, yoyo:true, ease:P1io});
    TweenMax.to(obj_7, 3, {scaleX:0.7, scaleY:0.7, transformOrigin:"50% 50%", repeat:1, yoyo:true, ease:P1io});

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

TweenMax.to(subline, 1, {autoAlpha:0, repeat:6, yoyo:true, ease:P1io});

timeline

.set([btn_in], {autoAlpha:0})

.set([obj_2_cont], {scaleX:0.9, scaleY:0.9, transformOrigin:"50% 50%", x:0, y:0})
.set([obj_3_cont], {scaleX:0.9, scaleY:0.9, transformOrigin:"50% 50%", x:0, y:10})
.set([obj_4_cont], {scaleX:0.7, scaleY:0.7, transformOrigin:"50% 50%", x:0, y:0})
.set([obj_5_cont], {scaleX:0.6, scaleY:0.6, transformOrigin:"50% 50%", x:-20, y:5})
.set([obj_6_cont], {scaleX:0.9, scaleY:0.9, transformOrigin:"50% 50%", x:-5, y:10})
.set([obj_7_cont], {scaleX:1.2, scaleY:1.2, transformOrigin:"50% 50%", x:0, y:10})

.add('repeat')

.add('white')
.to(white, 0.5, {autoAlpha:0, ease:P1io}, 'white')

.call(function () {

    timeCount();
    timeline.stop();

})

.add('phone_on')
.from(screen, 1, {autoAlpha:0, ease:P1io}, 'phone_on')
.to(shadow, 1, {autoAlpha:0, ease:P1io}, 'phone_on')
.staggerTo([go_tagline,go_subline,subline], 0.5, {autoAlpha:0, ease:P1io}, 0.2, 'phone_on')

.add('obj', '-=1')
.to(phone_cont, 1, {scaleX:1.05, scaleY:1.05, transformOrigin:"50% 50%", x:'+=0', y:'+=0', ease:P1io}, 'obj')

.from(obj_1_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:50, y:-50}, {x:150, y:50}]}, ease:P1io, paused:false}, 'obj')
.from(obj_1_cont, 1, {scaleX:0, scaleY:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj')

.from(obj_5_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:-50, y:-50}, {x:-100, y:100}]}, ease:P1io, paused:false}, 'obj')
.from(obj_5_cont, 1, {scaleX:0, scaleY:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj')

.from(obj_4_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:50, y:-50}, {x:150, y:50}]}, ease:P1io, paused:false}, 'obj')
.from(obj_4_cont, 1, {scaleX:0, scaleY:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj')

.from(obj_2_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:-50, y:-50}, {x:-100, y:100}]}, ease:P1io, paused:false}, 'obj')
.from(obj_2_cont, 1, {scaleX:0, scaleY:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj')

.from(obj_6_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:50, y:-50}, {x:150, y:50}]}, ease:P1io, paused:false}, 'obj')
.from(obj_6_cont, 1, {scaleX:0, scaleY:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj')

.from(obj_3_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:-100, y:-50}, {x:-100, y:50}]}, ease:P1io, paused:false}, 'obj')
.from(obj_3_cont, 1, {scaleX:0, scaleY:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj')

.from(obj_7_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:-50, y:-50}, {x:-100, y:100}]}, ease:P1io, paused:false}, 'obj')
.from(obj_7_cont, 1, {scaleX:0, scaleY:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj')

.add('obj_out', '+=1')
.to(name_1, 1, {autoAlpha:0, ease:P1io}, 'obj_out')

.to(phone_cont, 1, {scaleX:1.5, scaleY:1.5, transformOrigin:"50% 50%", x:'-=50', y:'-=150', autoAlpha:0, ease:P1io}, 'obj_out')

.from(friends, 1, {scaleX:0.3, scaleY:0.5, transformOrigin:"50% 50%", x:'-=0', y:'+=100', autoAlpha:0, ease:P1io}, 'obj_out')
.from(white_rect, 1, {scaleX:1.5, scaleY:1.5, transformOrigin:"50% 50%", x:'-=0', y:'-=0', autoAlpha:0, ease:P1io}, 'obj_out')
.from(new_nokia, 1, {scaleX:1.5, scaleY:1.5, transformOrigin:"50% 50%", y:'+=200', autoAlpha:0, ease:P1io}, 'obj_out')

.to(obj_1_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:-50, y:50}, {x:-150, y:0}]}, ease:P1io, paused:false}, 'obj_out')
.to(obj_1_cont, 1, {scaleX:2, scaleY:2, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj_out')

.to(obj_5_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:50, y:150}, {x:100, y:100}]}, ease:P1io, paused:false}, 'obj_out')
.to(obj_5_cont, 1, {scaleX:2, scaleY:2, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj_out')

.to(obj_4_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:-100, y:50}, {x:-200, y:0}]}, ease:P1io, paused:false}, 'obj_out')
.to(obj_4_cont, 1, {scaleX:2, scaleY:2, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj_out')

.to(obj_2_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:50, y:-50}, {x:100, y:-150}]}, ease:P1io, paused:false}, 'obj_out')
.to(obj_2_cont, 1, {scaleX:2, scaleY:2, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj_out')

.to(obj_6_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:-100, y:150}, {x:-200, y:50}]}, ease:P1io, paused:false}, 'obj_out')
.to(obj_6_cont, 1, {scaleX:2, scaleY:2, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj_out')

.to(obj_3_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:100, y:100}, {x:150, y:50}]}, ease:P1io, paused:false}, 'obj_out')
.to(obj_3_cont, 1, {scaleX:2, scaleY:2, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj_out')

.to(obj_7_cont, 1, {bezier:{type:"soft", values:[{x:0, y:0}, {x:50, y:150}, {x:150, y:50}]}, ease:P1io, paused:false}, 'obj_out')
.to(obj_7_cont, 1, {scaleX:2, scaleY:2, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'obj_out')

.add('phone_round', '-=1')
.from(phone_round_cont, 1, {scaleX:1.5, scaleY:1.5, transformOrigin:"50% 50%", x:'+=200', autoAlpha:0, ease:P1io}, 'phone_round')
.from(name_2, 1, {autoAlpha:0, ease:P1io}, 'phone_round+=1')
.from(logo_android, 1, {autoAlpha:0, ease:P1io}, 'phone_round+=1')

.add('btn', '+=1')
.to(new_nokia, 0.5, {autoAlpha:0, ease:P1io}, 'btn')
.to(logo_android, 0.5, {autoAlpha:0, ease:P1io}, 'btn')

.from(tagline, 1, {x:'+=30', autoAlpha:0, ease:P1io}, 'btn+=0.5')
.from(btn, 1, {autoAlpha:0, ease:P1io}, 'btn+=1.5')

//.call(function () {timeline.stop();})

.add('fin', '+=4')
.to(white, 1, {autoAlpha:1, ease:no}, 'fin')

.call(function () {
    mainLink.addEventListener( "mouseover" , onMousePlayIn);
    timeline.seek('repeat');
})
;
