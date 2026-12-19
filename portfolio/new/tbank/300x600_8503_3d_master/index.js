(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"index_atlas_P_1", frames: [[259,216,206,181],[259,0,200,214],[0,0,257,318]]},
		{name:"index_atlas_NP_1", frames: [[0,0,800,800]]}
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



(lib._3d_background = function() {
	this.initialize(ss["index_atlas_NP_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.gb = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.min = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.sim = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(2);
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
	this.shape.graphics.rf(["rgba(255,255,255,0.498)","rgba(255,255,255,0)"],[0,1],-0.1,0,0,-0.1,0,257.9).s().p("A8KcLQrqrrgBwgQABwfLqrrQLrrqQfgBQQgABLrLqQLqLrABQfQgBQgrqLrQrrLqwgABQwfgBrrrqg");
	this.shape.setTransform(254.95,254.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,509.9,509.9);


(lib.tbank_logo_text = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AijAlQgLgLAAgRQAAgRALgKQAOgMAWAAQAWAAANAMQAMAKAAARQAAARgMALQgNAKgWABQgWgBgOgKgAiRgFQgGAFgBAJQABAJAGAFQAHAFALABQALgBAHgFQAGgFAAgJQAAgJgGgFQgHgGgLAAQgLAAgHAGgAD/AuIAAg2IgbAAIgBAUIgCASQgBALgHACQgDADgKAAIgJAAIAAgUIAKAAQACgPAAgTIAAgTIBGAAIAABJgACkAuIAAgrIgBAAIgnArIgSAAIAAhJIAVAAIAAApIABAAIAogpIATAAIAABJgABKAuIgEgMIgjAAIgDAMIgYAAIAdhJIAhAAIAdBJgAAqASIAWAAIgKgdIgCAAgAhJAuIAAhJIBKAAIAAAQIgzAAIAAALIAaAAQAQAAAHADQAIAGAAANQAAANgIAGQgHAFgQAAgAgyAdIAaAAIAHgBQACgCAAgEQAAgDgCgBQgCgCgFAAIgaAAgAjMAuIAAguIgBAAIgPAeIgSAAIgPgeIgBAAIAAAuIgXAAIAAhJIAdAAIATAkIABAAIATgkIAcAAIAABJgAB2gjIAAgMIAcACIAbgCIAAAMQgNACgOABQgOgBgOgCg");
	this.shape.setTransform(27.6,2.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.1,-1.9,55.5,9.5);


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
	this.shape.graphics.f("#FFFFFF").s().p("AnpHkQiBhKhJiBQhLiAAAiVIAAsCIX9AAIAAMCQAACVhKCAQhKCBiBBKInqEbg");
	this.shape.setTransform(8.9497,8.9497,0.1167,0.1167);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,17.9,17.9);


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
	this.shape.graphics.f("#333333").s().p("AigE8QAXgcANgtQAOgwAAg2IAAkWIhKAAQgzAAgrARQgqAQgZAdIAAjwIKzAAIAADwQgagdgpgQQgsgRgyAAIhKAAIAAEWQAAA3AOAvQANAtAXAcg");
	this.shape.setTransform(4.0526,3.6775,0.1167,0.1167);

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
	this.shape.graphics.f("#FFFFFF").s().p("AgHAkIAAgcIgaAAIAAgOIAaAAIAAgdIAPAAIAAAdIAaAAIAAAOIgaAAIAAAcg");
	this.shape.setTransform(11.675,5.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgXAmQgLgNAAgZQABgXAJgNQAKgMAOAAQAPAAAJALQAKANAAAYQABAYgKANQgKAMgPAAQgOAAgJgLgAgKgXQgEAJAAAOQAAAPAEAJQAEAJAGAAQAHAAADgJQAFgIAAgQQgBgggOAAQgGAAgEAJg");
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
	this.shape.graphics.f("#8D80E3").s().p("AhWB9QgaAAgSgTQgTgSAAgbIAAh5QAAgbATgSQASgTAaAAICtAAQAZAAAUATQASASAAAbIAAB5QAAAbgSASQgTATgaAAg");
	this.shape.setTransform(15,12.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,30,25);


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
	this.shape.graphics.f("#FFFFFF").s().p("AgEAGQgCgCAAgEQAAgDACgDQABAAABgBQAAAAABAAQAAAAABgBQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgCAAgCgDg");
	this.shape.setTransform(117.55,24.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgJAdIgFgFQgBgEAAgFQAAgHACgEQACgEAEgCIAHgEIAHgBIAAgGQAAgFgCgCQgBgCgEAAIgDABIgCADQgBACABAEIgIAAQgBgGABgEQACgEAEgCQAEgCAEAAQAEAAAEACQADABACAEQACAEAAAFIAAAsIgJAAIAAgBIAAgDIABgFIgBAAQgBAFgDACQgDADgDAAIgGgCgAAAABQgDACgCADQgBAEAAAEQAAAEACADQAAAAABABQAAAAABAAQAAABABAAQABAAAAAAQACAAADgDQACgEAAgHIAAgJQgFAAgCABg");
	this.shape_1.setTransform(114.425,22.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAPAeIgCggIAAgGIAAgGIAAgGIgBAAIgBAJIgCALIgDAaIgLAAIgDgaIgBgJIgBgHIAAgEIgCAAIABAGIgBAGIAAAGIgBAgIgKAAIAEg7IAOAAIAEAdIABALIAAAIIABAAIAAgIIABgLIAFgdIAOAAIADA7g");
	this.shape_2.setTransform(109.75,22.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgJAdIgFgFQgBgEAAgFQAAgHACgEQACgEAEgCIAHgEIAHgBIAAgGQAAgFgCgCQgBgCgEAAIgDABIgCADQgBACABAEIgIAAQgBgGABgEQACgEAEgCQAEgCAEAAQAEAAAEACQADABACAEQACAEAAAFIAAAsIgJAAIAAgBIAAgDIABgFIgBAAQgBAFgDACQgDADgDAAIgGgCgAAAABQgDACgCADQgBAEAAAEQAAAEACADQAAAAABABQAAAAABAAQAAABABAAQABAAAAAAQACAAADgDQACgEAAgHIAAgJQgFAAgCABg");
	this.shape_3.setTransform(104.975,22.625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgRAeIAAgJQABAAAAAAQABAAAAAAQABAAAAAAQAAAAAAAAQABAAAAgBQABAAAAgBQAAAAAAgBQABAAAAgBIABgLIABgTIAAgQIAbAAIAAA7IgKAAIAAgzIgIAAIAAAKIgBAUIgCANQgCAFgDACIgEABIgFAAg");
	this.shape_4.setTransform(100.85,22.6821);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAGAeIgBgFIgBgGIgCgHIgCgGQAAgBAAAAQAAgBAAAAQAAAAgBAAQAAAAAAAAIgFAAIAAAaIgJAAIAAg7IAJAAIAAAaIAFAAQAAAAAAgBQABAAAAAAQAAAAAAAAQAAgBAAAAIACgFIACgHIABgHIABgFIAKAAIgDAKIgDALIgCAGIgEACIAAAAQAEABABACQACACAAADIACALIADALg");
	this.shape_5.setTransform(97.35,22.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgIAcQgEgCgCgHQgCgHAAgMQAAgMACgGQACgHAEgDQAEgCAFAAQAFAAAEACQADADACAFQABAFAAAGIAAAKIgWAAIAAAOQABAFACACQACABACAAQAEAAABgEQACgDgBgGIAJAAQAAAFgBAFQgBAFgDADQgEADgHAAIAAAAQgFAAgDgDgAgFgTQgBAFAAAIIANAAIAAAAIgBgNQgBgDgFAAQgDAAgCADg");
	this.shape_6.setTransform(93.3125,22.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgPAnIAAhNIAMAAQAGAAAEACQAFADACAFQACAGAAAKQAAANgFAGQgFAHgJAAIgDAAIAAAZgAgGAFIADAAQADAAACgCQADgCAAgDIABgLIgBgJQAAgDgCgCQgCgCgEAAIgDAAg");
	this.shape_7.setTransform(89.525,21.7708);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgEAGQgBgCgBgEQABgDABgDQABAAABgBQAAAAABAAQAAgBABAAQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgCAAgCgDg");
	this.shape_8.setTransform(198.75,12.125);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgNAjQgFgEAAgKIABgGIAJAAIAAADIAAACQAAAGACACQACADAEAAQAFAAACgEQACgFAAgJQAAgJgBgDQgCgEgFAAQgCAAgDACQgCABgCAEIgJgBIADgqIAdAAIAAAJIgVAAIgBAMIgBAIIgBAGIABAAQACgDADgCQADgCAEAAQAIAAAEAHQADAFAAAMQAAANgFAHQgFAGgJABQgIgBgFgEg");
	this.shape_9.setTransform(195.225,9.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgSAnIAAgJIAOAAIAAg4IgBAAQgBAFgDADQgDADgFAAIAAgKQADAAAEgCIAFgEIAEgHIAGAAIAABEIAOAAIAAAJg");
	this.shape_10.setTransform(190.65,9.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgNAjQgEgFAAgJIALAAIAAAGQAAAAAAABQAAAAABABQAAAAAAABQABAAAAAAIAEABQADAAACgDIADgHIABgJIABgJIgCAAQAAAEgDACQgDADgEAAQgFAAgEgDQgEgCgCgGQgCgEAAgJQAAgNAFgHQAFgHAJAAQAHAAAEAEQAEADACAIQADAJAAANQAAALgCAKQgBAKgFAGQgEAFgJAAQgIAAgEgFgAgHgaQgCAFAAAJQAAAJACADQABAEAGAAQAEAAACgEQADgEgBgIQAAgIgBgFQgCgFgFAAQgGAAgBAEg");
	this.shape_11.setTransform(185.65,9.025);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgOAjQgEgGAAgJQgBgJADgFQACgFAHgBIAAgBQgGgCgCgEQgCgEAAgIQAAgJAEgGQAFgFAIAAQAJAAAEAFQAFAGAAAJQAAAIgCAEQgCAEgGACIAAABQAGABADAFQADAFgBAJQAAAJgEAGQgGAFgJAAQgIAAgGgFgAgHAHQgBADAAAIIAAAIQABADACACIAFAAIAGAAQACgCABgDIABgIQAAgIgCgDQgDgDgEAAIgBAAQgFAAgCADgAABgEQAEAAACgDQABgEAAgHIAAgHIgDgEQgCgBgDgBQgDABgCABQAAAAAAABQgBAAAAABQAAAAAAABQAAAAgBABIAAAHIABALQABADAFAAg");
	this.shape_12.setTransform(180.85,9);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgNAjQgFgEAAgKIABgGIAJAAIAAADIAAACQAAAGACACQACADAEAAQAFAAACgEQACgFAAgJQAAgJgBgDQgCgEgFAAQgCAAgDACQgCABgCAEIgJgBIADgqIAdAAIAAAJIgVAAIgBAMIgBAIIgBAGIABAAQACgDADgCQADgCAEAAQAIAAAEAHQADAFAAAMQAAANgFAHQgFAGgJABQgIgBgFgEg");
	this.shape_13.setTransform(176.025,9.1);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgLAjQgEgFgDgJQgCgIAAgNQAAgLACgJQADgJAEgFQAFgFAGAAQAHAAAFAFQAEAFADAJQACAJAAALQAAANgCAIQgDAJgEAFQgFAFgHAAQgGAAgFgFgAgIgWQgCAIAAAOQAAAPACAIQACAIAGAAQAGAAACgIQADgIgBgPQABgOgDgIQgCgIgGAAQgGAAgCAIg");
	this.shape_14.setTransform(171.25,9.025);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgLAjQgEgFgDgJQgCgIAAgNQAAgLACgJQADgJAEgFQAEgFAHAAQAHAAAFAFQAEAFADAJQACAJAAALQAAANgCAIQgDAJgEAFQgFAFgHAAQgHAAgEgFgAgIgWQgCAIABAOQgBAPACAIQADAIAFAAQAHAAACgIQACgIgBgPQABgOgCgIQgCgIgHAAQgFAAgDAIg");
	this.shape_15.setTransform(166.45,9.025);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgLAjQgFgFgCgJQgCgIAAgNQAAgLACgJQACgJAFgFQAFgFAGAAQAIAAAEAFQAFAFACAJQACAJAAALQAAANgCAIQgCAJgFAFQgEAFgIAAQgGAAgFgFgAgHgWQgDAIAAAOQAAAPADAIQACAIAFAAQAGAAADgIQACgIAAgPQAAgOgCgIQgDgIgGAAQgFAAgCAIg");
	this.shape_16.setTransform(161.65,9.025);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgMAyIARhjIAIAAIgRBjg");
	this.shape_17.setTransform(157.625,9.6);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgLAnQAAgPADgMQADgMAEgKQAEgLAFgHIAAgBIgZAAIAAgJIAjAAIAAAJQgFAHgEAKQgFALgCAMQgCANAAAPg");
	this.shape_18.setTransform(153.675,9.025);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgLAnQAAgPADgMQADgMAEgKQAEgLAFgHIAAgBIgZAAIAAgJIAjAAIAAAJQgFAHgEAKQgFALgCAMQgCANAAAPg");
	this.shape_19.setTransform(148.875,9.025);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgMAFIAAgIIAZAAIAAAIg");
	this.shape_20.setTransform(144.925,9.6);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AADAnIAAgTIgXAAIAAgIQADgGACgIIAEgSIABgSIAKAAQAAAJgBAKIgEARIgGANIAAABIAOAAIAAggIAKAAIAAAgIAIAAIAAAIIgIAAIAAATg");
	this.shape_21.setTransform(140.925,9.025);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgTAnIAAgJIAPAAIAAg4IAAAAQgCAFgDADQgDADgGAAIAAgKQAFAAACgCIAGgEIADgHIAHAAIAABEIAPAAIAAAJg");
	this.shape_22.setTransform(136.35,9.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgTAnIAAgJIAQAAIAAg4IgBAAQgCAFgDADQgDADgGAAIAAgKQAEAAAEgCIAFgEIAEgHIAGAAIAABEIAOAAIAAAJg");
	this.shape_23.setTransform(131.55,9.025);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgLAjQgFgFgCgJQgCgIAAgNQAAgLACgJQACgJAFgFQAFgFAGAAQAIAAAEAFQAFAFACAJQACAJAAALQAAANgCAIQgCAJgFAFQgEAFgIAAQgGAAgFgFgAgHgWQgDAIAAAOQAAAPADAIQACAIAFAAQAGAAADgIQACgIAAgPQAAgOgCgIQgDgIgGAAQgFAAgCAIg");
	this.shape_24.setTransform(126.55,9.025);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgLAjQgEgFgDgJQgCgIAAgNQAAgLACgJQADgJAEgFQAFgFAGAAQAHAAAFAFQAEAFADAJQACAJAAALQAAANgCAIQgDAJgEAFQgFAFgHAAQgGAAgFgFgAgIgWQgCAIAAAOQAAAPACAIQACAIAGAAQAGAAACgIQADgIgBgPQABgOgDgIQgCgIgGAAQgGAAgCAIg");
	this.shape_25.setTransform(121.75,9.025);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgMAFIAAgIIAZAAIAAAIg");
	this.shape_26.setTransform(117.825,9.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgLAjQgFgFgCgJQgCgIAAgNQAAgLACgJQACgJAFgFQAEgFAHAAQAIAAAEAFQAFAFACAJQACAJAAALQAAANgCAIQgCAJgFAFQgEAFgIAAQgHAAgEgFgAgHgWQgDAIAAAOQAAAPADAIQACAIAFAAQAGAAACgIQADgIAAgPQAAgOgDgIQgCgIgGAAQgFAAgCAIg");
	this.shape_27.setTransform(113.85,9.025);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgNAjQgFgFAAgKIABgFIAJAAIAAACIAAADQAAAGACADQACADAEgBQAEABACgEQACgDAAgHIgBgIQAAgBAAgBQAAAAAAgBQgBAAAAgBQAAAAgBgBQgCgCgDAAIgFAAIAAgHIAFAAQADAAACgCIADgEIAAgIQAAgHgCgDQgCgDgEAAQgDAAgCADQgCADAAAGIAAADIABACIgKAAIgBgCIAAgDQAAgKAFgFQAFgFAHAAQAJAAAFAEQAEAFAAALQABAHgDAFQgCAFgGABIAAABQAGABACAFQADAGgBAHQAAAHgCAFQgDAFgEACQgFACgEAAQgJAAgEgFg");
	this.shape_28.setTransform(109.0042,9.025);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgLAjQgFgFgCgJQgCgIAAgNQAAgLACgJQACgJAFgFQAEgFAHAAQAHAAAFAFQAEAFADAJQACAJAAALQAAANgCAIQgDAJgEAFQgFAFgHAAQgHAAgEgFgAgHgWQgDAIABAOQgBAPADAIQACAIAFAAQAHAAACgIQACgIgBgPQABgOgCgIQgCgIgHAAQgFAAgCAIg");
	this.shape_29.setTransform(104.25,9.025);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgTAnIAAgJQABAAAAAAQABAAABAAQAAAAAAgBQABAAAAAAQACgBABgEIABgOIABgWIAAgaIAeAAIAABNIgKAAIAAhEIgKAAIgBARIAAAaQgBALgCAFQgBAGgEACIgFABIgFAAg");
	this.shape_30.setTransform(99.375,9.045);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgHAnIgLgpIgDgOIgCgKIgBAAIABAMIAAAUIAAAhIgJAAIAAhMIAOAAIALApIACAOIACAKIABgBIgBgLIgBgTIAAgiIAJAAIAABMgAAMACIAAgEIATAAIAAAEgAANgLQgDgEAAgIQAAgIADgEQADgDAFAAQAGAAACADQADAEAAAIQAAAIgDAEQgCADgGAAQgFAAgDgDgAASgfIgBAIIABAHQAAABABABQAAAAAAAAQABABAAAAQABAAAAAAQABAAABAAQAAAAAAgBQABAAAAAAQAAgBAAgBIACgHIgCgIQAAAAAAgBQAAAAgBAAQAAgBAAAAQgBAAgBAAQAAAAgBAAQAAAAgBABQAAAAAAAAQgBABAAAAg");
	this.shape_31.setTransform(92,8.95);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AAHAeIAAgXIgDAAQgBAAAAAAQgBAAAAABQgBAAAAAAQgBABAAAAIgBAGIAAAFIgCAFIgCAFIgKAAIACgGIADgGIABgFQAAgEADgDQACgBAEgBIAAgBQgHgBgDgCQgEgEAAgIQAAgHACgDQACgEADgCQAEgBAFAAIAOAAIAAA7gAgDgTQgBACgBAHIABAGQABABAAAAQAAABAAAAQABABAAAAQAAAAABAAIADABIAFAAIAAgVIgFAAQgEAAgBACg");
	this.shape_32.setTransform(84.45,9.9);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AAIAeIAAgZIAAgGIABgIIAAgHIABgFIgBAAIgCAJIgEAOIgHAcIgMAAIAAg7IAJAAIAAAZIAAAGIgBAJIgBAHIAAAEIABAAIACgJIAEgOIAHgcIAMAAIAAA7g");
	this.shape_33.setTransform(80.425,9.9);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AgNAaQgDgEAAgJIAJAAQAAAGABACQACADAEgBQADABACgDQACgCAAgGQAAgEgCgDQgBgCgEAAIgGAAIAAgIIAGAAQADAAACgCQABgDAAgEIgBgIQgCgCgDAAQgEAAgBACQgCAEABAGIgJAAQgBgKAEgEQAEgFAIAAQAHAAAEADQAEAFAAAHQAAAGgCAEQgCAEgGAAIAAABQAGAAADADQADAEAAAHQAAAJgFAEQgEAEgIAAQgJAAgEgFg");
	this.shape_34.setTransform(76.2219,9.9);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_35.setTransform(72.175,9.9);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgIAdQgEgDgCgHQgCgHAAgMQAAgMACgGQACgHAEgDQAEgCAFAAQAFAAAEACQADAEACAEQABAFAAAFIAAALIgWAAIAAAOQABAFACACQACACACgBQAEAAABgDQACgEgBgGIAJAAQAAAFgBAFQgBAFgDADQgEADgHAAIAAAAQgFAAgDgCgAgFgTQgBAFAAAJIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCADg");
	this.shape_36.setTransform(68.1625,9.9);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AAKAlIAAgOIgbAAIAAg7IAJAAIAAAzIALAAIAAgzIAKAAIAAAzIAFAAIAAAWg");
	this.shape_37.setTransform(64.225,10.575);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AAIAeIAAgZIAAgGIABgIIAAgHIABgFIgBAAIgCAJIgEAOIgHAcIgMAAIAAg7IAJAAIAAAZIAAAGIgBAJIgBAHIAAAEIABAAIACgJIAEgOIAHgcIAMAAIAAA7g");
	this.shape_38.setTransform(59.725,9.9);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgRAeIAAgJQABAAAAAAQABAAAAAAQABAAAAAAQAAAAABAAQAAAAAAgBQABAAAAgBQAAAAAAgBQABAAAAgBIABgLIABgTIAAgQIAbAAIAAA7IgKAAIAAgzIgIAAIgBAKIAAAUQAAAIgCAFQgBAFgEACIgEABIgFAAg");
	this.shape_39.setTransform(55.25,9.9321);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgEAPIACgEIACgFIAAgEQgCAAgCgCQgCgBAAgFQABgEACgCQACgCABAAQABgBABAAQAAABABAAQAAAAABAAQAAABABABQACACAAAFIgBAIIgEAIQgCADgBACg");
	this.shape_40.setTransform(50.65,12.7958);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFFF").s().p("AgBAaIAIgaIgIgZIAGAAIAKAZIgKAagAgOAaIAKgaIgKgZIAIAAIAIAZIgIAag");
	this.shape_41.setTransform(47.6,9.8);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFFF").s().p("AgJAqQgDgDgCgEIgCgKIAAgLIAAgSQAAgJABgIQABgHAEgFQADgFAHgBIAIgCIAFgCIABAKIgDAAIgEABIgGABQgEACgDAEQgDAEgBAFIgBAMIAAAEIACAAIAAgHQABgEADgCQADgDAFAAQAGAAADAFQADAEABAHQABAGAAAHIAAALQgBAGgCAEQgBAFgEADQgDACgGAAQgFAAgEgCgAADAkQABAAAAgBQAAAAABAAQAAgBAAAAQABgBAAAAIABgHIAAgNIAAgMIgBgGQAAgBgBAAQAAgBAAAAQgBgBAAAAQAAAAgBAAIgDgBIgCABQAAAAgBAAQAAAAAAABQgBAAAAABQAAAAgBABIgBAGIAAAMIAAANIABAHQABAAAAABQAAAAABABQAAAAAAAAQABABAAAAQAAAAAAAAQABAAAAAAQABAAAAAAQAAAAAAAAQAAAAABAAQAAAAABAAQAAAAABAAQAAAAAAAAg");
	this.shape_42.setTransform(43.7083,8.575);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFFF").s().p("AgJAcQgEgEgCgHQgBgHAAgKQAAgJABgHQACgHAEgEQADgDAGAAQAHAAADADQAEAEACAHQABAHAAAJQAAAKgBAHQgCAHgEAEQgDADgHAAQgGAAgDgDgAADAWQABAAAAAAQABAAAAAAQAAgBAAAAQAAgBABAAIABgHIAAgNIAAgMIgBgHQgBAAAAgBQAAAAAAgBQAAAAgBAAQAAAAgBAAQAAgBAAAAQgBAAAAAAQgBAAAAAAQAAAAgBAAQAAAAAAAAQAAAAgBAAQAAAAgBAAQAAAAAAABQgBAAAAAAQAAAAgBAAQAAABAAAAQAAABgBAAIgBAHIgBAMIABANIABAHQABAAAAABQAAAAAAABQABAAAAAAQAAAAABAAQAAABAAAAQABAAAAAAQABAAAAAAQAAAAAAAAQABAAAAAAQAAAAABAAQAAAAABAAQAAAAAAgBg");
	this.shape_43.setTransform(39.65,9.9);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFFFFF").s().p("AARAnIgBgjIgBgUIAAgNIgBAAIAAAHIgBAIIgBAHIgEAqIgOAAIgFgpIgBgIIAAgIIgBgHIgBAAIAAANIgBAUIgBAjIgKAAIADhNIAQAAIAHAvIAAASIABAAIAAgIIABgKIAGgvIAQAAIACBNg");
	this.shape_44.setTransform(34.7,9.025);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#FFFFFF").s().p("AgMAFIAAgIIAZAAIAAAIg");
	this.shape_45.setTransform(30.225,9.6);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFFFF").s().p("AgEAnIAAhEIgNAAIAAgJIAiAAIAAAJIgMAAIAABEg");
	this.shape_46.setTransform(26.7,9.025);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFFFFF").s().p("AAIAaIgJgaIAJgZIAIAAIgLAZIALAagAgFAaIgKgaIAKgZIAHAAIgJAZIAJAag");
	this.shape_47.setTransform(22.8,9.8);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FFFFFF").s().p("AgLAjQgEgFgCgJIgBgVIABgUQACgJAEgFQAEgFAHAAQAIAAAEAFQAEAFACAJIABAUIgBAVQgCAJgEAFQgEAFgIAAQgHAAgEgFgAgFgbQgBADgBAHIAAARIAAASQABAHABADQACADADAAQAEAAACgDQACgDAAgHIAAgSIAAgRQAAgHgCgDQgCgDgEAAQgDAAgCADg");
	this.shape_48.setTransform(17.025,9.025);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFFFFF").s().p("AgLAjQgEgFgCgJIgBgVIABgUQACgJAEgFQAEgFAHAAQAIAAAEAFQAEAFACAJIABAUIgBAVQgCAJgEAFQgEAFgIAAQgHAAgEgFgAgFgbQgBADgBAHIAAARIAAASQABAHABADQACADADAAQAEAAACgDQACgDAAgHIAAgSIAAgRQAAgHgCgDQgCgDgEAAQgDAAgCADg");
	this.shape_49.setTransform(12.675,9.025);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFFFFF").s().p("AgLAjQgEgFgCgJIgBgVIABgUQACgJAEgFQAEgFAHAAQAIAAAEAFQAEAFACAJIABAUIgBAVQgCAJgEAFQgEAFgIAAQgHAAgEgFgAgFgbQgBADgBAHIAAARIAAASQABAHABADQACADADAAQAEAAACgDQACgDAAgHIAAgSIAAgRQAAgHgCgDQgCgDgEAAQgDAAgCADg");
	this.shape_50.setTransform(8.325,9.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,206,31.5);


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


(lib.legal_big = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AgIAIQgDgEAAgEQAAgEADgEQADgDAFAAQAGAAADADQADAEAAAEQAAAEgDAEQgDAEgGAAQgFAAgDgEg");
	this.shape.setTransform(249.75,210.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgOA1IgHgGQgDgDgBgGQgCgFAAgHQgBgLAFgIQAEgHAGgEQAGgEAHgCQAGgCAGAAIAAgMQABgIgDgEQgDgDgGAAQgEAAgEADQgDAEAAAIIAAACIgPAAIAAgDQAAgHACgFQADgGAEgDQAEgEAFgCIAIgBQAGAAAFABQAFACADAEQAEADADAGQABAFABAHIAABOIgQAAIAAgOIgBAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgEACgDAEQgDADgBAFIgBAKQAAAIADAEQACAEAGAAQAEAAAFgFQADgGAAgMIAAgSQgGgBgFACg");
	this.shape_1.setTransform(244.2,206.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AAZA0IgDhZIgBAAIgKBZIgVAAIgJhZIgCAAIgDBZIgQAAIAFhnIAaAAIAJBbIABAAIAKhbIAZAAIAFBng");
	this.shape_2.setTransform(236.125,206.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgDgFAAgHQAAgLAFgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADACAGQADAFAAAHIAABOIgPAAIAAgOIgCAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_3.setTransform(227.7,206.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgeA0IAAgPIADABQAAAAABAAQABAAAAAAQABgBAAAAQABAAAAgBQACgBABgDIABgJIABgPIAAg8IAxAAIAABoIgQAAIAAhaIgSAAIAAAuIAAASQAAAJgCAGQgCAFgEAEQgDADgHAAIgJgBg");
	this.shape_4.setTransform(220.475,206.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AANA0IgOguIgJAAIAAAuIgRAAIAAhnIARAAIAAAsIAJAAIAOgsIAPAAIgRAyIARA1g");
	this.shape_5.setTransform(214.35,206.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAJAAAFADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAACgFQADgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgEAEgJAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQAAgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_6.setTransform(207.3,206.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgbBEIAAiHIAUAAQAJAAAHACQAGADAEAFQAFAFADAIQABAJAAANQAAAXgIAMQgIALgTAAIgDAAIAAAsgAgKAJIADAAQAGAAADgBQAEgCACgEIABgKIABgPIgBgNQAAgEgBgFQgCgDgEgCQgCgCgGAAIgEAAg");
	this.shape_7.setTransform(200.65,205.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgIAIQgDgEAAgEQAAgEADgEQADgDAFAAQAGAAADADQADAEAAAEQAAAEgDAEQgDAEgGAAQgFAAgDgEg");
	this.shape_8.setTransform(192,210.825);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgVAvQgGgGAAgPIAAhOIAQAAIAABIQAAAJACAFQABAFAHAAQAHAAADgIQADgIAAgQIAAg7IAQAAIAABoIgPAAIAAgOIgCAAQgCAGgEAFQgFAEgHAAQgJAAgFgGg");
	this.shape_9.setTransform(186.425,206.7);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgSA1IAAhoIAOAAIAAAQIACAAQABgHAEgFQAFgFAIAAIACAAIABAAIAAAUIgCAAIgFgBIgDAAQgFAAgDACQgBACgBAEIgBANIAAAPIAAAyg");
	this.shape_10.setTransform(180.85,206.6);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AgIAIQgDgEAAgEQAAgEADgEQADgDAFAAQAGAAADADQADAEAAAEQAAAEgDAEQgDAEgGAAQgFAAgDgEg");
	this.shape_11.setTransform(176.1,210.825);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AAMBIIgOguIgIAAIAAAuIgQAAIAAiQIAQAAIAABUIAIAAIAOgrIAOAAIgQAxIARA2g");
	this.shape_12.setTransform(171.35,204.65);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AALA1IAAhIIAAgIIgBgGIgDgDQgCgCgDAAQgIAAgCAJQgDAHAAAQIAAA7IgQAAIAAhoIAPAAIAAAOIACAAQACgHAEgEQAEgEAIAAQAJAAAFAGQAGAGAAAOIAABPg");
	this.shape_13.setTransform(164.3,206.6);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgDgFAAgHQAAgLAFgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADACAGQADAFAAAHIAABOIgQAAIAAgOIgBAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_14.setTransform(157.05,206.6);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AgGBFQgEgDgBgFIgBAAIAAAKIgQAAIAAiQIAQAAIAAAzIABAAQABgFAEgEQAEgDAGAAQAHAAAFADQAEADADAGQADAHACAKQABAKAAAOQAAAPgBAMQgCAJgDAHQgDAGgFADQgFADgGAAQgGAAgEgFgAgGgSQgDACgCAGIgBAMIAAARIAAASIABAMQACAFADADQACADAEAAQADAAADgCQACgDACgFIACgMIAAgTIAAgTIgCgMQgCgFgCgCQgDgCgDAAQgEAAgCADg");
	this.shape_15.setTransform(150.4,204.75);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AABA+IgFgCIgEgGIgBgKIAAhIIgKAAIAAgOIAKAAIAAgVIAPAAIAAAVIAOAAIAAAOIgOAAIAABFQAAAEACABQACACAFAAIACAAIADAAIAAAOIgGABIgGAAIgHgBg");
	this.shape_16.setTransform(144.325,205.7);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("AgIAIQgDgEAAgEQAAgEADgEQADgDAFAAQAGAAADADQADAEAAAEQAAAEgDAEQgDAEgGAAQgFAAgDgEg");
	this.shape_17.setTransform(140.1,210.825);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAADgFQACgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgFAEgHAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQABgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_18.setTransform(134.75,206.65);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#333333").s().p("AgHBIIAAiQIAPAAIAACQg");
	this.shape_19.setTransform(129.7,204.65);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#333333").s().p("AgHBEIAAhoIAPAAIAABogAgHgzQgDgDABgDQgBgEADgDQADgDAEAAQAGAAACADQADADgBAEQABADgDADQgCADgGAAQgEAAgDgDg");
	this.shape_20.setTransform(126.4,205.075);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#333333").s().p("AgGBFQgEgDgBgFIgBAAIAAAKIgQAAIAAiQIAQAAIAAAzIABAAQABgFAEgEQAEgDAGAAQAHAAAFADQAEADADAGQAEAHABAKQABAKAAAOQAAAPgBAMQgCAJgDAHQgDAGgFADQgFADgGAAQgGAAgEgFgAgHgSQgCACgBAGIgCAMIAAARIAAASIACAMQABAFACADQADADAEAAQAEAAACgCQACgDACgFIABgMIABgTIgBgTIgBgMQgCgFgCgCQgCgCgEAAQgEAAgDADg");
	this.shape_21.setTransform(121.35,204.75);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgKQABgKADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAKIABAWIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_22.setTransform(114.075,206.65);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#333333").s().p("AAgA1IAAhIQAAgIgCgGQgBgFgHAAQgIAAgDAJQgDAHAAAQIAAA7IgPAAIAAhIQAAgIgCgGQgBgFgHAAQgIAAgDAJQgDAHAAAQIAAA7IgQAAIAAhoIAPAAIAAAOIACAAQACgHAEgEQAFgEAIAAQAHAAAEAEQAFAEACAJIABAAQADgHAEgFQAEgFAJAAQAJAAAFAGQAGAGAAAOIAABPg");
	this.shape_23.setTransform(105.075,206.6);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#333333").s().p("AgIAuQgDgEAAgFQAAgEADgEQADgDAFAAQAGAAADADQADAEAAAEQAAAFgDAEQgDAEgGAAQgFAAgDgEgAgIgcQgDgFAAgEQAAgFADgDQADgEAFAAQAGAAADAEQADADAAAFQAAAEgDAFQgDADgGAAQgFAAgDgDg");
	this.shape_24.setTransform(94.4,207.05);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#333333").s().p("AALA0IAAgpIgGAAIgPApIgQAAIAQgrQgIgCgEgHQgEgHAAgNIABgMQABgHADgDQADgFAGgCQAGgDAIABIAZAAIAABngAgDglQgBABAAAAQgBAAAAAAQgBABAAAAQgBAAAAABIgBAFIgBAJIABAJIABAGQAAAAABAAQAAABABAAQAAAAABABQAAAAABAAIAEABIAKAAIAAgkIgJAAIgFABg");
	this.shape_25.setTransform(88.725,206.65);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_26.setTransform(81.425,206.65);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_27.setTransform(74.1,206.65);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEADAFQADAGACAHQABAIAAAIIAAAOIgoAAIAAAGIABARQABAGABAEQACADACABIAGABQAGAAADgFQACgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgFAEgHAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQgBgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_28.setTransform(67.05,206.65);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#333333").s().p("AALA0IAAgrIgHABIgGABIgJgBQgFgBgDgDQgDgCgCgEQgCgDAAgFIAAgrIAQAAIAAAoQABAFADACQADACADAAIAGAAIAFgCIAAgvIAQAAIAABng");
	this.shape_29.setTransform(60.1,206.65);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_30.setTransform(52.875,206.65);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_31.setTransform(45.55,206.65);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#333333").s().p("AgOA1IgGgGQgEgDgCgGQgBgFAAgHQAAgLAEgIQAEgHAGgEQAGgEAHgCQAHgCAFAAIAAgMQAAgIgCgEQgDgDgGAAQgEAAgEADQgEAEABAIIAAACIgPAAIAAgDQAAgHACgFQADgGADgDQAEgEAFgCIAJgBQAHAAAEABQAFACADAEQAFADACAGQABAFAAAHIAABOIgOAAIAAgOIgCAAQgCAGgEAFQgFAEgHAAIgIgBgAABAAQgDACgEAEQgDADgBAFIgBAKQAAAIACAEQAEAEAFAAQAEAAAEgFQAEgGAAgMIAAgSQgGgBgFACg");
	this.shape_32.setTransform(38.3,206.6);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAFADADAGQACAHABAKQACALAAAOQAAAQgCAKQgBAKgDAGQgDAHgFACQgEADgHAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgHg3QgCADgBAFIgCANIAAARIAAARIACANQABAFACACQADADAEAAQADAAADgCQADgCABgFIABgNIABgSIgBgTIgBgNQgBgFgDgCQgDgCgDAAQgEAAgDADg");
	this.shape_33.setTransform(31.65,208.425);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#333333").s().p("AgTA0IAAhnIAnAAIAAANIgXAAIAABag");
	this.shape_34.setTransform(25.75,206.65);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgKQABgKADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAKIABAWIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_35.setTransform(19.425,206.65);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_36.setTransform(9.025,206.65);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#333333").s().p("AALA0IAAgpIgGAAIgPApIgQAAIAQgrQgIgCgEgHQgEgHAAgNIABgMQABgHADgDQADgFAGgCQAGgDAIABIAZAAIAABngAgDglQgBABAAAAQgBAAAAAAQgBABAAAAQAAAAgBABIgBAFIgBAJIABAJIABAGQABAAAAAAQAAABABAAQAAAAABABQAAAAABAAIAEABIAKAAIAAgkIgJAAIgFABg");
	this.shape_37.setTransform(216.825,182.8);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_38.setTransform(209.525,182.8);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#333333").s().p("AgaA0IAAhnIAaAAQANAAAGAFQAHAHAAAOIgBAHQgBAEgDADQgBADgFADQgEADgGAAIAAACQAHAAAEACQAEACADADQACAEABAEIABAIQABAJgDAGQgDAGgEADQgEADgGABIgLABgAgKAnIAIAAQAIAAACgFQADgDgBgJQAAgJgCgDQgEgEgFAAIgJAAgAgKgHIAIAAQAGAAADgEQADgEgBgIQAAgIgBgDQgCgEgGAAIgKAAg");
	this.shape_39.setTransform(202.55,182.8);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_40.setTransform(195.425,182.8);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#333333").s().p("AgeA0IAAgPIADABQAAAAABAAQABAAAAAAQABgBAAAAQABAAAAgBQACgBABgDIABgJIABgPIAAg8IAxAAIAABoIgQAAIAAhaIgSAAIAAAuIAAASQAAAJgCAGQgCAFgEAEQgDADgHAAIgJgBg");
	this.shape_41.setTransform(187.975,182.85);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAGIAAALIgQAAIAAgLQAAgIgCgEQgCgEgHgBQgDABgCABQgCACgBAFQgCAEAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_42.setTransform(181.525,182.8);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#333333").s().p("AgMBHIAFgdIgVhwIARAAIALBOIABAAIAMhOIAQAAIgbCNg");
	this.shape_43.setTransform(175.2,184.675);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAJAAAFADQAGAEADAFQACAGABAHQACAIAAAIIAAAOIgoAAIAAAGIABARQABAGABAEQACADADABIAFABQAGAAACgFQADgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgFAEgJAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQgBgNgCgHQgCgGgIgBQgHABgCAGg");
	this.shape_44.setTransform(165.85,182.8);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#333333").s().p("AAXA0IAAhnIARAAIAABngAgnA0IAAhnIARAAIAAAlIAJAAQAJAAAEACQAGADADAEQADAFABAFIABAOIgBANQgBAGgDAEQgDAFgGADQgEACgKAAgAgWAnIAIAAQAIgBACgEQACgEAAgLQAAgLgCgFQgCgDgHAAIgJAAg");
	this.shape_45.setTransform(157.675,182.8);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_46.setTransform(149.25,182.8);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#333333").s().p("AgQBGQgGgEgDgIQgDgIAAgKIgBgTIAAggIABgXQACgKADgHQAEgHAGgEQAGgEAIgDIAWgFIACAOIgVAFQgHABgEAEQgFADgCAGQgDAGgBAHIgBARIAAAKIACAAIABgLIADgKQADgEAEgCQAFgDAHAAQAIAAAFAFQAFAEACAIQACAHABAIIABAUIgBATQgBAKgDAIQgDAIgGAEQgGAFgKAAQgKAAgGgFgAgFgSQgDACgBAEIgCAMIgBAVIABAWIACAMQABAEADABIAFABIAGgBQACgBACgEIACgMIABgWIgBgVIgCgMQgCgEgCgCIgGgBIgFABg");
	this.shape_47.setTransform(142.225,180.725);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_48.setTransform(135.075,182.8);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAFADADAGQADAHAAAKQACALAAAOQAAAQgCAKQgBAKgDAGQgDAHgFACQgFADgGAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgHg3QgCADgBAFIgCANIAAARIAAARIACANQABAFACACQADADAEAAQAEAAACgCQACgCACgFIABgNIABgSIgBgTIgBgNQgCgFgCgCQgCgCgEAAQgEAAgDADg");
	this.shape_49.setTransform(128.2,184.575);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#333333").s().p("AAZBAIAAgXIgwAAIAAAXIgPAAIAAgkIAIAAQADgMADgQQADgQAAgTIAAgbIAzAAIAABaIAJAAIAAAkgAgGgjQAAASgCARQgDAQgDAMIAbAAIAAhNIgTAAg");
	this.shape_50.setTransform(120.275,183.9);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_51.setTransform(112.675,182.8);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#333333").s().p("AANBEIAAh4IgZAAIAAB4IgRAAIAAiHIA7AAIAACHg");
	this.shape_52.setTransform(105.275,181.25);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#333333").s().p("AgIAIQgDgEAAgEQAAgEADgEQADgDAFAAQAGAAADADQADAEAAAEQAAAEgDAEQgDAEgGAAQgFAAgDgEg");
	this.shape_53.setTransform(96.5,186.975);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#333333").s().p("AgeA0IAAgPIADABQAAAAABAAQABAAAAAAQABgBAAAAQABAAAAgBQACgBABgDIABgJIABgPIAAg8IAxAAIAABoIgQAAIAAhaIgSAAIAAAuIAAASQAAAJgCAGQgCAFgEAEQgDADgHAAIgJgBg");
	this.shape_54.setTransform(90.575,182.85);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#333333").s().p("AANBEIAAhPIgCAAIgQBPIgXAAIAAhoIARAAIAABPIABAAIAQhPIAXAAIAABogAgPg0QgGgGAAgJIANAAQAAAEACADQADACADAAQAGAAACgCQACgDAAgEIANAAQAAAJgHAGQgGAGgKAAQgJAAgGgGg");
	this.shape_55.setTransform(83.525,181.225);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#333333").s().p("AgOA1IgGgGQgDgDgDgGQgCgFAAgHQABgLAEgIQAEgHAGgEQAHgEAGgCQAHgCAGAAIAAgMQAAgIgDgEQgDgDgGAAQgEAAgEADQgDAEAAAIIAAACIgPAAIAAgDQAAgHADgFQACgGADgDQAFgEAEgCIAJgBQAHAAAEABQAFACADAEQAFADABAGQACAFAAAHIAABOIgOAAIAAgOIgCAAQgCAGgEAFQgFAEgHAAIgIgBgAABAAQgEACgDAEQgCADgCAFIgBAKQAAAIACAEQAEAEAFAAQAEAAAEgFQAEgGABgMIAAgSQgHgBgFACg");
	this.shape_56.setTransform(76.2,182.75);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#333333").s().p("AgQBGQgGgEgDgIQgDgIAAgKIgBgTIAAggIABgXQACgKADgHQAEgHAGgEQAGgEAIgDIAWgFIACAOIgVAFQgHABgEAEQgFADgCAGQgDAGgBAHIgBARIAAAKIACAAIABgLIADgKQADgEAEgCQAFgDAHAAQAIAAAFAFQAFAEACAIQACAHABAIIABAUIgBATQgBAKgDAIQgDAIgGAEQgGAFgKAAQgKAAgGgFgAgFgSQgDACgBAEIgCAMIgBAVIABAWIACAMQABAEADABIAFABIAGgBQACgBACgEIACgMIABgWIgBgVIgCgMQgCgEgCgCIgGgBIgFABg");
	this.shape_57.setTransform(69.575,180.725);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_58.setTransform(62.425,182.8);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#333333").s().p("AAeBEIgEh2IgCAAIgLB2IgXAAIgOh2IgBAAIgEB2IgRAAIAGiHIAcAAIAMB4IACAAIALh4IAcAAIAGCHg");
	this.shape_59.setTransform(53.775,181.25);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#333333").s().p("AgTAIIAAgPIAnAAIAAAPg");
	this.shape_60.setTransform(46.05,182.275);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#333333").s().p("AgIBEIAAh4IgWAAIAAgPIA9AAIAAAPIgWAAIAAB4g");
	this.shape_61.setTransform(40.1,181.25);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_62.setTransform(237.775,158.95);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#333333").s().p("AgOA0QgGgCgDgEQgDgEgBgGQgCgGAAgIIAQAAQABAKACAFQACAEAIAAQAGABADgFQADgFAAgJQAAgIgCgEQgDgFgIAAIgKAAIAAgNIAKAAQAHAAACgFQACgEABgIQgBgIgCgFQgDgEgFABQgIgBgBAGQgDAEAAAJIgPAAQAAgGABgGQABgGADgEQADgEAGgDQAFgCAIAAQANgBAHAHQAHAGAAAPIgBAJIgDAHQgCADgDACQgEACgFAAIAAACQAJABAGAFQAFAIABAMQAAAPgJAHQgHAIgOAAQgJAAgFgDg");
	this.shape_63.setTransform(230.6,158.95);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#333333").s().p("AALA0IAAgpIgGAAIgPApIgQAAIAQgrQgIgCgEgHQgEgHAAgNIABgMQABgHADgDQADgFAGgCQAGgDAIABIAZAAIAABngAgDglQgBABAAAAQgBAAAAAAQgBABAAAAQgBAAAAABIgBAFIgBAJIABAJIABAGQAAAAABAAQAAABABAAQAAAAABABQAAAAABAAIAEABIAKAAIAAgkIgJAAIgFABg");
	this.shape_64.setTransform(223.625,158.95);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#333333").s().p("AgaA0IAAhnIAbAAQALAAAIAFQAGAHAAAOIgBAHQgBAEgDADQgCADgEADQgEADgGAAIAAACQAGAAAFACQAEACACADQADAEABAEIACAIQgBAJgCAGQgCAGgEADQgFADgFABIgNABgAgKAnIAIAAQAIAAACgFQACgDABgJQAAgJgDgDQgEgEgGAAIgIAAgAgKgHIAHAAQAHAAADgEQACgEABgIQAAgIgCgDQgDgEgFAAIgKAAg");
	this.shape_65.setTransform(217.1,158.95);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAGIAAALIgQAAIAAgLQAAgIgCgEQgCgEgHgBQgDABgCABQgCACgBAEQgCAFAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_66.setTransform(210.275,158.95);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#333333").s().p("AgaA0IAAhnIARAAIAAAlIAJAAQAHAAAGACQAFADADAEQAEAFABAFIABAOIgBANQgBAGgEAEQgDAFgFADQgGACgIAAgAgJAnIAIAAQAHgBACgEQABgEABgLQgBgLgBgEQgDgEgFAAIgJAAg");
	this.shape_67.setTransform(201.1,158.95);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#333333").s().p("AgHA0IAAhaIgTAAIAAgNIA1AAIAAANIgTAAIAABag");
	this.shape_68.setTransform(194.55,158.95);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEAEAFQADAGAAAHQACAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADAEABIAFABQAGAAACgFQADgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgGAEgIAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQAAgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_69.setTransform(188.15,158.95);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAGIAAALIgQAAIAAgLQAAgIgCgEQgCgEgHgBQgDABgCABQgCACgBAEQgCAFAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_70.setTransform(181.525,158.95);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#333333").s().p("AgaA0IAAhnIAbAAQALAAAIAFQAGAHAAAOIgBAHQgBAEgDADQgCADgEADQgEADgGAAIAAACQAHAAAEACQAEACACADQADAEABAEIACAIQgBAJgCAGQgCAGgEADQgFADgFABIgNABgAgKAnIAIAAQAIAAACgFQACgDABgJQAAgJgDgDQgEgEgGAAIgIAAgAgKgHIAHAAQAHAAADgEQACgEABgIQAAgIgCgDQgDgEgFAAIgKAAg");
	this.shape_71.setTransform(172.1,158.95);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgDgFAAgHQAAgLAFgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADACAGQADAFAAAHIAABOIgQAAIAAgOIgBAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_72.setTransform(162,158.9);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAEADADAGQADAHACAKQABALAAAOQAAAQgBAKQgCAKgDAGQgDAHgFACQgFADgGAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgGg3QgDADgCAFIgBANIAAARIAAARIABANQACAFADACQACADAEAAQADAAADgCQACgCACgFIACgNIAAgSIAAgTIgCgNQgCgFgCgCQgDgCgDAAQgEAAgCADg");
	this.shape_73.setTransform(155.35,160.725);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAIAAAGADQAGAEADAFQACAGABAHQACAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADAEABIAFABQAGAAACgFQADgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgGAEgIAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQAAgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_74.setTransform(148.2,158.95);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#333333").s().p("AAZA0IgDhZIgBAAIgKBZIgVAAIgJhZIgCAAIgDBZIgQAAIAFhnIAaAAIAJBbIABAAIAKhbIAZAAIAFBng");
	this.shape_75.setTransform(139.975,158.95);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_76.setTransform(131.625,158.95);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_77.setTransform(124.55,158.95);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_78.setTransform(113.975,158.95);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_79.setTransform(106.225,158.95);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_80.setTransform(98.9,158.95);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEAEAFQADAGAAAHQACAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADAEABIAFABQAGAAACgFQADgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgGAEgIAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQAAgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_81.setTransform(91.85,158.95);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAGIAAALIgQAAIAAgLQAAgIgCgEQgCgEgHgBQgDABgCABQgCACgBAEQgCAFAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_82.setTransform(85.225,158.95);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAJAAAFADQAGAEADAFQACAGABAHQACAIAAAIIAAAOIgoAAIAAAGIABARQABAGABAEQACADADABIAFABQAGAAACgFQADgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgFAEgJAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQgBgNgCgHQgCgGgIgBQgHABgCAGg");
	this.shape_83.setTransform(78.55,158.95);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_84.setTransform(71.55,158.95);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAIAAAGADQAGAEADAFQACAGABAHQACAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADAEABIAFABQAGAAACgFQADgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgGAEgIAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQAAgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_85.setTransform(64.5,158.95);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAEADADAGQADAHACAKQABALAAAOQAAAQgBAKQgCAKgDAGQgDAHgFACQgFADgGAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgGg3QgDADgCAFIgBANIAAARIAAARIABANQACAFADACQACADAEAAQAEAAACgCQACgCACgFIACgNIAAgSIAAgTIgCgNQgCgFgCgCQgCgCgEAAQgEAAgCADg");
	this.shape_86.setTransform(57.7,160.725);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAIAAAGADQAGAEADAFQACAGABAHQACAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADAEABIAFABQAGAAACgFQADgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgGAEgIAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQAAgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_87.setTransform(50.55,158.95);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#333333").s().p("AAKA0IAAhaIgTAAIAABaIgRAAIAAhnIA1AAIAABng");
	this.shape_88.setTransform(43.625,158.95);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_89.setTransform(33.175,158.95);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAFADADAGQADAHAAAKQACALAAAOQAAAQgCAKQgBAKgDAGQgDAHgFACQgFADgGAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgHg3QgCADgBAFIgCANIAAARIAAARIACANQABAFACACQADADAEAAQAEAAACgCQACgCACgFIABgNIABgSIgBgTIgBgNQgCgFgCgCQgCgCgEAAQgEAAgDADg");
	this.shape_90.setTransform(26.05,160.725);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#333333").s().p("AAKA0IAAhaIgTAAIAABaIgRAAIAAhnIA1AAIAABng");
	this.shape_91.setTransform(18.775,158.95);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#333333").s().p("AgiAHIAAgNIBFAAIAAANg");
	this.shape_92.setTransform(205.7,134.625);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#333333").s().p("AgQBUQAIgWAFgUQADgWAAgUQAAgUgDgUQgFgVgIgWIAQAAQAJAWAEAVQAEAUABAUQgBAUgEAWQgEAUgJAWg");
	this.shape_93.setTransform(196.3,134.25);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#333333").s().p("AgbA0IAAhnIAcAAQALAAAIAFQAGAHAAAOIgBAHQgBAEgCADQgCADgFADQgEADgGAAIAAACQAGAAAFACQAEACADADQACAEABAEIACAIQAAAJgDAGQgCAGgEADQgFADgGABIgMABgAgKAnIAIAAQAHAAADgFQADgDAAgJQAAgJgEgDQgCgEgHAAIgIAAgAgKgHIAHAAQAHAAADgEQADgEAAgIQgBgIgCgDQgCgEgFAAIgKAAg");
	this.shape_94.setTransform(190.8,135.1);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACABIAFAAIAGAAQADgBABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_95.setTransform(183.675,135.1);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#333333").s().p("AgHA0IAAhaIgTAAIAAgNIA1AAIAAANIgTAAIAABag");
	this.shape_96.setTransform(177.2,135.1);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_97.setTransform(170.6,135.1);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADACIAGAAQAGAAADgFQACgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgFAEgHAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQABgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_98.setTransform(163.55,135.1);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_99.setTransform(156.55,135.1);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACABIAFAAIAGAAQADgBABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_100.setTransform(149.375,135.1);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#333333").s().p("AgQBGQgGgEgDgIQgDgIAAgKIgBgTIAAggIABgXQACgKADgHQAEgHAGgEQAGgEAIgDIAWgFIACAOIgVAFQgHABgEAEQgFADgCAGQgDAGgBAHIgBARIAAAKIACAAIABgLIADgKQADgEAEgCQAFgDAHAAQAIAAAFAFQAFAEACAIQACAHABAIIABAUIgBATQgBAKgDAIQgDAIgGAEQgGAFgKAAQgKAAgGgFgAgFgSQgDACgBAEIgCAMIgBAVIABAWIACAMQABAEADABIAFABIAGgBQACgBACgEIACgMIABgWIgBgVIgCgMQgCgEgCgCIgGgBIgFABg");
	this.shape_101.setTransform(142.525,133.025);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#333333").s().p("AgOA1IgHgGQgDgDgBgGQgCgFAAgHQgBgLAFgIQAEgHAGgEQAGgEAHgCQAGgCAGAAIAAgMQABgIgDgEQgDgDgGAAQgEAAgEADQgDAEAAAIIAAACIgPAAIAAgDQAAgHACgFQADgGAEgDQAEgEAFgCIAIgBQAGAAAFABQAFACADAEQAEADADAGQABAFAAAHIAABOIgPAAIAAgOIgBAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgEACgDAEQgDADgBAFIgBAKQAAAIADAEQACAEAGAAQAEAAAFgFQADgGAAgMIAAgSQgGgBgFACg");
	this.shape_102.setTransform(135.3,135.05);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#333333").s().p("AALA0IgLguIAAAAIgKAuIgQAAIAOg0IgOgzIARAAIAJArIABAAIAKgrIAPAAIgNAzIAOA0g");
	this.shape_103.setTransform(126.275,135.1);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_104.setTransform(119.375,135.1);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#333333").s().p("AAhBAIAAgXIhQAAIAAhnIARAAIAABaIASAAIAAhaIAQAAIAABaIASAAIAAhaIARAAIAABaIAJAAIAAAkg");
	this.shape_105.setTransform(110.6,136.2);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#333333").s().p("AgKAqQgGgNgBgXIgIAAIAAAuIgQAAIAAhnIAQAAIAAAsIAIAAIACgUQACgJAEgFQADgHAGgCQAEgDAIAAQAKAAAFADQAGAEADAGQADAIACAJQABALAAAMQAAANgBAKQgCAKgDAHQgDAHgGAEQgFAEgKAAQgQAAgGgNgAAGgnQgCACgCAEIgCAMIAAAVIAAAWIACAMQACAFACABIAGAAIAGAAQADgBABgFQABgDABgJIABgWIgBgVQgBgIgBgEQgBgEgDgCIgGgBIgGABg");
	this.shape_106.setTransform(100.4,135.1);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#333333").s().p("AgMBHIAFgdIgVhwIARAAIALBOIABAAIALhOIARAAIgbCNg");
	this.shape_107.setTransform(92.3,136.975);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#333333").s().p("AgbA0IAAhnIAbAAQANAAAGAFQAHAHAAAOIgBAHQgBAEgDADQgBADgFADQgEADgGAAIAAACQAHAAAEACQAEACADADQACAEABAEIABAIQABAJgDAGQgDAGgEADQgEADgGABIgLABgAgKAnIAIAAQAIAAACgFQADgDgBgJQAAgJgCgDQgEgEgFAAIgJAAgAgKgHIAIAAQAGAAADgEQADgEgBgIQAAgIgBgDQgCgEgGAAIgKAAg");
	this.shape_108.setTransform(86,135.1);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#333333").s().p("AgHA0IAAhaIgTAAIAAgNIA1AAIAAANIgTAAIAABag");
	this.shape_109.setTransform(79.4,135.1);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAGIAAALIgQAAIAAgLQAAgIgCgEQgCgEgHgBQgDABgCABQgCACgBAEQgCAFAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_110.setTransform(73.175,135.1);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#333333").s().p("AANBEIAAhPIgCAAIgQBPIgXAAIAAhoIARAAIAABPIABAAIAQhPIAXAAIAABogAgPg0QgGgGAAgJIANAAQAAAEACADQADACADAAQAGAAACgCQACgDAAgEIANAAQAAAJgHAGQgGAGgKAAQgJAAgGgGg");
	this.shape_111.setTransform(66.075,133.525);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEADAFQADAGACAHQABAIAAAIIAAAOIgoAAIAAAGIABARQABAGABAEQACADACACIAGAAQAGAAADgFQACgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgFAEgHAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQAAgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_112.setTransform(58.95,135.1);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#333333").s().p("AAZBAIAAgXIgwAAIAAAXIgPAAIAAgkIAIAAQADgMADgQQADgQAAgTIAAgbIAzAAIAABaIAJAAIAAAkgAgGgjQAAASgCARQgDAQgDAMIAbAAIAAhNIgTAAg");
	this.shape_113.setTransform(51.375,136.2);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#333333").s().p("AALA0IAAgpIgGAAIgPApIgQAAIAQgrQgIgCgEgHQgEgHAAgNIABgMQABgHADgDQADgFAGgCQAGgDAIABIAZAAIAABngAgDglQgBABAAAAQgBAAAAAAQgBABAAAAQgBAAAAABIgBAFIgBAJIABAJIABAGQAAAAABAAQAAABABAAQAAAAABABQAAAAABAAIAEABIAKAAIAAgkIgJAAIgFABg");
	this.shape_114.setTransform(250.475,111.25);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#333333").s().p("AgeA0IAAgPIADABQAAAAABAAQABAAAAAAQABgBAAAAQABAAAAgBQACgBABgDIABgJIABgPIAAg8IAxAAIAABoIgQAAIAAhaIgSAAIAAAuIAAASQAAAJgCAGQgCAFgEAEQgDADgHAAIgJgBg");
	this.shape_115.setTransform(243.225,111.3);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#333333").s().p("AAZBAIAAgXIgwAAIAAAXIgPAAIAAgkIAIAAQADgMADgQQADgQAAgTIAAgbIAzAAIAABaIAJAAIAAAkgAgGgjQAAASgCARQgDAQgDAMIAbAAIAAhNIgTAAg");
	this.shape_116.setTransform(235.825,112.35);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_117.setTransform(224.825,111.25);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#333333").s().p("AAABUQgIgWgEgUQgEgWAAgUQAAgUAEgUQAEgVAIgWIARAAQgIAWgFAVQgEAUAAAUQAAAUAEAWQAFAUAIAWg");
	this.shape_118.setTransform(218.825,110.4);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAJAAAFADQAGAEACAFQADAGABAHQACAIAAAIIAAAOIgoAAIAAAGIABARQABAGABAEQACADADABIAFABQAGAAADgFQACgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgEAEgIAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQgBgNgCgHQgCgGgIgBQgHABgCAGg");
	this.shape_119.setTransform(210.05,111.25);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAJAAAFADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAADgFQACgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgEAEgJAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQAAgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_120.setTransform(203.25,111.25);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#333333").s().p("AgeA0IAAgPIADABQAAAAABAAQABAAAAAAQABgBAAAAQABAAAAgBQACgBABgDIABgJIABgPIAAg8IAxAAIAABoIgQAAIAAhaIgSAAIAAAuIAAASQAAAJgCAGQgCAFgEAEQgDADgHAAIgJgBg");
	this.shape_121.setTransform(195.875,111.3);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#333333").s().p("AgOA1IgGgGQgEgDgCgGQgBgFAAgHQAAgLAEgIQAEgHAGgEQAGgEAHgCQAHgCAFAAIAAgMQAAgIgCgEQgDgDgGAAQgEAAgEADQgEAEABAIIAAACIgPAAIAAgDQAAgHACgFQADgGADgDQAEgEAFgCIAJgBQAHAAAEABQAFACADAEQAFADABAGQACAFAAAHIAABOIgOAAIAAgOIgCAAQgCAGgEAFQgFAEgHAAIgIgBgAABAAQgDACgEAEQgDADgBAFIgBAKQAAAIACAEQAEAEAFAAQAEAAAEgFQAEgGAAgMIAAgSQgGgBgFACg");
	this.shape_122.setTransform(189.05,111.2);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#333333").s().p("AAZBAIAAgXIgwAAIAAAXIgPAAIAAgkIAIAAQADgMADgQQADgQAAgTIAAgbIAzAAIAABaIAJAAIAAAkgAgGgjQAAASgCARQgDAQgDAMIAbAAIAAhNIgTAAg");
	this.shape_123.setTransform(181.625,112.35);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#333333").s().p("AgIAWIAGgUQgEgBgDgCQgCgEAAgEQAAgEADgEQADgEAGAAQAFAAADAEQADAEAAAFIgBAFIgHAZg");
	this.shape_124.setTransform(172.75,116.375);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#333333").s().p("AARBAIAAgXIgvAAIAAhnIAQAAIAABaIAUAAIAAhaIAQAAIAABaIAJAAIAAAkg");
	this.shape_125.setTransform(167.325,112.35);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#333333").s().p("AALA0IAAgpIgGAAIgPApIgQAAIAQgrQgIgCgEgHQgEgHAAgNIABgMQABgHADgDQADgFAGgCQAGgDAIABIAZAAIAABngAgDglQgBABAAAAQgBAAAAAAQgBABAAAAQgBAAAAABIgBAFIgBAJIABAJIABAGQAAAAABAAQAAABABAAQAAAAABABQAAAAABAAIAEABIAKAAIAAgkIgJAAIgFABg");
	this.shape_126.setTransform(159.825,111.25);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAHIAAAKIgQAAIAAgKQAAgJgCgEQgCgEgHgBQgDABgCABQgCACgBAEQgCAFAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_127.setTransform(153.325,111.25);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAGAEADAFQADAGAAAHQACAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQACADACABIAGABQAGAAACgFQADgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgGAEgIAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQAAgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_128.setTransform(146.65,111.25);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#333333").s().p("AAZA0IgDhZIgBAAIgKBZIgVAAIgJhZIgCAAIgDBZIgQAAIAFhnIAaAAIAJBbIABAAIAKhbIAZAAIAFBng");
	this.shape_129.setTransform(138.425,111.25);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#333333").s().p("AANBEIAAhPIgCAAIgQBPIgXAAIAAhoIARAAIAABPIABAAIAQhPIAXAAIAABogAgPg0QgGgGAAgJIANAAQAAAEACADQADACADAAQAGAAACgCQACgDAAgEIANAAQAAAJgHAGQgGAGgKAAQgJAAgGgGg");
	this.shape_130.setTransform(126.875,109.675);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#333333").s().p("AAXA0IAAhnIARAAIAABngAgnA0IAAhnIARAAIAAAlIAJAAQAJAAAEACQAGADADAEQADAFABAFIABAOIgBANQgBAGgDAEQgDAFgGADQgEACgKAAgAgWAnIAIAAQAIgBACgEQACgEAAgLQAAgLgCgFQgCgDgHAAIgJAAg");
	this.shape_131.setTransform(118.375,111.25);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#333333").s().p("AgbA0IAAhnIAbAAQANAAAGAFQAHAHAAAOIgBAHQgBAEgDADQgBADgFADQgEADgGAAIAAACQAHAAAEACQAEACADADQACAEABAEIABAIQABAJgDAGQgDAGgEADQgEADgFABIgMABgAgKAnIAIAAQAIAAACgFQADgDgBgJQAAgJgCgDQgEgEgFAAIgJAAgAgKgHIAIAAQAGAAADgEQADgEgBgIQAAgIgBgDQgCgEgGAAIgKAAg");
	this.shape_132.setTransform(110.3,111.25);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAFADADAGQACAHABAKQACALAAAOQAAAQgCAKQgBAKgDAGQgDAHgFACQgEADgHAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgHg3QgCADgBAFIgCANIAAARIAAARIACANQABAFACACQADADAEAAQADAAADgCQADgCABgFIACgNIAAgSIAAgTIgCgNQgBgFgDgCQgDgCgDAAQgEAAgDADg");
	this.shape_133.setTransform(103.3,113.025);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAJAAAFADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAACgFQADgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgEAEgJAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQAAgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_134.setTransform(96.15,111.25);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#333333").s().p("AAKA0IAAhaIgTAAIAABaIgRAAIAAhnIA1AAIAABng");
	this.shape_135.setTransform(89.225,111.25);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#333333").s().p("AgbA0IAAhnIAbAAQAMAAAIAFQAGAHAAAOIgBAHQgBAEgCADQgCADgFADQgEADgGAAIAAACQAGAAAFACQAEACADADQACAEABAEIABAIQAAAJgCAGQgDAGgEADQgEADgGABIgLABgAgKAnIAIAAQAIAAACgFQADgDAAgJQgBgJgDgDQgCgEgHAAIgIAAgAgKgHIAHAAQAHAAADgEQACgEAAgIQAAgIgCgDQgCgEgFAAIgKAAg");
	this.shape_136.setTransform(79.55,111.25);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#333333").s().p("AgTAIIAAgPIAnAAIAAAPg");
	this.shape_137.setTransform(70.5,110.725);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#333333").s().p("AgbA0IAAhnIAbAAQANAAAGAFQAHAHAAAOIgBAHQgBAEgCADQgDADgEADQgEADgGAAIAAACQAHAAAEACQAEACADADQACAEABAEIABAIQABAJgDAGQgCAGgFADQgEADgGABIgLABgAgKAnIAIAAQAHAAADgFQACgDAAgJQAAgJgDgDQgDgEgFAAIgJAAgAgKgHIAIAAQAGAAADgEQADgEgBgIQAAgIgCgDQgCgEgFAAIgKAAg");
	this.shape_138.setTransform(61.8,111.25);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgKQABgKADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAKIABAWIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_139.setTransform(54.675,111.25);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#333333").s().p("AgHA0IAAhaIgTAAIAAgNIA1AAIAAANIgTAAIAABag");
	this.shape_140.setTransform(48.2,111.25);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_141.setTransform(41.6,111.25);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAJAAAFADQAGAEACAFQADAGABAHQACAIAAAIIAAAOIgoAAIAAAGIABARQABAGABAEQACADADABIAFABQAGAAADgFQACgFABgKIAAgCIAOAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgFAEgIAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAZAAIAAgDQgBgNgCgHQgCgGgIgBQgHABgCAGg");
	this.shape_142.setTransform(34.55,111.25);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_143.setTransform(27.55,111.25);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgKQABgKADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAKIABAWIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_144.setTransform(20.375,111.25);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#333333").s().p("AgQBGQgGgEgDgIQgDgIAAgKIgBgTIAAggIABgXQACgKADgHQAEgHAGgEQAGgEAIgDIAWgFIACAOIgVAFQgHABgEAEQgFADgCAGQgDAGgBAHIgBARIAAAKIACAAIABgLIADgKQADgEAEgCQAFgDAHAAQAIAAAFAFQAFAEACAIQACAHABAIIABAUIgBATQgBAKgDAIQgDAIgGAEQgGAFgKAAQgKAAgGgFgAgFgSQgDACgBAEIgCAMIgBAVIABAWIACAMQABAEADABIAFABIAGgBQACgBACgEIACgMIABgWIgBgVIgCgMQgCgEgCgCIgGgBIgFABg");
	this.shape_145.setTransform(13.525,109.175);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgDgFAAgHQAAgLAFgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADACAGQADAFAAAHIAABOIgPAAIAAgOIgCAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_146.setTransform(6.3,111.2);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#333333").s().p("AALA0IgLguIAAAAIgKAuIgQAAIAOg0IgOgzIARAAIAJArIABAAIAKgrIAPAAIgNAzIAOA0g");
	this.shape_147.setTransform(231.425,87.4);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#333333").s().p("AAXA0IAAhnIARAAIAABngAgnA0IAAhnIARAAIAAAlIAJAAQAJAAAEACQAGADADAEQADAFABAFIABAOIgBANQgBAGgDAEQgDAFgGADQgEACgKAAgAgWAnIAIAAQAIgBACgEQACgEAAgLQAAgLgCgFQgCgDgHAAIgJAAg");
	this.shape_148.setTransform(223.775,87.4);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#333333").s().p("AgbA0IAAhnIAbAAQANAAAGAFQAHAHAAAOIgBAHQgBAEgCADQgDADgEADQgEADgGAAIAAACQAHAAAEACQAEACADADQACAEABAEIABAIQABAJgDAGQgCAGgFADQgEADgGABIgLABgAgKAnIAIAAQAHAAADgFQACgDAAgJQAAgJgDgDQgDgEgFAAIgJAAgAgKgHIAIAAQAGAAADgEQADgEgBgIQAAgIgCgDQgCgEgFAAIgKAAg");
	this.shape_149.setTransform(215.7,87.4);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_150.setTransform(208.575,87.4);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_151.setTransform(201.5,87.4);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#333333").s().p("AALA0IAAgpIgGAAIgPApIgQAAIAQgrQgIgCgEgHQgEgHAAgNIABgMQABgHADgDQADgFAGgCQAGgDAIABIAZAAIAABngAgDglQgBABAAAAQgBAAAAAAQgBABAAAAQgBAAAAABIgBAFIgBAJIABAJIABAGQAAAAABAAQAAABABAAQAAAAABABQAAAAABAAIAEABIAKAAIAAgkIgJAAIgFABg");
	this.shape_152.setTransform(191.425,87.4);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#333333").s().p("AgeA0IAAgPIADABQAAAAABAAQABAAAAAAQABgBAAAAQABAAAAgBQACgBABgDIABgJIABgPIAAg8IAxAAIAABoIgQAAIAAhaIgSAAIAAAuIAAASQAAAJgCAGQgCAFgEAEQgDADgHAAIgJgBg");
	this.shape_153.setTransform(184.175,87.45);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#333333").s().p("AAZBAIAAgXIgwAAIAAAXIgPAAIAAgkIAIAAQADgMADgQQADgQAAgTIAAgbIAzAAIAABaIAJAAIAAAkgAgGgjQAAASgCARQgDAQgDAMIAbAAIAAhNIgTAAg");
	this.shape_154.setTransform(176.775,88.5);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#333333").s().p("AgIAWIAGgUQgEgBgDgCQgCgEAAgEQAAgEADgEQADgEAFAAQAGAAADAEQADAEAAAFIgBAFIgGAZg");
	this.shape_155.setTransform(167.9,92.525);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#333333").s().p("AgDAuIAQgtIgQguIANAAIARAuIgRAtgAgaAuIARgtIgRguIAOAAIAQAuIgQAtg");
	this.shape_156.setTransform(162.525,87.625);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#333333").s().p("AgQBBQgHgFgEgJQgEgJgCgNQgCgNAAgQQAAgPACgNQACgNAEgJQAEgJAHgFQAHgFAJAAQAKAAAHAFQAGAFAFAJQAFAJABANQADANAAAPQAAAQgDANQgBANgFAJQgFAJgGAFQgHAFgKAAQgJAAgHgFgAgIgyQgEADgCAIQgCAHgBAKIAAAWIAAAXQABAKACAHQACAHAEAEQAEAEAEAAQAGAAAEgEQADgEACgHQACgHABgKIABgXIgBgWQgBgKgCgHQgCgIgDgDQgEgEgGAAQgEAAgEAEg");
	this.shape_157.setTransform(154.9,85.875);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#333333").s().p("AgIAIQgDgEAAgEQAAgEADgEQADgDAFAAQAGAAADADQADAEAAAEQAAAEgDAEQgDAEgGAAQgFAAgDgEg");
	this.shape_158.setTransform(148.75,91.575);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#333333").s().p("AgQBDQgFgDgEgEQgEgFgCgGQgCgGAAgIIARAAQAAAKAEAFQAEAEAIAAQAIAAAEgHQAEgHAAgRQAAgPgDgHQgDgGgIAAQgLAAgGAMIgQgCIAFhJIA1AAIAAAPIgnAAIgDAuIAAAAQAEgGAFgDQAFgEAHAAQAPAAAGAMQAHAKAAAVQAAAYgKALQgJALgQAAQgJAAgGgCg");
	this.shape_159.setTransform(142.575,85.975);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#333333").s().p("AgOA1IgGgGQgEgDgCgGQgBgFAAgHQAAgLAEgIQAEgHAGgEQAGgEAHgCQAHgCAFAAIAAgMQAAgIgCgEQgDgDgGAAQgEAAgEADQgEAEABAIIAAACIgPAAIAAgDQAAgHACgFQADgGADgDQAEgEAFgCIAJgBQAHAAAEABQAFACADAEQAFADACAGQABAFAAAHIAABOIgOAAIAAgOIgCAAQgCAGgEAFQgFAEgHAAIgIgBgAABAAQgDACgEAEQgDADgBAFIgBAKQAAAIACAEQAEAEAFAAQAEAAAEgFQAEgGAAgMIAAgSQgGgBgFACg");
	this.shape_160.setTransform(131.9,87.35);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAFADADAGQACAHABAKQACALAAAOQAAAQgCAKQgBAKgDAGQgDAHgFACQgEADgHAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgHg3QgCADgBAFIgCANIAAARIAAARIACANQABAFACACQADADAEAAQADAAADgCQADgCABgFIABgNIABgSIgBgTIgBgNQgBgFgDgCQgDgCgDAAQgEAAgDADg");
	this.shape_161.setTransform(125.25,89.175);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAADgFQACgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgFAEgHAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQABgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_162.setTransform(118.1,87.4);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#333333").s().p("AAZA0IgDhZIgBAAIgKBZIgVAAIgJhZIgCAAIgDBZIgQAAIAFhnIAaAAIAJBbIABAAIAKhbIAZAAIAFBng");
	this.shape_163.setTransform(109.875,87.4);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_164.setTransform(101.525,87.4);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_165.setTransform(94.45,87.4);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAGIAAALIgQAAIAAgLQAAgIgCgEQgCgEgHgBQgDABgCABQgCACgBAFQgCAEAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_166.setTransform(84.675,87.4);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_167.setTransform(77.875,87.4);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_168.setTransform(70.8,87.4);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAJAAAFADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAACgFQADgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgEAEgIAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQAAgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_169.setTransform(63.75,87.4);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAFADADAGQACAHABAKQACALAAAOQAAAQgCAKQgBAKgDAGQgDAHgFACQgEADgHAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgHg3QgCADgCAFIgBANIAAARIAAARIABANQACAFACACQADADAEAAQADAAADgCQADgCABgFIACgNIAAgSIAAgTIgCgNQgBgFgDgCQgDgCgDAAQgEAAgDADg");
	this.shape_170.setTransform(56.95,89.175);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#333333").s().p("AgLA0QgFgCgEgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQAEgGAFgDQAGgCAGAAQAJAAAFADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAACgFQADgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgEAEgIAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQAAgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_171.setTransform(49.8,87.4);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#333333").s().p("AAKA0IAAhaIgTAAIAABaIgRAAIAAhnIA1AAIAABng");
	this.shape_172.setTransform(42.875,87.4);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgDgFAAgHQAAgLAFgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADACAGQADAFAAAHIAABOIgPAAIAAgOIgCAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_173.setTransform(32.85,87.35);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#333333").s().p("AgOA0QgGgCgDgEQgCgEgCgGQgCgGABgIIAQAAQAAAKACAFQACAEAIAAQAGABADgFQADgFAAgJQAAgIgDgEQgCgFgIAAIgKAAIAAgNIAKAAQAHAAACgFQADgEgBgIQABgIgDgFQgDgDgFgBQgIAAgBAGQgDAEAAAJIgPAAQgBgGACgGQABgGAEgEQADgEAFgDQAFgCAIAAQANgBAHAHQAHAGAAAPIgBAJIgDAHQgCADgEACQgDACgFAAIAAACQAJABAGAFQAGAIgBAMQAAAPgIAHQgHAIgOAAQgJAAgFgDg");
	this.shape_174.setTransform(26.15,87.4);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#333333").s().p("AgHBaIAAgjIgBAAQgKAAgHgEQgHgCgEgGQgEgHgCgKQgCgLAAgPQAAgOACgLQACgLAEgGQAEgGAHgCQAHgDAKAAIABAAIAAgkIAPAAIAAAkIACAAQAKAAAHADQAGACAEAGQAFAGABALQACALAAAOQAAAPgCALQgBAKgFAHQgEAGgGACQgHAEgKAAIgCAAIAAAjgAAIAoIACAAQAGAAADgBQAEgCACgFQACgFABgHIAAgUIAAgTQgBgHgCgFQgCgFgEgCQgDgCgGAAIgCAAgAgSgmQgEACgCAFQgCAFAAAHIgBATIABAUQAAAHACAFQACAFAEACQAEABAFAAIACAAIAAhQIgCAAQgFAAgEACg");
	this.shape_175.setTransform(239.425,63.55);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_176.setTransform(230.475,63.55);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAFADADAGQACAHABAKQACALAAAOQAAAQgCAKQgBAKgDAGQgDAHgFACQgEADgHAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgHg3QgCADgBAFIgCANIAAARIAAARIACANQABAFACACQADADAEAAQADAAADgCQADgCABgFIABgNIABgSIgBgTIgBgNQgBgFgDgCQgDgCgDAAQgEAAgDADg");
	this.shape_177.setTransform(223.35,65.325);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgDgFAAgHQAAgLAFgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADACAGQADAFAAAHIAABOIgQAAIAAgOIgBAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_178.setTransform(216,63.5);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#333333").s().p("AgHA0IAAhaIgTAAIAAgNIA1AAIAAANIgTAAIAABag");
	this.shape_179.setTransform(209.75,63.55);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgDgFAAgHQAAgLAFgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADACAGQADAFAAAHIAABOIgQAAIAAgOIgBAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_180.setTransform(200.25,63.5);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_181.setTransform(193.4,63.55);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgCgFgBgHQAAgLAFgIQAEgHAGgEQAGgEAHgCQAHgCAGAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgEAEAAAIIAAACIgOAAIAAgDQAAgHACgFQACgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADADAGQACAFAAAHIAABOIgQAAIAAgOIgBAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIADAEQACAEAGAAQAEAAAFgFQADgGABgMIAAgSQgHgBgFACg");
	this.shape_182.setTransform(183.25,63.5);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#333333").s().p("AANA0IgOguIgKAAIAAAuIgQAAIAAhnIAQAAIAAAsIAKAAIAOgsIAPAAIgRAyIARA1g");
	this.shape_183.setTransform(177.1,63.55);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#333333").s().p("AAZBAIAAgXIgwAAIAAAXIgPAAIAAgkIAIAAQADgMADgQQADgQAAgTIAAgbIAzAAIAABaIAJAAIAAAkgAgGgjQAAASgCARQgDAQgDAMIAbAAIAAhNIgTAAg");
	this.shape_184.setTransform(169.275,64.65);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_185.setTransform(161.175,63.55);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#333333").s().p("AAMA0IgNguIgKAAIAAAuIgQAAIAAhnIAQAAIAAAsIAKAAIAOgsIAPAAIgRAyIARA1g");
	this.shape_186.setTransform(154.55,63.55);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#333333").s().p("AgNBBQgGgEgDgJQgEgJgCgNQgBgNAAgRQAAgQACgNQABgNAEgJQAEgJAGgFQAGgEAJAAQAIAAAFADQAGADADAGQADAGABAIIABARIAAAEIgQAAIAAgEIAAgKIgCgKIgEgGQgCgCgDAAQgDAAgDACQgCADgDAGIgCARIgBAaIABAbIACARQACAGADACQACADAEAAQAEAAACgCQACgBACgEIABgIIAAgLIAAgFIAQAAIAAAFIgBAQQgCAIgDAFQgDAGgFADQgFADgJAAQgJAAgGgFg");
	this.shape_187.setTransform(147.5,62.025);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#333333").s().p("AANAuIgQgtIAQguIAOAAIgRAuIARAtgAgJAuIgRgtIARguIANAAIgQAuIAQAtg");
	this.shape_188.setTransform(140.575,63.775);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_189.setTransform(130.225,63.55);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_190.setTransform(122.475,63.55);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#333333").s().p("AARBAIAAgXIgvAAIAAhnIAQAAIAABaIAUAAIAAhaIAQAAIAABaIAJAAIAAAkg");
	this.shape_191.setTransform(115.275,64.65);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#333333").s().p("AAMA0IgNguIgJAAIAAAuIgRAAIAAhnIARAAIAAAsIAJAAIAOgsIAPAAIgRAyIARA1g");
	this.shape_192.setTransform(108.4,63.55);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgDgGQgCgFAAgHQABgLAEgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAEgDQAFgEAEgCIAKgBQAGAAAEABQAFACAEAEQADADACAGQACAFABAHIAABOIgPAAIAAgOIgCAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgEADgBAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_193.setTransform(101.15,63.5);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#333333").s().p("AgaA0IAAhnIAaAAQANAAAGAFQAHAHAAAOIgBAHQgBAEgDADQgCADgEADQgEADgGAAIAAACQAGAAAFACQAEACACADQADAEABAEIACAIQgBAJgCAGQgDAGgEADQgEADgFABIgNABgAgKAnIAIAAQAIAAACgFQADgDgBgJQAAgJgCgDQgDgEgGAAIgJAAgAgKgHIAIAAQAGAAADgEQACgEAAgIQAAgIgBgDQgCgEgGAAIgKAAg");
	this.shape_194.setTransform(91.75,63.55);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_195.setTransform(81.225,63.55);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_196.setTransform(73.475,63.55);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#333333").s().p("AgHA0IAAhaIgTAAIAAgNIA1AAIAAANIgTAAIAABag");
	this.shape_197.setTransform(66.75,63.55);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAHIAAAKIgQAAIAAgKQAAgJgCgEQgCgEgHgBQgDABgCABQgCACgBAEQgCAFAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_198.setTransform(60.525,63.55);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgCgGQgCgFgBgHQAAgLAFgIQAEgHAGgEQAGgEAHgCQAHgCAFAAIAAgMQAAgIgCgEQgDgDgFAAQgFAAgEADQgEAEAAAIIAAACIgOAAIAAgDQAAgHACgFQACgGAFgDQADgEAGgCIAJgBQAFAAAFABQAFACAEAEQADADADAGQACAFAAAHIAABOIgQAAIAAgOIgBAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgDADgCAFIgBAKQAAAIADAEQACAEAGAAQAEAAAFgFQADgGAAgMIAAgSQgGgBgFACg");
	this.shape_199.setTransform(53.65,63.5);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#333333").s().p("AALA0IAAgrIgHABIgFABIgKgBQgEgBgDgDQgEgCgCgEQgCgDAAgFIAAgrIARAAIAAAoQAAAFADACQAEACACAAIAGAAIAFgCIAAgvIAQAAIAABng");
	this.shape_200.setTransform(46.85,63.55);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#333333").s().p("AgNBHIAGgdIgWhwIASAAIALBOIACAAIAKhOIASAAIgbCNg");
	this.shape_201.setTransform(40.6,65.425);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_202.setTransform(30.625,63.55);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAEADADAGQADAHACAKQABALAAAOQAAAQgBAKQgCAKgDAGQgDAHgFACQgFADgGAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgGg3QgDADgCAFIgBANIAAARIAAARIABANQACAFADACQACADAEAAQAEAAACgCQACgCACgFIACgNIAAgSIAAgTIgCgNQgCgFgCgCQgCgCgEAAQgEAAgCADg");
	this.shape_203.setTransform(23.5,65.325);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#333333").s().p("AAKA0IAAhaIgTAAIAABaIgRAAIAAhnIA1AAIAABng");
	this.shape_204.setTransform(16.225,63.55);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#333333").s().p("AgOA1IgGgGQgDgDgDgGQgBgFAAgHQAAgLAEgIQAEgHAGgEQAHgEAGgCQAHgCAGAAIAAgMQAAgIgDgDQgDgEgGAAQgEAAgEAEQgDADAAAIIAAACIgPAAIAAgDQAAgHADgFQACgGADgDQAFgEAEgCIAJgBQAHAAAEABQAFACADAEQAFADABAGQACAFAAAHIAABOIgOAAIAAgOIgCAAQgCAGgEAFQgFAEgHAAIgIgBgAABAAQgEACgDAEQgCADgCAFIgBAKQAAAIACAEQAEAEAFAAQAEAAAEgFQAEgGABgMIAAgSQgHgBgFACg");
	this.shape_205.setTransform(221.1,39.65);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_206.setTransform(214.25,39.7);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#333333").s().p("AgaA0IAAhnIARAAIAAAlIAIAAQAJAAAFACQAGADADAEQADAFABAFIABAOIgBANQgBAGgDAEQgDAFgGADQgFACgJAAgAgJAnIAIAAQAHgBABgEQACgEAAgLQAAgLgCgFQgBgDgHAAIgIAAg");
	this.shape_207.setTransform(207.6,39.7);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#333333").s().p("AgeA0IAAgPIADABQABAAAAAAQABAAAAAAQABgBAAAAQABAAAAgBQACgBABgDIABgJIABgPIAAg8IAxAAIAABoIgQAAIAAhaIgSAAIAAAuIAAASQAAAJgCAGQgCAFgEAEQgDADgHAAIgJgBg");
	this.shape_208.setTransform(200.075,39.75);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAJAAAFADQAGAEADAFQADAGAAAHQACAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQACADACABIAGABQAGAAACgFQADgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgFACQgGAEgIAAQgGAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQAAgNgCgHQgCgGgIgBQgGABgDAGg");
	this.shape_209.setTransform(193.45,39.7);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#333333").s().p("AgHA0IAAhaIgTAAIAAgNIA1AAIAAANIgTAAIAABag");
	this.shape_210.setTransform(187.05,39.7);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_211.setTransform(180.025,39.7);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#333333").s().p("AgbA0IAAhnIAbAAQANAAAGAFQAHAHAAAOIgBAHQgBAEgCADQgCADgFADQgEADgGAAIAAACQAGAAAFACQAEACADADQACAEABAEIABAIQAAAJgCAGQgDAGgEADQgEADgGABIgLABgAgKAnIAIAAQAHAAADgFQACgDAAgJQAAgJgDgDQgCgEgGAAIgJAAgAgKgHIAIAAQAGAAADgEQACgEAAgIQAAgIgCgDQgCgEgFAAIgKAAg");
	this.shape_212.setTransform(173.05,39.7);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#333333").s().p("AgHA0IAAhaIgTAAIAAgNIA1AAIAAANIgTAAIAABag");
	this.shape_213.setTransform(166.45,39.7);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAGIAAALIgQAAIAAgLQAAgIgCgEQgCgEgHgBQgDABgCABQgCACgBAFQgCAEAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_214.setTransform(160.225,39.7);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#333333").s().p("AANBEIAAhPIgCAAIgQBPIgXAAIAAhoIARAAIAABPIABAAIAQhPIAXAAIAABogAgPg0QgGgGAAgJIANAAQAAAEACADQADACADAAQAGAAACgCQACgDAAgEIANAAQAAAJgHAGQgGAGgKAAQgJAAgGgGg");
	this.shape_215.setTransform(153.125,38.125);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAADgFQACgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgFAEgHAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQABgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_216.setTransform(146,39.7);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#333333").s().p("AAZBAIAAgXIgwAAIAAAXIgPAAIAAgkIAIAAQADgMADgQQADgQAAgTIAAgbIAzAAIAABaIAJAAIAAAkgAgGgjQAAASgCARQgDAQgDAMIAbAAIAAhNIgTAAg");
	this.shape_217.setTransform(138.425,40.8);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#333333").s().p("AgOA1IgGgGQgEgDgCgGQgBgFAAgHQAAgLAEgIQAEgHAGgEQAGgEAHgCQAHgCAFAAIAAgMQAAgIgCgDQgDgEgGAAQgEAAgEAEQgEADABAIIAAACIgPAAIAAgDQAAgHACgFQADgGADgDQAEgEAFgCIAJgBQAHAAAEABQAFACADAEQAFADACAGQABAFAAAHIAABOIgOAAIAAgOIgCAAQgCAGgEAFQgFAEgHAAIgIgBgAABAAQgDACgEAEQgDADgBAFIgBAKQAAAIADAEQADAEAFAAQAEAAAEgFQAEgGAAgMIAAgSQgGgBgFACg");
	this.shape_218.setTransform(127.85,39.65);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_219.setTransform(121,39.7);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEADAFQADAGACAHQABAIAAAIIAAAOIgoAAIAAAGIABARQABAGABAEQABADADABIAGABQAGAAADgFQACgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgFAEgHAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQABgNgDgHQgCgGgIgBQgGABgDAGg");
	this.shape_220.setTransform(113.95,39.7);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#333333").s().p("AATBQIAAgYIg1AAIAAiHIARAAIAAB4IAZAAIAAh4IARAAIAAB4IAKAAIAAAng");
	this.shape_221.setTransform(106.8,39.375);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#333333").s().p("AgIAIQgDgEAAgEQAAgEADgEQADgDAFAAQAGAAADADQADAEAAAEQAAAEgDAEQgDAEgGAAQgFAAgDgEg");
	this.shape_222.setTransform(97.55,43.875);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#333333").s().p("AgQBBQgGgFgFgJQgFgJgCgNQgCgNAAgQQAAgPACgNQACgNAFgJQAFgJAGgFQAHgFAJAAQAKAAAHAFQAGAFAFAJQAFAJACANQABANAAAPQAAAQgBANQgCANgFAJQgFAJgGAFQgHAFgKAAQgJAAgHgFgAgJgyQgDADgCAIQgCAHgBAKIgBAWIABAXQABAKACAHQACAHADAEQAEAEAFAAQAGAAADgEQAEgEACgHIADgRIAAgXIAAgWIgDgRQgCgIgEgDQgDgEgGAAQgFAAgEAEg");
	this.shape_223.setTransform(91.4,38.175);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#333333").s().p("AgQBDQgFgDgEgEQgEgFgCgGQgCgGAAgIIARAAQAAAKAEAFQAEAEAIAAQAIAAAEgHQAEgHAAgRQAAgPgDgHQgDgGgIAAQgLAAgGAMIgQgCIAFhJIA1AAIAAAPIgnAAIgDAuIAAAAQAEgGAFgDQAFgEAHAAQAPAAAGAMQAHAKAAAVQAAAYgKALQgJALgQAAQgJAAgGgCg");
	this.shape_224.setTransform(82.975,38.275);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#333333").s().p("AgPBEQgFgDgEgEQgCgEgBgGQgCgHAAgHIASAAIABAHQAAADABACQABADACABQACACAEAAQAGAAAEgFQADgGACgIIACgQIABgPIgBAAQgCAGgFAFQgGAFgIAAQgHAAgEgDQgGgCgEgFQgEgGgDgHQgCgIAAgMQAAgXAKgMQAJgMAPAAQAIAAAIADQAGAEAFAIQAEAHACAMQACANAAARIgBAeQgCAOgDAKQgEAKgIAGQgHAFgLAAQgJAAgFgCgAgNguQgCAHAAARQAAAQACAGQADAHAKAAQAHAAAEgHQAEgIAAgOIgBgNQAAgGgCgEQgBgEgEgDQgDgCgEAAQgKAAgDAIg");
	this.shape_225.setTransform(74.55,38.175);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#333333").s().p("AAFBEIAAggIgoAAIAAgPIAWhYIAQAAIgVBXIAAABIAXAAIAAg5IASAAIAAA5IANAAIAAAPIgNAAIAAAgg");
	this.shape_226.setTransform(66.125,38.15);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#333333").s().p("AgQBDQgFgDgEgEQgEgFgCgGQgCgGAAgIIARAAQAAAKAEAFQAEAEAIAAQAIAAAEgHQAEgHAAgRQAAgPgDgHQgDgGgIAAQgLAAgGAMIgQgCIAFhJIA1AAIAAAPIgnAAIgDAuIAAAAQAEgGAFgDQAFgEAHAAQAPAAAGAMQAHAKAAAVQAAAYgKALQgJALgQAAQgJAAgGgCg");
	this.shape_227.setTransform(57.775,38.275);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#333333").s().p("AghBEIAAgPIAaAAIAAhjIgCAAIgXATIAAgRIAcgXIANAAIAAB4IAZAAIAAAPg");
	this.shape_228.setTransform(49.775,38.15);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#333333").s().p("AgPBEIgXhuIgCAAIAABuIgPAAIAAiHIAYAAIAXBuIACAAIAAhuIAOAAIAACHgAAUASIAAgLIAhAAIAAALgAAWgGQgFgHAAgOQAAgOAFgHQAFgGAKAAQAJAAAFAGQAFAHAAAOQAAAOgFAHQgFAGgJAAQgKAAgFgGgAAfgoQgCAEAAAJQAAAJACAEQABAFAFgBQAEABABgFQACgEAAgJQAAgJgCgEQgBgFgEAAQgFAAgBAFg");
	this.shape_229.setTransform(38.875,38.15);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#333333").s().p("AgOA1IgGgGQgEgDgCgGQgBgFAAgHQAAgLAEgIQAEgHAGgEQAGgEAHgCQAHgCAFAAIAAgMQAAgIgCgEQgDgDgGAAQgEAAgEADQgEAEABAIIAAACIgPAAIAAgDQAAgHACgFQADgGADgDQAEgEAFgCIAJgBQAHAAAEABQAFACADAEQAFADABAGQACAFAAAHIAABOIgOAAIAAgOIgCAAQgCAGgEAFQgFAEgHAAIgIgBgAABAAQgDACgEAEQgDADgBAFIgBAKQAAAIADAEQADAEAFAAQAEAAAEgFQAEgGAAgMIAAgSQgGgBgFACg");
	this.shape_230.setTransform(243.5,15.8);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#333333").s().p("AgcBIIAAiNIAQAAIAAALIABAAQABgGAEgDQAEgEAGAAQAHAAAFADQAFADADAGQACAHABAKQACALAAAOQAAAQgCAKQgBAKgDAGQgDAHgFACQgEADgHAAQgGAAgEgEQgEgEgBgFIgBAAIAAAwgAgHg3QgCADgBAFIgCANIAAARIAAARIACANQABAFACACQADADAEAAQADAAADgCQADgCABgFIABgNIABgSIgBgTIgBgNQgBgFgDgCQgDgCgDAAQgEAAgDADg");
	this.shape_231.setTransform(236.85,17.625);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_232.setTransform(229.575,15.85);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#333333").s().p("AgOA0QgFgCgDgEQgDgEgCgGQgBgGgBgIIARAAQgBAKADAFQACAEAHAAQAHABADgFQADgFABgJQAAgIgEgEQgDgFgHAAIgKAAIAAgNIAKAAQAGAAADgFQADgEAAgIQAAgIgDgFQgCgEgHAAQgGAAgDAGQgCAEAAAJIgQAAQABgGABgGQABgGAEgEQADgEAFgDQAGgCAHAAQANgBAHAHQAHAHAAAOIgBAJQgBAEgCADQgCADgEADQgDABgFAAIAAACQAKABAFAFQAGAIAAAMQgBAPgHAHQgIAIgPAAQgHAAgGgDg");
	this.shape_233.setTransform(222.65,15.85);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#333333").s().p("AAZBAIAAgXIgwAAIAAAXIgPAAIAAgkIAIAAQADgMADgQQADgQAAgTIAAgbIAzAAIAABaIAJAAIAAAkgAgGgjQAAASgCARQgDAQgDAMIAbAAIAAhNIgTAAg");
	this.shape_234.setTransform(215.025,16.95);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#333333").s().p("AgOA1IgHgGQgCgDgDgGQgCgFAAgHQABgLAEgIQAEgHAGgEQAHgEAGgCQAGgCAHAAIAAgMQgBgIgCgEQgDgDgFAAQgFAAgEADQgDAEgBAIIAAACIgOAAIAAgDQAAgHADgFQABgGAEgDQAFgEAEgCIAKgBQAGAAAEABQAFACAEAEQADADACAGQACAFABAHIAABOIgPAAIAAgOIgCAAQgCAGgFAFQgEAEgHAAIgIgBgAABAAQgDACgDAEQgEADgBAFIgBAKQAAAIACAEQAEAEAFAAQAFAAADgFQAFgGAAgMIAAgSQgHgBgFACg");
	this.shape_235.setTransform(207.35,15.8);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#333333").s().p("AAMA0IAAguIgXAAIAAAuIgQAAIAAhnIAQAAIAAAsIAXAAIAAgsIAQAAIAABng");
	this.shape_236.setTransform(200.5,15.85);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#333333").s().p("AAZA0IgDhZIgBAAIgKBZIgVAAIgJhZIgCAAIgDBZIgQAAIAFhnIAaAAIAJBbIABAAIAKhbIAZAAIAFBng");
	this.shape_237.setTransform(192.025,15.85);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_238.setTransform(183.675,15.85);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#333333").s().p("AANA0IgOguIgKAAIAAAuIgQAAIAAhnIAQAAIAAAsIAKAAIAOgsIAPAAIgRAyIARA1g");
	this.shape_239.setTransform(177.3,15.85);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#333333").s().p("AgKAzQgGgCgDgHQgEgGgCgLQgCgKAAgPQAAgOACgLQACgLAEgFQADgHAGgDQAFgCAGAAQAHAAAFACQAGADADAEQADADABAHQACAFAAAGIAAALIgQAAIAAgLQAAgIgCgEQgCgEgHgBQgDABgCABQgCACgBAEQgCAFAAAIIgBATIABAVIACALQABAFACACQACACADgBQAGAAADgEQACgEAAgMIAAgIIAQAAIAAAIIgBANQgCAHgDAFQgDAEgFADQgFADgIAAQgGAAgFgEg");
	this.shape_240.setTransform(170.425,15.85);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_241.setTransform(163.625,15.85);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#333333").s().p("AgbBEIAAiHIAUAAQAJAAAHACQAGADAEAFQAFAFADAIQABAJAAANQAAAXgIAMQgJALgSAAIgDAAIAAAsgAgKAJIADAAQAGAAADgBQAEgCACgEIACgKIAAgPIAAgNQAAgEgCgFQgCgDgEgCQgCgCgGAAIgEAAg");
	this.shape_242.setTransform(156.9,14.3);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#333333").s().p("AALA0IAAgpIgGAAIgPApIgQAAIAQgrQgIgCgEgHQgEgHAAgNIABgMQABgHADgDQADgFAGgCQAGgDAIABIAZAAIAABngAgDglQgBABAAAAQgBAAAAAAQgBABAAAAQgBAAAAABIgBAFIgBAJIABAJIABAGQAAAAABAAQAAABABAAQAAAAABABQAAAAABAAIAEABIAKAAIAAgkIgJAAIgFABg");
	this.shape_243.setTransform(146.675,15.85);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_244.setTransform(139.375,15.85);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#333333").s().p("AgOA0QgFgCgDgEQgDgEgCgGQgBgGgBgIIARAAQgBAKADAFQACAEAHAAQAHABADgFQADgFABgJQAAgIgEgEQgDgFgHAAIgKAAIAAgNIAKAAQAHAAACgFQADgEAAgIQAAgIgDgFQgCgEgHAAQgGAAgDAGQgCAEAAAJIgQAAQABgGABgGQABgGAEgEQADgEAFgDQAGgCAHAAQANgBAHAHQAHAHAAAOIgBAJQgBAEgCADQgCADgEADQgDABgFAAIAAACQAKABAFAFQAGAIAAAMQgBAPgHAHQgIAIgPAAQgHAAgGgDg");
	this.shape_245.setTransform(132.2,15.85);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#333333").s().p("AALA0IAAguIgVAAIAAAuIgRAAIAAhnIARAAIAAAsIAVAAIAAgsIARAAIAABng");
	this.shape_246.setTransform(125.15,15.85);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#333333").s().p("AgLA0QgGgCgDgHQgEgFgCgLQgCgLAAgQQAAgPACgLQACgLAEgFQADgGAGgDQAGgCAGAAQAIAAAGADQAFAEADAFQAEAGABAHQABAIAAAIIAAAOIgoAAIAAAGIABARQAAAGACAEQABADADABIAGABQAGAAADgFQACgFAAgKIAAgCIAPAAIAAACIgBAMQgBAHgDAEQgDAGgGACQgFAEgHAAQgHAAgGgDgAgIghQgDAGAAAOIAAADIAYAAIAAgDQABgNgDgHQgCgGgIgBQgHABgCAGg");
	this.shape_247.setTransform(118.1,15.85);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#333333").s().p("AARBAIAAgXIgvAAIAAhnIAQAAIAABaIAUAAIAAhaIAQAAIAABaIAJAAIAAAkg");
	this.shape_248.setTransform(111.225,16.95);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#333333").s().p("AANA0IAAhOIgCAAIgQBOIgXAAIAAhnIARAAIAABPIABAAIAQhPIAXAAIAABng");
	this.shape_249.setTransform(103.225,15.85);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#333333").s().p("AgeA0IAAgPIADABQAAAAABAAQABAAAAAAQABgBAAAAQABAAAAgBQACgBABgDIABgJIABgPIAAg8IAxAAIAABoIgQAAIAAhaIgSAAIAAAuIAAASQAAAJgCAGQgCAFgEAEQgDADgHAAIgJgBg");
	this.shape_250.setTransform(95.525,15.9);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#333333").s().p("AgHAWIAEgUQgEgBgCgCQgCgEAAgEQAAgEADgEQADgEAGAAQAFAAADAEQADAEAAAFIgBAFIgHAZg");
	this.shape_251.setTransform(87.5,20.975);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f("#333333").s().p("AgDAuIAQgtIgQguIANAAIARAuIgRAtgAgaAuIARgtIgRguIAOAAIAQAuIgQAtg");
	this.shape_252.setTransform(82.125,16.075);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#333333").s().p("AgQBGQgGgEgDgIQgDgIAAgKIgBgTIAAggIABgXQACgKADgHQAEgHAGgEQAGgEAIgDIAWgFIACAOIgVAFQgHABgEAEQgFADgCAGQgDAGgBAHIgBARIAAAKIACAAIABgLIADgKQADgEAEgCQAFgDAHAAQAIAAAFAFQAFAEACAIQACAHABAIIABAUIgBATQgBAKgDAIQgDAIgGAEQgGAFgKAAQgKAAgGgFgAgFgSQgDACgBAEIgCAMIgBAVIABAWIACAMQABAEADABIAFABIAGgBQACgBACgEIACgMIABgWIgBgVIgCgMQgCgEgCgCIgGgBIgFABg");
	this.shape_253.setTransform(75.325,13.775);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f("#333333").s().p("AgNAzQgGgEgEgHQgDgHgBgKQgCgKAAgNQAAgMACgLQABgJADgIQAEgGAGgEQAFgDAIAAQAJAAAGADQAGAEADAGQADAIACAJIABAXIgBAXQgCAKgDAHQgDAHgGAEQgGAEgJAAQgIAAgFgEgAgFgnQgCACgCAEQgBAEgBAIIgBAVIABAWQABAJABADQACAFACAAIAFABIAGgBQADAAABgFQACgDAAgJIABgWIgBgVQAAgIgCgEQgBgEgDgCIgGgBIgFABg");
	this.shape_254.setTransform(68.175,15.85);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#333333").s().p("AAeBEIgEh2IgCAAIgLB2IgXAAIgOh2IgBAAIgEB2IgRAAIAGiHIAcAAIAMB4IACAAIALh4IAcAAIAGCHg");
	this.shape_255.setTransform(59.525,14.3);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f("#333333").s().p("AgTAIIAAgPIAnAAIAAAPg");
	this.shape_256.setTransform(51.8,15.325);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#333333").s().p("AgIBEIAAh4IgWAAIAAgPIA9AAIAAAPIgWAAIAAB4g");
	this.shape_257.setTransform(45.85,14.3);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f("#333333").s().p("AANAuIgQgtIAQguIAOAAIgRAuIARAtgAgJAuIgRgtIARguIANAAIgQAuIAQAtg");
	this.shape_258.setTransform(39.025,16.075);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#333333").s().p("AgQBBQgHgFgDgJQgEgKgBgNQgBgNAAgPQAAgPABgNQABgMAEgKQADgJAHgFQAGgFAKAAQALAAAHAFQAGAFAEAJQADAKABAMIABAcIgBAcQgBANgDAKQgEAJgGAFQgHAFgLAAQgKAAgGgFgAgHgzQgDADgCAHQgBAHAAAKIgBAYIABAYQAAALABAHQACAGADAEQADADAEAAQAGAAADgDQADgEAAgGIACgSIAAgYIAAgYIgCgRQAAgHgDgDQgDgDgGAAQgEAAgDADg");
	this.shape_259.setTransform(28.9,14.325);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f("#333333").s().p("AgRBBQgGgFgEgJQgCgKgBgNQgCgNAAgPQAAgPACgNQABgMACgKQAEgJAGgFQAIgFAJAAQALAAAGAFQAHAFADAJQAEAKABAMIABAcIgBAcQgBANgEAKQgDAJgHAFQgGAFgLAAQgJAAgIgFgAgHgzQgDADgBAHQgCAHAAAKIAAAYIAAAYQAAALACAHQABAGADAEQADADAEAAQAFAAADgDQADgEACgGIACgSIAAgYIAAgYIgCgRQgCgHgDgDQgDgDgFAAQgEAAgDADg");
	this.shape_260.setTransform(21.3,14.325);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#333333").s().p("AgQBBQgHgFgDgJQgEgKgBgNQgBgNAAgPQAAgPABgNQABgMAEgKQADgJAHgFQAGgFAKAAQALAAAHAFQAGAFAEAJQADAKABAMIABAcIgBAcQgBANgDAKQgEAJgGAFQgHAFgLAAQgKAAgGgFgAgHgzQgDADgCAHQgBAHAAAKIgBAYIABAYQAAALABAHQACAGADAEQADADAEAAQAFAAAEgDQADgEAAgGIACgSIAAgYIAAgYIgCgRQAAgHgDgDQgEgDgFAAQgEAAgDADg");
	this.shape_261.setTransform(13.7,14.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208},{t:this.shape_207},{t:this.shape_206},{t:this.shape_205},{t:this.shape_204},{t:this.shape_203},{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,257.1,220.7);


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
	this.shape.graphics.f("#FFDD2D").s().p("EhdvBdwMAAAi7fMC7fAAAMAAAC7fg");
	this.shape.setTransform(600,600);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1200,1200);


(lib.rub = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("ACCDJIAAmSICBAAIAAGSgAkCDJIAAmSICBAAIAABqIAtAAQCxAAAACUQAAAUgFATQgFAUgNAUQgNAUgUAPQgTAPgfAKQggAJgnAAgAiBBoIAkAAQA3AAAAgzQAAg0g3ABIgkAAg");
	this.shape.setTransform(631.275,72.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ag/DJIAAkrIhiAAIAAhnIFCAAIAABnIhhAAIAAErg");
	this.shape_1.setTransform(584.15,72.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AheEQIAdhZIiInGICCAAIAVBJQAVBLAMBFQAMBDABAcIAKAAQACgcAOhCQAMhEAUhKIAVhMIB/AAIiiIfg");
	this.shape_2.setTransform(546.2,79.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AA6DJIAAiWIhyAAIAACWIiCAAIAAmSICCAAIAACXIByAAIAAiXICBAAIAAGSg");
	this.shape_3.setTransform(503.05,72.2);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("ABODJIAAh5QgBgoAHg6QAGg9AGgcIgLgBQgHAdgUA5QgUA6gUAqIg3B7IijAAIAAmSIB8AAIAAB5QAAAogGA7QgGA8gFAdIAKACQAGgdAVg5QATg4AUgtIA3h8ICkAAIAAGSg");
	this.shape_4.setTransform(456.45,72.2);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("ACODJIgJhlQgKiCAJhQIgLAAQgEAogTBhIghCaIiBAAIghiaQgVhkgCglIgKAAQADAVAAA/QgBA+gFBAIgJBlIh4AAIAcmSICxAAIAjC1QAQBPABAnIALAAQABgnAQhPIAji1ICwAAIAdGSg");
	this.shape_5.setTransform(403.35,72.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("ABfBuQgjgRg8gwQg9AwgiARQgiARglAAQgxAAgegkQgfglAAg2QAAg1AfglQAegkAxAAQAmAAAfAQQAfAPBCA1QBCg1AfgPQAggQAlAAQAxAAAfAkQAfAlAAA1QAAA2gfAlQgfAkgxAAQglAAgigRgABtgdQgRAIgiAVIAKAHIALAIIAMAHIAMAHIAMAFQAHADAGABIAMABQAQAAAKgLQAJgMAAgQQAAgQgJgLQgKgKgQAAQgPAAgQAIgAilgbQgKALAAAQQAAAQAKAMQAKALAQAAIAMgBQAGgBAHgDIAMgFIAMgHIALgHIAMgIIAJgHQghgVgRgIQgRgIgOAAQgQAAgKAKg");
	this.shape_6.setTransform(328.975,73.275);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AhAFKIAAqTICBAAIAAKTg");
	this.shape_7.setTransform(269.325,71.2);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AjCD+IAAn7IFSAAIAABqIjLAAIAABOIBDAAQAdAAAbAGQAbAFAYANQAYAMARASQASASAKAbQAKAcAAAiQAAAogPAfQgQAggaATQgcAUgjAKQgjAKgnAAgAg7CTIA7AAQA6AAgBg3QABgbgPgPQgQgOgbAAIg7AAg");
	this.shape_8.setTransform(219.9,66.925);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AifD+IAAn7IE/AAIAABxIi4AAIAAGKg");
	this.shape_9.setTransform(177.75,66.925);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("Ag7ECQgdgHgcgUQgcgUgVgdQgUgdgNgvQgMguAAg5QAAg6AMgvQAMgvAVgeQAUgeAcgUQAcgUAdgIQAegIAgAAQAfgBAdAJQAcAHAcAUQAcATAUAeQAVAdAMAvQAMAuAAA4QAAA7gMAvQgMAvgUAeQgUAfgbAUQgcATgdAIQgeAJgggBQgfABgdgJgAgyhxQgSApAABIQAABKASApQASApAgAAQAfAAATgpQASgnAAhJQAAhKgSgqQgSgqggAAQggABgSApg");
	this.shape_10.setTransform(119.875,66.95);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AhCD+QgcgGgZgNQgagNgQgVQgQgUgHgdQgHgdAIgmIB3AAQgIAhAOAUQAPATAkAAQAbAAASgTQARgSAAgnQAAgqgRgSQgRgTgbAAQgkAAgSAiIh2gXIAWkQIE0AAIAABqIjYAAIgEAvQgDAjgJAUIAGADQAZgVAXgIQAXgIAjAAQAfAAAbAKQAcAKAWAUQAXAUANAgQANAgAAAqQAABYgzAuQg0AthdAAQgfAAgcgGg");
	this.shape_11.setTransform(75.9867,67.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_3
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#5549BC").s().p("EgysAK8Qh8AAhYhYQhYhYAAh8IAAsfQAAh8BYhYQBYhYB8AAMBlZAAAQB8AABYBYQBYBYAAB8IAAMfQAAB8hYBYQhYBYh8AAg");
	this.shape_12.setTransform(354.4945,70,1.0001,1);

	this.timeline.addTween(cjs.Tween.get(this.shape_12).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rub, new cjs.Rectangle(0,0,709,140), null);


(lib.date = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AA+DJIAAiPIgjAAQgVABgKAKQgLALgFAcQgGAjgbA6IiJAAQATgTAchRQAWhHBLgFIAAgKQgggCgYgJQgZgIgOgOQgOgQgHgRQgHgRAAgSQAAglAVgbQAVgaAhgMQAggNAnAAIDWAAIAAGSgAgahrQgNANAAAYQAAAUAPANQAPANAUAAIAzAAIAAhgIg3AAQgTAAgOANg");
	this.shape.setTransform(514.275,72.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AiVDLIgvgFIAAhiIATACIAPgCQAHgBAFgFQAFgFAEgHQAFgHADgLIAEgbQACgPABgWIACgtIAAg7IAAhjIFBAAIAAGSIiBAAIAAk3IhFAAIAAAdIgBBFQAAAdgDAcQgCAcgEAUQgDAUgHASQgFATgIALQgIAMgLAJQgMAKgNAFQgOAEgSADQgOACgQAAIgJgBg");
	this.shape_1.setTransform(470.45,72.405);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhSDGQgngPgXgcQgZgcgLglQgNgmAAguQABgjAGggQAIghAQgbQAPgcAYgUQAXgUAjgLQAigMApAAQAyAAAlAPQAlAOAUAaQAVAZAJAfQAJAeAAAmQAAAmgEAWIj4AAQAAAwASAeQARAdAlAAQAhAAAQgPQAPgPABgkIBvAAIAAARQABA8gxAiQgwAihVAAQgzAAgngPgAgohvQgSAZgBAsICGAAIAAgEQAAgugOgWQgPgWghAAQgiAAgTAZg");
	this.shape_2.setTransform(428.35,72.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AjHEVIAAoeICBAAIAAAFQAAAagKAdIAMAGQAVglAagUQAYgUApAAQBJAAAqA4QApA4AABmQAAA0gLAoQgNApgVAZQgVAagdANQgcANgiAAQgXAAgUgHQgVgIgOgMQgOgMgJgLQgJgLgGgLIgMAFQAPAnAAAnIAAB2gAg2ihQgTAgAABDQAABCATAgQATAgAgAAQAfAAATggQASggAAhCQAAhDgSggQgTghgfAAQggAAgTAhg");
	this.shape_3.setTransform(384.275,78.625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AA3DJIAAkrIhsAAIAAErIiBAAIAAmSIFtAAIAAGSg");
	this.shape_4.setTransform(338.15,72.2);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhzDLQgXgKgPgQQgOgQgIgUQgIgUAAgUQAAgcAIgXQAIgWANgPQANgPAUgLQAUgMAUgGQATgHAagFQAagEATgCIAugDIAAgcQAAgbgOgOQgPgPgcAAQgiAAgOATQgOATAGAbIhrAAQgDgXAEgTQADgVAMgSQANgSAUgNQAUgNAhgIQAggIApAAQApAAAfAHQAfAHATAMQAUAMALASQAMASAFAUQAEAVAAAaIAAERIh9AAIAAgFQAAgPANgoIgLgFQgmBMhXAAQgcAAgXgKgAgCANQgYAGgNAJQgOAJgGAMQgGALAAAPQAAAYAQAPQAQAPAaAAQAVAAAPgOQAPgOAGgUQAFgUAAgaIAAgdQgiABgXAGg");
	this.shape_5.setTransform(294.425,72.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("Ag7ECQgdgHgcgUQgcgUgVgdQgUgdgNgvQgMguAAg5QAAg6AMgvQAMgvAVgeQAUgeAcgUQAcgUAdgIQAegIAgAAQAfgBAdAJQAcAHAcAUQAcATAUAeQAVAdAMAvQAMAuAAA4QAAA7gMAvQgMAvgUAeQgUAfgbAUQgcATgdAIQgeAJgggBQgfABgdgJgAgyhxQgSApAABIQAABKASApQASApAgAAQAfAAATgpQASgnAAhJQAAhKgSgqQgSgqggAAQggABgSApg");
	this.shape_6.setTransform(236.875,66.95);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AhBEDQgfgHgbgOQgbgOgTgVQgSgWgHgdQgHgdALgkIB5AAQgMAlAVATQAUASAoAAQBAAAAAg3QAAgfgSgNQgTgOgbAAIgmAAIAAhdIAkAAQAZAAASgPQASgQAAgdQAAgfgSgOQgSgPgYAAQgTAAgPAIQgPAHgIARQgIARAIAaIh0AAQgLguAKghQAKghAcgVQAcgVAjgKQAjgLAnAAQA1AAApAPQAqAPAZAgQAZAfAAAsQAAAvgVAaQgWAagrASIAAAKQBiAgAABeQAAAugbAhQgcAggsAPQgtAPg5AAQgfAAgfgHg");
	this.shape_7.setTransform(192.135,66.875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AiYCeQg1g2AAhoQAAhmA1g3QA1g3BkAAQBjAAA1A3QA1A3AABmQAABng1A3Qg1A3hjAAQhkAAg1g3gAg0hkQgRAdAABHQAAAyAIAdQAIAcAOAMQAPALAZAAQAkAAARgcQAQgdAAhJQAAhGgRgdQgQgegkAAQglAAgQAdg");
	this.shape_8.setTransform(133.425,72.225);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("ACFE2IAAhwIkFAAIAABwIiEAAIAAjiIADAAQBfAAAAkXIAAhyIF0AAIAAGJIAzAAIAADigAgshHQgFAzgMAdQgKAdgNAPQgNAOgRAGIAAALIC+AAIAAkYIhyAAQAABKgGAzg");
	this.shape_9.setTransform(82.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer_3
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#5549BC").s().p("EgqQAK8Qh8AAhYhYQhYhYAAh8IAAsfQAAh8BYhYQBYhYB8AAMBUhAAAQB8AABYBYQBYBYAAB8IAAMfQAAB8hYBYQhYBYh8AAg");
	this.shape_10.setTransform(300.5,70);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.date, new cjs.Rectangle(0,0,601,140), null);


(lib.center_tag_2_3_4str = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AhVBZIAAgqQALACAFgJQAGgHgBgQIAAhqICWAAIAACyIg5AAIAAiFIgpAAIAABHIgBAUQgCALgGAKQgEAKgLAGQgLAGgRABQgKAAgLgCg");
	this.shape.setTransform(179.55,25.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AAjB3IAAh7IgDAAIgvB7IhKAAIAAiyIA4AAIAAB7IACAAIAvh7IBKAAIAACygAgdhFQgMgEgHgHQgIgIgDgJQgEgKAAgLIAoAAQAAAJAGAGQAGAGALAAQAMAAAGgGQAGgGAAgJIAnAAQAAALgDAKQgDAJgHAIQgIAHgMAEQgMAFgSAAQgRAAgMgFg");
	this.shape_1.setTransform(159.65,22.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgHgHgDgJQgEgJAAgJQAAgWAKgNQAKgNAQgGQAQgIATgCIAjgEIAAgHQAAgNgHgIQgGgHgMAAQgOAAgGAHQgGAIAAAKIgwAAQAAgOAFgLQAFgLAJgIQAJgHAOgFQAPgEATgBQAWAAAPAGQAPAFAKAJQAJAKAFANQAEAOAAAPIAABwIg0AAIAAgZIgCAAQgGAOgNAHQgMAJgZgBQgNABgJgFgAAAAJQgLACgGAEQgGAFgCAFQgDAFAAAHQAAAKAHAFQAGAFAJAAQAGABAEgDQAGgCAFgGQAEgFADgJQADgJAAgMIAAgHQgQABgJADg");
	this.shape_2.setTransform(139.275,24.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgnB6QgRgGgLgPQgKgOgFgWQgFgWAAgeQAAgWADgXQACgWAJgSQAJgTAQgMQARgNAcgDIBHgJIAEAyIhIAJQgMABgJAFQgJAGgFAIQgFAIgDAKQgCALAAALIAAAFIACAAQAEgTAQgLQARgKAWAAQASAAANAGQANAGAJALQAKAMAEAOQAFAPAAARQAAAUgGARQgGARgKANQgLAMgQAHQgQAGgVAAQgXAAgSgHgAgNAAQgFACgDAFQgDAGgCAJIgBAVIABAVQACAJADAFQADAFAFACQAFACAIAAQAIAAAFgCQAFgDAEgFQADgGABgIQABgJAAgNQAAgZgFgJQgGgJgQAAQgIAAgFACg");
	this.shape_3.setTransform(120.375,21.525);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AhDBGQgYgYAAguQAAgtAYgZQAXgYAsAAQAtAAAXAYQAYAZAAAtQAAAugYAYQgXAZgtAAQgsAAgXgZgAgNgyQgGADgDAFQgEAGgCAKQgCALAAAPQAAAQACAKQACALAEAFQADAGAGACQAGABAHAAQAIAAAGgBQAGgCADgGQAEgFACgLQACgKAAgQQAAgPgCgLQgCgKgEgGQgDgFgGgDQgGgCgIAAQgHAAgGACg");
	this.shape_4.setTransform(100.125,25);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("ABTBxIgKitIgCAAIghCtIhLAAIghitIgCAAIgMCtIg8AAIATjiIBcAAIAhCzIACAAIAiizIBaAAIATDig");
	this.shape_5.setTransform(73.975,22.6);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgtAXIAAgtIBbAAIAAAtg");
	this.shape_6.setTransform(52.975,25.075);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgdBxIAAiuIg+AAIAAg0IC3AAIAAA0Ig+AAIAACug");
	this.shape_7.setTransform(37.475,22.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AhQBaIAAizIBYAAQAeAAASAKQASAKAAAZQAAAGgCAGQgDAGgEAGQgFAFgIAFQgHAEgLACIAAAEQANAAAJAEQAJAEAGAGQAFAFACAHQADAHAAAHQAAAPgGAJQgHAKgKAGQgKAFgOADQgNACgPAAgAgYA2IAbAAQAKAAAGgFQAGgEAAgJQAAgKgHgEQgGgEgIAAIgcAAgAgYgRIAVAAQAIAAAHgFQAHgEAAgKQAAgJgGgEQgGgEgHAAIgYAAg");
	this.shape_8.setTransform(11.825,24.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,199.1,47.1);


(lib.center_tag_2_2_4str = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AhYB8IAAjxIA1AAIAAASIADAAQATgYAfAAQAjABASAYQASAZAAAuQAAAvgSAXQgTAXgfAAQgPAAgMgFQgNgGgIgMIgEAAIAABRgAgPhPQgGADgEAFQgEAGgBALQgCAKAAAQQAAAQACALQABAJAEAFQAEAHAGABQAGACAIAAQAHAAAGgCQAFgBAEgHQAEgFACgJQACgLAAgQQAAgQgCgKQgCgLgEgGQgEgFgFgDQgGgBgHAAQgIAAgGABg");
	this.shape.setTransform(185.325,27.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgjBYQgRgHgLgMQgLgMgGgRQgFgRAAgUQAAgTAFgSQAFgSALgNQALgOARgHQARgIAWAAQAYAAAQAHQAQAGAKAMQAJAMAEARQAEAQAAAUIAAASIhxAAIAAACQAAASAIALQAIALAPAAQAPAAAIgHQAIgHAAgIIAyAAQAAANgGALQgGALgKAIQgLAJgPAEQgPAFgTAAQgVAAgRgHgAgSguQgJAJAAATIA+AAIAAgCQAAgTgHgIQgGgJgQAAQgPAAgJAKg");
	this.shape_1.setTransform(164.975,24.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("ABABaIgGiLIgDAAIgWCLIhBAAIgWiLIgDAAIgHCLIg1AAIANizIBSAAIAWCOIACAAIAWiOIBRAAIANCzg");
	this.shape_2.setTransform(142.3,24.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AhDBGQgYgYAAguQAAgtAYgZQAXgYAsAAQAtAAAXAYQAYAZAAAtQAAAugYAYQgXAZgtAAQgsAAgXgZgAgNgyQgGADgDAFQgEAGgCAKQgCALAAAPQAAAQACAKQACALAEAFQADAGAGACQAGABAHAAQAIAAAGgBQAGgCADgGQAEgFACgLQACgKAAgQQAAgPgCgLQgCgKgEgGQgDgFgGgDQgGgCgIAAQgHAAgGACg");
	this.shape_3.setTransform(119.025,25);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AAaBaIAAhEIgzAAIAABEIg5AAIAAizIA5AAIAABDIAzAAIAAhDIA5AAIAACzg");
	this.shape_4.setTransform(98.8,24.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AAjB3IAAh7IgDAAIgvB7IhKAAIAAiyIA4AAIAAB7IACAAIAvh7IBKAAIAACygAgdhFQgMgEgHgHQgIgIgDgJQgEgKAAgLIAoAAQAAAJAGAGQAGAGALAAQAMAAAGgGQAGgGAAgJIAnAAQAAALgDAKQgDAJgHAIQgIAHgMAEQgMAFgSAAQgRAAgMgFg");
	this.shape_5.setTransform(71,22.025);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AhDBGQgYgYAAguQAAgtAYgZQAXgYAsAAQAtAAAXAYQAYAZAAAtQAAAugYAYQgXAZgtAAQgsAAgXgZgAgNgyQgGADgDAFQgEAGgCAKQgCALAAAPQAAAQACAKQACALAEAFQADAGAGACQAGABAHAAQAIAAAGgBQAGgCADgGQAEgFACgLQACgKAAgQQAAgPgCgLQgCgKgEgGQgDgFgGgDQgGgCgIAAQgHAAgGACg");
	this.shape_6.setTransform(50.025,25);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AhQBaIAAizIBYAAQAeAAASAKQASAKAAAZQAAAGgCAGQgDAGgEAGQgFAFgIAFQgHAEgLACIAAAEQANAAAJAEQAJAEAGAGQAFAFACAHQADAHAAAHQAAAPgGAJQgHAKgKAGQgKAFgOADQgNACgPAAgAgYA2IAbAAQAKAAAGgFQAGgEAAgJQAAgKgHgEQgGgEgIAAIgcAAgAgYgRIAVAAQAIAAAHgFQAHgEAAgKQAAgJgGgEQgGgEgHAAIgYAAg");
	this.shape_7.setTransform(30.875,24.975);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("Ag9BIQgYgXABgxQAAgwAYgXQAXgXAqAAQARAAAOAEQAQAFAKAIQALAJAGANQAHANAAAQIAAAHIg1AAIAAgDQABgQgJgHQgIgHgLAAQgGAAgGACQgGACgEAGQgEAGgCAKQgCAKAAAQQAAAQACAJQABALAEAGQAEAFAGADQAGACAHAAIAKgBQAFgBADgEQAEgDADgGQADgGgBgJIAAgDIA1AAIAAAGQgBAQgFANQgGANgLAJQgKAJgPAFQgOAFgTAAQgqAAgYgXg");
	this.shape_8.setTransform(11.6,24.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,197.5,47.1);


(lib.center_tag_2_1_4str = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AgjBYQgRgHgLgMQgLgMgGgRQgFgRAAgUQAAgTAFgSQAFgSALgNQALgOARgHQARgIAWAAQAYAAAQAHQAQAGAKAMQAJAMAEARQAEAQAAAUIAAASIhxAAIAAACQAAASAIALQAIALAPAAQAPAAAIgHQAIgHAAgIIAyAAQAAANgGALQgGALgKAIQgLAJgPAEQgPAFgTAAQgVAAgRgHgAgSguQgJAJAAATIA+AAIAAgCQAAgTgHgIQgGgJgQAAQgPAAgJAKg");
	this.shape.setTransform(189.725,24.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgcBaIAAiFIgrAAIAAguICPAAIAAAuIgrAAIAACFg");
	this.shape_1.setTransform(172.35,24.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AAjBaIAAh7IgDAAIgwB7IhJAAIAAizIA3AAIAAB7IADAAIAwh7IBJAAIAACzg");
	this.shape_2.setTransform(153.85,24.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("Ag9BIQgYgXAAgxQABgwAYgXQAXgXAqAAQAQAAAQAEQAPAFAKAIQALAJAGANQAHANgBAQIAAAHIg0AAIAAgDQABgQgJgHQgIgHgLAAQgGAAgGACQgGACgEAGQgEAGgCAKQgCAKAAAQQAAAQACAJQACALAEAGQADAFAGADQAGACAHAAIAKgBQAEgBAEgEQAFgDACgGQADgGgBgJIAAgDIA0AAIAAAGQAAAQgFANQgGANgKAJQgLAJgPAFQgPAFgSAAQgqAAgYgXg");
	this.shape_3.setTransform(133.65,24.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgjBYQgRgHgLgMQgLgMgGgRQgFgRAAgUQAAgTAFgSQAFgSALgNQALgOARgHQARgIAWAAQAYAAAQAHQAQAGAKAMQAJAMAEARQAEAQAAAUIAAASIhxAAIAAACQAAASAIALQAIALAPAAQAPAAAIgHQAIgHAAgIIAyAAQAAANgGALQgGALgKAIQgLAJgPAEQgPAFgTAAQgVAAgRgHgAgSguQgJAJAAATIA+AAIAAgCQAAgTgHgIQgGgJgQAAQgPAAgJAKg");
	this.shape_4.setTransform(114.375,24.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AAaBaIAAhEIgyAAIAABEIg6AAIAAizIA6AAIAABDIAyAAIAAhDIA5AAIAACzg");
	this.shape_5.setTransform(94.7,24.975);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgjBYQgRgHgLgMQgLgMgGgRQgFgRAAgUQAAgTAFgSQAFgSALgNQALgOARgHQARgIAWAAQAYAAAQAHQAQAGAKAMQAJAMAEARQAEAQAAAUIAAASIhxAAIAAACQAAASAIALQAIALAPAAQAPAAAIgHQAIgHAAgIIAyAAQAAANgGALQgGALgKAIQgLAJgPAEQgPAFgTAAQgVAAgRgHgAgSguQgJAJAAATIA+AAIAAgCQAAgTgHgIQgGgJgQAAQgPAAgJAKg");
	this.shape_6.setTransform(74.975,24.975);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AhYB8IAAjxIA1AAIAAASIADAAQATgYAfAAQAjABASAYQASAZAAAuQAAAvgSAXQgTAXgfAAQgPAAgMgFQgNgGgIgMIgEAAIAABRgAgPhPQgGADgEAFQgEAGgBALQgCAKAAAQQAAAQACALQABAJAEAFQAEAHAGABQAGACAIAAQAHAAAGgCQAFgBAEgHQAEgFACgJQACgLAAgQQAAgQgCgKQgCgLgEgGQgEgFgFgDQgGgBgHAAQgIAAgGABg");
	this.shape_7.setTransform(55.375,27.85);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgjBYQgRgHgLgMQgLgMgGgRQgFgRAAgUQAAgTAFgSQAFgSALgNQALgOARgHQARgIAWAAQAYAAAQAHQAQAGAKAMQAJAMAEARQAEAQAAAUIAAASIhxAAIAAACQAAASAIALQAIALAPAAQAPAAAIgHQAIgHAAgIIAyAAQAAANgGALQgGALgKAIQgLAJgPAEQgPAFgTAAQgVAAgRgHgAgSguQgJAJAAATIA+AAIAAgCQAAgTgHgIQgGgJgQAAQgPAAgJAKg");
	this.shape_8.setTransform(35.025,24.975);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AAkBxIAAiuIhHAAIAACuIg8AAIAAjiIC/AAIAADig");
	this.shape_9.setTransform(13.675,22.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,201.6,47.1);


(lib.center_tag_1_2_3str = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AgjB1QgRgHgLgMQgLgMgGgRQgFgRAAgUQAAgUAFgRQAFgSALgNQALgOARgHQARgIAWAAQAYAAAQAHQAQAGAKAMQAJAMAEARQAEAPAAAUIAAATIhxAAIAAACQAAASAIALQAIALAPAAQAPAAAIgHQAIgHAAgIIAyAAQAAANgGALQgGALgKAIQgLAJgPAEQgPAFgTAAQgVAAgRgHgAgSgRQgJAJAAASIA+AAIAAgCQAAgSgHgIQgGgJgQAAQgPAAgJAKgAAShOQgIgIAAgKQAAgMAIgHQAIgIAMAAQANAAAIAIQAIAHAAAMQAAAKgIAIQgIAIgNAAQgMAAgIgIgAgthOQgIgIAAgKQAAgMAIgHQAIgIANAAQAMAAAIAIQAHAHAAAMQAAAKgHAIQgIAIgMAAQgNAAgIgIg");
	this.shape.setTransform(214.425,22.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag9BIQgYgXAAgxQAAgwAZgXQAXgXAqAAQAQAAAQAEQAPAFAKAIQALAJAGANQAHANgBAQIAAAHIg0AAIAAgDQABgQgJgHQgIgHgLAAQgGAAgGACQgGACgEAGQgEAGgCAKQgCAKAAAQQAAAQACAJQACALAEAGQADAFAGADQAGACAHAAIAKgBQAEgBAEgEQAFgDACgGQADgGgBgJIAAgDIA0AAIAAAGQAAAQgFANQgGANgKAJQgLAJgPAFQgPAFgSAAQgqAAgYgXg");
	this.shape_1.setTransform(195.3,24.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AhQBaIAAizIBYAAQAeAAASAKQASAKAAAZQAAAGgCAGQgDAGgEAGQgFAFgIAFQgHAEgLACIAAAEQANAAAJAEQAJAEAGAGQAFAFACAHQADAHAAAHQAAAPgGAJQgHAKgKAGQgKAFgOADQgNACgPAAgAgYA2IAbAAQAKAAAGgFQAGgEAAgJQAAgKgHgEQgGgEgIAAIgcAAgAgYgRIAVAAQAIAAAHgFQAHgEAAgKQAAgJgGgEQgGgEgHAAIgYAAg");
	this.shape_2.setTransform(176.775,24.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgHgHgDgJQgEgJAAgJQAAgWAKgNQAKgNAQgGQAQgIATgCIAjgEIAAgHQAAgNgHgIQgGgHgMAAQgOAAgGAHQgGAIAAAKIgwAAQAAgOAFgLQAFgLAJgIQAJgHAOgFQAPgEATgBQAWAAAPAGQAPAFAKAJQAJAKAFANQAEAOAAAPIAABwIg0AAIAAgZIgCAAQgGAOgNAHQgMAJgZgBQgNABgJgFgAAAAJQgLACgGAEQgGAFgCAFQgDAFAAAHQAAAKAHAFQAGAFAJAAQAGABAEgDQAGgCAFgGQAEgFADgJQADgJAAgMIAAgHQgQABgJADg");
	this.shape_3.setTransform(150.325,24.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AAaBaIAAhEIgzAAIAABEIg5AAIAAizIA5AAIAABDIAzAAIAAhDIA5AAIAACzg");
	this.shape_4.setTransform(131.25,24.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AgcBaIAAiFIgrAAIAAguICPAAIAAAuIgsAAIAACFg");
	this.shape_5.setTransform(106.5,24.975);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AAjBaIAAh7IgDAAIgwB7IhJAAIAAizIA3AAIAAB7IADAAIAvh7IBKAAIAACzg");
	this.shape_6.setTransform(88,24.975);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgcBaIAAiFIgrAAIAAguICPAAIAAAuIgsAAIAACFg");
	this.shape_7.setTransform(69.55,24.975);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgyBaQgKgEgHgHQgHgHgDgJQgEgJAAgJQAAgWAKgNQAKgNAQgGQAQgIATgCIAjgEIAAgHQAAgNgHgIQgGgHgMAAQgOAAgGAHQgGAIAAAKIgwAAQAAgOAFgLQAFgLAJgIQAJgHAOgFQAPgEATgBQAWAAAPAGQAPAFAKAJQAJAKAFANQAEAOAAAPIAABwIg0AAIAAgZIgCAAQgGAOgNAHQgMAJgZgBQgNABgJgFgAAAAJQgLACgGAEQgGAFgCAFQgDAFAAAHQAAAKAHAFQAGAFAJAAQAGABAEgDQAGgCAFgGQAEgFADgJQADgJAAgMIAAgHQgQABgJADg");
	this.shape_8.setTransform(52.175,24.95);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AhQBaIAAizIBYAAQAeAAASAKQASAKAAAZQAAAGgCAGQgDAGgEAGQgFAFgIAFQgHAEgLACIAAAEQANAAAJAEQAJAEAGAGQAFAFACAHQADAHAAAHQAAAPgGAJQgHAKgKAGQgKAFgOADQgNACgPAAgAgYA2IAbAAQAKAAAGgFQAGgEAAgJQAAgKgHgEQgGgEgIAAIgcAAgAgYgRIAVAAQAIAAAHgFQAHgEAAgKQAAgJgGgEQgGgEgHAAIgYAAg");
	this.shape_9.setTransform(34.175,24.975);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AAqBxIgohXIgCAAIgqBXIhAAAIA7h0Ig2huIBBAAIAlBaIACAAIAjhaIA/AAIgxBrIA3B3g");
	this.shape_10.setTransform(13.075,22.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,226.3,47.1);


(lib.center_tag_1_1_3str = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AAmBsIAAglIh/AAIAAiyIA5AAIAACFIAuAAIAAiFIA6AAIAACFIATAAIAABSg");
	this.shape.setTransform(219.25,26.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AAZBaIAAhAIgSAAIggBAIg5AAIAmhIQgPgGgJgNQgJgOAAgRQAAgOAGgLQAFgLAKgHQAJgHANgDQANgEAPAAIBZAAIAACzgAgNgwQgGAGAAALQAAAJAHAGQAHAGAIAAIAWAAIAAgrIgYAAQgIAAgGAFg");
	this.shape_1.setTransform(198.425,24.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("Ag9BIQgYgXAAgxQAAgwAZgXQAXgXAqAAQAQAAAQAEQAPAFAKAIQALAJAGANQAHANAAAQIAAAHIg1AAIAAgDQABgQgJgHQgIgHgLAAQgGAAgGACQgGACgEAGQgEAGgCAKQgCAKAAAQQAAAQACAJQACALAEAGQADAFAGADQAGACAHAAIAKgBQAEgBAEgEQAFgDACgGQADgGgBgJIAAgDIA1AAIAAAGQgBAQgFANQgGANgKAJQgLAJgPAFQgPAFgSAAQgqAAgYgXg");
	this.shape_2.setTransform(180,24.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgjBYQgRgHgLgMQgLgMgGgRQgFgRAAgUQAAgTAFgSQAFgSALgNQALgOARgHQARgIAWAAQAYAAAQAHQAQAGAKAMQAJAMAEARQAEAQAAAUIAAASIhxAAIAAACQAAASAIALQAIALAPAAQAPAAAIgHQAIgHAAgIIAyAAQAAANgGALQgGALgKAIQgLAJgPAEQgPAFgTAAQgVAAgRgHgAgSguQgJAJAAATIA+AAIAAgCQAAgTgHgIQgGgJgQAAQgPAAgJAKg");
	this.shape_3.setTransform(160.725,24.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("ABABaIgGiLIgDAAIgWCLIhBAAIgWiLIgDAAIgHCLIg1AAIANizIBSAAIAWCOIACAAIAWiOIBRAAIANCzg");
	this.shape_4.setTransform(138.05,24.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AhQBaIAAizIBYAAQAeAAASAKQASAKAAAZQAAAGgCAGQgDAGgEAGQgFAFgIAFQgHAEgLACIAAAEQANAAAJAEQAJAEAGAGQAFAFACAHQADAHAAAHQAAAPgGAJQgHAKgKAGQgKAFgOADQgNACgPAAgAgYA2IAbAAQAKAAAGgFQAGgEAAgJQAAgKgHgEQgGgEgIAAIgcAAgAgYgRIAVAAQAIAAAHgFQAHgEAAgKQAAgJgGgEQgGgEgHAAIgYAAg");
	this.shape_5.setTransform(109.075,24.975);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AhJBxIAAgnIgZAAIAAgjIAZAAIAAgSIgZAAIAAgiIAZAAIAAhkIBVAAQARABAQADQAQAEAMAHQAMAIAHANQAIANAAASQgBASgGANQgHANgMAHQgMAIgRAFQgQAEgVgBIgVAAIAAASIA9AAIAAAjIg9AAIAAAngAgNgNIATAAQAQAAAIgHQAJgHAAgTQgBgQgHgHQgHgIgSAAIgTAAg");
	this.shape_6.setTransform(81.1,22.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgjBxQgRgGgNgOQgMgOgIgWQgHgXAAgiQAAghAHgWQAIgXAMgOQANgOARgGQARgGATAAQAUAAARAGQARAGAMAOQAMAOAHAXQAHAWAAAhQAAAigHAXQgHAWgMAOQgMAOgRAGQgRAGgUAAQgTAAgRgGgAgNhBQgGAEgDAIQgEAIAAAOQgCANAAASQAAATACAOQAAANAEAIQADAIAGAEQAFAEAIAAQAIAAAGgEQAFgEAEgIQAEgIABgNQABgOAAgTQAAgSgBgOQgBgNgEgIQgEgIgFgEQgGgDgIAAQgIAAgFADg");
	this.shape_7.setTransform(52.75,22.625);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgjByQgOgFgKgHQgJgJgGgLQgFgMAAgOIAzAAQAAAHAFAGQAFAGAMAAQALAAAIgFQAHgEAGgIQAFgJACgKQACgLAAgMIAAgIIgBAAQgHANgOAHQgNAIgTAAQgNAAgMgFQgNgFgKgIQgKgJgGgOQgGgOAAgTQAAgUAHgPQAIgPAMgKQAMgKAQgFQAPgEASgBQASAAAQAGQARAFAMANQANAOAHAVQAIAWAAAgQAAAZgFAWQgFAYgMAQQgLARgTAKQgSAJgaABQgQgBgNgEgAgOhHQgGADgDAFQgEAFgCAGQgCAHAAAGQAAAHACAHQACAGAEAFQADAEAGAEQAGADAHAAQAHAAAGgDQAFgEAEgEQAEgFACgGQACgHAAgHQAAgGgCgHQgCgGgEgFQgEgFgFgDQgGgDgHAAQgHAAgGADg");
	this.shape_8.setTransform(32.475,22.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AghByQgOgEgMgJQgLgJgIgOQgGgNgBgSIAAgFIA3AAIAAAFQAAANAJAGQAJAGALAAQAMAAAHgIQAIgIAAgJQAAgKgIgHQgGgJgQAAIgNAAIAAgpIANAAQANABAIgJQAGgIAAgLQAAgKgGgIQgGgIgLAAQgKAAgJAFQgIAGAAAOIAAACIg1AAIAAgFQAAgSAIgNQAGgMAMgIQALgIAPgEQAOgEAOAAQARABAOAEQAPADAKAHQAMAIAFALQAHAMAAAPQAAAXgLANQgLANgRAGIAAABQAWAFALAQQAMAPgBATQABALgGAMQgFAMgLAJQgLAJgQAGQgQAFgWABQgRgBgPgEg");
	this.shape_9.setTransform(12.1,22.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,231,47.1);


(lib.plastic_tiles_3_1_a = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// gb_png
	this.instance = new lib.gb();
	this.instance.setTransform(18,15,1.3999,1.3999);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(18,15,288.4,253.39999999999998);


(lib.plastic_tiles_2_2_a = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// min_png
	this.instance = new lib.min();
	this.instance.setTransform(57,28,1.3999,1.3999);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(57,28,280,299.6);


(lib.plastic_tiles_1_1_a = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// sim_png
	this.instance = new lib.sim();
	this.instance.setTransform(29,13,1.46,1.46);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(29,13,375.2,464.3);


(lib.gradient_blue = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.rf(["#453AAF","rgba(69,58,175,0.518)","rgba(69,58,175,0)"],[0,0.631,1],0,0,0,0,0,234.3).s().p("A5ZZaQqiqiAAu4QAAu3KiqiQKiqiO3AAQO4AAKiKiQKiKiAAO3QAAO4qiKiQqiKiu4AAQu3AAqiqig");
	this.shape.setTransform(230,230);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,460,460);


(lib.drive_agct = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// _d_background_jpg
	this.instance = new lib._3d_background();
	this.instance.setTransform(0,0,1.25,1.25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1000,1000);


(lib.tbank_logo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// tbank_logo_text
	this.instance = new lib.tbank_logo_text("synched",0);
	this.instance.setTransform(40.2,8.35,1,1,0,0,0,18.1,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// tbank_logo_letter
	this.instance_1 = new lib.tbank_logo_letter("synched",0);
	this.instance_1.setTransform(8.9,8.35,1,1,0,0,0,4,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// tbank_logo_shield
	this.instance_2 = new lib.tbank_logo_shield("synched",0);
	this.instance_2.setTransform(9,9,1,1,0,0,0,9,9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,77.5,17.9);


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

	// legal_short
	this.instance_1 = new lib.legal_short("synched",0);
	this.instance_1.setTransform(150,26.8,1,1,0,0,0,150,15.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({y:15.8,alpha:1},13,cjs.Ease.quadOut).wait(211).to({startPosition:0},0).to({alpha:0},15,cjs.Ease.quadIn).to({_off:true},1).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,206,42.5);


(lib.legal_big_res = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.legal_big("synched",0);
	this.instance.setTransform(150,15.8,1,1,0,0,0,150,15.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// legal_short
	this.instance_1 = new lib.legal_big("synched",0);
	this.instance_1.setTransform(150,15.8,1,1,0,0,0,150,15.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(239).to({_off:false},0).to({alpha:1},13,cjs.Ease.quadOut).wait(109));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,257.1,220.7);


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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(361));

	// st
	this.instance = new lib.background_color("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(360));

	// background_color
	this.instance_1 = new lib.background_color("synched",0);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({alpha:0},18,cjs.Ease.quadInOut).to({_off:true},1).wait(325).to({_off:false},0).to({alpha:1},15,cjs.Ease.quartInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1200,1200);


(lib.center_tag_2_4_4str = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.date();
	this.instance.setTransform(123.6,25.85,0.37,0.37,0,0,0,334.1,69.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,222.4,51.8);


(lib.center_tag_1_3_3str = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.rub();
	this.instance.setTransform(123.6,25.85,0.37,0.37,0,0,0,334.1,69.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,262.3,51.8);


(lib.gradient = function(mode,startPosition,loop,reversed) {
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

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(239).to({_off:false},0).to({alpha:1},18,cjs.Ease.cubicInOut).wait(104));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,442.7,442.7);


(lib.plastic_tiles_3_2_a = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.plastic_tiles_3_1_a("synched",0);
	this.instance.setTransform(143.1,129.55,1,1,0,0,0,162.5,146);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:146.1,rotation:-5.0002,x:127.25,y:164.6},59,cjs.Ease.quadInOut).to({regY:146,rotation:0,x:143.1,y:129.55},60,cjs.Ease.quadInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-28.1,-1.4,315.3,300.5);


(lib.plastic_tiles_2_1_a = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.plastic_tiles_2_2_a("synched",0);
	this.instance.setTransform(130,153.2,1,1,0,0,0,187,183.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:7.4946,x:132.95,y:125.3},59,cjs.Ease.quadInOut).to({rotation:0,x:130,y:153.2},60,cjs.Ease.quadInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14.7,-45.8,316.7,343.3);


(lib.plastic_tiles_1_2_a = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.plastic_tiles_1_1_a("synched",0);
	this.instance.setTransform(190.1,231.85,1,1,0,0,0,221,264);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:263.9,scaleX:0.9398,scaleY:0.9398,rotation:-2.8133,x:190.15,y:222.8},128,cjs.Ease.cubicInOut).to({regY:264,scaleX:1,scaleY:1,rotation:0,x:190.1,y:231.85},131,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2,-21.1,375.5,466.40000000000003);


(lib.interstate_a = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// plastic_tiles_2_8qlm
	this.instance = new lib.plastic_tiles_2_1_a("synched",29);
	this.instance.setTransform(667.7,606.85,0.7324,0.7324,0,0,0,130.1,153.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(239).to({startPosition:28},0).to({_off:true},1).wait(120));

	// plastic_tiles_1_qaxj
	this.instance_1 = new lib.plastic_tiles_1_2_a("synched",0);
	this.instance_1.setTransform(537.45,497.65,0.7324,0.7324,0,0,0,190.2,231.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(239).to({startPosition:239},0).to({_off:true},1).wait(120));

	// plastic_tiles_3_zcgk
	this.instance_2 = new lib.plastic_tiles_3_2_a("synched",29);
	this.instance_2.setTransform(375.3,385.7,0.7324,0.7324,0,0,0,143.1,129.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(239).to({startPosition:28},0).to({_off:true},1).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(249.8,289.6,543.7,422.79999999999995);


(lib.interstate = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// drive_agct
	this.instance = new lib.drive_agct("synched",0);
	this.instance.setTransform(498.55,374.05,1,1,0,0,0,499.5,375);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(239).to({startPosition:0},0).to({_off:true},1).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.9,-0.9,1000,1000);


(lib.creative_a = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// plastic_tiles_3_zcgk
	this.instance = new lib.interstate_a("synched",0);
	this.instance.setTransform(499,498.95,1.2029,1.2029,0,0,0,499,499);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:499.1,regY:499.1,scaleX:1,scaleY:1,x:499.1,y:499.05,startPosition:119},239,cjs.Ease.cubicOut).wait(121));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(210.6,256.8,633,494.90000000000003);


(lib.creative = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// plastic_tiles_3_zcgk
	this.instance = new lib.interstate("synched",0);
	this.instance.setTransform(499,498.95,1.2029,1.2029,0,0,0,499,499);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:499.1,regY:499.1,scaleX:1,scaleY:1,x:499.1,y:499.05,startPosition:119},239,cjs.Ease.cubicOut).wait(121));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-102.3,-102.4,1202.8999999999999,1202.9);


(lib.bubble = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ElrJG5sIwKAAQkpAAhlgGQiZgIhegfQjQhDiaibQibiahDjQQgfhegJiZQgFhmAAkoMAAAtu6MMebAAAMAAAOC0MrogAAAIAAPdg");
	mask.setTransform(2554,-2157.775);

	// Layer_2
	this.instance = new lib.white_gradient();
	this.instance.setTransform(344.3,606.9,3.6199,3.6199,0,0,0,255,255);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bubble_mlpq
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFDD2D").s().p("ElrJG5sIwKAAQkpAAhlgGQiZgIhegfQjQhDiaibQibiahDjQQgfhegJiZQgFhmAAkoMAAAtu6MMebAAAMAAAOC0MrogAAAIAAPdg");
	this.shape.setTransform(2554,-2157.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-5083.5,5110,5851.5);


(lib.center_tagline_2_4str = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.center_tag_2_4_4str("synched",0);
	this.instance.setTransform(-55.15,145.2,1,1,0,0,0,56,20.2);

	this.instance_1 = new lib.center_tag_2_3_4str("synched",0);
	this.instance_1.setTransform(-43.55,97.2,1,1,0,0,0,56,20.2);

	this.instance_2 = new lib.center_tag_2_2_4str("synched",0);
	this.instance_2.setTransform(-42.75,59.2,1,1,0,0,0,56,20.2);

	this.instance_3 = new lib.center_tag_2_1_4str("synched",0);
	this.instance_3.setTransform(28.1,20.2,1,1,0,0,0,128.9,20.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(360));

	// tag_1_3
	this.instance_4 = new lib.center_tag_2_4_4str("synched",0);
	this.instance_4.setTransform(-55.15,176.4,1,1,0,0,0,56,20.2);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(131).to({_off:false},0).to({y:145.2,alpha:1},18,cjs.Ease.quadOut).wait(75).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.cubicInOut).to({_off:true},1).wait(120));

	// tag_1_3
	this.instance_5 = new lib.center_tag_2_3_4str("synched",0);
	this.instance_5.setTransform(-43.55,133.4,1,1,0,0,0,56,20.2);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(127).to({_off:false},0).to({y:97.2,alpha:1},18,cjs.Ease.quadOut).wait(79).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.cubicInOut).to({_off:true},1).wait(120));

	// tag_1_2
	this.instance_6 = new lib.center_tag_2_2_4str("synched",0);
	this.instance_6.setTransform(-42.75,86.15,1,1,0,0,0,56,20.2);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(123).to({_off:false},0).to({y:59.2,alpha:1},18,cjs.Ease.quadOut).wait(83).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.cubicInOut).to({_off:true},1).wait(120));

	// tag_1_1
	this.instance_7 = new lib.center_tag_2_1_4str("synched",0);
	this.instance_7.setTransform(28.1,42.2,1,1,0,0,0,128.9,20.2);
	this.instance_7.alpha = 0;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(119).to({_off:false},0).to({y:20.2,alpha:1},18,cjs.Ease.quadOut).wait(87).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.cubicInOut).to({_off:true},1).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-111.1,0,222.3,208);


(lib.center_tagline_1_3str = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.center_tag_1_3_3str("synched",0);
	this.instance.setTransform(-75.15,111.2,1,1,0,0,0,56,20.2);

	this.instance_1 = new lib.center_tag_1_2_3str("synched",0);
	this.instance_1.setTransform(-57.15,59.2,1,1,0,0,0,56,20.2);

	this.instance_2 = new lib.center_tag_1_1_3str("synched",0);
	this.instance_2.setTransform(13.4,20.2,1,1,0,0,0,128.9,20.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(360));

	// tag_1_3
	this.instance_3 = new lib.center_tag_1_3_3str("synched",0);
	this.instance_3.setTransform(-75.15,141.4,1,1,0,0,0,56,20.2);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(9).to({_off:false},0).to({y:111.2,alpha:1},18,cjs.Ease.quadOut).wait(77).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.quartInOut).to({_off:true},1).wait(240));

	// tag_1_2
	this.instance_4 = new lib.center_tag_1_2_3str("synched",0);
	this.instance_4.setTransform(-57.15,86.15,1,1,0,0,0,56,20.2);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(5).to({_off:false},0).to({y:59.2,alpha:1},18,cjs.Ease.quadOut).wait(81).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.quartInOut).to({_off:true},1).wait(240));

	// tag_1_1
	this.instance_5 = new lib.center_tag_1_1_3str("synched",0);
	this.instance_5.setTransform(13.4,42.2,1,1,0,0,0,128.9,20.2);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).to({y:20.2,alpha:1},18,cjs.Ease.quadOut).wait(85).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.quartInOut).to({_off:true},1).wait(240));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-131.1,0,262.29999999999995,173);


(lib.bubble_res = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// bubble
	this.instance = new lib.bubble();
	this.instance.setTransform(567.9,1252.45,0.2222,0.2222,0,0,0,540,553.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(229).to({x:120.2,y:1899.75},20,cjs.Ease.quadInOut).wait(111));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-128.4,0,1711.5,2116.7);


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
	this.instance.setTransform(279.15,36.4,0.8,0.798,0,0,0,30.2,12.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(360));

	// tbank_logo
	this.instance_1 = new lib.tbank_logo();
	this.instance_1.setTransform(21.1,21.05,1.6748,1.6751,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(360));

	// fade
	this.fade = new lib.fade();
	this.fade.name = "fade";
	this.fade.setTransform(-450,-300);

	this.timeline.addTween(cjs.Tween.get(this.fade).wait(360));

	// center_tagline_2_4str
	this.instance_2 = new lib.center_tagline_2_4str();
	this.instance_2.setTransform(149.4,140.6,0.9607,0.96,0,0,0,-0.6,58.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(360));

	// center_tagline_1_4str
	this.instance_3 = new lib.center_tagline_1_3str();
	this.instance_3.setTransform(149.85,161.7,0.9607,0.96,0,0,0,-0.1,62.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(360));

	// legal_res
	this.instance_4 = new lib.legal_res();
	this.instance_4.setTransform(150,579.05,1.33,1.33,0,0,0,103,24.4);
	this.instance_4.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(360));

	// legal_big_res
	this.instance_5 = new lib.legal_big_res();
	this.instance_5.setTransform(24,190.2,1,1,0,0,0,2.5,0.5);
	this.instance_5.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(360));

	// gradient
	this.instance_6 = new lib.gradient();
	this.instance_6.setTransform(147.5,299.95,1,1,0,0,0,221.3,221.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(360));

	// bubble_res
	this.instance_7 = new lib.bubble_res();
	this.instance_7.setTransform(429.85,-80.05,1.25,1.25,0,0,0,791.6,973.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(360));

	// gradient_blue
	this.instance_8 = new lib.gradient_blue("synched",0);
	this.instance_8.setTransform(150.05,601,2.4265,0.51,0,0,0,230,231.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(360));

	// creative_res
	this.instance_9 = new lib.creative_a();
	this.instance_9.setTransform(136.15,432.8,0.3779,0.3779,0,0,0,499.3,499.2);

	this.instance_10 = new lib.creative();
	this.instance_10.setTransform(133.45,443.6,0.3915,0.3915,0,0,0,499.2,499.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(360));

	// background_color
	this.background = new lib.background_color("synched",0);
	this.background.name = "background";
	this.background.setTransform(-450,-300);

	this.timeline.addTween(cjs.Tween.get(this.background).wait(360));

	// legal_gradient
	this.legal_gradient = new lib.legal_gradient("synched",0);
	this.legal_gradient.name = "legal_gradient";
	this.legal_gradient.setTransform(2046.75,900,1,1,0,0,0,600,1200);

	this.timeline.addTween(cjs.Tween.get(this.legal_gradient).wait(360));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-300,-997.3,2946.8,1897.3);
// library properties:
lib.properties = {
	id: '17E7177170D2104EAB697643652CB5DE',
	width: 300,
	height: 600,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"index_atlas_P_1.png", id:"index_atlas_P_1"},
		{src:"index_atlas_NP_1.jpg", id:"index_atlas_NP_1"}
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