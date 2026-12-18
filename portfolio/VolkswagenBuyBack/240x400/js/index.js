var sio = Sine.easeInOut,
    si = Sine.easeIn,
    so = Sine.easeOut,
    bo = Back.easeOut,
    pn = Power0.easeNone;

var timeline = new TimelineLite();

function roadMove() {
    TweenLite.set(road, {y: 0});
    TweenLite.from(road, 0.8, {y:"-=240", ease: pn, onComplete:roadMove});
}

timeline
.set([light_blue], {autoAlpha:0})
.set([car_tiguan], {y:"+=100"})

.add('repeat')

.call(roadMove)

.add('white')
.to(white, 1, {autoAlpha:0, ease:sio}, "white")
.from(car_tiguan, 2, {y:"+=250", ease:sio}, "white")
.from(garant_1, 1, {y:"-=100", ease:sio}, "white")

.add('ico_1', '-=1')
.from(ico_1, 3, {y:"-=450", ease:sio}, "ico_1")
.from(light_front, 2, {autoAlpha:0, ease:sio}, "ico_1+=1")
.to(light_blue, 0.5, {autoAlpha:1, ease: so}, "ico_1+=2")
.to(ico_light_1, 1, {autoAlpha:0, ease:sio}, "ico_1+=2")
.to(light_blue, 0.5, {autoAlpha:0, ease: si}, "ico_1+=3")
.from(tagline_1, 0.5, {scaleX:0, scaleY:0, autoAlpha:0, transformOrigin:"50% 50%", ease:bo}, "ico_1+=2.5")

.add('ico_2', '-=0')
.to(tagline_1, 0.5, {autoAlpha:0, ease:sio}, "ico_2")
.from(ico_2, 2, {y:"-=400", ease:sio}, "ico_2")
.to(light_blue, 0.5, {autoAlpha:1, ease: so}, "ico_2+=2")
.to(ico_light_2, 1, {autoAlpha:0, ease:sio}, "ico_2+=2")
.to(light_blue, 0.5, {autoAlpha:0, ease: si}, "ico_2+=3")
.from(tagline_2, 0.5, {scaleX:0, scaleY:0, autoAlpha:0, transformOrigin:"50% 50%", ease:bo}, "ico_2+=2")

.add('ico_3', '-=0')
.to(tagline_2, 0.5, {autoAlpha:0, ease:sio}, "ico_3")
.from(ico_3, 2, {y:"-=400", ease:sio}, "ico_3")
.to(light_blue, 0.5, {autoAlpha:1, ease: so}, "ico_3+=2")
.to(ico_light_3, 1, {autoAlpha:0, ease:sio}, "ico_3+=2")
.to(car_tiguan, 4, {y:"-=210", ease:sio}, "ico_3+=2")
.set([ico_1,ico_2,ico_3], {autoAlpha:0}, "ico_3+=3")
.to(light_blue, 0.5, {autoAlpha:0, ease: si}, "ico_3+=3")
.from(tagline_3, 0.5, {scaleX:0, scaleY:0, autoAlpha:0, transformOrigin:"50% 50%", ease:bo}, "ico_3+=2")
.from(garant_light_1, 0.5, {autoAlpha:0, ease:sio}, "ico_3+=5")

.add('tagline_4', '-=3')
.to(tagline_3, 0.5, {autoAlpha:0, ease:sio}, "tagline_4")
.from(road_stop, 2, {autoAlpha:0, y:"-=240", ease:so}, "tagline_4")

.call(function(){TweenLite.killTweensOf(road);})

.to(light_front, 1, {autoAlpha:0, ease:sio}, "tagline_4")
.from(parking_road, 2, {autoAlpha:0, ease:so}, "tagline_4+=1")
.to(parking_road, 3, {x:"-=140", ease:so}, "tagline_4+=3")
.to(car_tiguan, 2, {scaleX:0.8, scaleY:0.8, x:"+=10",y:"+=134", rotation:-90, transformOrigin:"50% 50%", ease:sio}, "tagline_4+=3")
.to(garant_light_1, 1, {autoAlpha:0, ease:sio}, "tagline_4+=3")

.to(garant_1, 1, {scaleX:0.95, scaleY:0.95, y:"+=64", transformOrigin:"50% 50%", ease:sio}, "tagline_4+=3")

.from(lights_back, 1, {autoAlpha:0, ease:sio}, "tagline_4+=3")
.staggerFrom([txt_4_1,txt_4_2,txt_4_3], 1, {autoAlpha:0, ease: sio}, 0.5, "tagline_4+=3")

.add('tagline_5', '+=1')
.to(lights_back, 1, {autoAlpha:0, ease:sio}, "tagline_5")
.to(garant_1, 1, {autoAlpha:0, ease:sio}, "tagline_5")
.to(tagline_4, 1, {autoAlpha:0, ease:sio}, "tagline_5")

.staggerFrom([str_1,txt_5_1,str_2], 0.5, {x:"-=100", autoAlpha:0, ease: sio}, 0.2, "tagline_5+=1")
.staggerFrom([price,star,ruble], 0.5, {scaleX:2, scaleY:2, autoAlpha:0, transformOrigin:"50% 50%", ease: bo}, 0.2, "tagline_5+=1.5")
.staggerFrom([txt_5_2,txt_5_3], 0.5, {x:"+=30", autoAlpha:0, ease: sio}, 0.2, "tagline_5+=2")

.add('legal_1', '+=2')
.from(legal_1, 1, {autoAlpha:0, ease:sio}, "legal_1")

.add('legal_2', '+=2')
.from(legal_2, 1, {autoAlpha:0, ease:sio}, "legal_2")

.add('logo', '+=2')
.from(logo, 1, {autoAlpha:0, ease:sio}, "logo")

.add('fin', '+=2')
.to(white, 1, {autoAlpha:1, ease:sio}, "fin")

.call(function () {
    timeline.seek('repeat');
})
;
