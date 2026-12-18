var P2io = Power2.easeInOut,
    P2i = Power2.easeIn,
    P2o = Power2.easeOut,
    P3io = Power3.easeInOut,
    P3i = Power3.easeIn,
    P3o = Power3.easeOut,
    no = Power0.easeNone;

var white = document.getElementById('white'),
    btn = document.getElementById('btn'),
    btn_color = document.getElementById('btn_color'),
    str0 = document.getElementById('str0'),
    str1 = document.getElementById('str1'),
    str2 = document.getElementById('str2'),
    str3 = document.getElementById('str3'),
    cadr_logo = document.getElementById('cadr_logo'),
    rectangle_logo_black = document.getElementById('rectangle_logo_black'),
    logo = document.getElementById('logo'),
    cadr_legal = document.getElementById('cadr_legal'),
    rectangle_legal_black = document.getElementById('rectangle_legal_black'),
    legal = document.getElementById('legal'),
    cadr_garant = document.getElementById('cadr_garant'),
    rectangle_garant_black = document.getElementById('rectangle_garant_black'),
    garant = document.getElementById('garant'),
    cadr_cars = document.getElementById('cadr_cars'),
    tagline_1 = document.getElementById('tagline_1'),
    txt_1_1 = document.getElementById('txt_1_1'),
    txt_1_2 = document.getElementById('txt_1_2'),
    txt_1_3 = document.getElementById('txt_1_3'),
    tagline_2 = document.getElementById('tagline_2'),
    txt_2_1 = document.getElementById('txt_2_1'),
    txt_2_2 = document.getElementById('txt_2_2'),
    txt_2_3 = document.getElementById('txt_2_3'),
    txt_2_4 = document.getElementById('txt_2_4'),
    txt_2_5 = document.getElementById('txt_2_5'),
    txt_2_6 = document.getElementById('txt_2_6'),
    tagline_3 = document.getElementById('tagline_3'),
    txt_3_1 = document.getElementById('txt_3_1'),
    txt_3_2 = document.getElementById('txt_3_2'),
    txt_3_3 = document.getElementById('txt_3_3'),
    txt_3_4 = document.getElementById('txt_3_4'),
    txt_3_5 = document.getElementById('txt_3_5'),
    txt_3_6 = document.getElementById('txt_3_6'),
    tagline_4 = document.getElementById('tagline_4'),
    txt_4_1 = document.getElementById('txt_4_1'),
    txt_4_2 = document.getElementById('txt_4_2'),
    txt_4_3 = document.getElementById('txt_4_3'),
    txt_4_4 = document.getElementById('txt_4_4'),
    txt_4_5 = document.getElementById('txt_4_5'),
    red = document.getElementById('red'),
    car_red = document.getElementById('car_red'),
    snow_red = document.getElementById('snow_red'),
    snr_1 = document.getElementById('snr_1'),
    snr_2 = document.getElementById('snr_2'),
    wheel_red = document.getElementById('wheel_red'),
    blue = document.getElementById('blue'),
    car_blue = document.getElementById('car_blue'),
    snow_blue = document.getElementById('snow_blue'),
    snb_1 = document.getElementById('snb_1'),
    snb_2 = document.getElementById('snb_2'),
    wheel_blue = document.getElementById('wheel_blue'),
    bg = document.getElementById('bg'),
    timeline = new TimelineMax();

    TweenMax.from(str0, 1, {x:-6, autoAlpha:0, repeat:-1, ease:Power2.easeInOut});
    TweenMax.to(str1, 1, {x:6, repeat:-1, ease:Power2.easeInOut});
    TweenMax.to(str2, 1, {x:6, repeat:-1, ease:Power2.easeInOut});
    TweenMax.to(str3, 1, {x:6, autoAlpha:0, repeat:-1, ease:Power2.easeInOut});

timeline.timeScale(1.5);

timeline

.call(function () {

    	btn_go.onmouseover =  function(e) {
            TweenMax.to(btn_color, 0.5, {autoAlpha:1, ease:no});
        };
        btn_go.onmouseout =  function(e) {
            TweenMax.to(btn_color, 0.5, {autoAlpha:0, ease:no});
        };

    TweenMax.fromTo(snb_1, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:220, y:200, ease:no}, {scaleX:1.5, scaleY:1, autoAlpha:1, x:'-=300', y:'-=90', repeat:30, ease:no});
    TweenMax.fromTo(snb_2, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:320, y:200, ease:no}, {scaleX:1.5, scaleY:1, autoAlpha:1, x:'-=560', y:'-=80', repeat:30, repeatDelay:0.5, ease:no});

    TweenMax.fromTo(snb_3, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:160, y:240, ease:no}, {scaleX:2, scaleY:2, autoAlpha:0, x:'-100', y:'-=100', repeat:30, ease:no});
    TweenMax.fromTo(snb_4, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:130, y:240, ease:no}, {scaleX:2, scaleY:2, autoAlpha:0, x:'-40', y:'-=100', repeat:30, repeatDelay:0.5, ease:no});

    TweenMax.fromTo(snb_5, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:140, y:230, ease:no}, {scaleX:2, scaleY:2, autoAlpha:0, x:'-=110', y:'-=40', repeat:30, ease:no});
    TweenMax.fromTo(snb_6, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:130, y:220, ease:no}, {scaleX:1.2, scaleY:1.2, autoAlpha:0, x:'-=100', y:'-=20', repeat:30, repeatDelay:0.5, ease:no});

    TweenMax.to(car_blue, 5, {scaleX:1, scaleY:1, x:'-=20', repeat:-1, yoyo:true,  ease:P2io});

    TweenMax.fromTo(snr_1, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:200, y:280, ease:no}, {scaleX:2, scaleY:2, autoAlpha:1, x:'-250', y:'-=240', repeat:30, ease:no});
    TweenMax.fromTo(snr_2, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:200, y:300, ease:no}, {scaleX:1.5, scaleY:1, autoAlpha:1, x:'-180', y:'-=150', repeat:30, repeatDelay:0.5, ease:no});

    TweenMax.fromTo(snr_3, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:220, y:300, ease:no}, {scaleX:2, scaleY:2, autoAlpha:0, x:'-80', y:'-=160', repeat:30, ease:no});
    TweenMax.fromTo(snr_4, 0.5, {scaleX:0, scaleY:0, autoAlpha:1, x:210, y:290, ease:no}, {scaleX:2, scaleY:2, autoAlpha:0, x:'-80', y:'-=140', repeat:30, repeatDelay:0.5, ease:no});

    TweenMax.to(car_red, 5, {scaleX:1, scaleY:1, x:'+=10', repeat:-1, yoyo:true,  ease:P2io});

    TweenMax.fromTo(db_1, 1, {scaleX:0, scaleY:0, autoAlpha:1, x:160, y:230, ease:no}, {scaleX:1.5, scaleY:1.5, autoAlpha:0, x:'-=120', y:'-=30', repeat:30, ease:no});
    TweenMax.fromTo(db_2, 1, {scaleX:0, scaleY:0, autoAlpha:1, x:140, y:230, ease:no}, {scaleX:1.5, scaleY:1.5, autoAlpha:0, x:'-=120', y:'-=30', repeat:30, repeatDelay:.8, ease:no});

    TweenMax.fromTo(db_3, 1, {scaleX:0, scaleY:0, autoAlpha:1, x:230, y:220, ease:no}, {scaleX:1.5, scaleY:1.5, autoAlpha:0, x:'-=100', y:'-=40', repeat:30, ease:no});
    TweenMax.fromTo(db_4, 1, {scaleX:0, scaleY:0, autoAlpha:1, x:250, y:230, ease:no}, {scaleX:2, scaleY:2, autoAlpha:0, x:'-=160', y:'-=50', repeat:30, repeatDelay:.8, ease:no});

    TweenMax.fromTo(dr_1, 1, {scaleX:0, scaleY:0, autoAlpha:1, x:100, y:290, ease:no}, {scaleX:2.5, scaleY:2.5, autoAlpha:0, x:'-=280', y:'-=80', repeat:30, ease:no});
    TweenMax.fromTo(dr_2, 1, {scaleX:0, scaleY:0, autoAlpha:1, x:110, y:300, ease:no}, {scaleX:2, scaleY:2, autoAlpha:0, x:'-=300', y:'-=80', repeat:30, repeatDelay:.8, ease:no});

    TweenMax.fromTo(bg_sn_1, 1, {scaleX:1, scaleY:1, autoAlpha:.5, x:400, y:290, ease:no}, {scaleX:5, scaleY:5, autoAlpha:0, x:'-=680', y:'-=180', repeat:30, ease:no});
    TweenMax.fromTo(bg_sn_2, 1, {scaleX:1, scaleY:1, autoAlpha:.3, x:410, y:300, ease:no}, {scaleX:3, scaleY:3, autoAlpha:0, x:'-=600', y:'-=80', repeat:30, repeatDelay:.8, ease:no});
})

.add('repeat')
.set([btn_color], {autoAlpha:0})

.set([wb,wr,wbb,wrb], {autoAlpha:.8})

.add('white')
.to(white, 2, {autoAlpha:0, ease:no}, 'white')

.add('cadr_cars', '-=2')

.from(bg, 20, {x:'+=100', ease:no}, 'cadr_cars')
.from(wbimg, 20, {rotation:'-=2000', transformOrigin:'50% 50%', ease:no}, 'cadr_cars')
.from(wbbimg, 20, {rotation:'-=2000', transformOrigin:'50% 50%', ease:no}, 'cadr_cars')

.staggerFrom([[txt_1_1,txt_1_2],[txt_1_3]], 1, {x:'+=50', autoAlpha:0}, 0.5, 'cadr_cars')

.from(blue, 6, {scaleX:0.2, scaleY:0.2, autoAlpha:1, x:'-=250', y:'-=0', ease:P2o}, 'cadr_cars+=1')
.from(btn, 3, {autoAlpha:0, ease:P2o}, 'cadr_cars+=1')

.add('car_red', '-=18')
.staggerTo([[txt_1_1,txt_1_2],[txt_1_3]], 1, {autoAlpha:0}, 0, 'car_red')
.from(wrimg, 20, {rotation:'-=3000', transformOrigin:'50% 50%', ease:no}, 'car_red')
.from(wrbimg, 20, {rotation:'-=3000', transformOrigin:'50% 50%', ease:no}, 'car_red')

.staggerFrom([[txt_2_1],[txt_2_2,txt_2_3],[txt_2_4,txt_2_5,txt_2_6]], 1, {x:'+=50', autoAlpha:0}, 0.5, 'car_red+=1')
.from(red, 9, {scaleX:0.5, scaleY:0.5, autoAlpha:1, x:'-=200', y:'-=0', ease:P2o}, 'car_red+=2')

.staggerTo([[txt_2_1],[txt_2_2,txt_2_3],[txt_2_4,txt_2_5,txt_2_6]], 1, {autoAlpha:0}, 0, 'car_red+=4')

.staggerFrom([[txt_3_1],[txt_3_2,txt_3_3],[txt_3_4,txt_3_5,txt_3_6]], 1, {x:'+=50', autoAlpha:0}, 0.5, 'car_red+=5')

.staggerTo([[txt_3_1],[txt_3_2,txt_3_3],[txt_3_4,txt_3_5,txt_3_6]], 1, {autoAlpha:0}, 0, 'car_red+=8')

.staggerFrom([[txt_4_1],[txt_4_2,txt_4_3],[txt_4_4,txt_4_5]], 1, {x:'+=50', autoAlpha:0}, 0.5, 'car_red+=9')

.add('cadr_garant', '-=6')
.from(rectangle_garant_black, 2, {autoAlpha:0, ease:no}, 'cadr_garant')
.to(btn, 2, {autoAlpha:0, ease:P2o}, 'cadr_garant')
.from(garant, 1, {autoAlpha:0, ease:no}, 'cadr_garant+=1')

.add('cadr_legal', '-=3')
.from(rectangle_legal_black, 2, {autoAlpha:0, ease:no}, 'cadr_legal')
.from(legal, 1, {autoAlpha:0, ease:no}, 'cadr_legal+=1')

.add('cadr_logo', '+=1')
.from(rectangle_logo_black, 2, {autoAlpha:0, ease:no}, 'cadr_logo')
.from(logo, 1, {autoAlpha:0, ease:no}, 'cadr_logo+=1')

.add('fin', '+=1')
.to(white, 2, {autoAlpha:1, ease:no}, 'fin')


//.call(function () {timeline.stop();})

.call(function () {
    timeline.seek('repeat');
})
;
