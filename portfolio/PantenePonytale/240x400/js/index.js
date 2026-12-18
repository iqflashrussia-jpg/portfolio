var p2io = Power2.easeInOut,
    p2i = Power2.easeIn,
    p2o = Power2.easeOut,
    p4io = Power4.easeInOut,
    p4i = Power4.easeIn,
    p4o = Power4.easeOut,
    bo = Back.easeOut;

var grad_start = document.getElementById("grad_start"),
    logo = document.getElementById("logo"),
    legal_btn = document.getElementById("legal_btn"),
    legal = document.getElementById("legal"),
    btn_go = document.getElementById("btn_go"),
    wave = document.getElementById("wave"),
    txt_shampoo = document.getElementById("txt_shampoo"),
    tagline_5 = document.getElementById("tagline_5"),
    tagline_4 = document.getElementById("tagline_4"),
    tagline_3 = document.getElementById("tagline_3"),
    tagline_2 = document.getElementById("tagline_2"),
    tagline_1 = document.getElementById("tagline_1"),
    shampoo = document.getElementById("shampoo"),
    prizes = document.getElementById("prizes"),
    magazine = document.getElementById("magazine"),
    dev = document.getElementById("dev"),
    grad = document.getElementById("grad"),
    signs = document.getElementById("signs"),
    dev_vector = document.getElementById("dev_vector"),
    dev_rastr = document.getElementById("dev_rastr"),
    box_6 = document.getElementById("box_6"),
    box_5 = document.getElementById("box_5"),
    box_4 = document.getElementById("box_4"),
    box_3 = document.getElementById("box_3"),
    box_2 = document.getElementById("box_2"),
    box_1 = document.getElementById("box_1"),
    txt_1_1 = document.getElementById("txt_1_1"),
    txt_1_2 = document.getElementById("txt_1_2"),
    txt_1_3 = document.getElementById("txt_1_3"),
    txt_1_4 = document.getElementById("txt_1_4"),
    txt_1_5 = document.getElementById("txt_1_5"),
    txt_day = document.getElementById("txt_day"),
    m1 = document.getElementById("m1"),
    m2 = document.getElementById("m2"),
    m3 = document.getElementById("m3"),
    blink_1 = document.getElementById("blink_1"),
    txt_2_1 = document.getElementById("txt_2_1"),
    txt_2_2 = document.getElementById("txt_2_2"),
    blink_2 = document.getElementById("blink_2"),
    txt_3_1 = document.getElementById("txt_3_1"),
    txt_3_2 = document.getElementById("txt_3_2"),
    blink_3 = document.getElementById("blink_3"),
    txt_4_1 = document.getElementById("txt_4_1"),
    txt_4_2 = document.getElementById("txt_4_2"),
    txt_4_3 = document.getElementById("txt_4_3"),
    blink_4 = document.getElementById("blink_4"),
    txt_5_1 = document.getElementById("txt_5_1"),
    txt_5_2 = document.getElementById("txt_5_2"),
    txt_5_3 = document.getElementById("txt_5_3"),
    blink_5 = document.getElementById("blink_5"),
    txt_shampoo_1 = document.getElementById("txt_shampoo_1"),
    txt_shampoo_2 = document.getElementById("txt_shampoo_2"),
    txt_shampoo_mask_1 = document.getElementById("txt_shampoo_mask_1"),
    txt_shampoo_mask_2 = document.getElementById("txt_shampoo_mask_2"),
    timeline = new TimelineLite();

timeline
.add('repeat')
.set([legal,txt_shampoo], {autoAlpha:0})

.add("start")
.to(grad_start, 1, {autoAlpha:0, ease:p2io}, "start")
.from(txt_1_1, 1, {autoAlpha:0, x:"-=100", ease:p2io}, "start")
.staggerTo([m1, m2, m3], 1, {x:"+=200", ease: p2io}, 0.2, "start")
.from(txt_1_3, 1, {autoAlpha:0, x:"-=100", ease:p2io}, "start")
.from(txt_1_4, 1, {autoAlpha:0, y:"+=100", ease:p2io}, "start")
.from(txt_1_5, 1, {autoAlpha:0, x:"+=100", ease:p2io}, "start")
.from(blink_1, 2, {x:"-=200", ease:p2o}, "start+=1")

.add("dev")
.to(tagline_1, 1, {autoAlpha:0, ease:p2io}, "dev")
.from(dev, 1, {autoAlpha:0, ease:p2io}, "dev+=0.5")
.from(txt_2_1, 1, {autoAlpha:0, x:"-=100", ease:p2io}, "dev+=0.5")
.from(txt_2_2, 1, {autoAlpha:0, x:"+=100", ease:p2io}, "dev+=0.5")
.from(blink_2, 2, {x:"-=200", ease:p2o}, "dev+=1.5")

.add("tagline_3")
.to(txt_2_1, 1, {autoAlpha:0, x:"+=100", ease:p2io}, "tagline_3")
.to(txt_2_2, 1, {autoAlpha:0, x:"-=100", ease:p2io}, "tagline_3")
.from(txt_3_1, 1, {autoAlpha:0, x:"-=100", ease:p2io}, "tagline_3+=0.5")
.from(txt_3_2, 1, {autoAlpha:0, x:"+=100", ease:p2io}, "tagline_3+=0.5")
.to(dev_vector, 1, {autoAlpha:0, ease:p2io}, "tagline_3+=0.5")
.from(signs, 0.5, {scale:4, autoAlpha:0, transformOrigin:"50% 50%", ease:bo}, "tagline_3+=1")
.from(blink_3, 2, {x:"-=200", ease:p2o}, "tagline_3+=1.5")

.add("tagline_4")
.to(txt_3_1, 1, {autoAlpha:0, x:"+=100", ease:p2io}, "tagline_4")
.to(txt_3_2, 1, {autoAlpha:0, x:"-=100", ease:p2io}, "tagline_4")
.to(dev, 1, {autoAlpha:0, ease:p2io}, "tagline_4")
.staggerFrom([txt_4_1, txt_4_2], 1, {x:"-=250", ease: p2io}, 0.2, "tagline_4+=0.5")
.from(txt_4_3, 1, {autoAlpha:0, x:"+=100", ease:p2io}, "tagline_4+=0.5")
.from(magazine, 1, {scale:0.8, autoAlpha:0, rotation:-15, transformOrigin:"50% 50%", ease:p2o}, "tagline_4+=0.5")
.from(blink_4, 2, {x:"-=200", ease:p2o}, "tagline_4+=1.5")

.add("tagline_5")
.to(tagline_4, 1, {autoAlpha:0, ease:p2io}, "tagline_5")
.to(magazine, 1, {autoAlpha:0, ease:p2io}, "tagline_5")
.from(txt_5_1, 1, {autoAlpha:0, x:"-=100", ease:p2io}, "tagline_5+=0.5")
.from(txt_5_2, 1, {autoAlpha:0, x:"+=100", ease:p2io}, "tagline_5+=0.5")
.from(txt_5_3, 1, {autoAlpha:0, x:"-=100", ease:p2io}, "tagline_5+=0.5")
.from(shampoo, 1, {scale:1.2, autoAlpha:0, transformOrigin:"50% 50%", ease:bo}, "tagline_5+=0.5")
.staggerFrom([box_1, box_2, box_3], 1, {autoAlpha:0, x:"+=100", rotation:"+=15", transformOrigin:"50% 50%", ease: p2io}, 0.1, "tagline_5+=0.5")
.staggerFrom([box_4, box_5, box_6], 1, {autoAlpha:0, x:"-=100", rotation:"-=15", transformOrigin:"50% 50%", ease: p2io}, 0.1, "tagline_5+=0.5")
.from(blink_5, 2, {x:"-=200", ease:p2o}, "tagline_5+=1.5")
.set(txt_shampoo, {autoAlpha:1}, "tagline_5+=1.5")
.staggerTo([txt_shampoo_mask_1, txt_shampoo_mask_2], 1, {x:"+=100", autoAlpha:0, ease: p2io}, 0.2, "tagline_5+=1.5")
.from(btn_go, 0.5, {scale:1.5, autoAlpha:0, transformOrigin:"50% 50%", ease:bo}, "tagline_5+=2")
.from(legal_btn, 1, {autoAlpha:0, ease:p2io}, "tagline_5+=2")

.call(function () {
    	legal_btn.onmouseover =  function(e) {
            TweenLite.to(legal, 0.5, {autoAlpha:1, ease:p2io});
        }
        legal_btn.onmouseout =  function(e) {
            TweenLite.to(legal, 0.5, {autoAlpha:0, ease:p2io});
        }
})

.add("fin", "+=5")
.to(grad_start, 1, {autoAlpha:1, ease:p2io}, "fin")
.to(legal_btn, 1, {autoAlpha:0, ease:p2io}, "fin")

.call(function () {
    timeline.seek('repeat');
})
;
