(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"300x600_atlas_P_1", frames: [[0,0,600,600],[602,0,257,400],[602,402,348,248],[0,602,348,248]]}
];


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
	this.initialize(ss["300x600_atlas_P_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.logo_shadow = function() {
	this.initialize(ss["300x600_atlas_P_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.shadow = function() {
	this.initialize(ss["300x600_atlas_P_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.shadow_black_background = function() {
	this.initialize(ss["300x600_atlas_P_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();
// helper functions:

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


(lib.tbank_age_text = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AgHAkIAAgcIgaAAIAAgOIAaAAIAAgdIAPAAIAAAdIAaAAIAAAOIgaAAIAAAcg");
	this.shape.setTransform(11.675,5.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgXAmQgLgNAAgZQABgXAJgNQAKgMAOAAQAPAAAJALQAKANAAAYQABAYgKANQgKAMgPAAQgOAAgJgLgAgKgXQgEAJAAAOQAAAPAEAJQAEAJAGAAQAHAAADgJQAFgIAAgQQgBgggOAAQgGAAgEAJg");
	this.shape_1.setTransform(3.45,4.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,15.1,9.8);


(lib.tbank_age_rect = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AhWB9QgaAAgSgTQgTgSAAgbIAAh5QAAgbATgSQASgTAaAAICtAAQAZAAAUATQASASAAAbIAAB5QAAAbgSASQgTATgaAAg");
	this.shape.setTransform(15,12.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,30,25);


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
	this.shape.graphics.f("#F1EEE8").s().p("AgDAGQgDgCAAgEQAAgDADgDQAAAAABgBQAAAAABAAQAAAAABgBQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgBAAgCgDg");
	this.shape.setTransform(106.9,24.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F1EEE8").s().p("AgRAUIAAgFIAKAAIAAAFQgBALAIAAQAIAAABgNQgBgIgBgDQgCgEgFAAIgFAAIAAgHIAFAAQAFAAACgEQABgDABgHQAAgHgCgDQgDgDgEAAQgGAAgBAMIABAFIgKAAIAAgFQAAgUARAAQARAAABAUQAAAQgLACIAAABQALACAAARQgBALgFAFQgFAFgIAAQgRAAAAgUg");
	this.shape_1.setTransform(103.35,21.775);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F1EEE8").s().p("AgLAnQAAgUAGgTQAFgQAIgMIAAgBIgZAAIAAgJIAjAAIAAAJQgIALgFARQgFATAAAVg");
	this.shape_2.setTransform(98.6,21.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F1EEE8").s().p("AgOAgQgFgJAAgUQAAgUAEgKQAFgMAMAAQAIAAAEAFQAEAFAAAJIgLAAQABgGgCgCQgBgCgEAAQgFAAgDAKQgCAIAAAKIACAAQABgJAJAAQAIAAAEAGQAFAFAAANQAAANgFAHQgFAHgJAAQgKAAgFgIgAgHANQAAAJACAEQACAFAEAAQAFAAACgEQACgEAAgKQAAgJgCgEQgBgDgGAAQgIAAAAAQg");
	this.shape_3.setTransform(93.8,21.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F1EEE8").s().p("AgQAnIAAgKQAZgRAAgZQAAgJgCgEQgCgDgFgBQgGABgCAGQgBAFABAGIgJAAQgDgKAEgIQAGgIAKgBQAJABAFAGQAGAHAAAMQAAANgJAMQgHAMgLAGIAAABIAbAAIAAAIg");
	this.shape_4.setTransform(88.99,21.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F1EEE8").s().p("AgHAnIgLgpQgEgPgBgIIgBAAQACANgBARIAAAiIgJAAIAAhMIAOAAIALApIAEAYIACAAQgDgNAAgSIAAgiIAJAAIAABMgAAMADIAAgGIATAAIAAAGgAAKgXQAAgQALAAQALAAAAAQQAAAQgLAAQgLAAAAgQgAARgXQAAAKAEAAQABAAABAAQAAAAABgBQAAAAAAAAQAAgBABAAIABgIIgBgIQgBAAAAgBQAAAAAAAAQgBgBAAAAQgBAAgBAAQgEAAAAAKg");
	this.shape_5.setTransform(81.3,21.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F1EEE8").s().p("AAHAeIAAgXIgDAAQgBAAAAAAQgBAAAAAAQgBABAAAAQgBABAAAAIgBAHQgBAJgDAFIgKAAQADgHADgKQABgIAIgBIAAgCQgIAAgCgCQgEgEAAgIQAAgJAFgFQADgDAIAAIAOAAIAAA7gAgDgTQgCADAAAGQAAAGADADQABABADAAIAFAAIAAgVIgFAAQgEAAgBACg");
	this.shape_6.setTransform(73.75,22.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F1EEE8").s().p("AAIAeIAAgYQAAgNACgOIgBAAIgGAXIgHAcIgMAAIAAg7IAJAAIAAAZQAAANgCANIABAAIAGgXIAHgcIAMAAIAAA7g");
	this.shape_7.setTransform(69.775,22.65);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F1EEE8").s().p("AgNAaQgDgEAAgJIAJAAQgBALAIAAQAHAAAAgLQAAgEgCgDQgCgCgDAAIgGAAIAAgIIAGAAQADAAACgCIABgHIgBgHQgCgDgDAAQgEAAgBADQgCACABAIIgJAAQgCgUARAAQAPAAAAAPQAAAOgKAAIAAABQAGAAADADQADAEAAAIQAAAQgRAAQgJAAgEgFg");
	this.shape_8.setTransform(65.6219,22.65);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F1EEE8").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAaIANAAIAAgaIAJAAIAAA7g");
	this.shape_9.setTransform(61.575,22.65);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F1EEE8").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAIgBANIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBADAAAKIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_10.setTransform(57.6143,22.65);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F1EEE8").s().p("AAKAlIAAgOIgbAAIAAg7IAJAAIAAAzIALAAIAAgzIAKAAIAAAzIAFAAIAAAWg");
	this.shape_11.setTransform(53.725,23.325);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F1EEE8").s().p("AAIAeIAAgYQAAgNACgOIgBAAIgGAXIgHAcIgMAAIAAg7IAJAAIAAAZQAAANgCANIABAAIAGgXIAHgcIAMAAIAAA7g");
	this.shape_12.setTransform(49.275,22.65);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F1EEE8").s().p("AgRAeIAAgJQABAAAAAAQABAAAAAAQABAAAAAAQAAAAABAAIACgEQACgGAAgYIAAgQIAbAAIAAA7IgKAAIAAgzIgIAAIgBAKQAAAbgCAGQgCAIgIAAIgEAAg");
	this.shape_13.setTransform(44.8,22.675);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F1EEE8").s().p("AgEAOIADgGIABgGQgCAAgCgCQgCgBAAgFQAAgEADgDQABgCACAAQAHAAAAAJQAAAGgDAHQgDAGgCACg");
	this.shape_14.setTransform(133.9,12.8);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F1EEE8").s().p("AgBAaIAIgaIgIgZIAGAAIAKAZIgKAagAgOAaIAKgaIgKgZIAIAAIAIAZIgIAag");
	this.shape_15.setTransform(130.85,9.8);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F1EEE8").s().p("AAGAeIgDgSQgCgIgDAAIgEAAIAAAaIgJAAIAAg7IAJAAIAAAZIAEAAQADAAABgGIAEgTIAJAAIgCAKIgCALIgDAFIgEADIAAAAQAEABABACQABABABAFQACANADAIg");
	this.shape_16.setTransform(127.25,9.9);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#F1EEE8").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_17.setTransform(123.075,9.9);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F1EEE8").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_18.setTransform(118.975,9.875);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#F1EEE8").s().p("AgQAnIAAhNIAcAAIAAAJIgSAAIAAAVIADAAQAUAAAAAXQAAANgFAFQgFAGgKAAgAgGAeIAEAAQAFAAACgEQABgDAAgIQAAgIgBgDQgCgEgGAAIgDAAg");
	this.shape_19.setTransform(115.275,9.025);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#F1EEE8").s().p("AgEAnIAAhEIgMAAIAAgJIAhAAIAAAJIgMAAIAABEg");
	this.shape_20.setTransform(111.15,9.025);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#F1EEE8").s().p("AAIAaIgJgaIAJgZIAIAAIgKAZIAKAagAgEAaIgLgaIALgZIAGAAIgJAZIAJAag");
	this.shape_21.setTransform(107.25,9.8);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#F1EEE8").s().p("AgPAdQgDgJAAgUQAAgTADgJQAFgLAKAAQAMAAAEALQADAJAAATQAAAUgDAJQgFALgLAAQgKAAgFgLgAgGgXQgBAGAAARQAAASABAGQACAHAEAAQAGAAABgHQABgGAAgSQAAgRgBgGQgBgHgGAAQgEAAgCAHg");
	this.shape_22.setTransform(101.475,9.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#F1EEE8").s().p("AAJAnIgDgTIgLAAIgDATIgKAAIALhNIAPAAIALBNgAAFALIgCgVIgCgTIgBAAIgBAUIgDAUIAJAAg");
	this.shape_23.setTransform(97.375,9.025);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#F1EEE8").s().p("AgEAGQgCgCAAgEQAAgDACgDQABAAABgBQAAAAABAAQAAgBABAAQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgBAAgDgDg");
	this.shape_24.setTransform(92.7,12.125);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#F1EEE8").s().p("AgPAPIAAgsIAKAAIAAApIABAHQABADADAAQADAAACgEQACgFAAgJIAAghIAJAAIAAA7IgJAAIAAgBIABgIIgBgBQgDAKgIAAQgLAAAAgPg");
	this.shape_25.setTransform(89.55,9.925);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#F1EEE8").s().p("AgKAeIAAg7IAJAAIAAABIgCAIIACABQADgLAJABIAAALIgBAAIgGgBQgEAAAAAFQgBAEAAAMIAAAcg");
	this.shape_26.setTransform(86.4,9.8708);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#F1EEE8").s().p("AgEAGQgCgCAAgEQAAgDACgDQABAAABgBQAAAAABAAQAAgBABAAQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgBAAgDgDg");
	this.shape_27.setTransform(83.7,12.125);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#F1EEE8").s().p("AAGApIgEgSQgBgIgCAAIgFAAIAAAaIgJAAIAAhSIAJAAIAAAwIAFAAQACAAABgGIAEgSIAKAAIgDAKIgDAKIgBAFIgGADIAAAAQAFABABACQACACAAAFQACAMADAIg");
	this.shape_28.setTransform(80.95,8.75);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#F1EEE8").s().p("AAHAeIAAgpIgBgHQgBgDgEAAQgDAAgCAEQgCAFAAAJIAAAhIgJAAIAAg7IAJAAIAAABIgBAIIABABQAEgKAGAAQAMAAAAAPIAAAsg");
	this.shape_29.setTransform(76.875,9.875);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#F1EEE8").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_30.setTransform(72.775,9.875);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#F1EEE8").s().p("AgIAgIgBAAIACAIIAAABIgJAAIAAhSIAJAAIAAASQAAAIgCAGIABAAQADgKAHAAQAIAAADAHQADAGABARQgBARgCAHQgEAHgIAAQgGAAgEgKgAgGgFQgBAEAAAMIABARQACAGAEAAQAEAAACgEQABgFAAgOQAAgNgBgEQgCgFgEAAQgEAAgCAGg");
	this.shape_31.setTransform(69,8.8);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#F1EEE8").s().p("AgFAZIAAgpIgFAAIAAgIIAFAAIAAgLIAIAAIAAALIAIAAIAAAIIgIAAIAAAnQAAAEAFAAIADAAIAAAIIgHABQgJAAAAgLg");
	this.shape_32.setTransform(65.575,9.375);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#F1EEE8").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_33.setTransform(60.575,9.875);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#F1EEE8").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_34.setTransform(56.625,9.9);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#F1EEE8").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAHgBAOIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBAEAAAJIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_35.setTransform(51.0143,9.9);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#F1EEE8").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAHgBAOIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBAEAAAJIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_36.setTransform(47.1643,9.9);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#F1EEE8").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_37.setTransform(43.125,9.9);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#F1EEE8").s().p("AgOAiQgCgGAAgOIAAgSQAAgPADgIQAEgKAJgCQAJgBAEgDIACAKIgOACQgLADAAAYIAAAEIABAAQAAgHACgEQAEgFAGAAQAJAAADAKQACAGAAANQAAAPgCAGQgEAKgLAAQgJAAgFgKgAgFgFQgBAEAAAOQAAAQABAEQACADADAAQAFAAABgDQABgFABgPQgBgOgBgEQgBgEgFAAQgDAAgCAEg");
	this.shape_38.setTransform(39.1,8.575);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#F1EEE8").s().p("AgMAXQgEgHAAgQQAAgPAEgHQADgIAJAAQAKAAAEAIQADAHAAAPQAAAQgDAHQgEAIgKAAQgJAAgDgIgAgEgTQgCAFAAAOQAAAPACAFQABADADAAQAEAAABgDQACgFAAgPQAAgOgCgFQgBgDgEAAQgDAAgBADg");
	this.shape_39.setTransform(35.1,9.9);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#F1EEE8").s().p("AgQApIAAhQIAJAAIAAABIgCAIIABAAQAEgKAGAAQAIAAAEAHQACAHAAARQAAAQgDAHQgDAHgIAAQgHAAgDgLIgBABQACAGAAAIIAAAQgAgGgaIgBARQAAAMABAEQACAGAEAAQAEAAACgFQABgEAAgNQAAgOgBgFQgCgFgEAAQgEAAgCAHg");
	this.shape_40.setTransform(31.2,10.925);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#F1EEE8").s().p("AAOAlIAAgOIgbAAIAAAOIgIAAIAAgWIABAAQAIAAAAgZIAAgaIAdAAIAAAzIAFAAIAAAWgAgDgKQAAALgCAGQgBAGgEABIAAABIASAAIAAgrIgLAAg");
	this.shape_41.setTransform(26.675,10.575);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#F1EEE8").s().p("AgMAXQgEgHAAgQQAAgPAEgHQADgIAJAAQAKAAAEAIQADAHAAAPQAAAQgDAHQgEAIgKAAQgJAAgDgIgAgEgTQgCAFAAAOQAAAPACAFQABADADAAQAEAAABgDQACgFAAgPQAAgOgCgFQgBgDgEAAQgDAAgBADg");
	this.shape_42.setTransform(22.4,9.9);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#F1EEE8").s().p("AAHAnIAAhEIgNAAIAABEIgKAAIAAhNIAhAAIAABNg");
	this.shape_43.setTransform(18.2,9.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,151,31.5);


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
	this.shape.graphics.f("#333333").s().p("AgDAGQgDgCAAgEQAAgDADgDQAAAAABgBQAAAAABAAQAAAAABgBQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgBAAgCgDg");
	this.shape.setTransform(106.9,24.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgRAUIAAgFIAKAAIAAAFQgBALAIAAQAIAAABgNQgBgIgBgDQgCgEgFAAIgFAAIAAgHIAFAAQAFAAACgEQABgDABgHQAAgHgCgDQgDgDgEAAQgGAAgBAMIABAFIgKAAIAAgFQAAgUARAAQARAAABAUQAAAQgLACIAAABQALACAAARQgBALgFAFQgFAFgIAAQgRAAAAgUg");
	this.shape_1.setTransform(103.35,21.775);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgLAnQAAgUAGgTQAFgQAIgMIAAgBIgZAAIAAgJIAjAAIAAAJQgIALgFARQgFATAAAVg");
	this.shape_2.setTransform(98.6,21.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgOAgQgFgJAAgUQAAgUAEgKQAFgMAMAAQAIAAAEAFQAEAFAAAJIgLAAQABgGgCgCQgBgCgEAAQgFAAgDAKQgCAIAAAKIACAAQABgJAJAAQAIAAAEAGQAFAFAAANQAAANgFAHQgFAHgJAAQgKAAgFgIgAgHANQAAAJACAEQACAFAEAAQAFAAACgEQACgEAAgKQAAgJgCgEQgBgDgGAAQgIAAAAAQg");
	this.shape_3.setTransform(93.8,21.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgQAnIAAgKQAZgRAAgZQAAgJgCgEQgCgDgFgBQgGABgCAGQgBAFABAGIgJAAQgDgKAEgIQAGgIAKgBQAJABAFAGQAGAHAAAMQAAANgJAMQgHAMgLAGIAAABIAbAAIAAAIg");
	this.shape_4.setTransform(88.99,21.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AgHAnIgLgpQgEgPgBgIIgBAAQACANgBARIAAAiIgJAAIAAhMIAOAAIALApIAEAYIACAAQgDgNAAgSIAAgiIAJAAIAABMgAAMADIAAgGIATAAIAAAGgAAKgXQAAgQALAAQALAAAAAQQAAAQgLAAQgLAAAAgQgAARgXQAAAKAEAAQABAAABAAQAAAAABgBQAAAAAAAAQAAgBABAAIABgIIgBgIQgBAAAAgBQAAAAAAAAQgBgBAAAAQgBAAgBAAQgEAAAAAKg");
	this.shape_5.setTransform(81.3,21.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AAHAeIAAgXIgDAAQgBAAAAAAQgBAAAAAAQgBABAAAAQgBABAAAAIgBAHQgBAJgDAFIgKAAQADgHADgKQABgIAIgBIAAgCQgIAAgCgCQgEgEAAgIQAAgJAFgFQADgDAIAAIAOAAIAAA7gAgDgTQgCADAAAGQAAAGADADQABABADAAIAFAAIAAgVIgFAAQgEAAgBACg");
	this.shape_6.setTransform(73.75,22.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AAIAeIAAgYQAAgNACgOIgBAAIgGAXIgHAcIgMAAIAAg7IAJAAIAAAZQAAANgCANIABAAIAGgXIAHgcIAMAAIAAA7g");
	this.shape_7.setTransform(69.775,22.65);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgNAaQgDgEAAgJIAJAAQgBALAIAAQAHAAAAgLQAAgEgCgDQgCgCgDAAIgGAAIAAgIIAGAAQADAAACgCIABgHIgBgHQgCgDgDAAQgEAAgBADQgCACABAIIgJAAQgCgUARAAQAPAAAAAPQAAAOgKAAIAAABQAGAAADADQADAEAAAIQAAAQgRAAQgJAAgEgFg");
	this.shape_8.setTransform(65.6219,22.65);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAaIANAAIAAgaIAJAAIAAA7g");
	this.shape_9.setTransform(61.575,22.65);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAIgBANIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBADAAAKIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_10.setTransform(57.6143,22.65);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AAKAlIAAgOIgbAAIAAg7IAJAAIAAAzIALAAIAAgzIAKAAIAAAzIAFAAIAAAWg");
	this.shape_11.setTransform(53.725,23.325);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AAIAeIAAgYQAAgNACgOIgBAAIgGAXIgHAcIgMAAIAAg7IAJAAIAAAZQAAANgCANIABAAIAGgXIAHgcIAMAAIAAA7g");
	this.shape_12.setTransform(49.275,22.65);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AgRAeIAAgJQABAAAAAAQABAAAAAAQABAAAAAAQAAAAABAAIACgEQACgGAAgYIAAgQIAbAAIAAA7IgKAAIAAgzIgIAAIgBAKQAAAbgCAGQgCAIgIAAIgEAAg");
	this.shape_13.setTransform(44.8,22.675);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgEAOIADgGIABgGQgCAAgCgCQgCgBAAgFQAAgEADgDQABgCACAAQAHAAAAAJQAAAGgDAHQgDAGgCACg");
	this.shape_14.setTransform(133.9,12.8);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AgBAaIAIgaIgIgZIAGAAIAKAZIgKAagAgOAaIAKgaIgKgZIAIAAIAIAZIgIAag");
	this.shape_15.setTransform(130.85,9.8);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AAGAeIgDgSQgCgIgDAAIgEAAIAAAaIgJAAIAAg7IAJAAIAAAZIAEAAQADAAABgGIAEgTIAJAAIgCAKIgCALIgDAFIgEADIAAAAQAEABABACQABABABAFQACANADAIg");
	this.shape_16.setTransform(127.25,9.9);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_17.setTransform(123.075,9.9);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_18.setTransform(118.975,9.875);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#333333").s().p("AgQAnIAAhNIAcAAIAAAJIgSAAIAAAVIADAAQAUAAAAAXQAAANgFAFQgFAGgKAAgAgGAeIAEAAQAFAAACgEQABgDAAgIQAAgIgBgDQgCgEgGAAIgDAAg");
	this.shape_19.setTransform(115.275,9.025);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#333333").s().p("AgEAnIAAhEIgMAAIAAgJIAhAAIAAAJIgMAAIAABEg");
	this.shape_20.setTransform(111.15,9.025);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#333333").s().p("AAIAaIgJgaIAJgZIAIAAIgKAZIAKAagAgEAaIgLgaIALgZIAGAAIgJAZIAJAag");
	this.shape_21.setTransform(107.25,9.8);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#333333").s().p("AgPAdQgDgJAAgUQAAgTADgJQAFgLAKAAQAMAAAEALQADAJAAATQAAAUgDAJQgFALgLAAQgKAAgFgLgAgGgXQgBAGAAARQAAASABAGQACAHAEAAQAGAAABgHQABgGAAgSQAAgRgBgGQgBgHgGAAQgEAAgCAHg");
	this.shape_22.setTransform(101.475,9.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#333333").s().p("AAJAnIgDgTIgLAAIgDATIgKAAIALhNIAPAAIALBNgAAFALIgCgVIgCgTIgBAAIgBAUIgDAUIAJAAg");
	this.shape_23.setTransform(97.375,9.025);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#333333").s().p("AgEAGQgCgCAAgEQAAgDACgDQABAAABgBQAAAAABAAQAAgBABAAQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgBAAgDgDg");
	this.shape_24.setTransform(92.7,12.125);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#333333").s().p("AgPAPIAAgsIAKAAIAAApIABAHQABADADAAQADAAACgEQACgFAAgJIAAghIAJAAIAAA7IgJAAIAAgBIABgIIgBgBQgDAKgIAAQgLAAAAgPg");
	this.shape_25.setTransform(89.55,9.925);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#333333").s().p("AgKAeIAAg7IAJAAIAAABIgCAIIACABQADgLAJABIAAALIgBAAIgGgBQgEAAAAAFQgBAEAAAMIAAAcg");
	this.shape_26.setTransform(86.4,9.8708);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#333333").s().p("AgEAGQgCgCAAgEQAAgDACgDQABAAABgBQAAAAABAAQAAgBABAAQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgBAAgDgDg");
	this.shape_27.setTransform(83.7,12.125);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#333333").s().p("AAGApIgEgSQgBgIgCAAIgFAAIAAAaIgJAAIAAhSIAJAAIAAAwIAFAAQACAAABgGIAEgSIAKAAIgDAKIgDAKIgBAFIgGADIAAAAQAFABABACQACACAAAFQACAMADAIg");
	this.shape_28.setTransform(80.95,8.75);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#333333").s().p("AAHAeIAAgpIgBgHQgBgDgEAAQgDAAgCAEQgCAFAAAJIAAAhIgJAAIAAg7IAJAAIAAABIgBAIIABABQAEgKAGAAQAMAAAAAPIAAAsg");
	this.shape_29.setTransform(76.875,9.875);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_30.setTransform(72.775,9.875);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#333333").s().p("AgIAgIgBAAIACAIIAAABIgJAAIAAhSIAJAAIAAASQAAAIgCAGIABAAQADgKAHAAQAIAAADAHQADAGABARQgBARgCAHQgEAHgIAAQgGAAgEgKgAgGgFQgBAEAAAMIABARQACAGAEAAQAEAAACgEQABgFAAgOQAAgNgBgEQgCgFgEAAQgEAAgCAGg");
	this.shape_31.setTransform(69,8.8);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#333333").s().p("AgFAZIAAgpIgFAAIAAgIIAFAAIAAgLIAIAAIAAALIAIAAIAAAIIgIAAIAAAnQAAAEAFAAIADAAIAAAIIgHABQgJAAAAgLg");
	this.shape_32.setTransform(65.575,9.375);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_33.setTransform(60.575,9.875);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#333333").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_34.setTransform(56.625,9.9);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#333333").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAHgBAOIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBAEAAAJIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_35.setTransform(51.0143,9.9);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#333333").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAHgBAOIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBAEAAAJIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_36.setTransform(47.1643,9.9);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#333333").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_37.setTransform(43.125,9.9);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#333333").s().p("AgOAiQgCgGAAgOIAAgSQAAgPADgIQAEgKAJgCQAJgBAEgDIACAKIgOACQgLADAAAYIAAAEIABAAQAAgHACgEQAEgFAGAAQAJAAADAKQACAGAAANQAAAPgCAGQgEAKgLAAQgJAAgFgKgAgFgFQgBAEAAAOQAAAQABAEQACADADAAQAFAAABgDQABgFABgPQgBgOgBgEQgBgEgFAAQgDAAgCAEg");
	this.shape_38.setTransform(39.1,8.575);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#333333").s().p("AgMAXQgEgHAAgQQAAgPAEgHQADgIAJAAQAKAAAEAIQADAHAAAPQAAAQgDAHQgEAIgKAAQgJAAgDgIgAgEgTQgCAFAAAOQAAAPACAFQABADADAAQAEAAABgDQACgFAAgPQAAgOgCgFQgBgDgEAAQgDAAgBADg");
	this.shape_39.setTransform(35.1,9.9);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#333333").s().p("AgQApIAAhQIAJAAIAAABIgCAIIABAAQAEgKAGAAQAIAAAEAHQACAHAAARQAAAQgDAHQgDAHgIAAQgHAAgDgLIgBABQACAGAAAIIAAAQgAgGgaIgBARQAAAMABAEQACAGAEAAQAEAAACgFQABgEAAgNQAAgOgBgFQgCgFgEAAQgEAAgCAHg");
	this.shape_40.setTransform(31.2,10.925);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#333333").s().p("AAOAlIAAgOIgbAAIAAAOIgIAAIAAgWIABAAQAIAAAAgZIAAgaIAdAAIAAAzIAFAAIAAAWgAgDgKQAAALgCAGQgBAGgEABIAAABIASAAIAAgrIgLAAg");
	this.shape_41.setTransform(26.675,10.575);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#333333").s().p("AgMAXQgEgHAAgQQAAgPAEgHQADgIAJAAQAKAAAEAIQADAHAAAPQAAAQgDAHQgEAIgKAAQgJAAgDgIgAgEgTQgCAFAAAOQAAAPACAFQABADADAAQAEAAABgDQACgFAAgPQAAgOgCgFQgBgDgEAAQgDAAgBADg");
	this.shape_42.setTransform(22.4,9.9);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#333333").s().p("AAHAnIAAhEIgNAAIAABEIgKAAIAAhNIAhAAIAABNg");
	this.shape_43.setTransform(18.2,9.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,151,31.5);


(lib.legal_gradient = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.lf(["rgba(255,221,45,0)","rgba(255,221,45,0.498)","#FFDD2D"],[0,0.639,1],0,-600,0,600).s().p("EhdvBdwMAAAi7fMC7fAAAMAAAC7fg");
	this.shape.setTransform(600,600);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1200,1200);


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
	this.shape.graphics.f("#212121").s().p("EhdvBdwMAAAi7fMC7fAAAMAAAC7fg");
	this.shape.setTransform(600,600);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1200,1200);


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
	this.shape.graphics.f("#333333").s().p("AAmB5IAAhWIgVAAQgNAAgFAGQgHAHgDARQgEAUgQAkIhTAAQAMgMAQgxQAOgqAtgDIAAgGQgTgBgPgGQgOgEgJgJQgJgJgEgKQgDgKAAgLQAAgXAMgPQANgQATgIQATgHAYAAICAAAIAADxgAgPhAQgIAIAAAOQAAAMAJAIQAKAIALAAIAfAAIAAg5IgiAAQgLAAgIAHg");
	this.shape.setTransform(192,83.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AhQBgQghggAAhAQAAg+AhghQAhgfA6AAQA2gBAaAbQAbAbgGAuIhBAAQAFgbgLgLQgKgMgUAAQgWAAgKARQgKARAAArQAAAfAFARQAFASAJAGQAJAGAPAAQAsAAgIg0IBBAAQADAWgFASQgFATgMANQgMAOgVAIQgVAHgdAAQg6ABghggg");
	this.shape_1.setTransform(167.0696,83.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AglB5IAAi0Ig7AAIAAg9IDBAAIAAA9Ig6AAIAAC0g");
	this.shape_2.setTransform(143.85,83.775);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgxB2QgXgIgOgRQgPgRgHgWQgHgWAAgdQAAgUAEgTQAEgUAKgQQAJgRAOgMQAOgMAVgGQAVgIAYABQAeAAAWAIQAWAJANAPQAMAPAGASQAFATAAAXQAAAWgCAOIiVAAQAAAcALASQAKARAWAAQAUABAJgJQAKgKAAgVIBDAAIAAAKQAAAkgdAVQgeATgyAAQgeABgYgKgAgXhCQgLAPgBAaIBQAAIAAgCQAAgcgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_3.setTransform(120.425,83.75);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AhFB6QgNgGgJgJQgJgLgFgMQgFgLAAgMQAAgRAGgOQAEgNAIgJQAIgIAMgIIAYgKIAbgHIAbgEIAbgBIAAgRQAAgRgIgIQgJgJgRAAQgUAAgJALQgIAMAEAQIhBAAQgCgOADgMQACgMAHgKQAIgMAMgHQAMgJAUgEQATgEAYAAQAZAAASADQATAFAMAHQALAGAHAMQAHAKADAMQADANAAAQIAACjIhLAAIAAgDQAAgIAHgZIgGgDQgXAtg0AAQgRABgOgGgAgBAIQgOADgIAGQgIAFgEAHQgDAHAAAJQAAAPAJAJQAKAIAPABQANAAAJgJQAIgIAEgMQADgNAAgPIAAgSQgUACgOADg");
	this.shape_4.setTransform(94.525,83.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("Ah1B3IAAg8IALACIAJgBIAHgEIAGgHIAEgLIADgQIACgWIABgaIAAgkIAAg7IDAAAIAADwIhNAAIAAi6IgpAAIAAARIgBAqIgCAiIgDAdIgGAWIgIASIgMANQgGAGgIADIgUAEIgXABg");
	this.shape_5.setTransform(68.175,83.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgxB2QgXgIgOgRQgPgRgHgWQgHgWAAgdQAAgUAEgTQAEgUAKgQQAJgRAOgMQAOgMAVgGQAVgIAYABQAeAAAWAIQAWAJANAPQAMAPAGASQAFATAAAXQAAAWgCAOIiVAAQAAAcALASQAKARAWAAQAUABAJgJQAKgKAAgVIBDAAIAAAKQAAAkgdAVQgeATgyAAQgeABgYgKgAgXhCQgLAPgBAaIBQAAIAAgCQAAgcgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_6.setTransform(42.925,83.75);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AA+CWIAAg7Ih7AAIAAA7IhHAAIAAh4IAEAAQAIAAAGgDQAHgFAFgGIAIgQIAEgTIADgXIACgWIABgXIAAg+IC/AAIAACzIAaAAIAAB4gAgWgIQgHAXgYALIAAAEIBUAAIAAh2IguAAQAAA5gHAXg");
	this.shape_7.setTransform(15.9,86.7);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AhaBfQghghAAg+QAAg9AhghQAfghA8AAQA7AAAgAhQAgAhAAA9QAAA+ggAhQggAhg7AAQg8AAgfghgAgfg7QgKARAAAqQABAeAEARQAFARAIAHQAKAHAOAAQAWAAAJgRQAKgRAAgsQAAgqgKgRQgKgSgVAAQgWAAgKASg");
	this.shape_8.setTransform(165,32.975);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("Ah1B3IAAg7IALABIAJgBIAHgDIAGgHIAEgMIADgQIACgWIABgbIAAgjIAAg7IDAAAIAADxIhNAAIAAi7IgpAAIAAASIgBApIgCAiIgDAcIgGAYIgIASIgMAMQgGAGgIACIgUAFIgXABg");
	this.shape_9.setTransform(137.175,33.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgxB3QgXgJgOgRQgPgRgHgWQgHgXAAgcQAAgUAEgUQAEgTAKgRQAJgQAOgMQAOgMAVgHQAVgGAYgBQAeAAAWAJQAWAIANAQQAMAPAGATQAFASAAAWQAAAXgCANIiVAAQAAAdALASQAKARAWABQAUgBAJgIQAKgKAAgWIBDAAIAAALQAAAkgdAVQgeATgyABQgegBgYgIgAgXhCQgLAOgBAbIBQAAIAAgDQAAgbgIgNQgJgNgUAAQgUAAgLAPg");
	this.shape_10.setTransform(111.875,32.95);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AA+CWIAAg6Ih7AAIAAA6IhHAAIAAh3IAEAAQAIAAAGgFQAHgEAFgGIAHgQIAGgUIACgVIACgYIAAgWIAAg+IDBAAIAAC0IAZAAIAAB3gAgWgIQgHAWgXALIAAAGIBSAAIAAh3IgtAAQAAA5gHAXg");
	this.shape_11.setTransform(84.9,35.9);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AA7CZIAAh9IAChDIAGgxIgHAAIgOA3QgKAggKAYIgzCCIhxAAIAAkwIBQAAIAAB8IgCBCIgGAxIAHACIAOg4QAKghAKgXIAziBIBxAAIAAEwg");
	this.shape_12.setTransform(45.9,29.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_4, new cjs.Rectangle(0,0,208,112.9), null);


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
	this.shape.setTransform(197.8,60.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgYAAgvQAAguAYgYQAZgXAqAAQAoAAAUATQATAUgEAjIgwAAQADgVgHgHQgIgJgPAAQgQAAgHAMQgIAMAAAgQAAAXAEANQAEAMAGAFQAHAFALAAQAgAAgFgnIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVABQgrgBgYgXg");
	this.shape_1.setTransform(179.3364,60.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgbBZIAAiEIgrAAIAAgtICOAAIAAAtIgrAAIAACEg");
	this.shape_2.setTransform(162.2,60.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_3.setTransform(144.925,60.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgGgIgEgJQgEgIAAgKQAAgLAEgKQAEgLAGgGQAFgGAJgFIASgIIAUgGIATgCIAVgBIAAgNQAAgMgHgGQgGgHgMABQgPAAgHAHQgGAJADANIgwAAQgBgLACgIQABgKAGgHQAFgJAJgGQAJgFAPgEQAOgEASABQASgBAOAEQANACAJAGQAIAFAGAJQAFAIACAIQACAKAAAMIAAB3Ig4AAIAAgCQAAgGAGgSIgFgDQgRAjgmAAQgMgBgKgEgAAAAGQgLACgGAFQgGADgCAGQgDAFAAAHQAAAKAHAHQAHAGAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_4.setTransform(125.775,60.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhPBZIAAixIBXAAQAgAAARAKQARAKAAAYQAAANgKAMQgKALgUAEIAAAEQAMAAAKAEQAJAEAFAGQAGAGACAGQACAGAAAHQAAAyhKAAgAgYA1IAbAAQAWAAAAgRQAAgJgGgFQgHgEgIAAIgcAAgAgYgRIAVAAQAJAAAGgFQAHgFAAgJQAAgJgGgEQgFgEgIAAIgYAAg");
	this.shape_5.setTransform(107.875,60.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_6.setTransform(87.425,60.575);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AhPBZIAAixIBXAAQAgAAARAKQARAKAAAYQAAANgKAMQgKALgUAEIAAAEQAMAAAKAEQAJAEAFAGQAGAGACAGQACAGAAAHQAAAyhKAAgAgYA1IAbAAQAWAAAAgRQAAgJgGgFQgHgEgIAAIgcAAgAgYgRIAVAAQAJAAAGgFQAHgFAAgJQAAgJgGgEQgFgEgIAAIgYAAg");
	this.shape_7.setTransform(67.875,60.575);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgeBcQgMgCgJgFQgKgGgGgHQgHgHgCgLQgCgLACgMIAsAAQgBANAIAGQAIAHAOAAQALgBAHgFQAIgEAAgLQAAgJgHgEQgHgEgLAAIgVAAIAAgkIAUAAQAKABAHgFQAGgFAAgJQAAgKgGgEQgHgGgKAAQgNABgIAFQgIAGACAMIgrAAQgGgfAUgPQAUgRAnABQAUAAARAEQARAGALALQAKALAAAQQAAARgKALQgKALgQADIAAADQASAEAKALQALALAAAQQAAAagWANQgWAOgmAAQgOgBgMgCg");
	this.shape_8.setTransform(49.6056,60.55);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgGgIgEgJQgEgIAAgKQAAgLAEgKQAEgLAGgGQAFgGAJgFIASgIIAUgGIATgCIAVgBIAAgNQAAgMgHgGQgGgHgMABQgPAAgHAHQgGAJADANIgwAAQgBgLACgIQABgKAGgHQAFgJAJgGQAJgFAPgEQAOgEASABQASgBAOAEQANACAJAGQAIAFAGAJQAFAIACAIQACAKAAAMIAAB3Ig4AAIAAgCQAAgGAGgSIgFgDQgRAjgmAAQgMgBgKgEgAAAAGQgLACgGAFQgGADgCAGQgDAFAAAHQAAAKAHAHQAHAGAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_9.setTransform(31.725,60.55);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AhYB7IAAjvIA5AAIAAABQAAAMgEANIAFACQAJgQAMgJQAKgJASAAQAhAAATAZQASAZAAAuQAAAXgFAQQgGATgJALQgKALgMAGQgNAGgPAAQgKAAgJgDQgJgEgGgFIgKgKIgHgKIgFACQAGASAAARIAAA0gAgXhHQgJAPAAAeQAAAcAJAPQAIANAOAAQANAAAJgNQAIgPAAgcQAAgegIgPQgJgOgNAAQgOAAgIAOg");
	this.shape_10.setTransform(12.775,63.4);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_11.setTransform(153.7364,24.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_12.setTransform(134.675,24.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_13.setTransform(115.075,24.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgeBcQgMgDgJgFQgKgFgGgHQgHgHgCgLQgCgLACgMIAsAAQgBAMAIAHQAIAGAOABQALAAAHgGQAIgFAAgJQAAgLgHgDQgHgEgLAAIgVAAIAAgjIAUAAQAKAAAHgFQAGgFAAgJQAAgKgGgFQgHgEgKgBQgNAAgIAGQgIAFACANIgrAAQgGgfAUgPQAUgQAngBQAUAAARAGQARAEALAMQAKALAAARQAAAQgKALQgKALgQADIAAAEQASACAKALQALAMAAAPQAAAagWAOQgWANgmAAQgOABgMgDg");
	this.shape_14.setTransform(96.5556,24.85);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_15.setTransform(77.575,24.875);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AhVBxIAAjhICVAAIAAAvIhaAAIAAAjIAdAAQAOAAAMACQALADALAFQALAGAIAIQAHAHAFAMQAEANAAAPQAAARgHAOQgHAOgMAJQgMAJgPAEQgQAFgRAAgAgaBBIAaAAQAZAAAAgYQAAgMgGgHQgHgGgMAAIgaAAg");
	this.shape_16.setTransform(57.625,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_3, new cjs.Rectangle(0,0,210.1,82.7), null);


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
	this.shape.graphics.f("#333333").s().p("AAcBZIAAg/IgQAAQgKAAgDAFQgFAEgCANQgDAPgMAaIg9AAQAIgIANgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgDgIQgDgHgBgJQAAgQAKgMQAKgMAOgFQAOgFASAAIBdAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAHAGAIAAIAXAAIAAgrIgZAAQgIAAgGAGg");
	this.shape.setTransform(184.35,60.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgYAAgvQAAguAYgYQAZgXAqAAQAoAAAUATQATAUgEAjIgwAAQADgVgHgHQgIgJgPAAQgQAAgHAMQgIAMAAAgQAAAXAEANQAEAMAGAFQAHAFALAAQAgAAgFgnIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVABQgrgBgYgXg");
	this.shape_1.setTransform(165.9364,60.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgbBZIAAiEIgrAAIAAgtICOAAIAAAtIgsAAIAACEg");
	this.shape_2.setTransform(148.8,60.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_3.setTransform(131.475,60.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AAcBZIAAg/IgQAAQgJAAgEAFQgFAEgCANQgDAPgMAaIg9AAQAJgIAMgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgDgIQgEgHAAgJQAAgQAKgMQAJgMAPgFQAOgFARAAIBfAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAGAGAJAAIAXAAIAAgrIgZAAQgIAAgGAGg");
	this.shape_4.setTransform(111.7,60.575);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhYB7IAAjvIA5AAIAAABQAAAMgEANIAFACQAJgQAMgJQAKgJASAAQAhAAATAZQASAZAAAuQAAAXgFAQQgGATgJALQgKALgMAGQgNAGgPAAQgKAAgJgDQgJgEgGgFIgKgKIgHgKIgFACQAGASAAARIAAA0gAgXhHQgJAPAAAeQAAAcAJAPQAIANAOAAQANAAAJgNQAIgPAAgcQAAgegIgPQgJgOgNAAQgOAAgIAOg");
	this.shape_5.setTransform(92.775,63.4);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_6.setTransform(72.575,60.55);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgcBZIAAiEIgrAAIAAgtICOAAIAAAtIgqAAIAACEg");
	this.shape_7.setTransform(55.25,60.575);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_8.setTransform(31.725,60.55);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_9.setTransform(12.125,60.575);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_10.setTransform(141.8864,24.85);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AgpB4IANgnIg9jIIA6AAIAJAgQAKAhAFAeQAGAeAAAMIAEAAQABgMAGgdQAFgeAJghIAJghIA5AAIhIDvg");
	this.shape_11.setTransform(123.325,27.975);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AAXBZQgFgGgHgTIgJgdQgCgNgMAAIgQAAIAABDIg4AAIAAixIA4AAIAABCIAPAAQAFAAADgCQADgDACgHIAKgdQAHgSAGgHIA8AAQgGAHgGAKIgKAZIgJAVQgEAKgHAFQgHAFgLADIAAACQANACAHAGQAHAFAEAMQARAuAPASg");
	this.shape_12.setTransform(105.45,24.875);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AhDBGQgXgYAAguQAAgtAXgYQAYgZArAAQAsAAAYAZQAXAYAAAtQAAAugXAYQgYAZgsAAQgrAAgYgZgAgXgsQgHANAAAfQAAAWADANQAEANAGAFQAHAFAKAAQAQAAAIgNQAHgNAAggQAAgfgHgNQgIgNgQAAQgPAAgIANg");
	this.shape_13.setTransform(84.975,24.875);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgdB+IAAgUQAAgOAEgMIgDgBQgFAHgLAEQgKAEgMAAQgNAAgNgEQgLgGgLgKQgLgLgGgTQgHgTAAgZQAAgTAEgQQAFgRAHgKQAHgLAJgHQAKgHAKgDQAKgDAKgBQAMAAALAFQAKAEAGAHIACgBQgEgNAAgNIAAgUIA7AAIAAAUQAAANgEANIACABQAGgHAKgEQALgFAMAAQAKABAKADQAKADAJAHQAKAHAHALQAHAKAEARQAFAQAAATQAAAVgFAPQgDARgIALQgHAKgJAHQgJAIgLACQgJADgKAAQgMAAgMgEQgKgEgGgHIgCABQAEALAAAPIAAAUgAAeglIAABLQAJAKANAAQAMAAAIgLQAHgMAAgZQAAgYgHgMQgIgMgMAAQgNAAgJALgAhHgkQgHAMgBAYQABAZAHAMQAIALAMAAQANAAAJgKIAAhLQgJgLgNAAQgMAAgIAMg");
	this.shape_14.setTransform(60.1,22);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_2, new cjs.Rectangle(0,0,196.7,82.7), null);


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
	this.shape.graphics.f("#333333").s().p("AAbBZIAAg/IgPAAQgJAAgEAFQgFAEgCANQgDAPgMAaIg8AAQAHgIANgkQAKggAhgCIAAgFQgOAAgLgEQgLgDgGgHQgGgGgDgIQgDgHAAgJQgBgQAKgMQAKgMAOgFQAOgFASAAIBdAAIAACxgAgLgvQgGAGAAAKQAAAJAHAGQAHAGAIAAIAWAAIAAgrIgYAAQgIAAgGAGg");
	this.shape.setTransform(229.45,60.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag7BHQgYgYAAgvQAAguAYgYQAZgXAqAAQAoAAAUATQATAUgEAjIgwAAQADgVgHgHQgIgJgPAAQgQAAgHAMQgIAMAAAgQAAAXAEANQAEAMAGAFQAHAFALAAQAgAAgFgnIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVABQgrgBgYgXg");
	this.shape_1.setTransform(211.0364,60.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgcBZIAAiEIgrAAIAAgtICOAAIAAAtIgqAAIAACEg");
	this.shape_2.setTransform(193.85,60.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgQADgOQADgOAIgMQAHgMAKgJQAKgJAQgFQAPgGARABQAXAAAQAGQAQAGAKAMQAJALAEANQAEAOAAARQAAAQgCAKIhuAAQAAAWAIAMQAIANAQABQAPgBAHgGQAGgHAAgQIAyAAIAAAHQAAAbgVAPQgWAPgmABQgWgBgRgGgAgRgwQgIAKgBAUIA7AAIAAgCQAAgUgGgKQgGgKgPABQgPAAgIALg");
	this.shape_3.setTransform(176.575,60.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgGgIgEgJQgEgIAAgKQAAgLAEgKQAEgLAGgGQAFgGAJgFIASgIIAUgGIATgCIAVgBIAAgNQAAgMgHgGQgGgHgMABQgPAAgHAHQgGAJADANIgwAAQgBgLACgIQABgKAGgHQAFgJAJgGQAJgFAPgEQAOgEASABQASgBAOAEQANACAJAGQAIAFAGAJQAFAIACAIQACAKAAAMIAAB3Ig4AAIAAgCQAAgGAGgSIgFgDQgRAjgmAAQgMgBgKgEgAAAAGQgLACgGAFQgGADgCAGQgDAFAAAHQAAAKAHAHQAHAGAMAAQAJAAAGgGQAHgGACgJQADgJAAgMIAAgMQgPAAgKADg");
	this.shape_4.setTransform(157.425,60.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AAXBZIAAg5QgUAFgUAAQgMAAgLgCQgLgDgJgGQgJgGgFgLQgFgLgBgPIAAhHIA6AAIAAA/QAAASAWAAQAMAAALgEIAAhNIA5AAIAACxg");
	this.shape_5.setTransform(138.65,60.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgYBMQgXgSgFgkIgRAAIAABDIg6AAIAAixIA6AAIAABEIARAAQAEgkAYgTQAWgTAnAAQAsAAAXAYQAXAZABAtQgBAugXAYQgXAZgsAAQgmAAgXgTgAAMgtQgHANAAAgQAAAhAHANQAGAMATAAQARAAAGgMQAHgNAAghQAAgggHgNQgGgMgRAAQgTAAgGAMg");
	this.shape_6.setTransform(115.65,60.55);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AhWBYIAAgsIAIABIAHgBIAFgCIAEgGIADgHIACgNIACgQIAAgUIAAgaIAAgrICOAAIAACxIg5AAIAAiJIgeAAIAAANIAAAfIgCAZIgCAVIgEARIgHANIgIAJQgFAEgGACIgOADIgRABg");
	this.shape_7.setTransform(90.725,60.65);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AAXBZQgFgGgHgTIgJgdQgCgNgMAAIgPAAIAABDIg5AAIAAixIA5AAIAABCIANAAQAGAAADgCQADgDACgHIAKgdQAHgSAGgHIA8AAQgGAHgGAKIgKAZIgIAVQgFAKgHAFQgHAFgLADIAAACQANACAHAGQAHAFAEAMQARAuAPASg");
	this.shape_8.setTransform(72.95,60.575);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AAuBvIAAgrIhbAAIAAArIg0AAIAAhYIADAAQAFAAAFgDQAFgDAEgFIAFgMIAEgOIACgQIABgRIABgRIAAguICNAAIAACFIATAAIAABYgAgQgFQgFAQgSAIIAAAEIA9AAIAAhYIghAAQAAAqgFASg");
	this.shape_9.setTransform(52.325,62.725);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AhDBGQgXgYAAguQAAgtAXgYQAYgZArAAQAsAAAYAZQAXAYAAAtQAAAugXAYQgYAZgsAAQgrAAgYgZgAgXgsQgHANAAAfQAAAWADANQAEANAGAFQAHAFAKAAQAQAAAIgNQAHgNAAggQAAgfgHgNQgIgNgQAAQgPAAgIANg");
	this.shape_10.setTransform(31.975,60.575);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AAYBZIAAiEIgvAAIAACEIg5AAIAAixIChAAIAACxg");
	this.shape_11.setTransform(11.975,60.575);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("Ag7BHQgYgXAAgwQAAguAYgXQAZgZAqAAQAoABAUATQATAUgEAjIgwAAQADgVgHgIQgIgIgPAAQgQAAgHANQgIAMAAAfQAAAXAEANQAEANAGAEQAHAEALABQAggBgFgmIAwAAQACAQgEAOQgDANgJALQgJAKgQAGQgQAFgVAAQgrABgYgYg");
	this.shape_12.setTransform(184.9864,24.85);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AgkBYQgRgHgLgMQgKgMgGgRQgFgRAAgUQAAgPADgOQADgPAIgMQAHgMAKgKQAKgIAQgFQAPgFARgBQAXABAQAGQAQAGAKAMQAJALAEAOQAEAOAAAQQAAAQgCAKIhuAAQAAAWAIANQAIANAQgBQAPAAAHgGQAGgHAAgQIAyAAIAAAIQAAAagVAPQgWAQgmgBQgWAAgRgGgAgRgxQgIAMgBATIA7AAIAAgCQAAgUgGgKQgGgJgPAAQgPgBgIALg");
	this.shape_13.setTransform(165.925,24.85);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AAZBZIAAhDIgyAAIAABDIg5AAIAAixIA5AAIAABCIAyAAIAAhCIA6AAIAACxg");
	this.shape_14.setTransform(146.325,24.875);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AgeBcQgMgDgJgFQgKgFgGgHQgHgHgCgLQgCgLACgMIAsAAQgBAMAIAHQAIAGAOABQALAAAHgGQAIgFAAgJQAAgLgHgDQgHgEgLAAIgVAAIAAgjIAUAAQAKAAAHgFQAGgFAAgJQAAgKgGgFQgHgEgKgBQgNAAgIAGQgIAFACANIgrAAQgGgfAUgPQAUgQAngBQAUAAARAGQARAEALAMQAKALAAARQAAAQgKALQgKALgQADIAAAEQASACAKALQALAMAAAPQAAAagWAOQgWANgmAAQgOABgMgDg");
	this.shape_15.setTransform(127.8056,24.85);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AAiBZIAAg2QAAgRADgaIAFgnIgEgBIgMAnQgJAZgJATIgYA2IhIAAIAAixIA3AAIAAA1QAAASgDAZIgFAoIAFAAIAMglIARgtIAYg2IBIAAIAACxg");
	this.shape_16.setTransform(108.825,24.875);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("AhVBxIAAjhICVAAIAAAvIhaAAIAAAjIAdAAQAOAAAMACQALADALAFQALAGAIAIQAHAHAFAMQAEANAAAPQAAARgHAOQgHAOgMAJQgMAJgPAEQgQAFgRAAgAgaBBIAaAAQAZAAAAgYQAAgMgGgHQgHgGgMAAIgaAAg");
	this.shape_17.setTransform(88.875,22.525);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#333333").s().p("AgtAXIAAgtIBbAAIAAAtg");
	this.shape_18.setTransform(72.425,24.975);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#333333").s().p("AgdBxIAAiuIg9AAIAAgzIC1AAIAAAzIg9AAIAACug");
	this.shape_19.setTransform(56.975,22.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_1, new cjs.Rectangle(0,0,241.8,82.7), null);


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
	this.shape.graphics.f("#333333").s().p("AAaA7IAAgsIgSAAQgKAAgDACQgFADgCAJQgFAUgDAKIgYAAQADgDADgLIAGgTQAHgRARgBIAAgEQgQABgJgJQgGgHgBgMQAAgXAVgIQAIgEAVAAIAjAAIAAB1gAgTgWQgBAKAIAGQAIAGAMgBIASAAIAAgpIgVAAQgYAAAAAUg");
	this.shape.setTransform(155.2,17.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgiAsQgLgPAAgcQAAgaALgRQANgSAYAAQAVAAALAMQAMAMgBAWIgUAAQABgegYAAQgMAAgIAMQgHALAAAVQAAAtAcAAQAKAAAGgGQAIgJgBgRIATABQABAVgLANQgMANgVAAQgYAAgNgRg");
	this.shape_1.setTransform(144.7289,17.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgJA7IAAhjIgmAAIAAgSIBfAAIAAASIgmAAIAABjg");
	this.shape_2.setTransform(134.2,17.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgiArQgMgPAAgbQAAgbAMgQQANgSAYAAQAVAAAMAOQAKAOABAVIgBAMIhHAAQgBAWAJAMQAIAKAMAAQAKAAAHgGQAHgGAAgOIAUABQgBATgMALQgLALgVAAQgXAAgNgSgAgRgjQgIAJAAAPIA0AAIAAgCQAAgfgZAAQgMAAgHAJg");
	this.shape_3.setTransform(123.4,17.675);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgjAzQgIgJAAgOQAAgaAXgJQAMgFAggDIAAgEQAAgagWAAQgKAAgGAGQgGAGACAKIgTAAQgBgRALgKQALgKAUAAQAoAAAAAqIAABNIgUAAIAAgCIADgWIgCAAQgIAagZAAQgRAAgKgKgAgOAFQgJAHAAANQAAAJAGAGQAGAGAKAAQAKAAAHgIQAHgIABgNQABgLgBgKQgbACgLAHg");
	this.shape_4.setTransform(111.925,17.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AgvAqQAJAAAEgCQAGgDABgKIAFhWIBGAAIAAB1IgUAAIAAhjIghAAIgFBLQgBANgIAGQgHAHgVAAg");
	this.shape_5.setTransform(100.35,17.725);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgjArQgLgPAAgbQAAgbAMgQQAOgSAWAAQAWAAAMAOQALAOgBAVIgBAMIhHAAQAAAWAJAMQAIAKAMAAQALAAAFgGQAIgGAAgOIAUABQgBATgMALQgMALgUAAQgYAAgNgSgAgRgjQgIAJgBAPIA1AAIAAgCQgBgfgZAAQgLAAgHAJg");
	this.shape_6.setTransform(89.6,17.675);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AAoBLIAAggIhOAAIAAAgIgSAAIAAgwIADAAQAPAAAEgbQADgKABhAIBHAAIAABlIAQAAIAAAwgAgRgEQgCAWgNAIIAAABIA1AAIAAhSIgiAAQgCAogCALg");
	this.shape_7.setTransform(78.1,19.225);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgkAtQgNgQAAgdQAAgcANgQQANgQAXAAQAYAAAMAQQAOAQAAAcQAAAdgOAQQgMAQgYAAQgXAAgNgQgAgUghQgHAMgBAVQABAWAHAMQAIALAMAAQANAAAHgLQAIgMAAgWQAAgVgIgMQgHgLgNAAQgLAAgJALg");
	this.shape_8.setTransform(62,17.675);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgvAqQAKAAACgCQAHgDABgKIAFhWIBGAAIAAB1IgUAAIAAhjIghAAIgFBLQgBANgIAGQgHAHgVAAg");
	this.shape_9.setTransform(49.85,17.725);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgjArQgLgPAAgbQAAgbAMgQQANgSAXAAQAWAAAMAOQALAOgBAVIgBAMIhGAAQAAAWAIAMQAIAKAMAAQALAAAFgGQAIgGAAgOIAUABQgBATgMALQgMALgUAAQgXAAgOgSgAgRgjQgIAJAAAPIA0AAIAAgCQAAgfgaAAQgLAAgHAJg");
	this.shape_10.setTransform(39.1,17.675);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AAoBLIAAggIhOAAIAAAgIgRAAIAAgwIACAAQAPAAAEgbQACgKAChAIBHAAIAABlIAPAAIAAAwgAgRgEQgCAWgOAIIAAABIA2AAIAAhSIgiAAQgCAogCALg");
	this.shape_11.setTransform(27.6,19.225);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AAjBMIAAhaQAAgZAFgVIgCAAQgGASgOAbIguBbIgbAAIAAiXIAVAAIAABXQAAAagEAVIACAAQAKgaAMgXIArhVIAbAAIAACXg");
	this.shape_12.setTransform(9.775,15.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sub_1, new cjs.Rectangle(0,0,163.4,33.1), null);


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
	this.shape.graphics.f("#FFDD2D").s().p("EsXYL3oMAAA3vPMYuxAAAMAAAXvPgEiy7BxOMFNHAAAMAAAi7fMlNHAAAg");
	this.shape.setTransform(1145.175,475.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.bf(img.background, null, new cjs.Matrix2D(1,0,0,1,-1066,-600)).s().p("EimjBdwMAAAi7fMFNHAAAMAAAC7fg");
	this.shape_1.setTransform(1066,600);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3919.7,-4386.2,10129.8,9723.3);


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


(lib.tbank_age = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// tbank_age_text
	this.instance = new lib.tbank_age_text("synched",0);
	this.instance.setTransform(15,12.5,1,1,0,0,0,7.5,4.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// tbank_age_rect
	this.instance_1 = new lib.tbank_age_rect("synched",0);
	this.instance_1.setTransform(15,12.5,1,1,0,0,0,15,12.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,30,25);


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
	this.instance_1.setTransform(75.5,15.8,1,1,0,0,0,75.5,15.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(18).to({startPosition:0},0).to({alpha:0},40).to({_off:true},1).wait(219).to({_off:false},0).to({alpha:1},35).wait(47));

	// legal_short
	this.instance_2 = new lib.legal_short("synched",0);
	this.instance_2.setTransform(150,15.8,1,1,0,0,0,150,15.8);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).wait(360));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,151,31.5);


(lib.fade = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(331));

	// st
	this.instance = new lib.background_color("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(330));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1200,1200);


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

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(223).to({_off:false},0).wait(1).to({regX:103,regY:58.1,scaleY:0.0507,x:103.1,y:61.1,alpha:0.0012},0).wait(1).to({scaleY:0.0531,y:60.8,alpha:0.0051},0).wait(1).to({scaleY:0.0573,y:60.2,alpha:0.0121},0).wait(1).to({scaleY:0.0638,y:59.35,alpha:0.0227},0).wait(1).to({scaleY:0.0729,y:58.1,alpha:0.0378},0).wait(1).to({scaleY:0.0854,y:56.45,alpha:0.0583},0).wait(1).to({scaleY:0.1021,y:54.25,alpha:0.0858},0).wait(1).to({scaleY:0.1243,y:51.2,alpha:0.1224},0).wait(1).to({scaleY:0.1542,y:47.25,alpha:0.1715},0).wait(1).to({scaleY:0.1955,y:41.7,alpha:0.2395},0).wait(1).to({scaleY:0.2558,y:33.65,alpha:0.3388},0).wait(1).to({regX:104,regY:57.1,scaleY:0.3537,x:104.1,y:20.2,alpha:0.5},0).wait(1).to({regX:103,regY:58.1,scaleY:0.5318,x:103.1,y:32,alpha:0.6377},0).wait(1).to({scaleY:0.7124,y:43.6,alpha:0.7775},0).wait(1).to({scaleY:0.8106,y:49.95,alpha:0.8534},0).wait(1).to({scaleY:0.8697,y:53.75,alpha:0.8992},0).wait(1).to({scaleY:0.9095,y:56.3,alpha:0.93},0).wait(1).to({scaleY:0.9377,y:58.15,alpha:0.9518},0).wait(1).to({scaleY:0.9582,y:59.4,alpha:0.9677},0).wait(1).to({scaleY:0.9732,y:60.4,alpha:0.9793},0).wait(1).to({scaleY:0.984,y:61.1,alpha:0.9877},0).wait(1).to({scaleY:0.9916,y:61.55,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:61.9,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:62.05,alpha:0.9994},0).wait(1).to({regX:104,regY:56.4,scaleY:1,x:104.1,y:61.15,alpha:1},0).wait(41).to({regX:103,regY:58.1,scaleY:0.9985,x:103.1,y:62.9,alpha:0.9976},0).wait(1).to({scaleY:0.9935,y:63.15,alpha:0.9898},0).wait(1).to({scaleY:0.9846,y:63.6,alpha:0.9759},0).wait(1).to({scaleY:0.9709,y:64.3,alpha:0.9546},0).wait(1).to({scaleY:0.9516,y:65.35,alpha:0.9244},0).wait(1).to({scaleY:0.9253,y:66.65,alpha:0.8833},0).wait(1).to({scaleY:0.8902,y:68.45,alpha:0.8284},0).wait(1).to({scaleY:0.8434,y:70.9,alpha:0.7553},0).wait(1).to({scaleY:0.7804,y:74.15,alpha:0.6569},0).wait(1).to({scaleY:0.6934,y:78.65,alpha:0.5209},0).wait(1).to({scaleY:0.5663,y:85.15,alpha:0.3224},0).wait(1).to({regX:104,regY:56.6,scaleY:0.36,x:104.1,y:95.2,alpha:0},0).wait(1).to({regX:103,regY:58.1,scaleY:0.2746,x:103.1,y:86.2},0).wait(1).to({scaleY:0.1879,y:76.55},0).wait(1).to({scaleY:0.1408,y:71.35},0).wait(1).to({scaleY:0.1125,y:68.2},0).wait(1).to({scaleY:0.0934,y:66.05},0).wait(1).to({scaleY:0.0799,y:64.55},0).wait(1).to({scaleY:0.07,y:63.4},0).wait(1).to({scaleY:0.0628,y:62.65},0).wait(1).to({scaleY:0.0576,y:62.05},0).wait(1).to({scaleY:0.054,y:61.65},0).wait(1).to({scaleY:0.0517,y:61.4},0).wait(1).to({scaleY:0.0504,y:61.25},0).wait(1).to({regX:104,regY:57,scaleY:0.05,x:104.1,y:61.15},0).to({_off:true},1).wait(47));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,208.1,117.6);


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

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(158).to({_off:false},0).wait(1).to({regX:105.1,regY:43.5,scaleY:0.0606,x:105.2,alpha:0.0012},0).wait(1).to({scaleY:0.0629,x:105.15,y:54.8,alpha:0.0051},0).wait(1).to({scaleY:0.0671,y:54.2,alpha:0.0121},0).wait(1).to({scaleY:0.0735,y:53.4,alpha:0.0227},0).wait(1).to({scaleY:0.0826,y:52.2,alpha:0.0378},0).wait(1).to({scaleY:0.0949,y:50.6,alpha:0.0583},0).wait(1).to({scaleY:0.1114,y:48.4,alpha:0.0858},0).wait(1).to({scaleY:0.1334,y:45.55,alpha:0.1224},0).wait(1).to({scaleY:0.163,y:41.65,alpha:0.1715},0).wait(1).to({scaleY:0.2039,y:36.3,alpha:0.2395},0).wait(1).to({scaleY:0.2636,y:28.45,alpha:0.3388},0).wait(1).to({regX:105,regY:41.9,scaleY:0.3605,x:105.05,y:15.15,alpha:0.5},0).wait(1).to({regX:105.1,regY:43.5,scaleY:0.5366,x:105.15,y:27,alpha:0.6377},0).wait(1).to({scaleY:0.7154,y:38.4,alpha:0.7775},0).wait(1).to({scaleY:0.8126,y:44.65,alpha:0.8534},0).wait(1).to({scaleY:0.8711,y:48.4,alpha:0.8992},0).wait(1).to({scaleY:0.9104,y:50.95,alpha:0.93},0).wait(1).to({scaleY:0.9383,y:52.7,alpha:0.9518},0).wait(1).to({scaleY:0.9587,y:54,alpha:0.9677},0).wait(1).to({scaleY:0.9735,y:55,alpha:0.9793},0).wait(1).to({scaleY:0.9842,y:55.65,alpha:0.9877},0).wait(1).to({scaleY:0.9917,y:56.15,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:56.45,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:56.6,alpha:0.9994},0).wait(1).to({regX:105,regY:41.3,scaleY:1,x:105.1,y:55.1,alpha:1},0).wait(35).to({regX:105.1,regY:43.5,scaleY:0.9986,x:105.2,y:57.35,alpha:0.9976},0).wait(1).to({scaleY:0.994,y:57.6,alpha:0.9898},0).wait(1).to({scaleY:0.9858,y:58.1,alpha:0.9759},0).wait(1).to({scaleY:0.9732,y:58.8,alpha:0.9546},0).wait(1).to({scaleY:0.9554,y:59.75,alpha:0.9244},0).wait(1).to({scaleY:0.9312,y:61.1,alpha:0.8833},0).wait(1).to({scaleY:0.8988,y:62.9,alpha:0.8284},0).wait(1).to({scaleY:0.8556,y:65.25,alpha:0.7553},0).wait(1).to({scaleY:0.7976,y:68.5,alpha:0.6569},0).wait(1).to({scaleY:0.7173,y:72.95,alpha:0.5209},0).wait(1).to({scaleY:0.6002,y:79.45,alpha:0.3224},0).wait(1).to({regX:105,regY:41.5,scaleY:0.41,x:105.1,y:89.15,alpha:0},0).wait(1).to({regX:105.1,regY:43.5,scaleY:0.3108,x:105.2,y:80.35},0).wait(1).to({scaleY:0.2102,y:70.65},0).wait(1).to({scaleY:0.1555,y:65.35},0).wait(1).to({scaleY:0.1226,y:62.2},0).wait(1).to({scaleY:0.1004,y:60.05},0).wait(1).to({scaleY:0.0847,y:58.55},0).wait(1).to({scaleY:0.0733,y:57.45},0).wait(1).to({scaleY:0.0649,y:56.6},0).wait(1).to({scaleY:0.0589,y:56},0).wait(1).to({scaleY:0.0547,y:55.65},0).wait(1).to({scaleY:0.0519,y:55.35},0).wait(1).to({scaleY:0.0505,y:55.25},0).wait(1).to({regX:105,regY:42,scaleY:0.05,x:105.1,y:55.1},0).to({_off:true},1).wait(118));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,210.2,106.1);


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

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(93).to({_off:false},0).wait(1).to({regY:42.5,scaleY:0.0507,y:55.75,alpha:0.0012},0).wait(1).to({scaleY:0.0531,y:55.45,alpha:0.0051},0).wait(1).to({scaleY:0.0573,y:54.9,alpha:0.0121},0).wait(1).to({scaleY:0.0638,y:54,alpha:0.0227},0).wait(1).to({scaleY:0.0729,y:52.75,alpha:0.0378},0).wait(1).to({scaleY:0.0854,y:51.1,alpha:0.0583},0).wait(1).to({scaleY:0.1021,y:48.85,alpha:0.0858},0).wait(1).to({scaleY:0.1243,y:45.85,alpha:0.1224},0).wait(1).to({scaleY:0.1542,y:41.85,alpha:0.1715},0).wait(1).to({scaleY:0.1955,y:36.25,alpha:0.2395},0).wait(1).to({scaleY:0.2558,y:28.15,alpha:0.3388},0).wait(1).to({regY:42,scaleY:0.3537,y:14.85,alpha:0.5},0).wait(1).to({regY:42.5,scaleY:0.5318,y:26.4,alpha:0.6377},0).wait(1).to({scaleY:0.7124,y:37.95,alpha:0.7775},0).wait(1).to({scaleY:0.8106,y:44.2,alpha:0.8534},0).wait(1).to({scaleY:0.8697,y:48,alpha:0.8992},0).wait(1).to({scaleY:0.9095,y:50.55,alpha:0.93},0).wait(1).to({scaleY:0.9377,y:52.35,alpha:0.9518},0).wait(1).to({scaleY:0.9582,y:53.65,alpha:0.9677},0).wait(1).to({scaleY:0.9732,y:54.6,alpha:0.9793},0).wait(1).to({scaleY:0.984,y:55.3,alpha:0.9877},0).wait(1).to({scaleY:0.9916,y:55.8,alpha:0.9935},0).wait(1).to({scaleY:0.9965,y:56.1,alpha:0.9973},0).wait(1).to({scaleY:0.9992,y:56.25,alpha:0.9994},0).wait(1).to({regY:41.3,scaleY:1,y:55.85,alpha:1},0).wait(35).to({regY:42.5,scaleY:0.9986,y:57.1,alpha:0.9976},0).wait(1).to({scaleY:0.9943,y:57.35,alpha:0.9898},0).wait(1).to({scaleY:0.9865,y:57.85,alpha:0.9759},0).wait(1).to({scaleY:0.9746,y:58.5,alpha:0.9546},0).wait(1).to({scaleY:0.9577,y:59.55,alpha:0.9244},0).wait(1).to({scaleY:0.9347,y:60.9,alpha:0.8833},0).wait(1).to({scaleY:0.9039,y:62.75,alpha:0.8284},0).wait(1).to({scaleY:0.863,y:65.2,alpha:0.7553},0).wait(1).to({scaleY:0.8079,y:68.5,alpha:0.6569},0).wait(1).to({scaleY:0.7317,y:73,alpha:0.5209},0).wait(1).to({scaleY:0.6205,y:79.65,alpha:0.3224},0).wait(1).to({regY:41.5,scaleY:0.44,y:89.9,alpha:0},0).wait(1).to({regY:42.5,scaleY:0.3325,y:80.85},0).wait(1).to({scaleY:0.2235,y:71.2},0).wait(1).to({scaleY:0.1643,y:66},0).wait(1).to({scaleY:0.1286,y:62.8},0).wait(1).to({scaleY:0.1046,y:60.7},0).wait(1).to({scaleY:0.0876,y:59.15},0).wait(1).to({scaleY:0.0752,y:58.1},0).wait(1).to({scaleY:0.0661,y:57.3},0).wait(1).to({scaleY:0.0596,y:56.75},0).wait(1).to({scaleY:0.0551,y:56.35},0).wait(1).to({scaleY:0.0521,y:56.05},0).wait(1).to({scaleY:0.0505,y:55.9},0).wait(1).to({regY:42,scaleY:0.05,y:55.85},0).to({_off:true},1).wait(183));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,196.8,108);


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

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(30).to({_off:false},0).wait(1).to({regY:42.5,scaleY:0.0508,y:53.4,alpha:0.0016},0).wait(1).to({scaleY:0.0533,y:52.95,alpha:0.0069},0).wait(1).to({scaleY:0.058,y:52.2,alpha:0.0164},0).wait(1).to({scaleY:0.0651,y:51,alpha:0.031},0).wait(1).to({scaleY:0.0752,y:49.3,alpha:0.0517},0).wait(1).to({scaleY:0.0891,y:47,alpha:0.0802},0).wait(1).to({scaleY:0.1079,y:43.8,alpha:0.1187},0).wait(1).to({scaleY:0.1333,y:39.55,alpha:0.1706},0).wait(1).to({scaleY:0.1681,y:33.7,alpha:0.2419},0).wait(1).to({scaleY:0.2176,y:25.35,alpha:0.3434},0).wait(1).to({regY:42.1,scaleY:0.2941,y:12.4,alpha:0.5},0).wait(1).to({regY:42.5,scaleY:0.4463,y:21.2,alpha:0.6078},0).wait(1).to({scaleY:0.6713,y:34.2,alpha:0.7672},0).wait(1).to({scaleY:0.7986,y:41.5,alpha:0.8574},0).wait(1).to({scaleY:0.8684,y:45.5,alpha:0.9068},0).wait(1).to({scaleY:0.9128,y:48.05,alpha:0.9382},0).wait(1).to({scaleY:0.943,y:49.8,alpha:0.9596},0).wait(1).to({scaleY:0.9641,y:51.05,alpha:0.9746},0).wait(1).to({scaleY:0.9789,y:51.85,alpha:0.9851},0).wait(1).to({scaleY:0.989,y:52.45,alpha:0.9922},0).wait(1).to({scaleY:0.9954,y:52.8,alpha:0.9968},0).wait(1).to({scaleY:0.9989,y:53,alpha:0.9992},0).wait(1).to({regY:41.3,scaleY:1,y:52.75,alpha:1},0).wait(35).to({regY:42.5,scaleY:0.9985,y:54,alpha:0.9976},0).wait(1).to({scaleY:0.9936,y:54.3,alpha:0.9898},0).wait(1).to({scaleY:0.9848,y:54.7,alpha:0.9759},0).wait(1).to({scaleY:0.9714,y:55.45,alpha:0.9546},0).wait(1).to({scaleY:0.9524,y:56.45,alpha:0.9244},0).wait(1).to({scaleY:0.9265,y:57.85,alpha:0.8833},0).wait(1).to({scaleY:0.8919,y:59.65,alpha:0.8284},0).wait(1).to({scaleY:0.8458,y:62.05,alpha:0.7553},0).wait(1).to({scaleY:0.7838,y:65.35,alpha:0.6569},0).wait(1).to({scaleY:0.6982,y:69.85,alpha:0.5209},0).wait(1).to({scaleY:0.5731,y:76.5,alpha:0.3224},0).wait(1).to({regY:41.4,scaleY:0.37,y:86.8,alpha:0},0).wait(1).to({regY:42.5,scaleY:0.3012,y:77.75},0).wait(1).to({scaleY:0.2315,y:68.15},0).wait(1).to({scaleY:0.1936,y:62.95},0).wait(1).to({scaleY:0.1708,y:59.8},0).wait(1).to({scaleY:0.1554,y:57.65},0).wait(1).to({scaleY:0.1445,y:56.2},0).wait(1).to({scaleY:0.1366,y:55.1},0).wait(1).to({scaleY:0.1308,y:54.25},0).wait(1).to({scaleY:0.1266,y:53.75},0).wait(1).to({scaleY:0.1237,y:53.3},0).wait(1).to({scaleY:0.1218,y:53.05},0).wait(1).to({scaleY:0.1208,y:52.9},0).wait(1).to({regY:41.9,scaleY:0.1205,y:52.75},0).to({_off:true},1).wait(248));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,241.8,102.1);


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

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(30).to({_off:false},0).wait(1).to({regX:81.9,regY:17.5,x:81.9,y:27.45,alpha:0.0009},0).wait(1).to({alpha:0.0039},0).wait(1).to({y:27.4,alpha:0.0092},0).wait(1).to({y:27.3,alpha:0.0175},0).wait(1).to({y:27.2,alpha:0.0294},0).wait(1).to({y:27,alpha:0.0458},0).wait(1).to({y:26.8,alpha:0.0683},0).wait(1).to({y:26.5,alpha:0.0991},0).wait(1).to({y:26.05,alpha:0.1424},0).wait(1).to({y:25.4,alpha:0.2068},0).wait(1).to({y:24.35,alpha:0.3139},0).wait(1).to({y:22.3,alpha:0.5171},0).wait(1).to({y:20.35,alpha:0.7146},0).wait(1).to({y:19.3,alpha:0.8166},0).wait(1).to({y:18.7,alpha:0.8773},0).wait(1).to({y:18.3,alpha:0.9175},0).wait(1).to({y:18,alpha:0.9456},0).wait(1).to({y:17.8,alpha:0.9656},0).wait(1).to({y:17.7,alpha:0.9797},0).wait(1).to({y:17.6,alpha:0.9894},0).wait(1).to({y:17.5,alpha:0.9956},0).wait(1).to({alpha:0.999},0).wait(1).to({regX:81.7,regY:20.8,x:81.7,y:20.8,alpha:1},0).wait(170).to({y:46.8,alpha:0},25,cjs.Ease.cubicInOut).to({_off:true},1).wait(112));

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

	// wave_light
	this.instance = new lib.wave_light("synched",0);
	this.instance.setTransform(349.05,351.55,0.07,0.07,0,0,0,1066.5,600.8);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({startPosition:0},0).to({alpha:1},40,cjs.Ease.quartInOut).wait(219).to({startPosition:0},0).to({alpha:0},45,cjs.Ease.quartInOut).wait(37));

	// wave_dark
	this.instance_1 = new lib.wave_dark("synched",0);
	this.instance_1.setTransform(348.95,351.5,0.07,0.07,0,0,0,1065.3,600.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},278).wait(82));

	// Layer_2
	this.instance_2 = new lib.background_color("synched",0);
	this.instance_2.setTransform(-249.55,-249.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(278).to({_off:false},0).wait(82));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-249.5,-249.5,1200,1200);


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

	// wave
	this.instance_1 = new lib.wave_light("synched",0);
	this.instance_1.setTransform(25883.05,25884.55,0.09,0.09,0,0,0,1067.5,601.2);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(33).to({_off:false},0).wait(1).to({regX:1145.2,regY:475.4,scaleX:0.0901,scaleY:0.0901,x:25890.05,y:25873.2,alpha:0.0009},0).wait(1).to({scaleX:0.0905,scaleY:0.0905,y:25873.15,alpha:0.0037},0).wait(1).to({scaleX:0.0911,scaleY:0.0911,x:25890.1,y:25873.05,alpha:0.0083},0).wait(1).to({scaleX:0.092,scaleY:0.092,x:25890.15,y:25872.95,alpha:0.015},0).wait(1).to({scaleX:0.0932,scaleY:0.0932,x:25890.3,y:25872.8,alpha:0.0237},0).wait(1).to({scaleX:0.0947,scaleY:0.0947,x:25890.35,y:25872.6,alpha:0.0346},0).wait(1).to({scaleX:0.0965,scaleY:0.0965,x:25890.5,y:25872.4,alpha:0.0476},0).wait(1).to({scaleX:0.0985,scaleY:0.0985,x:25890.7,y:25872.15,alpha:0.063},0).wait(1).to({scaleX:0.101,scaleY:0.101,x:25890.85,y:25871.85,alpha:0.0808},0).wait(1).to({scaleX:0.1037,scaleY:0.1037,x:25891.05,y:25871.5,alpha:0.1011},0).wait(1).to({scaleX:0.1068,scaleY:0.1068,x:25891.3,y:25871.1,alpha:0.124},0).wait(1).to({scaleX:0.1103,scaleY:0.1103,x:25891.6,y:25870.65,alpha:0.1496},0).wait(1).to({scaleX:0.1142,scaleY:0.1142,x:25891.9,y:25870.15,alpha:0.1781},0).wait(1).to({scaleX:0.1184,scaleY:0.1184,x:25892.25,y:25869.65,alpha:0.2095},0).wait(1).to({scaleX:0.1231,scaleY:0.1231,x:25892.6,y:25869.05,alpha:0.2441},0).wait(1).to({scaleX:0.1283,scaleY:0.1283,x:25893,y:25868.4,alpha:0.2819},0).wait(1).to({scaleX:0.1339,scaleY:0.1339,x:25893.4,y:25867.7,alpha:0.3231},0).wait(1).to({scaleX:0.14,scaleY:0.14,x:25893.85,y:25866.95,alpha:0.368},0).wait(1).to({scaleX:0.1466,scaleY:0.1466,x:25894.4,y:25866.1,alpha:0.4166},0).wait(1).to({scaleX:0.1537,scaleY:0.1537,x:25895,y:25865.25,alpha:0.4692},0).wait(1).to({scaleX:0.1614,scaleY:0.1614,x:25895.6,y:25864.25,alpha:0.526},0).wait(1).to({scaleX:0.1698,scaleY:0.1698,x:25896.2,y:25863.2,alpha:0.5873},0).wait(1).to({scaleX:0.1787,scaleY:0.1787,x:25896.95,y:25862.05,alpha:0.6534},0).wait(1).to({scaleX:0.1884,scaleY:0.1884,x:25897.7,y:25860.85,alpha:0.7244},0).wait(1).to({regX:1067.3,regY:601.5,scaleX:0.1988,scaleY:0.1988,x:25883.05,y:25884.6,alpha:0.8008},0).wait(1).to({regX:1145.2,regY:475.4,scaleX:0.2255,scaleY:0.2255,x:25900.6,y:25856.1,alpha:0.8019},0).wait(1).to({scaleX:0.2547,scaleY:0.2547,x:25902.85,y:25852.45,alpha:0.803},0).wait(1).to({scaleX:0.2865,scaleY:0.2865,x:25905.35,y:25848.45,alpha:0.8043},0).wait(1).to({scaleX:0.3211,scaleY:0.3211,x:25908,y:25844.1,alpha:0.8057},0).wait(1).to({scaleX:0.3588,scaleY:0.3588,x:25910.9,y:25839.3,alpha:0.8072},0).wait(1).to({scaleX:0.3999,scaleY:0.3999,x:25914.15,y:25834.15,alpha:0.8088},0).wait(1).to({scaleX:0.4448,scaleY:0.4448,x:25917.6,y:25828.5,alpha:0.8106},0).wait(1).to({scaleX:0.4939,scaleY:0.4939,x:25921.5,y:25822.3,alpha:0.8126},0).wait(1).to({scaleX:0.5477,scaleY:0.5477,x:25925.65,y:25815.5,alpha:0.8147},0).wait(1).to({scaleX:0.6067,scaleY:0.6067,x:25930.25,y:25808.05,alpha:0.8171},0).wait(1).to({scaleX:0.6718,scaleY:0.6718,x:25935.3,y:25799.85,alpha:0.8197},0).wait(1).to({scaleX:0.7438,scaleY:0.7438,x:25940.9,y:25790.8,alpha:0.8225},0).wait(1).to({scaleX:0.8237,scaleY:0.8237,x:25947.15,y:25780.7,alpha:0.8257},0).wait(1).to({scaleX:0.9129,scaleY:0.9129,x:25954.1,y:25769.45,alpha:0.8293},0).wait(1).to({scaleX:1.013,scaleY:1.013,x:25961.85,y:25756.85,alpha:0.8333},0).wait(1).to({scaleX:1.1262,scaleY:1.1262,x:25970.7,y:25742.55,alpha:0.8378},0).wait(1).to({scaleX:1.2552,scaleY:1.2552,x:25980.75,y:25726.3,alpha:0.8429},0).wait(1).to({scaleX:1.4032,scaleY:1.4032,x:25992.25,y:25707.6,alpha:0.8489},0).wait(1).to({scaleX:1.5744,scaleY:1.5744,x:26005.6,y:25686.05,alpha:0.8557},0).wait(1).to({scaleX:1.7733,scaleY:1.7733,x:26021.05,y:25660.95,alpha:0.8636},0).wait(1).to({scaleX:2.0032,scaleY:2.0032,x:26038.9,y:25631.95,alpha:0.8728},0).wait(1).to({scaleX:2.2624,scaleY:2.2624,x:26059.1,y:25599.25,alpha:0.8832},0).wait(1).to({scaleX:2.5401,scaleY:2.5401,x:26080.7,y:25564.25,alpha:0.8942},0).wait(1).to({scaleX:2.8161,scaleY:2.8161,x:26102.2,y:25529.45,alpha:0.9052},0).wait(1).to({scaleX:3.0716,scaleY:3.0716,x:26122.1,y:25497.2,alpha:0.9154},0).wait(1).to({scaleX:3.2976,scaleY:3.2976,x:26139.7,y:25468.7,alpha:0.9245},0).wait(1).to({scaleX:3.4937,scaleY:3.4937,x:26155,y:25444,alpha:0.9323},0).wait(1).to({scaleX:3.6635,scaleY:3.6635,x:26168.2,y:25422.55,alpha:0.9391},0).wait(1).to({scaleX:3.8111,scaleY:3.8111,x:26179.65,y:25403.95,alpha:0.945},0).wait(1).to({scaleX:3.9405,scaleY:3.9405,x:26189.75,y:25387.65,alpha:0.9501},0).wait(1).to({scaleX:4.0547,scaleY:4.0547,x:26198.65,y:25373.25,alpha:0.9547},0).wait(1).to({scaleX:4.1565,scaleY:4.1565,x:26206.6,y:25360.4,alpha:0.9587},0).wait(1).to({scaleX:4.2476,scaleY:4.2476,x:26213.65,y:25348.9,alpha:0.9624},0).wait(1).to({scaleX:4.3297,scaleY:4.3297,x:26220.05,y:25338.55,alpha:0.9657},0).wait(1).to({scaleX:4.4041,scaleY:4.4041,x:26225.85,y:25329.15,alpha:0.9686},0).wait(1).to({scaleX:4.4718,scaleY:4.4718,x:26231.1,y:25320.65,alpha:0.9713},0).wait(1).to({scaleX:4.5335,scaleY:4.5335,x:26235.9,y:25312.85,alpha:0.9738},0).wait(1).to({scaleX:4.5901,scaleY:4.5901,x:26240.3,y:25305.7,alpha:0.9761},0).wait(1).to({scaleX:4.642,scaleY:4.642,x:26244.35,y:25299.2,alpha:0.9781},0).wait(1).to({scaleX:4.6897,scaleY:4.6897,x:26248.1,y:25293.15,alpha:0.98},0).wait(1).to({scaleX:4.7338,scaleY:4.7338,x:26251.5,y:25287.55,alpha:0.9818},0).wait(1).to({scaleX:4.7744,scaleY:4.7744,x:26254.65,y:25282.5,alpha:0.9834},0).wait(1).to({scaleX:4.8119,scaleY:4.8119,x:26257.55,y:25277.75,alpha:0.9849},0).wait(1).to({scaleX:4.8467,scaleY:4.8467,x:26260.3,y:25273.35,alpha:0.9863},0).wait(1).to({scaleX:4.8788,scaleY:4.8788,x:26262.8,y:25269.3,alpha:0.9876},0).wait(1).to({scaleX:4.9085,scaleY:4.9085,x:26265.1,y:25265.55,alpha:0.9888},0).wait(1).to({scaleX:4.9361,scaleY:4.9361,x:26267.25,y:25262.1,alpha:0.9899},0).wait(1).to({scaleX:4.9615,scaleY:4.9615,x:26269.25,y:25258.85,alpha:0.9909},0).wait(1).to({scaleX:4.9851,scaleY:4.9851,x:26271.05,y:25255.9,alpha:0.9918},0).wait(1).to({scaleX:5.0069,scaleY:5.0069,x:26272.75,y:25253.2,alpha:0.9927},0).wait(1).to({scaleX:5.027,scaleY:5.027,x:26274.35,y:25250.6,alpha:0.9935},0).wait(1).to({scaleX:5.0456,scaleY:5.0456,x:26275.75,y:25248.3,alpha:0.9942},0).wait(1).to({scaleX:5.0627,scaleY:5.0627,x:26277.1,y:25246.1,alpha:0.9949},0).wait(1).to({scaleX:5.0784,scaleY:5.0784,x:26278.3,y:25244.1,alpha:0.9955},0).wait(1).to({scaleX:5.0928,scaleY:5.0928,x:26279.45,y:25242.3,alpha:0.9961},0).wait(1).to({scaleX:5.106,scaleY:5.106,x:26280.45,y:25240.7,alpha:0.9966},0).wait(1).to({scaleX:5.118,scaleY:5.118,x:26281.4,y:25239.15,alpha:0.9971},0).wait(1).to({scaleX:5.1289,scaleY:5.1289,x:26282.25,y:25237.75,alpha:0.9976},0).wait(1).to({scaleX:5.1387,scaleY:5.1387,x:26283,y:25236.55,alpha:0.998},0).wait(1).to({scaleX:5.1475,scaleY:5.1475,x:26283.7,y:25235.45,alpha:0.9983},0).wait(1).to({scaleX:5.1554,scaleY:5.1554,x:26284.3,y:25234.45,alpha:0.9986},0).wait(1).to({scaleX:5.1624,scaleY:5.1624,x:26284.85,y:25233.55,alpha:0.9989},0).wait(1).to({scaleX:5.1685,scaleY:5.1685,x:26285.3,y:25232.8,alpha:0.9991},0).wait(1).to({scaleX:5.1737,scaleY:5.1737,x:26285.75,y:25232.15,alpha:0.9994},0).wait(1).to({scaleX:5.1782,scaleY:5.1782,x:26286.1,y:25231.55,alpha:0.9995},0).wait(1).to({scaleX:5.1819,scaleY:5.1819,x:26286.4,y:25231.05,alpha:0.9997},0).wait(1).to({scaleX:5.1849,scaleY:5.1849,x:26286.6,y:25230.75,alpha:0.9998},0).wait(1).to({scaleX:5.1871,scaleY:5.1871,x:26286.75,y:25230.45,alpha:0.9999},0).wait(1).to({scaleX:5.1887,scaleY:5.1887,x:26286.9,y:25230.2,alpha:1},0).wait(1).to({scaleX:5.1896,scaleY:5.1896,x:26286.95,y:25230.1},0).wait(1).to({regX:1067.5,regY:601.2,scaleX:5.1899,scaleY:5.1899,x:25883.25,y:25884.3},0).to({_off:true},1).wait(231));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,52572.8,50463.1);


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
	mask.graphics.p("AKHVzQicAAiOg8QiJg6hqhqQhqhqg5iJQg8iPAAibIAAgMQAAicA8iOQA5iKBqhpQBqhpCJg6QCOg9CcAAITOAAQCbAACOA9QCKA6BqBpQBqBpA6CKQA8COAACcIAAAMQAACbg8CPQg6CJhqBqQhqBqiKA6QiOA8ibAAg");
	mask.setTransform(264.1761,139.489);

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
	mask.setTransform(264.1761,233.864);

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
p.nominalBounds = new cjs.Rectangle(0,0,49562.3,48917);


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

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(24).to({regX:39.8,regY:-14.9,x:39.8,y:-14.85},0).wait(1).to({y:-14.65},0).wait(1).to({y:-14.25},0).wait(1).to({y:-13.65},0).wait(1).to({y:-12.85},0).wait(1).to({y:-11.8},0).wait(1).to({y:-10.4},0).wait(1).to({y:-8.6},0).wait(1).to({y:-6.3},0).wait(1).to({y:-3.35},0).wait(1).to({y:0.55},0).wait(1).to({y:5.75},0).wait(1).to({y:13.1},0).wait(1).to({y:24.6},0).wait(1).to({y:44.05},0).wait(1).to({y:65.05},0).wait(1).to({y:77.65},0).wait(1).to({y:85.4},0).wait(1).to({y:90.75},0).wait(1).to({y:94.6},0).wait(1).to({y:97.5},0).wait(1).to({y:99.7},0).wait(1).to({y:101.4},0).wait(1).to({y:102.7},0).wait(1).to({y:103.65},0).wait(1).to({y:104.3},0).wait(1).to({y:104.75},0).wait(1).to({y:105},0).wait(1).to({regX:97.1,regY:69.2,x:97.1,y:189.2},0).wait(236).to({regX:39.8,regY:-14.9,x:39.8,y:105},0).wait(1).to({y:104.7},0).wait(1).to({y:104.15},0).wait(1).to({y:103.35},0).wait(1).to({y:102.15},0).wait(1).to({y:100.6},0).wait(1).to({y:98.5},0).wait(1).to({y:95.7},0).wait(1).to({y:91.9},0).wait(1).to({y:86.7},0).wait(1).to({y:79.05},0).wait(1).to({y:66.7},0).wait(1).to({y:44.2},0).wait(1).to({y:21.4},0).wait(1).to({y:9},0).wait(1).to({y:1.55},0).wait(1).to({y:-3.5},0).wait(1).to({y:-7.05},0).wait(1).to({y:-9.65},0).wait(1).to({y:-11.55},0).wait(1).to({y:-12.9},0).wait(1).to({y:-13.85},0).wait(1).to({y:-14.5},0).wait(1).to({y:-14.8},0).wait(1).to({regX:97.1,regY:69.2,x:97.1,y:69.2},0).wait(48));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-114.5,-168.5,438.9,560);


// stage content:
(lib._300x600 = function(mode,startPosition,loop,reversed) {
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
	// timeline functions:
	this.frame_0 = function() {
		var legalGradient = false,
			legalGradientSize = 6,
			ratio,
			pixelRatio,
			banWidth,
			banHeight,
			fade = this.fade,
			legal_gradient = this.legal_gradient,
			background = this.background;
		
			
		// width and height
		pixelRatio = window.devicePixelRatio;
		banWidth = stage.canvas.width / pixelRatio;
		banHeight = stage.canvas.height / pixelRatio;
		ratio = banWidth / banHeight;
		
		
		// resize
		function resizeMovieClip(clip, targetWidth, targetHeight) {
		    if (!clip || !clip.nominalBounds) {
		        console.warn("Invalid clip or clip has no nominalBounds");
		        return;
		    }
		    
		    var currentWidth = clip.nominalBounds.width;
		    var currentHeight = clip.nominalBounds.height;
		    
		    if (targetHeight === undefined) {
		        var scale = targetWidth / currentWidth;
		        clip.scaleX = clip.scaleY = scale;
		    } 
		
		    else {
		        clip.scaleX = targetWidth / currentWidth;
		        clip.scaleY = targetHeight / currentHeight;
		    }
		}
		
		if (legalGradient == true) {
			legal_gradient.visible = true;
		}
		else if (legalGradient == false) {
			legal_gradient.visible = false;
		}
		
		resizeMovieClip(legal_gradient, banWidth, banHeight/legalGradientSize);
		legal_gradient.x = banWidth / 2 + 20;
		legal_gradient.y = banHeight + 10;
		
		resizeMovieClip(fade, banWidth + 20, banHeight + 20);
		fade.x = -10;
		fade.y = -10;
		
		resizeMovieClip(background, banWidth + 20, banHeight + 20);
		background.x = -10;
		background.y = -10;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(360));

	// tbank_age
	this.instance = new lib.tbank_age();
	this.instance.setTransform(277,567.35,0.8,0.798,0,0,0,30.2,12.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(360));

	// legal_res
	this.instance_1 = new lib.legal_res();
	this.instance_1.setTransform(201.5,582.15,1,1,0,0,0,127,31.5);
	this.instance_1.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(360));

	// logo_switch
	this.instance_2 = new lib.logo_switch();
	this.instance_2.setTransform(150.05,36.1,0.8568,0.8571,0,0,0,52.7,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(360));

	// switch_offset_res
	this.instance_3 = new lib.switch_offset_res();
	this.instance_3.setTransform(141.1,380.05,1,1,0,0,0,97.1,129.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(360));

	// tagline_4
	this.instance_4 = new lib.tagline_4();
	this.instance_4.setTransform(150.55,226.55,1.0718,1.0718,0,0,0,104.6,59.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(360));

	// tagline_3
	this.instance_5 = new lib.tagline_3();
	this.instance_5.setTransform(150.6,205.9,1.0718,1.0718,0,0,0,105.7,54);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(360));

	// tagline_2
	this.instance_6 = new lib.tagline_2();
	this.instance_6.setTransform(151.15,206.15,1.0718,1.0718,0,0,0,99.5,54.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(360));

	// tagline_1
	this.instance_7 = new lib.tagline_1();
	this.instance_7.setTransform(151.3,206.3,1.0718,1.0718,0,0,0,122.1,52);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(360));

	// subline
	this.instance_8 = new lib.subline();
	this.instance_8.setTransform(150.55,286.3,1.0718,1.0718,0,0,0,82.2,30.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(360));

	// white_gradient_res
	this.instance_9 = new lib.white_gradient_res();
	this.instance_9.setTransform(98.7,-44.05,1,1,0,0,0,221.3,221.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(360));

	// wave_res
	this.instance_10 = new lib.wave_res();
	this.instance_10.setTransform(544.45,-234.55,1,1,0,0,0,26286.4,25231.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(360));

	// wave_start_res
	this.instance_11 = new lib.wave_start_res();
	this.instance_11.setTransform(471.9,301.55,1,1,0,0,0,24781.2,24458.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(360));

	// legal_gradient
	this.legal_gradient = new lib.legal_gradient("synched",0);
	this.legal_gradient.name = "legal_gradient";
	this.legal_gradient.setTransform(2046.75,900,1,1,0,0,0,600,1200);

	this.timeline.addTween(cjs.Tween.get(this.legal_gradient).wait(360));

	// background_color
	this.background = new lib.background_color("synched",0);
	this.background.name = "background";
	this.background.setTransform(-450,-300);

	this.timeline.addTween(cjs.Tween.get(this.background).wait(360));

	// fade
	this.fade = new lib.fade("synched",0);
	this.fade.name = "fade";
	this.fade.setTransform(-450,-300);

	this.timeline.addTween(cjs.Tween.get(this.fade).wait(360));

	// stageBackground
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1,3,true).p("EgY/gwbMAx/AAAMAAABg3Mgx/AAAg");
	this.shape.setTransform(150,300);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("EgY/AwcMAAAhg3MAx/AAAMAAABg3g");
	this.shape_1.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(360));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-300,0,2946.8,900);
// library properties:
lib.properties = {
	id: '17E7177170D2104EAB697643652CB5DE',
	width: 300,
	height: 600,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"background.jpg?1750174220685", id:"background"},
		{src:"background_black.jpg?1750174220685", id:"background_black"},
		{src:"300x600_atlas_P_1.png?1750174220517", id:"300x600_atlas_P_1"}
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