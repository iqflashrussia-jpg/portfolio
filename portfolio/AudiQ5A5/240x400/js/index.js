var sio = Sine.easeInOut,
    si = Sine.easeIn,
    so = Sine.easeOut,
    bo = Back.easeOut,
    pn = Power0.easeNone;

var mainLink = document.getElementById("mainLink"),
    white = document.getElementById("white"),
    path_rectangle = document.getElementById("path_rectangle"),
    red_pic_1 = document.getElementById("red_pic_1"),
    white_rhombus = document.getElementById("white_rhombus"),
    red_pic_2 = document.getElementById("red_pic_2"),
    road = document.getElementById("road"),
    tagline_2 = document.getElementById("tagline_2"),
    tagline_3 = document.getElementById("tagline_3"),
    txt_4_1 = document.getElementById("txt_4_1"),
    txt_4_2 = document.getElementById("txt_4_2"),
    txt_4_3 = document.getElementById("txt_4_3"),
    car_black = document.getElementById("car_black"),
    car_red = document.getElementById("car_red"),
    tagline_4 = document.getElementById("tagline_4"),
    txt_5_1 = document.getElementById("txt_5_1"),
    txt_5_2 = document.getElementById("txt_5_2"),
    txt_5_3 = document.getElementById("txt_5_3"),
    tagline_5 = document.getElementById("tagline_5"),
    txt_6_1 = document.getElementById("txt_6_1"),
    txt_6_2 = document.getElementById("txt_6_2"),
    txt_6_3= document.getElementById("txt_6_3"),
    txt_6_4 = document.getElementById("txt_6_4"),
    txt_6_5 = document.getElementById("txt_6_5"),
    garant = document.getElementById("garant"),
    cadr_legal = document.getElementById("cadr_legal"),
    btn_dealer = document.getElementById("btn_dealer"),
    legal = document.getElementById("legal"),
    cadr_dealer = document.getElementById("cadr_dealer"),
    cadr_logo = document.getElementById("cadr_logo"),
    str1 = document.getElementById("str1"),
    str2 = document.getElementById("str2"),
    str3 = document.getElementById("str3"),
    path = document.getElementById("path"),
    wheel_q5_1 = document.getElementById("wheel_q5_1"),
    wheel_q5_2 = document.getElementById("wheel_q5_2"),
    wheel_a5_1 = document.getElementById("wheel_a5_1"),
    wheel_a5_2 = document.getElementById("wheel_a5_2"),
    timeline = new TimelineMax();

var stopLegal = function () {
        timeline.pause();
    },

    startLegal = function () {
        timeline.play();
    },

    addEL = function () {
        mainLink.addEventListener('mouseover', stopLegal);
        mainLink.addEventListener('mouseout', startLegal);
    },

    removeEL = function () {
        mainLink.removeEventListener('mouseover', stopLegal);
        mainLink.removeEventListener('mouseout', startLegal);
};

timeline
.add('repeat')

.add('draw_path')
.add(createLineTween)
.to(white, 1, {autoAlpha:0, ease: pn}, 'draw_path')
.from(path_rectangle, 0.5, {autoAlpha:0, ease: pn}, 'draw_path')
.from(red_pic_1, 1, {autoAlpha:0, ease: pn}, 'draw_path+=1')

.add('zoom')
.to(path_rectangle, 1, {scale:3, transformOrigin:'50% 50%', ease: pn}, "zoom")
.to(white_rhombus, 1, {scale:3, transformOrigin:'50% 50%', ease: pn}, "zoom")
.to(red_pic_1, 1, {autoAlpha:0, ease: pn}, 'zoom')
.from(red_pic_2, 1, {autoAlpha:0, ease: pn}, 'zoom')

.to(red_pic_2, 1, {autoAlpha:0, ease: pn}, 'zoom+=1')
.from(road, 1, {autoAlpha:0, ease: pn}, 'zoom+=1')
.from(tagline_2, 0.5, {autoAlpha:0, ease: sio}, 'zoom+=1')

.add('tagline_2')
.from(red_pic_1, 0.5, {autoAlpha:0, ease: pn}, 'tagline_2')

.add('tagline_3')
.from(tagline_3, 0.5, {autoAlpha:0, ease: sio}, 'tagline_3+=0.5')

.add('tagline_4', '+=1')
.to(tagline_2, 0.5, {autoAlpha:0, ease: sio}, 'tagline_4')
.to(tagline_3, 0.5, {autoAlpha:0, ease: sio}, 'tagline_4')
.from(txt_4_1, 1, {autoAlpha:0, ease: sio}, 'tagline_4')
.from(car_black, 2, {scaleX:0.8, scaleY:0.8, x:"+=250", y:"-=30", ease: sio}, 'tagline_4')
.staggerFrom([wheel_q5_1, wheel_q5_2], 2, {rotation:"+=1200", transformOrigin:"50% 50%", ease: sio}, 0, 'tagline_4')

.staggerFrom([txt_4_2,txt_4_3], 1, {autoAlpha:0, ease: sio}, 0.5, 'tagline_4+=1')

.add('tagline_5', '+=1')
.from(car_red, 2, {scaleX:1.4, scaleY:1.4, x:"-=350", y:"+=20", ease: sio}, 'tagline_5')
.staggerFrom([wheel_a5_1, wheel_a5_2], 2, {rotation:"-=1200", transformOrigin:"50% 50%", ease: sio}, 0, 'tagline_5')

.to(tagline_4, 1, {autoAlpha:0, ease: sio}, 'tagline_5')
.from(txt_5_1, 1, {autoAlpha:0, ease: sio}, 'tagline_5')
.staggerFrom([txt_5_2,txt_5_3], 1, {autoAlpha:0, ease: sio}, 0.5, 'tagline_5+=1')

.add('tagline_6', '+=1')
.to(car_black, 1, {autoAlpha:0, ease: pn}, 'tagline_6')
.to(car_red, 1, {autoAlpha:0, ease: pn}, 'tagline_6')
.to(tagline_5, 1, {autoAlpha:0, ease: sio}, 'tagline_6')
.from(black, 0.5, {autoAlpha:0, ease: pn}, 'tagline_6')
.staggerFrom([txt_6_1,txt_6_2,txt_6_3,txt_6_4,txt_6_5,garant], 1, {autoAlpha:0, ease: sio}, 0.5, 'tagline_6+=1')

.add('legal', '+=4')
.call(addEL)
.from(cadr_legal, 1, {autoAlpha:0, ease: pn}, 'legal')
.from(btn_dealer, 1, {autoAlpha:0, ease: pn}, 'legal+=1')
.to(legal, 8, {y:'-=650', ease: pn}, 'legal+=2')
.call(removeEL)

.add('dealer', '+=1')
.from(cadr_dealer, 0.5, {autoAlpha:0, ease: pn}, 'dealer')

.add('logo', '+=1')
.from(cadr_logo, 0.5, {autoAlpha:0, ease: pn}, 'logo')

.add('fin', '+=1')
.to(white, 1, {autoAlpha:1, ease: pn}, 'fin')

//.call(function () {timeline.stop();})

.call(function () {
    timeline.seek('repeat');
})
;

TweenMax.from(str3, 1, {x:-8, autoAlpha:0, repeat:-1, ease:sio});
TweenMax.to(str2, 1, {x:8, repeat:-1, ease:sio});
TweenMax.to(str1, 1, {x:8, autoAlpha:0, repeat:-1, ease:sio});

function createLineTween() {
  var path_rectangle = {length:0, pathLength:path.getTotalLength()};
  var tween = TweenMax.to(path_rectangle, 1, {length:path_rectangle.pathLength, ease: Power0.easeNone, onUpdate:drawLine, onUpdateParams:[path_rectangle, path], immediateRender:true});
  return tween;
}

function drawLine(obj, svg) {
 svg.style.strokeDasharray = [obj.length, obj.pathLength].join(' ');
}


