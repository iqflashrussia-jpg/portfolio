var sio = Sine.easeInOut,
    si = Sine.easeIn,
    so = Sine.easeOut;

var timeline = new TimelineMax();


timeline
.set([mainLink,btngo,bl_3,bl_4,shadow,tagline_new,capsule,shadow_fin,ballon_top,push_black,hair_right,foam_start_2,foam_fin], {autoAlpha:0})
.set([foam_bottom_2], {x:'+=100', y:'+=580', rotation:'-=30'})
.set([box], {scale:2, y:'-=90'})
.set([model], {y:'+=20'})
.set([tagline_3], {y:'-=50'})

.add('repeat')
.set([str_black], {y:0}, 'repeat')
.set([bpush], {y:0}, 'repeat')
.set([bp], {y:0, x:0}, 'repeat')
.set([shd], {y:0, x:0}, 'repeat')

.to(white, 1, {autoAlpha:0, ease:sio}, 'repeat')

.call(function () {

    timeline.stop();

    ballon_push.onmouseover =  function(e) {
            TweenMax.to(push_black, 0.5, {autoAlpha:0.1, ease:sio});
        };

    ballon_push.onmouseout =  function(e) {
            TweenMax.to(push_black, 0.5, {autoAlpha:0, ease:sio});
        };

    ballon_push.onclick =  function(e) {
            TweenMax.killTweensOf(bl_1);
            timeline.play();
        };

    TweenMax.to(str_black, 0.5, {y:'+=15', repeat:8, yoyo:true, repeatDelay:0.5, ease:sio});
    TweenMax.to(bpush, 0.5, {y:'+=5', repeat:8, yoyo:true, repeatDelay:0.5, ease:sio});

    newBl();

    function newBl() {
    TweenMax.from(bl_1, 2, {x:'-=300', onComplete:newBl, ease:sio});
    };

    setTimeout(
        function() {
            TweenMax.killTweensOf(bl_1);
            timeline.play();
        }
        , 8000);
})


.add('foam_in')
.set(mainLink, {autoAlpha:1}, 'foam_in')
.staggerTo([push], 1, {autoAlpha:0, ease:sio}, 0.5, 'foam_in')
.to(ballon_push, 2, {y:'+=40', ease:sio}, 'foam_in')
.from(foam_start_1, 1, {y:'-=10', scale:0.8, transformOrigin:"left top", autoAlpha:0, ease:sio}, 'foam_in+=1')
.staggerFrom([foam_full_top,foam_full_bottom,foam_bottom_1,foam_bottom_2,foam_full_1,foam_full_2,foam_right_1], 1, {scale:0.9, transformOrigin:"50% 50%", autoAlpha:0, ease:sio}, 0.2, 'foam_in+=1.5')
.staggerFrom([foam_left_1,foam_left_2], 1, {autoAlpha:0, ease:sio}, 0.2, 'foam_in+=1.5')

.add('foam_out')
.set([ballon_top], {autoAlpha:1}, 'foam_out')
.set([ballon_pantine], {y:'-=230', rotation:'+=5', scale:0.5, transformOrigin:"50% 50%"}, 'foam_out')
.set([shadow], {x:'+=0', autoAlpha:1}, 'foam_out')
.set([tagline_new], {autoAlpha:1}, 'foam_out')

.call(function () {
    TweenMax.to(bp, 1, {y:'+=10', x:'-=5', repeat:6, yoyo:true, ease:sio});
    TweenMax.to(shd, 1, {scale:0.8, x:'+=10', repeat:6, yoyo:true, ease:sio});
})

.staggerTo([foam_right_1,foam_full_bottom,foam_full_1], 1, {x:'-=200', autoAlpha:0, ease:sio}, 0.2, 'foam_out')
.staggerTo([foam_full_top,foam_start_1], 1, {x:'+=200', autoAlpha:0, ease:sio}, 0.2, 'foam_out')
.staggerTo([foam_left_2], 1, {x:'-=20', ease:sio}, 0.2, 'foam_out')
.staggerTo([foam_full_2], 1, {x:'+=240', y:'+=100', rotation:'+=40', ease:sio}, 0.2, 'foam_out')

.fromTo(box, 1, {x:'+=8', ease:sio}, {x:'-=160', ease:sio}, 'foam_out+=1')
.fromTo(lent, 1, {x:'+=120', y:'+=60', ease:sio}, {x:'-=222', y:'-=100', ease:sio}, 'foam_out+=1')

.from(bl_2, 2, {x:'-=200', ease:sio}, 'foam_out+=2')

.add('tagline_1')
.to(ballon_pantine, 1, {y:'+=40', rotation:'-=10', scale:0.4, transformOrigin:"50% 50%", ease:sio}, 'tagline_1')
.to(foam_left_2, 1, {x:'-=100', ease:sio}, 'tagline_1')
.to(foam_left_1, 1, {x:'-=100', ease:sio}, 'tagline_1')
.to(foam_full_2, 1, {x:'+=100', ease:sio}, 'tagline_1')
.to(tagline_new, 1, {x:'+=150', ease:sio}, 'tagline_1')
.staggerFrom([txt_1_1,txt_1_2,txt_1_3], 1, {x:'-=300', ease:sio}, 0.2, 'tagline_1')

.add('tagline_2', '+=2')
.staggerTo([txt_1_1,txt_1_2,txt_1_3], 0.5, {x:'+=300', autoAlpha:0, ease:sio}, 0.2, 'tagline_2')
.to(foam_bottom_1, 1, {y:'+=100', ease:sio}, 'tagline_2')
.to(foam_bottom_2, 1, {y:'+=100', ease:sio}, 'tagline_2')
.staggerTo([ballon_pantine,shadow], 0.5, {x:'-=300', ease:sio}, 0, 'tagline_2')
.fromTo(model, 1, {x:'+=500', ease:sio}, {x:'-=350', ease:sio}, 'tagline_2')
.from(hair_left, 1, {rotation:'-=15', transformOrigin:"right top", autoAlpha:0, ease:sio}, 'tagline_2')

.staggerFrom([txt_2_1,txt_2_2], 1, {x:'-=300', ease:sio}, 0.2, 'tagline_2')
.set([bl_3], {autoAlpha:1}, 'tagline_2+=1')
.from(bl_3, 2, {x:'-=200', ease:sio}, 'tagline_2+=1')

.add('tagline_3', '+=1')
.to(bl_3, 1, {autoAlpha:0, ease:sio}, 'tagline_3')
.staggerTo([txt_2_1,txt_2_2], 1, {x:'-=300', ease:sio}, 0.2, 'tagline_3')
.to(model, 1, {x:'-=170', y:'-=30', ease:sio}, 'tagline_3')
.from(hair_right, 1, {rotation:'+=15', transformOrigin:"left top", autoAlpha:0, ease:sio}, 'tagline_3')
.staggerFrom([txt_3_1,txt_3_2], 1, {x:'+=200', ease:sio}, 0.2, 'tagline_3')
.to(hair_right, 0.5, {autoAlpha:1, ease:sio}, 'tagline_3')

.to(hair_right, 1, {autoAlpha:0, ease:sio}, 'tagline_3+=0.5')
.set([bl_4], {autoAlpha:1}, 'tagline_3+=1')
.from(bl_4, 2, {x:'-=200', ease:sio}, 'tagline_3+=1')

.add('fin', '+=1')
.to(white, 0.5, {autoAlpha:1, ease:sio}, 'fin')
.set([model,tagline_3,logo], {autoAlpha:0}, 'fin+=0.5')

.set([foam_fin,shadow_fin,capsule], {autoAlpha:1}, 'fin+=0.5')

.set([ballon_pantine], {x:'+=380', rotation:'+=5', scale:0.8, y: '+=50'}, 'fin+=0.5')
.set([txt_1_1,txt_1_2,txt_1_3], {x:'-=300'}, 'fin+=0.5')
.set([tagline_1], {x:'-=195', scale:0.6, y: '+=150', autoAlpha:1}, 'fin+=0.5')
.set([tagline_new], {x:'-=500', scale:0.8, y: '+=130'}, 'fin+=0.5')

.to(ballon_pantine, 2, {y:'-=100', ease:sio}, 'fin+=0.5')
.to(white, 0.5, {autoAlpha:0, ease:sio}, 'fin+=0.5')

.to(tagline_new, 0.5, {x:'+=250', autoAlpha:1, ease:sio}, 'fin+=0.5')
.staggerTo([txt_1_1,txt_1_2,txt_1_3], 1, {x:'+=300', autoAlpha:1, ease:sio}, 0.2, 'fin+=1')
.from(btn, 0.5, {scale:2, transformOrigin:"50% 50%", autoAlpha:0, ease:sio}, 'fin+=1.5')
.set([btngo], {autoAlpha:1}, 'fin+=1.5')


.add('white', '+=3')
.to(white, 1, {autoAlpha:1, ease:sio}, 'white')


//.call(function () {timeline.stop();})

.call(function () {
    timeline.seek('repeat');
})
;
