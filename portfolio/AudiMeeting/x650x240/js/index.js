var html = document.documentElement;
var client_w = html.clientWidth;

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
    right = document.getElementById("right"),
    left = document.getElementById("left"),
    tagline_right = document.getElementById("tagline_right"),
    tagline_left = document.getElementById("tagline_left"),
    tagline_dealer = document.getElementById("tagline_dealer"),
    txt_dealer_1 = document.getElementById("txt_dealer_1"),
    txt_dealer_2 = document.getElementById("txt_dealer_2"),
    tagline_meeting = document.getElementById("tagline_meeting"),
    txt_meeting_1 = document.getElementById("txt_meeting_1"),
    txt_meeting_2 = document.getElementById("txt_meeting_2"),
    tagline_list = document.getElementById("tagline_list"),
    t_list_1 = document.getElementById("t_list_1"),
    t_list_2 = document.getElementById("t_list_2"),
    t_list_3 = document.getElementById("t_list_3"),
    t_list_4 = document.getElementById("t_list_4"),
    t_list_5 = document.getElementById("t_list_5"),
    t_list_6 = document.getElementById("t_list_6"),
    t_list_7 = document.getElementById("t_list_7"),
    tagline_price = document.getElementById("tagline_price"),
    tagline_officially = document.getElementById("tagline_officially"),
    tagline_yourprice = document.getElementById("tagline_yourprice"),
    txt_yourprice_1 = document.getElementById("txt_yourprice_1"),
    txt_yourprice_2 = document.getElementById("txt_yourprice_2"),
    tagline_sell = document.getElementById("tagline_sell"),
    txt_sell_1 = document.getElementById("txt_sell_1"),
    txt_sell_2 = document.getElementById("txt_sell_2"),
    car_1 = document.getElementById("car_1"),
    car_2 = document.getElementById("car_2"),
    whellmc_1_1 = document.getElementById("whellmc_1_1"),
    whellmc_1_2 = document.getElementById("whellmc_1_2"),
    whell_1_1 = document.getElementById("whell_1_1"),
    whell_1_2 = document.getElementById("whell_1_2"),
    whellmc_2_1 = document.getElementById("whellmc_2_1"),
    whellmc_2_2 = document.getElementById("whellmc_2_2"),
    whell_2_1 = document.getElementById("whell_2_1"),
    whell_2_2 = document.getElementById("whell_2_2"),
    timeline = new TimelineLite();

var onResize = function () {
    client_w = html.clientWidth;
    if (client_w <= 720) {
        TweenLite.set(car_1, {scale:1, x:0, y:0})
        TweenLite.set(car_2, {scale:1, x:-5, y:0})
        TweenLite.set(tagline_price, {x:+10})
        TweenLite.set(tagline_officially, {x:-10})
    }
    if (client_w > 720 && client_w < 840) {
        TweenLite.set(car_1, {scale:1.2, x:-50, y:-10})
        TweenLite.set(car_2, {scale:1.2, x:0, y:-10})
        TweenLite.set(tagline_price, {x:-20})
        TweenLite.set(tagline_officially, {x:+40})
    }
    if (client_w >= 840 && client_w < 960) {
        TweenLite.set(car_1, {scale:1.4, x:-100, y:-20})
        TweenLite.set(car_2, {scale:1.4, x:+20, y:-20})
        TweenLite.set(tagline_price, {x:-60})
        TweenLite.set(tagline_officially, {x:+60})
    }
    if (client_w >= 960) {
        TweenLite.set(car_1, {scale:1.6, x:-160, y:-30})
        TweenLite.set(car_2, {scale:1.6, x:+40, y:-30})
        TweenLite.set(tagline_price, {x:-100})
        TweenLite.set(tagline_officially, {x:+120})
    }
};
window.onresize = onResize;
onResize();

timeline
.add('repeat')

.set(tagline_price, {x:+10})
.set(tagline_officially, {x:-20})
.set(tagline_list, {x:+20})

.add("start")
.to(wt_start, 1, {autoAlpha:0, ease:p2io}, "start")
.from(right, 1.5, {x:"-=1000", ease:p2io}, "start")
.staggerFrom([txt_sell_1, txt_sell_2], 1, {x:"-=300", ease: p4o}, 0.2, "start+=1.5")
.from(car_1, 2, {x:"-=900", autoAlpha:0, ease:p4o}, "start+=1.5")
.staggerFrom([wheel_1_1, wheel_1_2], 2, {rotation:"-=720", transformOrigin:"50% 50%", ease: p4o}, 0, "start+=1.5")

.add("tagline_yourprice")
.staggerTo([txt_sell_1, txt_sell_2], 1, {x:"+=600", autoAlpha:0, ease: p4i}, 0.2, "tagline_yourprice")
.staggerFrom([txt_yourprice_1, txt_yourprice_2], 1, {x:"-=300", ease: p4o}, 0.2, "tagline_yourprice+=1")

.add("tagline_dealer")
.staggerTo([txt_yourprice_1, txt_yourprice_2], 1, {x:"+=600", autoAlpha:0, ease: p4i}, 0.2, "tagline_dealer")
.from(left, 1.5, {x:"-=2000", ease:p2io}, "tagline_dealer+=0.5")
.to(right, 1.5, {x:"+=2000", ease:p2io}, "tagline_dealer+=0.5")
.staggerFrom([txt_dealer_1, txt_dealer_2], 1, {x:"-=600", autoAlpha:0, ease: p4o}, 0.2, "tagline_dealer+=1.5")

.add("tagline_meeting")
.staggerTo([txt_dealer_1, txt_dealer_2], 1, {x:"+=600", autoAlpha:0, ease: p4i}, 0.2, "tagline_meeting")
.staggerFrom([txt_meeting_1, txt_meeting_2], 1, {x:"-=600", autoAlpha:0, ease: p4o}, 0.2, "tagline_meeting+=1")

.add("tagline_list")
.staggerTo([txt_meeting_1, txt_meeting_2], 1, {x:"+=600", autoAlpha:0, ease: p4i}, 0.2, "tagline_list")
.staggerFrom([t_list_1, t_list_2, t_list_3, t_list_4, t_list_5, t_list_6, t_list_7], 1, {autoAlpha:0, ease: p4o}, 0.2, "tagline_list+=1")

.add("tagline_list_out", "+=2")
.staggerTo([t_list_1, t_list_2, t_list_3, t_list_4, t_list_5, t_list_6, t_list_7], 1, {autoAlpha:0, ease: p4o}, 0.1, "tagline_list_out")
.to(left, 1.5, {x:"-=2000", ease:p2io}, "tagline_list_out+=0.5")

.add("tagline_price")
.set([tagline_officially], {x:"+=10"}, "tagline_price")
.staggerFrom([tagline_price, tagline_officially], 2, {autoAlpha:0, ease: p4o}, 1, "tagline_price")

.call(function () {
    timeline.stop();
})

.add("legal")
.from(legal, 2, {autoAlpha:0, ease:p2io}, "legal")

.add("logo", "+=2")
.from(logo, 2, {autoAlpha:0, ease:p2io}, "logo")

.add("fin", "+=1")
.to(wt_start, 1, {autoAlpha:1, ease:p2io}, "fin")


.call(function () {
    timeline.seek('repeat');
})
;
