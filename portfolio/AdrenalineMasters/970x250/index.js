window.onload = function() {
  bnr.style.visibility="visible";
};

var T = new TimelineMax();
var P1io = Power1.easeInOut,
    P1i = Power1.easeIn,
    P1o = Power1.easeOut,
    P3io = Power3.easeInOut,
    P3i = Power3.easeIn,
    P3o = Power3.easeOut,
    bo = Back.easeOut,
    no = Power0.easeNone;

T.timeScale(2.5);

T

.add('repeat')
.set(bl_1,  {scale:3, x:0, y:5})
.set(lc,  {scale:0.7, transformOrigin:"50% 50%", x:-50, y:-5})
.set(tagline_1,  {scale:0.8, transformOrigin:"50% 50%", y:0})
.add('tagline_1')
.from(age, 1, {autoAlpha:0, ease:P1io}, 'tagline_1')
.from(leg_1, 1, {autoAlpha:0, ease:P1io}, 'tagline_1')
.from(photo, 2, {scale:1.2, transformOrigin:"50% 50%", ease:P1io}, 'tagline_1')
.staggerFrom([met_2,shadow_1], 2, {x:'+=280', ease:P1io}, 0, 'tagline_1')
.staggerFrom([met_1,shadow_2], 2, {x:'-=280', ease:P1io}, 0, 'tagline_1')
.from(logo_cyber, 2, {scale:0, transformOrigin:"50% 50%", ease:P1io}, 'tagline_1+=1')
.from(txt_1_1, 2, {x:'-=250', y:'+=40', autoAlpha:0, ease:bo}, 'tagline_1+=1')
.from(txt_1_2, 2, {x:'+=250', y:'-=40', autoAlpha:0, ease:bo}, 'tagline_1+=1')
.from(bl_1, 3, {x:'-=600', ease:P1io}, 'tagline_1+=2')

.add('tagline_2', '+=2')
.from(photo_blur, 2, {autoAlpha:0, ease:P1io}, 'tagline_2')
//.staggerTo([met_2,shadow_1], 2, {x:'+=60', ease:bo}, 0, 'tagline_2')
//.staggerTo([met_1,shadow_2], 2, {x:'-=60', ease:bo}, 0, 'tagline_2')
.to(logo_cyber, 2, {autoAlpha:0, ease:P1io}, 'tagline_2')
.staggerTo([txt_1_2,txt_1_1], 2, {y:'+=100', autoAlpha:0, ease:P1io}, 0.5, 'tagline_2')
.to(leg_1, 1, {autoAlpha:0, ease:P1io}, 'tagline_2')

.from(leg_2, 1, {autoAlpha:0, ease:P1io}, 'tagline_2')
.from(tagline_2, 1, {y:'-=100', ease:bo}, 'tagline_2+=1')
.staggerFrom([logo_nall,logo_flip,logo_hell,logo_virtus], 1, {scaleX:0, scaleY:0, transformOrigin:"50% 50%", ease:P1io}, 0.5, 'tagline_2+=1')

.add('tagline_3', '+=2')
.staggerTo([met_2,shadow_1], 2, {x:'+=300', ease:P1io}, 0, 'tagline_3')
.staggerTo([met_1,shadow_2], 2, {x:'-=300', ease:P1io}, 0, 'tagline_3')
.to(leg_2, 1, {autoAlpha:0, ease:P1io}, 'tagline_3')
.from(leg_3, 1, {autoAlpha:0, ease:P1io}, 'tagline_3+=1')

.to(tagline_2, 1, {autoAlpha:0, ease:bo}, 'tagline_3+=2')
.from(txt_3_1, 1, {scale:2, transformOrigin:"50% 50%", autoAlpha:0, ease:bo}, 'tagline_3+=2')
.from(txt_3_2, 1, {x:'-=250', y:'+=40', autoAlpha:0, ease:bo}, 'tagline_3+=3')
.from(txt_3_3, 1, {x:'+=250', y:'-=40', autoAlpha:0, ease:bo}, 'tagline_3+=3')
.from(txt_3_4, 1, {x:'-=250', y:'+=40', autoAlpha:0, ease:bo}, 'tagline_3+=3')

.from(msk_y_pl, 2, {scaleX:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'tagline_3+=4')
.from(txt_3_6, 1, {scale:0, transformOrigin:"50% 50%", autoAlpha:0, ease:P1io}, 'tagline_3+=5')
.from(txt_3_5, 1, {y:'-=100', ease:bo}, 'tagline_3+=5')

.add('fin', '+=4')
.to(leg_3, 1, {autoAlpha:0, ease:P1io}, 'fin')
.to(age, 1, {autoAlpha:0, ease:P1io}, 'fin')
.staggerTo([txt_3_1,txt_3_2,txt_3_3,txt_3_4], 1, {x:'-=250', y:'+=40', autoAlpha:0, ease:P1io}, 0.2, 'fin')
.staggerTo([txt_3_5,txt_3_6,y_pl,], 1, {x:'-=250', y:'+=40', autoAlpha:0, ease:P1io}, 0, 'fin+=1')


//.call(function () {T.stop();})

.call(function () {
    T.seek('repeat');
})

;
