var P1io = Power1.easeInOut,
    no = Power0.easeNone;

var white = document.getElementById('white'),

    tagline_1 = document.getElementById('tagline_1'),

    tagline_2 = document.getElementById('tagline_2'),

    tagline_3 = document.getElementById('tagline_3'),

    tagline_4 = document.getElementById('tagline_4'),
    txt_4_1 = document.getElementById('txt_4_1'),
    txt_4_2 = document.getElementById('txt_4_2'),
    txt_4_3 = document.getElementById('txt_4_3'),

    tagline_5 = document.getElementById('tagline_5'),
    txt_5_1 = document.getElementById('txt_5_1'),
    txt_5_2 = document.getElementById('txt_5_2'),
    txt_5_3 = document.getElementById('txt_5_3'),
    txt_5_4 = document.getElementById('txt_5_4'),
    txt_5_5 = document.getElementById('txt_5_5'),
    txt_5_6 = document.getElementById('txt_5_6'),
    txt_5_7 = document.getElementById('txt_5_7'),
    txt_5_8 = document.getElementById('txt_5_8'),

    light_grd = document.getElementById('light_grd'),
    rnd_grd = document.getElementById('rnd_grd'),

    light = document.getElementById('light'),
    grd_1 = document.getElementById('grd_1'),
    grd_2 = document.getElementById('grd_2'),
    grd_3 = document.getElementById('grd_3'),
    grd_4 = document.getElementById('grd_4'),
    grd_5 = document.getElementById('grd_5'),

    btn = document.getElementById('btn'),
    btn_in = document.getElementById('btn_in'),
    btn_out = document.getElementById('btn_out'),

    frame = document.getElementById('frame'),
    img = document.getElementById('img'),

    timeline = new TimelineMax();

timeline

.call(function () {

    	btn_go.onmouseover =  function(e) {
            TweenMax.to(btn_in, 0.5, {autoAlpha:0, ease:no});
            TweenMax.to(btn_out, 0.5, {autoAlpha:1, ease:no});
        };
        btn_go.onmouseout =  function(e) {
            TweenMax.to(btn_in, 0.5, {autoAlpha:1, ease:no});
            TweenMax.to(btn_out, 0.5, {autoAlpha:0, ease:no});
        };

})

.add('repeat')

.set([btn_out], {autoAlpha:0})
.set([btn], {x:-3, y:2})
.set([logo], {x:13})
.set([img_cont], {x:77, y:170})
.set([img_cont], {scaleX:0.7, scaleY:0.7, transformOrigin:"50% 50%"})

.add('white')

.call(function () {

    TweenMax.to(img_cont, 5, {y:'-=140', ease:P1io});

})

.to(white, 1, {autoAlpha:0, ease:no}, 'white')

.add('tagline_1', '-=1')
.from(tagline_1, 1, {autoAlpha:0, ease:no}, 'tagline_1')

.add('tagline_2', '+=1')
.from(tagline_2, 1, {autoAlpha:0, ease:no}, 'tagline_2')
.to(img, 8, {scaleX:1, scaleY:1, transformOrigin:"50% 50%", x:'-=50', y:'-=30', ease:P1io}, 'tagline_2')

.add('tagline_3', '-=6')
.from(tagline_3, 1, {autoAlpha:0, ease:no}, 'tagline_3')

.add('tagline_4', '-=4')
.staggerTo([tagline_1,tagline_2,tagline_3], 0.5, {autoAlpha:0, ease:no}, 0, 'tagline_4')
.staggerFrom([[txt_4_1,txt_4_2],txt_4_3], 1, {autoAlpha:0, ease:P1io}, 0.2, 'tagline_4+=1')
.from(btn, 1, {autoAlpha:0, ease:no}, 'tagline_4+=1')

.add('tagline_5', '-=2')
.staggerTo([[txt_4_1,txt_4_2],txt_4_3], 0.5, {autoAlpha:0, ease:P1io}, 0.2, 'tagline_5')
.from(tagline_5, 1, {autoAlpha:0, ease:no}, 'tagline_5+=1')

//.call(function () {timeline.stop();})

.add('fin', '+=2')
.to(white, 2, {autoAlpha:1, ease:no}, 'fin')

.call(function () {
    timeline.seek('repeat');
})
;
