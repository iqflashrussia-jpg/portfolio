var p2io = Power2.easeInOut,
    p2i = Power2.easeIn,
    p2o = Power2.easeOut,
    p4io = Power4.easeInOut,
    p4i = Power4.easeIn,
    p4o = Power4.easeOut;

var wt_start = document.getElementById("wt_start"),
    tagline_cont = document.getElementById("tagline_cont"),
    logo = document.getElementById("logo"),
    legal = document.getElementById("legal"),
    twocar = document.getElementById("twocar"),
    tagline_6 = document.getElementById("tagline_6"),
    txt_6_1 = document.getElementById("txt_6_1"),
    txt_6_2 = document.getElementById("txt_6_2"),
    txt_6_3 = document.getElementById("txt_6_3"),
    tagline_5 = document.getElementById("tagline_5"),
    t_0_1 = document.getElementById("t_0_1"),
    t_0_2 = document.getElementById("t_0_2"),
    t_0_3 = document.getElementById("t_0_3"),
    t_1_1 = document.getElementById("t_1_1"),
    t_1_2 = document.getElementById("t_1_2"),
    t_1_3 = document.getElementById("t_1_3"),
    t_1_4 = document.getElementById("t_1_4"),
    t_1_5 = document.getElementById("t_1_5"),
    tagline_5_pl = document.getElementById("tagline_5_pl"),
    tagline_4 = document.getElementById("tagline_4"),
    txt_4_1 = document.getElementById("txt_4_1"),
    txt_4_2 = document.getElementById("txt_4_2"),
    tagline_3 = document.getElementById("tagline_3"),
    txt_3_1 = document.getElementById("txt_3_1"),
    txt_3_2 = document.getElementById("txt_3_2"),
    tagline_2 = document.getElementById("tagline_2"),
    txt_2_1 = document.getElementById("txt_2_1"),
    txt_2_2 = document.getElementById("txt_2_2"),
    tagline_1 = document.getElementById("tagline_1"),
    txt_1_1 = document.getElementById("txt_1_1"),
    txt_1_2 = document.getElementById("txt_1_2"),
    car_1 = document.getElementById("car_1"),
    car_2 = document.getElementById("car_2"),
    wheelmc_1_1 = document.getElementById("wheelmc_1_1"),
    wheelmc_1_2 = document.getElementById("wheelmc_1_2"),
    wheel_1_1 = document.getElementById("wheel_1_1"),
    wheel_1_2 = document.getElementById("wheel_1_2"),
    wheelmc_2_1 = document.getElementById("wheelmc_2_1"),
    wheelmc_2_2 = document.getElementById("wheelmc_2_2"),
    wheel_2_1 = document.getElementById("wheel_2_1"),
    wheel_2_2 = document.getElementById("wheel_2_2"),
    showcase_txt = document.getElementById("showcase_txt"),
    timeline = new TimelineLite();

timeline
.add('repeat')

.add("start")
.to(wt_start, 1, {autoAlpha:0, ease:p2io}, "start")
.from(twocar, 2, {x:"-=50", ease:p4o}, "start")
.from(car_1, 2, {x:"-=300", ease:p4o}, "start")
.staggerFrom([wheel_1_1, wheel_1_2], 2, {rotation:"-=360", transformOrigin:"50% 50%", ease: p4o}, 0, "start")
.staggerFrom([txt_1_1, txt_1_2], 1, {x:"-=200", ease: p4o}, 0.2, "start+=0.5")

.add("zoom")
.staggerTo([txt_1_1, txt_1_2], 1, {x:"+=250", ease: p4i}, 0.2, "zoom")
.to(twocar, 2, {scale:"-=0.475", x:"+=338", y:"+=192", ease:p2io}, "zoom")
.staggerFrom([txt_2_1, txt_2_2], 1, {x:"-=200", ease: p4o}, 0.2, "zoom+=1")

.add("move")
.to(twocar, 6, {x:"-=330", ease:p2io}, "move")
.fromTo(showcase_txt, 6, {x:"+=30", autoAlpha:1, ease:p2io}, {x:"-=30", autoAlpha:0, ease:p2io}, "move")
.staggerTo([txt_2_1, txt_2_2], 1, {x:"+=250", ease: p4i}, 0.2, "move")
.staggerFrom([txt_3_1, txt_3_2], 1, {x:"-=300", ease: p4o}, 0.2, "move+=1")

.staggerTo([txt_3_1, txt_3_2], 1, {x:"+=250", ease: p4i}, 0.2, "move+=2.5")
.staggerFrom([txt_4_1, txt_4_2], 1, {x:"-=300", ease: p4o}, 0.2, "move+=3.5")

.add("tagline_5")
.staggerTo([txt_4_1, txt_4_2], 1, {autoAlpha:0, ease: p4i}, 0.2, "tagline_5")
.staggerFrom([tagline_5_pl, t_0_1, t_0_2, t_0_3, t_1_1, t_1_2, t_1_3, t_1_4, t_1_5], 1, {autoAlpha:0, ease: p2io}, 0.2, "tagline_5+=1")

.add("tagline_6")
.staggerTo([t_0_1, t_0_2, t_0_3, t_1_1, t_1_2, t_1_3, t_1_4, t_1_5, tagline_5_pl], 1, {autoAlpha:0, ease: p2io}, 0.2, "tagline_6")
.staggerFrom([txt_6_1, txt_6_2, txt_6_3], 1, {x:"-=300", ease: p4o}, 0.2, "tagline_6+=2")

.add("car_out")
.to(car_2, 2, {x:"-=500", ease:p2i}, "car_out")
.staggerFrom([wheel_2_1, wheel_2_2], 2, {rotation:"+=360", transformOrigin:"50% 50%", ease: p2i}, 0, "car_out")

.add("legal-=1")
.from(legal, 2, {autoAlpha:0, ease:p2io}, "legal")
.staggerTo([txt_6_1, txt_6_2, txt_6_3], 1, {autoAlpha:0, ease: p4i}, 0.2, "legal")

.add("logo", "+=2")
.from(logo, 2, {autoAlpha:0, ease:p2io}, "logo")

.add("fin")
.to(wt_start, 1, {autoAlpha:1, ease:p2io}, "fin")

.call(function () {
    timeline.seek('repeat');
})
;
