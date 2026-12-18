var p1io = Power1.easeInOut,
    p1i = Power1.easeIn,
    p1o = Power1.easeOut,
    p2io = Power2.easeInOut,
    p2i = Power2.easeIn,
    p2o = Power2.easeOut,
    p4io = Power4.easeInOut,
    p4i = Power4.easeIn,
    p4o = Power4.easeOut;

var black = document.getElementById("black"),
    sport_logo_mc = document.getElementById("sport_logo_mc"),
    audi_logo_mc = document.getElementById("audi_logo_mc"),
    dealer_mc = document.getElementById("dealer_mc"),
    btn_go = document.getElementById("btn_go"),
    str = document.getElementById("str"),
    tagline_1 = document.getElementById("tagline_1"),
    txt_1_1 = document.getElementById("txt_1_1"),
    txt_1_2 = document.getElementById("txt_1_2"),
    txt_1_3 = document.getElementById("txt_1_3"),
    tagline_2 = document.getElementById("tagline_2"),
    txt_2_1 = document.getElementById("txt_2_1"),
    txt_2_2 = document.getElementById("txt_2_2"),
    legal_min_rastr_1 = document.getElementById("legal_min_rastr_1"),
    legal_min_rastr_2 = document.getElementById("legal_min_rastr_2"),
    car = document.getElementById("car"),
    headlights = document.getElementById("headlights"),
    wheelmc_1 = document.getElementById("wheelmc_1"),
    wheel_1 = document.getElementById("wheel_1"),
    wheelmc_2 = document.getElementById("wheelmc_2"),
    wheel_2 = document.getElementById("wheel_2"),
    car_det = document.getElementById("car_det"),
    car_body = document.getElementById("car_body"),
    wheel_stop = document.getElementById("wheel_stop"),
    wheel_move = document.getElementById("wheel_move"),
    shadow = document.getElementById("shadow"),
    futuristic_bg = document.getElementById("futuristic_bg"),
    timeline = new TimelineLite();

timeline
.add('repeat')
.set([headlights], {autoAlpha:0})

.add("start")
.to(black, 1, {autoAlpha:0, ease:p2io}, "start")

.add("car")
.from(car, 3, {rotation:0.01, scale:0.6, x:"+=240", y:"+=20", ease:p2o}, "car")
.staggerFrom([wheel1, wheel_2], 3, {rotation:"+=805", transformOrigin:"50% 50%", ease: p2o}, 0, "car")

.add("wheel")
.to(wheel_1, 3, {rotation:0.01, autoAlpha:0, scaleX:1.6, x:"-=25", ease:p2io}, "wheel")
.to(wheel_2, 3, {rotation:0.01, autoAlpha:0, ease:p2io}, "wheel")
.to(wheel_move, 3, {autoAlpha:0, ease:p2io}, "wheel")
.to(car_det, 3, {autoAlpha:0, ease:p2io}, "wheel")
.from(wheel_stop, 3, {autoAlpha:0, ease:p2io}, "wheel")

.add("tagline_1")
.staggerFrom([txt_1_1, txt_1_2, txt_1_3], 0.5, {rotation:0.01, autoAlpha:0, x:"-=300", ease: p4o}, 0.2, "tagline_1")

.add("tagline_2", "+=2")
.staggerTo([txt_1_1, txt_1_2, txt_1_3], 0.5, {autoAlpha:0, ease: p4i}, 0, "tagline_2")
.staggerFrom([txt_2_1, txt_2_2], 0.5, {rotation:0.01, autoAlpha:0, x:"-=300", ease: p4o}, 0.2, "tagline_2+=0.5")
.from(legal_min_rastr_2, 1, {autoAlpha:0, ease:p2io}, "tagline_2+=0.5")
.from(btn_go, 1, {autoAlpha:0, ease:p2io}, "tagline_2+=1")

.add("headlights")
.to(headlights, 0.3, {autoAlpha:1, ease:p2io}, "headlights")
.to(headlights, 0.3, {autoAlpha:0, ease:p2io}, "headlights+=0.3")
.to(headlights, 0.3, {autoAlpha:1, ease:p2io}, "headlights+=0.6")
.to(headlights, 0.3, {autoAlpha:0, ease:p2io}, "headlights+=0.9")

.add("str")
.to(str, 0.3, {x:"+=5", ease:p2io}, "str")
.to(str, 0.3, {x:"-=5", ease:p2io}, "str+=0.3")
.to(str, 0.3, {x:"+=5", ease:p2io}, "str+=0.6")
.to(str, 0.3, {x:"-=5", ease:p2io}, "str+=0.9")

.add("dealer_mc", "+=2")
.from(dealer_mc, 1, {autoAlpha:0, ease:p2io}, "dealer_mc")

.add("audi_logo_mc", "+=2")
.from(audi_logo_mc, 1, {autoAlpha:0, ease:p2io}, "audi_logo_mc")

.add("sport_logo_mc", "+=2")
.from(sport_logo_mc, 1, {autoAlpha:0, ease:p2io}, "sport_logo_mc")

.add("fin", "+=2")
.to(black, 1, {autoAlpha:1, ease:p2io}, "fin")

.call(function () {
    timeline.seek('repeat');
})
;
