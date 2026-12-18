var num = false,
    sio = Sine.easeInOut,
    so = Sine.easeOut;

var info_1 = document.getElementById("info_1"),
    logo_city = document.getElementById("logo_city"),
    city = document.getElementById("city"),
    grd_1 = document.getElementById("grd_1"),
    tagline_1 = document.getElementById("tagline_1"),
    interior = document.getElementById("interior"),
    color_1 = document.getElementById("color_1"),
    polygon = document.getElementById("polygon"),
    tagline_2 = document.getElementById("tagline_2"),
    polygon_sm_1 = document.getElementById("polygon_sm_1"),
    txt_2_1 = document.getElementById("txt_2_1"),
    polygon_sm_2 = document.getElementById("polygon_sm_2"),
    txt_2_2 = document.getElementById("txt_2_2"),
    polygon_sm_3 = document.getElementById("polygon_sm_3"),
    txt_2_3 = document.getElementById("txt_2_3"),
    polygon_sm_4 = document.getElementById("polygon_sm_4"),
    txt_2_4 = document.getElementById("txt_2_4"),
    color_2 = document.getElementById("color_2"),
    plan = document.getElementById("plan"),
    tagline_3 = document.getElementById("tagline_3"),
    txt_3_1 = document.getElementById("txt_3_1"),
    btn_sm_cont = document.getElementById("btn_sm_cont"),
    btn_sm_pl = document.getElementById("btn_sm_pl"),
    btn_sm_txt = document.getElementById("btn_sm_txt"),
    btn_sm_str = document.getElementById("btn_sm_str"),
    color_3 = document.getElementById("color_3"),
    tagline_4_1_cont = document.getElementById("tagline_4_1_cont"),
    color_4_1 = document.getElementById("color_4_1"),
    line_1 = document.getElementById("line_1"),
    txt_4_1 = document.getElementById("txt_4_1"),
    txt_4_2 = document.getElementById("txt_4_2"),
    tagline_4_2_cont = document.getElementById("tagline_4_2_cont"),
    color_4_2 = document.getElementById("color_4_2"),
    line_2 = document.getElementById("line_2"),
    txt_4_3 = document.getElementById("txt_4_3"),
    txt_4_4 = document.getElementById("txt_4_4"),
    tagline_4_3_cont = document.getElementById("tagline_4_3_cont"),
    color_4_3 = document.getElementById("color_4_3"),
    line_3 = document.getElementById("line_3"),
    txt_4_5 = document.getElementById("txt_4_5"),
    txt_4_6 = document.getElementById("txt_4_6"),
    txt_4_7 = document.getElementById("txt_4_7"),
    color_4 = document.getElementById("color_4"),
    logo_urban = document.getElementById("logo_urban"),
    btn_big_cont = document.getElementById("btn_big_cont"),
    btn_big_frame = document.getElementById("btn_big_frame"),
    btn_big_txt = document.getElementById("btn_big_txt"),
    btn_big_str = document.getElementById("btn_big_str"),
    arch = document.getElementById("arch"),
    info_2 = document.getElementById("info_2"),
    polygon_middle = document.getElementById("polygon_middle"),
    tagline_5 = document.getElementById("tagline_5"),
    white_pl = document.getElementById("white_pl"),
    timeline = new TimelineLite();

timeline
.add('repeat')
.set(color_1, {alpha:0.8})

.add("cadr_1")
.to(white_pl, 2, {autoAlpha:0, ease:sio}, "cadr_1")
.to(city, 5, {x:-350, ease:so}, "cadr_1")
.from(grd_1, 1, {autoAlpha:0, ease:sio}, "cadr_1+=3")
.from(tagline_1, 1, {autoAlpha:0, ease:sio}, "cadr_1+=3")

.add("cadr_2", "+=1")
.from(interior, 1, {autoAlpha:0, ease:sio}, "cadr_2")
.from(color_1, 1, {autoAlpha:0, ease:sio}, "cadr_2+=2")

.add("cadr_2_1", "-=1")
.staggerFrom([polygon,tagline_2], 1, {autoAlpha:0, ease: sio}, 0.5, "cadr_2_1")
.staggerTo([tagline_2,polygon], 1, {autoAlpha:0, ease: sio}, 0.5, "cadr_2_1+=4")

.add("cadr_2_2", "-=1")
.staggerFrom([polygon_sm_1,txt_2_1,polygon_sm_2,txt_2_2,polygon_sm_3,txt_2_3,polygon_sm_4,txt_2_4], 0.5, {autoAlpha:0, ease: sio}, 0.3, "cadr_2_2")

.add("cadr_3", "+=2")
.from(color_2, 1, {autoAlpha:0, ease:sio}, "cadr_3")
.from(plan, 1, {autoAlpha:0, ease:sio}, "cadr_3+=0.5")
.from(tagline_3, 1, {autoAlpha:0, ease:sio}, "cadr_3+=0.5")

.add("cadr_3_1", "+=1")
.to(plan, 1, {scaleX:0.4, scaleY:0.4, x:"-=70", y:"-=60", ease:sio}, "cadr_3_1")
.from(txt_3_1, 1, {autoAlpha:0, ease:sio}, "cadr_3_1+=0.5")
.from(btn_sm_cont, 1, {autoAlpha:0, ease:sio}, "cadr_3_1+=1")

.to( btn_sm_str, 0.5, {x:"+=5", ease:sio}, "cadr_3_1+=1.5")
.to( btn_sm_str, 0.5, {x:"-=5", ease:sio}, "cadr_3_1+=2")
.to( btn_sm_str, 0.5, {x:"+=5", ease:sio}, "cadr_3_1+=2.5")
.to( btn_sm_str, 0.5, {x:"-=5", ease:sio}, "cadr_3_1+=3")

.add("cadr_4")
.from(color_3, 1, {autoAlpha:0, ease:sio}, "cadr_4")
.staggerFrom([tagline_4_1_cont,tagline_4_2_cont,tagline_4_3_cont], 1, {autoAlpha:0, ease: sio}, 0.5, "cadr_4+=0.5")

.add("cadr_5", "+=2")
.from(color_4, 1, {autoAlpha:0, ease:sio}, "cadr_5")
.from(logo_urban, 1, {autoAlpha:0, ease:sio}, "cadr_5+=0.5")
.from(btn_big_cont, 1, {autoAlpha:0, ease:sio}, "cadr_5+=1")

.to(btn_big_str, 0.5, {x:"+=5", ease:sio}, "cadr_5+=1.5")
.to(btn_big_str, 0.5, {x:"-=5", ease:sio}, "cadr_5+=2")
.to(btn_big_str, 0.5, {x:"+=5", ease:sio}, "cadr_5+=2.5")
.to(btn_big_str, 0.5, {x:"-=5", ease:sio}, "cadr_5+=3")

.add("cadr_6", "+=2")
.to(info_1, 1, {autoAlpha:0, ease:sio}, "cadr_6")
.to(logo_city, 1, {autoAlpha:0, ease:sio}, "cadr_6")
.from(arch, 1, {autoAlpha:0, ease:sio}, "cadr_6")
.from(info_2, 1, {autoAlpha:0, ease:sio}, "cadr_6")
.from(polygon_middle, 1, {autoAlpha:0, ease:sio}, "cadr_6+=1")
.from(tagline_5, 1, {autoAlpha:0, ease:sio}, "cadr_6+=1.5")

//.call(function () {timeline.stop();})

.add("fin", "+=2")
.to(white_pl, 2, {autoAlpha:1, ease:sio}, "fin")

.call(function () {
    timeline.seek('repeat');
})
;
