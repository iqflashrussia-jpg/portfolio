(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"300x500_atlas_P_1", frames: [[0,0,1152,1152]]},
		{name:"300x500_atlas_P_2", frames: [[868,208,120,120],[0,208,866,174],[0,0,898,206],[900,0,120,120],[868,330,120,120],[0,384,120,120],[122,384,120,120]]}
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



(lib.airplane = function() {
	this.initialize(ss["300x500_atlas_P_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.creative = function() {
	this.initialize(ss["300x500_atlas_P_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.frame = function() {
	this.initialize(ss["300x500_atlas_P_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.frame_shadow = function() {
	this.initialize(ss["300x500_atlas_P_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.homepercent = function() {
	this.initialize(ss["300x500_atlas_P_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.home = function() {
	this.initialize(ss["300x500_atlas_P_2"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.shield = function() {
	this.initialize(ss["300x500_atlas_P_2"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.transportauto = function() {
	this.initialize(ss["300x500_atlas_P_2"]);
	this.gotoAndStop(6);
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
	this.shape.graphics.f("#333333").s().p("Ag9AqQgTgQAAgaQAAgZATgQQAUgRAhAAQAhAAATARQASAQABAZQgBAagSAQQgTARghAAQghAAgUgRgAgjgVQgKAIAAANQAAAOAKAIQAKAIARAAQAQAAAKgIQAJgIABgOQgBgNgJgIQgKgIgQAAQgRAAgKAIgArYAqQgTgQABgaQgBgZATgQQASgRAhAAQAeAAATANQAQANADAVIgjAAQgFgSgcAAQgQAAgJAIQgJAIAAANQAAAOAJAIQAJAIAQAAQAcAAAFgSIAkAAQgDAVgRAMQgSAOgfAAQghAAgSgRgAJ6A3IAAhuIByAAIAAAbIhQAAIAAARIBJAAIAAAYIhJAAIAAAPIBQAAIAAAbgAJFA3IAAg/IgBAAIg6A/IgdAAIAAhuIAhAAIAABAIACAAIA7hAIAcAAIAABugAG5A3IAAgoIg3AAIAAAoIgiAAIAAhuIAiAAIAAApIA3AAIAAgpIAhAAIAABugAExA3IgGgPIg1AAIgGAPIgkAAIAshuIAyAAIAsBugAD/AOIAjAAIgQgrIgDAAgABMA3IAAhuIBMAAQAWAAALAHQAMAGAAARQAAAUgSAFIAAAAQAUAFABAVQAAARgNAHQgLAFgXAAgABuAeIArAAQAIAAACgCQACgCAAgEQAAgFgCgCQgCgCgIAAIgrAAgABugLIApAAQAIAAACgCQACgCABgFQgBgFgCgCQgCgCgIAAIgpAAgAhwA3IgdggIgCAAIgcAgIgpAAIAyg3IAAgCIgvg1IAqAAIAZAdIACAAIAZgdIAoAAIgtA0IAAACIAyA4gAj7A3IgHgPIg1AAIgFAPIgjAAIArhuIAyAAIArBugAktAOIAjAAIgRgrIgCAAgAnSA3IAAhuIBBAAQAaAAANAIQARALAAAYQAAAXgRAKQgNAJgaAAIgfAAIAAAZgAmwADIAeAAQAOgBAEgCQAFgCgBgKQAAgKgEgDQgEgDgOAAIgeAAgAotA3IAAhQIgtAAIAAgeIB6AAIAAAeIgsAAIAABQg");
	this.shape.setTransform(74.75,5.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,149.5,11.8);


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
	this.shape.graphics.f("#FFFFFF").s().p("AhxBxQgegSgSgdQgRgeAAgjIAAizIFlAAIAACzQAAAjgRAeQgSAdgeASIhyBCg");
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
	this.shape.graphics.f("#333333").s().p("AgEAGQgCgCAAgEQAAgDACgDQABAAABgBQAAAAABAAQAAAAABgBQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgCAAgCgDg");
	this.shape.setTransform(233.65,24.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_1.setTransform(230.525,22.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AAOAeIgBggIAAgSIgBAAIgCAUIgFAaIgJAAIgFgaIgCgUIgBAAIAAASIgBAgIgJAAIACg7IAPAAIAEAdIABATIABAAIACgTIAEgdIAOAAIACA7g");
	this.shape_2.setTransform(225.9,22.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_3.setTransform(221.125,22.625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgRAeIAAgJQABAAAAAAQABAAAAAAQABAAAAAAQAAAAABAAIACgEQACgGAAgYIABgQIAaAAIAAA7IgJAAIAAgzIgJAAIgBAKQAAAbgCAGQgCAIgIAAIgEAAg");
	this.shape_4.setTransform(217,22.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AAGAeIgDgSQgCgJgDABIgEAAIAAAaIgJAAIAAg7IAJAAIAAAaIAEAAQADAAABgHIAEgTIAJAAIgCAKIgCALIgCAGIgGACIAAAAQAEABACACQABABABAFQACAMADAJg");
	this.shape_5.setTransform(213.5,22.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAIgBANIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBADAAAKIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_6.setTransform(209.5143,22.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgPAnIAAhNIAMAAQAKAAAEAGQAFAFAAAPQAAANgFAGQgFAHgJAAIgDAAIAAAZgAgGAFIADAAQAFAAACgEQACgDAAgLQAAgJgCgDQgCgEgFAAIgDAAg");
	this.shape_7.setTransform(205.725,21.775);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgEAGQgCgCAAgEQAAgDACgDQABAAABgBQAAAAABAAQAAAAABgBQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgCAAgCgDg");
	this.shape_8.setTransform(200.8,24.875);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgUAAQAAgnAUAAQAVAAAAAnQAAAogVAAQgUAAAAgogAgHgWQgCAHAAAPQAAAQACAHQACAIAFAAQAGAAADgIQACgHAAgQQAAgPgCgHQgDgIgGAAQgFAAgCAIg");
	this.shape_9.setTransform(197.3,21.775);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AADAnIAAgTIgXAAIAAgIQAFgKACgMQADgPAAgNIAKAAQAAANgDAPQgDAMgFAJIAAABIAOAAIAAggIAKAAIAAAgIAIAAIAAAIIgIAAIAAATg");
	this.shape_10.setTransform(192.475,21.775);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AgNAjQgFgFAAgIIABgHIAJAAIAAAFQAAALAIAAQAFAAACgFQACgEAAgIQAAgJgBgFQgCgDgFAAQgFAAgEAHIgJgBIADgpIAdAAIAAAIIgVAAIgBAMIgCAOIABABQAEgIAIAAQAPAAAAAYQAAAbgTAAQgIAAgFgFg");
	this.shape_11.setTransform(187.675,21.85);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AgSAnIAAgJIAOAAIAAg4IgBAAQgCALgKAAIAAgKQAFAAAEgEQAFgDACgGIAGAAIAABEIAOAAIAAAJg");
	this.shape_12.setTransform(183.1,21.775);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#333333").s().p("AgRAUIAAgFIAKAAIAAAFQgBALAIAAQAIAAABgNQgBgIgBgDQgCgEgFAAIgFAAIAAgHIAFAAQAFAAACgEQABgDABgHQAAgHgCgDQgDgDgEAAQgGAAAAAMIAAAFIgKAAIAAgFQAAgUARAAQARAAABAUQAAAQgLACIAAABQALACAAARQgBALgFAFQgFAFgIAAQgRAAAAgUg");
	this.shape_13.setTransform(178.05,21.775);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#333333").s().p("AgUAAQAAgnAUAAQAVAAAAAnQAAAogVAAQgUAAAAgogAgIgWQgBAHAAAPQAAAQABAHQADAIAFAAQAGAAACgIQACgHAAgQQAAgPgCgHQgCgIgGAAQgFAAgDAIg");
	this.shape_14.setTransform(173.3,21.775);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#333333").s().p("AgNAjQgEgFABgJIAKAAQgBAGACACQABACAEAAQAFAAAEgKQABgIAAgKIgBAAQgCAJgJAAQgIAAgFgGQgEgGAAgMQAAgNAFgHQAFgHAJAAQAKAAAFAIQAFAJAAAUQAAAUgEAKQgFAMgLAAQgJAAgEgFgAgHgaQgCAEAAAKQAAAJACADQABAEAGAAQAJAAAAgQQAAgJgDgEQgBgFgFAAQgFAAgCAEg");
	this.shape_15.setTransform(168.5,21.775);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#333333").s().p("AgRAUIAAgFIAKAAIAAAFQgBALAIAAQAIAAABgNQgBgIgBgDQgCgEgFAAIgFAAIAAgHIAFAAQAFAAACgEQABgDABgHQAAgHgCgDQgDgDgEAAQgGAAgBAMIABAFIgKAAIAAgFQAAgUARAAQARAAABAUQAAAQgLACIAAABQALACAAARQgBALgFAFQgFAFgIAAQgRAAAAgUg");
	this.shape_16.setTransform(163.65,21.775);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#333333").s().p("AgLAnQAAgUAGgTQAFgQAJgMIAAgBIgaAAIAAgJIAjAAIAAAJQgIALgFARQgFATAAAVg");
	this.shape_17.setTransform(158.9,21.775);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#333333").s().p("AgLAnQAAgUAGgTQAFgQAJgMIAAgBIgaAAIAAgJIAjAAIAAAJQgIALgFARQgFATAAAVg");
	this.shape_18.setTransform(154.1,21.775);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#333333").s().p("AgQAnIAAgKQAZgRAAgZQAAgJgCgEQgCgDgFgBQgGABgCAGQgBAFABAGIgJAAQgDgKAEgIQAGgIAKgBQAJABAFAGQAGAHAAAMQAAANgJAMQgHAMgLAGIAAABIAbAAIAAAIg");
	this.shape_19.setTransform(149.29,21.7);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#333333").s().p("AgUAAQAAgnAUAAQAVAAAAAnQAAAogVAAQgUAAAAgogAgIgWQgBAHAAAPQAAAQABAHQADAIAFAAQAGAAACgIQACgHAAgQQAAgPgCgHQgCgIgGAAQgFAAgDAIg");
	this.shape_20.setTransform(144.5,21.775);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#333333").s().p("AgSAnIAAgJIAOAAIAAg4IgBAAQgCALgKAAIAAgKQAFAAAFgEQAEgDACgGIAGAAIAABEIAOAAIAAAJg");
	this.shape_21.setTransform(139.9,21.775);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#333333").s().p("AAIAnIAAgjIgPAAIAAAjIgJAAIAAhNIAJAAIAAAjIAPAAIAAgjIAKAAIAABNg");
	this.shape_22.setTransform(133.4,21.775);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#333333").s().p("AgPAnIAAhNIAMAAQAKAAAEAGQAFAFAAAPQAAANgFAGQgFAHgJAAIgDAAIAAAZgAgGAFIADAAQAFAAACgEQACgDAAgLQAAgJgCgDQgCgEgFAAIgDAAg");
	this.shape_23.setTransform(129.275,21.775);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#333333").s().p("AgNAnIAAhNIAbAAIAAAJIgRAAIAABEg");
	this.shape_24.setTransform(125.575,21.775);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#333333").s().p("AgPAdQgDgJAAgUQAAgTADgJQAFgLAKAAQAMAAAEALQADAJAAATQAAAUgDAJQgFALgLAAQgKAAgFgLgAgGgXQgBAGAAARQAAASABAGQACAHAEAAQAGAAABgHQABgGAAgSQAAgRgBgGQgBgHgGAAQgEAAgCAHg");
	this.shape_25.setTransform(121.475,21.775);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#333333").s().p("AgEAOIADgGIABgGQgCAAgCgCQgCgCAAgEQAAgEACgCQACgCADAAQAGAAAAAJQAAAFgDAHQgCAGgDACg");
	this.shape_26.setTransform(116.55,25.55);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_27.setTransform(113.425,22.625);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#333333").s().p("AgOAeIAAg7IAOAAQAPAAAAAPQAAAFgCADQgDAFgHABIAAAAQAHAAADAFQADADgBAFQAAAKgEADQgFAEgIAAgAgFAWIAEAAQAEAAACgDQABgBAAgFQAAgGgBgBQgCgCgEAAIgEAAgAgFgDIAEAAQADAAACgDQABgCAAgEQAAgFAAgCQgCgCgDAAIgFAAg");
	this.shape_28.setTransform(109.7,22.65);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#333333").s().p("AAGAeIgDgSQgCgJgDABIgEAAIAAAaIgJAAIAAg7IAJAAIAAAaIAEAAQADAAABgHIAEgTIAJAAIgCAKIgDALIgCAGIgEACIAAAAQAEABABACQACABAAAFQACAMADAJg");
	this.shape_29.setTransform(106,22.65);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#333333").s().p("AgLAZQgEgIAAgRQAAgQAEgIQAEgGAIAAQARAAgCAXIgJAAQAAgHgBgEQgBgEgEAAQgEAAgBAEQgBAEAAAOQAAAPABADQABAFAEAAQAEAAABgDQABgDAAgKIAJAAQABALgEAGQgDAHgJAAQgIAAgEgGg");
	this.shape_30.setTransform(102.0861,22.65);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#333333").s().p("AgMAXQgEgHAAgQQAAgPAEgHQADgIAJAAQAKAAAEAIQADAHAAAPQAAAQgDAHQgEAIgKAAQgJAAgDgIgAgEgTQgDAFAAAOQAAAQADADQAAAEAEAAQAFAAABgEQABgEAAgPQAAgOgBgFQgBgDgFAAQgEAAAAADg");
	this.shape_31.setTransform(98.25,22.65);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#333333").s().p("AARAnIgBgjIgBghIgBAAIgBAWIgGAqIgNAAIgFgpIgCgXIgBAAIgBAhIgBAjIgKAAIAEhNIAPAAIAHAvIAAASIABAAIABgSIAGgvIAQAAIACBNg");
	this.shape_32.setTransform(93.3,21.775);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#333333").s().p("AgFAOIAFgGIAAgGQgCAAgCgCQgCgCAAgEQAAgEACgCQACgCADAAQAGAAAAAJQAAAFgDAHQgCAGgCACg");
	this.shape_33.setTransform(87.6,25.55);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#333333").s().p("AgBAaIAJgaIgJgZIAHAAIAKAZIgKAagAgPAaIAKgaIgKgZIAIAAIAJAZIgJAag");
	this.shape_34.setTransform(84.55,22.55);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#333333").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAIgBANIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBADAAAKIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_35.setTransform(80.7143,22.65);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#333333").s().p("AAIAeIAAgYQAAgNACgOIgBAAIgGAXIgHAcIgMAAIAAg7IAJAAIAAAZQAAANgCANIABAAIAGgXIAHgcIAMAAIAAA7g");
	this.shape_36.setTransform(76.575,22.65);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#333333").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAaIANAAIAAgaIAJAAIAAA7g");
	this.shape_37.setTransform(72.275,22.65);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_38.setTransform(68.175,22.625);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#333333").s().p("AgOAeIAAg7IAPAAQAOAAAAAPQAAAFgDADQgCAFgHABIAAAAQAGAAAEAFQACADAAAFQAAAKgEADQgFAEgIAAgAgFAWIAEAAQAEAAABgDQACgBAAgFQAAgGgCgBQgBgCgEAAIgEAAgAgFgDIAEAAQADAAACgDQACgCgBgEQAAgFgBgCQgBgCgDAAIgFAAg");
	this.shape_39.setTransform(64.45,22.65);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#333333").s().p("AgMAXQgEgHAAgQQAAgPAEgHQADgIAJAAQAKAAAEAIQADAHAAAPQAAAQgDAHQgEAIgKAAQgJAAgDgIgAgEgTQgDAFAAAOQAAAQADADQAAAEAEAAQAFAAABgEQABgEAAgPQAAgOgBgFQgBgDgFAAQgEAAAAADg");
	this.shape_40.setTransform(60.45,22.65);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#333333").s().p("AAGAeIgEgOIgCgMIAAAAIgCANIgEANIgJAAIAIgeIgIgdIAKAAIACAIIADARIAAAAIAEgPIACgKIAJAAIgIAdIAJAeg");
	this.shape_41.setTransform(56.85,22.65);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_42.setTransform(53.175,22.625);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#333333").s().p("AgPApIAAhQIAJAAIAAABIgDAIIABAAQAEgKAGAAQAJAAADAHQACAHAAARQABAQgEAHQgDAHgIAAQgGAAgEgLIgBABQACAGABAIIAAAQgAgFgaIgBARQAAAMABAEQABAGAEAAQAEAAACgFQAAgEAAgNQAAgOAAgFQgCgFgEAAQgEAAgBAHg");
	this.shape_43.setTransform(49.4,23.675);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#333333").s().p("AgEAeIAAgzIgKAAIAAgIIAdAAIAAAIIgKAAIAAAzg");
	this.shape_44.setTransform(45.575,22.65);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#333333").s().p("AgNAeQgDgJAAgVQAAgUADgJQAFgKAJAAQATAAgDAbIgJAAQACgSgJAAQgDAAgCAGQgCAHAAARQAAATACAGQABAGAEAAQAFAAABgEQACgEgBgJIAJAAQADAagTAAQgKAAgEgKg");
	this.shape_45.setTransform(41.9766,21.775);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#333333").s().p("AgMAEIAAgIIAZAAIAAAIg");
	this.shape_46.setTransform(38.425,22.35);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#333333").s().p("AgEAnIAAhEIgMAAIAAgJIAiAAIAAAJIgNAAIAABEg");
	this.shape_47.setTransform(34.95,21.775);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#333333").s().p("AAHAaIgIgaIAIgZIAIAAIgKAZIAKAagAgEAaIgKgaIAKgZIAGAAIgIAZIAIAag");
	this.shape_48.setTransform(31.05,22.55);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#333333").s().p("AgPAdQgDgJAAgUQAAgTADgJQAFgLAKAAQAMAAAEALQADAJAAATQAAAUgDAJQgFALgLAAQgKAAgFgLgAgGgXQgBAGAAARQAAASABAGQACAHAEAAQAGAAABgHQABgGAAgSQAAgRgBgGQgBgHgGAAQgEAAgCAHg");
	this.shape_49.setTransform(25.275,21.775);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#333333").s().p("AAJAnIgDgTIgLAAIgDATIgKAAIALhNIAPAAIALBNgAAFALIgCgVIgCgTIgBAAIgBAUIgDAUIAJAAg");
	this.shape_50.setTransform(21.175,21.775);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#333333").s().p("AgDAGQgDgCAAgEQAAgDADgDQAAAAABgBQAAAAABAAQAAgBABAAQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgCAAgBgDg");
	this.shape_51.setTransform(208.95,12.125);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#333333").s().p("AgMAyIARhjIAIAAIgRBjg");
	this.shape_52.setTransform(206.275,9.6);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#333333").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAHgBAOIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBAEAAAJIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_53.setTransform(202.8143,9.9);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#333333").s().p("AgLAYQgEgHAAgRQAAgQAEgHQAEgHAIAAQARAAgCAYIgJAAQAAgJgBgDQgBgEgEAAQgEAAgBAEQgBAFAAANQAAAOABAFQABAEAEAAQAEAAABgDQABgEAAgJIAJAAQABALgEAGQgDAHgJAAQgIAAgEgHg");
	this.shape_54.setTransform(199.0361,9.9);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#333333").s().p("AAHAeIAAgpIgBgHQgBgDgEAAQgDAAgCAEQgCAFAAAJIAAAhIgJAAIAAg7IAJAAIAAABIgBAIIABABQAEgKAGAAQAMAAAAAPIAAAsg");
	this.shape_55.setTransform(195.175,9.875);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_56.setTransform(191.075,9.875);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#333333").s().p("AgKAeIAAg7IAJAAIAAABIgBAIIABABQACgLAKABIAAALIgCAAIgFgBQgEAAAAAFQgBAEAAAMIAAAcg");
	this.shape_57.setTransform(188.05,9.8708);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#333333").s().p("AgPAPIAAgsIAKAAIAAApIABAHQABADADAAQADAAACgEQACgFAAgJIAAghIAJAAIAAA7IgJAAIAAgBIABgIIgBgBQgEAKgGAAQgMAAAAgPg");
	this.shape_58.setTransform(184.4,9.925);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#333333").s().p("AgMAZQgEgGABgHIAJAAQgBAMAHgBQAGABAAgJQAAgDgDgEIgHgFQgKgGAAgMQAAgHAEgFQAEgEAGAAQAIAAAEAHQADAFgBAIIgIAAQAAgEgBgDQgBgEgEAAQgFgBAAAIQAAAEADAEIAHAFIAHAGQAEAFAAAGQAAAIgFAEQgEAEgHABQgHAAgFgHg");
	this.shape_59.setTransform(180.665,9.9);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#333333").s().p("AAHAeIAAgpIgBgHQgBgDgEAAQgDAAgCAEQgCAFAAAJIAAAhIgJAAIAAg7IAJAAIAAABIgBAIIABABQAEgKAGAAQAMAAAAAPIAAAsg");
	this.shape_60.setTransform(176.925,9.875);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#333333").s().p("AgDAmIAAg7QADACAFgCIAAA7gAgDgbQgBgBAAAAQgBAAAAgBQAAAAAAgBQAAgBAAAAQAAgBAAAAQAAgBAAgBQAAAAABAAQAAgBABAAQAAgBAAAAQABAAAAAAQABgBABAAQAAAAAAAAQABAAAAAAQABAAAAABQABAAAAAAQABAAABABQAAAAAAABQABAAAAAAQAAABAAABQAAAAAAABQAAAAAAABQAAABAAAAQAAABgBAAQAAAAAAABQgBAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAAAAAQgBAAgBAAQAAAAgBgBQAAAAAAAAg");
	this.shape_61.setTransform(173.95,9.125);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#333333").s().p("AgMAyIARhjIAIAAIgRBjg");
	this.shape_62.setTransform(171.425,9.6);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#333333").s().p("AgPAPIAAgsIAJAAIAAApIABAHQABADAEAAQADAAADgEQABgFAAgJIAAghIAJAAIAAA7IgJAAIAAgBIABgIIgBgBQgDAKgIAAQgLAAAAgPg");
	this.shape_63.setTransform(167.8,9.925);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#333333").s().p("AgKAeIAAg7IAJAAIAAABIgBAIIABABQACgLAKABIAAALIgCAAIgFgBQgEAAAAAFQgBAEAAAMIAAAcg");
	this.shape_64.setTransform(164.65,9.8708);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#333333").s().p("AgEAGQgCgCAAgEQAAgDACgDQABAAABgBQAAAAABAAQAAgBABAAQAAAAAAAAQADAAACACQACADAAADQAAAEgCACQgCADgDAAQgBAAgDgDg");
	this.shape_65.setTransform(161.95,12.125);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#333333").s().p("AAGApIgDgSQgCgIgDAAIgEAAIAAAaIgJAAIAAhSIAJAAIAAAwIAEAAQADAAABgGIAEgSIAJAAIgCAKIgCAKIgDAFIgEADIAAAAQAEABABACQABACABAFQACAMADAIg");
	this.shape_66.setTransform(159.2,8.75);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#333333").s().p("AAHAeIAAgpIgBgHQgBgDgEAAQgDAAgCAEQgCAFAAAJIAAAhIgJAAIAAg7IAJAAIAAABIgBAIIABABQAEgKAGAAQAMAAAAAPIAAAsg");
	this.shape_67.setTransform(155.125,9.875);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_68.setTransform(151.025,9.875);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#333333").s().p("AgHAgIgBAAIACAIIAAABIgJAAIAAhSIAJAAIAAASQAAAIgCAGIABAAQADgKAGAAQAIAAADAHQADAGAAARQAAARgDAHQgCAHgJAAQgGAAgDgKgAgFgFQgBAEAAAMIABARQABAGAEAAQAEAAABgEQABgFAAgOQAAgNgBgEQgBgFgEAAQgEAAgBAGg");
	this.shape_69.setTransform(147.25,8.8);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#333333").s().p("AgFAZIAAgpIgFAAIAAgIIAFAAIAAgLIAIAAIAAALIAIAAIAAAIIgIAAIAAAnQAAAEAFAAIADAAIAAAIIgHABQgJAAAAgLg");
	this.shape_70.setTransform(143.825,9.375);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_71.setTransform(138.825,9.875);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#333333").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_72.setTransform(134.875,9.9);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#333333").s().p("AAIAeIAAgZQAAgLACgPIgBAAIgGAXIgHAcIgMAAIAAg7IAJAAIAAAZQAAANgCANIABAAIAGgXIAHgcIAMAAIAAA7g");
	this.shape_73.setTransform(128.975,9.9);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#333333").s().p("AAIAeIAAgZQAAgLACgPIgBAAIgGAXIgHAcIgMAAIAAg7IAJAAIAAAZQAAANgCANIABAAIAGgXIAHgcIAMAAIAAA7g");
	this.shape_74.setTransform(124.575,9.9);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#333333").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_75.setTransform(120.275,9.9);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_76.setTransform(116.175,9.875);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#333333").s().p("AgPAeIAAg7IAPAAQAPAAAAAPQAAAFgDAEQgDADgGABIAAABQAGAAAEAEQADAEAAAFQgBAJgFAEQgEAEgHAAgAgGAWIAFAAQAEAAABgCQACgCAAgFQAAgFgCgDQgCgBgCAAIgGAAgAgGgEIAFAAQADABACgCQACgDAAgEQAAgFgCgCQgBgCgDAAIgGAAg");
	this.shape_77.setTransform(112.45,9.9);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#333333").s().p("AgNAXQgDgHAAgQQAAgPADgHQAEgIAJAAQAKAAADAIQAEAHAAAPQAAAQgEAHQgDAIgKAAQgJAAgEgIgAgEgTQgCAFAAAOQAAAPACAFQABADADAAQAEAAABgDQACgFAAgPQAAgOgCgFQgBgDgEAAQgDAAgBADg");
	this.shape_78.setTransform(108.45,9.9);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#333333").s().p("AAGAeIgDgOIgDgMIAAAAIgDANIgCANIgKAAIAJgeIgIgdIAJAAIACAIIADARIABAAIADgQIACgJIAJAAIgIAdIAJAeg");
	this.shape_79.setTransform(104.85,9.9);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#333333").s().p("AgMAbQgDgFAAgHQAAgMAIgFQAGgFAIAAIAAgGQAAgJgHAAQgCAAgCACQgCADABAFIgIAAQgCgIAFgFQAEgFAHAAQAHAAAEAEQAEAEAAAIIAAAsIgJAAIAAgBIABgIIgBAAQgBAFgDACQgDADgDAAQgFAAgEgEgAgDADQgDAEAAAHQAAAJAGAAQADAAACgDQACgEAAgHIAAgJQgHAAgDADg");
	this.shape_80.setTransform(101.175,9.875);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#333333").s().p("AgPApIAAhQIAJAAIAAABIgCAIIABAAQADgKAGAAQAJAAACAHQADAHABARQAAAQgEAHQgDAHgIAAQgGAAgDgLIgBABQACAGAAAIIAAAQgAgGgaIAAARQAAAMAAAEQACAGAEAAQAEAAABgFQABgEAAgNQAAgOgBgFQgBgFgEAAQgEAAgCAHg");
	this.shape_81.setTransform(97.4,10.925);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#333333").s().p("AgEAeIAAgzIgKAAIAAgIIAdAAIAAAIIgKAAIAAAzg");
	this.shape_82.setTransform(93.575,9.9);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#333333").s().p("AgLAYQgEgHAAgRQAAgQAEgHQAEgHAIAAQARAAgCAYIgJAAQAAgJgBgDQgBgEgEAAQgEAAgBAEQgBAFAAANQAAAOABAFQABAEAEAAQAEAAABgDQABgEAAgJIAJAAQABALgEAGQgDAHgJAAQgIAAgEgHg");
	this.shape_83.setTransform(90.0361,9.9);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#333333").s().p("AgNAXQgDgHAAgQQAAgPADgHQAEgIAJAAQAKAAADAIQAEAHAAAPQAAAQgEAHQgDAIgKAAQgIAAgFgIgAgFgTQgCAFAAAOQAAAPACAFQABADAEAAQAEAAACgDQABgFAAgPQAAgOgBgFQgCgDgEAAQgEAAgBADg");
	this.shape_84.setTransform(84.55,9.9);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#333333").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAHgBAOIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBAEAAAJIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_85.setTransform(79.0143,9.9);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#333333").s().p("AgLAZQgFgHAAgSQAAgRAFgHQADgGAJAAQAKAAAEAKQACAHgBAOIgWAAQAAAOABAEQACAEAEAAQAHAAgBgNIAJAAQAAAJgDAFQgDAHgKAAQgIAAgDgGgAgFgSQgBAEAAAJIANAAIAAgBIgBgNQgBgDgFAAQgDAAgCAEg");
	this.shape_86.setTransform(75.1643,9.9);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#333333").s().p("AAHAeIAAgaIgNAAIAAAaIgJAAIAAg7IAJAAIAAAZIANAAIAAgZIAJAAIAAA7g");
	this.shape_87.setTransform(71.125,9.9);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#333333").s().p("AgOAiQgCgGAAgOIAAgSQAAgPADgIQAEgKAJgCQAIgBAGgDIABAKIgOACQgLADAAAYIAAAEIABAAQAAgHACgEQAEgFAGAAQAJAAADAKQACAGAAANQAAAPgCAGQgEAKgLAAQgJAAgFgKgAgFgFQgBAEAAAOQAAAQABAEQACADADAAQAEAAACgDQABgFABgPQgBgOgBgEQgCgEgEAAQgDAAgCAEg");
	this.shape_88.setTransform(67.1,8.575);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#333333").s().p("AgNAXQgDgHAAgQQAAgPADgHQAEgIAJAAQAKAAADAIQAEAHAAAPQAAAQgEAHQgDAIgKAAQgJAAgEgIgAgFgTQgBAFAAAOQAAAPABAFQACADADAAQAEAAABgDQACgFAAgPQAAgOgCgFQgBgDgEAAQgDAAgCADg");
	this.shape_89.setTransform(63.1,9.9);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#333333").s().p("AgQApIAAhQIAJAAIAAABIgCAIIABAAQAEgKAGAAQAJAAADAHQACAHAAARQAAAQgDAHQgDAHgIAAQgGAAgEgLIgBABQACAGAAAIIAAAQgAgFgaIgCARQAAAMACAEQABAGAEAAQAEAAACgFQAAgEAAgNQAAgOAAgFQgCgFgEAAQgEAAgBAHg");
	this.shape_90.setTransform(59.2,10.925);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#333333").s().p("AAOAlIAAgOIgbAAIAAAOIgIAAIAAgWIABAAQAIAAAAgZIAAgaIAdAAIAAAzIAFAAIAAAWgAgDgKQAAALgCAGQgBAGgEABIAAABIASAAIAAgrIgLAAg");
	this.shape_91.setTransform(54.675,10.575);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#333333").s().p("AgNAXQgDgHAAgQQAAgPADgHQAEgIAJAAQAKAAADAIQAEAHAAAPQAAAQgEAHQgDAIgKAAQgJAAgEgIgAgEgTQgCAFAAAOQAAAPACAFQABADADAAQAEAAABgDQACgFAAgPQAAgOgCgFQgBgDgEAAQgDAAgBADg");
	this.shape_92.setTransform(50.4,9.9);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#333333").s().p("AAHAnIAAhEIgNAAIAABEIgKAAIAAhNIAhAAIAABNg");
	this.shape_93.setTransform(46.2,9.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,254,31.5);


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
	this.shape.graphics.f("#FFDD2D").s().p("EhdvBdwMAAAi7fMC7fAAAMAAAC7fg");
	this.shape.setTransform(600,600);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1200,1200);


(lib.tag_2_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AAcBIIAAgsQAAgOACgUIAEggIgEAAIgJAfQgHAUgHAPIgTAsIg7AAIAAiPIAsAAIAAArQAAAOgCAVIgEAfIAEABIAKgfIAOgjIATgsIA6AAIAACPg");
	this.shape.setTransform(183.225,20.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AAcBIIAAgsQAAgOACgUIAEggIgEAAIgJAfQgHAUgHAPIgTAsIg7AAIAAiPIAsAAIAAArQAAAOgCAVIgEAfIAEABIAKgfIAOgjIATgsIA6AAIAACPg");
	this.shape_1.setTransform(166.075,20.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AAVBIIAAg2IgpAAIAAA2IguAAIAAiPIAuAAIAAA2IApAAIAAg2IAtAAIAACPg");
	this.shape_2.setTransform(149.5,20.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgdBGQgOgFgIgJQgIgKgFgOQgEgNAAgQQAAgMACgMQADgLAFgKQAGgLAJgGQAIgIAMgDQAMgFAOAAQASAAANAGQAOAFAHAIQAHAKAEALQADAKAAAOQAAANgCAIIhYAAQABARAGALQAGAKAMAAQAMAAAGgGQAGgFAAgNIAnAAIAAAGQAAAWgRAMQgRAMgeAAQgSAAgOgGgAgNgnQgHAJgBAQIAwAAIAAgBQgBgRgFgIQgEgIgNAAQgLAAgGAJg");
	this.shape_3.setTransform(133.75,20.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AA9BIQgEgFgFgPIgIgYQgCgKgKAAIgJAAIAAA2IgtAAIAAg2IgLAAQgKAAgCAKIgHAYQgGAPgEAFIgxAAQAMgPANglQAEgJAGgFQAFgEALgCIAAgCQgJgCgGgEQgFgEgEgIIgHgRIgIgUQgEgIgGgGIAxAAQAFAGAGAOIAIAYQACAFACACQADADAEAAIAIAAIAAg2IAtAAIAAA2IAIAAQAFAAACgDQADgCABgFIAJgYQAGgOAEgGIAxAAQgGAGgEAIIgIAUIgHARQgEAIgFAEQgGAEgJACIAAACQALACAFAEQAGAFADAJQAOAlAMAPg");
	this.shape_4.setTransform(114.725,20.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("Ag1A5QgTgUAAgkQAAglATgTQASgUAjAAQAkAAATAUQASATAAAlQAAAkgSAUQgTATgkAAQgjAAgSgTgAgSgiQgGAJAAAaQAAARADALQADAKAFADQAFAFAIAAQANgBAGgJQAGgKAAgaQAAgZgGgKQgGgLgNAAQgMAAgGALg");
	this.shape_5.setTransform(95.225,20.35);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AhFBHIAAgjIAHAAIAFAAIAEgDIAEgEIACgHIACgJIABgNIAAgPIABgVIAAgjIBxAAIAACOIguAAIAAhvIgYAAIAAALIAAAYIgBAUIgCARIgDAOIgFALIgHAIIgJAEIgLADIgOABg");
	this.shape_6.setTransform(78.675,20.45);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AAcBIIAAgsQAAgOACgUIAEggIgEAAIgJAfQgHAUgHAPIgTAsIg7AAIAAiPIAsAAIAAArQAAAOgCAVIgEAfIAEABIAKgfIAOgjIATgsIA6AAIAACPg");
	this.shape_7.setTransform(62.825,20.375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AhHBjIAAjAIAuAAIAAABQAAAJgDALIAEABQAHgMAKgHQAIgIAPAAQAaAAAOAUQAPAVABAkQgBASgEANQgEAPgIAKQgHAJgLAFQgKAEgLAAQgJAAgHgDQgHgDgFgDIgIgJIgGgIIgEACQAFAOAAAOIAAAqgAgSg5QgIAMAAAYQAAAWAIAMQAGAMAMAAQAKAAAHgMQAGgMAAgWQAAgYgGgMQgHgMgKAAQgMAAgGAMg");
	this.shape_8.setTransform(46.3,22.65);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AATBIIAAhqIglAAIAABqIguAAIAAiPICBAAIAACPg");
	this.shape_9.setTransform(29.875,20.375);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("Ag/BIIAAiPIBGAAQAZAAANAJQAPAIAAATQAAAKgJAKQgIAJgQADIAAADQALAAAHADQAIADADAFQAFAFACAFQABAFAAAGQABAog9AAgAgTArIAVAAQATAAgBgOQAAgIgEgDQgGgDgHAAIgWAAgAgTgNIARAAQAHAAAFgEQAFgEAAgIQAAgHgFgDQgEgDgGAAIgTAAg");
	this.shape_10.setTransform(9.85,20.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,194,38.5);


(lib.tag_2_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("Ah4ARIAAghIDxAAIAAAhg");
	this.shape.setTransform(209.175,19.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AgcBGQgPgFgIgJQgIgKgFgOQgEgNAAgQQAAgMADgMQACgLAFgKQAGgLAJgGQAIgIAMgDQANgFANAAQATAAANAGQANAFAHAIQAHAKADALQAEAKAAAOQAAANgCAIIhXAAQgBARAHALQAGAKAMAAQAMAAAGgGQAFgFABgNIAnAAIAAAGQAAAWgRAMQgRAMgfAAQgRAAgNgGgAgOgnQgGAJAAAQIAvAAIAAgBQAAgRgGgIQgFgIgMAAQgLAAgHAJg");
	this.shape_1.setTransform(184,20.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AAcBIIAAgsQAAgOACgUIAEggIgEAAIgJAfQgHAUgHAPIgTAsIg7AAIAAiPIAsAAIAAArQAAAOgCAVIgEAfIAEABIAKgfIAOgjIATgsIA6AAIAACPg");
	this.shape_2.setTransform(167.675,20.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AAVBIIAAg2IgpAAIAAA2IguAAIAAiPIAuAAIAAA2IApAAIAAg2IAuAAIAACPg");
	this.shape_3.setTransform(151.1,20.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AgdBGQgNgFgJgJQgJgKgEgOQgEgNAAgQQAAgMACgMQADgLAGgKQAFgLAIgGQAJgIAMgDQANgFAOAAQARAAANAGQANAFAIAIQAHAKAEALQADAKAAAOQAAANgBAIIhZAAQABARAGALQAGAKANAAQAMAAAFgGQAGgFgBgNIApAAIAAAGQAAAWgSAMQgRAMgeAAQgSAAgOgGgAgNgnQgHAJgBAQIAvAAIAAgBQAAgRgEgIQgGgIgLAAQgMAAgGAJg");
	this.shape_4.setTransform(135.35,20.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AA+BZIAAgjIilAAIAAiOIAuAAIAABqIAbAAIAAhqIAuAAIAABqIAbAAIAAhqIAuAAIAABqIAOAAIAABHg");
	this.shape_5.setTransform(116.85,22.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgdBGQgOgFgIgJQgJgKgEgOQgEgNAAgQQAAgMACgMQADgLAFgKQAGgLAJgGQAIgIAMgDQAMgFAOAAQASAAAOAGQANAFAHAIQAHAKADALQAEAKAAAOQAAANgCAIIhYAAQAAARAHALQAGAKAMAAQAMAAAGgGQAFgFABgNIAnAAIAAAGQAAAWgRAMQgRAMgeAAQgSAAgOgGgAgOgnQgGAJgBAQIAwAAIAAgBQgBgRgFgIQgEgIgNAAQgLAAgHAJg");
	this.shape_6.setTransform(97.4,20.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AAzBIIgDglQgEgtADgdIgEAAQgBAPgHAhIgMA3IgtAAIgMg3QgHgigBgOIgEAAQABAIAAAWQAAAWgCAWIgDAlIgrAAIAKiPIA/AAIANBAQAFAcABAOIADAAQABgOAFgcIANhAIA/AAIAKCPg");
	this.shape_7.setTransform(79.325,20.375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgXBKQgKgCgIgEQgIgFgFgFQgFgGgCgJQgCgIACgKIAkAAQgCAKAHAFQAHAFALABQAIAAAGgFQAGgDAAgJQAAgHgFgDQgGgEgJAAIgQAAIAAgcIAQAAQAIAAAFgDQAFgFAAgHQAAgIgFgEQgFgEgIAAQgKAAgHAFQgGAFABAJIgjAAQgFgZARgMQAQgNAfAAQAQAAAOAEQANAEAJAJQAJAJAAAOQAAANgJAIQgIAKgMABIAAAEQAOACAIAJQAJAJAAAMQAAAVgSALQgSALgeAAQgLAAgJgCg");
	this.shape_8.setTransform(62.175,20.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("Ag1A5QgTgUAAgkQAAglATgTQASgUAjAAQAkAAATAUQASATAAAlQAAAkgSAUQgTATgkAAQgjAAgSgTgAgSgiQgGAJAAAaQAAARADALQADAKAFADQAFAFAIAAQANgBAGgJQAGgKAAgaQAAgZgGgKQgGgLgNAAQgMAAgGALg");
	this.shape_9.setTransform(47.275,20.35);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("Ag/BIIAAiPIBGAAQAZAAANAJQAPAIAAATQAAAKgJAKQgIAJgQADIAAADQAKAAAIADQAHADAEAFQAFAFACAFQABAFAAAGQAAAog7AAgAgTArIAVAAQATAAgBgOQAAgIgEgDQgGgDgHAAIgWAAgAgTgNIARAAQAHAAAFgEQAFgEAAgIQAAgHgFgDQgEgDgGAAIgTAAg");
	this.shape_10.setTransform(32,20.375);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AAcBIIAAgsQAAgOACgUIAEggIgEAAIgJAfQgHAUgHAPIgTAsIg7AAIAAiPIAsAAIAAArQAAAOgCAVIgEAfIAEABIAKgfIAOgjIATgsIA6AAIAACPg");
	this.shape_11.setTransform(10.575,20.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,223.9,38.5);


(lib.tag_2_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AgdBGQgNgFgJgJQgJgKgEgOQgEgNAAgQQAAgMACgMQADgLAGgKQAFgLAIgGQAJgIAMgDQANgFAOAAQARAAANAGQANAFAIAIQAHAKAEALQADAKAAAOQAAANgBAIIhZAAQABARAGALQAGAKANAAQAMAAAFgGQAGgFgBgNIApAAIAAAGQAAAWgSAMQgRAMgeAAQgSAAgOgGgAgNgnQgHAJgBAQIAvAAIAAgBQAAgRgEgIQgGgIgLAAQgMAAgGAJg");
	this.shape.setTransform(170,20.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AAcBIIAAgsQAAgOACgUIAEggIgEAAIgJAfQgHAUgHAPIgTAsIg7AAIAAiPIAsAAIAAArQAAAOgCAVIgEAfIAEABIAKgfIAOgjIATgsIA6AAIAACPg");
	this.shape_1.setTransform(153.675,20.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AAUBIIAAg2IgnAAIAAA2IgvAAIAAiPIAvAAIAAA2IAnAAIAAg2IAuAAIAACPg");
	this.shape_2.setTransform(137.1,20.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgcBGQgOgFgJgJQgJgKgEgOQgEgNAAgQQAAgMACgMQADgLAFgKQAGgLAJgGQAIgIAMgDQANgFANAAQATAAANAGQANAFAHAIQAHAKADALQAEAKAAAOQAAANgCAIIhYAAQAAARAHALQAGAKAMAAQAMAAAGgGQAFgFABgNIAnAAIAAAGQAAAWgRAMQgRAMgfAAQgRAAgNgGgAgOgnQgGAJgBAQIAwAAIAAgBQAAgRgGgIQgEgIgNAAQgLAAgHAJg");
	this.shape_3.setTransform(121.35,20.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AhFBHIAAgjIAHAAIAFAAIAEgDIAEgEIACgHIACgJIABgNIAAgPIABgVIAAgjIBxAAIAACOIguAAIAAhvIgYAAIAAALIAAAYIgBAUIgCARIgDAOIgFALIgHAIIgJAEIgLADIgOABg");
	this.shape_4.setTransform(105.225,20.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AAzBIIgDglQgEgtADgdIgEAAQgBAPgHAhIgMA3IgtAAIgMg3QgHgigBgOIgEAAIABAeQAAAWgCAWIgDAlIgrAAIAKiPIA/AAIANBAQAFAcABAOIADAAQABgOAFgcIANhAIA/AAIAKCPg");
	this.shape_5.setTransform(87.625,20.375);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AhGBjIAAjAIAuAAIAAABQAAAJgEALIAEABQAHgMAKgHQAIgIAOAAQAbAAAPAUQAOAVAAAkQABASgFANQgEAPgIAKQgIAJgJAFQgLAEgMAAQgIAAgHgDQgHgDgFgDIgIgJIgFgIIgFACQAGAOAAAOIAAAqgAgTg5QgGAMAAAYQAAAWAGAMQAHAMALAAQALAAAGgMQAHgMAAgWQAAgYgHgMQgGgMgLAAQgLAAgHAMg");
	this.shape_6.setTransform(69.3,22.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("Ag1A5QgTgUAAgkQAAglATgTQASgUAjAAQAkAAATAUQASATAAAlQAAAkgSAUQgTATgkAAQgjAAgSgTgAgSgiQgGAJAAAaQAAARADALQADAKAFADQAFAFAIAAQANgBAGgJQAGgKAAgaQAAgZgGgKQgGgLgNAAQgMAAgGALg");
	this.shape_7.setTransform(52.575,20.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AgWB2IAAgQIABgXIAEgSIgDgBQgMANgTgBQgLAAgKgEQgKgFgIgJQgIgJgFgPQgFgOAAgSQAAgSAFgPQAFgPAIgJQAIgJAKgFQAKgFALAAQATAAAMANIADgBIgEgRIgBgZIAAgJIAtAAIAAAJQAAAbgFAPIADABQAMgNATAAQALAAAKAFQAJAFAJAJQAIAJAFAPQAFAPAAASQAAASgFAOQgFAPgIAJQgJAJgKAFQgKAFgKAAQgTAAgMgNIgDABQAFAPAAAaIAAAQgAAXgnIAABJQAKAKAJAAQAJgBAFgLQAFgMAAgWQAAgXgFgLQgFgMgJAAQgJAAgKAJgAg3glQgGAMAAAXQAAAWAGAMQAFALAJABQAIAAALgKIAAhJQgLgJgIAAQgJgBgFAMg");
	this.shape_8.setTransform(32.675,20.75);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgvBTQgTgNgKgVQgJgVAAgcQAAgbAJgWQAKgVAUgMQATgMAbAAQAcAAAUAMQATAMAKAVQAJAWAAAbQAAAcgJAVQgKAVgUANQgUAMgbAAQgbAAgUgMgAgbgpQgJAOAAAbQAAAcAJAOQAIANATAAQATAAAJgNQAJgOAAgcQAAgbgJgOQgJgOgTAAQgTAAgIAOg");
	this.shape_9.setTransform(11.475,18.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,179.9,38.5);


(lib.tag_1_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("Ag+BIIAAiPIAuAAIAAAmIAQAAQA/AAAAA0QAAAHgCAHQgCAHgFAHQgEAHgHAGQgHAFgLADQgMAEgNAAgAgQAlIANAAQATAAAAgSQAAgTgTAAIgNAAg");
	this.shape.setTransform(212.475,20.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AAUBIIAAg2IgnAAIAAA2IguAAIAAiPIAuAAIAAA2IAnAAIAAg2IAvAAIAACPg");
	this.shape_1.setTransform(196.8,20.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgXBKQgKgCgIgEQgIgFgFgFQgFgGgCgJQgCgIACgKIAkAAQgCAKAHAFQAHAFALABQAIAAAGgFQAGgDAAgJQAAgHgFgDQgGgEgJAAIgQAAIAAgcIAQAAQAIAAAFgDQAFgFAAgHQAAgIgFgEQgFgEgIAAQgKAAgHAFQgGAFABAJIgjAAQgFgZARgMQAQgNAfAAQAQAAAOAEQANAEAJAJQAJAJAAAOQAAANgJAIQgIAKgMABIAAAEQAOACAIAJQAJAJAAAMQAAAVgSALQgSALgeAAQgLAAgJgCg");
	this.shape_2.setTransform(181.975,20.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AAcBIIAAgsQAAgOACgUIAEggIgEAAIgJAfQgHAUgHAPIgTAsIg7AAIAAiPIAsAAIAAArQAAAOgCAVIgEAfIAEABIAKgfIAOgjIATgsIA6AAIAACPg");
	this.shape_3.setTransform(166.675,20.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("AA9BIQgEgFgFgPIgIgYQgCgKgKAAIgJAAIAAA2IgtAAIAAg2IgLAAQgKAAgCAKIgHAYQgGAPgEAFIgxAAQAMgPANglQAEgJAGgFQAFgEALgCIAAgCQgJgCgGgEQgFgEgEgIIgHgRIgIgUQgEgIgGgGIAxAAQAFAGAGAOIAIAYQACAFACACQADADAEAAIAIAAIAAg2IAtAAIAAA2IAIAAQAFAAACgDQADgCABgFIAJgYQAGgOAEgGIAxAAQgGAGgEAIIgIAUIgHARQgEAIgFAEQgGAEgJACIAAACQALACAFAEQAGAFADAJQAOAlAMAPg");
	this.shape_4.setTransform(146.825,20.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("AgWBIIAAhqIgjAAIAAglIBzAAIAAAlIgjAAIAABqg");
	this.shape_5.setTransform(124.325,20.375);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AgdBGQgOgFgIgJQgIgKgFgOQgEgNAAgQQAAgMACgMQADgLAFgKQAGgLAJgGQAIgIAMgDQAMgFAOAAQASAAAOAGQANAFAHAIQAHAKAEALQADAKAAAOQAAANgCAIIhYAAQAAARAHALQAGAKAMAAQAMAAAGgGQAFgFABgNIAnAAIAAAGQAAAWgRAMQgRAMgfAAQgRAAgOgGgAgOgnQgGAJgBAQIAwAAIAAgBQgBgRgFgIQgEgIgNAAQgLAAgHAJg");
	this.shape_6.setTransform(110.45,20.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgoBJQgJgEgFgFQgFgHgDgHQgDgGAAgIQAAgKADgIQADgIAFgGQAEgEAIgEIAOgHIAQgDIAPgCIARgCIAAgKQAAgKgGgEQgFgGgJAAQgMABgFAGQgFAHACAKIgmAAQgBgJABgHQABgHAFgGQAEgHAHgFQAHgFAMgCQAMgDANAAQAPAAALACQALADAHAEQAHAEAEAHQAEAGACAIQACAHAAAKIAABgIgtAAIAAgCQAAgFAFgPIgEgBQgOAbgeAAQgKAAgIgDgAAAAEQgJACgFAEQgEADgCAFQgDAEAAAFQAAAJAGAEQAGAGAJAAQAHAAAFgFQAGgFACgHQACgHAAgJIAAgKQgMAAgIABg");
	this.shape_7.setTransform(95.075,20.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AA9BZIAAgjIikAAIAAiOIAuAAIAABqIAbAAIAAhqIAtAAIAABqIAbAAIAAhqIAuAAIAABqIAPAAIAABHg");
	this.shape_8.setTransform(77.05,22.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("Ag1A5QgTgUAAgkQAAglATgTQASgUAjAAQAkAAATAUQASATAAAlQAAAkgSAUQgTATgkAAQgjAAgSgTgAgSgiQgGAJAAAaQAAARADALQADAKAFADQAFAFAIAAQANgBAGgJQAGgKAAgaQAAgZgGgKQgGgLgNAAQgMAAgGALg");
	this.shape_9.setTransform(57.125,20.35);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AhHBjIAAjAIAuAAIAAABQABAJgEALIAEABQAHgMAKgHQAIgIAPAAQAaAAAOAUQAPAVAAAkQAAASgEANQgFAPgHAKQgIAJgKAFQgKAEgLAAQgJAAgHgDQgHgDgFgDIgIgJIgGgIIgEACQAGAOgBAOIAAAqgAgSg5QgIAMAAAYQAAAWAIAMQAGAMAMAAQAKAAAHgMQAGgMAAgWQAAgYgGgMQgHgMgKAAQgMAAgGAMg");
	this.shape_10.setTransform(41,22.65);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AATBIIAAhqIglAAIAABqIguAAIAAiPICBAAIAACPg");
	this.shape_11.setTransform(24.575,20.375);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AghBhIALggIgxihIAvAAIAGAaQAIAbAFAYQAEAYAAAJIAEAAQAAgJAEgXQAFgYAIgbIAGgbIAuAAIg6DBg");
	this.shape_12.setTransform(9.35,22.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,221.4,38.5);


(lib.tag_1_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#333333").s().p("AgdBGQgNgFgJgJQgJgKgEgOQgEgNAAgQQAAgMADgMQACgLAGgKQAFgLAIgGQAJgIAMgDQANgFAOAAQARAAANAGQANAFAIAIQAHAKAEALQADAKAAAOQAAANgBAIIhYAAQAAARAGALQAGAKANAAQAMAAAFgGQAGgFgBgNIApAAIAAAGQAAAWgSAMQgRAMgeAAQgSAAgOgGgAgNgnQgHAJAAAQIAuAAIAAgBQAAgRgEgIQgGgIgLAAQgMAAgGAJg");
	this.shape.setTransform(190.6,20.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AAcBIIAAgsQAAgOACgUIAEggIgEAAIgJAfQgHAUgHAPIgTAsIg7AAIAAiPIAsAAIAAArQAAAOgCAVIgEAfIAEABIAKgfIAOgjIATgsIA6AAIAACPg");
	this.shape_1.setTransform(174.275,20.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AAVBIIAAg2IgpAAIAAA2IguAAIAAiPIAuAAIAAA2IApAAIAAg2IAtAAIAACPg");
	this.shape_2.setTransform(157.7,20.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#333333").s().p("AgoBJQgJgEgFgFQgFgHgDgHQgDgGAAgIQAAgKADgIQADgIAFgGQAEgEAIgEIAOgHIAQgDIAPgCIARgCIAAgKQAAgKgGgEQgFgGgJAAQgMABgFAGQgFAHACAKIgmAAQgBgJABgHQABgHAFgGQAEgHAHgFQAHgFAMgCQAMgDANAAQAPAAALACQALADAHAEQAHAEAEAHQAEAGACAIQACAHAAAKIAABgIgtAAIAAgCQAAgFAFgPIgEgBQgOAbgeAAQgKAAgIgDgAAAAEQgJACgFAEQgEADgCAFQgDAEAAAFQAAAJAGAEQAGAGAJAAQAHAAAFgFQAGgFACgHQACgHAAgJIAAgKQgMAAgIABg");
	this.shape_3.setTransform(142.025,20.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#333333").s().p("Ag/BIIAAiPIBGAAQAZAAAOAJQANAIAAATQABAKgJAKQgIAJgQADIAAADQALAAAHADQAIADADAFQAFAFACAFQABAFAAAGQABAog9AAgAgTArIAVAAQASAAAAgOQAAgIgEgDQgGgDgHAAIgWAAgAgTgNIARAAQAHAAAFgEQAFgEAAgIQAAgHgFgDQgEgDgGAAIgTAAg");
	this.shape_4.setTransform(127.65,20.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#333333").s().p("Ag1A5QgTgUAAgkQAAglATgTQASgUAjAAQAkAAATAUQASATAAAlQAAAkgSAUQgTATgkAAQgjAAgSgTgAgSgiQgGAJAAAaQAAARADALQADAKAFADQAFAFAIAAQANgBAGgJQAGgKAAgaQAAgZgGgKQgGgLgNAAQgMAAgGALg");
	this.shape_5.setTransform(111.625,20.35);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#333333").s().p("AAVBIIgIgSQgJgUgDgSIgCAAQgDARgJAVIgHASIgzAAIAlhJIgnhGIA0AAIAIATQAKAWADAPIADAAQACgOAKgVIAJgVIAyAAIgnBGIAlBJg");
	this.shape_6.setTransform(95.8,20.375);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#333333").s().p("AgoBJQgJgEgFgFQgFgHgDgHQgDgGAAgIQAAgKADgIQADgIAFgGQAEgEAIgEIAOgHIAQgDIAPgCIARgCIAAgKQAAgKgGgEQgFgGgJAAQgMABgFAGQgFAHACAKIgmAAQgBgJABgHQABgHAFgGQAEgHAHgFQAHgFAMgCQAMgDANAAQAPAAALACQALADAHAEQAHAEAEAHQAEAGACAIQACAHAAAKIAABgIgtAAIAAgCQAAgFAFgPIgEgBQgOAbgeAAQgKAAgIgDgAAAAEQgJACgFAEQgEADgCAFQgDAEAAAFQAAAJAGAEQAGAGAJAAQAHAAAFgFQAGgFACgHQACgHAAgJIAAgKQgMAAgIABg");
	this.shape_7.setTransform(80.525,20.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#333333").s().p("AhHBjIAAjAIAuAAIAAABQABAJgEALIAEABQAHgMAKgHQAIgIAPAAQAaAAAOAUQAPAVAAAkQAAASgEANQgFAPgHAKQgIAJgKAFQgKAEgLAAQgJAAgHgDQgHgDgFgDIgIgJIgGgIIgEACQAGAOgBAOIAAAqgAgSg5QgIAMAAAYQAAAWAIAMQAGAMAMAAQAKAAAHgMQAGgMAAgWQAAgYgGgMQgHgMgKAAQgMAAgGAMg");
	this.shape_8.setTransform(65.3,22.65);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#333333").s().p("AgWBIIAAhqIgjAAIAAglIBzAAIAAAlIgjAAIAABqg");
	this.shape_9.setTransform(50.575,20.375);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#333333").s().p("AgbBZQgPgHgMgLQgMgMgGgSQgHgSAAgXQAAgRAFgQQAEgPAIgLQAIgMALgHQAKgJANgDQANgEANAAQAMAAALADQALACAKAHQAKAGAHAJQAHAJAEANQADANgCAQIgtAAQACgTgHgKQgGgKgSAAQgSAAgIAPQgJAOAAAaQAAA4AkAAQAPgBAIgHQAHgJgBgUIAtAAQABARgEANQgEANgHAJQgHAJgLAFQgKAGgLACQgLACgMAAQgQAAgPgGg");
	this.shape_10.setTransform(35.5861,18.45);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#333333").s().p("AgjATIAAgkIBIAAIAAAkg");
	this.shape_11.setTransform(22.15,20.45);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#333333").s().p("AgXBbIAAiMIgxAAIAAgpICSAAIAAApIgyAAIAACMg");
	this.shape_12.setTransform(9.75,18.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,200.5,38.5);


(lib.transport_icon = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.transportauto();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,120,120);


(lib.shield_icon = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.shield();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,120,120);


(lib.percent_icon = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.homepercent();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,120,120);


(lib.home_icon = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.home();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,120,120);


(lib.frame_shadow_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.frame_shadow();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,898,206);


(lib.frame_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.frame();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,866,174);


(lib.creative_img = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.creative();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1152,1152);


(lib.blik_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.lf(["rgba(255,204,0,0)","rgba(255,102,0,0.298)","#FFFFFF","#FFFFFF","rgba(255,102,0,0.298)","rgba(255,204,0,0)"],[0,0.176,0.278,0.753,0.843,1],-182,0,182.1,0).s().p("A8ccdMAAAg45MA45AAAMAAAA45g");
	this.shape.setTransform(182.05,182.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.blik_1, new cjs.Rectangle(0,0,364.1,364.1), null);


(lib.blik = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.lf(["rgba(255,204,0,0)","rgba(255,102,0,0.298)","#FFFFFF","#FFFFFF","rgba(255,102,0,0.298)","rgba(255,204,0,0)"],[0,0.176,0.278,0.753,0.843,1],-182,0,182.1,0).s().p("A8ccdMAAAg45MA45AAAMAAAA45g");
	this.shape.setTransform(182.05,182.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.blik, new cjs.Rectangle(0,0,364.1,364.1), null);


(lib.airplane_icon = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.airplane();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,120,120);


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
	this.instance.setTransform(50.8,10.35,1.0006,1,0,0,0,18.2,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// tbank_logo_letter
	this.instance_1 = new lib.tbank_logo_letter("synched",0);
	this.instance_1.setTransform(13.5,12.6,1.5094,1.5084,0,0,0,4,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// tbank_logo_shield
	this.instance_2 = new lib.tbank_logo_shield("synched",0);
	this.instance_2.setTransform(13.6,13.6,1.5094,1.5084,0,0,0,9,9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,182.2,27);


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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(241));

	// st
	this.instance = new lib.legal_short("synched",0);
	this.instance.setTransform(150,15.8,1,1,0,0,0,150,15.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(240));

	// legal_short
	this.instance_1 = new lib.legal_short("synched",0);
	this.instance_1.setTransform(150,26.8,1,1,0,0,0,150,15.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10).to({_off:false},0).to({y:15.8,alpha:1},13,cjs.Ease.quadOut).wait(218));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,254,42.5);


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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(241));

	// st
	this.instance = new lib.background_color("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(240));

	// background_color
	this.instance_1 = new lib.background_color("synched",0);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(1).to({regX:600,regY:600,x:600,y:600,alpha:0.9975},0).wait(1).to({alpha:0.99},0).wait(1).to({alpha:0.9774},0).wait(1).to({alpha:0.9597},0).wait(1).to({alpha:0.9366},0).wait(1).to({alpha:0.9082},0).wait(1).to({alpha:0.8743},0).wait(1).to({alpha:0.8348},0).wait(1).to({alpha:0.7896},0).wait(1).to({alpha:0.7386},0).wait(1).to({alpha:0.6818},0).wait(1).to({alpha:0.6189},0).wait(1).to({alpha:0.5499},0).wait(1).to({alpha:0.4746},0).wait(1).to({alpha:0.393},0).wait(1).to({alpha:0.3048},0).wait(1).to({alpha:0.21},0).wait(1).to({alpha:0.1085},0).wait(1).to({regX:0,regY:0,x:0,y:0,alpha:0},0).to({_off:true},1).wait(198).to({_off:false},0).wait(1).to({regX:600,regY:600,x:600,y:600,alpha:0.0014},0).wait(1).to({alpha:0.0058},0).wait(1).to({alpha:0.0141},0).wait(1).to({alpha:0.0272},0).wait(1).to({alpha:0.0468},0).wait(1).to({alpha:0.0753},0).wait(1).to({alpha:0.1171},0).wait(1).to({alpha:0.1812},0).wait(1).to({alpha:0.2889},0).wait(1).to({alpha:0.4848},0).wait(1).to({alpha:0.6836},0).wait(1).to({alpha:0.7954},0).wait(1).to({alpha:0.8631},0).wait(1).to({alpha:0.9083},0).wait(1).to({alpha:0.9398},0).wait(1).to({alpha:0.9623},0).wait(1).to({alpha:0.9783},0).wait(1).to({alpha:0.9892},0).wait(1).to({alpha:0.9962},0).wait(1).to({regX:0,regY:0,x:0,y:0,alpha:1},0).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1200,1200);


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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(241));

	// st
	this.instance = new lib.tag_2_3("synched",0);
	this.instance.setTransform(-97,59);

	this.instance_1 = new lib.tag_2_2("synched",0);
	this.instance_1.setTransform(-63.5,53.6,1,1,0,0,0,48.4,23.6);

	this.instance_2 = new lib.tag_2_1("synched",0);
	this.instance_2.setTransform(18.55,23.6,1,1,0,0,0,108.5,23.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(240));

	// tag_2_3
	this.instance_3 = new lib.tag_2_3("synched",0);
	this.instance_3.setTransform(-97,88.55);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(130).to({_off:false},0).to({y:59,alpha:1},18,cjs.Ease.quadOut).wait(76).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.quartInOut).wait(1));

	// tag_2_2
	this.instance_4 = new lib.tag_2_2("synched",0);
	this.instance_4.setTransform(-63.5,77.3,1,1,0,0,0,48.4,23.6);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(125).to({_off:false},0).to({y:53.6,alpha:1},18,cjs.Ease.quadOut).wait(81).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.quartInOut).wait(1));

	// tag_2_1
	this.instance_5 = new lib.tag_2_1("synched",0);
	this.instance_5.setTransform(18.55,48.6,1,1,0,0,0,108.5,23.6);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(121).to({_off:false},0).to({y:23.6,alpha:1},18,cjs.Ease.quadOut).wait(85).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.quartInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-111.9,0,223.9,127);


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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(241));

	// st
	this.instance = new lib.tag_1_2("synched",0);
	this.instance.setTransform(-54.65,50.2,1,1,0,0,0,56,20.2);

	this.instance_1 = new lib.tag_1_1("synched",0);
	this.instance_1.setTransform(28.65,20.2,1,1,0,0,0,128.9,20.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(240));

	// tag_1_2
	this.instance_2 = new lib.tag_1_2("synched",0);
	this.instance_2.setTransform(-54.65,73.4,1,1,0,0,0,56,20.2);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(5).to({_off:false},0).to({y:50.2,alpha:1},18,cjs.Ease.quadOut).wait(81).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.quartInOut).to({_off:true},1).wait(120));

	// tag_1_1
	this.instance_3 = new lib.tag_1_1("synched",0);
	this.instance_3.setTransform(28.65,42.2,1,1,0,0,0,128.9,20.2);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({y:20.2,alpha:1},18,cjs.Ease.quadOut).wait(85).to({startPosition:0},0).to({alpha:0},16,cjs.Ease.quartInOut).to({_off:true},1).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-110.6,0,221.3,91.7);


(lib.frame_right = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// mask_frame (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ALKF3IAArtIH0AAIAALtg");
	mask.setTransform(121.3742,24.9992);

	// frame
	this.instance = new lib.frame_1("synched",0);
	this.instance.setTransform(108.25,25,0.25,0.25,0,0,0,433,87);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// frame_shadow
	this.instance_1 = new lib.frame_shadow_1("synched",0);
	this.instance_1.setTransform(107.35,29,0.25,0.25,0,0,0,449,103);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(192.8,3.3,26.799999999999983,51.5);


(lib.frame_left = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// mask_frame (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Aj5F3IAArtIHzAAIAALtg");
	mask.setTransform(-0.0008,24.9992);

	// frame
	this.instance = new lib.frame_1("synched",0);
	this.instance.setTransform(108.25,25,0.25,0.25,0,0,0,433,87);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// frame_shadow
	this.instance_1 = new lib.frame_shadow_1("synched",0);
	this.instance_1.setTransform(108.35,29,0.25,0.25,0,0,0,449,103);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.9,3.3,28.9,51.5);


(lib.frame_center = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// mask_frame (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ACmF3IAArtIH0AAIAALtg");
	mask.setTransform(66.6242,24.9992);

	// frame
	this.instance = new lib.frame_1("synched",0);
	this.instance.setTransform(108.25,25,0.25,0.25,0,0,0,433,87);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// frame_shadow
	this.instance_1 = new lib.frame_shadow_1("synched",0);
	this.instance_1.setTransform(112.25,29.05,0.25,0.25,0,0,0,449,103);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(83.3,3.3,50.000000000000014,51.5);


(lib.blik_t_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.blik_1();
	this.instance.setTransform(182.1,182.1,1,1,0,0,0,182.1,182.1);
	this.instance.alpha = 0.1992;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.blik_t_1, new cjs.Rectangle(0,0,364.1,364.1), null);


(lib.blik_t = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.blik();
	this.instance.setTransform(182.1,182.1,1,1,0,0,0,182.1,182.1);
	this.instance.alpha = 0.1016;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.blik_t, new cjs.Rectangle(0,0,364.1,364.1), null);


(lib.pic = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// creative_mask_4 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_65 = new cjs.Graphics().p("Ar7FxQgHgLgIgUQgRgogKgvQghiWAtidIDJApIgFAVQgGAagBAbQgEBXAoA5QA/BcCODDIGOiKQApgRAwgjQBhhFAphUQAohUBzkDIBqjzIkzhBQADgdgFgvQgKhdgnhYIKPCLIlrMkQgFANgLAWQgVAsgfAsQhkCNifBbQgiAWg0AVIgsAQInrCmg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(65).to({graphics:mask_graphics_65,x:-2.5917,y:1.5}).wait(175));

	// blik_t
	this.instance = new lib.blik_t();
	this.instance.setTransform(-368.45,-132.35,1.619,1.4444,14.9993,0,0,182,182);
	this.instance._off = true;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(65).to({_off:false},0).to({x:313.5,y:78.55},119,cjs.Ease.quartOut).wait(56));

	// creative_mask_1 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_19 = new cjs.Graphics().p("ArbJ7IH5iqIAmgPQA/gbA8goQC/h+BbjKIFrskIALADICOB2IlGL7QgJAbgaAuQgzBbhRBcQhQBdh1A6Qg5AdgqALIoFCog");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(19).to({graphics:mask_1_graphics_19,x:21.4125,y:14.2}).wait(221));

	// blik_t
	this.instance_1 = new lib.blik_t();
	this.instance_1.setTransform(-66.75,237.85,1.1868,1.4443,-77.7656,0,0,181.8,181.9);
	this.instance_1._off = true;

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(19).to({_off:false},0).to({x:146.3,y:-272.3},119,cjs.Ease.cubicInOut).wait(102));

	// creative_mask_2 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_19 = new cjs.Graphics().p("AhGiRQAJgZADgnIAAgjIEzBBIgrBdg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(19).to({graphics:mask_2_graphics_19,x:24.8625,y:-24.5}).wait(221));

	// blik_t
	this.instance_2 = new lib.blik_t();
	this.instance_2.setTransform(104.3,-2.45,0.2063,1.4443,27.7451,0,0,182,182);
	this.instance_2._off = true;

	var maskedShapeInstanceList = [this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(19).to({_off:false},0).to({x:-54.75,y:-48.45},119,cjs.Ease.cubicInOut).wait(102));

	// creative_mask_3 (mask)
	var mask_3 = new cjs.Shape();
	mask_3._off = true;
	var mask_3_graphics_19 = new cjs.Graphics().p("AkWghQgQgVgLgnQgWhMAZhTQA1AMBEANIA6ALIgJAaQgKAhgGAgQgSBpAfBCQAnA9AvBEIAoA4IhAAWg");

	this.timeline.addTween(cjs.Tween.get(mask_3).to({graphics:null,x:0,y:0}).wait(19).to({graphics:mask_3_graphics_19,x:-31.6104,y:25.2188}).wait(221));

	// blik_t
	this.instance_3 = new lib.blik_t();
	this.instance_3.setTransform(93.5,136.4,1.0323,1.4443,48.9057,0,0,182,181.9);
	this.instance_3._off = true;

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_3;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).to({regY:182,scaleX:0.8401,rotation:51.7315,x:-179.65,y:-101.5},119,cjs.Ease.quartInOut).wait(102));

	// creative_mask_4 (mask)
	var mask_4 = new cjs.Shape();
	mask_4._off = true;
	var mask_4_graphics_19 = new cjs.Graphics().p("Ar7FxQgHgLgIgUQgRgogKgvQghiWAtidIDJApIgFAVQgGAagBAbQgEBXAoA5QA/BcCODDIGOiKQApgRAwgjQBhhFAphUQAohUBzkDIBqjzIkzhBQADgdgFgvQgKhdgnhYIKPCLIlrMkQgFANgLAWQgVAsgfAsQhkCNifBbQgiAWg0AVIgsAQInrCmg");

	this.timeline.addTween(cjs.Tween.get(mask_4).to({graphics:null,x:0,y:0}).wait(19).to({graphics:mask_4_graphics_19,x:-2.5917,y:1.5}).wait(221));

	// Layer_12
	this.instance_4 = new lib.blik_t_1();
	this.instance_4.setTransform(-248.6,70.2,1,1,-37.4434,0,0,182.1,182.1);
	this.instance_4._off = true;

	var maskedShapeInstanceList = [this.instance_4];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_4;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(46).to({_off:false},0).to({x:334.7,y:-75.85},72,cjs.Ease.quadInOut).wait(122));

	// blik_t
	this.instance_5 = new lib.blik_t();
	this.instance_5.setTransform(-368.45,-132.35,1.619,1.4444,14.9993,0,0,182,182);
	this.instance_5._off = true;

	var maskedShapeInstanceList = [this.instance_5];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_4;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(19).to({_off:false},0).to({x:313.5,y:78.55},119,cjs.Ease.quartOut).wait(102));

	// creative_img
	this.instance_6 = new lib.creative_img("synched",0);
	this.instance_6.setTransform(0,0,0.25,0.25,0,0,0,576,576);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(240));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-144,-144,288,288);


(lib.icons = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(241));

	// st
	this.instance = new lib.airplane_icon("synched",0);
	this.instance.setTransform(33,22.1,0.25,0.25,0,0,0,60,60);

	this.instance_1 = new lib.percent_icon("synched",0);
	this.instance_1.setTransform(186.75,22.1,0.25,0.25,0,0,0,60,60);

	this.instance_2 = new lib.home_icon("synched",0);
	this.instance_2.setTransform(71.4,22.1,0.25,0.25,0,0,0,60,60);

	this.instance_3 = new lib.shield_icon("synched",0);
	this.instance_3.setTransform(148.2,22.1,0.25,0.25,0,0,0,60,60);

	this.instance_4 = new lib.transport_icon("synched",0);
	this.instance_4.setTransform(109.8,22.1,0.25,0.25,0,0,0,60,60);

	this.instance_5 = new lib.frame_center("synched",0);
	this.instance_5.setTransform(28.5,21.75,3.3599,1,0,0,0,83.1,25);

	this.instance_6 = new lib.frame_right("synched",0);
	this.instance_6.setTransform(197.05,21.75,1,1,0,0,0,192.8,25);

	this.instance_7 = new lib.frame_left("synched",0);
	this.instance_7.setTransform(28.9,21.75,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(240));

	// mask_icon (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_1 = new cjs.Graphics().p("AxQDcIAAm3MAihAAAIAAG3g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(1).to({graphics:mask_graphics_1,x:110.5,y:21}).wait(240));

	// percent_icon
	this.instance_8 = new lib.percent_icon("synched",0);
	this.instance_8.setTransform(176.75,22.1,0.25,0.25,0,0,0,60,60);
	this.instance_8.alpha = 0;
	this.instance_8._off = true;

	var maskedShapeInstanceList = [this.instance_8];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(179).to({_off:false},0).wait(1).to({alpha:0.0014},0).wait(1).to({x:176.8,alpha:0.0058},0).wait(1).to({x:176.85,alpha:0.014},0).wait(1).to({x:177,alpha:0.0271},0).wait(1).to({x:177.2,alpha:0.0465},0).wait(1).to({x:177.45,alpha:0.0748},0).wait(1).to({x:177.9,alpha:0.1163},0).wait(1).to({x:178.55,alpha:0.1801},0).wait(1).to({x:179.6,alpha:0.289},0).wait(1).to({x:181.75,alpha:0.5},0).wait(1).to({x:183.85,alpha:0.711},0).wait(1).to({x:184.9,alpha:0.8199},0).wait(1).to({x:185.55,alpha:0.8837},0).wait(1).to({x:186,alpha:0.9252},0).wait(1).to({x:186.25,alpha:0.9535},0).wait(1).to({x:186.45,alpha:0.9729},0).wait(1).to({x:186.6,alpha:0.986},0).wait(1).to({x:186.65,alpha:0.9942},0).wait(1).to({x:186.7,alpha:0.9986},0).wait(1).to({x:186.75,alpha:1},0).wait(42));

	// shield_icon
	this.instance_9 = new lib.shield_icon("synched",0);
	this.instance_9.setTransform(141.2,22.1,0.25,0.25,0,0,0,60,60);
	this.instance_9.alpha = 0;
	this.instance_9._off = true;

	var maskedShapeInstanceList = [this.instance_9];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(139).to({_off:false},0).wait(1).to({alpha:0.0014},0).wait(1).to({alpha:0.0058},0).wait(1).to({x:141.25,alpha:0.014},0).wait(1).to({x:141.35,alpha:0.0271},0).wait(1).to({x:141.5,alpha:0.0465},0).wait(1).to({x:141.7,alpha:0.0748},0).wait(1).to({x:142,alpha:0.1163},0).wait(1).to({x:142.45,alpha:0.1801},0).wait(1).to({x:143.2,alpha:0.289},0).wait(1).to({x:144.7,alpha:0.5},0).wait(1).to({x:146.15,alpha:0.711},0).wait(1).to({x:146.9,alpha:0.8199},0).wait(1).to({x:147.35,alpha:0.8837},0).wait(1).to({x:147.65,alpha:0.9252},0).wait(1).to({x:147.85,alpha:0.9535},0).wait(1).to({x:148,alpha:0.9729},0).wait(1).to({x:148.1,alpha:0.986},0).wait(1).to({x:148.15,alpha:0.9942},0).wait(1).to({alpha:0.9986},0).wait(1).to({x:148.2,alpha:1},0).wait(82));

	// transport_icon
	this.instance_10 = new lib.transport_icon("synched",0);
	this.instance_10.setTransform(100.8,22.1,0.25,0.25,0,0,0,60,60);
	this.instance_10.alpha = 0;
	this.instance_10._off = true;

	var maskedShapeInstanceList = [this.instance_10];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(99).to({_off:false},0).wait(1).to({alpha:0.0014},0).wait(1).to({x:100.85,alpha:0.0058},0).wait(1).to({x:100.9,alpha:0.014},0).wait(1).to({x:101,alpha:0.0271},0).wait(1).to({x:101.2,alpha:0.0465},0).wait(1).to({x:101.45,alpha:0.0748},0).wait(1).to({x:101.8,alpha:0.1163},0).wait(1).to({x:102.4,alpha:0.1801},0).wait(1).to({x:103.4,alpha:0.289},0).wait(1).to({x:105.3,alpha:0.5},0).wait(1).to({x:107.15,alpha:0.711},0).wait(1).to({x:108.15,alpha:0.8199},0).wait(1).to({x:108.75,alpha:0.8837},0).wait(1).to({x:109.1,alpha:0.9252},0).wait(1).to({x:109.35,alpha:0.9535},0).wait(1).to({x:109.55,alpha:0.9729},0).wait(1).to({x:109.65,alpha:0.986},0).wait(1).to({x:109.7,alpha:0.9942},0).wait(1).to({x:109.75,alpha:0.9986},0).wait(1).to({x:109.8,alpha:1},0).wait(122));

	// home_icon
	this.instance_11 = new lib.home_icon("synched",0);
	this.instance_11.setTransform(62.4,22.1,0.25,0.25,0,0,0,60,60);
	this.instance_11.alpha = 0;
	this.instance_11._off = true;

	var maskedShapeInstanceList = [this.instance_11];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(59).to({_off:false},0).wait(1).to({alpha:0.0014},0).wait(1).to({x:62.45,alpha:0.0058},0).wait(1).to({x:62.5,alpha:0.014},0).wait(1).to({x:62.6,alpha:0.0271},0).wait(1).to({x:62.8,alpha:0.0465},0).wait(1).to({x:63.05,alpha:0.0748},0).wait(1).to({x:63.4,alpha:0.1163},0).wait(1).to({x:64,alpha:0.1801},0).wait(1).to({x:65,alpha:0.289},0).wait(1).to({x:66.9,alpha:0.5},0).wait(1).to({x:68.75,alpha:0.711},0).wait(1).to({x:69.75,alpha:0.8199},0).wait(1).to({x:70.35,alpha:0.8837},0).wait(1).to({x:70.7,alpha:0.9252},0).wait(1).to({x:70.95,alpha:0.9535},0).wait(1).to({x:71.15,alpha:0.9729},0).wait(1).to({x:71.25,alpha:0.986},0).wait(1).to({x:71.3,alpha:0.9942},0).wait(1).to({x:71.35,alpha:0.9986},0).wait(1).to({x:71.4,alpha:1},0).wait(162));

	// airplane_icon
	this.instance_12 = new lib.airplane_icon("synched",0);
	this.instance_12.setTransform(23,22.1,0.25,0.25,0,0,0,60,60);
	this.instance_12.alpha = 0;
	this.instance_12._off = true;

	var maskedShapeInstanceList = [this.instance_12];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(19).to({_off:false},0).wait(1).to({alpha:0.0014},0).wait(1).to({x:23.05,alpha:0.0058},0).wait(1).to({x:23.1,alpha:0.014},0).wait(1).to({x:23.25,alpha:0.0271},0).wait(1).to({x:23.45,alpha:0.0465},0).wait(1).to({x:23.7,alpha:0.0748},0).wait(1).to({x:24.15,alpha:0.1163},0).wait(1).to({x:24.8,alpha:0.1801},0).wait(1).to({x:25.85,alpha:0.289},0).wait(1).to({x:28,alpha:0.5},0).wait(1).to({x:30.1,alpha:0.711},0).wait(1).to({x:31.15,alpha:0.8199},0).wait(1).to({x:31.8,alpha:0.8837},0).wait(1).to({x:32.25,alpha:0.9252},0).wait(1).to({x:32.5,alpha:0.9535},0).wait(1).to({x:32.7,alpha:0.9729},0).wait(1).to({x:32.85,alpha:0.986},0).wait(1).to({x:32.9,alpha:0.9942},0).wait(1).to({x:32.95,alpha:0.9986},0).wait(1).to({x:33,alpha:1},0).wait(202));

	// frame_center
	this.instance_13 = new lib.frame_center("synched",0);
	this.instance_13.setTransform(28.9,21.75,0.28,1,0,0,0,83.2,25);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1).to({_off:false},0).wait(58).to({startPosition:0},0).wait(1).to({regX:66.6,regY:29,scaleX:0.281,x:24.2,y:25.75},0).wait(1).to({scaleX:0.2844,x:24.15},0).wait(1).to({scaleX:0.2908,x:24.05},0).wait(1).to({scaleX:0.3008,x:23.9},0).wait(1).to({scaleX:0.3158,x:23.65},0).wait(1).to({scaleX:0.3376,x:23.3},0).wait(1).to({scaleX:0.3695,x:22.75},0).wait(1).to({scaleX:0.4187,x:21.95},0).wait(1).to({scaleX:0.5025,x:20.55},0).wait(1).to({scaleX:0.665,x:17.85},0).wait(1).to({scaleX:0.8274,x:15.1},0).wait(1).to({scaleX:0.9113,x:13.75},0).wait(1).to({scaleX:0.9604,x:12.9},0).wait(1).to({scaleX:0.9924,x:12.35},0).wait(1).to({scaleX:1.0141,x:12},0).wait(1).to({scaleX:1.0291,x:11.75},0).wait(1).to({scaleX:1.0392,x:11.55},0).wait(1).to({scaleX:1.0455,x:11.5},0).wait(1).to({scaleX:1.0489,x:11.4},0).wait(1).to({regX:83.2,regY:25,scaleX:1.05,x:28.85,y:21.75},0).wait(20).to({scaleX:1.0499},0).wait(1).to({regX:66.6,regY:29,scaleX:1.051,x:11.45,y:25.75},0).wait(1).to({scaleX:1.0545,x:11.4},0).wait(1).to({scaleX:1.0609,x:11.25},0).wait(1).to({scaleX:1.0711,x:11.1},0).wait(1).to({scaleX:1.0862,x:10.85},0).wait(1).to({scaleX:1.1083,x:10.45},0).wait(1).to({scaleX:1.1407,x:9.9},0).wait(1).to({scaleX:1.1904,x:9.1},0).wait(1).to({scaleX:1.2754,x:7.7},0).wait(1).to({scaleX:1.44,x:4.95},0).wait(1).to({scaleX:1.6045,x:2.15},0).wait(1).to({scaleX:1.6895,x:0.75},0).wait(1).to({scaleX:1.7392,x:-0.05},0).wait(1).to({scaleX:1.7716,x:-0.6},0).wait(1).to({scaleX:1.7937,x:-1},0).wait(1).to({scaleX:1.8088,x:-1.25},0).wait(1).to({scaleX:1.819,x:-1.4},0).wait(1).to({scaleX:1.8255,x:-1.5},0).wait(1).to({scaleX:1.8289,x:-1.6},0).wait(1).to({regX:83.1,regY:25,scaleX:1.83,x:28.65,y:21.75},0).wait(20).to({startPosition:0},0).wait(1).to({regX:66.6,regY:29,scaleX:1.831,x:-1.5,y:25.75},0).wait(1).to({scaleX:1.8343,x:-1.6},0).wait(1).to({scaleX:1.8403,x:-1.7},0).wait(1).to({scaleX:1.85,x:-1.85},0).wait(1).to({scaleX:1.8644,x:-2.1},0).wait(1).to({scaleX:1.8853,x:-2.45},0).wait(1).to({scaleX:1.916,x:-2.95},0).wait(1).to({scaleX:1.9632,x:-3.7},0).wait(1).to({scaleX:2.0438,x:-5.05},0).wait(1).to({scaleX:2.1999,x:-7.65},0).wait(1).to({scaleX:2.356,x:-10.25},0).wait(1).to({scaleX:2.4366,x:-11.55},0).wait(1).to({scaleX:2.4838,x:-12.35},0).wait(1).to({scaleX:2.5145,x:-12.85},0).wait(1).to({scaleX:2.5355,x:-13.2},0).wait(1).to({scaleX:2.5498,x:-13.45},0).wait(1).to({scaleX:2.5595,x:-13.6},0).wait(1).to({scaleX:2.5656,x:-13.7},0).wait(1).to({scaleX:2.5689,x:-13.75},0).wait(1).to({regX:83.1,regY:25,scaleX:2.5699,x:28.6,y:21.75},0).wait(20).to({startPosition:0},0).wait(1).to({regX:66.6,regY:29,scaleX:2.5709,x:-13.8,y:25.75},0).wait(1).to({scaleX:2.5744,x:-13.85},0).wait(1).to({scaleX:2.5809,x:-13.95},0).wait(1).to({scaleX:2.5913,x:-14.1},0).wait(1).to({scaleX:2.6066,x:-14.4},0).wait(1).to({scaleX:2.629,x:-14.75},0).wait(1).to({scaleX:2.6618,x:-15.3},0).wait(1).to({scaleX:2.7122,x:-16.1},0).wait(1).to({scaleX:2.7982,x:-17.6},0).wait(1).to({scaleX:2.9649,x:-20.35},0).wait(1).to({scaleX:3.1315,x:-23.1},0).wait(1).to({scaleX:3.2176,x:-24.55},0).wait(1).to({scaleX:3.268,x:-25.4},0).wait(1).to({scaleX:3.3008,x:-25.9},0).wait(1).to({scaleX:3.3231,x:-26.3},0).wait(1).to({scaleX:3.3385,x:-26.55},0).wait(1).to({scaleX:3.3488,x:-26.7},0).wait(1).to({scaleX:3.3553,x:-26.85},0).wait(1).to({scaleX:3.3588,x:-26.9},0).wait(1).to({regX:83.1,regY:25,scaleX:3.3599,x:28.5,y:21.75},0).wait(42));

	// frame_right
	this.instance_14 = new lib.frame_right("synched",0);
	this.instance_14.setTransform(42.85,21.75,1,1,0,0,0,192.8,25);
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1).to({_off:false},0).wait(58).to({startPosition:0},0).wait(1).to({regX:109.8,regY:29,x:-40.05,y:25.75},0).wait(1).to({x:-39.9},0).wait(1).to({x:-39.6},0).wait(1).to({x:-39.1},0).wait(1).to({x:-38.35},0).wait(1).to({x:-37.25},0).wait(1).to({x:-35.65},0).wait(1).to({x:-33.15},0).wait(1).to({x:-28.95},0).wait(1).to({x:-20.85},0).wait(1).to({x:-12.7},0).wait(1).to({x:-8.5},0).wait(1).to({x:-6},0).wait(1).to({x:-4.4},0).wait(1).to({x:-3.3},0).wait(1).to({x:-2.55},0).wait(1).to({x:-2.05},0).wait(1).to({x:-1.75},0).wait(1).to({x:-1.6},0).wait(1).to({regX:192.8,regY:25,x:81.45,y:21.75},0).wait(20).to({startPosition:0},0).wait(1).to({regX:109.8,regY:29,x:-1.45,y:25.75},0).wait(1).to({x:-1.3},0).wait(1).to({x:-1},0).wait(1).to({x:-0.45},0).wait(1).to({x:0.3},0).wait(1).to({x:1.4},0).wait(1).to({x:3},0).wait(1).to({x:5.5},0).wait(1).to({x:9.75},0).wait(1).to({x:17.95},0).wait(1).to({x:26.2},0).wait(1).to({x:30.45},0).wait(1).to({x:32.95},0).wait(1).to({x:34.55},0).wait(1).to({x:35.65},0).wait(1).to({x:36.4},0).wait(1).to({x:36.95},0).wait(1).to({x:37.25},0).wait(1).to({x:37.4},0).wait(1).to({regX:192.8,regY:25,x:120.45,y:21.75},0).wait(20).to({startPosition:0},0).wait(1).to({regX:109.8,regY:29,x:37.55,y:25.75},0).wait(1).to({x:37.7},0).wait(1).to({x:38},0).wait(1).to({x:38.5},0).wait(1).to({x:39.2},0).wait(1).to({x:40.25},0).wait(1).to({x:41.8},0).wait(1).to({x:44.15},0).wait(1).to({x:48.2},0).wait(1).to({x:56},0).wait(1).to({x:63.85},0).wait(1).to({x:67.9},0).wait(1).to({x:70.25},0).wait(1).to({x:71.8},0).wait(1).to({x:72.85},0).wait(1).to({x:73.55},0).wait(1).to({x:74.05},0).wait(1).to({x:74.35},0).wait(1).to({x:74.5},0).wait(1).to({regX:192.8,regY:25,x:157.55,y:21.75},0).wait(20).to({startPosition:0},0).wait(1).to({regX:109.8,regY:29,x:74.65,y:25.75},0).wait(1).to({x:74.8},0).wait(1).to({x:75.15},0).wait(1).to({x:75.65},0).wait(1).to({x:76.4},0).wait(1).to({x:77.55},0).wait(1).to({x:79.15},0).wait(1).to({x:81.7},0).wait(1).to({x:86},0).wait(1).to({x:94.3},0).wait(1).to({x:102.65},0).wait(1).to({x:106.95},0).wait(1).to({x:109.5},0).wait(1).to({x:111.05},0).wait(1).to({x:112.2},0).wait(1).to({x:112.95},0).wait(1).to({x:113.45},0).wait(1).to({x:113.8},0).wait(1).to({x:113.95},0).wait(1).to({regX:192.8,regY:25,x:197.05,y:21.75},0).wait(42));

	// frame_left
	this.instance_15 = new lib.frame_left("synched",0);
	this.instance_15.setTransform(28.9,21.75,1,1,0,0,0,25,25);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1).to({_off:false},0).wait(240));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,223.9,51.6);


(lib.creative_res = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(241));

	// st
	this.instance = new lib.pic();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(240));

	// creative
	this.instance_1 = new lib.pic();
	this.instance_1.setTransform(0,0,2.0799,2.0799);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({scaleX:1.0382,scaleY:1.0382},28,cjs.Ease.cubicOut).to({scaleX:0.95,scaleY:0.95},211).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-299.5,-299.5,599,599);


(lib.icons_res = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(241));

	// st
	this.instance = new lib.icons();
	this.instance.setTransform(31.9,21.85,1,1,0,0,0,31.9,21.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(240));

	// icons
	this.instance_1 = new lib.icons();
	this.instance_1.setTransform(111.95,21.85,1,1,0,0,0,31.9,21.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(19).to({y:38.35},0).wait(1).to({regX:-13.4,regY:25.8,x:66.65,y:42.3,alpha:0.0014},0).wait(1).to({y:42.25,alpha:0.0058},0).wait(1).to({y:42.1,alpha:0.014},0).wait(1).to({y:41.9,alpha:0.0271},0).wait(1).to({y:41.55,alpha:0.0465},0).wait(1).to({y:41.1,alpha:0.0748},0).wait(1).to({y:40.4,alpha:0.1163},0).wait(1).to({y:39.35,alpha:0.1801},0).wait(1).to({y:37.55,alpha:0.289},0).wait(1).to({y:34.1,alpha:0.5},0).wait(1).to({y:30.6,alpha:0.711},0).wait(1).to({y:28.8,alpha:0.8199},0).wait(1).to({y:27.75,alpha:0.8837},0).wait(1).to({y:27.05,alpha:0.9252},0).wait(1).to({y:26.6,alpha:0.9535},0).wait(1).to({y:26.25,alpha:0.9729},0).wait(1).to({y:26.05,alpha:0.986},0).wait(1).to({y:25.9,alpha:0.9942},0).wait(1).to({y:25.85,alpha:0.9986},0).wait(1).to({regX:31.9,regY:21.8,x:111.95,y:21.85,alpha:1},0).wait(21).to({regX:-13.4,regY:25.8,x:66.6,y:25.85},0).wait(1).to({x:66.5},0).wait(1).to({x:66.3},0).wait(1).to({x:66.05},0).wait(1).to({x:65.6},0).wait(1).to({x:65},0).wait(1).to({x:64.1},0).wait(1).to({x:62.75},0).wait(1).to({x:60.4},0).wait(1).to({x:55.9},0).wait(1).to({x:51.35},0).wait(1).to({x:49},0).wait(1).to({x:47.65},0).wait(1).to({x:46.75},0).wait(1).to({x:46.15},0).wait(1).to({x:45.7},0).wait(1).to({x:45.45},0).wait(1).to({x:45.25},0).wait(1).to({x:45.15},0).wait(1).to({regX:31.9,regY:21.8,x:90.45,y:21.85},0).wait(21).to({regX:-13.4,regY:25.8,x:45.1,y:25.85},0).wait(1).to({x:45},0).wait(1).to({x:44.85},0).wait(1).to({x:44.6},0).wait(1).to({x:44.25},0).wait(1).to({x:43.75},0).wait(1).to({x:42.95},0).wait(1).to({x:41.8},0).wait(1).to({x:39.8},0).wait(1).to({x:35.9},0).wait(1).to({x:31.95},0).wait(1).to({x:29.95},0).wait(1).to({x:28.8},0).wait(1).to({x:28},0).wait(1).to({x:27.5},0).wait(1).to({x:27.15},0).wait(1).to({x:26.9},0).wait(1).to({x:26.75},0).wait(1).to({x:26.65},0).wait(1).to({regX:31.9,regY:21.8,x:71.95,y:21.85},0).wait(21).to({regX:-13.4,regY:25.8,x:26.6,y:25.85},0).wait(1).to({x:26.5},0).wait(1).to({x:26.4},0).wait(1).to({x:26.15},0).wait(1).to({x:25.8},0).wait(1).to({x:25.3},0).wait(1).to({x:24.6},0).wait(1).to({x:23.45},0).wait(1).to({x:21.55},0).wait(1).to({x:17.9},0).wait(1).to({x:14.2},0).wait(1).to({x:12.3},0).wait(1).to({x:11.15},0).wait(1).to({x:10.45},0).wait(1).to({x:9.95},0).wait(1).to({x:9.6},0).wait(1).to({x:9.35},0).wait(1).to({x:9.25},0).wait(1).to({x:9.15},0).wait(1).to({regX:31.9,regY:21.8,x:54.45,y:21.85},0).wait(21).to({regX:-13.4,regY:25.8,x:9.1,y:25.85},0).wait(1).to({x:9},0).wait(1).to({x:8.8},0).wait(1).to({x:8.5},0).wait(1).to({x:8.1},0).wait(1).to({x:7.45},0).wait(1).to({x:6.5},0).wait(1).to({x:5.05},0).wait(1).to({x:2.6},0).wait(1).to({x:-2.15},0).wait(1).to({x:-6.9},0).wait(1).to({x:-9.35},0).wait(1).to({x:-10.8},0).wait(1).to({x:-11.75},0).wait(1).to({x:-12.4},0).wait(1).to({x:-12.8},0).wait(1).to({x:-13.1},0).wait(1).to({x:-13.3},0).wait(1).to({x:-13.4},0).wait(1).to({regX:31.9,regY:21.8,x:31.9,y:21.85},0).wait(41));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-250.7,-15.7,834.4000000000001,91.5);


// stage content:
(lib._300x500 = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(240));

	// tbank_logo
	this.instance = new lib.tbank_logo();
	this.instance.setTransform(58.8,38.1,1.0007,1,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(240));

	// fade
	this.fade = new lib.fade("synched",0);
	this.fade.name = "fade";
	this.fade.setTransform(-450,-300);

	this.timeline.addTween(cjs.Tween.get(this.fade).wait(240));

	// icons_res
	this.instance_1 = new lib.icons_res();
	this.instance_1.setTransform(150,416.75,1,1,0,0,0,111.9,24);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(240));

	// creative_res
	this.instance_2 = new lib.creative_res();
	this.instance_2.setTransform(150.1,294,1,1,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(240));

	// tagline_2
	this.instance_3 = new lib.tagline_2();
	this.instance_3.setTransform(280.3,151.2,1.0248,1.024,0,0,0,127.2,71.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(240));

	// tagline_1
	this.instance_4 = new lib.tagline_1();
	this.instance_4.setTransform(263.15,151.6,1.0007,1,0,0,0,113.1,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(240));

	// legal_res
	this.instance_5 = new lib.legal_res();
	this.instance_5.setTransform(147.7,482.4,1,1,0,0,0,127,31.5);
	this.instance_5.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(240));

	// legal_gradient
	this.legal_gradient = new lib.legal_gradient("synched",0);
	this.legal_gradient.name = "legal_gradient";
	this.legal_gradient.setTransform(2046.75,850,1,1,0,0,0,600,1200);

	this.timeline.addTween(cjs.Tween.get(this.legal_gradient).wait(240));

	// white_gradient
	this.instance_6 = new lib.white_gradient();
	this.instance_6.setTransform(194.8,400,0.8682,0.8682,0,0,0,255,255);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(240));

	// background_color
	this.background = new lib.background_color("synched",0);
	this.background.name = "background";
	this.background.setTransform(-450,-350);

	this.timeline.addTween(cjs.Tween.get(this.background).wait(240));

	// stageBackground
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1,3,true).p("EgY/gonMAx/AAAMAAABRPMgx/AAAg");
	this.shape.setTransform(150,250);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("EgY/AooMAAAhRPMAx/AAAMAAABRPg");
	this.shape_1.setTransform(150,250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(240));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-1848,-100,4494.8,1000);
// library properties:
lib.properties = {
	id: '17E7177170D2104EAB697643652CB5DE',
	width: 300,
	height: 500,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"300x500_atlas_P_1.png?1750075514313", id:"300x500_atlas_P_1"},
		{src:"300x500_atlas_P_2.png?1750075514313", id:"300x500_atlas_P_2"}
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