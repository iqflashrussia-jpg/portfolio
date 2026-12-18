var sio = Sine.easeInOut,
    si = Sine.easeIn,
    so = Sine.easeOut;

var mainLink = document.getElementById("mainLink"),
    btn_go = document.getElementById("btn_go"),
    btn_start = document.getElementById("btn_start"),
    white = document.getElementById("white"),
    mask_line = document.getElementById("mask_line"),
    logo_loreal = document.getElementById("logo_loreal"),
    logo_pl = document.getElementById("logo_pl"),
    tagline_1 = document.getElementById("tagline_1"),
    txt_1_1 = document.getElementById("txt_1_1"),
    txt_1_2 = document.getElementById("txt_1_2"),
    tagline_2 = document.getElementById("tagline_2"),
    txt_2_1 = document.getElementById("txt_2_1"),
    logo_smartbond = document.getElementById("logo_smartbond"),
    start_txt = document.getElementById("start_txt"),
    start_txt_1 = document.getElementById("start_txt_1"),
    start_txt_2 = document.getElementById("start_txt_2"),
    tagline_3 = document.getElementById("tagline_3"),
    txt_3_1 = document.getElementById("txt_3_1"),
    txt_3_2 = document.getElementById("txt_3_2"),
    tagline_4 = document.getElementById("tagline_4"),
    txt_4_1 = document.getElementById("txt_4_1"),
    txt_4_2 = document.getElementById("txt_4_2"),
    txt_4_3 = document.getElementById("txt_4_3"),
    txt_4_4 = document.getElementById("txt_4_4"),
    txt_4_5 = document.getElementById("txt_4_5"),
    btn = document.getElementById("btn"),
    bl = document.getElementById("bl"),
    dev_2 = document.getElementById("dev_2"),
    bottle_white = document.getElementById("bottle_white"),
    bottle_1 = document.getElementById("bottle_1"),
    btl_1 = document.getElementById("btl_1"),
    bottle_2 = document.getElementById("bottle_2"),
    btl_2 = document.getElementById("btl_2"),
    bottle_3 = document.getElementById("bottle_3"),
    btl_3 = document.getElementById("btl_3"),
    dev_1 = document.getElementById("dev_1"),
    brush = document.getElementById("brush"),
    masked_hair = document.getElementById("masked_hair"),
    wt_hair = document.getElementById("wt_hair"),
    hair_blonde = document.getElementById("hair_blonde"),
    myTimeout,
    timeline = new TimelineMax();

timeline
.set([mainLink,btn_go,btn_start,txt_4_1,txt_4_2,bottle_white,masked_hair], {autoAlpha:0})

.add('repeat')

.add('tagline_1')
.set(mask_line, {attr: {x:'-=800'}}, 'tagline_1')
.to(white, 1, {autoAlpha:0, ease:sio}, 'tagline_1')
.staggerFrom([txt_1_1,txt_1_2], 0.5, {y:"+=20", autoAlpha:0, ease:sio}, 0.3, 'tagline_1')

.add('tagline_2', '+=1')
.staggerTo([txt_1_1,txt_1_2], 0.5, {autoAlpha:0, ease:sio}, 0, 'tagline_2')
.staggerFrom([txt_2_1,logo_smartbond], 0.5, {y:"+=20", autoAlpha:0, ease:sio}, 0.3, 'tagline_2+=0.5')

.from(brush, 2, {x:'+=210', y:'+=210', ease:sio}, 'tagline_2+=1')
.staggerFrom([start_txt_1,start_txt_2], 0.5, {y:"+=20", autoAlpha:0, ease:sio}, 0.3, 'tagline_2+=1')

.add('stop')

.set(btn_start, {autoAlpha:1}, 'stop')

.call(function () {

    timeline.stop();

    btn_start.onmouseover =  function(e) {
            clearTimeout(myTimeout);
            TweenMax.to(brush, 1, {x:'-=250', y:'-=250', ease:sio});
            timeline.play();
        }

    myTimeout = setTimeout(
        function() {
            TweenMax.to(brush, 1, {x:'-=250', y:'-=250', ease:sio});
            timeline.play();
        }, 6000);

})

.add('brush', '+=1')
.set([btn_start], {autoAlpha:0}, 'brush')
.set([mainLink], {autoAlpha:1}, 'brush')
.set([masked_hair], {autoAlpha:1}, 'brush')

.to(start_txt, 1, {autoAlpha:0, ease:sio}, 'brush')

.to(brush, 4, {x:'+=500', y:'+=500', ease:sio}, 'brush+=0.5')

.to(mask_line, 4, {attr: {x:'+=500'}, ease:sio}, 'brush+=0.5')
.to(mask_line, 1, {attr: {width:'1000', height:'1000', x:'-500', y:'-500' }, ease:sio}, 'brush+=5')

.add('dev_1')
.to(txt_2_1, 1, {autoAlpha:0, ease:sio}, 'dev_1')
.from(logo_pl, 1, {x:'+=300', ease:sio}, 'dev_1')
.from(wt_hair, 1, {autoAlpha:0, ease:sio}, 'dev_1')

.from(gag_1, 1, {autoAlpha:0, ease:sio}, 'dev_1+=0.5')
.from(dev_1, 1, {x:'+=50', ease:sio}, 'dev_1+=1')
.staggerFrom([txt_3_1,txt_3_2], 0.5, {y:"+=20", autoAlpha:0, ease:sio}, 0.3, 'dev_1+=1')

.add('btl', '+=1')
.to(white, 0.5, {autoAlpha:1, ease:sio}, 'btl')

.set([txt_3_1,txt_3_2], {autoAlpha:0}, 'btl+=0.5')
.set([txt_4_1,txt_4_2,bottle_white], {autoAlpha:1}, 'btl+=0.5')
.to(white, 0.5, {autoAlpha:0, ease:sio}, 'btl+=0.5')
.staggerFrom([txt_4_3,txt_4_4,txt_4_5], 0.5, {y:"+=20", autoAlpha:0, ease:sio}, 0.3, 'btl+=0.5')
.staggerFrom([btl_1,btl_2,btl_3], 1, {y:"-=100", autoAlpha:0, ease:sio}, 0.5, 'btl+=0.5')

.add('dev_2', '+=1')
.staggerTo([txt_4_3,txt_4_4,txt_4_5], 0.5, {autoAlpha:0, ease:sio}, 0, 'dev_2')
.from(btn, 0.5, {scale:1.2, autoAlpha:0, x:'-=20', y:'-=30', ease:sio}, 'dev_2')

.set([btn_go], {autoAlpha:1}, 'dev_2')

.staggerTo([bottle_1,bottle_2,bottle_3], 1, {x:"-=300", ease:sio}, 0.3, 'dev_2')
.from(dev_2, 1, {x:'+=300', ease:sio}, 'dev_2+=0.5')

.fromTo(bl, 1, {x:'-=220', ease:sio}, {x:'+=520', ease:sio}, 'dev_2+=1')

.add('fin', '+=1')
.to(white, 1, {autoAlpha:1, ease:sio}, 'fin')

//.call(function () {timeline.stop();})

.call(function () {
    timeline.seek('repeat');
})
;
