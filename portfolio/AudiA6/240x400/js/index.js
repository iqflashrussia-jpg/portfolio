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

    cadr_dealer = document.getElementById('cadr_dealer'),
    rectangle_dealer_black = document.getElementById('rectangle_dealer_black'),
    dealer = document.getElementById('dealer'),

    cadr_legal = document.getElementById('cadr_legal'),
    rectangle_legal_black = document.getElementById('rectangle_legal_black'),
    legal = document.getElementById('legal'),

    cadr_garant = document.getElementById('cadr_garant'),
    rectangle_garant_black = document.getElementById('rectangle_garant_black'),
    garant = document.getElementById('garant'),

    tagline_1 = document.getElementById('tagline_1'),
    txt_1_1 = document.getElementById('txt_1_1'),
    txt_1_2 = document.getElementById('txt_1_2'),
    txt_1_3 = document.getElementById('txt_1_3'),
    txt_1_4 = document.getElementById('txt_1_4'),

    tagline_2 = document.getElementById('tagline_2'),
    txt_2_1 = document.getElementById('txt_2_1'),
    txt_2_2 = document.getElementById('txt_2_2'),
    txt_2_3 = document.getElementById('txt_2_3'),

    tagline_3 = document.getElementById('tagline_3'),
    txt_3_1 = document.getElementById('txt_3_1'),
    txt_3_2 = document.getElementById('txt_3_2'),
    txt_3_3 = document.getElementById('txt_3_3'),

    tagline_4 = document.getElementById('tagline_4'),
    txt_4_1 = document.getElementById('txt_4_1'),
    txt_4_2 = document.getElementById('txt_4_2'),

    tagline_5 = document.getElementById('tagline_5'),
    txt_5_1 = document.getElementById('txt_5_1'),
    txt_5_2 = document.getElementById('txt_5_2'),
    txt_5_3 = document.getElementById('txt_5_3'),
    txt_5_4 = document.getElementById('txt_5_4'),
    txt_5_5 = document.getElementById('txt_5_5'),

    cadr_interior_3 = document.getElementById('cadr_interior_3'),
    interior_3 = document.getElementById('interior_3'),

    cadr_interior_2 = document.getElementById('cadr_interior_2'),
    interior_2 = document.getElementById('interior_2'),

    cadr_interior_1 = document.getElementById('cadr_interior_1'),
    interior_1 = document.getElementById('interior_1'),

    cadr_road = document.getElementById('cadr_road'),
    car_audi = document.getElementById('car_audi'),

    blk_4 = document.getElementById('blk_4'),
    blk_3 = document.getElementById('blk_3'),
    blk_2 = document.getElementById('blk_2'),
    blk_1 = document.getElementById('blk_1'),

    wheel_first = document.getElementById('wheel_first'),
    wheel_1 = document.getElementById('wheel_1'),

    wheel_second = document.getElementById('wheel_second'),
    wheel_2 = document.getElementById('wheel_2'),

    car = document.getElementById('car'),

    lt_1 = document.getElementById('lt_1'),
    t1 = document.getElementById('t1'),

    lt_2 = document.getElementById('lt_2'),
    t2 = document.getElementById('t2'),

    lt_3 = document.getElementById('lt_3'),
    t3 = document.getElementById('t3'),

    lt_4 = document.getElementById('lt_4'),
    t4 = document.getElementById('t4'),

    lb_1 = document.getElementById('lb_1'),
    b1 = document.getElementById('b1'),

    lb_2 = document.getElementById('lb_2'),
    b2= document.getElementById('b2'),

    lb_3 = document.getElementById('lb_3'),
    b3= document.getElementById('b3'),

    timeline = new TimelineMax();

    TweenMax.from(str0, 1, {x:-6, autoAlpha:0, repeat:-1, ease:Power2.easeInOut});
    TweenMax.to(str1, 1, {x:6, repeat:-1, ease:Power2.easeInOut});
    TweenMax.to(str2, 1, {x:6, repeat:-1, ease:Power2.easeInOut});
    TweenMax.to(str3, 1, {x:6, autoAlpha:0, repeat:-1, ease:Power2.easeInOut});

var carMove = function() {

        TweenMax.to(car_audi, 5, {scaleX:1.02, scaleY:1.02, x:'-=5', repeat:-1, yoyo:true,  ease:P2io});

        TweenMax.from(wheel_1, 1, {rotation:'+=720', transformOrigin:'50% 50%', repeat:-1, ease:no});
        TweenMax.from(wheel_2, 1, {rotation:'+=720', transformOrigin:'50% 50%', repeat:-1, ease:no});

        TweenMax.from(blk_1, 1, {y:"+=100", repeat:20, ease:Power2.easeInOut});
        TweenMax.from(blk_2, 0.5, {x:"-=200", repeat:40, ease:Power2.easeInOut});
        TweenMax.from(blk_3, 1, {y:"+=300", repeat:30, ease:Power2.easeInOut});
        TweenMax.from(blk_4, 1, {x:"-=200", repeat:30, ease:Power2.easeInOut});

        TweenMax.from(t1, 1, {x:"-=400", repeat:20, repeatDelay:0.5, ease:Power2.easeInOut});
        TweenMax.from(t2, 0.5, {x:"-=600", repeat:20, ease:Power2.easeInOut});
        TweenMax.from(t3, 0.8, {x:"-=500", repeat:20, repeatDelay:0.8, ease:Power2.easeInOut});
        TweenMax.from(t4, 1.2, {x:"-=700", repeat:20, repeatDelay:0.2, ease:Power2.easeInOut});

        TweenMax.from(b1, 0.5, {x:"-=600", repeat:20, repeatDelay:0.5, ease:Power2.easeInOut});
        TweenMax.from(b2, 1, {x:"-=900", repeat:20, ease:Power2.easeInOut});
        TweenMax.from(b3, 3, {x:"-=1000", repeat:20, repeatDelay:0.8, ease:Power2.easeInOut});

}

timeline

.call(function () {

    	btn_go.onmouseover =  function(e) {
            TweenMax.to(btn_color, 0.5, {autoAlpha:1, ease:no});
        };
        btn_go.onmouseout =  function(e) {
            TweenMax.to(btn_color, 0.5, {autoAlpha:0, ease:no});
        };

        carMove();

})


.set([btn_color], {autoAlpha:0})

.set([lt_1], {x:160, y:10, rotation:17})
.set([lt_2], {x:240, y:70, rotation:15})
.set([lt_3], {x:240, y:100, rotation:15})
.set([lt_4], {x:240, y:30, rotation:15})

.set([lb_1], {x:190, y:10, rotation:-18})
.set([lb_2], {x:460, y:-90, rotation:-18})
.set([lb_3], {x:500, y:-100, rotation:-20})

.add('repeat')

.add('white')
.to(white, 2, {autoAlpha:0, ease:no}, 'white')
.from(car_start, 3, {scaleX:0.8, scaleY:0.8, autoAlpha:1, x:'+=350', y:'-=40', ease:P2o}, 'white')
.staggerFrom([[txt_1_1,txt_1_2],txt_1_3,txt_1_4], 0.5, {x:'+=50', autoAlpha:0}, 0.3, 'white+=1')
.from(btn, 3, {autoAlpha:0, ease:P2o}, 'white+=2')

.add('interior_1', '-=1')
.staggerTo([[txt_1_1,txt_1_2],txt_1_3,txt_1_4], 0.5, {autoAlpha:0}, 0, 'interior_1')
.to(car_start, 1, {scaleX:4, scaleY:4, transformOrigin:'50% 50%', ease:P2io}, 'interior_1')
.from(cadr_interior_1, 1, {scaleX:2, scaleY:2, autoAlpha:0, transformOrigin:'50% 50%', ease:P2io}, 'interior_1')
.from(interior_1, 4, {x:'+=30', ease:no}, 'interior_1')
.staggerFrom([txt_2_1,[txt_2_2,txt_2_3]], 0.5, {x:'+=50', autoAlpha:0}, 0.3, 'interior_1+=1')

//.call(function () {TweenMax.killTweensOf([car_audi,wheel_1,wheel_2,blk_1,blk_2,blk_3,blk_4,t1,t2,t3,t4,b1,b2,b3]);})

.add('interior_2', '-=1')
.staggerTo([txt_2_1,[txt_2_2,txt_2_3]], 0.5, {autoAlpha:0}, 0, 'interior_2')

.to(cadr_interior_1, 1, {scaleX:2, scaleY:2, transformOrigin:'50% 50%', y:'+=0', ease:P2io}, 'interior_2')
.from(cadr_interior_2, 1, {scaleX:2, scaleY:2, autoAlpha:0, transformOrigin:'50% 50%', ease:P2io}, 'interior_2')
.from(interior_2, 4, {x:'+=30', ease:no}, 'interior_2')
.staggerFrom([txt_3_1,txt_3_2,txt_3_3], 0.5, {x:'+=50', autoAlpha:0}, 0.3, 'interior_2+=1')

.add('interior_3', '-=1')
.staggerTo([txt_3_1,txt_3_2,txt_3_3], 0.5, {autoAlpha:0}, 0, 'interior_3')

.to(cadr_interior_2, 1, {scaleX:2, scaleY:2, transformOrigin:'50% 50%', y:'+=0', ease:P2io}, 'interior_3')
.from(cadr_interior_3, 1, {scaleX:2, scaleY:2, autoAlpha:0, transformOrigin:'50% 50%', ease:P2io}, 'interior_3')
.from(interior_3, 4, {scaleX:1.2, scaleY:1.2, transformOrigin:'50% 50%', ease:no}, 'interior_3')
.staggerFrom([txt_4_1,txt_4_2], 0.5, {x:'+=50', autoAlpha:0}, 0, 'interior_3+=1')

.add('car_fin', '-=1')
.staggerTo([txt_4_1,txt_4_2], 0.5, {autoAlpha:0}, 0, 'car_fin')

.set([cadr_interior_1,cadr_interior_2], {autoAlpha:0}, 'car_fin')
.to(cadr_interior_3, 1, {scaleX:2, scaleY:2, autoAlpha:0, transformOrigin:'50% 50%', ease:P2io}, 'car_fin')
.to(car_start, 1, {scaleX:1, scaleY:1, transformOrigin:'50% 50%', ease:P2io}, 'car_fin')

.staggerFrom([[txt_5_1,txt_5_2],txt_5_3,txt_5_4], 0.5, {x:'+=50', autoAlpha:0}, 0.3, 'car_fin')

.add('cadr_garant', '+=3')
.from(rectangle_garant_black, 2, {autoAlpha:0, ease:no}, 'cadr_garant')
.to(btn, 2, {autoAlpha:0, ease:P2o}, 'cadr_garant')
.from(garant, 1, {autoAlpha:0, ease:no}, 'cadr_garant+=1')

.add('cadr_legal', '+=1')
.from(rectangle_legal_black, 2, {autoAlpha:0, ease:no}, 'cadr_legal')
.from(legal, 1, {autoAlpha:0, ease:no}, 'cadr_legal+=1')

.add('cadr_dealer', '+=1')
.from(rectangle_dealer_black, 2, {autoAlpha:0, ease:no}, 'cadr_dealer')
.from(dealer, 1, {autoAlpha:0, ease:no}, 'cadr_dealer+=1')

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
