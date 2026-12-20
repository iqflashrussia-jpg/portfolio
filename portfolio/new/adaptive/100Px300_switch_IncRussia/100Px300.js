(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.background = function() {
	this.initialize(img.background);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2132,1200);


(lib.background_black = function() {
	this.initialize(img.background_black);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2132,1200);


(lib.buttons = function() {
	this.initialize(img.buttons);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,600,600);


(lib.logo_shadow = function() {
	this.initialize(img.logo_shadow);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,257,400);


(lib.shadow = function() {
	this.initialize(img.shadow);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,348,248);


(lib.shadow_black_background = function() {
	this.initialize(img.shadow_black_background);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,348,248);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.white_gradient = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["rgba(255,255,255,0.349)","rgba(255,255,255,0)"],[0,1],-0.1,0,0,-0.1,0,257.9).s().p("A8KcLQrqrrgBwgQABwfLqrrQLrrqQfgBQQgABLrLqQLqLrABQfQgBQgrqLrQrrLqwgABQwfgBrrrqg");
	this.shape.setTransform(254.95,254.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,509.9,509.9);


(lib.tbank_logo_shield_white = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhxBxQgegSgSgdQgRgeAAgjIAAizIFlAAIAACzQAAAjgRAeQgSAdgeASIhyBCg");
	this.shape.setTransform(8.9625,8.925,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,18,17.9);


(lib.tbank_logo_shield = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFDD2D").s().p("AhxBxQgegSgSgdQgRgeAAgjIAAizIFlAAIAACzQAAAjgRAeQgSAdgeASIhyBCg");
	this.shape.setTransform(8.9625,8.925,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,18,17.9);


(lib.tbank_logo_letter = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AglBKQAMgPAAgaIAAhAIgRAAQgaAAgMAOIAAg4IChAAIAAA4QgMgOgaAAIgRAAIAABAQAAAaAMAPg");
	this.shape.setTransform(4.0125,3.6625,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,8.1,7.4);


(lib.legal_short_w = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F1EEE8").s().p("AgDASIAAgOIgKAAIAAgHIAKAAIAAgOIAHAAIAAAOIAKAAIAAAHIgKAAIAAAOg");
	this.shape.setTransform(197.725,8.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F1EEE8").s().p("AgRAAQABggAQAAQARAAAAAgQAAAhgRAAQgQAAgBghgAgGgSQgCAGAAAMQAAANACAGQACAHAEAAQAFAAACgHQACgGAAgNQAAgMgCgGQgCgHgFAAQgEAAgCAHg");
	this.shape_1.setTransform(193.85,7.875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F1EEE8").s().p("AgDAFQgCgCAAgDQAAgCACgCQAAgBABAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAACQAAADgCACQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_2.setTransform(188.225,10.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F1EEE8").s().p("AgJAXQgEgEAAgHQAAgJAHgEQAGgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHAEgEQAEgEAFAAQAGAAADAEQAEADgBAHIAAAkIgHAAIAAgBIABgGIgBgBQgBAEgDADQgCACgDAAQgDAAgDgDgAgCADQgDADAAAFQAAAIAFAAQADAAABgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_3.setTransform(185.6,8.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F1EEE8").s().p("AAMAZIgBgaIAAgQIgBAAIgCARIgEAWIgIAAIgDgWIgBgRIgBAAIgBAQIgBAaIgHAAIACgxIAMAAIADAYIABAQIABAAIABgQIAEgYIAMAAIABAxg");
	this.shape_4.setTransform(181.75,8.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F1EEE8").s().p("AgKAXQgDgEAAgHQAAgJAIgEQAFgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHADgEQAFgEAFAAQAGAAADAEQADADAAAHIAAAkIgHAAIAAgBIABgGIgBgBQgBAEgCADQgDACgDAAQgDAAgEgDgAgCADQgDADAAAFQAAAIAFAAQADAAABgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_5.setTransform(177.75,8.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F1EEE8").s().p("AgOAZIAAgHQABAAAAAAQAAAAABAAQAAAAAAAAQABAAAAgBIACgDIACgZIAAgNIAWAAIAAAxIgIAAIAAgrIgHAAIAAAJQgBAWgCAGQgCAGgGAAIgDAAg");
	this.shape_6.setTransform(174.35,8.62);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F1EEE8").s().p("AAFAZQgCgDgBgMQgBgHgCAAIgDAAIAAAWIgJAAIAAgxIAJAAIAAAVIADAAQACAAABgFIADgQIAIAAIgCAIIgCAJIgCAFQAAAAgBABQAAAAAAAAQgBAAgBABQAAAAgBAAIAAAAQADABABABIACAGQACAKADAHg");
	this.shape_7.setTransform(171.45,8.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F1EEE8").s().p("AgJAUQgEgFAAgPQAAgOAEgFQADgGAHAAQAJAAADAIQACAHgBALIgTAAQAAAMACADQABAEADgBQAGABgBgMIAHAAQABAHgDAFQgDAGgHAAQgHAAgDgGgAgDgPQgCADAAAIIALAAIAAgBIgBgKQgBgDgEAAQgCAAgBADg");
	this.shape_8.setTransform(168.1417,8.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F1EEE8").s().p("AgNAgIAAhAIAKAAQAJAAAEAGQADAEAAAMQAAALgDAFQgEAGgJAAIgCAAIAAAUgAgFAEIACAAQAFABABgEQACgCAAgKQAAgHgCgDQgBgDgFAAIgCAAg");
	this.shape_9.setTransform(165,7.85);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F1EEE8").s().p("AgDAFQgCgCAAgDQAAgCACgCQAAgBABAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAACQAAADgCACQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_10.setTransform(160.925,10.425);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F1EEE8").s().p("AgOARIAAgEIAIAAIAAAEQAAAJAGABQAHAAAAgMQAAgHgCgCQgBgDgEAAIgEAAIAAgGIAEAAQAEAAACgDIABgJQAAgFgCgDQgCgCgDAAQgGAAAAAKIABAEIgIAAIgBgEQAAgRAOgBQAPABAAARQAAAMgJADIAAAAQAJACAAAOQAAAJgEAFQgEADgHAAQgOAAAAgQg");
	this.shape_11.setTransform(157.975,7.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F1EEE8").s().p("AgJAgQAAgQAFgQQAEgNAHgKIAAAAIgVAAIAAgJIAdAAIAAAJQgHAJgEAOQgEAPAAARg");
	this.shape_12.setTransform(154,7.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F1EEE8").s().p("AgMAaQgEgHAAgQQAAgRADgIQAEgKAKAAQAHAAADAEQAEAEgBAHIgIAAIgBgGQgBgCgEAAQgEAAgCAJQgCAGABAJIABAAQABgIAHAAQAHAAADAFQAFAEAAALQAAALgFAGQgEAFgIAAQgIAAgEgHgAgGALQAAAHABAEQACAEAEAAQAEAAACgEIABgLIgBgLQgCgCgEAAQgHAAAAANg");
	this.shape_13.setTransform(150.025,7.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F1EEE8").s().p("AgNAhIAAgJQAUgOAAgVQAAgHgBgEQgCgDgEAAQgFAAgBAGQgCAEACAFIgIAAQgDgIAEgHQAFgHAIAAQAIAAAEAFQAEAGAAAKQAAALgHAJQgGAKgIAGIAAABIAVAAIAAAHg");
	this.shape_14.setTransform(145.9769,7.825);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F1EEE8").s().p("AgGAhIgIgjQgEgMgBgHIgBAAIABAZIAAAdIgHAAIAAhAIALAAIAJAjIAEATIABAAQgBgLgBgPIAAgcIAHAAIAABAgAALACIAAgEIAPAAIAAAEgAAJgTQgBgNAKAAQAJAAAAANQAAANgJAAQgKAAABgNgAAOgTQABAIADAAQAAAAABAAQAAAAABAAQAAAAAAgBQAAAAABgBIAAgGIAAgGQgBgBAAAAQAAAAAAgBQgBAAAAAAQgBAAAAAAQgDAAgBAIg");
	this.shape_15.setTransform(139.6,7.825);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F1EEE8").s().p("AAGAZIAAgTIgCAAQgBAAgBAAQAAAAgBAAQAAABAAAAQgBAAAAABIgBAFQgBAIgCAEIgIAAQACgFACgKQACgGAGgBIAAgBQgGAAgDgCQgCgDAAgHQgBgIAEgDQAEgDAFAAIANAAIAAAxgAgCgQIgBAIQAAAFABACQABABADAAIAEAAIAAgRIgFAAQgCgBgBACg");
	this.shape_16.setTransform(133.35,8.6);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#F1EEE8").s().p("AAHAZIAAgUIABgWIgBAAQAAAFgFANIgFAYIgLAAIAAgxIAIAAIAAAVQAAAKgCALIACAAIAFgSIAFgYIALAAIAAAxg");
	this.shape_17.setTransform(130,8.6);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F1EEE8").s().p("AgKAWQgDgEAAgHIAIAAQgBAIAGAAQAGAAAAgIQAAgEgBgCQgCgCgDAAIgFAAIAAgGIAFAAQAAAAABAAQAAAAABgBQAAAAABAAQAAAAABgBQABgCAAgEQAAgEgBgCQgBAAAAgBQgBAAAAgBQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBAAgBAAQAAABgBAAQAAABAAAAQgBADAAAGIgHAAQgCgRAOAAQANAAAAANQAAALgIAAIAAABQAEAAADACQACAEAAAGQAAAOgOAAQgHAAgDgEg");
	this.shape_18.setTransform(126.5464,8.6);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#F1EEE8").s().p("AAGAZIAAgWIgKAAIAAAWIgIAAIAAgxIAIAAIAAAVIAKAAIAAgVIAHAAIAAAxg");
	this.shape_19.setTransform(123.175,8.6);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#F1EEE8").s().p("AgJAUQgEgFAAgPQAAgOAEgFQADgGAHAAQAJAAADAIQACAHgBALIgTAAQAAAMACADQABAEADgBQAGABgBgMIAHAAQABAHgDAFQgDAGgHAAQgHAAgDgGgAgDgPQgCADAAAIIALAAIAAgBIgBgKQgBgDgEAAQgCAAgBADg");
	this.shape_20.setTransform(119.8917,8.6);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#F1EEE8").s().p("AAIAfIAAgMIgWAAIAAgxIAIAAIAAArIAJAAIAAgrIAIAAIAAArIAEAAIAAASg");
	this.shape_21.setTransform(116.65,9.175);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#F1EEE8").s().p("AAHAZIAAgUIABgWIgBAAQAAAFgFANIgFAYIgLAAIAAgxIAIAAIAAAVQAAAKgCALIACAAIAFgSIAFgYIALAAIAAAxg");
	this.shape_22.setTransform(112.9,8.6);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#F1EEE8").s().p("AgOAZIAAgHQABAAAAAAQAAAAABAAQAAAAAAAAQABAAAAgBIACgDIACgZIAAgNIAWAAIAAAxIgIAAIAAgrIgHAAIAAAJQAAAWgDAGQgCAGgGAAIgDAAg");
	this.shape_23.setTransform(109.2,8.62);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#F1EEE8").s().p("AgEAMIADgFIABgFQAAAAAAgBQgBAAgBAAQAAAAAAAAQgBgBAAAAQgCgBAAgEQAAgDACgCQABAAAAgBQABAAAAAAQABgBAAAAQAAAAAAAAQAGAAAAAIQAAAEgDAGQgCAFgBACg");
	this.shape_24.setTransform(104.025,11);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#F1EEE8").s().p("AgBAWIAHgWIgHgVIAGAAIAIAVIgIAWgAgMAWIAIgWIgIgVIAHAAIAHAVIgHAWg");
	this.shape_25.setTransform(101.475,8.525);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#F1EEE8").s().p("AAFAZQgBgDgCgMQgBgHgCAAIgEAAIAAAWIgIAAIAAgxIAIAAIAAAVIAEAAQACAAAAgFIAEgQIAIAAIgDAIIgBAJIgCAFQAAAAgBABQAAAAgBAAQAAAAgBABQAAAAgBAAIAAAAQADABACABIABAGQACAKACAHg");
	this.shape_26.setTransform(98.5,8.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#F1EEE8").s().p("AAGAZIAAgWIgKAAIAAAWIgIAAIAAgxIAIAAIAAAVIAKAAIAAgVIAHAAIAAAxg");
	this.shape_27.setTransform(95.025,8.6);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#F1EEE8").s().p("AgKAXQgCgEAAgHQgBgJAIgEQAFgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHADgEQAFgEAFAAQAFAAAEAEQADADABAHIAAAkIgIAAIAAgBIABgGIgBgBQgBAEgCADQgDACgCAAQgEAAgEgDgAgCADQgDADAAAFQAAAIAFAAQACAAACgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_28.setTransform(91.6,8.575);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#F1EEE8").s().p("AgNAgIAAhAIAXAAIAAAIIgPAAIAAASIADAAQAQAAAAATQAAAKgEAFQgEAFgIgBgAgFAaIADAAQAEAAACgEQABgDAAgGQAAgHgBgDQgCgCgEAAIgDAAg");
	this.shape_29.setTransform(88.5,7.85);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#F1EEE8").s().p("AgDAgIAAg4IgLAAIAAgIIAdAAIAAAIIgLAAIAAA4g");
	this.shape_30.setTransform(85.075,7.85);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#F1EEE8").s().p("AAGAWIgHgWIAHgVIAHAAIgIAVIAIAWgAgEAWIgIgWIAIgVIAGAAIgHAVIAHAWg");
	this.shape_31.setTransform(81.825,8.525);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#F1EEE8").s().p("AgMAYQgDgHAAgRQAAgQADgHQADgJAJAAQAKAAADAJQADAHAAAQQAAARgDAHQgEAJgJAAQgJAAgDgJgAgFgTQgBAFAAAOQAAAPABAFQABAGAEAAQAFAAABgGQABgFAAgPQAAgOgBgFQgBgGgFAAQgEAAgBAGg");
	this.shape_32.setTransform(77.075,7.875);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#F1EEE8").s().p("AAIAgIgDgPIgKAAIgBAPIgJAAIAJhAIANAAIAJBAgAAEAKIgCgSIgBgQIgBAAIgBARIgDARIAIAAg");
	this.shape_33.setTransform(73.65,7.85);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#F1EEE8").s().p("AgDAFQgCgCAAgDQAAgCACgCQAAgBABAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAACQAAADgCACQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_34.setTransform(69.775,10.425);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#F1EEE8").s().p("AgMANIAAglIAHAAIAAAiIABAGQABABAAAAQAAABABAAQAAAAABABQABAAAAAAQADAAABgEQACgEAAgIIAAgbIAHAAIAAAxIgHAAIAAgBIABgHIgBAAQgDAIgGAAQgJAAAAgMg");
	this.shape_35.setTransform(67.125,8.625);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#F1EEE8").s().p("AgIAZIAAgxIAHAAIAAABIgBAHIABAAQACgJAIABIAAAKIgBAAIgEgBQgEAAAAAEQgBADAAAKIAAAXg");
	this.shape_36.setTransform(64.475,8.5702);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#F1EEE8").s().p("AgDAFQgCgCAAgDQAAgCACgCQAAgBABAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAACQAAADgCACQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_37.setTransform(62.225,10.425);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#F1EEE8").s().p("AAFAiQgCgCgBgMQgBgIgCABIgEAAIAAAVIgIAAIAAhDIAIAAIAAAmIAEAAQACAAABgFIADgOIAIAAIgCAIIgCAIIgCAEQAAABgBAAQAAAAAAABQgBAAgBAAQAAAAgBAAIAAACQADAAABACIACAFQABALADAGg");
	this.shape_38.setTransform(59.95,7.65);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#F1EEE8").s().p("AAGAZIAAgiIgBgGQgBgBAAAAQAAgBgBAAQAAAAgBgBQAAAAgBAAQgDAAgBAEQgCAEAAAIIAAAbIgHAAIAAgxIAHAAIAAABIgBAHIABAAQADgIAGAAQAJAAAAAMIAAAlg");
	this.shape_39.setTransform(56.525,8.575);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#F1EEE8").s().p("AgKAXQgDgEAAgHQAAgJAIgEQAFgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHADgEQAFgEAFAAQAGAAADAEQADADABAHIAAAkIgIAAIAAgBIABgGIgBgBQgBAEgCADQgDACgDAAQgDAAgEgDgAgCADQgDADAAAFQAAAIAFAAQADAAABgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_40.setTransform(53.1,8.575);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#F1EEE8").s().p("AgGAaIgBAAIACAIIAAAAIgIAAIAAhEIAIAAIAAAPQAAAHgCAEIABAAQADgIAFAAQAGAAADAGQADAFAAAOQAAAOgDAGQgCAGgHAAQgFAAgDgJgAgEgFIgBAOIABAOQABAGADgBQAEAAABgDQABgEAAgMQAAgLgBgDQgBgEgEAAQgDAAgBAEg");
	this.shape_41.setTransform(49.925,7.7);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#F1EEE8").s().p("AgEAVIAAgiIgEAAIAAgGIAEAAIAAgKIAGAAIAAAKIAIAAIAAAGIgIAAIAAAgQABAEAEAAIADAAIAAAGIgHABQgHAAAAgJg");
	this.shape_42.setTransform(47.1,8.15);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#F1EEE8").s().p("AgJAXQgEgEAAgHQAAgJAHgEQAGgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHAEgEQAEgEAFAAQAGAAADAEQAEADgBAHIAAAkIgHAAIAAgBIABgGIgBgBQgBAEgCADQgDACgDAAQgDAAgDgDgAgCADQgDADAAAFQAAAIAFAAQADAAABgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_43.setTransform(42.95,8.575);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#F1EEE8").s().p("AAGAZIAAgWIgKAAIAAAWIgIAAIAAgxIAIAAIAAAVIAKAAIAAgVIAHAAIAAAxg");
	this.shape_44.setTransform(39.675,8.6);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#F1EEE8").s().p("AgJAUQgEgFAAgPQAAgOAEgFQADgGAHAAQAJAAADAIQACAHgBALIgTAAQAAAMACADQABAEADgBQAGABgBgMIAHAAQABAHgDAFQgDAGgHAAQgHAAgDgGgAgDgPQgCADAAAIIALAAIAAgBIgBgKQgBgDgEAAQgCAAgBADg");
	this.shape_45.setTransform(35.0417,8.6);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#F1EEE8").s().p("AgJAUQgEgFAAgPQAAgOAEgFQADgGAHAAQAJAAADAIQACAHgBALIgTAAQAAAMACADQABAEADgBQAGABgBgMIAHAAQABAHgDAFQgDAGgHAAQgHAAgDgGgAgDgPQgCADAAAIIALAAIAAgBQAAgIgBgCQgBgDgEAAQgCAAgBADg");
	this.shape_46.setTransform(31.8417,8.6);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#F1EEE8").s().p("AAGAZIAAgWIgKAAIAAAWIgIAAIAAgxIAIAAIAAAVIAKAAIAAgVIAHAAIAAAxg");
	this.shape_47.setTransform(28.475,8.6);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#F1EEE8").s().p("AgLAcQgCgEAAgNIAAgPQAAgMACgHQADgIAIgBQAHgBAEgDIABAIIgLADQgKABAAAVIAAADIABAAQAAgFACgDQADgFAGAAQAHAAACAIQACAFAAALQAAAMgCAFQgDAJgJAAQgIAAgDgJgAgEgFQgBAFAAALQAAANABAEQABACADAAQAEAAABgCQABgFAAgMQAAgLgBgFQgBgCgEAAQgDAAgBACg");
	this.shape_48.setTransform(25.175,7.5);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#F1EEE8").s().p("AgKATQgDgGAAgNQAAgNADgFQADgHAHAAQAIAAADAHQADAFAAANQAAANgDAGQgDAHgIAAQgHAAgDgHgAgEgQQgBAFAAALQAAANABAEQABACADAAQAEAAABgCQABgFAAgMQAAgLgBgFQgBgCgEAAQgDAAgBACg");
	this.shape_49.setTransform(21.825,8.6);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#F1EEE8").s().p("AgNAiIAAhCIAIAAIAAAAIgCAHIABAAQADgJAFABQAHAAACAFQADAGAAAPQAAANgDAGQgDAGgGgBQgFABgDgJIgBAAQACAFAAAHIAAANgAgEgWIgBAPIABANQABAFADAAQAEAAABgFQABgDAAgKQAAgMgBgEQgBgEgEAAQgDAAgBAFg");
	this.shape_50.setTransform(18.525,9.45);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#F1EEE8").s().p("AALAfIAAgMIgVAAIAAAMIgHAAIAAgSIABAAQAGAAAAgWIAAgVIAYAAIAAArIAEAAIAAASgAgCgJQAAAKgCAFQgBAFgDABIAAABIAPAAIAAgkIgJAAg");
	this.shape_51.setTransform(14.8,9.175);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#F1EEE8").s().p("AgKATQgDgGAAgNQAAgNADgFQADgHAHAAQAIAAADAHQADAFAAANQAAANgDAGQgDAHgIAAQgHAAgDgHgAgEgQQgBAFAAALQAAANABAEQABACADAAQAEAAABgCQABgFAAgMQAAgLgBgFQgBgCgEAAQgDAAgBACg");
	this.shape_52.setTransform(11.225,8.6);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#F1EEE8").s().p("AAGAgIAAg4IgLAAIAAA4IgIAAIAAhAIAbAAIAABAg");
	this.shape_53.setTransform(7.725,7.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2,0,201.5,16.4);


(lib.legal_short = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AgDASIAAgOIgKAAIAAgHIAKAAIAAgOIAHAAIAAAOIAKAAIAAAHIgKAAIAAAOg");
	this.shape.setTransform(197.525,8.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgRAAQAAggARAAQARAAAAAgQAAAhgRAAQgRAAAAghgAgGgSQgCAGAAAMQAAANACAGQACAHAEAAQAFAAACgHQACgGAAgNQAAgMgCgGQgCgHgFAAQgEAAgCAHg");
	this.shape_1.setTransform(193.65,7.875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgDAFQgCgCAAgDQAAgCACgCQAAgBABAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAACQAAADgCACQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_2.setTransform(188.025,10.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgKAXQgCgEAAgHQgBgJAIgEQAFgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHADgEQAFgEAFAAQAGAAADAEQADADAAAHIAAAkIgHAAIAAgBIABgGIgBgBQgBAEgCADQgDACgDAAQgDAAgEgDgAgCADQgDADAAAFQAAAIAFAAQADAAABgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_3.setTransform(185.4,8.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AAMAZIgBgaIAAgQIgBAAIgCARIgEAWIgIAAIgDgWIgBgRIgBAAIgBAQIgBAaIgHAAIACgxIAMAAIADAYIABAQIABAAIABgQIAEgYIAMAAIACAxg");
	this.shape_4.setTransform(181.55,8.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AgKAXQgCgEAAgHQgBgJAIgEQAFgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHADgEQAFgEAFAAQAGAAADAEQADADABAHIAAAkIgIAAIAAgBIABgGIgBgBQgBAEgCADQgDACgCAAQgEAAgEgDgAgCADQgDADAAAFQAAAIAFAAQACAAACgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_5.setTransform(177.55,8.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgOAZIAAgHQAAAAABAAQAAAAABAAQAAAAAAAAQABAAAAgBIACgDIACgZIAAgNIAWAAIAAAxIgIAAIAAgrIgHAAIAAAJQgBAWgCAGQgBAGgHAAIgDAAg");
	this.shape_6.setTransform(174.15,8.62);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AAFAZQgCgDgBgMQgBgHgCAAIgDAAIAAAWIgIAAIAAgxIAIAAIAAAVIADAAQACAAAAgFIAEgQIAIAAIgDAIIgBAJIgCAFQAAAAgBABQAAAAgBAAQAAAAgBABQAAAAgBAAIAAAAQADABABABIACAGQACAKADAHg");
	this.shape_7.setTransform(171.25,8.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgJAUQgEgFAAgPQAAgOAEgFQADgGAHAAQAJAAADAIQACAHgBALIgTAAQAAAMACADQABAEADgBQAGABgBgMIAHAAQABAHgDAFQgDAGgHAAQgHAAgDgGgAgDgPQgCADAAAIIALAAIAAgBIgBgKQgBgDgEAAQgCAAgBADg");
	this.shape_8.setTransform(167.9417,8.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgNAgIAAhAIAKAAQAIAAAFAGQADAEAAAMQAAALgDAFQgFAGgIAAIgCAAIAAAUgAgFAEIACAAQAFABABgEQACgCAAgKQAAgHgCgDQgBgDgFAAIgCAAg");
	this.shape_9.setTransform(164.8,7.85);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgDAFQgCgCAAgDQAAgCACgCQAAgBABAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAACQAAADgCACQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_10.setTransform(160.725,10.425);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AgOARIAAgEIAIAAIAAAEQAAAJAGABQAHAAAAgMQAAgHgCgCQgBgDgEAAIgEAAIAAgGIAEAAQAEAAACgDIABgJQAAgFgCgDQgCgCgDAAQgGAAAAAKIABAEIgIAAIgBgEQAAgRAOgBQAPABAAARQAAAMgJADIAAAAQAJACAAAOQAAAJgEAFQgEADgHAAQgOAAAAgQg");
	this.shape_11.setTransform(157.775,7.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AgJAgQAAgQAGgQQADgNAHgKIAAAAIgVAAIAAgJIAdAAIAAAJQgGAJgFAOQgEAPAAARg");
	this.shape_12.setTransform(153.8,7.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AgMAaQgEgHAAgQQAAgRADgIQAEgKAKAAQAHAAADAEQAEAEgBAHIgIAAIgBgGQgBgCgEAAQgEAAgCAJQgCAGABAJIABAAQABgIAHAAQAHAAADAFQAFAEAAALQAAALgFAGQgEAFgIAAQgIAAgEgHgAgGALQAAAHABAEQACAEAEAAQAEAAACgEIABgLIgBgLQgCgCgEAAQgHAAAAANg");
	this.shape_13.setTransform(149.825,7.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgNAhIAAgJQAUgOAAgVQAAgHgBgEQgCgDgEAAQgFAAgBAGQgCAEACAFIgIAAQgDgIAEgHQAFgHAIAAQAIAAAEAFQAEAGAAAKQAAALgHAJQgGAKgIAGIAAABIAVAAIAAAHg");
	this.shape_14.setTransform(145.7769,7.825);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AgGAhIgIgjQgEgMgBgHIgBAAIABAZIAAAdIgHAAIAAhAIALAAIAJAjIAEATIABAAQgBgLAAgPIAAgcIAHAAIAABAgAALACIAAgEIAPAAIAAAEgAAIgTQAAgNAKAAQAJAAAAANQAAANgJAAQgKAAAAgNgAAOgTQABAIADAAQABAAAAAAQAAAAABAAQAAAAAAgBQAAAAABgBIABgGIgBgGQgBgBAAAAQAAAAAAgBQgBAAAAAAQAAAAgBAAQgDAAgBAIg");
	this.shape_15.setTransform(139.4,7.825);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AAGAZIAAgTIgDAAQAAAAgBAAQAAAAgBAAQAAABAAAAQgBAAAAABIAAAFQgBAIgDAEIgJAAQAEgFACgKQABgGAGgBIAAgBQgGAAgCgCQgDgDAAgHQAAgIADgDQAEgDAFAAIAMAAIAAAxgAgCgQIgCAIQAAAFACACQABABADAAIAEAAIAAgRIgFAAQgCgBgBACg");
	this.shape_16.setTransform(133.15,8.6);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("AAGAZIAAgUIACgWIgBAAIgEASIgGAYIgLAAIAAgxIAIAAIAAAVQAAAKgBALIABAAIAEgSIAGgYIAKAAIAAAxg");
	this.shape_17.setTransform(129.8,8.6);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#333333").s().p("AgKAWQgDgEAAgHIAIAAQgBAIAGAAQAGAAAAgIQAAgEgBgCQgCgCgDAAIgFAAIAAgGIAFAAQAAAAABAAQAAAAABgBQAAAAABAAQAAAAABgBQABgCAAgEQAAgEgBgCQgBAAAAgBQgBAAAAgBQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBAAgBAAQAAABgBAAQAAABAAAAQgBADAAAGIgHAAQgCgRAOAAQANAAAAANQAAALgIAAIAAABQAEAAADACQACAEAAAGQAAAOgOAAQgHAAgDgEg");
	this.shape_18.setTransform(126.3464,8.6);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#333333").s().p("AAGAZIAAgWIgKAAIAAAWIgIAAIAAgxIAIAAIAAAVIAKAAIAAgVIAHAAIAAAxg");
	this.shape_19.setTransform(122.975,8.6);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#333333").s().p("AgJAUQgEgFAAgPQAAgOAEgFQADgGAHAAQAJAAADAIQACAHgBALIgTAAQAAAMACADQABAEADgBQAGABgBgMIAHAAQABAHgDAFQgDAGgHAAQgHAAgDgGgAgDgPQgCADAAAIIALAAIAAgBIgBgKQgBgDgEAAQgCAAgBADg");
	this.shape_20.setTransform(119.6917,8.6);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#333333").s().p("AAIAfIAAgMIgWAAIAAgxIAIAAIAAArIAJAAIAAgrIAIAAIAAArIAEAAIAAASg");
	this.shape_21.setTransform(116.45,9.175);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#333333").s().p("AAGAZIAAgUIACgWIgBAAIgFASIgFAYIgLAAIAAgxIAIAAIAAAVQAAAKgBALIABAAIAEgSIAGgYIAKAAIAAAxg");
	this.shape_22.setTransform(112.7,8.6);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#333333").s().p("AgOAZIAAgHQAAAAABAAQAAAAABAAQAAAAAAAAQABAAAAgBIACgDIACgZIAAgNIAWAAIAAAxIgIAAIAAgrIgHAAIAAAJQgBAWgCAGQgBAGgHAAIgDAAg");
	this.shape_23.setTransform(109,8.62);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#333333").s().p("AgEAMIADgFIABgFQAAAAAAgBQgBAAgBAAQAAAAAAAAQgBgBAAAAQgCgBAAgEQAAgDACgCQABAAAAgBQABAAAAAAQABgBAAAAQAAAAAAAAQAGAAAAAIQAAAEgDAGQgCAFgBACg");
	this.shape_24.setTransform(103.825,11);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#333333").s().p("AgBAWIAHgWIgHgVIAGAAIAIAVIgIAWgAgMAWIAIgWIgIgVIAHAAIAHAVIgHAWg");
	this.shape_25.setTransform(101.275,8.525);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#333333").s().p("AAFAZQgBgDgCgMQgBgHgCAAIgEAAIAAAWIgIAAIAAgxIAIAAIAAAVIAEAAQACAAABgFIADgQIAIAAIgCAIIgCAJIgCAFQAAAAgBABQAAAAAAAAQgBAAgBABQAAAAgBAAIAAAAQADABACABIABAGQABAKADAHg");
	this.shape_26.setTransform(98.3,8.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#333333").s().p("AAGAZIAAgWIgKAAIAAAWIgIAAIAAgxIAIAAIAAAVIAKAAIAAgVIAHAAIAAAxg");
	this.shape_27.setTransform(94.825,8.6);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#333333").s().p("AgJAXQgDgEAAgHQAAgJAGgEQAGgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHADgEQAEgEAGAAQAFAAAEAEQAEADAAAHIAAAkIgIAAIAAgBIABgGIgBgBQgBAEgDADQgCACgCAAQgFAAgCgDgAgCADQgDADAAAFQAAAIAFAAQACAAACgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_28.setTransform(91.4,8.575);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#333333").s().p("AgNAgIAAhAIAXAAIAAAIIgPAAIAAASIADAAQAQAAAAATQAAAKgEAFQgEAFgIgBgAgFAaIADAAQAEAAACgEQACgDgBgGQABgHgCgDQgCgCgEAAIgDAAg");
	this.shape_29.setTransform(88.3,7.85);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#333333").s().p("AgDAgIAAg4IgLAAIAAgIIAdAAIAAAIIgLAAIAAA4g");
	this.shape_30.setTransform(84.875,7.85);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#333333").s().p("AAGAWIgHgWIAHgVIAHAAIgIAVIAIAWgAgEAWIgIgWIAIgVIAGAAIgHAVIAHAWg");
	this.shape_31.setTransform(81.625,8.525);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#333333").s().p("AgMAYQgDgHAAgRQAAgQADgHQADgJAJAAQAKAAADAJQADAHAAAQQAAARgDAHQgEAJgJAAQgJAAgDgJgAgFgTQgBAFAAAOQAAAPABAFQABAGAEAAQAFAAABgGQABgFAAgPQAAgOgBgFQgBgGgFAAQgEAAgBAGg");
	this.shape_32.setTransform(76.875,7.875);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#333333").s().p("AAHAgIgCgPIgJAAIgCAPIgIAAIAJhAIALAAIAJBAgAAEAKIgCgSIgBgQIgBAAIgBARIgDARIAIAAg");
	this.shape_33.setTransform(73.45,7.85);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#333333").s().p("AgDAFQgCgCAAgDQAAgCACgCQAAgBABAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAACQAAADgCACQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_34.setTransform(69.575,10.425);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#333333").s().p("AgMANIAAglIAHAAIAAAiIABAGQAAABABAAQAAABABAAQAAAAABABQABAAAAAAQADAAABgEQACgEAAgIIAAgbIAHAAIAAAxIgHAAIAAgBIABgHIgBAAQgDAIgGAAQgJAAAAgMg");
	this.shape_35.setTransform(66.925,8.625);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#333333").s().p("AgIAZIAAgxIAHAAIAAABIgBAHIABAAQACgJAIABIAAAKIgBAAIgEgBQgEAAAAAEQgBADAAAKIAAAXg");
	this.shape_36.setTransform(64.275,8.5702);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#333333").s().p("AgDAFQgCgCAAgDQAAgCACgCQAAgBABAAQAAAAABgBQAAAAABAAQAAAAAAAAQABAAAAAAQABAAAAAAQABABAAAAQABAAAAABQACACAAACQAAADgCACQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_37.setTransform(62.025,10.425);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#333333").s().p("AAFAiQgCgCgBgMQgBgIgCABIgEAAIAAAVIgHAAIAAhDIAHAAIAAAmIAEAAQACAAABgFIADgOIAIAAIgCAIIgCAIIgCAEQAAABgBAAQAAAAAAABQgBAAgBAAQAAAAgBAAIAAACQADAAABACIACAFQACALADAGg");
	this.shape_38.setTransform(59.75,7.65);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#333333").s().p("AAGAZIAAgiIgBgGQgBgBAAAAQAAgBgBAAQAAAAgBgBQAAAAgBAAQgDAAgBAEQgCAEAAAIIAAAbIgHAAIAAgxIAHAAIAAABIgBAHIABAAQADgIAGAAQAJAAAAAMIAAAlg");
	this.shape_39.setTransform(56.325,8.575);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#333333").s().p("AgKAXQgCgEAAgHQgBgJAIgEQAFgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHADgEQAFgEAFAAQAFAAAEAEQADADABAHIAAAkIgIAAIAAgBIABgGIgBgBQgBAEgCADQgDACgCAAQgEAAgEgDgAgCADQgDADAAAFQAAAIAFAAQACAAACgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_40.setTransform(52.9,8.575);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#333333").s().p("AgGAaIgBAAIACAIIAAAAIgIAAIAAhEIAIAAIAAAPQAAAHgCAEIABAAQADgIAFAAQAGAAADAGQADAFAAAOQAAAOgDAGQgCAGgHAAQgFAAgDgJgAgEgFIgBAOIABAOQABAGADgBQAEAAABgDQABgEAAgMQAAgLgBgDQgBgEgEAAQgDAAgBAEg");
	this.shape_41.setTransform(49.725,7.7);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#333333").s().p("AgEAVIAAgiIgEAAIAAgGIAEAAIAAgKIAHAAIAAAKIAHAAIAAAGIgHAAIAAAgQAAAEAEAAIADAAIAAAGIgHABQgHAAAAgJg");
	this.shape_42.setTransform(46.9,8.15);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#333333").s().p("AgKAXQgDgEAAgHQAAgJAIgEQAFgEAGAAIAAgGQAAgHgGAAQAAAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAABQgCACABAEIgHAAQgBgHADgEQAFgEAFAAQAGAAADAEQADADAAAHIAAAkIgHAAIAAgBIABgGIgBgBQgBAEgCADQgDACgDAAQgDAAgEgDgAgCADQgDADAAAFQAAAIAFAAQADAAABgCQACgEAAgFIAAgIQgGAAgCADg");
	this.shape_43.setTransform(42.75,8.575);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#333333").s().p("AAGAZIAAgWIgKAAIAAAWIgIAAIAAgxIAIAAIAAAVIAKAAIAAgVIAHAAIAAAxg");
	this.shape_44.setTransform(39.475,8.6);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#333333").s().p("AgJAUQgEgFAAgPQAAgOAEgFQADgGAHAAQAJAAADAIQACAHgBALIgTAAQAAAMACADQABAEADgBQAGABgBgMIAHAAQABAHgDAFQgDAGgHAAQgHAAgDgGgAgDgPQgCADAAAIIALAAIAAgBIgBgKQgBgDgEAAQgCAAgBADg");
	this.shape_45.setTransform(34.8417,8.6);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#333333").s().p("AgJAUQgEgFAAgPQAAgOAEgFQADgGAHAAQAJAAADAIQACAHgBALIgTAAQAAAMACADQABAEADgBQAGABgBgMIAHAAQABAHgDAFQgDAGgHAAQgHAAgDgGgAgDgPQgCADAAAIIALAAIAAgBIgBgKQgBgDgEAAQgCAAgBADg");
	this.shape_46.setTransform(31.6417,8.6);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#333333").s().p("AAGAZIAAgWIgKAAIAAAWIgIAAIAAgxIAIAAIAAAVIAKAAIAAgVIAHAAIAAAxg");
	this.shape_47.setTransform(28.275,8.6);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#333333").s().p("AgLAcQgCgEAAgNIAAgPQAAgMACgHQADgIAIgBQAHgBAEgDIABAIIgLADQgKABAAAVIAAADIABAAQAAgFACgDQADgFAGAAQAHAAACAIQACAFAAALQAAAMgCAFQgDAJgJAAQgIAAgDgJgAgEgFQgBAFAAALQAAANABAEQABACADAAQAEAAABgCQABgFAAgMQAAgLgBgFQgBgCgEAAQgDAAgBACg");
	this.shape_48.setTransform(24.975,7.5);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#333333").s().p("AgKATQgDgGAAgNQAAgNADgFQADgHAHAAQAIAAADAHQADAFAAANQAAANgDAGQgDAHgIAAQgHAAgDgHgAgEgQQgBAFAAALQAAANABAEQABACADAAQAEAAABgCQABgFAAgMQAAgLgBgFQgBgCgEAAQgDAAgBACg");
	this.shape_49.setTransform(21.625,8.6);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#333333").s().p("AgNAiIAAhCIAIAAIAAAAIgCAHIABAAQADgJAFABQAHAAACAFQADAGAAAPQAAANgDAGQgDAGgGgBQgFABgDgJIgBAAQACAFAAAHIAAANgAgEgWIgBAPIABANQABAFADAAQAEAAABgFQABgDAAgKQAAgMgBgEQgBgEgEAAQgDAAgBAFg");
	this.shape_50.setTransform(18.325,9.45);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#333333").s().p("AAMAfIAAgMIgXAAIAAAMIgGAAIAAgSIABAAQAGAAAAgWIAAgVIAYAAIAAArIAFAAIAAASgAgDgJQAAAKgBAFQgBAFgDABIAAABIAOAAIAAgkIgJAAg");
	this.shape_51.setTransform(14.6,9.175);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#333333").s().p("AgKATQgDgGAAgNQAAgNADgFQADgHAHAAQAIAAADAHQADAFAAANQAAANgDAGQgDAHgIAAQgHAAgDgHgAgEgQQgBAFAAALQAAANABAEQABACADAAQAEAAABgCQABgFAAgMQAAgLgBgFQgBgCgEAAQgDAAgBACg");
	this.shape_52.setTransform(11.025,8.6);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#333333").s().p("AAGAgIAAg4IgLAAIAAA4IgIAAIAAhAIAbAAIAABAg");
	this.shape_53.setTransform(7.525,7.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,205.1,16.4);


(lib.background_color = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#212121").s().p("EjqXATiMAAAgnDMHUvAAAMAAAAnDg");
	this.shape.setTransform(1500,62.0003,1,0.496);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,3000,124);


(lib.tag_4_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAmB5IAAhWIgVAAQgNAAgGAGQgGAHgDARQgEAUgQAkIhTAAQAMgMAQgxQAOgqAtgDIAAgGQgTgBgPgGQgPgEgIgJQgJgJgDgKQgEgKgBgLQAAgXANgPQAMgQAUgIQATgHAYAAIB/AAIAADxgAgPhAQgIAIAAAOQAAAMAJAIQAKAIAKAAIAgAAIAAg5IgiAAQgLAAgIAHg");
	this.shape.setTransform(191.9,83.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AhQBgQghggAAhAQAAg+AhghQAhgfA6AAQA2gBAaAbQAbAbgGAuIhBAAQAFgbgLgLQgKgMgUAAQgWAAgKARQgKARAAArQAAAfAFARQAFASAJAGQAJAGAPAAQAsAAgIg0IBBAAQADAWgFASQgFATgMANQgMAOgVAIQgVAHgdAAQg6ABghggg");
	this.shape_1.setTransform(166.9696,83.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgmB5IAAi0Ig6AAIAAg9IDBAAIAAA9Ig6AAIAAC0g");
	this.shape_2.setTransform(143.75,83.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgxB2QgXgIgOgRQgPgRgHgWQgHgWAAgdQAAgUAEgTQAEgUAKgQQAJgRAOgMQAOgMAVgGQAVgIAYABQAeAAAWAIQAWAJANAPQAMAPAGASQAFATAAAXQAAAWgCAOIiVAAQAAAcALASQAKARAWAAQAUABAJgJQAKgKAAgVIBDAAIAAAKQAAAkgdAVQgeATgyAAQgeABgYgKgAgXhCQgLAPgBAaIBQAAIAAgCQAAgcgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_3.setTransform(120.325,83.75);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AhFB6QgNgGgJgJQgJgLgFgMQgFgLAAgMQAAgRAGgOQAEgNAIgJQAIgIAMgIIAYgKIAbgHIAbgEIAbgBIAAgRQAAgRgIgIQgJgJgRAAQgUAAgJALQgIAMAEAQIhBAAQgCgOADgMQACgMAHgKQAIgMAMgHQAMgJAUgEQATgEAYAAQAZAAASADQATAFAMAHQALAGAHAMQAHAKADAMQADANAAAQIAACjIhLAAIAAgDQAAgIAHgZIgGgDQgXAtg0AAQgRABgOgGgAgBAIQgOADgIAGQgIAFgEAHQgDAHAAAJQAAAPAJAJQAKAIAPABQANAAAJgJQAIgIAEgMQADgNAAgPIAAgSQgUACgOADg");
	this.shape_4.setTransform(94.425,83.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("Ah1B3IAAg8IALACIAJgBIAHgEIAGgHIAEgLIADgQIACgWIABgaIAAgkIAAg7IDAAAIAADwIhNAAIAAi6IgpAAIAAARIgBAqIgCAiIgDAdIgGAWIgIASIgMANQgGAGgIADIgUAEIgXABg");
	this.shape_5.setTransform(68.075,83.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgxB2QgXgIgOgRQgPgRgHgWQgHgWAAgdQAAgUAEgTQAEgUAKgQQAJgRAOgMQAOgMAVgGQAVgIAYABQAeAAAWAIQAWAJANAPQAMAPAGASQAFATAAAXQAAAWgCAOIiVAAQAAAcALASQAKARAWAAQAUABAJgJQAKgKAAgVIBDAAIAAAKQAAAkgdAVQgeATgyAAQgeABgYgKgAgXhCQgLAPgBAaIBQAAIAAgCQAAgcgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_6.setTransform(42.825,83.75);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AA+CWIAAg7Ih7AAIAAA7IhHAAIAAh4IAEAAQAIAAAGgDQAHgFAFgGIAHgQIAFgTIADgXIACgWIABgXIAAg+IC/AAIAACzIAaAAIAAB4gAgWgIQgHAXgYALIAAAEIBTAAIAAh2IgtAAQAAA5gHAXg");
	this.shape_7.setTransform(15.8,86.7);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AhbBfQgfghAAg+QAAg9AfghQAgghA7AAQA8AAAgAhQAfAhABA9QgBA+gfAhQggAhg8AAQg7AAggghgAgfg7QgJARAAAqQgBAeAFARQAEARAKAHQAIAHAOAAQAWAAALgRQAJgRAAgsQAAgqgKgRQgKgSgWAAQgVAAgKASg");
	this.shape_8.setTransform(137.95,32.975);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("Ah1B3IAAg7IALABIAJgBIAHgDIAGgHIAEgMIADgQIACgWIABgbIAAgjIAAg7IDAAAIAADxIhNAAIAAi7IgpAAIAAASIgBApIgCAiIgDAcIgGAYIgIASIgMAMQgGAGgIACIgUAFIgXABg");
	this.shape_9.setTransform(110.125,33.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgxB3QgXgJgOgRQgPgRgHgWQgHgXAAgcQAAgUAEgUQAEgTAKgRQAJgQAOgMQAOgMAVgHQAVgGAYgBQAeAAAWAJQAWAIANAQQAMAPAGATQAFASAAAWQAAAXgCANIiVAAQAAAdALASQAKARAWABQAUgBAJgIQAKgKAAgWIBDAAIAAALQAAAkgdAVQgeATgyABQgegBgYgIgAgXhCQgLAOgBAbIBQAAIAAgDQAAgbgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_10.setTransform(84.825,32.95);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AA+CWIAAg6Ih7AAIAAA6IhHAAIAAh3IAEAAQAIAAAHgFQAGgEAFgGIAIgQIAEgUIAEgVIABgYIABgWIAAg+IC/AAIAAC0IAaAAIAAB3gAgWgIQgHAWgYALIAAAGIBUAAIAAh3IguAAQAAA5gHAXg");
	this.shape_11.setTransform(57.85,35.9);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AA7CZIAAh9IADhDIAFgxIgGAAIgPA3QgJAggKAYIg0CCIhyAAIAAkwIBRAAIAAB8IgDBCIgFAxIAGACIAPg4QAJghAKgXIA1iBIBwAAIAAEwg");
	this.shape_12.setTransform(18.85,29.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_4_n, new cjs.Rectangle(0,0,208,112.9), null);


(lib.tag_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAlB5IAAhWIgUAAQgOAAgEAGQgHAHgDARQgEAUgQAkIhTAAQAMgMAQgxQAOgqAtgDIAAgGQgTgBgPgGQgPgEgIgJQgJgJgEgKQgDgKAAgLQAAgXAMgPQAMgQAUgIQAUgHAXAAICAAAIAADxgAgPhAQgIAIAAAOQAAAMAJAIQAKAIALAAIAeAAIAAg5IghAAQgLAAgIAHg");
	this.shape.setTransform(350.05,32.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AhQBgQghggAAhAQAAg/AhggQAhgfA6gBQA2AAAaAbQAbAagGAwIhBAAQAFgbgLgMQgKgMgUAAQgWABgKARQgKAQAAArQAAAfAFARQAFARAJAHQAJAGAPAAQAsAAgIg0IBBAAQADAWgFASQgFASgMAPQgMAOgVAHQgVAIgdAAQg6gBghgfg");
	this.shape_1.setTransform(325.0696,32.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgmB5IAAi0Ig6AAIAAg9IDBAAIAAA9Ig6AAIAAC0g");
	this.shape_2.setTransform(301.85,32.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgxB3QgXgJgOgRQgPgRgHgWQgHgXAAgcQAAgUAEgUQAEgTAKgRQAJgQAOgMQAOgMAVgHQAVgGAYgBQAeAAAWAJQAWAIANAQQAMAPAGATQAFASAAAWQAAAXgCANIiVAAQAAAdALASQAKARAWABQAUgBAJgIQAKgKAAgWIBDAAIAAALQAAAkgdAVQgeATgyABQgegBgYgIgAgXhCQgLAOgBAbIBQAAIAAgDQAAgbgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_3.setTransform(278.475,32.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AhFB6QgNgGgJgKQgJgJgFgNQgFgMAAgMQAAgRAGgNQAEgOAIgJQAIgHAMgHIAYgMIAbgGIAbgEIAbgCIAAgRQAAgPgIgKQgJgIgRAAQgUAAgJALQgIALAEARIhBAAQgCgOADgLQACgNAHgLQAIgLAMgIQAMgHAUgFQATgFAYAAQAZABASAEQATAEAMAGQALAIAHAKQAHAMADAMQADAMAAAQIAACjIhLAAIAAgDQAAgJAHgYIgGgDQgXAug0AAQgRgBgOgFgAgBAIQgOADgIAGQgIAFgEAHQgDAHAAAJQAAAPAJAIQAKAKAPgBQANAAAJgIQAIgJAEgLQADgMAAgQIAAgSQgUACgOADg");
	this.shape_4.setTransform(252.525,32.95);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("Ah1B3IAAg7IALABIAJgBIAHgDIAGgHIAEgMIADgQIACgWIABgbIAAgjIAAg7IDAAAIAADxIhNAAIAAi7IgpAAIAAASIgBApIgCAiIgDAcIgGAYIgIASIgMAMQgGAGgIACIgUAFIgXABg");
	this.shape_5.setTransform(226.225,33.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgxB3QgXgJgOgRQgPgRgHgWQgHgXAAgcQAAgUAEgUQAEgTAKgRQAJgQAOgMQAOgMAVgHQAVgGAYgBQAeAAAWAJQAWAIANAQQAMAPAGATQAFASAAAWQAAAXgCANIiVAAQAAAdALASQAKARAWABQAUgBAJgIQAKgKAAgWIBDAAIAAALQAAAkgdAVQgeATgyABQgegBgYgIgAgXhCQgLAOgBAbIBQAAIAAgDQAAgbgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_6.setTransform(200.925,32.95);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AA+CWIAAg6Ih7AAIAAA6IhHAAIAAh3IAEAAQAIAAAHgFQAGgEAFgGIAIgQIAEgUIAEgVIABgYIABgWIAAg+IC/AAIAAC0IAaAAIAAB3gAgWgIQgHAWgYALIAAAGIBUAAIAAh3IguAAQAAA5gHAXg");
	this.shape_7.setTransform(173.95,35.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AhbBfQgfghAAg+QAAg9AfghQAgghA7AAQA8AAAgAhQAfAhABA9QgBA+gfAhQggAhg8AAQg7AAggghgAgfg7QgJARAAAqQgBAeAFARQAEARAKAHQAIAHAOAAQAWAAALgRQAJgRAAgsQAAgqgKgRQgKgSgWAAQgVAAgKASg");
	this.shape_8.setTransform(137.95,32.975);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("Ah1B3IAAg7IALABIAJgBIAHgDIAGgHIAEgMIADgQIACgWIABgbIAAgjIAAg7IDAAAIAADxIhNAAIAAi7IgpAAIAAASIgBApIgCAiIgDAcIgGAYIgIASIgMAMQgGAGgIACIgUAFIgXABg");
	this.shape_9.setTransform(110.125,33.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgxB3QgXgJgOgRQgPgRgHgWQgHgXAAgcQAAgUAEgUQAEgTAKgRQAJgQAOgMQAOgMAVgHQAVgGAYgBQAeAAAWAJQAWAIANAQQAMAPAGATQAFASAAAWQAAAXgCANIiVAAQAAAdALASQAKARAWABQAUgBAJgIQAKgKAAgWIBDAAIAAALQAAAkgdAVQgeATgyABQgegBgYgIgAgXhCQgLAOgBAbIBQAAIAAgDQAAgbgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_10.setTransform(84.825,32.95);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AA+CWIAAg6Ih7AAIAAA6IhHAAIAAh3IAEAAQAIAAAHgFQAGgEAFgGIAIgQIAEgUIAEgVIABgYIABgWIAAg+IC/AAIAAC0IAaAAIAAB3gAgWgIQgHAWgYALIAAAGIBUAAIAAh3IguAAQAAA5gHAXg");
	this.shape_11.setTransform(57.85,35.9);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AA7CZIAAh9IADhDIAFgxIgGAAIgPA3QgJAggKAYIg0CCIhyAAIAAkwIBRAAIAAB8IgDBCIgFAxIAGACIAPg4QAJghAKgXIA1iBIBwAAIAAEwg");
	this.shape_12.setTransform(18.85,29.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_4, new cjs.Rectangle(0,0,366.1,62.1), null);


(lib.tag_3_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAbBZIAAg/IgPAAQgJAAgEAFQgFAEgCANQgDAPgMAaIg8AAQAHgIANgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgEgIQgCgHAAgJQAAgQAJgMQAKgMAOgFQAOgFARAAIBfAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAHAGAIAAIAWAAIAAgrIgYAAQgIAAgGAGg");
	this.shape.setTransform(197.7,60.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgYAAgvQAAguAYgYQAZgXAqAAQAoAAAUATQATAUgEAjIgwAAQADgVgHgHQgIgJgPAAQgQAAgHAMQgIAMAAAgQAAAXAEANQAEAMAGAFQAHAFALAAQAgAAgFgnIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVABQgrgBgYgXg");
	this.shape_1.setTransform(179.2364,60.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgcBZIAAiEIgqAAIAAgtICOAAIAAAtIgrAAIAACEg");
	this.shape_2.setTransform(162.1,60.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_3.setTransform(144.825,60.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgGgIgEgJQgEgIAAgKQAAgLAEgKQAEgLAGgGQAFgGAJgFIASgIIAUgGIATgCIAVgBIAAgNQAAgMgHgGQgGgHgMABQgPAAgHAHQgGAJADANIgwAAQgBgLACgIQABgKAGgHQAFgJAJgGQAJgFAPgEQAOgEASABQASgBAOAEQANACAJAGQAIAFAGAJQAFAIACAIQACAKAAAMIAAB3Ig4AAIAAgCQAAgGAGgSIgFgDQgRAjgmAAQgMgBgKgEgAAAAGQgLACgGAFQgGADgCAGQgDAFAAAHQAAAKAHAHQAHAGAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_4.setTransform(125.675,60.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhPBZIAAixIBXAAQAgAAARAKQARAKAAAYQAAANgKAMQgKALgUAEIAAAEQAMAAAKAEQAJAEAFAGQAGAGACAGQACAGAAAHQAAAyhKAAgAgYA1IAbAAQAWAAAAgRQAAgJgGgFQgHgEgIAAIgcAAgAgYgRIAVAAQAJAAAGgFQAHgFAAgJQAAgJgGgEQgFgEgIAAIgYAAg");
	this.shape_5.setTransform(107.775,60.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_6.setTransform(87.325,60.575);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AhPBZIAAixIBXAAQAgAAARAKQARAKAAAYQAAANgKAMQgKALgUAEIAAAEQAMAAAKAEQAJAEAFAGQAGAGACAGQACAGAAAHQAAAyhKAAgAgYA1IAbAAQAWAAAAgRQAAgJgGgFQgHgEgIAAIgcAAgAgYgRIAVAAQAJAAAGgFQAHgFAAgJQAAgJgGgEQgFgEgIAAIgYAAg");
	this.shape_7.setTransform(67.775,60.575);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgeBcQgMgCgJgFQgKgGgGgHQgHgHgCgLQgCgLACgMIAsAAQgBANAIAGQAIAHAOAAQALgBAHgFQAIgEAAgLQAAgJgHgEQgHgEgLAAIgVAAIAAgkIAUAAQAKABAHgFQAGgFAAgJQAAgKgGgEQgHgGgKAAQgNABgIAFQgIAGACAMIgrAAQgGgfAUgPQAUgRAnABQAUAAARAEQARAGALALQAKALAAAQQAAARgKALQgKALgQADIAAADQASAEAKALQALALAAAQQAAAagWANQgWAOgmAAQgOgBgMgCg");
	this.shape_8.setTransform(49.5056,60.55);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgGgIgEgJQgEgIAAgKQAAgLAEgKQAEgLAGgGQAFgGAJgFIASgIIAUgGIATgCIAVgBIAAgNQAAgMgHgGQgGgHgMABQgPAAgHAHQgGAJADANIgwAAQgBgLACgIQABgKAGgHQAFgJAJgGQAJgFAPgEQAOgEASABQASgBAOAEQANACAJAGQAIAFAGAJQAFAIACAIQACAKAAAMIAAB3Ig4AAIAAgCQAAgGAGgSIgFgDQgRAjgmAAQgMgBgKgEgAAAAGQgLACgGAFQgGADgCAGQgDAFAAAHQAAAKAHAHQAHAGAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_9.setTransform(31.625,60.55);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AhYB7IAAjvIA5AAIAAABQAAAMgEANIAFACQAJgQAMgJQAKgJASAAQAhAAATAZQASAZAAAuQAAAXgFAQQgGATgJALQgKALgMAGQgNAGgPAAQgKAAgJgDQgJgEgGgFIgKgKIgHgKIgFACQAGASAAARIAAA0gAgXhHQgJAPAAAeQAAAcAJAPQAIANAOAAQANAAAJgNQAIgPAAgcQAAgegIgPQgJgOgNAAQgOAAgIAOg");
	this.shape_10.setTransform(12.675,63.4);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_11.setTransform(108.8864,24.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_12.setTransform(89.825,24.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_13.setTransform(70.225,24.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgeBcQgMgDgJgFQgKgFgGgHQgHgHgCgLQgCgLACgMIAsAAQgBAMAIAHQAIAGAOABQALAAAHgGQAIgFAAgJQAAgLgHgDQgHgEgLAAIgVAAIAAgjIAUAAQAKAAAHgFQAGgFAAgJQAAgKgGgFQgHgEgKgBQgNAAgIAGQgIAFACANIgrAAQgGgfAUgPQAUgQAngBQAUAAARAGQARAEALAMQAKALAAARQAAAQgKALQgKALgQADIAAAEQASACAKALQALAMAAAPQAAAagWAOQgWANgmAAQgOABgMgDg");
	this.shape_14.setTransform(51.7056,24.85);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_15.setTransform(32.725,24.875);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AhVBxIAAjhICVAAIAAAvIhaAAIAAAjIAdAAQAOAAAMACQALADALAFQALAGAIAIQAHAHAFAMQAEANAAAPQAAARgHAOQgHAOgMAJQgMAJgPAEQgQAFgRAAgAgaBBIAaAAQAZAAAAgYQAAgMgGgHQgHgGgMAAIgaAAg");
	this.shape_16.setTransform(12.775,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_3_n, new cjs.Rectangle(0,0,210.1,82.7), null);


(lib.tag_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAbBZIAAg/IgPAAQgKAAgDAFQgFAEgCANQgDAPgMAaIg8AAQAHgIANgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgEgIQgCgHAAgJQAAgQAJgMQAJgMAPgFQAOgFARAAIBfAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAHAGAIAAIAWAAIAAgrIgYAAQgIAAgGAGg");
	this.shape.setTransform(320.2,24.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_1.setTransform(301.7864,24.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgbBZIAAiEIgrAAIAAgtICOAAIAAAtIgrAAIAACEg");
	this.shape_2.setTransform(284.6,24.875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_3.setTransform(267.325,24.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgyBaQgKgEgHgIQgGgHgEgIQgEgJAAgJQAAgMAEgLQAEgJAGgIQAFgFAJgFIASgJIAUgFIATgCIAVgBIAAgNQAAgLgHgHQgGgGgMAAQgPgBgHAJQgGAIADAMIgwAAQgBgKACgJQABgJAGgIQAFgIAJgFQAJgHAPgDQAOgDASgBQASABAOADQANACAJAGQAIAFAGAJQAFAHACAKQACAIAAAMIAAB5Ig4AAIAAgDQAAgGAGgSIgFgDQgRAjgmgBQgMAAgKgEgAAAAGQgLACgGAFQgGAEgCAFQgDAFAAAGQAAALAHAGQAHAHAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_4.setTransform(248.175,24.85);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhPBZIAAixIBXAAQAgAAARAKQARAKAAAYQAAANgKAMQgKALgUAEIAAAEQAMAAAKAEQAJAEAFAGQAGAGACAGQACAGAAAHQAAAyhKAAgAgYA1IAbAAQAWAAAAgRQAAgJgGgFQgHgEgIAAIgcAAgAgYgRIAVAAQAJAAAGgFQAHgFAAgJQAAgJgGgEQgFgEgIAAIgYAAg");
	this.shape_5.setTransform(230.275,24.875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_6.setTransform(209.875,24.875);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AhPBZIAAixIBXAAQAgAAARAKQARAKAAAYQAAANgKAMQgKALgUAEIAAAEQAMAAAKAEQAJAEAFAGQAGAGACAGQACAGAAAHQAAAyhKAAgAgYA1IAbAAQAWAAAAgRQAAgJgGgFQgHgEgIAAIgcAAgAgYgRIAVAAQAJAAAGgFQAHgFAAgJQAAgJgGgEQgFgEgIAAIgYAAg");
	this.shape_7.setTransform(190.325,24.875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgeBcQgMgDgJgFQgKgFgGgHQgHgHgCgLQgCgLACgMIAsAAQgBAMAIAHQAIAGAOABQALAAAHgGQAIgFAAgJQAAgLgHgDQgHgEgLAAIgVAAIAAgjIAUAAQAKAAAHgFQAGgFAAgJQAAgKgGgFQgHgEgKgBQgNAAgIAGQgIAFACANIgrAAQgGgfAUgPQAUgQAngBQAUAAARAGQARAEALAMQAKALAAARQAAAQgKALQgKALgQADIAAAEQASACAKALQALAMAAAPQAAAagWAOQgWANgmAAQgOABgMgDg");
	this.shape_8.setTransform(172.0056,24.85);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgyBaQgKgEgHgIQgGgHgEgIQgEgJAAgJQAAgMAEgLQAEgJAGgIQAFgFAJgFIASgJIAUgFIATgCIAVgBIAAgNQAAgLgHgHQgGgGgMAAQgPgBgHAJQgGAIADAMIgwAAQgBgKACgJQABgJAGgIQAFgIAJgFQAJgHAPgDQAOgDASgBQASABAOADQANACAJAGQAIAFAGAJQAFAHACAKQACAIAAAMIAAB5Ig4AAIAAgDQAAgGAGgSIgFgDQgRAjgmgBQgMAAgKgEgAAAAGQgLACgGAFQgGAEgCAFQgDAFAAAGQAAALAHAGQAHAHAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_9.setTransform(154.125,24.85);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AhYB7IAAjwIA5AAIAAACQAAAMgEANIAFACQAJgQAMgJQAKgJASAAQAhAAATAZQASAZAAAtQAAAXgFASQgGARgJAMQgKALgMAGQgNAGgPAAQgKAAgJgEQgJgDgGgFIgKgLIgHgJIgFACQAGASAAAQIAAA1gAgXhHQgJAPAAAdQAAAdAJAOQAIAPAOAAQANAAAJgPQAIgOAAgdQAAgdgIgPQgJgOgNAAQgOAAgIAOg");
	this.shape_10.setTransform(135.225,27.7);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_11.setTransform(108.8864,24.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_12.setTransform(89.825,24.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_13.setTransform(70.225,24.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgeBcQgMgDgJgFQgKgFgGgHQgHgHgCgLQgCgLACgMIAsAAQgBAMAIAHQAIAGAOABQALAAAHgGQAIgFAAgJQAAgLgHgDQgHgEgLAAIgVAAIAAgjIAUAAQAKAAAHgFQAGgFAAgJQAAgKgGgFQgHgEgKgBQgNAAgIAGQgIAFACANIgrAAQgGgfAUgPQAUgQAngBQAUAAARAGQARAEALAMQAKALAAARQAAAQgKALQgKALgQADIAAAEQASACAKALQALAMAAAPQAAAagWAOQgWANgmAAQgOABgMgDg");
	this.shape_14.setTransform(51.7056,24.85);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_15.setTransform(32.725,24.875);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AhVBxIAAjhICVAAIAAAvIhaAAIAAAjIAdAAQAOAAAMACQALADALAFQALAGAIAIQAHAHAFAMQAEANAAAPQAAARgHAOQgHAOgMAJQgMAJgPAEQgQAFgRAAgAgaBBIAaAAQAZAAAAgYQAAgMgGgHQgHgGgMAAIgaAAg");
	this.shape_16.setTransform(12.775,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_3, new cjs.Rectangle(0,0,332.6,47), null);


(lib.tag_2_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAbBZIAAg/IgPAAQgKAAgDAFQgFAEgCANQgDAPgMAaIg8AAQAHgIANgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgEgIQgCgHAAgJQAAgQAJgMQAJgMAPgFQAOgFARAAIBfAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAHAGAIAAIAWAAIAAgrIgYAAQgIAAgGAGg");
	this.shape.setTransform(184.3,60.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgYAAgvQAAguAYgYQAZgXAqAAQAoAAAUATQATAUgEAjIgwAAQADgVgHgHQgIgJgPAAQgQAAgHAMQgIAMAAAgQAAAXAEANQAEAMAGAFQAHAFALAAQAgAAgFgnIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVABQgrgBgYgXg");
	this.shape_1.setTransform(165.8864,60.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgbBZIAAiEIgrAAIAAgtICOAAIAAAtIgrAAIAACEg");
	this.shape_2.setTransform(148.7,60.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_3.setTransform(131.425,60.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AAbBZIAAg/IgPAAQgJAAgEAFQgFAEgCANQgDAPgMAaIg8AAQAIgIAMgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgDgIQgDgHAAgJQAAgQAJgMQAKgMAOgFQAOgFASAAIBdAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAGAGAJAAIAWAAIAAgrIgYAAQgIAAgGAGg");
	this.shape_4.setTransform(111.65,60.575);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhYB7IAAjvIA5AAIAAABQAAAMgEANIAFACQAJgQAMgJQAKgJASAAQAhAAATAZQASAZAAAuQAAAXgFAQQgGATgJALQgKALgMAGQgNAGgPAAQgKAAgJgDQgJgEgGgFIgKgKIgHgKIgFACQAGASAAARIAAA0gAgXhHQgJAPAAAeQAAAcAJAPQAIANAOAAQANAAAJgNQAIgPAAgcQAAgegIgPQgJgOgNAAQgOAAgIAOg");
	this.shape_5.setTransform(92.725,63.4);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_6.setTransform(72.525,60.55);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgbBZIAAiEIgrAAIAAgtICOAAIAAAtIgsAAIAACEg");
	this.shape_7.setTransform(55.2,60.575);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_8.setTransform(31.675,60.55);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_9.setTransform(12.075,60.575);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_10.setTransform(98.5864,24.85);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AgpB4IANgnIg9jIIA6AAIAJAgQAKAhAFAeQAGAeAAAMIAEAAQABgMAGgdQAFgeAJghIAJghIA5AAIhIDvg");
	this.shape_11.setTransform(80.025,27.975);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AAXBZQgFgGgHgTIgJgdQgCgNgMAAIgPAAIAABDIg5AAIAAixIA5AAIAABCIANAAQAGAAADgCQADgDACgHIAKgdQAHgSAGgHIA8AAQgGAHgGAKIgKAZIgIAVQgFAKgHAFQgHAFgLADIAAACQANACAHAGQAHAFAEAMQARAuAPASg");
	this.shape_12.setTransform(62.15,24.875);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AhDBGQgXgYAAguQAAgtAXgYQAYgZArAAQAsAAAYAZQAXAYAAAtQAAAugXAYQgYAZgsAAQgrAAgYgZgAgXgsQgHANAAAfQAAAWADANQAEANAGAFQAHAFAKAAQAQAAAIgNQAHgNAAggQAAgfgHgNQgIgNgQAAQgPAAgIANg");
	this.shape_13.setTransform(41.725,24.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgdB+IAAgUQAAgOAEgMIgDgBQgFAHgLAEQgKAEgMAAQgNAAgMgEQgMgGgLgKQgLgLgHgTQgGgTAAgZQAAgTAEgQQAFgRAHgKQAHgLAJgHQAKgHAKgDQAKgDAKgBQAMAAALAFQAKAEAGAHIACgBQgEgNAAgNIAAgUIA7AAIAAAUQAAANgEANIACABQAGgHAKgEQALgFAMAAQAKABALADQAJADAJAHQAKAHAHALQAHAKAEARQAFAQAAATQAAAVgFAPQgEARgGALQgIAKgJAHQgJAIgKACQgLADgJAAQgMAAgMgEQgKgEgGgHIgCABQAEALAAAPIAAAUgAAeglIAABLQAJAKANAAQAMAAAIgLQAHgMABgZQgBgYgHgMQgIgMgMAAQgNAAgJALgAhHgkQgHAMgBAYQABAZAHAMQAIALAMAAQANAAAJgKIAAhLQgJgLgNAAQgMAAgIAMg");
	this.shape_14.setTransform(16.8,22);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_2_n, new cjs.Rectangle(0,0,196.7,82.7), null);


(lib.tag_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAcBZIAAg/IgQAAQgJAAgEAFQgFAEgCANQgDAPgMAaIg8AAQAHgIANgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgDgIQgDgHAAgJQgBgQAKgMQAKgMAOgFQAOgFASAAIBdAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAHAGAIAAIAXAAIAAgrIgZAAQgIAAgGAGg");
	this.shape.setTransform(296.5,24.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_1.setTransform(278.0864,24.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgbBZIAAiEIgrAAIAAgtICOAAIAAAtIgsAAIAACEg");
	this.shape_2.setTransform(260.95,24.875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_3.setTransform(243.625,24.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AAcBZIAAg/IgQAAQgKAAgDAFQgFAEgCANQgDAPgMAaIg9AAQAJgIAMgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgDgIQgEgHAAgJQAAgQAKgMQAJgMAPgFQAOgFASAAIBdAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAGAGAJAAIAXAAIAAgrIgZAAQgIAAgGAGg");
	this.shape_4.setTransform(223.85,24.875);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhYB7IAAjwIA5AAIAAACQAAAMgEANIAFACQAJgQAMgJQAKgJASAAQAhAAATAZQASAZAAAtQAAAXgFASQgGARgJAMQgKALgMAGQgNAGgPAAQgKAAgJgEQgJgDgGgFIgKgLIgHgJIgFACQAGASAAAQIAAA1gAgXhHQgJAPAAAdQAAAdAJAOQAIAPAOAAQANAAAJgPQAIgOAAgdQAAgdgIgPQgJgOgNAAQgOAAgIAOg");
	this.shape_5.setTransform(204.925,27.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_6.setTransform(184.725,24.85);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgbBZIAAiEIgsAAIAAgtICOAAIAAAtIgrAAIAACEg");
	this.shape_7.setTransform(167.45,24.875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_8.setTransform(143.875,24.85);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_9.setTransform(124.325,24.875);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_10.setTransform(98.5864,24.85);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AgpB4IANgnIg9jIIA6AAIAJAgQAKAhAFAeQAGAeAAAMIAEAAQABgMAGgdQAFgeAJghIAJghIA5AAIhIDvg");
	this.shape_11.setTransform(80.025,27.975);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AAXBZQgFgGgHgTIgJgdQgCgNgMAAIgPAAIAABDIg5AAIAAixIA5AAIAABCIANAAQAGAAADgCQADgDACgHIAKgdQAHgSAGgHIA8AAQgGAHgGAKIgKAZIgIAVQgFAKgHAFQgHAFgLADIAAACQANACAHAGQAHAFAEAMQARAuAPASg");
	this.shape_12.setTransform(62.15,24.875);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AhDBGQgXgYAAguQAAgtAXgYQAYgZArAAQAsAAAYAZQAXAYAAAtQAAAugXAYQgYAZgsAAQgrAAgYgZgAgXgsQgHANAAAfQAAAWADANQAEANAGAFQAHAFAKAAQAQAAAIgNQAHgNAAggQAAgfgHgNQgIgNgQAAQgPAAgIANg");
	this.shape_13.setTransform(41.725,24.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgdB+IAAgUQAAgOAEgMIgDgBQgFAHgLAEQgKAEgMAAQgNAAgMgEQgMgGgLgKQgLgLgHgTQgGgTAAgZQAAgTAEgQQAFgRAHgKQAHgLAJgHQAKgHAKgDQAKgDAKgBQAMAAALAFQAKAEAGAHIACgBQgEgNAAgNIAAgUIA7AAIAAAUQAAANgEANIACABQAGgHAKgEQALgFAMAAQAKABALADQAJADAJAHQAKAHAHALQAHAKAEARQAFAQAAATQAAAVgFAPQgEARgGALQgIAKgJAHQgJAIgKACQgLADgJAAQgMAAgMgEQgKgEgGgHIgCABQAEALAAAPIAAAUgAAeglIAABLQAJAKANAAQAMAAAIgLQAHgMABgZQgBgYgHgMQgIgMgMAAQgNAAgJALgAhHgkQgHAMgBAYQABAZAHAMQAIALAMAAQANAAAJgKIAAhLQgJgLgNAAQgMAAgIAMg");
	this.shape_14.setTransform(16.8,22);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_2, new cjs.Rectangle(0,0,309,47), null);


(lib.tag_1_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAbBZIAAg/IgPAAQgJAAgEAFQgFAEgCANQgDAPgMAaIg9AAQAJgIAMgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgEgIQgDgHAAgJQAAgQAKgMQAJgMAPgFQAOgFARAAIBfAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAHAGAIAAIAWAAIAAgrIgYAAQgIAAgGAGg");
	this.shape.setTransform(229.4,60.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgYAAgvQAAguAYgYQAZgXAqAAQAoAAAUATQATAUgEAjIgwAAQADgVgHgHQgIgJgPAAQgQAAgHAMQgIAMAAAgQAAAXAEANQAEAMAGAFQAHAFALAAQAgAAgFgnIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVABQgrgBgYgXg");
	this.shape_1.setTransform(210.9864,60.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgbBZIAAiEIgrAAIAAgtICOAAIAAAtIgsAAIAACEg");
	this.shape_2.setTransform(193.8,60.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_3.setTransform(176.525,60.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgGgIgEgJQgEgIAAgKQAAgLAEgKQAEgLAGgGQAFgGAJgFIASgIIAUgGIATgCIAVgBIAAgNQAAgMgHgGQgGgHgMABQgPAAgHAHQgGAJADANIgwAAQgBgLACgIQABgKAGgHQAFgJAJgGQAJgFAPgEQAOgEASABQASgBAOAEQANACAJAGQAIAFAGAJQAFAIACAIQACAKAAAMIAAB3Ig4AAIAAgCQAAgGAGgSIgFgDQgRAjgmAAQgMgBgKgEgAAAAGQgLACgGAFQgGADgCAGQgDAFAAAHQAAAKAHAHQAHAGAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_4.setTransform(157.375,60.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AAXBZIAAg5QgUAFgTAAQgNAAgLgCQgLgDgIgGQgKgGgFgLQgGgLABgPIAAhHIA5AAIAAA/QAAASAWAAQANAAAKgEIAAhNIA5AAIAACxg");
	this.shape_5.setTransform(138.6,60.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgYBMQgXgSgFgkIgSAAIAABDIg4AAIAAixIA4AAIAABEIASAAQAEgkAXgTQAYgTAmAAQArAAAYAYQAYAZgBAtQABAugYAYQgYAZgrAAQgmAAgXgTgAAMgtQgHANAAAgQAAAhAHANQAHAMASAAQARAAAHgMQAGgNAAghQAAgggGgNQgHgMgRAAQgSAAgHAMg");
	this.shape_6.setTransform(115.6,60.55);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AhWBYIAAgsIAIABIAHgBIAFgCIAEgGIADgHIACgNIACgQIAAgUIAAgaIAAgrICOAAIAACxIg5AAIAAiJIgeAAIAAANIAAAfIgCAZIgCAVIgEARIgHANIgIAJQgFAEgGACIgOADIgRABg");
	this.shape_7.setTransform(90.675,60.65);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AAXBZQgFgGgHgTIgJgdQgCgNgMAAIgQAAIAABDIg5AAIAAixIA5AAIAABCIAPAAQAFAAADgCQADgDACgHIAKgdQAIgSAFgHIA9AAQgIAHgFAKIgKAZIgJAVQgFAKgGAFQgHAFgLADIAAACQANACAHAGQAHAFAEAMQARAuAOASg");
	this.shape_8.setTransform(72.9,60.575);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AAuBvIAAgrIhbAAIAAArIg0AAIAAhYIADAAQAFAAAFgDQAFgDAEgFIAFgMIAEgOIACgQIABgRIABgRIAAguICNAAIAACFIATAAIAABYgAgQgFQgFAQgSAIIAAAEIA9AAIAAhYIghAAQAAAqgFASg");
	this.shape_9.setTransform(52.275,62.725);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AhDBGQgXgYAAguQAAgtAXgYQAYgZArAAQAsAAAYAZQAXAYAAAtQAAAugXAYQgYAZgsAAQgrAAgYgZgAgXgsQgHANAAAfQAAAWADANQAEANAGAFQAHAFAKAAQAQAAAIgNQAHgNAAggQAAgfgHgNQgIgNgQAAQgPAAgIANg");
	this.shape_10.setTransform(31.925,60.575);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AAYBZIAAiEIgvAAIAACEIg5AAIAAixIChAAIAACxg");
	this.shape_11.setTransform(11.925,60.575);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_12.setTransform(139.7364,24.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_13.setTransform(120.675,24.85);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_14.setTransform(101.075,24.875);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AgeBcQgMgDgJgFQgKgFgGgHQgHgHgCgLQgCgLACgMIAsAAQgBAMAIAHQAIAGAOABQALAAAHgGQAIgFAAgJQAAgLgHgDQgHgEgLAAIgVAAIAAgjIAUAAQAKAAAHgFQAGgFAAgJQAAgKgGgFQgHgEgKgBQgNAAgIAGQgIAFACANIgrAAQgGgfAUgPQAUgQAngBQAUAAARAGQARAEALAMQAKALAAARQAAAQgKALQgKALgQADIAAAEQASACAKALQALAMAAAPQAAAagWAOQgWANgmAAQgOABgMgDg");
	this.shape_15.setTransform(82.5556,24.85);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_16.setTransform(63.575,24.875);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("AhVBxIAAjhICVAAIAAAvIhaAAIAAAjIAdAAQAOAAAMACQALADALAFQALAGAIAIQAHAHAFAMQAEANAAAPQAAARgHAOQgHAOgMAJQgMAJgPAEQgQAFgRAAgAgaBBIAaAAQAZAAAAgYQAAgMgGgHQgHgGgMAAIgaAAg");
	this.shape_17.setTransform(43.625,22.525);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#333333").s().p("AgtAXIAAgtIBbAAIAAAtg");
	this.shape_18.setTransform(27.175,24.975);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#333333").s().p("AgdBxIAAiuIg9AAIAAgzIC1AAIAAAzIg9AAIAACug");
	this.shape_19.setTransform(11.725,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_1_n, new cjs.Rectangle(0,0,241.8,82.7), null);


(lib.tag_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAbBZIAAg/IgPAAQgKAAgDAFQgFAEgCANQgDAPgMAaIg8AAQAHgIANgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgEgIQgCgHAAgJQAAgQAJgMQAJgMAPgFQAOgFARAAIBfAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAHAGAIAAIAWAAIAAgrIgYAAQgIAAgGAGg");
	this.shape.setTransform(382.75,24.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_1.setTransform(364.3364,24.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgbBZIAAiEIgrAAIAAgtICOAAIAAAtIgrAAIAACEg");
	this.shape_2.setTransform(347.15,24.875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_3.setTransform(329.875,24.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgyBaQgKgEgHgIQgGgHgEgIQgEgJAAgJQAAgMAEgLQAEgJAGgIQAFgFAJgFIASgJIAUgFIATgCIAVgBIAAgNQAAgLgHgHQgGgGgMAAQgPgBgHAJQgGAIADAMIgwAAQgBgKACgJQABgJAGgIQAFgIAJgFQAJgHAPgDQAOgDASgBQASABAOADQANACAJAGQAIAFAGAJQAFAHACAKQACAIAAAMIAAB5Ig4AAIAAgDQAAgGAGgSIgFgDQgRAjgmgBQgMAAgKgEgAAAAGQgLACgGAFQgGAEgCAFQgDAFAAAGQAAALAHAGQAHAHAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_4.setTransform(310.725,24.85);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AAXBZIAAg5QgUAFgUAAQgMAAgLgCQgKgDgJgGQgKgGgFgLQgGgLAAgPIAAhHIA6AAIAAA/QAAASAWAAQANAAAKgEIAAhNIA5AAIAACxg");
	this.shape_5.setTransform(291.95,24.875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgYBMQgXgTgFgjIgSAAIAABEIg4AAIAAiyIA4AAIAABDIASAAQAEgjAXgTQAYgTAmAAQArAAAYAZQAYAZgBAsQABAugYAYQgYAZgrAAQgmAAgXgTgAAMgsQgHAMAAAgQAAAiAHAMQAHAMASAAQARAAAHgMQAGgMAAgiQAAgfgGgNQgHgNgRAAQgSAAgHANg");
	this.shape_6.setTransform(268.95,24.85);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AhWBYIAAgrIAIAAIAHAAIAFgDIAEgFIADgIIACgMIACgQIAAgVIAAgZIAAgsICOAAIAACyIg5AAIAAiKIgeAAIAAANIAAAeIgCAaIgCAUIgEARIgHAOIgIAJQgFAEgGACIgOAEIgRAAg");
	this.shape_7.setTransform(244.025,24.95);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AAXBZQgFgGgHgTIgJgdQgCgNgMAAIgQAAIAABDIg4AAIAAixIA4AAIAABCIAPAAQAFAAADgCQADgDACgHIAKgdQAIgSAFgHIA9AAQgIAHgFAKIgKAZIgJAVQgEAKgHAFQgHAFgLADIAAACQANACAHAGQAHAFAEAMQARAuAPASg");
	this.shape_8.setTransform(226.25,24.875);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AAuBvIAAgrIhbAAIAAArIg0AAIAAhYIADAAQAFAAAFgDQAFgDAEgFIAFgMIAEgOIACgQIABgRIABgRIAAguICNAAIAACFIATAAIAABYgAgQgFQgFAQgSAIIAAAEIA9AAIAAhYIghAAQAAAqgFASg");
	this.shape_9.setTransform(205.625,27.025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AhDBGQgXgYAAguQAAgtAXgYQAYgZArAAQAsAAAYAZQAXAYAAAtQAAAugXAYQgYAZgsAAQgrAAgYgZgAgXgsQgHANAAAfQAAAWADANQAEANAGAFQAHAFAKAAQAQAAAIgNQAHgNAAggQAAgfgHgNQgIgNgQAAQgPAAgIANg");
	this.shape_10.setTransform(185.275,24.875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AAYBZIAAiEIgvAAIAACEIg5AAIAAixIChAAIAACxg");
	this.shape_11.setTransform(165.275,24.875);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_12.setTransform(139.7364,24.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_13.setTransform(120.675,24.85);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_14.setTransform(101.075,24.875);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AgeBcQgMgDgJgFQgKgFgGgHQgHgHgCgLQgCgLACgMIAsAAQgBAMAIAHQAIAGAOABQALAAAHgGQAIgFAAgJQAAgLgHgDQgHgEgLAAIgVAAIAAgjIAUAAQAKAAAHgFQAGgFAAgJQAAgKgGgFQgHgEgKgBQgNAAgIAGQgIAFACANIgrAAQgGgfAUgPQAUgQAngBQAUAAARAGQARAEALAMQAKALAAARQAAAQgKALQgKALgQADIAAAEQASACAKALQALAMAAAPQAAAagWAOQgWANgmAAQgOABgMgDg");
	this.shape_15.setTransform(82.5556,24.85);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_16.setTransform(63.575,24.875);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("AhVBxIAAjhICVAAIAAAvIhaAAIAAAjIAdAAQAOAAAMACQALADALAFQALAGAIAIQAHAHAFAMQAEANAAAPQAAARgHAOQgHAOgMAJQgMAJgPAEQgQAFgRAAgAgaBBIAaAAQAZAAAAgYQAAgMgGgHQgHgGgMAAIgaAAg");
	this.shape_17.setTransform(43.625,22.525);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#333333").s().p("AgtAXIAAgtIBbAAIAAAtg");
	this.shape_18.setTransform(27.175,24.975);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#333333").s().p("AgdBxIAAiuIg9AAIAAgzIC1AAIAAAzIg9AAIAACug");
	this.shape_19.setTransform(11.725,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_1, new cjs.Rectangle(0,0,395.2,47), null);


(lib.sub_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AAaA7IAAgsIgSAAQgKAAgDACQgFADgCAJQgFAUgEAKIgXAAQADgDADgLIAGgTQAHgRASgBIAAgEQgRABgJgJQgGgHgBgMQAAgXAVgIQAIgEAVAAIAjAAIAAB1gAgTgWQgBAKAIAGQAIAGAMgBIASAAIAAgpIgVAAQgYAAAAAUg");
	this.shape.setTransform(155.1,17.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgiAsQgLgPAAgcQAAgaALgRQANgSAYAAQAVAAALAMQAMAMgBAWIgUAAQABgegYAAQgMAAgIAMQgHALAAAVQAAAtAcAAQAKAAAGgGQAIgJgBgRIATABQABAVgLANQgMANgVAAQgYAAgNgRg");
	this.shape_1.setTransform(144.6289,17.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgJA7IAAhjIgmAAIAAgSIBfAAIAAASIgmAAIAABjg");
	this.shape_2.setTransform(134.1,17.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgiArQgMgPAAgbQAAgbAMgQQANgSAYAAQAVAAALAOQAMAOAAAVIgBAMIhHAAQgBAWAJAMQAIAKAMAAQAKAAAHgGQAHgGAAgOIAUABQgBATgMALQgLALgVAAQgYAAgMgSgAgSgjQgGAJgBAPIAzAAIAAgCQABgfgZAAQgMAAgIAJg");
	this.shape_3.setTransform(123.3,17.675);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgjAzQgIgJAAgOQAAgaAXgJQAMgFAggDIAAgEQAAgagWAAQgKAAgGAGQgGAGACAKIgTAAQgBgRALgKQALgKAUAAQAoAAAAAqIAABNIgUAAIAAgCIADgWIgCAAQgIAagZAAQgRAAgKgKgAgOAFQgJAHAAANQAAAJAGAGQAGAGAKAAQAKAAAHgIQAHgIABgNQABgLgBgKQgbACgLAHg");
	this.shape_4.setTransform(111.825,17.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AgvAqQAKAAACgCQAHgDABgKIAFhWIBGAAIAAB1IgUAAIAAhjIghAAIgFBLQgBANgIAGQgHAHgVAAg");
	this.shape_5.setTransform(100.25,17.725);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgjArQgLgPAAgbQAAgbAMgQQANgSAXAAQAWAAAMAOQALAOgBAVIgBAMIhHAAQABAWAIAMQAIAKAMAAQALAAAFgGQAIgGAAgOIAUABQgBATgMALQgMALgUAAQgXAAgOgSgAgRgjQgIAJgBAPIA1AAIAAgCQAAgfgaAAQgLAAgHAJg");
	this.shape_6.setTransform(89.5,17.675);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AAoBLIAAggIhOAAIAAAgIgRAAIAAgwIACAAQAPAAAEgbQACgKAChAIBHAAIAABlIAPAAIAAAwgAgRgEQgCAWgOAIIAAABIA2AAIAAhSIgiAAQgCAogCALg");
	this.shape_7.setTransform(78,19.225);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgkAtQgNgQAAgdQAAgcANgQQAOgQAWAAQAYAAAMAQQAOAQAAAcQAAAdgOAQQgMAQgYAAQgWAAgOgQgAgUghQgIAMAAAVQAAAWAIAMQAIALAMAAQAMAAAIgLQAIgMAAgWQAAgVgIgMQgIgLgMAAQgLAAgJALg");
	this.shape_8.setTransform(61.9,17.675);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgvAqQAKAAACgCQAHgDABgKIAFhWIBGAAIAAB1IgUAAIAAhjIghAAIgFBLQgCANgHAGQgHAHgVAAg");
	this.shape_9.setTransform(49.75,17.725);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgjArQgLgPAAgbQAAgbAMgQQAOgSAXAAQAVAAALAOQALAOAAAVIgBAMIhHAAQAAAWAJAMQAIAKAMAAQALAAAFgGQAIgGAAgOIAUABQgBATgMALQgLALgVAAQgYAAgNgSgAgSgjQgGAJgCAPIA0AAIAAgCQAAgfgZAAQgLAAgIAJg");
	this.shape_10.setTransform(38.95,17.675);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AAnBLIAAggIhNAAIAAAgIgRAAIAAgwIACAAQAPAAAEgbQACgKAChAIBHAAIAABlIAPAAIAAAwgAgRgEQgCAWgOAIIAAABIA2AAIAAhSIgjAAQgBAogCALg");
	this.shape_11.setTransform(27.5,19.225);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AAjBMIAAhaQAAgZAFgVIgCAAQgGASgOAbIguBbIgbAAIAAiXIAVAAIAABXQAAAagEAVIACAAQAKgaAMgXIArhVIAbAAIAACXg");
	this.shape_12.setTransform(9.675,15.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sub_1, new cjs.Rectangle(0,0,163.4,33.1), null);


(lib.y = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFDD2D").s().p("Ehe7BGIMAAAiMQMC92AAAMAAACMQg");
	this.shape.setTransform(607.55,448.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.y, new cjs.Rectangle(0,0,1215.1,897.7), null);


(lib.wave_light = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_5
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFDD2D").s().p("EvqjL3oMAAA3vPMfVHAAAMAAAXvPgEAgPBxOMFNIAAAMAAAi7fMlNIAAAg");
	this.shape.setTransform(-206.325,475.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.bf(img.background, null, new cjs.Matrix2D(1,0,0,1,-1066,-600)).s().p("EimjBdwMAAAi7fMFNHAAAMAAAC7fg");
	this.shape_1.setTransform(1066,600);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6622.7,-4386.2,12832.8,9723.3);


(lib.wave_dark = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.background_black, null, new cjs.Matrix2D(1,0,0,1,-1066,-600)).s().p("EimjBdwMAAAi7fMFNHAAAMAAAC7fg");
	this.shape.setTransform(1066,600);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#212121").s().p("EsNPMNQMAAA4afMYafAAAMAAAYafgEiorBhIMFNIAAAMAAAi7fMlNIAAAg");
	this.shape_1.setTransform(1079.55,578.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3920.4,-4421.6,10000,10000);


(lib.shadow_light = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.shadow();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,348,248);


(lib.shadow_dark = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.shadow_black_background();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,348,248);


(lib.logo_shadow_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.logo_shadow();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,257,400);


(lib.buttons_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.buttons();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,600,600);


(lib.button_shadow_dark = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#212121","#212121","rgba(33,33,33,0)"],[0,0.78,1],0.1,0,0,0.1,0,79.6).s().p("AopIqQjljlAAlFQAAlDDljmQDmjlFEAAQFEAADlDlQDlDmAAFDQAAFFjlDlQjlDllEAAQlEAAjmjlg");
	this.shape.setTransform(78.3,78.325);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,156.6,156.7);


(lib.legal_res = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.legal_short("synched",0);
	this.instance.setTransform(150,15.8,1,1,0,0,0,150,15.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// legal_short_w
	this.instance_1 = new lib.legal_short_w("synched",0);
	this.instance_1.setTransform(41.5,16.6,1,1,0,0,0,41.5,16.6);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(18).to({startPosition:0},0).to({alpha:0},40).to({_off:true},1).wait(219).to({_off:false},0).to({alpha:1},35).wait(47));

	// legal_short
	this.instance_2 = new lib.legal_short("synched",0);
	this.instance_2.setTransform(150,15.8,1,1,0,0,0,150,15.8);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).wait(360));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,205.1,16.4);


(lib.tagline_4_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.tag_4_n();
	this.instance.setTransform(104.1,61.15,1,1,0,0,0,104,56.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// tag_4
	this.instance_1 = new lib.tag_4_n();
	this.instance_1.setTransform(104.1,61.15,1,0.05,0,0,0,104,57);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(223).to({_off:false},0).wait(1).to({regX:102.9,regY:58.1,scaleY:0.0507,x:103,y:61.1,alpha:0.0012},0).wait(1).to({scaleY:0.0531,y:60.8,alpha:0.0051},0).wait(1).to({scaleY:0.0573,y:60.2,alpha:0.0121},0).wait(1).to({scaleY:0.0638,y:59.35,alpha:0.0227},0).wait(1).to({scaleY:0.0729,y:58.1,alpha:0.0378},0).wait(1).to({scaleY:0.0854,y:56.45,alpha:0.0583},0).wait(1).to({scaleY:0.1021,y:54.25,alpha:0.0858},0).wait(1).to({scaleY:0.1243,y:51.2,alpha:0.1224},0).wait(1).to({scaleY:0.1542,y:47.25,alpha:0.1715},0).wait(1).to({scaleY:0.1955,y:41.7,alpha:0.2395},0).wait(1).to({scaleY:0.2558,y:33.65,alpha:0.3388},0).wait(1).to({regX:104,regY:57.1,scaleY:0.3537,x:104.1,y:20.2,alpha:0.5},0).wait(1).to({regX:102.9,regY:58.1,scaleY:0.5318,x:103,y:32,alpha:0.6377},0).wait(1).to({scaleY:0.7124,y:43.6,alpha:0.7775},0).wait(1).to({scaleY:0.8106,y:49.95,alpha:0.8534},0).wait(1).to({scaleY:0.8697,y:53.75,alpha:0.8992},0).wait(1).to({scaleY:0.9095,y:56.3,alpha:0.93},0).wait(1).to({scaleY:0.9377,y:58.15,alpha:0.9518},0).wait(1).to({scaleY:0.9582,y:59.4,alpha:0.9677},0).wait(1).to({scaleY:0.9732,y:60.4,alpha:0.9793},0).wait(1).to({scaleY:0.984,y:61.1,alpha:0.9877},0).wait(1).to({scaleY:0.9916,y:61.55,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:61.9,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:62.05,alpha:0.9994},0).wait(1).to({regX:104,regY:56.4,scaleY:1,x:104.1,y:61.15,alpha:1},0).wait(38).to({regX:102.9,regY:58.1,scaleY:0.9985,x:103,y:62.8,alpha:0.9976},0).wait(1).to({scaleY:0.9935,y:62.75,alpha:0.9898},0).wait(1).to({scaleY:0.9846,y:62.7,alpha:0.9759},0).wait(1).to({scaleY:0.9709,y:62.55,alpha:0.9546},0).wait(1).to({scaleY:0.9516,y:62.4,alpha:0.9244},0).wait(1).to({scaleY:0.9253,y:62.15,alpha:0.8833},0).wait(1).to({scaleY:0.8902,y:61.85,alpha:0.8284},0).wait(1).to({scaleY:0.8434,y:61.45,alpha:0.7553},0).wait(1).to({scaleY:0.7804,y:60.95,alpha:0.6569},0).wait(1).to({scaleY:0.6934,y:60.2,alpha:0.5209},0).wait(1).to({scaleY:0.5663,y:59.05,alpha:0.3224},0).wait(1).to({regX:104,regY:56.6,scaleY:0.36,x:104.1,y:56.7,alpha:0},0).wait(1).to({regX:102.9,regY:58.1,scaleY:0.2746,x:103,y:58.35},0).wait(1).to({scaleY:0.1879,y:59.4},0).wait(1).to({scaleY:0.1408,y:60.05},0).wait(1).to({scaleY:0.1125,y:60.4},0).wait(1).to({scaleY:0.0934,y:60.65},0).wait(1).to({scaleY:0.0799,y:60.85},0).wait(1).to({scaleY:0.07,y:60.95},0).wait(1).to({scaleY:0.0628,y:61.05},0).wait(1).to({scaleY:0.0576,y:61.1},0).wait(1).to({scaleY:0.054,y:61.15},0).wait(1).to({scaleY:0.0517,y:61.2},0).wait(1).to({scaleY:0.0504},0).wait(1).to({regX:104,regY:57,scaleY:0.05,x:104.1,y:61.15},0).to({_off:true},1).wait(50));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,208.1,117.6);


(lib.tagline_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.tag_4();
	this.instance.setTransform(104.1,61.15,1,1,0,0,0,104,56.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// tag_4
	this.instance_1 = new lib.tag_4();
	this.instance_1.setTransform(104.1,61.15,1,0.05,0,0,0,104,57);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(223).to({_off:false},0).wait(1).to({regX:183.2,regY:32.7,scaleY:0.0507,x:183.3,y:59.8,alpha:0.0012},0).wait(1).to({scaleY:0.0531,y:59.45,alpha:0.0051},0).wait(1).to({scaleY:0.0573,y:58.7,alpha:0.0121},0).wait(1).to({scaleY:0.0638,y:57.75,alpha:0.0227},0).wait(1).to({scaleY:0.0729,y:56.25,alpha:0.0378},0).wait(1).to({scaleY:0.0854,y:54.3,alpha:0.0583},0).wait(1).to({scaleY:0.1021,y:51.65,alpha:0.0858},0).wait(1).to({scaleY:0.1243,y:48.05,alpha:0.1224},0).wait(1).to({scaleY:0.1542,y:43.35,alpha:0.1715},0).wait(1).to({scaleY:0.1955,y:36.75,alpha:0.2395},0).wait(1).to({scaleY:0.2558,y:27.15,alpha:0.3388},0).wait(1).to({regX:104,regY:57.1,scaleY:0.3537,x:104.1,y:20.2,alpha:0.5},0).wait(1).to({regX:183.2,regY:32.7,scaleY:0.5318,x:183.3,y:18.5,alpha:0.6377},0).wait(1).to({scaleY:0.7124,y:25.5,alpha:0.7775},0).wait(1).to({scaleY:0.8106,y:29.35,alpha:0.8534},0).wait(1).to({scaleY:0.8697,y:31.65,alpha:0.8992},0).wait(1).to({scaleY:0.9095,y:33.2,alpha:0.93},0).wait(1).to({scaleY:0.9377,y:34.3,alpha:0.9518},0).wait(1).to({scaleY:0.9582,y:35.1,alpha:0.9677},0).wait(1).to({scaleY:0.9732,y:35.65,alpha:0.9793},0).wait(1).to({scaleY:0.984,y:36.15,alpha:0.9877},0).wait(1).to({scaleY:0.9916,y:36.4,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:36.6,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:36.65,alpha:0.9994},0).wait(1).to({regX:104,regY:56.4,scaleY:1,x:104.1,y:61.15,alpha:1},0).wait(38).to({regX:183.2,regY:32.7,scaleY:0.9985,x:183.3,y:37.45,alpha:0.9976},0).wait(1).to({scaleY:0.9935,y:37.55,alpha:0.9898},0).wait(1).to({scaleY:0.9846,y:37.7,alpha:0.9759},0).wait(1).to({scaleY:0.9709,y:37.9,alpha:0.9546},0).wait(1).to({scaleY:0.9516,y:38.2,alpha:0.9244},0).wait(1).to({scaleY:0.9253,y:38.65,alpha:0.8833},0).wait(1).to({scaleY:0.8902,y:39.25,alpha:0.8284},0).wait(1).to({scaleY:0.8434,y:40.05,alpha:0.7553},0).wait(1).to({scaleY:0.7804,y:41.1,alpha:0.6569},0).wait(1).to({scaleY:0.6934,y:42.55,alpha:0.5209},0).wait(1).to({scaleY:0.5663,y:44.65,alpha:0.3224},0).wait(1).to({regX:104,regY:56.6,scaleY:0.36,x:104.1,y:56.7,alpha:0},0).wait(1).to({regX:183.2,regY:32.7,scaleY:0.2746,x:183.3,y:51.4},0).wait(1).to({scaleY:0.1879,y:54.65},0).wait(1).to({scaleY:0.1408,y:56.45},0).wait(1).to({scaleY:0.1125,y:57.55},0).wait(1).to({scaleY:0.0934,y:58.25},0).wait(1).to({scaleY:0.0799,y:58.8},0).wait(1).to({scaleY:0.07,y:59.2},0).wait(1).to({scaleY:0.0628,y:59.45},0).wait(1).to({scaleY:0.0576,y:59.65},0).wait(1).to({scaleY:0.054,y:59.75},0).wait(1).to({scaleY:0.0517,y:59.9},0).wait(1).to({scaleY:0.0504},0).wait(1).to({regX:104,regY:57,scaleY:0.05,x:104.1,y:61.15},0).to({_off:true},1).wait(50));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,366.2,66.8);


(lib.tagline_3_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.tag_3_n();
	this.instance.setTransform(105.1,55.1,1,1,0,0,0,105,41.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// tag_3
	this.instance_1 = new lib.tag_3_n();
	this.instance_1.setTransform(105.1,55.1,1,0.0599,0,0,0,105,41.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(158).to({_off:false},0).wait(1).to({regY:43.5,scaleY:0.0606,alpha:0.0012},0).wait(1).to({scaleY:0.0629,x:105.05,y:54.8,alpha:0.0051},0).wait(1).to({scaleY:0.0671,y:54.2,alpha:0.0121},0).wait(1).to({scaleY:0.0735,y:53.4,alpha:0.0227},0).wait(1).to({scaleY:0.0826,y:52.2,alpha:0.0378},0).wait(1).to({scaleY:0.0949,y:50.6,alpha:0.0583},0).wait(1).to({scaleY:0.1114,y:48.4,alpha:0.0858},0).wait(1).to({scaleY:0.1334,y:45.55,alpha:0.1224},0).wait(1).to({scaleY:0.163,y:41.65,alpha:0.1715},0).wait(1).to({scaleY:0.2039,y:36.3,alpha:0.2395},0).wait(1).to({scaleY:0.2636,y:28.45,alpha:0.3388},0).wait(1).to({regY:41.9,scaleY:0.3605,y:15.15,alpha:0.5},0).wait(1).to({regY:43.5,scaleY:0.5366,y:27,alpha:0.6377},0).wait(1).to({scaleY:0.7154,y:38.4,alpha:0.7775},0).wait(1).to({scaleY:0.8126,y:44.65,alpha:0.8534},0).wait(1).to({scaleY:0.8711,y:48.4,alpha:0.8992},0).wait(1).to({scaleY:0.9104,y:50.95,alpha:0.93},0).wait(1).to({scaleY:0.9383,y:52.7,alpha:0.9518},0).wait(1).to({scaleY:0.9587,y:54,alpha:0.9677},0).wait(1).to({scaleY:0.9735,y:55,alpha:0.9793},0).wait(1).to({scaleY:0.9842,y:55.65,alpha:0.9877},0).wait(1).to({scaleY:0.9917,y:56.15,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:56.45,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:56.6,alpha:0.9994},0).wait(1).to({regY:41.3,scaleY:1,x:105.1,y:55.1,alpha:1},0).wait(35).to({regY:43.5,scaleY:0.9986,y:57.3,alpha:0.9976},0).wait(1).to({scaleY:0.994,y:57.4,alpha:0.9898},0).wait(1).to({scaleY:0.9858,y:57.6,alpha:0.9759},0).wait(1).to({scaleY:0.9732,y:57.85,alpha:0.9546},0).wait(1).to({scaleY:0.9554,y:58.15,alpha:0.9244},0).wait(1).to({scaleY:0.9312,y:58.65,alpha:0.8833},0).wait(1).to({scaleY:0.8988,y:59.3,alpha:0.8284},0).wait(1).to({scaleY:0.8556,y:60.15,alpha:0.7553},0).wait(1).to({scaleY:0.7976,y:61.35,alpha:0.6569},0).wait(1).to({scaleY:0.7173,y:62.95,alpha:0.5209},0).wait(1).to({scaleY:0.6002,y:65.3,alpha:0.3224},0).wait(1).to({regY:41.5,scaleY:0.41,y:68.25,alpha:0},0).wait(1).to({regY:43.5,scaleY:0.3108,y:65.2},0).wait(1).to({scaleY:0.2102,y:61.35},0).wait(1).to({scaleY:0.1555,y:59.25},0).wait(1).to({scaleY:0.1226,y:58},0).wait(1).to({scaleY:0.1004,y:57.1},0).wait(1).to({scaleY:0.0847,y:56.55},0).wait(1).to({scaleY:0.0733,y:56.1},0).wait(1).to({scaleY:0.0649,y:55.75},0).wait(1).to({scaleY:0.0589,y:55.5},0).wait(1).to({scaleY:0.0547,y:55.4},0).wait(1).to({scaleY:0.0519,y:55.25},0).wait(1).to({scaleY:0.0505,y:55.2},0).wait(1).to({regY:42,scaleY:0.05,y:55.1},0).to({_off:true},1).wait(118));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,210.2,96.5);


(lib.tagline_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.tag_3();
	this.instance.setTransform(105.1,55.1,1,1,0,0,0,105,41.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// tag_3
	this.instance_1 = new lib.tag_3();
	this.instance_1.setTransform(105.1,55.1,1,0.0599,0,0,0,105,41.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(158).to({_off:false},0).wait(1).to({regX:166.4,regY:25.6,scaleY:0.0606,x:166.5,y:54,alpha:0.0012},0).wait(1).to({scaleY:0.0629,x:166.45,y:53.65,alpha:0.0051},0).wait(1).to({scaleY:0.0671,y:53,alpha:0.0121},0).wait(1).to({scaleY:0.0735,y:52.1,alpha:0.0227},0).wait(1).to({scaleY:0.0826,y:50.7,alpha:0.0378},0).wait(1).to({scaleY:0.0949,y:48.9,alpha:0.0583},0).wait(1).to({scaleY:0.1114,y:46.4,alpha:0.0858},0).wait(1).to({scaleY:0.1334,y:43.15,alpha:0.1224},0).wait(1).to({scaleY:0.163,y:38.7,alpha:0.1715},0).wait(1).to({scaleY:0.2039,y:32.65,alpha:0.2395},0).wait(1).to({scaleY:0.2636,y:23.75,alpha:0.3388},0).wait(1).to({regX:105,regY:41.9,scaleY:0.3605,x:105.05,y:15.15,alpha:0.5},0).wait(1).to({regX:166.4,regY:25.6,scaleY:0.5366,x:166.45,y:17.4,alpha:0.6377},0).wait(1).to({scaleY:0.7154,y:25.6,alpha:0.7775},0).wait(1).to({scaleY:0.8126,y:30.1,alpha:0.8534},0).wait(1).to({scaleY:0.8711,y:32.8,alpha:0.8992},0).wait(1).to({scaleY:0.9104,y:34.65,alpha:0.93},0).wait(1).to({scaleY:0.9383,y:35.9,alpha:0.9518},0).wait(1).to({scaleY:0.9587,y:36.85,alpha:0.9677},0).wait(1).to({scaleY:0.9735,y:37.55,alpha:0.9793},0).wait(1).to({scaleY:0.9842,y:38.05,alpha:0.9877},0).wait(1).to({scaleY:0.9917,y:38.4,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:38.6,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:38.75,alpha:0.9994},0).wait(1).to({regX:105,regY:41.3,scaleY:1,x:105.1,y:55.1,alpha:1},0).wait(35).to({regX:166.4,regY:25.6,scaleY:0.9986,x:166.5,y:39.4,alpha:0.9976},0).wait(1).to({scaleY:0.994,y:39.6,alpha:0.9898},0).wait(1).to({scaleY:0.9858,y:39.95,alpha:0.9759},0).wait(1).to({scaleY:0.9732,y:40.4,alpha:0.9546},0).wait(1).to({scaleY:0.9554,y:41.05,alpha:0.9244},0).wait(1).to({scaleY:0.9312,y:42,alpha:0.8833},0).wait(1).to({scaleY:0.8988,y:43.2,alpha:0.8284},0).wait(1).to({scaleY:0.8556,y:44.85,alpha:0.7553},0).wait(1).to({scaleY:0.7976,y:47.05,alpha:0.6569},0).wait(1).to({scaleY:0.7173,y:50.1,alpha:0.5209},0).wait(1).to({scaleY:0.6002,y:54.55,alpha:0.3224},0).wait(1).to({regX:105,regY:41.5,scaleY:0.41,x:105.1,y:68.25,alpha:0},0).wait(1).to({regX:166.4,regY:25.6,scaleY:0.3108,x:166.5,y:59.65},0).wait(1).to({scaleY:0.2102,y:57.6},0).wait(1).to({scaleY:0.1555,y:56.5},0).wait(1).to({scaleY:0.1226,y:55.8},0).wait(1).to({scaleY:0.1004,y:55.3},0).wait(1).to({scaleY:0.0847,y:55},0).wait(1).to({scaleY:0.0733,y:54.8},0).wait(1).to({scaleY:0.0649,y:54.6},0).wait(1).to({scaleY:0.0589,y:54.45},0).wait(1).to({scaleY:0.0547,y:54.4},0).wait(1).to({scaleY:0.0519,y:54.35},0).wait(1).to({scaleY:0.0505,y:54.3},0).wait(1).to({regX:105,regY:42,scaleY:0.05,x:105.1,y:55.1},0).to({_off:true},1).wait(118));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,332.7,70.5);


(lib.tagline_2_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.tag_2_n();
	this.instance.setTransform(98.4,55.85,1,1,0,0,0,98.3,41.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// tag_2
	this.instance_1 = new lib.tag_2_n();
	this.instance_1.setTransform(98.4,55.85,1,0.05,0,0,0,98.3,42);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(93).to({_off:false},0).wait(1).to({regX:97.8,regY:42.5,scaleY:0.0507,x:97.9,y:55.75,alpha:0.0012},0).wait(1).to({scaleY:0.0531,y:55.45,alpha:0.0051},0).wait(1).to({scaleY:0.0573,y:54.9,alpha:0.0121},0).wait(1).to({scaleY:0.0638,y:54,alpha:0.0227},0).wait(1).to({scaleY:0.0729,y:52.75,alpha:0.0378},0).wait(1).to({scaleY:0.0854,y:51.1,alpha:0.0583},0).wait(1).to({scaleY:0.1021,y:48.85,alpha:0.0858},0).wait(1).to({scaleY:0.1243,y:45.85,alpha:0.1224},0).wait(1).to({scaleY:0.1542,y:41.85,alpha:0.1715},0).wait(1).to({scaleY:0.1955,y:36.25,alpha:0.2395},0).wait(1).to({scaleY:0.2558,y:28.15,alpha:0.3388},0).wait(1).to({regX:98.3,regY:42,scaleY:0.3537,x:98.4,y:14.85,alpha:0.5},0).wait(1).to({regX:97.8,regY:42.5,scaleY:0.5318,x:97.9,y:26.4,alpha:0.6377},0).wait(1).to({scaleY:0.7124,y:37.95,alpha:0.7775},0).wait(1).to({scaleY:0.8106,y:44.2,alpha:0.8534},0).wait(1).to({scaleY:0.8697,y:48,alpha:0.8992},0).wait(1).to({scaleY:0.9095,y:50.55,alpha:0.93},0).wait(1).to({scaleY:0.9377,y:52.35,alpha:0.9518},0).wait(1).to({scaleY:0.9582,y:53.65,alpha:0.9677},0).wait(1).to({scaleY:0.9732,y:54.6,alpha:0.9793},0).wait(1).to({scaleY:0.984,y:55.3,alpha:0.9877},0).wait(1).to({scaleY:0.9916,y:55.8,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:56.1,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:56.25,alpha:0.9994},0).wait(1).to({regX:98.3,regY:41.3,scaleY:1,x:98.4,y:55.85,alpha:1},0).wait(35).to({regX:97.8,regY:42.5,scaleY:0.9986,x:97.9,y:57.05,alpha:0.9976},0).wait(1).to({scaleY:0.9943,y:57.15,alpha:0.9898},0).wait(1).to({scaleY:0.9865,y:57.35,alpha:0.9759},0).wait(1).to({scaleY:0.9746,y:57.55,alpha:0.9546},0).wait(1).to({scaleY:0.9577,y:57.95,alpha:0.9244},0).wait(1).to({scaleY:0.9347,y:58.45,alpha:0.8833},0).wait(1).to({scaleY:0.9039,y:59.15,alpha:0.8284},0).wait(1).to({scaleY:0.863,y:60.1,alpha:0.7553},0).wait(1).to({scaleY:0.8079,y:61.3,alpha:0.6569},0).wait(1).to({scaleY:0.7317,y:63,alpha:0.5209},0).wait(1).to({scaleY:0.6205,y:65.45,alpha:0.3224},0).wait(1).to({regX:98.3,regY:41.5,scaleY:0.44,x:98.4,y:69,alpha:0},0).wait(1).to({regX:97.8,regY:42.5,scaleY:0.3325,x:97.9,y:65.7},0).wait(1).to({scaleY:0.2235,y:61.9},0).wait(1).to({scaleY:0.1643,y:59.85},0).wait(1).to({scaleY:0.1286,y:58.6},0).wait(1).to({scaleY:0.1046,y:57.8},0).wait(1).to({scaleY:0.0876,y:57.15},0).wait(1).to({scaleY:0.0752,y:56.75},0).wait(1).to({scaleY:0.0661,y:56.4},0).wait(1).to({scaleY:0.0596,y:56.25},0).wait(1).to({scaleY:0.0551,y:56.05},0).wait(1).to({scaleY:0.0521,y:55.95},0).wait(1).to({scaleY:0.0505,y:55.9},0).wait(1).to({regX:98.3,regY:42,scaleY:0.05,x:98.4,y:55.85},0).to({_off:true},1).wait(183));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,196.8,97.2);


(lib.tagline_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.tag_2();
	this.instance.setTransform(98.4,55.85,1,1,0,0,0,98.3,41.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// tag_2
	this.instance_1 = new lib.tag_2();
	this.instance_1.setTransform(98.4,55.85,1,0.05,0,0,0,98.3,42);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(93).to({_off:false},0).wait(1).to({regX:153.9,regY:24.7,scaleY:0.0507,x:154,y:54.85,alpha:0.0012},0).wait(1).to({scaleY:0.0531,y:54.5,alpha:0.0051},0).wait(1).to({scaleY:0.0573,y:53.85,alpha:0.0121},0).wait(1).to({scaleY:0.0638,y:52.9,alpha:0.0227},0).wait(1).to({scaleY:0.0729,y:51.45,alpha:0.0378},0).wait(1).to({scaleY:0.0854,y:49.55,alpha:0.0583},0).wait(1).to({scaleY:0.1021,y:47,alpha:0.0858},0).wait(1).to({scaleY:0.1243,y:43.6,alpha:0.1224},0).wait(1).to({scaleY:0.1542,y:39.1,alpha:0.1715},0).wait(1).to({scaleY:0.1955,y:32.8,alpha:0.2395},0).wait(1).to({scaleY:0.2558,y:23.6,alpha:0.3388},0).wait(1).to({regX:98.3,regY:42,scaleY:0.3537,x:98.4,y:14.85,alpha:0.5},0).wait(1).to({regX:153.9,regY:24.7,scaleY:0.5318,x:154,y:16.95,alpha:0.6377},0).wait(1).to({scaleY:0.7124,y:25.25,alpha:0.7775},0).wait(1).to({scaleY:0.8106,y:29.75,alpha:0.8534},0).wait(1).to({scaleY:0.8697,y:32.55,alpha:0.8992},0).wait(1).to({scaleY:0.9095,y:34.35,alpha:0.93},0).wait(1).to({scaleY:0.9377,y:35.65,alpha:0.9518},0).wait(1).to({scaleY:0.9582,y:36.6,alpha:0.9677},0).wait(1).to({scaleY:0.9732,y:37.3,alpha:0.9793},0).wait(1).to({scaleY:0.984,y:37.8,alpha:0.9877},0).wait(1).to({scaleY:0.9916,y:38.15,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:38.35,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:38.5,alpha:0.9994},0).wait(1).to({regX:98.3,regY:41.3,scaleY:1,x:98.4,y:55.85,alpha:1},0).wait(35).to({regX:153.9,regY:24.7,scaleY:0.9986,x:154,y:39.25,alpha:0.9976},0).wait(1).to({scaleY:0.9943,y:39.45,alpha:0.9898},0).wait(1).to({scaleY:0.9865,y:39.75,alpha:0.9759},0).wait(1).to({scaleY:0.9746,y:40.2,alpha:0.9546},0).wait(1).to({scaleY:0.9577,y:40.9,alpha:0.9244},0).wait(1).to({scaleY:0.9347,y:41.85,alpha:0.8833},0).wait(1).to({scaleY:0.9039,y:43.1,alpha:0.8284},0).wait(1).to({scaleY:0.863,y:44.7,alpha:0.7553},0).wait(1).to({scaleY:0.8079,y:46.9,alpha:0.6569},0).wait(1).to({scaleY:0.7317,y:49.95,alpha:0.5209},0).wait(1).to({scaleY:0.6205,y:54.45,alpha:0.3224},0).wait(1).to({regX:98.3,regY:41.5,scaleY:0.44,x:98.4,y:69,alpha:0},0).wait(1).to({regX:153.9,regY:24.7,scaleY:0.3325,x:154,y:59.75},0).wait(1).to({scaleY:0.2235,y:57.9},0).wait(1).to({scaleY:0.1643,y:56.9},0).wait(1).to({scaleY:0.1286,y:56.35},0).wait(1).to({scaleY:0.1046,y:55.95},0).wait(1).to({scaleY:0.0876,y:55.6},0).wait(1).to({scaleY:0.0752,y:55.4},0).wait(1).to({scaleY:0.0661,y:55.25},0).wait(1).to({scaleY:0.0596,y:55.15},0).wait(1).to({scaleY:0.0551,y:55.05},0).wait(1).to({scaleY:0.0521},0).wait(1).to({scaleY:0.0505,y:55},0).wait(1).to({regX:98.3,regY:42,scaleY:0.05,x:98.4,y:55.85},0).to({_off:true},1).wait(183));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,309.1,71.4);


(lib.tagline_1_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.tag_1_n();
	this.instance.setTransform(120.9,52.75,1,1,0,0,0,120.9,41.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// tag_1
	this.instance_1 = new lib.tag_1_n();
	this.instance_1.setTransform(120.9,53.55,1,0.05,0,0,0,120.9,42);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(30).to({_off:false},0).wait(1).to({regX:120.2,regY:42.5,scaleY:0.0508,x:120.2,y:53.4,alpha:0.0016},0).wait(1).to({scaleY:0.0533,y:52.95,alpha:0.0069},0).wait(1).to({scaleY:0.058,y:52.2,alpha:0.0164},0).wait(1).to({scaleY:0.0651,y:51,alpha:0.031},0).wait(1).to({scaleY:0.0752,y:49.3,alpha:0.0517},0).wait(1).to({scaleY:0.0891,y:47,alpha:0.0802},0).wait(1).to({scaleY:0.1079,y:43.8,alpha:0.1187},0).wait(1).to({scaleY:0.1333,y:39.55,alpha:0.1706},0).wait(1).to({scaleY:0.1681,y:33.7,alpha:0.2419},0).wait(1).to({scaleY:0.2176,y:25.35,alpha:0.3434},0).wait(1).to({regX:120.9,regY:42.1,scaleY:0.2941,x:120.9,y:12.4,alpha:0.5},0).wait(1).to({regX:120.2,regY:42.5,scaleY:0.4463,x:120.2,y:21.2,alpha:0.6078},0).wait(1).to({scaleY:0.6713,y:34.2,alpha:0.7672},0).wait(1).to({scaleY:0.7986,y:41.5,alpha:0.8574},0).wait(1).to({scaleY:0.8684,y:45.5,alpha:0.9068},0).wait(1).to({scaleY:0.9128,y:48.05,alpha:0.9382},0).wait(1).to({scaleY:0.943,y:49.8,alpha:0.9596},0).wait(1).to({scaleY:0.9641,y:51.05,alpha:0.9746},0).wait(1).to({scaleY:0.9789,y:51.85,alpha:0.9851},0).wait(1).to({scaleY:0.989,y:52.45,alpha:0.9922},0).wait(1).to({scaleY:0.9954,y:52.8,alpha:0.9968},0).wait(1).to({scaleY:0.9989,y:53,alpha:0.9992},0).wait(1).to({regX:120.9,regY:41.3,scaleY:1,x:120.9,y:52.75,alpha:1},0).wait(35).to({regX:120.2,regY:42.5,scaleY:0.9985,x:120.2,y:53.95,alpha:0.9976},0).wait(1).to({scaleY:0.9936,y:54.05,alpha:0.9898},0).wait(1).to({scaleY:0.9848,y:54.2,alpha:0.9759},0).wait(1).to({scaleY:0.9714,y:54.5,alpha:0.9546},0).wait(1).to({scaleY:0.9524,y:54.9,alpha:0.9244},0).wait(1).to({scaleY:0.9265,y:55.4,alpha:0.8833},0).wait(1).to({scaleY:0.8919,y:56.05,alpha:0.8284},0).wait(1).to({scaleY:0.8458,y:56.95,alpha:0.7553},0).wait(1).to({scaleY:0.7838,y:58.15,alpha:0.6569},0).wait(1).to({scaleY:0.6982,y:59.85,alpha:0.5209},0).wait(1).to({scaleY:0.5731,y:62.3,alpha:0.3224},0).wait(1).to({regX:120.9,regY:41.4,scaleY:0.37,x:120.9,y:65.9,alpha:0},0).wait(1).to({regX:120.2,regY:42.5,scaleY:0.3012,x:120.2,y:62.6},0).wait(1).to({scaleY:0.2315,y:58.85},0).wait(1).to({scaleY:0.1936,y:56.8},0).wait(1).to({scaleY:0.1708,y:55.55},0).wait(1).to({scaleY:0.1554,y:54.75},0).wait(1).to({scaleY:0.1445,y:54.15},0).wait(1).to({scaleY:0.1366,y:53.7},0).wait(1).to({scaleY:0.1308,y:53.4},0).wait(1).to({scaleY:0.1266,y:53.2},0).wait(1).to({scaleY:0.1237,y:53.05},0).wait(1).to({scaleY:0.1218,y:52.95},0).wait(1).to({scaleY:0.1208,y:52.9},0).wait(1).to({regX:120.9,regY:41.9,scaleY:0.1205,x:120.9,y:52.75},0).to({_off:true},1).wait(248));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,241.8,94.1);


(lib.tagline_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.tag_1();
	this.instance.setTransform(120.9,52.75,1,1,0,0,0,120.9,41.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// tag_1
	this.instance_1 = new lib.tag_1();
	this.instance_1.setTransform(120.9,53.55,1,0.05,0,0,0,120.9,42);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(30).to({_off:false},0).wait(1).to({regX:196.9,regY:24.7,scaleY:0.0508,x:196.9,y:52.5,alpha:0.0016},0).wait(1).to({scaleY:0.0533,y:52,alpha:0.0069},0).wait(1).to({scaleY:0.058,y:51.2,alpha:0.0164},0).wait(1).to({scaleY:0.0651,y:49.85,alpha:0.031},0).wait(1).to({scaleY:0.0752,y:47.95,alpha:0.0517},0).wait(1).to({scaleY:0.0891,y:45.4,alpha:0.0802},0).wait(1).to({scaleY:0.1079,y:41.85,alpha:0.1187},0).wait(1).to({scaleY:0.1333,y:37.2,alpha:0.1706},0).wait(1).to({scaleY:0.1681,y:30.7,alpha:0.2419},0).wait(1).to({scaleY:0.2176,y:21.5,alpha:0.3434},0).wait(1).to({regX:120.9,regY:42.1,scaleY:0.2941,x:120.9,y:12.4,alpha:0.5},0).wait(1).to({regX:196.9,regY:24.7,scaleY:0.4463,x:196.9,y:13.25,alpha:0.6078},0).wait(1).to({scaleY:0.6713,y:22.25,alpha:0.7672},0).wait(1).to({scaleY:0.7986,y:27.3,alpha:0.8574},0).wait(1).to({scaleY:0.8684,y:30.05,alpha:0.9068},0).wait(1).to({scaleY:0.9128,y:31.8,alpha:0.9382},0).wait(1).to({scaleY:0.943,y:33,alpha:0.9596},0).wait(1).to({scaleY:0.9641,y:33.85,alpha:0.9746},0).wait(1).to({scaleY:0.9789,y:34.45,alpha:0.9851},0).wait(1).to({scaleY:0.989,y:34.85,alpha:0.9922},0).wait(1).to({scaleY:0.9954,y:35.1,alpha:0.9968},0).wait(1).to({scaleY:0.9989,y:35.2,alpha:0.9992},0).wait(1).to({regX:120.9,regY:41.3,scaleY:1,x:120.9,y:52.75,alpha:1},0).wait(35).to({regX:196.9,regY:24.7,scaleY:0.9985,x:196.9,y:36.15,alpha:0.9976},0).wait(1).to({scaleY:0.9936,y:36.35,alpha:0.9898},0).wait(1).to({scaleY:0.9848,y:36.65,alpha:0.9759},0).wait(1).to({scaleY:0.9714,y:37.2,alpha:0.9546},0).wait(1).to({scaleY:0.9524,y:37.9,alpha:0.9244},0).wait(1).to({scaleY:0.9265,y:38.9,alpha:0.8833},0).wait(1).to({scaleY:0.8919,y:40.2,alpha:0.8284},0).wait(1).to({scaleY:0.8458,y:41.9,alpha:0.7553},0).wait(1).to({scaleY:0.7838,y:44.2,alpha:0.6569},0).wait(1).to({scaleY:0.6982,y:47.45,alpha:0.5209},0).wait(1).to({scaleY:0.5731,y:52.1,alpha:0.3224},0).wait(1).to({regX:120.9,regY:41.4,scaleY:0.37,x:120.9,y:65.9,alpha:0},0).wait(1).to({regX:196.9,regY:24.7,scaleY:0.3012,x:196.9,y:57.25},0).wait(1).to({scaleY:0.2315,y:54.7},0).wait(1).to({scaleY:0.1936,y:53.35},0).wait(1).to({scaleY:0.1708,y:52.5},0).wait(1).to({scaleY:0.1554,y:52},0).wait(1).to({scaleY:0.1445,y:51.55},0).wait(1).to({scaleY:0.1366,y:51.25},0).wait(1).to({scaleY:0.1308,y:51.1},0).wait(1).to({scaleY:0.1266,y:50.95},0).wait(1).to({scaleY:0.1237,y:50.85},0).wait(1).to({scaleY:0.1218,y:50.75},0).wait(1).to({scaleY:0.1208},0).wait(1).to({regX:120.9,regY:41.9,scaleY:0.1205,x:120.9,y:52.75},0).to({_off:true},1).wait(248));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,395.2,68);


(lib.subline = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.sub_1();
	this.instance.setTransform(81.7,20.8,1,1,0,0,0,81.7,20.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// sub_1
	this.instance_1 = new lib.sub_1();
	this.instance_1.setTransform(81.7,30.8,1,1,0,0,0,81.7,20.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(30).to({_off:false},0).wait(1).to({regX:81.8,regY:17.5,x:81.8,y:27.45,alpha:0.0009},0).wait(1).to({alpha:0.0039},0).wait(1).to({y:27.4,alpha:0.0092},0).wait(1).to({y:27.3,alpha:0.0175},0).wait(1).to({y:27.2,alpha:0.0294},0).wait(1).to({y:27,alpha:0.0458},0).wait(1).to({y:26.8,alpha:0.0683},0).wait(1).to({y:26.5,alpha:0.0991},0).wait(1).to({y:26.05,alpha:0.1424},0).wait(1).to({y:25.4,alpha:0.2068},0).wait(1).to({y:24.35,alpha:0.3139},0).wait(1).to({y:22.3,alpha:0.5171},0).wait(1).to({y:20.35,alpha:0.7146},0).wait(1).to({y:19.3,alpha:0.8166},0).wait(1).to({y:18.7,alpha:0.8773},0).wait(1).to({y:18.3,alpha:0.9175},0).wait(1).to({y:18,alpha:0.9456},0).wait(1).to({y:17.8,alpha:0.9656},0).wait(1).to({y:17.7,alpha:0.9797},0).wait(1).to({y:17.6,alpha:0.9894},0).wait(1).to({y:17.5,alpha:0.9956},0).wait(1).to({alpha:0.999},0).wait(1).to({regX:81.7,regY:20.8,x:81.7,y:20.8,alpha:1},0).wait(170).to({y:46.8,alpha:0},25,cjs.Ease.cubicInOut).to({_off:true},1).wait(112));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,163.4,59.1);


(lib.white_gradient_res = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.white_gradient();
	this.instance.setTransform(221.4,221.4,0.8682,0.8682,0,0,0,255,255);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// white_gradient
	this.instance_1 = new lib.white_gradient();
	this.instance_1.setTransform(221.4,221.4,0.8682,0.8682,0,0,0,255,255);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(24).to({_off:false},0).to({alpha:1},29,cjs.Ease.cubicInOut).wait(235).to({alpha:0},25,cjs.Ease.cubicInOut).to({_off:true},1).wait(47));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,442.7,442.7);


(lib.wave_start = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.y();
	this.instance.setTransform(274.35,350.45,1,1,0,0,0,607.6,448.9);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({_off:false},0).to({alpha:1},41).wait(198).to({alpha:0},45).wait(37));

	// wave_light
	this.instance_1 = new lib.wave_light("synched",0);
	this.instance_1.setTransform(349.05,351.55,0.07,0.07,0,0,0,1066.5,600.8);
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(19).to({startPosition:0},0).to({alpha:1},40,cjs.Ease.quartInOut).wait(219).to({startPosition:0},0).to({alpha:0},45,cjs.Ease.quartInOut).wait(37));

	// wave_dark
	this.instance_2 = new lib.wave_dark("synched",0);
	this.instance_2.setTransform(348.95,351.5,0.07,0.07,0,0,0,1065.3,600.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},278).wait(82));

	// Layer_2
	this.instance_3 = new lib.background_color("synched",0);
	this.instance_3.setTransform(-250,-250.05);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(278).to({_off:false},0).wait(82));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-333.2,-250,3083.2,1049.3);


(lib.wave_res = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.wave_light("synched",0);
	this.instance.setTransform(25883.05,25884.6,0.09,0.09,0,0,0,1066.3,600.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// Layer_2
	this.instance_1 = new lib.y();
	this.instance_1.setTransform(25625.95,25894.4,3.26,3.26,0,0,0,607.6,448.9);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(110).to({_off:false},0).to({alpha:1},20).to({_off:true},1).wait(230));

	// wave
	this.instance_2 = new lib.wave_light("synched",0);
	this.instance_2.setTransform(25883.05,25884.55,0.09,0.09,0,0,0,1067.5,601.2);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(42).to({_off:false},0).wait(1).to({regX:-206.3,regY:475.4,scaleX:0.0901,scaleY:0.0901,x:25768.25,y:25873.2,alpha:0.0011},0).wait(1).to({scaleX:0.0905,scaleY:0.0905,x:25767.8,y:25873.15,alpha:0.0046},0).wait(1).to({scaleX:0.0911,scaleY:0.0911,x:25766.95,y:25873.05,alpha:0.0104},0).wait(1).to({scaleX:0.092,scaleY:0.092,x:25765.8,y:25872.95,alpha:0.0187},0).wait(1).to({scaleX:0.0932,scaleY:0.0932,x:25764.3,y:25872.8,alpha:0.0296},0).wait(1).to({scaleX:0.0947,scaleY:0.0947,x:25762.4,y:25872.6,alpha:0.0432},0).wait(1).to({scaleX:0.0965,scaleY:0.0965,x:25760.15,y:25872.4,alpha:0.0595},0).wait(1).to({scaleX:0.0985,scaleY:0.0985,x:25757.5,y:25872.15,alpha:0.0787},0).wait(1).to({scaleX:0.101,scaleY:0.101,x:25754.4,y:25871.85,alpha:0.1009},0).wait(1).to({scaleX:0.1037,scaleY:0.1037,x:25750.9,y:25871.5,alpha:0.1262},0).wait(1).to({scaleX:0.1068,scaleY:0.1068,x:25746.95,y:25871.1,alpha:0.1548},0).wait(1).to({scaleX:0.1103,scaleY:0.1103,x:25742.55,y:25870.65,alpha:0.1868},0).wait(1).to({scaleX:0.1142,scaleY:0.1142,x:25737.6,y:25870.15,alpha:0.2224},0).wait(1).to({scaleX:0.1184,scaleY:0.1184,x:25732.15,y:25869.65,alpha:0.2616},0).wait(1).to({scaleX:0.1231,scaleY:0.1231,x:25726.2,y:25869.05,alpha:0.3048},0).wait(1).to({scaleX:0.1283,scaleY:0.1283,x:25719.65,y:25868.4,alpha:0.352},0).wait(1).to({scaleX:0.1339,scaleY:0.1339,x:25712.5,y:25867.7,alpha:0.4035},0).wait(1).to({scaleX:0.14,scaleY:0.14,x:25704.75,y:25866.95,alpha:0.4595},0).wait(1).to({scaleX:0.1466,scaleY:0.1466,x:25696.3,y:25866.1,alpha:0.5202},0).wait(1).to({scaleX:0.1537,scaleY:0.1537,x:25687.25,y:25865.25,alpha:0.5859},0).wait(1).to({scaleX:0.1614,scaleY:0.1614,x:25677.4,y:25864.25,alpha:0.6569},0).wait(1).to({scaleX:0.1698,scaleY:0.1698,x:25666.8,y:25863.2,alpha:0.7335},0).wait(1).to({scaleX:0.1787,scaleY:0.1787,x:25655.4,y:25862.05,alpha:0.8159},0).wait(1).to({scaleX:0.1884,scaleY:0.1884,x:25643.1,y:25860.85,alpha:0.9046},0).wait(1).to({regX:1067.3,regY:601.5,scaleX:0.1988,scaleY:0.1988,x:25883.05,y:25884.6,alpha:1},0).wait(1).to({regX:-206.3,regY:475.4,scaleX:0.2291,scaleY:0.2291,x:25591.25,y:25855.65},0).wait(1).to({scaleX:0.2625,scaleY:0.2625,x:25548.65,y:25851.45},0).wait(1).to({scaleX:0.2993,scaleY:0.2993,x:25501.8,y:25846.85},0).wait(1).to({scaleX:0.3398,scaleY:0.3398,x:25450.2,y:25841.7},0).wait(1).to({scaleX:0.3845,scaleY:0.3845,x:25393.35,y:25836.1},0).wait(1).to({scaleX:0.4337,scaleY:0.4337,x:25330.55,y:25829.9},0).wait(1).to({scaleX:0.4882,scaleY:0.4882,x:25261.25,y:25823},0).wait(1).to({scaleX:0.5486,scaleY:0.5486,x:25184.35,y:25815.4},0).wait(1).to({scaleX:0.6156,scaleY:0.6156,x:25098.9,y:25806.95},0).wait(1).to({scaleX:0.6905,scaleY:0.6905,x:25003.55,y:25797.45},0).wait(1).to({scaleX:0.7745,scaleY:0.7745,x:24896.6,y:25786.9},0).wait(1).to({scaleX:0.8692,scaleY:0.8692,x:24776,y:25774.95},0).wait(1).to({scaleX:0.9767,scaleY:0.9767,x:24639.05,y:25761.4},0).wait(1).to({scaleX:1.0998,scaleY:1.0998,x:24482.25,y:25745.9},0).wait(1).to({scaleX:1.2421,scaleY:1.2421,x:24301,y:25727.95},0).wait(1).to({scaleX:1.4082,scaleY:1.4082,x:24089.4,y:25706.95},0).wait(1).to({scaleX:1.6041,scaleY:1.6041,x:23840,y:25682.3},0).wait(1).to({scaleX:1.8358,scaleY:1.8358,x:23544.9,y:25653.05},0).wait(1).to({scaleX:2.107,scaleY:2.107,x:23199.5,y:25618.85},0).wait(1).to({scaleX:2.4111,scaleY:2.4111,x:22812.1,y:25580.5},0).wait(1).to({scaleX:2.7256,scaleY:2.7256,x:22411.55,y:25540.85},0).wait(1).to({scaleX:3.0212,scaleY:3.0212,x:22035.1,y:25503.55},0).wait(1).to({scaleX:3.2808,scaleY:3.2808,x:21704.35,y:25470.85},0).wait(1).to({scaleX:3.5024,scaleY:3.5024,x:21422.15,y:25442.9},0).wait(1).to({scaleX:3.6907,scaleY:3.6907,x:21182.3,y:25419.1},0).wait(1).to({scaleX:3.8519,scaleY:3.8519,x:20977.05,y:25398.85},0).wait(1).to({scaleX:3.9911,scaleY:3.9911,x:20799.7,y:25381.3},0).wait(1).to({scaleX:4.1127,scaleY:4.1127,x:20644.85,y:25365.9},0).wait(1).to({scaleX:4.2197,scaleY:4.2197,x:20508.5,y:25352.45},0).wait(1).to({scaleX:4.3147,scaleY:4.3147,x:20387.5,y:25340.45},0).wait(1).to({scaleX:4.3996,scaleY:4.3996,x:20279.4,y:25329.7},0).wait(1).to({scaleX:4.4759,scaleY:4.4759,x:20182.3,y:25320.1},0).wait(1).to({scaleX:4.5447,scaleY:4.5447,x:20094.65,y:25311.45},0).wait(1).to({scaleX:4.607,scaleY:4.607,x:20015.2,y:25303.6},0).wait(1).to({scaleX:4.6637,scaleY:4.6637,x:19943.1,y:25296.4},0).wait(1).to({scaleX:4.7153,scaleY:4.7153,x:19877.3,y:25289.9},0).wait(1).to({scaleX:4.7625,scaleY:4.7625,x:19817.25,y:25284},0).wait(1).to({scaleX:4.8056,scaleY:4.8056,x:19762.35,y:25278.55},0).wait(1).to({scaleX:4.8451,scaleY:4.8451,x:19712.05,y:25273.6},0).wait(1).to({scaleX:4.8812,scaleY:4.8812,x:19666,y:25269},0).wait(1).to({scaleX:4.9144,scaleY:4.9144,x:19623.75,y:25264.85},0).wait(1).to({scaleX:4.9448,scaleY:4.9448,x:19585.1,y:25261},0).wait(1).to({scaleX:4.9726,scaleY:4.9726,x:19549.6,y:25257.5},0).wait(1).to({scaleX:4.9981,scaleY:4.9981,x:19517.15,y:25254.25},0).wait(1).to({scaleX:5.0214,scaleY:5.0214,x:19487.45,y:25251.35},0).wait(1).to({scaleX:5.0427,scaleY:5.0427,x:19460.3,y:25248.6},0).wait(1).to({scaleX:5.0622,scaleY:5.0622,x:19435.55,y:25246.2},0).wait(1).to({scaleX:5.0798,scaleY:5.0798,x:19413.1,y:25243.95},0).wait(1).to({scaleX:5.0958,scaleY:5.0958,x:19392.7,y:25241.95},0).wait(1).to({scaleX:5.1103,scaleY:5.1103,x:19374.25,y:25240.15},0).wait(1).to({scaleX:5.1233,scaleY:5.1233,x:19357.7,y:25238.45},0).wait(1).to({scaleX:5.1349,scaleY:5.1349,x:19342.85,y:25237},0).wait(1).to({scaleX:5.1452,scaleY:5.1452,x:19329.75,y:25235.7},0).wait(1).to({scaleX:5.1543,scaleY:5.1543,x:19318.15,y:25234.55},0).wait(1).to({scaleX:5.1623,scaleY:5.1623,x:19308.1,y:25233.55},0).wait(1).to({scaleX:5.1691,scaleY:5.1691,x:19299.35,y:25232.7},0).wait(1).to({scaleX:5.1749,scaleY:5.1749,x:19292.05,y:25231.95},0).wait(1).to({scaleX:5.1796,scaleY:5.1796,x:19285.95,y:25231.4},0).wait(1).to({scaleX:5.1834,scaleY:5.1834,x:19281.1,y:25230.9},0).wait(1).to({scaleX:5.1863,scaleY:5.1863,x:19277.4,y:25230.55},0).wait(1).to({scaleX:5.1884,scaleY:5.1884,x:19274.85,y:25230.3},0).wait(1).to({scaleX:5.1896,scaleY:5.1896,x:19273.3,y:25230.1},0).wait(1).to({regX:1067.5,regY:601.2,scaleX:5.1899,scaleY:5.1899,x:25883.25,y:25884.3},0).to({_off:true},1).wait(230));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14028.4,0,66601.2,50463.1);


(lib.logo_y = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.tbank_logo_letter("synched",0);
	this.instance.setTransform(32.75,30.55,3.66,3.66,0,0,0,4,3.6);

	this.instance_1 = new lib.tbank_logo_shield("synched",0);
	this.instance_1.setTransform(32.95,32.95,3.66,3.66,0,0,0,9,9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.1,0,65.60000000000001,65.5);


(lib.logo_w = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.tbank_logo_letter("synched",0);
	this.instance.setTransform(32.75,30.55,3.66,3.66,0,0,0,4,3.6);

	this.instance_1 = new lib.tbank_logo_shield_white("synched",0);
	this.instance_1.setTransform(32.95,32.95,3.66,3.66,0,0,0,9,9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.1,0,65.60000000000001,65.5);


(lib.logo_switch = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// logo_w
	this.instance = new lib.logo_w("synched",0);
	this.instance.setTransform(52.7,35.15,1.0685,1.0687,0,0,0,32.9,32.8);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({startPosition:0},0).to({alpha:1},25,cjs.Ease.cubicInOut).wait(243).to({startPosition:0},0).to({alpha:0},25,cjs.Ease.cubicInOut).wait(48));

	// logo_y
	this.instance_1 = new lib.logo_y("synched",0);
	this.instance_1.setTransform(52.7,35.15,1.0685,1.0687,0,0,0,32.9,32.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(360));

	// logo_shadow
	this.instance_2 = new lib.logo_shadow_1("synched",0);
	this.instance_2.setTransform(52.7,82.1,0.41,0.41,0,0,0,128.6,200);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30).to({_off:false},0).to({alpha:1},25,cjs.Ease.cubicInOut).wait(207).to({startPosition:0},0).to({alpha:0},25,cjs.Ease.cubicInOut).wait(73));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0.1,105.4,164);


(lib.frame_light = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// frame_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AKHVzQicAAiOg8QiJg6hqhqQhqhqg5iJQg8iPAAibIAAgMQAAicA8iOQA5iKBqhpQBqhpCJg7QCOg8CcAAITOAAQCbAACOA8QCKA7BqBpQBqBpA6CKQA8COAACcIAAAMQAACbg8CPQg6CJhqBqQhqBqiKA6QiOA8ibAAg");
	mask.setTransform(264.1761,139.4846);

	// buttons
	this.instance = new lib.buttons_1("synched",0);
	this.instance.setTransform(300,300,1,1,0,0,0,300,300);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(252.4,124.7,276,154.3);


(lib.frame_dark = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// frame_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EAKHAkjQicAAiOg8QiJg7hqhpQhqhqg5iKQg8iOAAicIAAgMQAAibA8iPQA5iJBqhpQBqhrCJg6QCOg8CcAAITOAAQCbAACOA8QCKA6BqBrQBqBpA6CJQA8CPAACbIAAAMQAACcg8COQg6CKhqBqQhqBpiKA7QiOA8ibAAg");
	mask.setTransform(264.1761,233.8596);

	// buttons
	this.instance = new lib.buttons_1("synched",0);
	this.instance.setTransform(300,300,1,1,0,0,0,300,300);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(252.4,313.5,276,154.2);


(lib.frame_button_light = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.frame_light("synched",0);
	this.instance.setTransform(185.55,87.8,1,1,0,0,0,390.4,201.8);

	this.instance_1 = new lib.shadow_light("synched",0);
	this.instance_1.setTransform(174,124,1,1,0,0,0,174,124);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,348,248);


(lib.frame_button_dark = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.frame_dark("synched",0);
	this.instance.setTransform(185.1,89.1,1,1,0,0,0,390.4,390.6);

	this.instance_1 = new lib.shadow_dark();
	this.instance_1.setTransform(174,124,1,1,0,0,0,174,124);
	this.instance_1.compositeOperation = "multiply";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,348,248);


(lib.button_light = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// button_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AieSLQjUjVAAktQAAksDUjVQDUjTEtAAQEtAADUDTQDUDVAAEsQAAEtjUDVQjUDUktAAQktAAjUjUg");
	mask.setTransform(108.0399,137.5065);

	// buttons
	this.instance = new lib.buttons_1("synched",0);
	this.instance.setTransform(300,300,1,1,0,0,0,300,300);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(71,129.9,145.1,145.1);


(lib.button_dark = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// button_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgCeAg6QjUjUAAktQAAktDUjUQDUjUEtAAQEtAADUDUQDUDUAAEtQAAEtjUDUQjUDVktAAQktAAjUjVg");
	mask.setTransform(108.0399,231.8815);

	// buttons
	this.instance = new lib.buttons_1("synched",0);
	this.instance.setTransform(300,300,1,1,0,0,0,300,300);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(71,318.7,145.1,145.10000000000002);


(lib.wave_start_res = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// wave_start
	this.instance = new lib.wave_start();
	this.instance.setTransform(24459.25,24456.9,1,1,0,0,0,349.9,349.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({scaleX:69.9043,scaleY:69.9043,x:24455.8,y:24453.4},45,cjs.Ease.quartInOut).wait(306));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13225.1,0,62787.4,48917);


(lib._switch = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// button_light
	this.instance = new lib.button_light("synched",0);
	this.instance.setTransform(69.7,49.7,0.5581,0.5581,0,0,0,143.6,202.7);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({startPosition:0},0).wait(1).to({regX:108,regY:137.5,x:49.9,y:13.35,alpha:0.0008},0).wait(1).to({x:50.05,alpha:0.0032},0).wait(1).to({x:50.35,alpha:0.0077},0).wait(1).to({x:50.8,alpha:0.0145},0).wait(1).to({x:51.5,alpha:0.0242},0).wait(1).to({x:52.4,alpha:0.0373},0).wait(1).to({x:53.6,alpha:0.0549},0).wait(1).to({x:55.2,alpha:0.0782},0).wait(1).to({x:57.35,alpha:0.1097},0).wait(1).to({x:60.3,alpha:0.1532},0).wait(1).to({x:64.65,alpha:0.2167},0).wait(1).to({x:71.75,alpha:0.3198},0).wait(1).to({x:84.65,alpha:0.5072},0).wait(1).to({x:97.7,alpha:0.6973},0).wait(1).to({x:104.8,alpha:0.8006},0).wait(1).to({x:109.1,alpha:0.8629},0).wait(1).to({x:111.95,alpha:0.9047},0).wait(1).to({x:114,alpha:0.9344},0).wait(1).to({x:115.5,alpha:0.956},0).wait(1).to({x:116.6,alpha:0.9718},0).wait(1).to({x:117.35,alpha:0.9832},0).wait(1).to({x:117.9,alpha:0.9912},0).wait(1).to({x:118.25,alpha:0.9963},0).wait(1).to({x:118.45,alpha:0.9991},0).wait(1).to({regX:143.6,regY:202.7,x:138.45,y:49.7,alpha:1},0).wait(253).to({startPosition:0},0).wait(1).to({regX:108,regY:137.5,x:118.45,y:13.35,alpha:0.9992},0).wait(1).to({x:118.3,alpha:0.9968},0).wait(1).to({x:118,alpha:0.9923},0).wait(1).to({x:117.55,alpha:0.9855},0).wait(1).to({x:116.85,alpha:0.9758},0).wait(1).to({x:115.95,alpha:0.9627},0).wait(1).to({x:114.75,alpha:0.9451},0).wait(1).to({x:113.15,alpha:0.9218},0).wait(1).to({x:111,alpha:0.8903},0).wait(1).to({x:108,alpha:0.8468},0).wait(1).to({x:103.65,alpha:0.7833},0).wait(1).to({x:96.55,alpha:0.6802},0).wait(1).to({x:83.65,alpha:0.4928},0).wait(1).to({x:70.6,alpha:0.3027},0).wait(1).to({x:63.5,alpha:0.1994},0).wait(1).to({x:59.25,alpha:0.1371},0).wait(1).to({x:56.4,alpha:0.0953},0).wait(1).to({x:54.35,alpha:0.0656},0).wait(1).to({x:52.85,alpha:0.044},0).wait(1).to({x:51.75,alpha:0.0282},0).wait(1).to({x:51,alpha:0.0168},0).wait(1).to({x:50.45,alpha:0.0088},0).wait(1).to({x:50.1,alpha:0.0037},0).wait(1).to({x:49.9,alpha:0.0009},0).wait(1).to({regX:143.6,regY:202.7,x:69.7,y:49.7,alpha:0},0).wait(48));

	// button_dark
	this.instance_1 = new lib.button_dark("synched",0);
	this.instance_1.setTransform(69.45,49.75,0.5581,0.5581,0,0,0,143.7,391.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({startPosition:0},0).wait(1).to({regX:108,regY:231.9,x:49.6,y:-39.15},0).wait(1).to({x:49.75},0).wait(1).to({x:50.05},0).wait(1).to({x:50.55},0).wait(1).to({x:51.2},0).wait(1).to({x:52.1},0).wait(1).to({x:53.3},0).wait(1).to({x:54.9},0).wait(1).to({x:57.1},0).wait(1).to({x:60.1},0).wait(1).to({x:64.45},0).wait(1).to({x:71.55},0).wait(1).to({x:84.45},0).wait(1).to({x:97.6},0).wait(1).to({x:104.7},0).wait(1).to({x:109},0).wait(1).to({x:111.9},0).wait(1).to({x:113.95},0).wait(1).to({x:115.45},0).wait(1).to({x:116.55},0).wait(1).to({x:117.3},0).wait(1).to({x:117.85},0).wait(1).to({x:118.2},0).wait(1).to({x:118.4},0).wait(1).to({regX:143.7,regY:391.2,x:138.45,y:49.75},0).wait(253).to({startPosition:0},0).wait(1).to({regX:108,regY:231.9,x:118.4,y:-39.15},0).wait(1).to({x:118.25},0).wait(1).to({x:117.95},0).wait(1).to({x:117.45},0).wait(1).to({x:116.8},0).wait(1).to({x:115.9},0).wait(1).to({x:114.7},0).wait(1).to({x:113.1},0).wait(1).to({x:110.9},0).wait(1).to({x:107.9},0).wait(1).to({x:103.5},0).wait(1).to({x:96.4},0).wait(1).to({x:83.5},0).wait(1).to({x:70.35},0).wait(1).to({x:63.25},0).wait(1).to({x:59},0).wait(1).to({x:56.1},0).wait(1).to({x:54.05},0).wait(1).to({x:52.55},0).wait(1).to({x:51.45},0).wait(1).to({x:50.7},0).wait(1).to({x:50.15},0).wait(1).to({x:49.8},0).wait(1).to({x:49.6},0).wait(1).to({regX:143.7,regY:391.2,x:69.45,y:49.75},0).wait(48));

	// button_shadow_dark
	this.instance_2 = new lib.button_shadow_dark();
	this.instance_2.setTransform(69.9,50.25,0.5581,0.5581,0,0,0,78.4,78.5);
	this.instance_2.alpha = 0.5;
	this.instance_2.compositeOperation = "multiply";

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10).to({regX:78.3,regY:78.3,y:50.15,alpha:0.4997},0).wait(1).to({x:70.05,alpha:0.4989},0).wait(1).to({x:70.35,alpha:0.4973},0).wait(1).to({x:70.8,alpha:0.4949},0).wait(1).to({x:71.4,alpha:0.4915},0).wait(1).to({x:72.3,alpha:0.4869},0).wait(1).to({x:73.45,alpha:0.4807},0).wait(1).to({x:75,alpha:0.4725},0).wait(1).to({x:77.05,alpha:0.4614},0).wait(1).to({x:79.95,alpha:0.4461},0).wait(1).to({x:84.15,alpha:0.4238},0).wait(1).to({x:90.95,alpha:0.3876},0).wait(1).to({x:103.3,alpha:0.3217},0).wait(1).to({x:115.85,alpha:0.2549},0).wait(1).to({x:122.65,alpha:0.2185},0).wait(1).to({x:126.8,alpha:0.1966},0).wait(1).to({x:129.55,alpha:0.1819},0).wait(1).to({x:131.5,alpha:0.1715},0).wait(1).to({x:132.9,alpha:0.1639},0).wait(1).to({x:133.95,alpha:0.1583},0).wait(1).to({x:134.7,alpha:0.1543},0).wait(1).to({x:135.25,alpha:0.1515},0).wait(1).to({x:135.6,alpha:0.1497},0).wait(1).to({x:135.75,alpha:0.1487},0).wait(1).to({regX:78.4,regY:78.5,x:135.9,y:50.25,alpha:0.1484},0).wait(254).to({regX:78.3,regY:78.3,x:135.75,y:50.15,alpha:0.1487},0).wait(1).to({x:135.6,alpha:0.1496},0).wait(1).to({x:135.3,alpha:0.1511},0).wait(1).to({x:134.85,alpha:0.1535},0).wait(1).to({x:134.25,alpha:0.1569},0).wait(1).to({x:133.35,alpha:0.1616},0).wait(1).to({x:132.2,alpha:0.1677},0).wait(1).to({x:130.65,alpha:0.1759},0).wait(1).to({x:128.6,alpha:0.187},0).wait(1).to({x:125.7,alpha:0.2023},0).wait(1).to({x:121.5,alpha:0.2246},0).wait(1).to({x:114.7,alpha:0.2609},0).wait(1).to({x:102.35,alpha:0.3267},0).wait(1).to({x:89.8,alpha:0.3936},0).wait(1).to({x:83,alpha:0.4299},0).wait(1).to({x:78.85,alpha:0.4518},0).wait(1).to({x:76.1,alpha:0.4665},0).wait(1).to({x:74.15,alpha:0.4769},0).wait(1).to({x:72.75,alpha:0.4845},0).wait(1).to({x:71.7,alpha:0.4901},0).wait(1).to({x:70.95,alpha:0.4941},0).wait(1).to({x:70.4,alpha:0.4969},0).wait(1).to({x:70.05,alpha:0.4987},0).wait(1).to({x:69.9,alpha:0.4997},0).wait(1).to({regX:78.4,regY:78.5,y:50.25,alpha:0.5},0).wait(48));

	// frame_button_light
	this.instance_3 = new lib.frame_button_light("synched",0);
	this.instance_3.setTransform(53.25,103.85,0.5581,0.5581,0,0,0,95.4,186.1);
	this.instance_3.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(9).to({startPosition:0},0).wait(1).to({regX:71.6,regY:67,x:39.95,y:37.4,alpha:0.0008},0).wait(1).to({alpha:0.0032},0).wait(1).to({alpha:0.0077},0).wait(1).to({alpha:0.0145},0).wait(1).to({alpha:0.0242},0).wait(1).to({alpha:0.0373},0).wait(1).to({alpha:0.0549},0).wait(1).to({alpha:0.0782},0).wait(1).to({alpha:0.1097},0).wait(1).to({alpha:0.1532},0).wait(1).to({alpha:0.2167},0).wait(1).to({alpha:0.3198},0).wait(1).to({alpha:0.5072},0).wait(1).to({alpha:0.6973},0).wait(1).to({alpha:0.8006},0).wait(1).to({alpha:0.8629},0).wait(1).to({alpha:0.9047},0).wait(1).to({alpha:0.9344},0).wait(1).to({alpha:0.956},0).wait(1).to({alpha:0.9718},0).wait(1).to({alpha:0.9832},0).wait(1).to({alpha:0.9912},0).wait(1).to({alpha:0.9963},0).wait(1).to({alpha:0.9991},0).wait(1).to({regX:95.4,regY:186.1,x:53.25,y:103.85,alpha:1},0).wait(253).to({startPosition:0},0).wait(1).to({regX:71.6,regY:67,x:39.95,y:37.4,alpha:0.9992},0).wait(1).to({alpha:0.9968},0).wait(1).to({alpha:0.9923},0).wait(1).to({alpha:0.9855},0).wait(1).to({alpha:0.9758},0).wait(1).to({alpha:0.9627},0).wait(1).to({alpha:0.9451},0).wait(1).to({alpha:0.9218},0).wait(1).to({alpha:0.8903},0).wait(1).to({alpha:0.8468},0).wait(1).to({alpha:0.7833},0).wait(1).to({alpha:0.6802},0).wait(1).to({alpha:0.4928},0).wait(1).to({alpha:0.3027},0).wait(1).to({alpha:0.1994},0).wait(1).to({alpha:0.1371},0).wait(1).to({alpha:0.0953},0).wait(1).to({alpha:0.0656},0).wait(1).to({alpha:0.044},0).wait(1).to({alpha:0.0282},0).wait(1).to({alpha:0.0168},0).wait(1).to({alpha:0.0088},0).wait(1).to({alpha:0.0037},0).wait(1).to({alpha:0.0009},0).wait(1).to({regX:95.4,regY:186.1,x:53.25,y:103.85,alpha:0},0).wait(48));

	// frame_button_dark
	this.instance_4 = new lib.frame_button_dark("synched",0);
	this.instance_4.setTransform(52.9,-0.55,0.5581,0.5581,0,0,0,94.8,-1.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(21).to({startPosition:0},0).wait(1).to({regX:71.3,regY:-26.8,x:39.8,y:-14.7,alpha:0.9992},0).wait(1).to({alpha:0.9968},0).wait(1).to({alpha:0.9923},0).wait(1).to({alpha:0.9855},0).wait(1).to({alpha:0.9758},0).wait(1).to({alpha:0.9627},0).wait(1).to({alpha:0.9451},0).wait(1).to({alpha:0.9218},0).wait(1).to({alpha:0.8903},0).wait(1).to({alpha:0.8468},0).wait(1).to({alpha:0.7833},0).wait(1).to({alpha:0.6802},0).wait(1).to({alpha:0.4928},0).wait(1).to({alpha:0.3027},0).wait(1).to({alpha:0.1994},0).wait(1).to({alpha:0.1371},0).wait(1).to({alpha:0.0953},0).wait(1).to({alpha:0.0656},0).wait(1).to({alpha:0.044},0).wait(1).to({alpha:0.0282},0).wait(1).to({alpha:0.0168},0).wait(1).to({alpha:0.0088},0).wait(1).to({alpha:0.0037},0).wait(1).to({alpha:0.0009},0).wait(1).to({regX:94.8,regY:-1.4,x:52.9,y:-0.55,alpha:0},0).to({_off:true},1).wait(240).to({_off:false},0).wait(1).to({regX:71.3,regY:-26.8,x:39.8,y:-14.7,alpha:0.0008},0).wait(1).to({alpha:0.0032},0).wait(1).to({alpha:0.0077},0).wait(1).to({alpha:0.0145},0).wait(1).to({alpha:0.0242},0).wait(1).to({alpha:0.0373},0).wait(1).to({alpha:0.0549},0).wait(1).to({alpha:0.0782},0).wait(1).to({alpha:0.1097},0).wait(1).to({alpha:0.1532},0).wait(1).to({alpha:0.2167},0).wait(1).to({alpha:0.3198},0).wait(1).to({alpha:0.5072},0).wait(1).to({alpha:0.6973},0).wait(1).to({alpha:0.8006},0).wait(1).to({alpha:0.8629},0).wait(1).to({alpha:0.9047},0).wait(1).to({alpha:0.9344},0).wait(1).to({alpha:0.956},0).wait(1).to({alpha:0.9718},0).wait(1).to({alpha:0.9832},0).wait(1).to({alpha:0.9912},0).wait(1).to({alpha:0.9963},0).wait(1).to({alpha:0.9991},0).wait(1).to({regX:94.8,regY:-1.4,x:52.9,y:-0.55,alpha:1},0).wait(48));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,194.2,138.7);


(lib.switch_offset_res_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// switch_offset
	this.instance = new lib._switch();
	this.instance.setTransform(97.1,69.2,1,1,0,0,0,97.1,69.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(24).to({regX:39.8,regY:-14.9,x:39.95,y:-14.9},0).wait(1).to({x:40.4},0).wait(1).to({x:41.3},0).wait(1).to({x:42.65},0).wait(1).to({x:44.45},0).wait(1).to({x:46.9},0).wait(1).to({x:50.1},0).wait(1).to({x:54.2},0).wait(1).to({x:59.4},0).wait(1).to({x:66.15},0).wait(1).to({x:74.9},0).wait(1).to({x:86.75},0).wait(1).to({x:103.5},0).wait(1).to({x:129.6},0).wait(1).to({x:173.8},0).wait(1).to({x:221.6},0).wait(1).to({x:250.2},0).wait(1).to({x:267.85},0).wait(1).to({x:279.95},0).wait(1).to({x:288.75},0).wait(1).to({x:295.35},0).wait(1).to({x:300.35},0).wait(1).to({x:304.2},0).wait(1).to({x:307.1},0).wait(1).to({x:309.25},0).wait(1).to({x:310.8},0).wait(1).to({x:311.8},0).wait(1).to({x:312.35},0).wait(1).to({regX:97.1,regY:69.2,x:369.85,y:69.2},0).wait(236).to({regX:39.8,regY:-14.9,x:312.3,y:-14.9},0).wait(1).to({x:311.65},0).wait(1).to({x:310.4},0).wait(1).to({x:308.55},0).wait(1).to({x:305.95},0).wait(1).to({x:302.35},0).wait(1).to({x:297.55},0).wait(1).to({x:291.2},0).wait(1).to({x:282.6},0).wait(1).to({x:270.75},0).wait(1).to({x:253.4},0).wait(1).to({x:225.3},0).wait(1).to({x:174.2},0).wait(1).to({x:122.35},0).wait(1).to({x:94.15},0).wait(1).to({x:77.15},0).wait(1).to({x:65.75},0).wait(1).to({x:57.65},0).wait(1).to({x:51.75},0).wait(1).to({x:47.45},0).wait(1).to({x:44.35},0).wait(1).to({x:42.2},0).wait(1).to({x:40.8},0).wait(1).to({x:40},0).wait(1).to({regX:97.1,regY:69.2,x:97.1,y:69.2},0).wait(48));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-114.5,-168.5,711.7,440);


(lib.switch_offset_res_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// switch_offset
	this.instance = new lib._switch();
	this.instance.setTransform(97.1,69.2,1,1,0,0,0,97.1,69.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(24).to({regX:39.8,regY:-14.9,x:39.9,y:-14.9},0).wait(1).to({x:40.3},0).wait(1).to({x:41},0).wait(1).to({x:42.05},0).wait(1).to({x:43.5},0).wait(1).to({x:45.45},0).wait(1).to({x:48},0).wait(1).to({x:51.25},0).wait(1).to({x:55.4},0).wait(1).to({x:60.8},0).wait(1).to({x:67.8},0).wait(1).to({x:77.2},0).wait(1).to({x:90.6},0).wait(1).to({x:111.4},0).wait(1).to({x:146.6},0).wait(1).to({x:184.7},0).wait(1).to({x:207.5},0).wait(1).to({x:221.55},0).wait(1).to({x:231.2},0).wait(1).to({x:238.2},0).wait(1).to({x:243.45},0).wait(1).to({x:247.5},0).wait(1).to({x:250.55},0).wait(1).to({x:252.85},0).wait(1).to({x:254.55},0).wait(1).to({x:255.8},0).wait(1).to({x:256.6},0).wait(1).to({x:257.05},0).wait(1).to({regX:97.1,regY:69.2,x:314.5,y:69.2},0).wait(236).to({regX:39.8,regY:-14.9,x:257,y:-14.9},0).wait(1).to({x:256.45},0).wait(1).to({x:255.5},0).wait(1).to({x:254},0).wait(1).to({x:251.9},0).wait(1).to({x:249.05},0).wait(1).to({x:245.25},0).wait(1).to({x:240.15},0).wait(1).to({x:233.3},0).wait(1).to({x:223.85},0).wait(1).to({x:210.05},0).wait(1).to({x:187.65},0).wait(1).to({x:146.9},0).wait(1).to({x:105.6},0).wait(1).to({x:83.1},0).wait(1).to({x:69.6},0).wait(1).to({x:60.5},0).wait(1).to({x:54.05},0).wait(1).to({x:49.35},0).wait(1).to({x:45.9},0).wait(1).to({x:43.4},0).wait(1).to({x:41.7},0).wait(1).to({x:40.6},0).wait(1).to({x:39.95},0).wait(1).to({regX:97.1,regY:69.2,x:97.1,y:69.2},0).wait(48));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-114.5,-168.5,656.3,440);


(lib.switch_offset_res = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// switch_offset
	this.instance = new lib._switch();
	this.instance.setTransform(97.1,69.2,1,1,0,0,0,97.1,69.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(24).to({regX:39.8,regY:-14.9,x:39.8,y:-14.9},0).wait(1).to({y:-14.8},0).wait(1).to({y:-14.6},0).wait(1).to({y:-14.35},0).wait(1).to({y:-14},0).wait(1).to({y:-13.5},0).wait(1).to({y:-12.85},0).wait(1).to({y:-12.05},0).wait(1).to({y:-11},0).wait(1).to({y:-9.7},0).wait(1).to({y:-7.95},0).wait(1).to({y:-5.6},0).wait(1).to({y:-2.25},0).wait(1).to({y:2.95},0).wait(1).to({y:11.75},0).wait(1).to({y:21.25},0).wait(1).to({y:26.9},0).wait(1).to({y:30.45},0).wait(1).to({y:32.85},0).wait(1).to({y:34.6},0).wait(1).to({y:35.9},0).wait(1).to({y:36.9},0).wait(1).to({y:37.65},0).wait(1).to({y:38.25},0).wait(1).to({y:38.65},0).wait(1).to({y:39},0).wait(1).to({y:39.2},0).wait(1).to({y:39.3},0).wait(1).to({regX:97.1,regY:69.2,x:97.1,y:123.45},0).wait(236).to({regX:39.8,regY:-14.9,x:39.8,y:39.3},0).wait(1).to({y:39.15},0).wait(1).to({y:38.9},0).wait(1).to({y:38.55},0).wait(1).to({y:38},0).wait(1).to({y:37.3},0).wait(1).to({y:36.35},0).wait(1).to({y:35.1},0).wait(1).to({y:33.35},0).wait(1).to({y:31},0).wait(1).to({y:27.55},0).wait(1).to({y:22},0).wait(1).to({y:11.8},0).wait(1).to({y:1.5},0).wait(1).to({y:-4.1},0).wait(1).to({y:-7.5},0).wait(1).to({y:-9.75},0).wait(1).to({y:-11.35},0).wait(1).to({y:-12.55},0).wait(1).to({y:-13.4},0).wait(1).to({y:-14},0).wait(1).to({y:-14.45},0).wait(1).to({y:-14.7},0).wait(1).to({y:-14.9},0).wait(1).to({regX:97.1,regY:69.2,x:97.1,y:69.2},0).wait(48));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-114.5,-168.5,438.9,494.2);


(lib.content4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// legal_res
	this.instance = new lib.legal_res();
	this.instance.setTransform(78.65,309,1,1,0,0,0,127.3,31.8);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(360));

	// logo_switch
	this.instance_1 = new lib.logo_switch();
	this.instance_1.setTransform(-168.7,122.55,1.25,1.25,0,0,0,52.5,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(360));

	// switch_offset_res
	this.instance_2 = new lib.switch_offset_res_2();
	this.instance_2.setTransform(222.5,238.4,0.93,0.93,0,0,0,97.6,129.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(360));

	// tagline_4_n
	this.instance_3 = new lib.tagline_4_n();
	this.instance_3.setTransform(108.25,162.6,1.4816,1.4811,0,0,0,106,61.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(360));

	// tagline_3_n
	this.instance_4 = new lib.tagline_3_n();
	this.instance_4.setTransform(110,136.7,1.4816,1.4811,0,0,0,107.2,55.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(360));

	// tagline_2_n
	this.instance_5 = new lib.tagline_2_n();
	this.instance_5.setTransform(100.85,136.95,1.4816,1.4811,0,0,0,101,56.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(360));

	// tagline_1_n
	this.instance_6 = new lib.tagline_1_n();
	this.instance_6.setTransform(135.35,137.25,1.4839,1.4818,0,0,0,124,53.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(360));

	// subline
	this.instance_7 = new lib.subline();
	this.instance_7.setTransform(65.05,247.3,1.3884,1.3867,0,0,0,81.9,32.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(360));

	// white_gradient_res
	this.instance_8 = new lib.white_gradient_res();
	this.instance_8.setTransform(-271.7,166.25,1.31,1.31,0,0,0,221.6,221.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(360));

	// wave_res
	this.instance_9 = new lib.wave_res();
	this.instance_9.setTransform(493.9,165.4,0.5744,0.5744,0,0,0,25889.8,25887.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(360));

	// wave_start_res
	this.instance_10 = new lib.wave_start_res();
	this.instance_10.setTransform(232.35,163.5,0.5607,0.506,0,0,0,24468.8,24462.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(360));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-562,-123.5,1317.9,579.9);


(lib.content3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// legal_res
	this.instance = new lib.legal_res();
	this.instance.setTransform(184.65,309,1,1,0,0,0,127.3,31.8);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(360));

	// logo_switch
	this.instance_1 = new lib.logo_switch();
	this.instance_1.setTransform(-37.7,122.55,1.25,1.25,0,0,0,52.5,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(360));

	// switch_offset_res
	this.instance_2 = new lib.switch_offset_res_2();
	this.instance_2.setTransform(222.5,238.4,0.93,0.93,0,0,0,97.6,129.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(360));

	// tagline_4_n
	this.instance_3 = new lib.tagline_4_n();
	this.instance_3.setTransform(188.1,162.45,1.2346,1.2343,0,0,0,106,61.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(360));

	// tagline_3_n
	this.instance_4 = new lib.tagline_3_n();
	this.instance_4.setTransform(189.6,140.85,1.2346,1.2343,0,0,0,107.2,55.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(360));

	// tagline_2_n
	this.instance_5 = new lib.tagline_2_n();
	this.instance_5.setTransform(181.95,141.05,1.2346,1.2343,0,0,0,101,56.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(360));

	// tagline_1_n
	this.instance_6 = new lib.tagline_1_n();
	this.instance_6.setTransform(210.7,141.35,1.2366,1.2348,0,0,0,124,53.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(360));

	// subline
	this.instance_7 = new lib.subline();
	this.instance_7.setTransform(152.1,233.05,1.157,1.1556,0,0,0,81.9,32.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(360));

	// white_gradient_res
	this.instance_8 = new lib.white_gradient_res();
	this.instance_8.setTransform(-139.7,166.25,1.31,1.31,0,0,0,221.6,221.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(360));

	// wave_res
	this.instance_9 = new lib.wave_res();
	this.instance_9.setTransform(493.9,165.4,0.5744,0.5744,0,0,0,25889.8,25887.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(360));

	// wave_start_res
	this.instance_10 = new lib.wave_start_res();
	this.instance_10.setTransform(232.35,163.5,0.5607,0.506,0,0,0,24468.8,24462.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(360));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-430,-123.5,1185.9,579.9);


(lib.content2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// legal_res
	this.instance = new lib.legal_res();
	this.instance.setTransform(146.1,314.5,1,1,0,0,0,127.3,31.8);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(360));

	// logo_switch
	this.instance_1 = new lib.logo_switch();
	this.instance_1.setTransform(225.85,39.5,0.79,0.79,0,0,0,52.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(360));

	// switch_offset_res
	this.instance_2 = new lib.switch_offset_res_1();
	this.instance_2.setTransform(222.95,214.4,0.6257,0.6257,0,0,0,97.5,129.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(360));

	// tagline_4_n
	this.instance_3 = new lib.tagline_4_n();
	this.instance_3.setTransform(130.75,164.8,1.061,1.0606,0,0,0,105.6,60.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(360));

	// tagline_3_n
	this.instance_4 = new lib.tagline_3_n();
	this.instance_4.setTransform(131.7,147.1,1.061,1.0606,0,0,0,106.5,55);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(360));

	// tagline_2_n
	this.instance_5 = new lib.tagline_2_n();
	this.instance_5.setTransform(125.35,147.1,1.061,1.0606,0,0,0,100.5,55.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(360));

	// tagline_1_n
	this.instance_6 = new lib.tagline_1_n();
	this.instance_6.setTransform(150.25,147.6,1.0627,1.0611,0,0,0,123.7,53.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(360));

	// subline
	this.instance_7 = new lib.subline();
	this.instance_7.setTransform(107.2,231.25,1.061,1.0606,0,0,0,83.3,31.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(360));

	// white_gradient_res
	this.instance_8 = new lib.white_gradient_res();
	this.instance_8.setTransform(223.45,15.2,0.85,0.85,0,0,0,221.6,221.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(360));

	// wave_res
	this.instance_9 = new lib.wave_res();
	this.instance_9.setTransform(373.4,165.4,0.5744,0.5744,0,0,0,25889.8,25887.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(360));

	// wave_start_res
	this.instance_10 = new lib.wave_start_res();
	this.instance_10.setTransform(247.85,163.5,0.5607,0.506,0,0,0,24468.8,24462.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(360));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-59.4,-172.7,694.8,581.2);


(lib.content1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// legal_res
	this.instance = new lib.legal_res();
	this.instance.setTransform(250.45,315.45,1,1,0,0,0,127.3,31.8);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(360));

	// logo_switch
	this.instance_1 = new lib.logo_switch();
	this.instance_1.setTransform(225.45,93.8,0.6858,0.6863,0,0,0,53,82.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(360));

	// switch_offset_res
	this.instance_2 = new lib.switch_offset_res();
	this.instance_2.setTransform(225.35,234.7,0.8,0.8,0,0,0,97.5,129.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(360));

	// tagline_4
	this.instance_3 = new lib.tagline_4();
	this.instance_3.setTransform(169.65,152.6,0.7304,0.7305,0,0,0,106.7,61.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(360));

	// tagline_3
	this.instance_4 = new lib.tagline_3();
	this.instance_4.setTransform(182.55,135.6,0.7304,0.7305,0,0,0,107.9,56.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(360));

	// tagline_2
	this.instance_5 = new lib.tagline_2();
	this.instance_5.setTransform(187.7,136.35,0.7304,0.7305,0,0,0,102,57.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(360));

	// tagline_1
	this.instance_6 = new lib.tagline_1();
	this.instance_6.setTransform(172.4,134.8,0.7315,0.7308,0,0,0,124.6,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(360));

	// subline
	this.instance_7 = new lib.subline();
	this.instance_7.setTransform(226.95,161.2,0.7304,0.7305,0,0,0,84,32.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(360));

	// white_gradient_res
	this.instance_8 = new lib.white_gradient_res();
	this.instance_8.setTransform(225.25,37.2,0.91,0.91,0,0,0,221.7,221.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(360));

	// wave_res
	this.instance_9 = new lib.wave_res();
	this.instance_9.setTransform(225.45,202.75,0.361,0.361,0,0,0,25888.7,25886.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(360));

	// wave_start_res
	this.instance_10 = new lib.wave_start_res();
	this.instance_10.setTransform(232.85,161.25,0.3524,0.318,0,0,0,24468.7,24461.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(360));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-25.9,-164.1,452.29999999999995,520.3);


// stage content:
(lib._100Px300 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		var self = this; 
		  var sizeAnchor = null;
		  
		  function resize() {
		   var screenWidth = window.innerWidth;
		   
		    if (sizeAnchor !== 'content4' && screenWidth >= 1000) {
		   sizeAnchor = 'content4';
		   self.content1.visible = false;
		   self.content2.visible = false;
		   self.content3.visible = false;
		   self.content4.visible = true;  
		    } 
			
			else if (sizeAnchor !== 'content3' && screenWidth < 1000 && screenWidth >= 728) {
		   sizeAnchor = 'content3';
		   self.content1.visible = false;
		   self.content2.visible = false;
		   self.content3.visible = true;
		   self.content4.visible = false;
		    }
		     
		    else if (sizeAnchor !== 'content2' && screenWidth < 728 && screenWidth >= 460) {
		   sizeAnchor = 'content2';
		   self.content1.visible = false;
		   self.content2.visible = true;
		   self.content3.visible = false;
		   self.content4.visible = false;
		    }
		    
		    else if (sizeAnchor !== 'content1' && screenWidth < 460 && screenWidth >= 300) {
		   sizeAnchor = 'content1';
		   self.content1.visible = true;
		   self.content2.visible = false;
		   self.content3.visible = false;
		   self.content4.visible = false;
		    }
		  
		   
		  }
		  
		  window.addEventListener('resize', resize);
		   setTimeout(resize, 1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// content4
	this.content4 = new lib.content4();
	this.content4.name = "content4";
	this.content4.setTransform(1519.85,141.6,1,1,0,0,0,245.4,157.8);

	this.timeline.addTween(cjs.Tween.get(this.content4).wait(1));

	// content3
	this.content3 = new lib.content3();
	this.content3.name = "content3";
	this.content3.setTransform(1519.85,141.6,1,1,0,0,0,245.4,157.8);

	this.timeline.addTween(cjs.Tween.get(this.content3).wait(1));

	// content2
	this.content2 = new lib.content2();
	this.content2.name = "content2";
	this.content2.setTransform(1519.85,142.6,1,1,0,0,0,245.4,157.8);

	this.timeline.addTween(cjs.Tween.get(this.content2).wait(1));

	// content1
	this.content1 = new lib.content1();
	this.content1.name = "content1";
	this.content1.setTransform(1519.85,148.95,1,1,0,0,0,245.4,157.8);

	this.timeline.addTween(cjs.Tween.get(this.content1).wait(1));

	// background_color
	this.background = new lib.background_color("synched",0);
	this.background.name = "background";

	this.timeline.addTween(cjs.Tween.get(this.background).wait(1));

	// stageBackground
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1,3,true).p("Ejr7gY/MHX3AAAMAAAAx/MnX3AAAg");
	this.shape.setTransform(1500,150);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#212121").s().p("Ejr7AZAMAAAgx/MHX3AAAMAAAAx/g");
	this.shape_1.setTransform(1500,150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(1500,-37.9,1499.9,478.09999999999997);
// library properties:
lib.properties = {
	id: '17E7177170D2104EAB697643652CB5DE',
	width: 3000,
	height: 300,
	fps: 30,
	color: "#212121",
	opacity: 1.00,
	manifest: [
		{src:"background.jpg?1752668187512", id:"background"},
		{src:"background_black.jpg?1752668187512", id:"background_black"},
		{src:"buttons.png?1752668187512", id:"buttons"},
		{src:"logo_shadow.png?1752668187512", id:"logo_shadow"},
		{src:"shadow.png?1752668187512", id:"shadow"},
		{src:"shadow_black_background.png?1752668187512", id:"shadow_black_background"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['17E7177170D2104EAB697643652CB5DE'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;