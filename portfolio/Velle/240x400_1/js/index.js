var P2io = Power2.easeInOut,
    P2i = Power2.easeIn,
    P2o = Power2.easeOut,
    P3io = Power3.easeInOut,
    P3i = Power3.easeIn,
    P3o = Power3.easeOut,
    no = Power0.easeNone,
    rand = RoughEase.ease.config({ template: Power2.easeInOut, strength: 0.6, points: 10, taper: "none", randomize: true, clamp: false}),
    back = Back.easeIn.config(1.7),
    step = SteppedEase.config(getRandomInt(6, 12)),
    step2 = SteppedEase.config(getRandomInt(40, 100));

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}



var timeline = new TimelineMax();

var Arrow = function(obj, path) {
	this.obj = obj;
	this.pos = 0;
	this.path = path;
	this.length = path.getTotalLength();
	this.speed = path.getTotalLength() / 800;
	this.box = obj.getBBox();
};
Arrow.prototype.update = function() {
	this.pos += this.speed;
	this.pos = this.pos >= this.length ? 0 : this.pos;
	this.render();
};
Arrow.prototype.pathDir = function(path) {
	var pt1 = path.getPointAtLength(this.pos - 2);
	var pt2 = path.getPointAtLength(this.pos + 2);
	var angle = Math.atan2(pt1.y - pt2.y, pt1.x - pt2.x) * (180 / Math.PI);
	return angle;
};
Arrow.prototype.render = function() {
	var X = +(this.box.x + (this.box.width / 2)).toFixed(1),
		 Y = +(this.box.y + (this.box.height / 2)).toFixed(1);
	var mp = this.path.getPointAtLength(this.pos),
		tX = mp.x - X,
		tY = mp.y - Y;
	var tR = this.pathDir(this.path) - 180;
	this.obj.setAttribute('transform', 'translate(' + tX + ', ' + tY + ') rotate(' + tR + ' ' + X + ' ' + Y + ')');
	this.obj.setAttribute('opacity', 1);
};
var path = document.querySelector('#path');
var arrow = new Arrow(document.querySelector('#str'), path);
var raf, interval = NaN;
function animator() {
	var now = new Date().getTime(),
		dt = now - (interval || now);
	interval = now;
	raf = window.requestAnimationFrame(animator);
	arrow.update(dt);
}

function start() {
window.requestAnimationFrame(animator);
}

function pause() {
	window.cancelAnimationFrame(raf);
	interval = 0;
}

var tween = TweenMax.to(path, 3,{strokeDashoffset: -100, repeat:-1, ease: no});

var timerId = setInterval(function() {
  timeline.timeScale(1 + Math.random());
}, 1000);

//timeline.timeScale(1.5);

timeline
.set([path,str], {autoAlpha:0})
.set([btl_1], {x:75, y:1290, rotation:15, transformOrigin:"50% 50%"})

.add('repeat')

.add('tagline_1')
.from(mask_1, 1, {attr: {x:'-=300'}, ease: step}, 'tagline_1')
.from(mask_2, 1, {attr: {x:'-=300'}, ease: step}, 'tagline_1+=0.5')
.set([t_1], {x:'+=4', y:'-=4'}, 'tagline_1+=1.5')
.set([t_1], {x:'-=8', y:'+=10'}, 'tagline_1+=1.7')
.set([t_1], {x:'+=6', y:'-=15'}, 'tagline_1+=1.9')
.set([t_1], {x:'-=15', y:'-=15'}, 'tagline_1+=2.1')
.set([t_1], {x:'+=5', y:'+=10'}, 'tagline_1+=2.3')
.set([path,str], {autoAlpha:1}, 'tagline_1+=2.5')

.call(function () {

 start();

})

.add('tagline_2')
.to(banner, 3, {y:"-=400", ease:step2}, "tagline_2")

.to(tagline_2, 1, {x:"+=10", y:"+=5", repeat:3, yoyo:true, ease:step}, "tagline_2+=2")

.from(mask_3, 1, {attr: {x:'-=300'}, ease: step}, 'tagline_2+=3')
.from(mask_4, 1, {attr: {x:'-=300'}, ease: step}, 'tagline_2+=3.5')

.from(orange, 1, {y:"+=140", ease:step}, "tagline_2+=4")

.add('plate')
.to(banner, 3, {y:"-=350", ease:P2io}, "plate")

.to(plate, 1, {scaleX:0.8, scaleY:0.8, rotation:-5, transformOrigin:"50% 50%", ease:step}, "plate+=1")

.add('btl_1')
.to(banner, 3, {y:"-=400", ease:step2}, "btl_1")

.to(btl_1, 0.5, {scaleX:0.95, scaleY:0.95, rotation:'-=3', transformOrigin:"50% 50%", repeat:2, yoyo:true, ease:step}, "btl_1+=2")
.from(garnet, 2, {x:"-=100", y:"+=100", ease: step}, "btl_1+=2")
.from(mask_fruits, 2, {attr: {y:'-=100'}, ease: step}, 'btl_1+=2')

.from(core_1, 2, {x:"-=100", y:"+=100", ease: step}, "btl_1+=2.5")

.add('btl_2', '+=1')
.to(banner, 3, {y:"-=400", ease:step2}, "btl_2")

.set([btl_2], {rotation:-2, transformOrigin:"50% 100%"}, "btl_2+=1")
.to(btl_2, 0.25, {rotation:2, transformOrigin:"50% 100%", repeat:6, yoyo:true, ease:step2}, "btl_2+=1")
.from(b_2, 2, {x:"+=200", y:"-=50", ease:step2}, "btl_2+=1")

.from(mask_5, 1, {attr: {x:'-=300'}, ease: step}, 'btl_2+=2')
.from(mask_6, 1, {attr: {x:'-=300'}, ease: step}, 'btl_2+=2.5')

.to(btl_2, 0.5, {rotation:0, transformOrigin:"50% 100%", ease: step}, "btl_2+=3")

.add('tagline_7', '+=1')
.to(path, 0.5, {autoAlpha:0, ease:P2io}, "tagline_7")
.to(str, 0.5, {autoAlpha:0, ease:P2io}, "tagline_7")

.call(function () {
    pause();
})

.to(tagline_5, 1, {y:"-=200", ease:step}, "tagline_7")
.to(tagline_6, 1, {y:"-=200", ease:step}, "tagline_7+=0.2")

.from(t_7, 0.5, {scaleX:0.5, scaleY:0.5, transformOrigin:"50% 50%", autoAlpha:0, ease:step}, "tagline_7+=1")
.to(btl_2, 0.25, {scaleX:1.2, scaleY:1.2, transformOrigin:"50% 100%", repeat:1, yoyo:true, ease:step}, "tagline_7+=1.1")

.add('fin', '+=1.5')
.to(t_7, 0.5, {scaleX:1.5, scaleY:1.5, transformOrigin:"50% 50%", autoAlpha:0, ease:step}, "fin")
.to(b_2, 0.5, {x:"-=200", ease:step}, "fin")

//.call(function () {timeline.stop();})

.call(function () {
    timeline.seek('repeat');
})
;
