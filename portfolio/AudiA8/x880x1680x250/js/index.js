var sio = Sine.easeInOut,
    si = Sine.easeIn,
    so = Sine.easeOut;

var black = document.getElementById("black"),
    blur_cont_1 = document.getElementById("blur_cont_1"),
    blur_1 = document.getElementById("blur_1"),
    blur_cont_2 = document.getElementById("blur_cont_2"),
    blur_2 = document.getElementById("blur_2"),
    darkness = document.getElementById("darkness"),
    interior = document.getElementById("interior"),
    light_1 = document.getElementById("light_1"),
    light_2 = document.getElementById("light_2"),
    logo_big_cont = document.getElementById("logo_big_cont"),
    logo_big = document.getElementById("logo_big"),
    logo_sm = document.getElementById("logo_sm"),
    txt_1_cont = document.getElementById("txt_1_cont"),
    txt_1_1 = document.getElementById("txt_1_1"),
    txt_1_2 = document.getElementById("txt_1_2"),
    txt_1_3 = document.getElementById("txt_1_3"),
    txt_2 = document.getElementById("txt_2"),
    txt_3 = document.getElementById("txt_3"),
    audiru = document.getElementById("audiru"),
    timeline = new TimelineLite();

timeline
.add('repeat')

.add('black')
.to(black, 1, {autoAlpha:0, ease:sio}, "black")

.add('light_1')
.from(light_1, 0.5, {autoAlpha:0, ease:sio}, "light_1")

.add('blur_1')
.from(blur_1, 1, {autoAlpha:0, ease:sio}, "blur_1")

.add('interior_1', '-=0.2')
.staggerTo([darkness,light_1], 1, {autoAlpha:0}, 0, "interior_1")
.to(blur_cont_1, 1, {scaleX:4, scaleY:4,  x:"-=150", y:"+=120", autoAlpha:0, ease:sio}, "interior_1")
.from(interior_cont, 2, {scaleX:0.5, scaleY:0.5, x:"+=50", y:"-=180", autoAlpha:0, ease:sio}, "interior_1")
.to(interior, 8, {y:"-=480", ease:sio}, "interior_1")
.staggerFrom([txt_1_1,txt_1_2], 1, {autoAlpha:0, ease:sio}, 1, "interior_1+=1")

.add('interior_2', '-=5')
.from(txt_1_3, 1, {autoAlpha:0, ease:sio}, "interior_2")

.add('interior_3', '-=3')
.to(txt_1_cont, 1, {autoAlpha:0, ease:sio}, "interior_3")
.from(txt_2, 1, {autoAlpha:0, ease:sio}, "interior_3+=1")

.add('blur_2', '+=1')
.to(txt_2, 1, {autoAlpha:0, ease:sio}, "blur_2")
.to(interior_cont, 2, {scaleX:0.5, scaleY:0.5, x:"+=50", y:"+=180", autoAlpha:0, ease:si}, "blur_2")
.from(blur_cont_2, 1, {scaleX:4, scaleY:4,  x:"-=150", y:"+=120", autoAlpha:0, ease:si}, "blur_2")
.from(audiru, 1, {autoAlpha:0, ease:sio}, "blur_2+=1")
.from(txt_3, 1, {autoAlpha:0, ease:sio}, "blur_2+=1")
.from(light_2, 2, {autoAlpha:0, ease:sio}, "blur_2+=1")

.add('logo', '+=1')
.from(logo_big_cont, 1, {autoAlpha:0, ease:sio}, "logo")

.add('fin', '+=1')
.to(black, 1, {autoAlpha:1, ease:sio}, "fin")

.call(function () {
    timeline.seek('repeat');
})
;
