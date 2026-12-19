(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"index_atlas_P_1", frames: [[216,184,201,148],[216,0,201,182],[0,0,214,200]]},
		{name:"index_atlas_NP_1", frames: [[0,0,829,1236]]}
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



(lib.girl = function() {
	this.initialize(ss["index_atlas_NP_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.icon_drive = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.icon_point = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.icon_price = function() {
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


(lib.tag_1_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AGRBUQgUgUAAgiQAAghAUgVQAVgUAiAAQAhAAAUATQAUATABAfIgBAOIhrAAIAAACQABAPAJAJQAKAJAPAAQAaAAAFgVIAoAAQgEAWgSAPQgTAPgcAAQglAAgVgVgAGygHQgJAHgCANIBCAAQgCgNgIgHQgJgHgOAAQgNAAgJAHgADsBUQgVgUAAgiQAAghAUgVQAVgUAiAAQAhAAAVATQAUATAAAfIgBAOIhqAAIAAACQABAPAJAJQAJAJAPAAQAaAAAFgVIAoAAQgEAXgSAOQgTAPgcAAQgkAAgVgVgAEMgHQgJAHgBANIBCAAQgFgbgdAAQgNAAgJAHgABvBnIg0iSIArAAIAjBpIAjhpIAqAAIg1CSgAAFBnIAAiSIAoAAIAACSgAhmBnIAAiSIAlAAIAEAWQANgWAdAAIAHAAIAAAlIgQAAQghAAAAAlIAABIgAktBnIAAjHIBJAAQAvAAAcAcQAdAcAAArQAAAsgdAcQgcAcgvAAgAkCBDIAeAAQAcAAAQgSQAQgRAAgdQAAgcgQgRQgQgSgcAAIgeAAgAoRBnIAAiSIBCAAQA9AAAAAnQAAAZgcAGQAhAEAAAeQAAAqhBAAgAnqBLIAeAAQAXAAAAgQQAAgRgXAAIgeAAgAnqAQIAbAAQAVAAAAgQQAAgPgVAAIgbAAgAAIhBQgHgGAAgKQAAgKAHgGQAHgHAKAAQAKAAAGAHQAHAGAAAKQAAAKgHAGQgGAHgKAAQgKAAgHgHg");
	this.shape.setTransform(52.975,10.475);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,106,21);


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
	this.shape.graphics.f("#FFFFFF").s().p("ABaA3QgUgVAAgiQAAghAVgUQAUgVAjAAQAeAAASAPQATAPAEAbIgqAAQgGgZgXAAQgQABgJAMQgKALAAASQAAATAKALQAJAMAQAAQAYAAAFgYIAqAAQgEAagTAQQgTAPgeAAQgjAAgUgUgAjjBAQgQgLAAgVQAAgYASgLQARgNAhAAIAdAAIAAgHQAAgKgHgFQgHgHgMABQgMAAgIAEQgHAFgBAIIgnAAQACgWASgMQATgNAdAAQAfAAAQANQARAOAAAaIAAAzQAAAJAKAAIAEAAIAAAiIgUAAQgbAAAAgYQgQAaggAAQgZAAgOgLgAjKAdQAAAIAGAFQAGAEAKAAQAPAAAKgJQAJgKAAgPIAAgCIgeAAQgaAAAAATgAFWBJIAAhZIhEBZIgkAAIAAiRIAnAAIAABZIBFhZIAjAAIAACRgAAYBJIgmg5IgXAAIAAA5IgoAAIAAiRIAoAAIAAA3IAXAAIAkg3IAsAAIgvBFIAzBMgAlOBJIAAhvIguAAIAAgiICEAAIAAAiIguAAIAABvg");
	this.shape.setTransform(38.125,7.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,76.3,15);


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
	this.shape.graphics.f("#96EA28").s().p("AsHAoIA9AAQAFAjAlAAQAPAAAKgHQAJgHAAgNQAAgYgjAAIgeAAIAAgxIAbAAQAiAAAAgZQAAgYghAAQgiAAgGAgIg8AAQADgkAagWQAbgXAtAAQAtAAAaASQAZASAAAhQAAAngqAMQAVAFAMAMQAOAQAAAWQAAAigcATQgaASguABQhigBgEhTgALKB5IAAiKIhbCKIg5AAIAAjyIA/AAIAACMIBaiMIA5AAIAADygAHWB5Ig4hfIgVAAIAABfIhBAAIAAhfIgWAAIg3BfIhKAAIBPh+IhLh0IBGAAIA4BeIAVAAIAAheIBBAAIAABeIAVAAIA4heIBGAAIhLB0IBPB+gABqB5IgPguIhUAAIgPAuIhCAAIBWjyIBNAAIBWDygAAWAZIA0AAIgahNgAiYB5Ig6hfIgfAAIAABfIg/AAIAAjyIA/AAIAABeIAeAAIA6heIBIAAIhNB0IBSB+gAmIB5IgPguIhVAAIgPAuIhCAAIBXjyIBMAAIBXDygAncAZIA0AAIgahNg");
	this.shape.setTransform(77.65,12.35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,155.3,24.7);


(lib.logo_drivee = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AmPClIAAlJIMfAAIAAFJg");
	mask.setTransform(40,16.5);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1D1D1B").s().p("AgJBKQgsANgngGQgngGgUgXQgSAFgUAEIgHgjIAdgGQgGgWAGgYQAFgXANgQQARgWAbgEQAbgEASAQQAPAPgBAYQgBAXgOARQgSAVglARQAOAJAYACQAXABAagGQgLgfAHghQAIgkAYgWQAUgVAegCQAdgCASARQAUATgBAdQgCAdgWAYQgXAagoATQAVALAdgFQAZgFAZgRQAYgRAPgYIAeAWQgTAdgcAUQgdATgfAGQgRADgOAAQgrAAgZgcgAAwhBQgPADgMAMQgPAPgFAYQgDAXAHAUQAjgOAWgXQANgPADgPQACgQgJgJQgHgGgJAAIgHABgAhmg4QgLACgIAJQgJALgDAPQgDAOADAOQAdgLANgQQAIgKACgKQABgJgFgGQgFgEgGAAIgGABg");
	this.shape.setTransform(65.675,16.771);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#96EA28").s().p("AhBClQgqAAgdgdQgegdABgpIAAiCQgBgpAegdQAdgdAqgBICDAAQApAAAeAeQAdAdABApIAACCQgBApgdAdQgeAdgpAAg");
	this.shape_1.setTransform(63.35,16.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1E1E1E").s().p("AgVBCIgpiDIAmAAIAYBZIAAAAIAahZIAlAAIgqCDg");
	this.shape_2.setTransform(38.55,16.625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#1E1E1E").s().p("AgSBdIAAiEIAkAAIAACEgAgSg3IAAglIAkAAIAAAlg");
	this.shape_3.setTransform(29.05,13.975);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#1E1E1E").s().p("AgpBDIAAiDIAlAAIAAAUQAEgKAHgHQAJgFAMgBQAHAAAHADIAAAiIgOgBQgOAAgKALQgIAKAAAPIAAA+g");
	this.shape_4.setTransform(21.375,16.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#1E1E1E").s().p("Ag1BJQgTgVAAgdQAAgcATgVQATgUAcAAQANAAANAGQAMAGAEAKIAAhEIAlAAIAAC1IglAAIAAgRQgFAJgMAGQgNAGgMAAQgcAAgTgUgAgZgCQgKAKAAAPQAAAPAKAKQALALAOAAQAQAAAKgLQALgKAAgPQAAgPgLgJQgKgMgQAAQgOAAgLALg");
	this.shape_5.setTransform(7.325,14.35);

	var maskedShapeInstanceList = [this.shape,this.shape_1,this.shape_2,this.shape_3,this.shape_4,this.shape_5];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo_drivee, new cjs.Rectangle(0,0,80,33), null);


(lib.lent_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#96EA28").s().p("Al0TuQpFinj6oTQgYg1gVg4IAAgLIgTgqQg9i5gPi8QgQjCAki6QA0j0Bai/QBujwCpiYQDTi8DhAmQBZAQBKA+IAFAEIhTBPQhkhPiMAkQh2AehmBhQiTCIhcDSQhQC3giDiQgTCqAbCuQAbCxBGCfIADgBQACAUASAXIACACIgEABQBxDrC6CUQEUDcGeAMQFKAJGVh8QD3hLEYiBICmGuQlMBokNAxQkuA8kMAAQkoAAj+hKg");
	this.shape.setTransform(134.8895,133.5655);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,269.8,267.1);


(lib.lent_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#96EA28").s().p("AquL3QhWg+g2hTQg3hWgLhdQgOh4BAhwQAlhBAkgkQAwgxA7gOQAfgIAfAJQAfAJAVAVIguAtQgVgSggAIQgzANgtA+QhbB4AHCBQAFBRArBKQAsBKBOA7QBUA9BvATQBkARBxgSIA/gLQBIgQAqgXQE8h8DykgQD3kkA0lFQAViJgiiAQgmiOhehPIBPhSQA5AyApBIQAnBEATBOQBDEdiWE2Qh/EIj3DgQhiBah0BJQh/BQiAAwQhDAZhAAPIgzAKQhEALg/AAQi1AAiNhdg");
	this.shape.setTransform(89.5254,85.2427);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,179.1,170.5);


(lib.lent_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#96EA28").s().p("AjKCuIiTgPIABgQICbAKQBeAEBCgFQAlgDAggHQBWgRA6gqQBDgxAjhRQAKgZgEgZQgDgagRgOIAvgtQAcAbAFAoQAIA9gjA7QgdAxg2AsQhqBTi5ABIgGABQg6AAhVgJg");
	this.shape.setTransform(34.9662,18.2513);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,70,36.5);


(lib.legal_text = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAcAaIAAgcQAAgHgCgDQgDgEgFABQgGAAgDADQgDAEAAAHIAAAbIgLAAIAAgcQAAgHgCgDQgDgEgGABQgFAAgDADQgEAEABAHIAAAbIgLAAIAAgyIAJAAIACAGQACgDADgBQADgCAGgBQAGAAADADQAEABACAGQADgFAEgCQAFgDAFAAQAGAAAEADQAFABADAGQACAFAAAHIAAAdg");
	this.shape.setTransform(93.1,46.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgSAfQgIgFgFgHQgEgIAAgLQAAgKAEgIQAFgHAIgFQAHgFAKABQAKgBAHAFQAHAFAFAHQAEAIAAAKQAAAGgCAHQgCAFgDAFIACABIACABIAHAAIAAAKIgHAAIgHgBIgEgEIAAAAQgEADgFABQgFABgFAAQgKABgHgFgAgNgVQgFADgCAGQgDAFAAAHQAAAIADAFQACAGAFADQAGAEAGgBIAHgBIAFgDIgBgCIgCgDIgEAAIgFAAIAAgKIAHAAIAFABIAFAEIACACIABgGIABgHQAAgHgCgFQgDgGgFgDQgFgEgGABQgGgBgGAEg");
	this.shape_1.setTransform(85,45.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgdAjIAAhFIAYAAQAKAAAIAEQAIAFAEAHQAFAIAAAKQAAALgFAIQgEAHgIAFQgIAEgKAAgAgRAZIAMAAQAHAAAFgDQAFgDADgGQADgFAAgIQAAgHgDgFQgDgGgFgDQgFgDgHAAIgMAAg");
	this.shape_2.setTransform(77.725,45.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgZAjIAAhFIAbAAQAHAAAGADQAFADADAFQADAFAAAGQAAAHgDAFQgDAEgFADQgGADgHAAIgPAAIAAAZgAgNAAIAOAAQAGAAAEgDQADgDAAgGQAAgFgDgEQgEgDgGAAIgOAAg");
	this.shape_3.setTransform(71.275,45.9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AANAjIAAgcQAAgHgDgDQgDgDgGAAQgGgBgDAFQgEADAAAIIAAAaIgLAAIAAhFIALAAIAAAaIAGgFQAEgCAFgBQAGAAAEADQAFACADAFQADAFAAAHIAAAdg");
	this.shape_4.setTransform(65.225,45.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAQAjIAAgfIgfAAIAAAfIgMAAIAAhFIAMAAIAAAeIAfAAIAAgeIAMAAIAABFg");
	this.shape_5.setTransform(58.875,45.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgVAjIAAhFIArAAIAAAKIggAAIAAAVIAbAAIAAAIIgbAAIAAAeg");
	this.shape_6.setTransform(52.975,45.9);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgVAaIAAgIIAcghIgbAAIAAgKIApAAIAAAIIgcAhIAdAAIAAAKg");
	this.shape_7.setTransform(47.625,46.85);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgMAgQgGgDgDgFQgDgFgBgGIALAAQABADACADIAFAFQADACADAAQAEAAADgCQADgBACgEQADgDAAgFQAAgGgEgEQgEgDgHAAIgDAAQgDABgDABQgCACgCADIgKAAIACgnIArAAIAAAJIghAAIgBATQADgDAEgBIAHgBQAHAAAFADQAGADADAFQADAEAAAHQAAAIgEAFQgDAGgGADQgGACgHAAQgHAAgFgDg");
	this.shape_8.setTransform(42.325,45.925);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAOAjIgOgyIgNAyIgOAAIgUhFIAMAAIAPA3IAQg3IAKAAIAPA3IAPg3IAMAAIgUBFg");
	this.shape_9.setTransform(34.525,45.9);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgYAjIAAgJIAagXQAFgDADgDQADgEAAgFQAAgGgEgEQgDgDgGAAQgGAAgDAEQgDAEAAAGIAAABIgLAAIAAgBQAAgHADgFQACgFAGgDQAFgDAHAAQAHAAAGACQAGADADAFQACAFAAAGIgBAJQgCAEgEADIgIAHIgRAQIAhAAIAAAJg");
	this.shape_10.setTransform(26.9,45.875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgEAXQAAAAgBgBQAAAAAAgBQAAAAgBgBQAAgBAAgBQAAgDACgBQABgBAAAAQABgBAAAAQABAAAAAAQABgBAAAAQADABACACQACABAAADQAAABAAABQAAABgBAAQAAABAAAAQgBABAAAAQgCACgDAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAgAgEgMQgCgCAAgDQAAgDACgCQABgBAAAAQABAAAAAAQABgBAAAAQABAAAAAAQADAAACACQACACAAADQAAADgCACQgCACgDAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_11.setTransform(20.525,46.95);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgNAgQgGgDgDgGQgDgGAAgIQAAgIADgFQADgGAGgDQAFgDAHAAQAFAAAEACQAEACADAEIAAgaIALAAIAABFIgKAAIgBgIQgCAEgFACQgEACgFAAQgHAAgFgDgAgHgFQgDACgCADQgCAEAAAFQAAAIAEAEQAEAFAGAAQAFAAADgCIAFgGQACgEAAgFQAAgHgEgEQgEgFgHAAQgDAAgEACg");
	this.shape_12.setTransform(16.275,45.925);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgEAkIAAgyIAJAAIAAAygAgEgXQgCgCAAgDQAAgBAAgBQABAAAAgBQAAAAAAgBQABAAAAgBQACgCACAAQABAAAAAAQABAAABABQAAAAABAAQAAABABAAQAAABABAAQAAABAAAAQABABAAAAQAAABAAABQAAADgCACQgBAAAAAAQgBABAAAAQgBAAgBAAQAAAAgBAAQgCAAgCgBg");
	this.shape_13.setTransform(12.275,45.825);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgNAaIAAgzIAJAAIABAIQACgDADgDQAEgCAGAAIACAAIAAAKIgEAAQgGAAgCADQgCACgBADQgCAEAAADIAAAag");
	this.shape_14.setTransform(9.65,46.85);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAHAAAGADQAGADADAFQADAGAAAHIAAABIAAACIgmAAIAAABQAAAHAEAEQAEADAFABQAGgBADgCQADgCACgEIAKAAQgBAFgDAEQgDAEgEACQgGACgGAAQgHAAgGgDgAAOgEQgBgGgEgDQgDgDgGAAQgCAAgDABIgFAEQgCADAAAEIAaAAIAAAAg");
	this.shape_15.setTransform(4.85,46.825);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgEAFQAAgBgBAAQAAgBAAAAQgBgBAAAAQAAgBAAgBQAAgCACgCQABAAAAgBQABAAAAAAQABAAAAgBQABAAAAAAQADAAACACQACACAAACQAAABAAABQAAAAgBABQAAAAAAABQgBAAAAABQgCACgDAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_16.setTransform(230.175,39.275);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgPAZQgFgCgCgEQgDgDABgFQgBgIAGgDQAFgEALAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACgBADIgKAAQABgHAGgFQAGgEAJAAQAJAAAGAFQAFAEABAKIAAATIABADIACAAIACAAIAAAKIgFAAQgGAAgCgCQgCgDAAgDQgDAEgDACQgEACgFAAQgHAAgDgBgAgLAFQgCACAAAEQAAADACACQACACAFAAQAFAAAEgEQAEgDAAgGIAAgCIgNAAQgEAAgDACg");
	this.shape_17.setTransform(226.45,37.325);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AAUAZIAAgiIgQAiIgIAAIgPgiIAAAiIgKAAIAAgxIAMAAIARAlIASglIAMAAIAAAxg");
	this.shape_18.setTransform(220,37.35);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgQAZQgEgCgCgEQgCgDgBgFQABgIAFgDQAGgEAKAAIAMAAIAAgDQAAgEgDgDQgCgCgFAAQgFAAgDACQgDACAAADIgLAAQABgHAFgFQAHgEAKAAQAJAAAFAFQAGAEAAAKIAAATIAAADIADAAIADAAIAAAKIgHAAQgEAAgDgCQgCgDAAgDQgDAEgEACQgDACgGAAQgFAAgFgBgAgLAFQgDACAAAEQAAADADACQADACAEAAQAFAAAFgEQADgDAAgGIAAgCIgMAAQgGAAgCACg");
	this.shape_19.setTransform(213.8,37.325);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AAOAZIAAgoIgTAAIAAAPQAAAJgBAGQgCAGgEACQgDACgFAAIgEAAIAAgJIACAAQABAAAAAAQABAAAAAAQABgBAAAAQABAAAAgBIADgEIAAgKIAAgYIAoAAIAAAxg");
	this.shape_20.setTransform(207.875,37.35);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AALAZIgOgVIgKAAIAAAVIgKAAIAAgxIAKAAIAAAUIAKAAIAOgUIAMAAIgSAXIATAag");
	this.shape_21.setTransform(202.925,37.35);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgMAXQgGgDgDgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAIAAAFADQAGADADAFQADAGAAAHIAAABIAAACIgmAAIAAABQAAAHAEAEQAEADAGABQAFgBADgCQADgCABgEIALAAQgBAFgDAEQgDAEgEACQgFACgHAAQgHAAgGgDgAAOgEQgBgGgDgDQgEgDgGAAQgCAAgDABIgFAEQgCADAAAEIAaAAIAAAAg");
	this.shape_22.setTransform(197.1,37.325);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgZAjIAAhFIAbAAQAHAAAGADQAFADADAEQADAGAAAHQAAAGgDAFQgDAEgFADQgGACgHAAIgPAAIAAAagAgNAAIAOAAQAGAAAEgCQADgEAAgFQAAgHgDgCQgEgEgGAAIgOAAg");
	this.shape_23.setTransform(191.425,36.4);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgEAFQAAgBgBAAQAAgBAAAAQAAgBgBAAQAAgBAAgBQAAgCACgCQABAAAAgBQABAAAAAAQABAAAAgBQABAAAAAAQADAAACACQACACAAACQAAABAAABQAAAAgBABQAAAAAAABQgBAAAAABQgCACgDAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_24.setTransform(184.525,39.275);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AAHAjIAAgQIgjAAIAAgKIAhgrIANAAIAAArIALAAIAAAKIgLAAIAAAQgAgQAJIAXAAIAAgfg");
	this.shape_25.setTransform(180.425,36.4);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgLAhQgFgEgDgEQgDgGgCgGQgBgFAAgHQAAgLADgIQADgIAGgFQAHgEAHAAQAHABAFACQAFACADAEQADAFABAGIgLAAQgBgFgDgDQgEgDgFAAQgFAAgEADQgDAEgCAFQgCAFAAAIIAAABIAAAAIABAAQACgFAFgDQAEgCAGAAQAHAAAFACQAFAEADAEQADAFAAAHQAAAHgDAGQgDAEgGAEQgFADgIAAQgGAAgGgDgAgIABQgEAEAAAHQAAAGAEAEQAEAFAFAAQAHAAADgFQAEgEAAgGQAAgHgEgEQgDgCgHAAQgFAAgEACg");
	this.shape_26.setTransform(174.475,36.4);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgNAhQgGgCgDgGQgDgFAAgHIALAAQAAAEACADQACADAEACQADABAEABQAEgBADgBIAFgEQABgCAAgEQABgFgEgDQgEgDgHAAIgGAAIAAgIIAGAAQAGgBAEgDQADgCAAgFQAAgEgCgBQgBgDgEgBQgCgBgEgBQgFABgDADQgFADAAAFIgKAAQAAgGACgFQAEgEAFgDQAGgCAGgBQAMAAAGAGQAGAEAAAJQAAAGgDAEQgDAFgGABIAHABQADACACAEQACADAAAGQAAAFgDAFQgDAFgGACQgGACgIABQgHgBgGgCg");
	this.shape_27.setTransform(168.5,36.4);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgSAjIAfg8IglAAIAAgJIAxAAIAAAIIggA9g");
	this.shape_28.setTransform(163.1,36.4);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgMAgQgGgDgDgFQgDgFgBgGIALAAQABADACADIAFAFQADACADAAQAEAAADgCQADgBACgEQADgDAAgFQAAgGgEgEQgEgDgHAAIgDAAQgDABgDABQgCACgCADIgKAAIACgnIArAAIAAAJIghAAIgBATQADgDAEgBIAHgBQAHAAAFADQAGADADAFQADAEAAAHQAAAIgEAFQgDAGgGADQgGACgHAAQgHAAgFgDg");
	this.shape_29.setTransform(157.625,36.425);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgNAfQgHgEgDgHQgEgIAAgLIAAgBQAAgLAEgHQADgIAHgFQAGgEAHAAQAIAAAGAEQAGAFAEAIQADAHAAALIAAABQAAALgDAIQgEAHgGAEQgGAFgIAAQgHAAgGgFgAgLgSQgFAGABAMIAAABQgBAMAFAGQAEAHAHAAQAHAAAFgHQAFgGgBgMIAAgBQABgMgFgGQgFgHgHAAQgHAAgEAHg");
	this.shape_30.setTransform(151.55,36.4);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgTAjIAgg8IglAAIAAgJIAxAAIAAAIIggA9g");
	this.shape_31.setTransform(145.8,36.4);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AAHAjIAAgQIgjAAIAAgKIAhgrIANAAIAAArIALAAIAAAKIgLAAIAAAQgAgQAJIAXAAIAAgfg");
	this.shape_32.setTransform(140.225,36.4);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AAHAjIAAgQIgjAAIAAgKIAhgrIANAAIAAArIALAAIAAAKIgLAAIAAAQgAgQAJIAXAAIAAgfg");
	this.shape_33.setTransform(134.275,36.4);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AACAjIAAgvIgCABIgBAAIgLAAIAAgJIALAAQAAAAABgBQAAAAAAAAQAAAAABgBQAAAAAAgBIABgEIAAgHIAMAAIAABFg");
	this.shape_34.setTransform(129.3,36.4);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgLAhQgFgEgDgEQgDgGgCgGQgBgFAAgHQAAgLADgIQADgIAGgFQAHgEAHAAQAHABAFACQAFACADAEQADAFABAGIgLAAQgBgFgDgDQgEgDgFAAQgFAAgEADQgDAEgCAFQgCAFAAAIIAAABIAAAAIABAAQACgFAFgDQAEgCAGAAQAHAAAFACQAFAEADAEQADAFAAAHQAAAHgDAGQgDAEgGAEQgFADgIAAQgGAAgGgDgAgIABQgEAEAAAHQAAAGAEAEQAEAFAFAAQAHAAADgFQAEgEAAgGQAAgHgEgEQgDgCgHAAQgFAAgEACg");
	this.shape_35.setTransform(124.925,36.4);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AADAjIAAgvIgCABIgCAAIgMAAIAAgJIALAAQABAAABgBQAAAAAAAAQAAAAABgBQAAAAABgBIABgEIAAgHIAKAAIAABFg");
	this.shape_36.setTransform(119.9,36.4);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AACAjIAAgvIgCABIgBAAIgMAAIAAgJIAMAAQAAAAABgBQAAAAAAAAQAAAAABgBQAAAAAAgBIABgEIAAgHIALAAIAABFg");
	this.shape_37.setTransform(116.5,36.4);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AAQAjIAAgfIgfAAIAAAfIgMAAIAAhFIAMAAIAAAdIAfAAIAAgdIAMAAIAABFg");
	this.shape_38.setTransform(109.125,36.4);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgZAjIAAhFIAbAAQAHAAAGADQAFADADAEQADAGAAAHQAAAGgDAFQgDAEgFADQgGACgHAAIgPAAIAAAagAgNAAIAOAAQAGAAAEgCQADgEAAgFQAAgHgDgCQgEgEgGAAIgOAAg");
	this.shape_39.setTransform(102.875,36.4);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgUAjIAAhFIApAAIAAAKIgeAAIAAA7g");
	this.shape_40.setTransform(97.35,36.4);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFFF").s().p("AgRAfQgHgEgFgJQgDgIgBgKQABgKADgHQAFgJAHgEQAIgEAJgBQAKABAIAEQAHAEAFAJQAEAHAAAKQAAAKgEAIQgFAJgHAEQgIAEgKABQgJgBgIgEgAgLgVQgEADgDAGQgDAFAAAHQAAAHADAGQADAGAEADQAFADAGABQAHgBAFgDQAFgDADgGQADgGAAgHQAAgHgDgFQgDgGgFgDQgFgDgHgBQgGABgFADg");
	this.shape_41.setTransform(90.8,36.4);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFFF").s().p("AgHAHIAFgBQABAAAAAAQABAAAAgBQAAAAAAgBQAAAAAAAAIABgEIAAAAIAAAAIgBAAIgCAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAAAgBQgBAAAAgBQAAAAgBgBQAAAAAAgBQAAgBAAAAQAAgEACgCQACgBADAAQAEAAACADQADADAAAFQgBAGgEAEQgEAFgHAAg");
	this.shape_42.setTransform(83.35,39.95);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFFF").s().p("AAHAjIAAgQIgjAAIAAgKIAhgrIANAAIAAArIALAAIAAAKIgLAAIAAAQgAgQAJIAXAAIAAgfg");
	this.shape_43.setTransform(79.275,36.4);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFFFFF").s().p("AgNAfQgHgEgDgHQgDgIgBgLIAAgBQABgLADgHQADgIAHgFQAGgEAHAAQAIAAAHAEQAFAFAEAIQAEAHgBALIAAABQABALgEAIQgEAHgFAEQgHAFgIAAQgHAAgGgFgAgLgSQgFAGAAAMIAAABQAAAMAFAGQAFAHAGAAQAHAAAFgHQAEgGAAgMIAAgBQAAgMgEgGQgFgHgHAAQgGAAgFAHg");
	this.shape_44.setTransform(73.15,36.4);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#FFFFFF").s().p("AgNAhQgGgCgDgFQgDgEAAgGQAAgFACgDQACgEADgCQADgCAEAAQgEgBgCgCIgFgFQgBgEAAgEQAAgGADgEQADgEAFgCQAFgCAHgBQAIABAFACQAFACADAEQADAEAAAGQAAAEgBAEQgCACgDACQgCADgEABIAHABIAFAHQACADAAAFQAAAGgDAEQgDAFgGACQgGACgIABQgHgBgGgCgAgKAHQgEADAAAGQAAAEAEAEQAEADAGAAQAHAAAEgDQAEgEAAgEQAAgGgEgDQgEgEgHAAQgGAAgEAEgAgJgXQgDADAAAEQAAAFADADQAEADAFgBQAGABAEgDQADgDAAgFQAAgEgDgDQgEgDgGAAQgFAAgEADg");
	this.shape_45.setTransform(67.025,36.4);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFFFF").s().p("AgNAhQgGgCgDgFQgDgEAAgGQAAgFACgDQACgEADgCQADgCAEAAQgEgBgCgCIgFgFQgBgEAAgEQAAgGADgEQADgEAFgCQAFgCAHgBQAIABAFACQAFACADAEQADAEAAAGQAAAEgBAEQgCACgDACQgCADgEABIAHABIAFAHQACADAAAFQAAAGgDAEQgDAFgGACQgGACgIABQgHgBgGgCgAgKAHQgEADAAAGQAAAEAEAEQAEADAGAAQAHAAAEgDQAEgEAAgEQAAgGgEgDQgEgEgHAAQgGAAgEAEgAgJgXQgDADAAAEQAAAFADADQAEADAFgBQAGABAEgDQADgDAAgFQAAgEgDgDQgEgDgGAAQgFAAgEADg");
	this.shape_46.setTransform(61.075,36.4);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFFFFF").s().p("AgOAfQgGgEgDgHQgDgIAAgLIAAgBQAAgLADgHQADgIAGgFQAHgEAHAAQAIAAAHAEQAFAFAEAIQADAHAAALIAAABQAAALgDAIQgEAHgFAEQgHAFgIAAQgHAAgHgFgAgLgSQgEAGgBAMIAAABQABAMAEAGQAFAHAGAAQAIAAAEgHQAEgGABgMIAAgBQgBgMgEgGQgEgHgIAAQgGAAgFAHg");
	this.shape_47.setTransform(54.95,36.4);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FFFFFF").s().p("AgMAhQgHgCgCgGQgEgFAAgHIALAAQAAAEACADQACADADACQAEABADABQAEgBAEgBIAFgEQABgCABgEQgBgFgDgDQgEgDgHAAIgFAAIAAgIIAFAAQAGgBADgDQAEgCAAgFQAAgEgBgBQgDgDgDgBQgCgBgEgBQgFABgEADQgDADAAAFIgLAAQAAgGADgFQADgEAGgDQAFgCAGgBQALAAAHAGQAGAEAAAJQAAAGgDAEQgDAFgFABIAGABQADACACAEQACADAAAGQAAAFgDAFQgDAFgGACQgGACgIABQgHgBgFgCg");
	this.shape_48.setTransform(48.85,36.4);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFFFFF").s().p("AgMAgQgGgDgDgFQgDgFgBgGIALAAQABADACADIAFAFQADACADAAQAEAAADgCQADgBACgEQADgDAAgFQAAgGgEgEQgEgDgHAAIgDAAQgDABgDABQgCACgCADIgKAAIACgnIArAAIAAAJIghAAIgBATQADgDAEgBIAHgBQAHAAAFADQAGADADAFQADAEAAAHQAAAIgEAFQgDAGgGADQgGACgHAAQgHAAgFgDg");
	this.shape_49.setTransform(43.175,36.425);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFFFFF").s().p("AgNAhQgFgCgEgGQgDgFAAgHIALAAQAAAEACADQACADADACQAEABADABQAEgBAEgBIAFgEQACgCAAgEQAAgFgEgDQgEgDgHAAIgGAAIAAgIIAGAAQAGgBAEgDQADgCAAgFQAAgEgCgBQgBgDgDgBQgDgBgEgBQgFABgDADQgEADgBAFIgLAAQAAgGAEgFQADgEAGgDQAFgCAGgBQAMAAAGAGQAGAEABAJQgBAGgDAEQgDAFgGABIAHABQADACACAEQACADAAAGQAAAFgDAFQgEAFgFACQgGACgIABQgHgBgGgCg");
	this.shape_50.setTransform(37.3,36.4);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFFFFF").s().p("AAHAjIAAgQIgjAAIAAgKIAhgrIANAAIAAArIALAAIAAAKIgLAAIAAAQgAgQAJIAXAAIAAgfg");
	this.shape_51.setTransform(31.525,36.4);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FFFFFF").s().p("AADAjIAAgvIgCABIgCAAIgMAAIAAgJIALAAQABAAABgBQAAAAAAAAQAAAAABgBQAAAAABgBIABgEIAAgHIAKAAIAABFg");
	this.shape_52.setTransform(26.55,36.4);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFFFFF").s().p("AAQAjIAAgfIgfAAIAAAfIgMAAIAAhFIAMAAIAAAdIAfAAIAAgdIAMAAIAABFg");
	this.shape_53.setTransform(19.175,36.4);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FFFFFF").s().p("AAQAjIAAgfIgfAAIAAAfIgMAAIAAhFIAMAAIAAAdIAfAAIAAgdIAMAAIAABFg");
	this.shape_54.setTransform(12.325,36.4);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FFFFFF").s().p("AARAjIAAgyIgiAyIgKAAIAAhFIALAAIAAAyIAhgyIALAAIAABFg");
	this.shape_55.setTransform(5.45,36.4);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FFFFFF").s().p("AgHAIIAFgBQABgBAAAAQABAAAAgBQAAAAAAgBQAAAAAAgBIABgDIAAAAIAAAAIgBAAIgCAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAgBAAAAQgBAAAAgBQAAAAgBgBQAAAAAAgBQAAgBAAgBQAAgCACgCQACgDADAAQAEAAACAEQADADAAAFQgBAHgEAEQgEADgHAAg");
	this.shape_56.setTransform(226,30.45);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFFFF").s().p("AgBAaIAPgaIgPgZIAKAAIAPAZIgPAagAgXAaIAOgaIgOgZIAKAAIAPAZIgPAag");
	this.shape_57.setTransform(222.2,27.85);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FFFFFF").s().p("AAHAjIAAgQIgjAAIAAgKIAhgrIANAAIAAArIALAAIAAAKIgLAAIAAAQgAgQAJIAXAAIAAgfg");
	this.shape_58.setTransform(216.475,26.9);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFFFF").s().p("AADAjIAAgvIgCAAIgCABIgMAAIAAgJIALAAQABgBABAAQAAAAAAAAQAAAAABgBQAAAAABAAIABgFIAAgHIAKAAIAABFg");
	this.shape_59.setTransform(211.5,26.9);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFFFFF").s().p("AAQAjIAAgeIgfAAIAAAeIgMAAIAAhFIAMAAIAAAeIAfAAIAAgeIAMAAIAABFg");
	this.shape_60.setTransform(206.675,26.9);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFFFFF").s().p("AAQAjIAAgyIggAyIgLAAIAAhFIAMAAIAAAyIAggyIALAAIAABFg");
	this.shape_61.setTransform(199.8,26.9);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#FFFFFF").s().p("AAOAaIgPgaIAPgZIALAAIgQAZIAQAagAgIAaIgQgaIAQgZIAKAAIgPAZIAPAag");
	this.shape_62.setTransform(193.625,27.85);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFFFFF").s().p("AgRAfQgHgEgEgJQgFgHAAgLQAAgJAFgJQAEgHAHgFQAIgFAJAAQAKAAAIAFQAIAFAEAHQAEAJAAAJQAAALgEAHQgEAJgIAEQgIAFgKgBQgJABgIgFgAgKgVQgFADgDAGQgDAFAAAHQAAAHADAGQADAGAFADQAEAEAGgBQAHABAFgEQAFgDACgGQADgGABgHQgBgHgDgFQgCgGgFgDQgFgDgHAAQgGAAgEADg");
	this.shape_63.setTransform(184.55,26.9);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FFFFFF").s().p("AgRAfQgHgEgEgJQgEgHgBgLQABgJAEgJQAEgHAHgFQAIgFAJAAQAKAAAIAFQAHAFAFAHQAEAJAAAJQAAALgEAHQgFAJgHAEQgIAFgKgBQgJABgIgFgAgKgVQgFADgDAGQgDAFAAAHQAAAHADAGQADAGAFADQAEAEAGgBQAHABAFgEQAFgDACgGQAEgGAAgHQAAgHgEgFQgCgGgFgDQgFgDgHAAQgGAAgEADg");
	this.shape_64.setTransform(177,26.9);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#FFFFFF").s().p("AgRAfQgHgEgEgJQgEgHgBgLQABgJAEgJQAEgHAHgFQAIgFAJAAQALAAAHAFQAHAFAFAHQAEAJAAAJQAAALgEAHQgFAJgHAEQgHAFgLgBQgJABgIgFgAgKgVQgFADgDAGQgDAFAAAHQAAAHADAGQADAGAFADQAEAEAGgBQAHABAFgEQAFgDACgGQAEgGAAgHQAAgHgEgFQgCgGgFgDQgFgDgHAAQgGAAgEADg");
	this.shape_65.setTransform(169.45,26.9);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FFFFFF").s().p("AgEAFQAAgBgBAAQAAgBAAAAQAAgBgBAAQAAgBAAgBQAAgCACgCQABAAAAgBQABAAAAAAQABgBAAAAQABAAAAAAQADAAACACQACACAAACQAAABAAABQAAAAgBABQAAAAAAABQgBAAAAABQgCACgDAAQAAAAgBAAQAAgBgBAAQAAAAgBAAQAAgBgBAAg");
	this.shape_66.setTransform(162.025,29.775);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FFFFFF").s().p("AANAaIAAgjIgbAjIgJAAIAAgzIALAAIAAAjIAagjIAKAAIAAAzg");
	this.shape_67.setTransform(158.025,27.85);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FFFFFF").s().p("AAUAaIAAgiIgQAiIgHAAIgRgiIAAAiIgKAAIAAgzIANAAIARAmIARgmIANAAIABAzg");
	this.shape_68.setTransform(151.55,27.85);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#FFFFFF").s().p("AgPAZQgFgCgCgEQgCgDAAgFQgBgIAGgDQAFgEALAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACgBADIgKAAQABgHAGgFQAGgEAJAAQAJAAAGAFQAFAEABAKIAAATIABADIACAAIACAAIAAAKIgFAAQgGAAgBgCQgDgDAAgDQgDAEgDACQgEACgFAAQgHAAgDgBgAgLAFQgDACABAEQgBADADACQADACAEAAQAGAAADgEQAEgDAAgGIAAgCIgNAAQgEAAgDACg");
	this.shape_69.setTransform(145.35,27.825);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FFFFFF").s().p("AgZAkIAAhGIAJAAIACAHQACgDAEgCQAEgCAFgBQAHAAAGAEQAFACADAHQAEAFAAAIQAAAJgEAEQgDAGgFADQgGADgHAAQgEAAgFgCQgEgCgCgDIAAAbgAgKgVQgEAEAAAIQAAAFACAEQABADAEACQADACAEAAQAEAAAEgCIAFgFQACgDAAgGQAAgHgEgFQgFgFgGABQgGgBgEAFg");
	this.shape_70.setTransform(139.525,28.8);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAHAAAGADQAGADADAFQADAGAAAHIAAABIAAACIgmAAIAAABQAAAHAEAEQAEADAFABQAGgBADgCQADgCACgEIAKAAQgBAFgDAEQgDAEgEACQgGACgGAAQgHAAgGgDgAAOgEQgBgGgEgDQgDgDgGAAQgCAAgDABIgFAEQgCADAAAEIAaAAIAAAAg");
	this.shape_71.setTransform(133.55,27.825);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#FFFFFF").s().p("AAMAaIAAgWIgYAAIAAAWIgLAAIAAgzIALAAIAAAVIAYAAIAAgVIAMAAIAAAzg");
	this.shape_72.setTransform(127.85,27.85);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FFFFFF").s().p("AgEAaIAAgpIgSAAIAAgKIAtAAIAAAKIgSAAIAAApg");
	this.shape_73.setTransform(122.575,27.85);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#FFFFFF").s().p("AgZAkIAAhGIAJAAIACAHQACgDAEgCQAEgCAFgBQAHAAAGAEQAFACADAHQAEAFAAAIQAAAJgEAEQgDAGgFADQgGADgHAAQgEAAgFgCQgEgCgCgDIAAAbgAgKgVQgEAEAAAIQAAAFACAEQABADAEACQADACAEAAQAEAAAEgCIAFgFQACgDAAgGQAAgHgEgFQgFgFgGABQgGgBgEAFg");
	this.shape_74.setTransform(117.275,28.8);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FFFFFF").s().p("AgQAZQgEgCgCgEQgCgDgBgFQABgIAFgDQAGgEAKAAIAMAAIAAgDQAAgEgDgDQgCgCgFAAQgFAAgDACQgDACgBADIgKAAQABgHAFgFQAGgEALAAQAJAAAFAFQAFAEABAKIAAATIAAADIADAAIADAAIAAAKIgHAAQgFAAgCgCQgCgDAAgDQgDAEgEACQgDACgGAAQgGAAgEgBgAgLAFQgDACAAAEQAAADADACQADACAEAAQAFAAAFgEQADgDAAgGIAAgCIgNAAQgFAAgCACg");
	this.shape_75.setTransform(111.55,27.825);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#FFFFFF").s().p("AAMAaIAAgpIgYAAIAAApIgKAAIAAgzIAtAAIAAAzg");
	this.shape_76.setTransform(105.85,27.85);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FFFFFF").s().p("AAMAaIAAgRIgLAAIgLARIgMAAIANgTQgGgCgDgEQgDgDAAgGQAAgIAGgEQAFgEAKgBIAXAAIAAAzgAgHgOQgDADAAADQAAAFADACQADABAEAAIAMAAIAAgQIgMAAQgEAAgDACg");
	this.shape_77.setTransform(97.675,27.85);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgDgGAAgIQAAgHADgGQAEgGAFgDQAHgDAGAAQAKAAAGAFQAGAFABAJIgLAAQgBgFgDgCQgDgDgFAAQgFAAgEAFQgFAFAAAGQAAAIAFAEQAEAFAFAAQAFAAADgCQADgDABgFIALAAQgBAJgGAFQgGAFgKAAQgHAAgGgDg");
	this.shape_78.setTransform(92.45,27.825);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#FFFFFF").s().p("AgEAaIAAgpIgSAAIAAgKIAtAAIAAAKIgSAAIAAApg");
	this.shape_79.setTransform(87.275,27.85);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#FFFFFF").s().p("AgGAUQgHgGgBgKIgLAAIAAAWIgKAAIAAgzIAKAAIAAAVIALAAQACgJAGgGQAGgGAKAAQAIAAAGADQAGADADAGQADAGAAAHQAAAIgDAFQgDAHgGADQgGADgIAAQgKAAgGgGgAAAgLQgDAEAAAHQAAAFACAEQABAEADACQADACAEABQAFgBADgCQAEgCABgEQACgEAAgFQAAgHgEgEQgEgGgHABQgGgBgEAGg");
	this.shape_80.setTransform(80.925,27.85);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#FFFFFF").s().p("AgPAZQgFgCgCgEQgCgDAAgFQgBgIAGgDQAGgEAKAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACAAADIgLAAQABgHAFgFQAGgEAKAAQAKAAAFAFQAGAEAAAKIAAATIABADIACAAIACAAIAAAKIgFAAQgGAAgBgCQgDgDAAgDQgCAEgEACQgEACgFAAQgHAAgDgBgAgLAFQgDACABAEQgBADADACQADACAEAAQAGAAADgEQAEgDAAgGIAAgCIgMAAQgFAAgDACg");
	this.shape_81.setTransform(74.15,27.825);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#FFFFFF").s().p("AgVAaIAAgzIAVAAQAKABAFADQAFAEAAAGQAAAFgCACQgDAEgEAAQAFAAADACQADADAAAGQAAAHgFAEQgGADgLABgAgKASIALAAQAFAAADgCQACgCAAgEQAAgDgCgBQgDgDgFAAIgLAAgAgKgEIAKAAQAFAAACgBQACgCAAgDQAAgDgCgCQgCgBgFAAIgKAAg");
	this.shape_82.setTransform(68.8,27.85);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#FFFFFF").s().p("AAUAaIAAgzIALAAIAAAzgAgeAaIAAgzIALAAIAAAQIAMAAQAIAAAGAFQAFAEAAAIQAAAIgFAFQgGAEgIABgAgTARIAKAAQAFAAADgCQACgDAAgEQAAgEgCgDQgDgBgFAAIgKAAg");
	this.shape_83.setTransform(62.475,27.85);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#FFFFFF").s().p("AgQAWQgFgFgBgIIALAAQABAFACACQADACAFAAIAJgCQADgCAAgDQAAgEgCgBQgDgCgEAAIgHAAIAAgHIAGAAQAEAAADgCQACgCAAgDQAAgDgDgCQgDgCgFAAQgEAAgDADQgDACAAAEIgLAAQAAgIAGgEQAGgFAJAAQALAAAFAEQAGAEAAAGQAAAFgDADQgCADgFAAQAFAAADADQADADAAAFQAAAHgGAEQgGAEgLAAQgLAAgFgEg");
	this.shape_84.setTransform(56.225,27.825);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#FFFFFF").s().p("AgPAZQgFgCgCgEQgDgDABgFQAAgIAFgDQAFgEALAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACgBADIgKAAQABgHAGgFQAFgEALAAQAIAAAGAFQAFAEABAKIAAATIAAADIADAAIADAAIAAAKIgGAAQgFAAgDgCQgCgDAAgDQgDAEgEACQgDACgGAAQgFAAgEgBgAgLAFQgCACgBAEQABADACACQACACAFAAQAFAAAEgEQAEgDAAgGIAAgCIgNAAQgEAAgDACg");
	this.shape_85.setTransform(51.05,27.825);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#FFFFFF").s().p("AALAaIgOgWIgKAAIAAAWIgKAAIAAgzIAKAAIAAAVIAKAAIAOgVIAMAAIgSAZIATAag");
	this.shape_86.setTransform(45.725,27.85);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#FFFFFF").s().p("AgMAXQgHgDgDgGQgDgGAAgIQAAgHADgGQADgFAHgEQAFgDAHAAQAIAAAGADQAFAEAEAFQADAGAAAHQAAAIgDAGQgEAGgFADQgGADgIAAQgHAAgFgDgAgHgOQgEADgBADQgCAEAAAEQAAAFACAEQABAEAEACQADACAEAAQAEAAAEgCQADgCACgEQACgEAAgFQAAgEgCgEQgCgDgDgDQgEgCgEAAQgEAAgDACg");
	this.shape_87.setTransform(39.85,27.825);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#FFFFFF").s().p("AANAaIAAgjIgbAjIgJAAIAAgzIALAAIAAAjIAagjIAKAAIAAAzg");
	this.shape_88.setTransform(31.475,27.85);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#FFFFFF").s().p("AgQAaIAAgzIAhAAIAAAKIgWAAIAAApg");
	this.shape_89.setTransform(26.75,27.85);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#FFFFFF").s().p("AgVAjIAAgJIAIAAIAEgBIACgEIACgFIgUgzIAMAAIANAmIAOgmIAMAAIgYA7IgCAGIgDAFIgGAAg");
	this.shape_90.setTransform(21.925,28.85);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#FFFFFF").s().p("AAOAaIAAgpIgTAAIAAAPQAAAKgBAFQgCAGgEACQgDACgFABIgEAAIAAgKIACAAQABAAAAAAQABAAAAAAQABgBAAAAQABAAAAAAIADgGIAAgJIAAgZIAoAAIAAAzg");
	this.shape_91.setTransform(16.325,27.85);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#FFFFFF").s().p("AgLAXQgHgDgCgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAKAAAGAFQAGAFABAJIgKAAQgCgFgDgCQgDgDgFAAQgFAAgFAFQgDAFAAAGQAAAIADAEQAFAFAFAAQAFAAADgCQADgDABgFIALAAQgBAJgGAFQgGAFgKAAQgHAAgFgDg");
	this.shape_92.setTransform(11.05,27.825);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#FFFFFF").s().p("AgVAjIAAgKIAGAAQAEAAADgBQACgCABgDIACgEIgbgxIANAAIATAlIARglIAMAAIgaA4IgFAIIgFAEIgHABg");
	this.shape_93.setTransform(5.125,26.9);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#FFFFFF").s().p("AgEAFQAAgBgBAAQAAgBAAAAQgBgBAAAAQAAgBAAgBQAAgCACgCQABAAAAgBQABAAAAAAQABAAAAgBQABAAAAAAQADAAACACQACACAAACQAAABAAABQgBAAAAABQAAAAAAABQgBAAAAABQgCACgDAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_94.setTransform(240.475,20.275);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#FFFFFF").s().p("AAUAZIAAgiIgQAiIgIAAIgQgiIAAAiIgKAAIAAgxIAOAAIAQAlIARglIANAAIABAxg");
	this.shape_95.setTransform(235.8,18.35);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#FFFFFF").s().p("AgMAXQgHgDgDgGQgDgGAAgIQAAgHADgGQADgFAHgEQAFgDAHAAQAIAAAGADQAFAEAEAFQADAGAAAHQAAAIgDAGQgEAGgFADQgGADgIAAQgHAAgFgDgAgHgOQgEADgBADQgCAEAAAEQAAAFACAEQABAEAEACQADACAEAAQAEAAAEgCQADgCACgEQACgEAAgFQAAgEgCgEQgCgDgDgDQgEgCgEAAQgEAAgDACg");
	this.shape_96.setTransform(229.3,18.325);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#FFFFFF").s().p("AALAZIgOgUIgKAAIAAAUIgKAAIAAgxIAKAAIAAAUIAKAAIAOgUIAMAAIgSAXIATAag");
	this.shape_97.setTransform(223.925,18.35);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#FFFFFF").s().p("AANAZIAAgiIgbAiIgJAAIAAgxIALAAIAAAiIAagiIAKAAIAAAxg");
	this.shape_98.setTransform(218.075,18.35);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#FFFFFF").s().p("AALAZIAAgTQgCACgEAAIgGABQgKABgFgFQgFgEAAgKIAAgPIALAAIAAANQAAAHACACQADACAGAAIAFAAIAFgCIAAgWIALAAIAAAxg");
	this.shape_99.setTransform(212.425,18.35);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#FFFFFF").s().p("AgQAWQgFgFgBgIIALAAQABAFACACQADACAFAAIAJgCQADgCAAgDQAAgEgCgBQgDgCgEAAIgHAAIAAgHIAGAAQAEAAADgCQACgCAAgDQAAgDgDgCQgDgCgFAAQgEAAgDADQgDACAAAEIgLAAQAAgIAGgEQAGgFAJAAQALAAAFAEQAGAEAAAGQAAAFgDADQgCADgFAAQAFAAADADQADADAAAFQAAAHgGAEQgGAEgLAAQgLAAgFgEg");
	this.shape_100.setTransform(207.275,18.325);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#FFFFFF").s().p("AgNAXQgFgDgEgGQgDgGAAgIQAAgHADgGQAEgFAFgEQAGgDAHAAQAIAAAFADQAHAEADAFQADAGAAAHQAAAIgDAGQgDAGgHADQgFADgIAAQgHAAgGgDgAgHgOQgDADgCADQgCAEAAAEQAAAFACAEQACAEADACQAEACADAAQAFAAADgCQADgCACgEQACgEAAgFQAAgEgCgEQgCgDgDgDQgDgCgFAAQgDAAgEACg");
	this.shape_101.setTransform(201.8,18.325);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#FFFFFF").s().p("AgVAZIAAgxIAVAAQAKAAAFADQAFAEAAAGQAAAFgCADQgEADgDAAQAFAAADADQADADAAAFQAAAHgFAEQgGAEgKgBgAgLARIANAAQAEAAADgCQACgBAAgDQAAgEgCgCQgDgBgEAAIgNAAgAgLgDIAMAAQAEgBACgBQACgCAAgDQAAgDgCgCQgCgCgEAAIgMAAg");
	this.shape_102.setTransform(196.4,18.35);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#FFFFFF").s().p("AgMAXQgGgDgDgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAIAAAFADQAGADADAFQADAGAAAHIAAABIAAACIgmAAIAAABQAAAHAEAEQAEADAGABQAFgBADgCQADgCABgEIALAAQgBAFgDAEQgDAEgEACQgFACgHAAQgHAAgGgDgAAOgEQgBgGgDgDQgEgDgGAAQgCAAgDABIgFAEQgCADgBAEIAbAAIAAAAg");
	this.shape_103.setTransform(190.8,18.325);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#FFFFFF").s().p("AgZAkIAAhGIAJAAIACAIQACgEAEgDQAEgCAFAAQAHAAAGADQAFAEADAFQAEAGAAAJQAAAHgEAFQgDAGgFADQgGAEgHAAQgEAAgFgCQgEgDgCgDIAAAbgAgKgVQgEAEAAAIQAAAGACADQABADAEADQADACAEAAQAEAAAEgCIAFgGQACgDAAgFQAAgJgEgEQgFgEgGgBQgGABgEAEg");
	this.shape_104.setTransform(185.025,19.3);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAHAAAGADQAGADADAFQADAGAAAHIAAABIAAACIgmAAIAAABQABAHAEAEQADADAFABQAFgBAEgCQAEgCAAgEIALAAQgBAFgDAEQgDAEgFACQgFACgGAAQgHAAgGgDgAAOgEQgBgGgEgDQgDgDgGAAQgDAAgCABIgFAEQgCADgBAEIAbAAIAAAAg");
	this.shape_105.setTransform(179.05,18.325);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#FFFFFF").s().p("AAMAZIAAgoIgXAAIAAAoIgLAAIAAgxIAtAAIAAAxg");
	this.shape_106.setTransform(173.4,18.35);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#FFFFFF").s().p("AAMAZIAAgRIgLAAIgLARIgMAAIANgSQgGgBgDgEQgDgEAAgGQAAgHAGgFQAFgFAKABIAXAAIAAAxgAgHgOQgDACAAAEQAAAFADACQADABAEAAIAMAAIAAgQIgMAAQgEAAgDACg");
	this.shape_107.setTransform(165.225,18.35);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#FFFFFF").s().p("AgLAXQgHgDgCgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAKAAAGAFQAGAFABAJIgKAAQgCgFgDgCQgDgDgFAAQgFAAgFAFQgDAFAAAGQAAAIADAEQAFAFAFAAQAFAAADgCQADgDABgFIALAAQgBAJgGAFQgGAFgKAAQgHAAgFgDg");
	this.shape_108.setTransform(160,18.325);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#FFFFFF").s().p("AgEAZIAAgoIgSAAIAAgJIAtAAIAAAJIgSAAIAAAog");
	this.shape_109.setTransform(154.825,18.35);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#FFFFFF").s().p("AgMAXQgGgDgDgGQgDgGAAgIQAAgHADgGQADgGAGgDQAGgDAGAAQAHAAAGADQAFADAEAFQADAGAAAHIAAABIAAACIgmAAIAAABQAAAHAFAEQADADAGABQAEgBAEgCQADgCABgEIALAAQAAAFgEAEQgDAEgFACQgEACgHAAQgHAAgGgDgAAOgEQgBgGgDgDQgEgDgGAAQgCAAgDABIgFAEQgCADgBAEIAbAAIAAAAg");
	this.shape_110.setTransform(149.6,18.325);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#FFFFFF").s().p("AAMAZIAAgRIgLAAIgLARIgMAAIANgSQgGgBgDgEQgDgEAAgGQAAgHAGgFQAFgFAKABIAXAAIAAAxgAgHgOQgDACAAAEQAAAFADACQADABAEAAIAMAAIAAgQIgMAAQgEAAgDACg");
	this.shape_111.setTransform(143.975,18.35);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#FFFFFF").s().p("AAOAZIAAgoIgTAAIAAAPQAAAJgBAGQgCAGgEACQgDADgFgBIgEAAIAAgJIACAAQABAAAAAAQABAAAAAAQABgBAAAAQABAAAAgBIADgFIAAgJIAAgYIAoAAIAAAxg");
	this.shape_112.setTransform(138.475,18.35);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#FFFFFF").s().p("AgVAZIAAgxIAVAAQAKAAAFADQAFAEAAAGQAAAFgCADQgDADgEAAQAFAAADADQADADAAAFQAAAHgFAEQgGAEgKgBgAgKARIALAAQAFAAADgCQACgBAAgDQAAgEgCgCQgDgBgFAAIgLAAgAgKgDIALAAQAEgBACgBQACgCAAgDQAAgDgCgCQgCgCgEAAIgLAAg");
	this.shape_113.setTransform(133.5,18.35);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#FFFFFF").s().p("AAMAZIAAgRIgLAAIgLARIgMAAIANgSQgGgBgDgEQgDgEAAgGQAAgHAGgFQAFgFAKABIAXAAIAAAxgAgHgOQgDACAAAEQAAAFADACQADABAEAAIAMAAIAAgQIgMAAQgEAAgDACg");
	this.shape_114.setTransform(127.975,18.35);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAHAAAGADQAFADAEAFQADAGAAAHIAAABIAAACIgmAAIAAABQABAHAEAEQADADAGABQAEgBAEgCQAEgCAAgEIALAAQgBAFgDAEQgDAEgFACQgFACgGAAQgHAAgGgDgAAOgEQgBgGgEgDQgDgDgGAAQgDAAgCABIgFAEQgCADgBAEIAbAAIAAAAg");
	this.shape_115.setTransform(120.1,18.325);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#FFFFFF").s().p("AAQAjIAAgfIgfAAIAAAfIgMAAIAAhFIAMAAIAAAdIAfAAIAAgdIAMAAIAABFg");
	this.shape_116.setTransform(113.825,17.4);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#FFFFFF").s().p("AgEAFQAAgBgBAAQAAgBAAAAQgBgBAAAAQAAgBAAgBQAAgCACgCQABAAAAgBQABAAAAAAQABAAAAgBQABAAAAAAQADAAACACQACACAAACQAAABAAABQgBAAAAABQAAAAAAABQgBAAAAABQgCACgDAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAg");
	this.shape_117.setTransform(106.725,20.275);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#FFFFFF").s().p("AgQAZQgEgCgCgEQgCgDgBgFQABgIAFgDQAGgEAKAAIAMAAIAAgDQAAgEgDgDQgCgCgFAAQgFAAgDACQgDACgBADIgKAAQABgHAFgFQAGgEALAAQAJAAAFAFQAFAEABAKIAAATIAAADIADAAIADAAIAAAKIgHAAQgFAAgCgCQgCgDAAgDQgDAEgEACQgDACgGAAQgGAAgEgBgAgLAFQgDACAAAEQAAADADACQADACAEAAQAFAAAFgEQADgDAAgGIAAgCIgNAAQgFAAgCACg");
	this.shape_118.setTransform(103,18.325);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#FFFFFF").s().p("AAbAZIgPgUIgHAAIAAAUIgJAAIAAgUIgHAAIgPAUIgMAAIASgZIgRgYIAMAAIAOAUIAHAAIAAgUIAJAAIAAAUIAHAAIAOgUIAMAAIgRAYIASAZg");
	this.shape_119.setTransform(96.175,18.35);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#FFFFFF").s().p("AgPAZQgFgCgCgEQgDgDABgFQgBgIAGgDQAFgEALAAIAMAAIAAgDQAAgEgDgDQgCgCgFAAQgFAAgDACQgDACgBADIgKAAQABgHAGgFQAGgEAJAAQAJAAAGAFQAFAEABAKIAAATIABADIACAAIACAAIAAAKIgFAAQgGAAgBgCQgDgDAAgDQgDAEgEACQgDACgFAAQgHAAgDgBgAgLAFQgCACgBAEQABADACACQACACAFAAQAFAAAEgEQAEgDAAgGIAAgCIgNAAQgEAAgDACg");
	this.shape_120.setTransform(89.65,18.325);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#FFFFFF").s().p("AgQAZIAAgxIAhAAIAAAJIgWAAIAAAog");
	this.shape_121.setTransform(84.95,18.35);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#FFFFFF").s().p("AgPAZQgFgCgCgEQgCgDAAgFQgBgIAGgDQAFgEALAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACAAADIgLAAQABgHAGgFQAGgEAJAAQAJAAAGAFQAFAEABAKIAAATIABADIACAAIACAAIAAAKIgFAAQgGAAgBgCQgDgDAAgDQgDAEgDACQgEACgFAAQgHAAgDgBgAgLAFQgDACABAEQgBADADACQADACAEAAQAGAAADgEQAEgDAAgGIAAgCIgMAAQgFAAgDACg");
	this.shape_122.setTransform(80.1,18.325);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#FFFFFF").s().p("AgSAdQgHgIAAgPQAAgMADgIQACgJAHgDQAGgFAKgCIASgBIAAAJIgPACQgHABgEACQgFACgCAEQgCAEgBAGQADgDAEgCQAFgCAFgBQAHABAFADQAGACACAGQADAEABAHQgBAHgDAFQgDAGgGADQgFAEgIAAQgLAAgHgHgAgHAAQgDAAgCADQgCADAAAFQAAAHAEAEQAEAFAGAAQAGAAAEgFQAEgDABgIIgCgHQgCgDgDgBQgEgCgEgBQgEABgDACg");
	this.shape_123.setTransform(74.375,17.4);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#FFFFFF").s().p("AANAZIAAgiIgbAiIgJAAIAAgxIALAAIAAAiIAagiIAKAAIAAAxg");
	this.shape_124.setTransform(65.975,18.35);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#FFFFFF").s().p("AgVAZIAAgxIAVAAQAKAAAFADQAFAEAAAGQAAAFgDADQgDADgDAAQAFAAADADQADADAAAFQAAAHgGAEQgFAEgKgBgAgLARIANAAQAEAAACgCQADgBAAgDQAAgEgDgCQgCgBgEAAIgNAAgAgLgDIAMAAQAEgBACgBQACgCAAgDQAAgDgCgCQgCgCgEAAIgMAAg");
	this.shape_125.setTransform(58.05,18.35);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#FFFFFF").s().p("AgNAXQgFgDgEgGQgDgGAAgIQAAgHADgGQAEgFAFgEQAGgDAHAAQAIAAAFADQAHAEADAFQADAGAAAHQAAAIgDAGQgDAGgHADQgFADgIAAQgHAAgGgDgAgHgOQgDADgCADQgCAEAAAEQAAAFACAEQACAEADACQAEACADAAQAFAAADgCQADgCACgEQACgEAAgFQAAgEgCgEQgCgDgDgDQgDgCgFAAQgDAAgEACg");
	this.shape_126.setTransform(52.4,18.325);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#FFFFFF").s().p("AgZAkIAAhGIAJAAIACAIQACgEAEgDQAEgCAFAAQAHAAAGADQAFAEADAFQAEAGAAAJQAAAHgEAFQgDAGgFADQgGAEgHAAQgEAAgFgCQgEgDgCgDIAAAbgAgKgVQgEAEAAAIQAAAGACADQABADAEADQADACAEAAQAEAAAEgCIAFgGQACgDAAgFQAAgJgEgEQgFgEgGgBQgGABgEAEg");
	this.shape_127.setTransform(46.525,19.3);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#FFFFFF").s().p("AANAZIAAgiIgbAiIgJAAIAAgxIALAAIAAAiIAagiIAKAAIAAAxg");
	this.shape_128.setTransform(40.525,18.35);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#FFFFFF").s().p("AAbAZIgPgUIgHAAIAAAUIgJAAIAAgUIgHAAIgPAUIgMAAIASgZIgRgYIAMAAIAOAUIAHAAIAAgUIAJAAIAAAUIAHAAIAOgUIAMAAIgRAYIASAZg");
	this.shape_129.setTransform(33.675,18.35);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#FFFFFF").s().p("AgQAZQgEgCgCgEQgDgDAAgFQAAgIAGgDQAFgEALAAIAMAAIAAgDQAAgEgDgDQgCgCgFAAQgFAAgDACQgDACAAADIgLAAQABgHAFgFQAHgEAKAAQAJAAAFAFQAGAEAAAKIAAATIAAADIADAAIACAAIAAAKIgGAAQgEAAgCgCQgDgDAAgDQgCAEgEACQgEACgGAAQgFAAgFgBgAgLAFQgCACAAAEQAAADACACQADACAEAAQAFAAAFgEQADgDAAgGIAAgCIgMAAQgFAAgDACg");
	this.shape_130.setTransform(27.15,18.325);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgDgGQgDgGAAgIQAAgHADgGQADgGAFgDQAGgDAHAAQAKAAAGAFQAGAFABAJIgKAAQgCgFgDgCQgDgDgFAAQgFAAgFAFQgDAFAAAGQAAAIADAEQAFAFAFAAQAFAAADgCQADgDABgFIALAAQgBAJgGAFQgHAFgJAAQgHAAgGgDg");
	this.shape_131.setTransform(21.5,18.325);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgCgGAAgIQAAgHACgGQAEgGAFgDQAHgDAGAAQAKAAAGAFQAGAFABAJIgLAAQgBgFgDgCQgDgDgFAAQgFAAgEAFQgFAFAAAGQAAAIAFAEQAEAFAFAAQAFAAADgCQADgDABgFIALAAQgBAJgGAFQgGAFgKAAQgHAAgGgDg");
	this.shape_132.setTransform(15.95,18.325);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#FFFFFF").s().p("AgPAZQgFgCgCgEQgDgDABgFQAAgIAFgDQAFgEALAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACgBADIgKAAQABgHAGgFQAFgEALAAQAIAAAGAFQAFAEABAKIAAATIAAADIADAAIADAAIAAAKIgGAAQgFAAgDgCQgCgDAAgDQgDAEgEACQgDACgGAAQgFAAgEgBgAgLAFQgCACgBAEQABADACACQACACAFAAQAFAAAEgEQAEgDAAgGIAAgCIgNAAQgEAAgDACg");
	this.shape_133.setTransform(10.55,18.325);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#FFFFFF").s().p("AAMAZIAAgoIgYAAIAAAoIgKAAIAAgxIAtAAIAAAxg");
	this.shape_134.setTransform(4.85,18.35);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#FFFFFF").s().p("AANAaIAAgjIgbAjIgJAAIAAgzIALAAIAAAjIAagjIAKAAIAAAzg");
	this.shape_135.setTransform(207.075,8.85);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#FFFFFF").s().p("AALAaIgOgWIgKAAIAAAWIgKAAIAAgzIAKAAIAAAVIAKAAIAOgVIAMAAIgSAZIATAag");
	this.shape_136.setTransform(201.725,8.85);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#FFFFFF").s().p("AgQAWQgFgFgBgIIALAAQABAFACACQADACAFAAIAJgCQADgCAAgDQAAgEgCgBQgDgCgEAAIgHAAIAAgHIAGAAQAEAAADgCQACgCAAgDQAAgDgDgCQgDgCgFAAQgEAAgDADQgDACAAAEIgLAAQAAgIAGgEQAGgFAJAAQALAAAFAEQAGAEAAAGQAAAFgDADQgCADgFAAQAFAAADADQADADAAAFQAAAHgGAEQgGAEgLAAQgLAAgFgEg");
	this.shape_137.setTransform(196.125,8.825);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#FFFFFF").s().p("AgNAXQgFgDgEgGQgDgGAAgIQAAgHADgGQAEgFAFgEQAGgDAHAAQAIAAAFADQAHAEADAFQADAGAAAHQAAAIgDAGQgDAGgHADQgFADgIAAQgHAAgGgDgAgHgOQgEADgBADQgCAEAAAEQAAAFACAEQABAEAEACQAEACADAAQAFAAADgCQADgCACgEQACgEAAgFQAAgEgCgEQgCgDgDgDQgDgCgFAAQgDAAgEACg");
	this.shape_138.setTransform(190.65,8.825);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#FFFFFF").s().p("AgVAaIAAgzIAVAAQAKABAFADQAFAEAAAGQAAAFgCACQgDAEgEAAQAFAAADACQADADAAAGQAAAHgFAEQgGAEgKAAgAgKASIALAAQAFAAADgCQACgCAAgEQAAgDgCgCQgDgCgFAAIgLAAgAgKgEIALAAQAEAAACgBQACgCAAgDQAAgDgCgCQgCgCgEABIgLAAg");
	this.shape_139.setTransform(185.25,8.85);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#FFFFFF").s().p("AgMAXQgGgDgDgGQgDgGAAgIQAAgHADgGQADgGAGgDQAGgDAGAAQAIAAAFADQAFADAEAFQADAGAAAHIAAABIAAACIgmAAIAAABQAAAHAFAEQADADAGABQAFgBADgCQADgCABgEIALAAQAAAFgEAEQgDAEgFACQgEACgHAAQgHAAgGgDgAAOgEQgBgGgDgDQgEgDgGAAQgCAAgDABIgFAEQgCADgBAEIAbAAIAAAAg");
	this.shape_140.setTransform(179.65,8.825);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#FFFFFF").s().p("AgZAkIAAhGIAJAAIACAHQACgDAEgCQAEgCAFgBQAHAAAGAEQAFACADAHQAEAFAAAIQAAAJgEAEQgDAGgFAEQgGACgHAAQgEAAgFgCQgEgCgCgDIAAAbgAgKgVQgEAFAAAHQAAAGACADQABADAEACQADACAEAAQAEAAAEgCIAFgFQACgDAAgGQAAgHgEgFQgFgFgGAAQgGAAgEAFg");
	this.shape_141.setTransform(173.875,9.8);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#FFFFFF").s().p("AgMAXQgGgDgDgGQgDgGAAgIQAAgHADgGQADgGAGgDQAGgDAGAAQAIAAAFADQAFADAEAFQADAGAAAHIAAABIAAACIgmAAIAAABQABAHADAEQAEADAFABQAFgBAEgCQADgCACgEIAKAAQgBAFgDAEQgDAEgFACQgFACgGAAQgHAAgGgDgAAOgEQgBgGgEgDQgDgDgGAAQgDAAgCABIgFAEQgCADAAAEIAaAAIAAAAg");
	this.shape_142.setTransform(167.9,8.825);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#FFFFFF").s().p("AAMAaIAAgpIgXAAIAAApIgLAAIAAgzIAtAAIAAAzg");
	this.shape_143.setTransform(162.25,8.85);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#FFFFFF").s().p("AgQAaIAAgzIAhAAIAAAKIgWAAIAAApg");
	this.shape_144.setTransform(155.05,8.85);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#FFFFFF").s().p("AgVAkIAAgKIAIAAIAEgBIACgEIACgFIgUgzIAMAAIANAmIAOgmIAMAAIgYA7IgCAGIgDAFIgGABg");
	this.shape_145.setTransform(150.225,9.85);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#FFFFFF").s().p("AAOAaIAAgpIgTAAIAAAPQAAAKgBAFQgCAGgEACQgDADgFAAIgEAAIAAgKIACAAQAAAAABAAQABAAAAAAQABgBAAAAQABAAAAgBIADgEIAAgKIAAgZIAoAAIAAAzg");
	this.shape_146.setTransform(144.625,8.85);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgDgGAAgIQAAgHADgGQAEgGAFgDQAHgDAGAAQAKAAAGAFQAGAFACAJIgMAAQgBgFgDgCQgDgDgFAAQgFAAgEAFQgFAFAAAGQAAAIAFAEQAEAFAFAAQAFAAADgCQADgDABgFIAMAAQgCAJgGAFQgGAFgKAAQgHAAgGgDg");
	this.shape_147.setTransform(139.35,8.825);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#FFFFFF").s().p("AgVAkIAAgKIAIAAIAEgBIACgEIACgFIgUgzIAMAAIANAmIAOgmIAMAAIgYA7IgCAGIgDAFIgGABg");
	this.shape_148.setTransform(133.975,9.85);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#FFFFFF").s().p("AgQAZQgEgCgCgEQgDgDAAgFQAAgIAGgDQAGgEAKAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACAAADIgLAAQABgHAFgFQAGgEAKAAQAKAAAFAFQAGAEAAAKIAAATIABADIACAAIACAAIAAAKIgGAAQgEAAgCgCQgDgDAAgDQgCAEgEACQgEACgFAAQgGAAgFgBgAgLAFQgCACAAAEQAAADACACQADACAEAAQAGAAAEgEQADgDAAgGIAAgCIgMAAQgFAAgDACg");
	this.shape_149.setTransform(126.25,8.825);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#FFFFFF").s().p("AgQAWQgFgFgBgIIALAAQABAFACACQADACAFAAIAJgCQADgCAAgDQAAgEgCgBQgDgCgEAAIgHAAIAAgHIAGAAQAEAAADgCQACgCAAgDQAAgDgDgCQgDgCgFAAQgEAAgDADQgDACAAAEIgLAAQAAgIAGgEQAGgFAJAAQALAAAFAEQAGAEAAAGQAAAFgDADQgCADgFAAQAFAAADADQADADAAAFQAAAHgGAEQgGAEgLAAQgLAAgFgEg");
	this.shape_150.setTransform(120.725,8.825);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#FFFFFF").s().p("AgPAZQgFgCgCgEQgCgDAAgFQgBgIAGgDQAGgEAKAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACAAADIgLAAQABgHAFgFQAGgEAKAAQAKAAAFAFQAGAEAAAKIAAATIABADIACAAIACAAIAAAKIgFAAQgGAAgBgCQgDgDAAgDQgCAEgEACQgEACgFAAQgHAAgDgBgAgLAFQgDACABAEQgBADADACQADACAEAAQAGAAADgEQAEgDAAgGIAAgCIgMAAQgFAAgDACg");
	this.shape_151.setTransform(115.55,8.825);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#FFFFFF").s().p("AALAaIgOgWIgKAAIAAAWIgKAAIAAgzIAKAAIAAAVIAKAAIAOgVIAMAAIgSAZIATAag");
	this.shape_152.setTransform(110.225,8.85);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#FFFFFF").s().p("AgQAZQgEgCgCgEQgDgDAAgFQAAgIAGgDQAGgEAKAAIAMAAIAAgDQAAgEgDgDQgDgCgEAAQgFAAgDACQgDACAAADIgLAAQABgHAFgFQAHgEAJAAQAKAAAFAFQAGAEAAAKIAAATIABADIACAAIACAAIAAAKIgGAAQgEAAgCgCQgDgDAAgDQgCAEgEACQgEACgFAAQgGAAgFgBgAgLAFQgCACAAAEQAAADACACQADACAEAAQAGAAAEgEQADgDAAgGIAAgCIgMAAQgFAAgDACg");
	this.shape_153.setTransform(104.65,8.825);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#FFFFFF").s().p("AgQAWQgFgFgBgIIALAAQABAFACACQADACAFAAIAJgCQADgCAAgDQAAgEgCgBQgDgCgEAAIgHAAIAAgHIAGAAQAEAAADgCQACgCAAgDQAAgDgDgCQgDgCgFAAQgEAAgDADQgDACAAAEIgLAAQAAgIAGgEQAGgFAJAAQALAAAFAEQAGAEAAAGQAAAFgDADQgCADgFAAQAFAAADADQADADAAAFQAAAHgGAEQgGAEgLAAQgLAAgFgEg");
	this.shape_154.setTransform(99.125,8.825);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#FFFFFF").s().p("AAMAaIAAgRIgLAAIgLARIgMAAIANgTQgGgCgDgDQgDgEAAgFQAAgJAGgEQAFgEAKgBIAXAAIAAAzgAgHgOQgDADAAAEQAAAEADACQADABAEAAIAMAAIAAgQIgMAAQgEAAgDACg");
	this.shape_155.setTransform(91.225,8.85);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#FFFFFF").s().p("AAOAaIAAgpIgTAAIAAAPQAAAKgBAFQgCAGgEACQgDADgFAAIgEAAIAAgKIACAAQABAAAAAAQABAAAAAAQABgBAAAAQABAAAAgBIADgEIAAgKIAAgZIAoAAIAAAzg");
	this.shape_156.setTransform(85.725,8.85);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#FFFFFF").s().p("AAUAgIAAgNIgnAAIAAANIgKAAIAAgXIAFAAIADgDQACgCAAgEIAAgKIAAgVIApAAIAAAoIAIAAIAAAXgAgIgJIgBALIgDAHIAXAAIAAgfIgTAAg");
	this.shape_157.setTransform(80.1,9.525);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#FFFFFF").s().p("AgLAXQgHgDgCgGQgDgGgBgIQABgHADgGQADgGAGgDQAFgDAHAAQAKAAAGAFQAGAFACAJIgLAAQgCgFgDgCQgDgDgFAAQgGAAgEAFQgDAFAAAGQAAAIADAEQAEAFAGAAQAFAAADgCQADgDABgFIAMAAQgCAJgGAFQgHAFgJAAQgHAAgFgDg");
	this.shape_158.setTransform(71.7,8.825);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#FFFFFF").s().p("AANAaIAAgjIgbAjIgJAAIAAgzIALAAIAAAjIAagjIAKAAIAAAzg");
	this.shape_159.setTransform(66.025,8.85);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#FFFFFF").s().p("AgVAaIAAgzIAVAAQAKABAFADQAFAEAAAGQAAAFgDACQgDAEgDAAQAFAAADACQADADAAAGQAAAHgGAEQgFAEgLAAgAgLASIANAAQAEAAACgCQADgCAAgEQAAgDgDgCQgCgCgEAAIgNAAgAgLgEIALAAQAFAAACgBQACgCAAgDQAAgDgCgCQgCgCgFABIgLAAg");
	this.shape_160.setTransform(60.65,8.85);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#FFFFFF").s().p("AgZAkIAAhGIAJAAIACAHQACgDAEgCQAEgCAFgBQAHAAAGAEQAFACADAHQAEAFAAAIQAAAJgEAEQgDAGgFAEQgGACgHAAQgEAAgFgCQgEgCgCgDIAAAbgAgKgVQgEAFAAAHQAAAGACADQABADAEACQADACAEAAQAEAAAEgCIAFgFQACgDAAgGQAAgHgEgFQgFgFgGAAQgGAAgEAFg");
	this.shape_161.setTransform(54.975,9.8);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAHAAAGADQAGADADAFQADAGAAAHIAAABIAAACIgmAAIAAABQABAHAEAEQADADAFABQAFgBAEgCQAEgCAAgEIALAAQgBAFgDAEQgDAEgFACQgFACgGAAQgHAAgGgDgAAOgEQgBgGgDgDQgEgDgGAAQgDAAgCABIgFAEQgCADgBAEIAbAAIAAAAg");
	this.shape_162.setTransform(49,8.825);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgCgGAAgIQAAgHACgGQAEgGAFgDQAHgDAGAAQAKAAAGAFQAGAFABAJIgLAAQgBgFgDgCQgDgDgFAAQgFAAgEAFQgFAFAAAGQAAAIAFAEQAEAFAFAAQAFAAADgCQADgDABgFIALAAQgBAJgGAFQgGAFgKAAQgHAAgGgDg");
	this.shape_163.setTransform(43.4,8.825);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#FFFFFF").s().p("AgQAEIAAgIIAhAAIAAAIg");
	this.shape_164.setTransform(35.85,8.55);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#FFFFFF").s().p("AgMAXQgFgDgEgGQgDgGAAgIQAAgHADgGQADgGAGgDQAFgDAHAAQAHAAAGADQAGADADAFQADAGAAAHIAAABIAAACIgmAAIAAABQABAHAEAEQADADAGABQAEgBAEgCQAEgCAAgEIALAAQgBAFgDAEQgDAEgFACQgFACgGAAQgHAAgGgDgAAOgEQgBgGgEgDQgDgDgGAAQgDAAgCABIgFAEQgCADgBAEIAbAAIAAAAg");
	this.shape_165.setTransform(28.3,8.825);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#FFFFFF").s().p("AgMAXQgGgDgDgGQgDgGAAgIQAAgHADgGQADgGAGgDQAGgDAGAAQAIAAAFADQAFADAEAFQADAGAAAHIAAABIAAACIgmAAIAAABQAAAHAFAEQADADAGABQAFgBADgCQADgCABgEIALAAQAAAFgEAEQgDAEgEACQgFACgHAAQgHAAgGgDgAAOgEQgBgGgDgDQgEgDgGAAQgCAAgDABIgFAEQgCADgBAEIAbAAIAAAAg");
	this.shape_166.setTransform(22.6,8.825);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#FFFFFF").s().p("AgGAaIgTgzIANAAIAMAnIAPgnIALAAIgTAzg");
	this.shape_167.setTransform(17.15,8.85);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#FFFFFF").s().p("AgEAkIAAgyIAJAAIAAAygAgEgXQgCgCAAgDQAAgBAAgBQABAAAAgBQAAAAAAgBQABAAAAgBQACgCACAAQABAAAAAAQABAAABABQAAAAABAAQAAABABAAQAAABABAAQAAABAAAAQABABAAAAQAAABAAABQAAADgCACQgBAAAAAAQgBABAAAAQgBAAgBAAQAAAAgBAAQgCAAgCgBg");
	this.shape_168.setTransform(13.525,7.825);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#FFFFFF").s().p("AgNAaIAAgzIAJAAIABAIQACgEADgCQAEgCAGAAIACAAIAAAKIgEAAQgGAAgCACQgCADgBADQgBAEgBADIAAAag");
	this.shape_169.setTransform(10.9,8.85);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#FFFFFF").s().p("AgdAjIAAhFIAYAAQAKAAAIAFQAIAEAEAHQAFAJAAAJQAAALgFAHQgEAIgIAFQgIAEgKAAgAgRAZIAMAAQAHAAAFgDQAFgDADgGQADgGAAgHQAAgGgDgGQgDgGgFgDQgFgDgHAAIgMAAg");
	this.shape_170.setTransform(5.625,7.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.legal_text, new cjs.Rectangle(0,0,244,53.5), null);


(lib.icon_price_text = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#1E1E1E").s().p("AgbAqIAAgPIAIAAQAFAAADgCQACgBACgEIACgEIghg5IAUAAIAUAoIASgoIATAAIgfBBQgFALgEAEQgGADgHAAg");
	this.shape.setTransform(118.725,9.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1E1E1E").s().p("AARAqIAAgjIghAAIAAAjIgSAAIAAhTIASAAIAAAiIAhAAIAAgiIASAAIAABTg");
	this.shape_1.setTransform(110.675,9.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1E1E1E").s().p("AgcAqIAAhTIA4AAIAAAQIgmAAIAAATIAeAAIAAANIgeAAIAAAUIAnAAIAAAPg");
	this.shape_2.setTransform(103.25,9.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#1E1E1E").s().p("AAWAzIAAgRIg9AAIAAhUIASAAIAABEIAgAAIAAhEIASAAIAABEIAKAAIAAAhg");
	this.shape_3.setTransform(95.5,9.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#1E1E1E").s().p("AgDAmQgJgEgFgJQgGgHgBgLIgNAAIAAAjIgSAAIAAhTIASAAIAAAiIANAAQABgLAGgHQAFgIAJgEQAHgEALAAQANAAAJAFQAJAFAFAKQAFAJAAAMQAAAMgFAKQgFAJgJAGQgJAGgNgBQgLABgHgFgAADgXQgEAEgDAGQgCAGAAAHQAAAIACAGQADAHAEADQAFAEAHAAQAHAAAFgEQAFgDADgHQADgGAAgIQAAgHgDgGQgDgGgFgEQgFgDgHAAQgHAAgFADg");
	this.shape_4.setTransform(81.875,9.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#1E1E1E").s().p("AgVAlQgJgGgGgJQgEgKAAgMQAAgMAEgJQAGgKAJgFQAJgFAMAAQANAAAJAFQAJAFAFAKQAGAJAAAMQAAAMgGAKQgFAJgJAGQgJAGgNgBQgMABgJgGgAgMgXQgEAEgEAGQgCAGAAAHQAAAIACAGQAEAHAEADQAGAEAGAAQAHAAAGgEQAEgDAEgHQACgGAAgIQAAgHgCgGQgEgGgEgEQgGgDgHAAQgGAAgGADg");
	this.shape_5.setTransform(71,9.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#1E1E1E").s().p("AggAqIAAhTIAgAAQAOAAAIAGQAIAGAAAKQgBAIgEAFQgDAEgIACQAJAAAEAEQAGAFAAAJQAAALgIAHQgIAGgRAAgAgOAcIAPAAQAGAAAEgDQADgDABgEQgBgGgDgCQgEgEgGAAIgPAAgAgOgGIAOAAQAGgBACgCQAEgDAAgEQAAgFgEgDQgCgDgGAAIgOAAg");
	this.shape_6.setTransform(62.8,9.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#1E1E1E").s().p("AgTAmQgJgGgFgKQgFgJAAgNQABgMAEgKQAFgJAKgGQAIgEAMAAQAKAAAJADQAHAEAEAHQAGAHABAJIgSAAQgDgHgEgEQgFgEgHAAQgHAAgEADQgFAEgCAGQgDAGgBAHQABAIADAGQACAHAFADQAEAEAHAAQAHAAAFgFQAEgEADgHIASAAQgBAJgGAHQgFAHgHAEQgIAEgKgBQgMAAgJgEg");
	this.shape_7.setTransform(54.65,9.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#1E1E1E").s().p("AARAqIAAg2IgjA2IgQAAIAAhTIASAAIAAA2IAjg2IAQAAIAABTg");
	this.shape_8.setTransform(43.175,9.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#1E1E1E").s().p("AApAqIgXgjIgJAAIAAAjIgRAAIAAgjIgKAAIgVAjIgVAAIAcgrIgagoIATAAIAWAiIAJAAIAAgiIARAAIAAAiIAJAAIAWgiIAUAAIgbAoIAcArg");
	this.shape_9.setTransform(32.75,9.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#1E1E1E").s().p("AAWAqIgGgTIggAAIgGATIgSAAIAehTIAVAAIAfBTgAAKAJIgKgfIgLAfIAVAAg");
	this.shape_10.setTransform(22.3,9.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#1E1E1E").s().p("AAQAqIgWgjIgNAAIAAAjIgSAAIAAhTIASAAIAAAiIANAAIAWgiIAUAAIgcAoIAdArg");
	this.shape_11.setTransform(14.2,9.1);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#1E1E1E").s().p("AgbAqIAAgPIAIAAQAFAAADgCQACgBACgEIACgEIghg5IAUAAIAUAoIASgoIATAAIgfBBQgFALgEAEQgGADgHAAg");
	this.shape_12.setTransform(5.875,9.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_price_text, new cjs.Rectangle(0,0,124.8,17.8), null);


(lib.icon_price_rect = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("Aw6ExQgVg2AsgnIJpolQAQgOAUgFQAUgFAVAFIVtFTQAdAHASAWQASAXAAAdIAADMQAAAjgZAZQgYAYgjABI/XAHIgBAAQg6AAgVg3g");
	this.shape.setTransform(108.9581,35.9752);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_price_rect, new cjs.Rectangle(0,0,217.9,72), null);


(lib.icon_price_img = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_price();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,107,100);


(lib.icon_point_text = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#1E1E1E").s().p("AARAqIAAg2IgjA2IgQAAIAAhTIASAAIAAA2IAjg2IAQAAIAABTg");
	this.shape.setTransform(116.325,9.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1E1E1E").s().p("AAQAqIgWgjIgMAAIAAAjIgSAAIAAhTIASAAIAAAiIAMAAIAVgiIAVAAIgcAoIAeArg");
	this.shape_1.setTransform(108.2,9.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1E1E1E").s().p("AAcAzIAAgRIg3AAIAAARIgRAAIAAghIAHAAQADgCACgEQACgDABgHIABgRIAAgjIA/AAIAABEIAKAAIAAAhgAgLgMIgBAMIgCALIgDAHIAiAAIAAg1IgcAAg");
	this.shape_2.setTransform(99.025,9.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#1E1E1E").s().p("AgXAkQgJgHgBgOIASAAQABAHAEADQAEADAHABQAHAAAEgEQAEgDAAgFQAAgFgEgDQgEgDgHAAIgJAAIAAgMIAIAAQAHAAADgEQAEgCAAgFQAAgFgEgCQgDgDgHgBQgGAAgEAEQgEAEgBAFIgRAAQABgHAEgHQAEgGAHgEQAHgCAJAAQAPgBAJAHQAIAGAAAKQAAAIgEAFQgEAEgGABIAIADQADADADAEQACAEAAAFQAAAIgEAFQgEAGgIADQgHACgLAAQgPAAgIgGg");
	this.shape_3.setTransform(90.575,9.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#1E1E1E").s().p("AgcAqIAAhTIA4AAIAAAQIgmAAIAAATIAeAAIAAANIgeAAIAAAUIAnAAIAAAPg");
	this.shape_4.setTransform(83.65,9.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#1E1E1E").s().p("AgVAlQgJgGgGgJQgEgKAAgMQAAgMAEgJQAGgKAJgFQAJgFAMAAQANAAAJAFQAJAFAFAKQAGAJAAAMQAAAMgGAKQgFAJgJAGQgJAGgNgBQgMABgJgGgAgMgXQgEAEgEAGQgCAGAAAHQAAAIACAGQAEAHAEADQAGAEAGAAQAHAAAGgEQAEgDAEgHQACgGAAgIQAAgHgCgGQgEgGgEgEQgGgDgHAAQgGAAgGADg");
	this.shape_5.setTransform(75.5,9.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#1E1E1E").s().p("AARAqIAAhDIghAAIAABDIgSAAIAAhTIBEAAIAABTg");
	this.shape_6.setTransform(66.75,9.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#1E1E1E").s().p("AgcAqIAAhTIA4AAIAAAQIgmAAIAAATIAfAAIAAANIgfAAIAAAUIAnAAIAAAPg");
	this.shape_7.setTransform(56.35,9.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#1E1E1E").s().p("AARAqIAAg2IgjA2IgQAAIAAhTIASAAIAAA2IAjg2IAQAAIAABTg");
	this.shape_8.setTransform(48.525,9.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#1E1E1E").s().p("AARAqIAAgjIghAAIAAAjIgSAAIAAhTIASAAIAAAiIAhAAIAAgiIASAAIAABTg");
	this.shape_9.setTransform(40.125,9.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#1E1E1E").s().p("AggAqIAAhTIASAAIAAAcIAQAAQAJABAHADQAHAEAEAFQAEAGAAAIQAAAJgEAGQgEAGgHAEQgHADgJAAgAgOAbIAPAAQAGAAAEgEQADgDAAgGQAAgFgDgEQgEgDgGAAIgPAAg");
	this.shape_10.setTransform(32.325,9.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#1E1E1E").s().p("AAVAqIAAhDIgcAAIAAAaQAAAPgDAJQgCAJgHAEQgFAEgJAAIgFAAIAAgPIADAAQADgBADgCQADgCABgGIABgQIAAgpIA/AAIAABTg");
	this.shape_11.setTransform(23.75,9.1);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#1E1E1E").s().p("AAWAqIgGgTIggAAIgGATIgTAAIAfhTIAVAAIAeBTgAAKAJIgKgfIgKAfIAUAAg");
	this.shape_12.setTransform(15.6,9.1);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#1E1E1E").s().p("AAcAzIAAgRIg3AAIAAARIgRAAIAAghIAHAAQADgCACgEQACgDABgHIABgRIAAgjIA/AAIAABEIAKAAIAAAhgAgLgMIgBAMIgCALIgDAHIAiAAIAAg1IgcAAg");
	this.shape_13.setTransform(6.675,9.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_point_text, new cjs.Rectangle(0,0,122.8,17.8), null);


(lib.icon_point_rect = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AutDqQgRgIgMgPIj5lIQgcgmAVgrQAWgqAvAAMAkOAAbQAfABAWAWQAWAWAAAgIAADOQAAAegVAXQgVAWgeABMggVABfIgFAAQgQAAgPgHg");
	this.shape.setTransform(123.5878,24.0803);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_point_rect, new cjs.Rectangle(0,0,247.2,48.2), null);


(lib.icon_point_img = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_point();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100.5,91);


(lib.icon_drive_text = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#1E1E1E").s().p("AAQAqIAAgdIgOAAIgPAdIgUAAIASgfQgHgDgEgHQgFgFAAgJQAAgJAEgGQADgGAIgEQAHgDAJAAIAiAAIAABTgAgJgXQgEAEAAAGQAAAFAEAEQADADAGAAIAQAAIAAgZIgQAAQgGAAgDADg");
	this.shape.setTransform(114.15,9.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1E1E1E").s().p("AAVAqIAAhDIgcAAIAAAaQAAAPgDAJQgCAJgHAEQgFAEgJAAIgFAAIAAgPIADAAQAEgBACgCQACgCACgGIABgQIAAgpIA/AAIAABTg");
	this.shape_1.setTransform(105.85,9.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1E1E1E").s().p("AgcAqIAAhTIA4AAIAAAQIgmAAIAAATIAfAAIAAANIgfAAIAAAUIAnAAIAAAPg");
	this.shape_2.setTransform(98.65,9.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#1E1E1E").s().p("AgIAqIAAhDIgYAAIAAgQIBBAAIAAAQIgYAAIAABDg");
	this.shape_3.setTransform(91.475,9.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#1E1E1E").s().p("AARAqIAAg2IgjA2IgQAAIAAhTIASAAIAAA2IAjg2IAQAAIAABTg");
	this.shape_4.setTransform(83.675,9.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#1E1E1E").s().p("AAcAzIAAgRIg3AAIAAARIgRAAIAAghIAHAAQADgCACgEQACgDABgHIABgRIAAgjIA/AAIAABEIAKAAIAAAhgAgLgMIgBAMIgCALIgDAHIAiAAIAAg1IgcAAg");
	this.shape_5.setTransform(74.725,9.95);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#1E1E1E").s().p("AgVAlQgJgGgGgJQgEgKAAgMQAAgMAEgJQAGgKAJgFQAKgFALAAQANAAAJAFQAJAFAFAKQAGAJAAAMQAAAMgGAKQgFAJgJAGQgJAGgNgBQgLABgKgGgAgLgXQgFAEgDAGQgDAGAAAHQAAAIADAGQADAHAFADQAFAEAGAAQAHAAAGgEQAEgDAEgHQACgGAAgIQAAgHgCgGQgEgGgEgEQgGgDgHAAQgGAAgFADg");
	this.shape_6.setTransform(65.5,9.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#1E1E1E").s().p("AggAqIAAhTIAgAAQAOAAAIAGQAIAGAAAKQgBAIgEAFQgDAEgIACQAJAAAEAEQAGAFAAAJQAAALgIAHQgJAGgQAAgAgOAcIAPAAQAGAAAEgDQADgDABgEQgBgGgDgCQgEgEgGAAIgPAAgAgOgGIAOAAQAGgBACgCQAEgDAAgEQAAgFgEgDQgCgDgGAAIgOAAg");
	this.shape_7.setTransform(57.3,9.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#1E1E1E").s().p("AARAqIAAg2IgjA2IgQAAIAAhTIASAAIAAA2IAjg2IAQAAIAABTg");
	this.shape_8.setTransform(46.075,9.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#1E1E1E").s().p("AggAqIAAhTIAiAAQAJAAAHADQAGAEAFAGQADAGAAAJQAAAIgDAGQgFAGgGAEQgHADgJAAIgQAAIAAAcgAgOAAIAOAAQAGAAAFgEQADgDAAgGQAAgGgDgEQgFgDgGAAIgOAAg");
	this.shape_9.setTransform(38.35,9.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#1E1E1E").s().p("AgcAqIAAhTIA4AAIAAAQIgmAAIAAATIAfAAIAAANIgfAAIAAAUIAnAAIAAAPg");
	this.shape_10.setTransform(31.15,9.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#1E1E1E").s().p("AgfAqIAAhTIA3AAIAAAPIglAAIAAASIAQAAQAIAAAHADQAHACADAFQAEAFAAAJQAAAJgEAFQgDAGgHADQgHADgIAAgAgNAbIAOAAQAGAAADgDQAEgCAAgGQAAgFgEgCQgDgEgGAAIgOAAg");
	this.shape_11.setTransform(24.125,9.1);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#1E1E1E").s().p("AAcAqIAAhTIASAAIAABTgAgtAqIAAhTIASAAIAAAcIAQAAQAKABAFADQAHAEAEAFQAEAGAAAIQAAAJgEAGQgEAGgHAEQgFADgKAAgAgbAbIAPAAQAGAAAEgEQACgDABgGQgBgFgCgEQgEgDgGAAIgPAAg");
	this.shape_12.setTransform(14.925,9.1);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#1E1E1E").s().p("AggAqIAAhTIAgAAQAOAAAIAGQAIAGAAAKQgBAIgDAFQgEAEgIACQAJAAAEAEQAGAFAAAJQAAALgIAHQgJAGgQAAgAgOAcIAPAAQAHAAADgDQADgDABgEQgBgGgDgCQgEgEgGAAIgPAAgAgOgGIAOAAQAGgBACgCQAEgDAAgEQAAgFgEgDQgCgDgGAAIgOAAg");
	this.shape_13.setTransform(6,9.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_drive_text, new cjs.Rectangle(0,0,120.5,17.8), null);


(lib.icon_drive_rect = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("ARAFiMgiGgBSQgggBgXgXQgWgXAAghIAAkVQAAgeAUgXQATgWAegEIWAi8QAggEAZASIMGIiQAxAjgTA4QgSA3g4AAIgFAAg");
	this.shape.setTransform(117.2276,35.3439);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_drive_rect, new cjs.Rectangle(0,0,234.5,70.7), null);


(lib.icon_drive_img = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_drive();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100.5,74);


(lib.heart_shape_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#96EA28").s().p("AhQCbQA9glAkg2QApg7AChAQABgZgHgTQgIgagTgGQgXgHgYAdQgbAggMA5IgVgFIAAAAIABgCQAGgiAQgfIAAgCIAAABQAmhLA0APQA0AQgEBTQgDA0gcAwQgaAugqAiQgbAWggAQg");
	this.shape.setTransform(8.0928,16.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,16.2,32.1);


(lib.heart_shape_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#96EA28").s().p("AgEDdQgMgFgIgKQgyg2gViDQgGgsAAgpIgCgCIAEgeIACgMQAJg7AfgeQAUgVAZgFQAagGAXAQQAbAUASAmQAPAiAFAqIAAADQAFAhgHAmIAAABIgVgFIABAAQAKgvgOg2QgPg9glgXQgLgGgNABQgLABgLAIQgjAcgJBQIgEAvIABAAQgCBEASBDQAYBVAhARQAHADADgBIAGAWIgFAAQgKAAgJgFg");
	this.shape.setTransform(10.396,22.593);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,20.8,45.2);


(lib.heart_shape_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#96EA28").s().p("ACpC3QAOgDgDglQgCgYgHgXQgXhWhBhCIAAgBIgfgcQg7gxhHgSQg7gPg7AOIgKgrQBEgPBGAUQBCASA6AsIAeAZQAjAgAaAnQA1BQAGBXQABAUgCAMQgEARgJAMQgHAHgJACg");
	this.shape.setTransform(20.655,20.3489);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,41.3,40.7);


(lib.grl = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EggLAwIMAAAhgPMBAXAAAMAAABgPg");
	mask.setTransform(207,309);

	// Layer_1
	this.instance = new lib.girl();
	this.instance.setTransform(0,0,0.5,0.5);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.grl, new cjs.Rectangle(1,1,412,616), null);


(lib.frame = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#96EA28").s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvgEgU9gsKQg6A2AABOMAAABUcQAABQA7A2QA8A2BQgIMAmHgD9QBEgHAvg0QAugzAAhFMAAAhNXQAAhHgwgzQgvg0hGgFMgmHgDJIgRgBQhEAAg0Awg");
	this.shape.setTransform(149.975,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,600);


(lib.button = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#009900").s().p("AnzH0IAAvnIPnAAIAAPng");
	this.shape.setTransform(50,50);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,100);


(lib.black_gradient = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.lf(["#1E1E1E","rgba(30,30,30,0)"],[0,1],0.1,150,0.1,-150).s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");
	this.shape.setTransform(150,150);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,300);


(lib.age = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#1E1E1E").s().p("AgHAiIAAgbIgZAAIAAgNIAZAAIAAgbIAPAAIAAAbIAZAAIAAANIgZAAIAAAbg");
	this.shape.setTransform(16.2,12.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#1E1E1E").s().p("AgWAyQgKgGgFgNQgGgMAAgRIAAgEQAAgQAGgMQAFgNAKgGQAKgHAMAAQANAAAKAHQAKAGAFANQAGAMAAAQIAAAEQAAARgGAMQgFANgKAGQgKAHgNAAQgMAAgKgHgAgSgeQgHAKAAATIAAADQAAATAHAKQAHAKALAAQAMAAAHgKQAHgKAAgTIAAgDQAAgTgHgKQgHgLgMAAQgLAAgHALg");
	this.shape_1.setTransform(7.05,11.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.age, new cjs.Rectangle(0,0,22.6,22.4), null);


(lib.lent_fix = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.lent_3("synched",0);
	this.instance.setTransform(225.1,133.6,1,1,0,0,0,134.9,133.6);

	this.instance_1 = new lib.lent_2("synched",0);
	this.instance_1.setTransform(121.55,92.55,1,1,0,0,0,89.5,85.2);

	this.instance_2 = new lib.lent_1("synched",0);
	this.instance_2.setTransform(35,117.8,1,1,0,0,0,35,18.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.lent_fix, new cjs.Rectangle(0,0,360,267.1), null);


(lib.lent = function(mode,startPosition,loop,reversed) {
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
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29).call(this.frame_29).wait(1));

	// st
	this.instance = new lib.lent_3("synched",0);
	this.instance.setTransform(225.1,133.6,1,1,0,0,0,134.9,133.6);

	this.instance_1 = new lib.lent_2("synched",0);
	this.instance_1.setTransform(121.55,92.55,1,1,0,0,0,89.5,85.2);

	this.instance_2 = new lib.lent_1("synched",0);
	this.instance_2.setTransform(35,117.8,1,1,0,0,0,35,18.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(29));

	// lent_3_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_19 = new cjs.Graphics().p("AgwHxQiIgNhzhWQhyhXgzh/Qgyh/AYiMQAYiNBZhnQBahnCIgrQCJgsCEAgQCAAfBjBgQBkBgAjB/QAdBmgQBrQgQBtg6BZQhKByiBA+QhrAzhuAAQgYAAgXgCg");
	var mask_graphics_20 = new cjs.Graphics().p("ACwIXQhKgRg5gmQgTgGgSgIIgJgFIgPgHIgQgGQgYgFgaAHQgGgCgQAHQgMADgMAAQgGgBgOACIgVABQgNAAgNAIQgrAQg1ACIgIAAQg5ADg5gQQg5gRg2glQgZgSgWgWQgZgXgUgcQgog2gVhDQgWhBABhHIABgEQACheAmhbQAihNA4hFIAQgSQBEhNBcg6QArgbBCghIAGgDQAjgRAbgKQAkgOAjgJQA/gPBKABQAhABAwAEIA3AIQBEAJAtAQQA6ARAvAbQAaAOAZASQASAOATAPQAnAiAmArQAwA2AfA4QAPAYAKAZQAJAUAHAUIASAhQAoBLAHBWIABAWQACA7gOA7QgRBFglA8IgNATQguBChDAtQhMAzhXARIgUAEQgfAFgfAAQgsAAgqgKg");
	var mask_graphics_21 = new cjs.Graphics().p("AGvJlQhhgFhWguQhXgug3hJQgWgNgVgPIgLgIQgMgKgFgCQgKgHgKgDQgagIgiASQgEABgXAOQgPAKgNADIgbAHQgPAEgKAFQgNAGgNAWQgrA2hAAkIgJAFQhGAlhQAIQhRAHhRgaQgngNgjgUQgmgUgigeQhBg3gphRQgphPgHhZIABgCQgJh0Awh2QAmhgBHhYIATgYQBSheBxhQQAvggBVgzIAIgEQAtgbAdgOQAugYAogNQBLgYBggFQAngCBBACIBFAEQBfAEAxAKQBOAMA9AaQAhAOAiAUQAZAPAZASQAxAkA3A0QBEBCAsA+QAUAdARAeQANAYALAZQAQARAPASQBFBWAVBqIAFAaQAKBKgOBLQgQBZgwBKIgQAXQg6BRhaAxQhnA5hvACIgbAAg");
	var mask_graphics_22 = new cjs.Graphics().p("AqxLOQhtgQhbg6Qhag6g8hdQg8hegOhqQgTiKA4iTQAyiCBlh4QBghxCHhkQAyglBphFQA+gqAhgTQA3ggAvgTQBWgiB2gKQBAgFCSAAQB5AAA3AEQBhAHBKAZQBIAYBKAwQA8AnBHA9QBZBNA4BFQAyA+AeBAQAXASAWAUQBjBgAkB+QAdBmgRBsQgQBtg6BZQhKByiBA+QiBA+iIgNQiIgNhyhWQhmhNgzhsQghgYgdgcIgTgSQgMgKgLgDQgggLgpAeIgeAZQgTAPgOAHIghANQgTAHgKAJQgOAMgOAkQgsBihTBJQhUBKhnAfQhEAUhHAAQgkAAgmgFg");
	var mask_graphics_23 = new cjs.Graphics().p("AnjOmQgYgCgZgHQgvgFg9gfIg5gbIgYgMQgpgYgjgZQgvgigogwQgsgwgig9QgagugVgzQgvhwgMiBQgMh/AYiFQAGglAKglQAZhmArhUQAfhAApg3QAog3AzgvIAHgFQAngwAwgvQAhgfAlgfQAvgoBJgzIA4gmIBAgqIAwgeIAbgRQAqgXAkgPIANgFQBAgYBRgLQAogGA3gDIBDgCQBJgBBCABIAmABQA1ADArAHQA8AHAtAQIAPAEQA8ARA5AcQAaANAYANQArAaAoAcQAjAcAfAeIASASIAkAdQAtAlAoAuQAbAgAVAhQAtBDAVBCIACAFQAZBLABBFIgBAGQAHAZAEAYQAJAwgHAsQgIA6gXAwIgLAUQggA2gvAiIgDACQgqAdgqALQgQAHgQAFIgHACQgJAAgFADQgHACgHADQgWAKgZAWIgXAUQgNALgMAJQgGAFgQAIQgMAHgKAHQgPAMgQARQgQARgSAQQgjAdgoAWIgnAnQgWAOgVAZQgXAWgWALIgLAHQgbATgXAKQghAWgXABQgJABgEACIgEAAQAAAGgOgOIgWgPIgGACQgPADgQACQgKgDgEADQgIABgIAFQgMAEgNAKQgQANgTAVQgFALgYAYQgRASgQANQgHAIgXAMIgBACQgTALgMALQgUASgVAfQgWAdgaAXQg9A6hPAeIgBAAQhPAghPABQgfAAgggGg");
	var mask_graphics_24 = new cjs.Graphics().p("AoGSOQgigLgjgTQgZgNgZgSQgqgVhDg9QgggcgYgTIgYgVQgpgogfgkQgrgygjhBQgkhAgbhPQgVg4gQg/QgjiDgIiYQgKiQAQiYQAFgsAHgqQATh9AmhfQAdhMArhAQAshCA7gzIAIgHQAog7A0g4QAjgnApgkQA5g1BNg3IBAgsIBKgyIA2gjIAfgSQAwgcAqgRIAOgFQBIgbBegKQAqgEBEgDIBNgBQBhgBA8ADIArADQA9AGAwAMQA+APA3AbIARAIQA7AcBAAtQAdATAZATQAvAlAmAmQAlAlAdAoIARAYQAUAPAUASQA0AvAmA5QAaAnASArQAlBTADBWIAAAFQAFBcgdBPIgDAGQgJAfgNAcQgaA2gsAqQg5A3hCAYQgPAGgQADQhSAUhPgXIgFgCQhIgXgugxQgWgGgUgJIgJgEQgMgHgEAAQgKgEgJAAQgbgBgiAaIgaAXQgQANgNAIIgbAMQgQAIgKAIQgOALgPAaQgPAXgSAVQghApgqAiQgNAdgKAiQgLAXgKAwQgKAqgLAZIgFAQIgSBNQgJA/AHAhQADAPAOAUIAIAMQAfAmAAACQAaAnAGAyIAAAKQgCAcgJAaQgFAIgCAMIgMAWIgRAeIgdAyQgHASgUAZQgQAWgQATQgKANgUAPIgCABIggAeIg0AyQgfAbgkAVQhVAyhjAKIAAAAQgaADgZAAQhIAAhBgWg");
	var mask_graphics_25 = new cjs.Graphics().p("AmlWpQh4gKhig9Qg/gnhAhEQgkglhJhaIhOhiQgqg4gcgwQhLiBgqjDQgtjMgJkGQgGigAIiuQALjVAqiIQA7i8B/hrIAKgIQAphGA3hCQBghxCHhkQAyglBphFQA+gqAhgTQA3ggAvgTQBWgiB2gKQA/gFCTAAQB5AAA3AEQBhAHBKAZQBIAYBKAwQA8AnBHA9QBZBNA4BFQAyA+AfBAQAWASAWAUQBjBgAkB/QAdBmgRBsQgQBtg6BZQhKByiBA+QiBA+iIgNQiIgNhyhWQhmhNgzhsQghgYgdgcIgTgSQgMgKgLgDQgggLgqAeIgeAZQgTAPgOAHIggANQgTAHgKAJQgOAMgOAkQgnBWhEBDQgFAngBAxQAAAfABBHQADBUACAqQAEBFAJA3QAPBoAkBBQAWAnAuA1QA+BHAMARQBGBcAWB2QAXB1geBwQgeBwhOBaQhPBahrArQhXAjhfAAQgXAAgWgCg");
	var mask_graphics_26 = new cjs.Graphics().p("AhbXCQgjgFgjgKQhXgXhYg0IgGgDQhKgshFhAQgpgjg1g6IgkgnQg8hFgfgoIgYgfIgJgOQgcghgYgiIgBgCQgcgrgjg+QgZgtgQgmQgUgqgPgqQgMgkgLgnQgYhSgPheQgbiegGi+IAAAAQgFh5AEiAQAChBAFg/QAGhKAKg+QAaiSA1hiIAEgHQAXg5Afg0QA8hmBYhNIAcgXIALgIQAZghAhgiIA6g9IAJgIQAbgZAagWQA4gtBHgmQAtgbBAgaIAYgLQA7gVA8gdIArgQQAogPAfgJQAWgHATgDQAhgIAggDQAXgDAYgBQAegCAgACQBFAHBGAMIAJACQAkAMAyANIApAJIBPAXQAzAPAjASQAqAQAXARQAWANATAOQAsAdAcAhIALAMQAfApAZAtIALAXQAMAkAQAkIAKAZQARApAHAXIAFAKIARAtIAOAGIAFAGIAIAJIAEAFIADAHQAEAMAAAYQAFAIgCAPIABAXQADAIgEAKQgBAKAAAKIADAoIgBAKQACA7gNA4QAAAfgCAiIgDAzIgDAYQgFA1gKAoQgKAugOApIgIAXQgQA0gSAnIAAABQgLAsgaArQgIAOgKAOQgWAegaAZQgJAHgIAJQgJAJgIAFIgNAJQgLABgBAFQgMAEgKAFIgDABQgMACgIACQgRAFgUgMQgKgHgGgNQgMgLgBgPIgEgFQgfhAAIhWQgJgSgGgVIgBgCQgFgLAAgDQgBgFgDgEIgDgEQgIgHgIgBQgGgBgKAGQAGgDgQAOQgGAGgFACIgCABQAEgCgRAFQgIADgCAEIgCAVIABAJQADAogGAqQgDASgFASQALAiANAuIABADQAPAiAMBAIANA0IAOBWIAJBGIAFBGIAFBZQAFA6AEArQACAUAGAVQAEASAEAXIAFARQACAOAEAKQAMAXgBAYQAGATAAAJIADAUQARBXgeBYIgIAaQgLAvggAtQgWAfgTAfQgQAQgJAPQgkAwg8AuIgxAlQgrAagcAUQhLAphPAWQhBAQg/ADIgbABQgxAAgzgJg");
	var mask_graphics_27 = new cjs.Graphics().p("AB1YPQhEgChIgRQgmgJgmgMQhbgdhpg8IgHgDQhXgyhMg+Qg2gog4g3IgpgqQhBhEgogzIgagkIgLgQQgggggegmIgBgCQgfgpgwhHQgjg1gSgjQgbgugTgtQgRglgOgrQgehYgUhrQghitgHjUIAAgBQgGiHAGiPQADhKAHhEQAIhTAPhEQAligBOhlIAGgHQAcg+Aog4QBHhqBohUIAhgaIALgIQAfgfApgkIBHg9IALgJQAhgZAfgTQBDgqBWgcQAwgVBTgRIAcgHQBQgOA6gSIAxgIQAugIAlAAQAZgBAXADQAkABAjAHQAaAEAaAHQAgAIAiAMQBLAeBBAfIAJAFIBRA3IAqATQApAVAmAYQAuAfAfAjQAhAfAQAhQAPAWAKAYQAZAzAEAvIACASQABA5gPAyIgJAYQgWAngVAaQgJAKgLAGQgbAXgdgGIgIgBQgUgDgLgMIABgNIgGgCIgGgFQgCgBAAgBQgBAAgBgBQAAAAAAAAQAAAAAAAAQgDgBgDACQgIAEgOAaQADAGgLASIgKAXQABAFgNALQgHAJgDAKIgIAqIgDAOQgLA/gdA5IgDBJIgCA6IgCAbQgDA/gGApQgFA2gGAtIgEAaQgFA+gCAtIAAAAQAXAqAHA0QACARAAASQAAAngJAoQgEAJgCAQIgDAWQgBAIAEAHQgHAAANAKQABAIAIAMIABACQgBAGAIAKQAQATAHgFQAHgCAMgKQABgJAVgOIABgDQAmg2BDg/IAdgcIABgCQAEgIAGgDQAEgEABgDIACgFQACgJAFgIQADgGACgCQAMgIgDAEQAEgBAEgDIABAAQAJgGgDAAQACgCAGAAQAKgBAIAIIAIAEQAiAUAdAhQAMAOAJAQQAdAfAbArIACADQAeAkAXA9QAMAcAKAbQARA0AKArQAIAnADAnQAEAoAAAmQAAAzgGAwQgGA/gLAxIgKAsQgDASgKAZQgDAKgCAJQgFAPgBAKQADAVgRAgQgDAUgGAMIgGAVQgZBYhPBHIgVAUQgfAjg6AgQgpAWgcAVQgZAMgKAKQgzAjhRAkIg+AdQg8AXgaAOQhbAghXAPQhBAKg7AAIgVAAg");
	var mask_graphics_28 = new cjs.Graphics().p("AgOZjQhKgIhRgWQgpgMgqgQQhegih6hDIgHgEQhlg3hTg8QhDgug6g0QgZgVgXgXQhFhEgxg/IgdgnIgMgRQgkgggkgpIgCgCQghgog9hQQgug9gTggQgjgzgXguQgVgogSguQgkhfgYh3Qgni8gIjsIAAgCQgGiUAHieQAEhTAIhJQALhdAUhIQAviuBnhoIAIgIQAjhBAvg+QBUhtB3hcIAlgcIAMgIQAkgfAzglQAzgnAggWIAMgIQAogaAkgSQBNgmBlgTQA1gMBlgJIAggEQBkgHA4gHIA7AAQA0AAApAIQAbAEAbAJQAnALAoARQAbAMAcAPQAhARAkAWQBRA1A9AyIAJAJQAqApAjArQAVANAWAQQAqAgAjAkQArAuAZA1QAZAtAJAwQAIAhACAiQAFBHgUA/IgHAWQgdBLg3A2QgOANgPAMQg5Aqg6AQQgYAGgZABQhIAGhBgkQgLgFgKgGQgwgfgegsQgHgPgGgRIgQgLIgVgSIgMgLQgHgFgHgBQgUgDgbAcQAAADgUAVQgMAOgJAJQgBADgVALQgOAIgGAKQgJANgIAgIgHAQQgYBFgsA6QgDAlgCAsIgBBAIAAAdQAABKgCApQgBA+ACAyIABAdQAEBHAOAyIABABQA5AoAmA+QANAVAKAVQAWAwAIA2QABAMAFAWQAEATAGALQAGALANAKQgDAAAaAPQAQALAZATIAFAEQALAKAXARQAwAiAjADQAXACAggIQANgGArgMIAFgDQBrgrB/gnIBJgTIAEgBIAYgHQAIgDAGgEIAIgFIAcgZQAPgNAMgIQASgNAKgGIAbgQIADgCIAZgPQANgGAPgFQAUgGASAAIAOgBQBBgBBAAZQAbAKAYAOQAuAaAoAoIADACQAtAnAjA7QARAcAPAeQAYA1AOAyQALArAEArQAFArgDAqQgDA5gNA2QgQBEgdA2QgMAYgPAXQgLATgXAcIgOATQgOARgFAKQgHASgfApQgNAVgLAOIgRAWQhBBaiBA1IgiAOQgzAWhUAUQg7ANglAMQgjAHgMAGQhBAVhnAbIhKAVQhNASgYAJQhrAYhfAJQgoADgmAAQgrAAgngEg");
	var mask_graphics_29 = new cjs.Graphics().p("AiSa+Qh6gSiJg4QhlgqiPhNQjah1h/hnQiBhphXh9IgOgUQgqgggrguQgjglhKhaIhOhiQgqg4gbgwQhMiBgpjDQgtjMgJkFQgHihAJiuQALjVAqiIQA6i8CAhrIAJgIQAphGA4hCQBfhxCHhkQAyglBphFQA+gqAigTQA2ggAvgTQBXgiB1gKQBAgFCUAAQB5AAA2AEQBiAHBJAZQBHAYBLAwQA8AnBHA9QBYBNA4BFQAyA+AfBAQAXARAVAVQBkBgAjB/QAdBmgQBsQgQBtg6BZQhKByiBA+QiBA+iIgNQiHgNhzhWQhlhNg0htQgggXgdgcIgUgSQgLgKgLgDQghgLgpAeIgfAZQgSAPgPAHIggANQgUAHgKAJQgNAMgPAkQgmBWhFBCQgEAogBAxQgBAfACBIQACBUADAqQAEBFAIA2QAPBoAkBBIABABQBbAmBIBIQBMBMAlBiIAQArQALAYANAOQANAOAWANIAoATQAfAPAqAaIBGAsQBRAwA9AKQAoAHAzgGQAZgCBBgMQDtgqD8gQQAtgCAXgIQAXgIApgfQBUg+A5giQBRgvBKgUQBpgdBvASQBvASBaA9QBaA9A6BhQA5BhALBsQALBtgmBqQgmBqhNBNQgTATgkAeIg4AxQgRAQguAxQgoApgZAVQh5BmjUAgQhGALhvAGIi1ALQhPAHh8ATIjKAeQiHARhuAAQhWAAhIgLg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(19).to({graphics:mask_graphics_19,x:234.5126,y:53.4345}).wait(1).to({graphics:mask_graphics_20,x:213.7853,y:45.758}).wait(1).to({graphics:mask_graphics_21,x:193.1438,y:39.9929}).wait(1).to({graphics:mask_graphics_22,x:172.4835,y:38.0223}).wait(1).to({graphics:mask_graphics_23,x:162.6531,y:59.75}).wait(1).to({graphics:mask_graphics_24,x:162.5098,y:84.5569}).wait(1).to({graphics:mask_graphics_25,x:164.6583,y:110.8193}).wait(1).to({graphics:mask_graphics_26,x:147.9004,y:121.375}).wait(1).to({graphics:mask_graphics_27,x:157.3375,y:128.6648}).wait(1).to({graphics:mask_graphics_28,x:188.1312,y:134.426}).wait(1).to({graphics:mask_graphics_29,x:218.9326,y:139.4281}).wait(1));

	// lent_3
	this.instance_3 = new lib.lent_3("synched",0);
	this.instance_3.setTransform(225.1,133.6,1,1,0,0,0,134.9,133.6);
	this.instance_3._off = true;

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(11));

	// lent_2_mask (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_7 = new cjs.Graphics().p("AhrDlQhKgjgnhDQgnhCAHhRQAHhSAxg7QAkgrA0gZQA0gZA4AAQA3AAA0AZQA0AYAkArQAkArAOA4QAPA4gLA2QgOBMg6A5Qg6A6hNANQgUAEgVAAQg2AAg2gag");
	var mask_1_graphics_8 = new cjs.Graphics().p("Ai5EWQg+gGgxgjQgRgMgOgPQgcgegSgpQgZg8AJhAQAMhWBHhKIAUgUQA5g0BIgdQAagLAcgHQAxgMAxgBQBEgBBBAWIARAGQA2AVApAiQAUAHASALIAQALQAkAZAXAkQANATAJAVQAHAUAFAUQAJArgHArQgCANgDANQgNAtgeAlQglAug1AYIgEABQg2AWg4gIIgSgDQgkADgigIIgHgCQgMgEgJgCQgKgDgKAAQgSgBgTAJQgKACgYAPQghAPgmADIgVAAIgXAAg");
	var mask_1_graphics_9 = new cjs.Graphics().p("AmGEqQhIgkgnhNQgnhNAOhPQAShnBpheQBzhmCZgkQCaglCPAsQBUAZA8AvQAoAFAmASQA1AYAjArQAkArAPA4QAOA3gKA3QgOBMg7A5Qg6A6hMANQhMANhKgjIgXgLQg1gEgvgZIgZgNQgPgHgLgBQgXgBgYATQgGAFgiAhQg6A5hUAOQgYAEgXAAQg6AAg0gag");
	var mask_1_graphics_10 = new cjs.Graphics().p("Ai1GIQgWgCgWgEQgegGgagKQg1gUgsgvIgRgTQgzhGgdhBIAAgDQgXg9gFgeQgKgzAGgsIAAgBQAJhAAng5QAmg3A5gkIAPgHQAagOAbgJQASgFARgCQBJgyBWgaQApgNAqgGQBHgLBEAIQA/AHA2AUQAfAFAeAKQAPAFAPAHQAXALAVAOQAiAXAYAeQASAWAMAYIALALQARAVAKAYQAFALADAMQAGAegDAaIgBAMQgHAdgQAVIAAABIgFAIQgPATgRANQgGAEgEAFIgFADIgFAEQgLAKgLARQgGAMgQAUQgMARgPAOIgEANIgFAVIgBALIAAAIQgCAGADAHQABAbgNAZIgGANQgMARgRAPQgWAVgiAJIgCAAIgSAFQgeAOgkAFQgTACgTgBQgSgDgOAAQgPgDgOABIgCAAQgcAAgeALQgFABgIAEQgQAFgYAJIgbAHQguAIguAAIgJAAg");
	var mask_1_graphics_11 = new cjs.Graphics().p("AhQHlQgQgBgSgDQhBgJg1gSQgagJgXgLQgggQgbgVQg0gmgnhFQgIgNgHgOQgrhogYhDIgBgEQgZhUgFgVQgMg9AFgzIAAgBQAHhNAvhBQAvhABHgdIASgHQAhgKAjgBQAWgBAWADQBTg6BlgaQAxgNAwgFQBUgIBPASQBKAQA5AiQAjAEAiAPQASAHAQAKQAaAPAVAUQAjAgATArQAPAgAEAhIAEAUQAEAkgKAhQgFAQgIAQQgUAmggAWIgOAJQgoAUgsgFIgDgBIgOgCQghAJghgGQgLgDgGAAIgIAAQgGgBgFABQgQAFgSARIgfAjQgQASgSAOIgBAQQAAAQAEALQADAGAEAFIAIAIQAEAFAPAHQApAYAVAlQAGAKAEALQAKAdgBAhQgBAtgaAmIgDADIgPAUQgbAfgnAUQgVALgWAFQgUAFgSADIghADIgDAAIhEAFIgRAAIgzgBg");
	var mask_1_graphics_12 = new cjs.Graphics().p("AhCJQQgrgIg7gWQhQgeg4ghQhGgogug0Qg7hEgmhzIg3jOIghh+QgQhIAEg5QAGhZA4hIQA5hLBTgXQAygOA2AIQAbAEAZAKQBfhDB0gbQCaglCQAsQBUAZA7AvQApAFAmASQA0AYAkArQAkArAOA4QAPA4gLA3QgOBMg6A5Qg6A6hNAMQhMANhKgiIgXgLQg1gEgvgZIgZgNQgOgHgMgBQgYgBgYATQgGAFggAhQgUAUgXANIADATQAEAUAKALQAKANATAIQAKAEAbAGQBRAVA3AxQA1AxAUBJQAUBJgVBFQgVBFg6AxQg6AxhHAJQgRACgRAAQggAAglgIg");
	var mask_1_graphics_13 = new cjs.Graphics().p("ACGJeQgrgDg3gMIgVgFQhegYhFgiIgJgFQg/ghgqgrIgZgRIgSgNQgugjgjgtQgfgkgXgqIgIgRQgihKgWhLIgShDIgZhcIgOg3QgHgegDgQQgKg4ADguQAFhGAkg7QARgcAXgYQAZgaAegRQAkgUAngHQAVgEAVgBIAEgDQA3gXA9gEQAagBAaADIAGABQBogxBugFQAUgBAUABQAqABAmAJQAggBAfAGQArAHAlASQAlARAdAZIAPAOQATATAOAUQAcAnAGAnIABAFQALASAGARIADAGQAFAUgDAOIAAACIgBAGQgEARgIAPIgEAHIgBACQgEADgDAGIgNAdQgBANgNAWIgLAWIgHANIgCAPIAAAZQAAAMADAKQgBAIAFAJQADASgCATQgBASgEASIgFANIgFAOIASAJIAIAEQAyAbAdAoQARAVALAYQAUAoADAvQADAegDAeQgCAWgFAUQgOAzgeAlIgFAHQgHAKgNALIgdAcQgPAQgWAVQgOAOgOALIgNAIQgVAOgbAJIg1AQIgoAJIgDAAQgaAGgQABQgTABgUAAIgkgBg");
	var mask_1_graphics_14 = new cjs.Graphics().p("AAXJyIgXgEQhugRhRgkIgLgFQhLgigugxIgggPIgWgMQhAgggtgnQgsgigggqIgNgRQguhIgehfIgUhMIgdhqIgRg9IgMg1QgNhAAEgzQAFhPAuhCQAWgfAbgYQAfgbAmgOQArgSAuABQAYAAAXAFIAHgFQA8giBEgOQAcgGAcgDIAIAAQB/gqB8ATIAtAJQAwAMAnAUQAkACAjAMQAwAQAkAeQAkAeAWApIALAWQAMAeADAeQAHA5gaAxIgDAGQgSAegbAQIgJAGQgiAQgkgIIgEgBIgMgDQgdAHgbgFQgIgCgEAAIgDAAQgJgCgHADQgPAEgQATQgEAJgXAcQgIAMgKAKIgMAMIABARQACARAFALQAFANALAIQAFAHAPAHQAWAOAQARQAQASAMAVIAIASQAJAKARANQAPALALADIAIABQAIABAPgHQAbgKgEgCQAAgCAVgHQANgFAHgGIACgCIAQgRIAGgGQAQgRAFgHQABgDAOgHQAKgGAEgGIABgBIANgWIABgDIAHgVIAAgCQAJgSAMgGQASgLANADIADABQAUgCASAGQAKADAKAFIAVAKIARAJIAqAYIAoAaIAIAGQAyApAUA3QALAcAEAfQAHAygOA5QgHAjgNAgQgKAXgNAVQghA1gwAdIgHAFQgKAHgVAIQgYALgQAMQgSANgcAaIghAaIgPAKQgXANgiAIIg9AMIguALIgDABQgjAKgNABQgnAIgtABIgPAAQguAAg0gHg");
	var mask_1_graphics_15 = new cjs.Graphics().p("AAAKZQiWgKhsguQhXglgyg3QgegIgkgOQhQgdg4ghQhGgpgug0Qg7hEgmhzIg3jNIghh+QgQhJAEg4QAGhZA4hJQA5hLBTgWQAygOA2AIQAbAEAZAJQBfhCB0gcQCbglCQAsQBTAaA8AvQAoAEAmASQA0AZAkArQAkAqAOA4QAPA4gLA3QgOBMg6A6Qg6A5hNANQhMANhJgiIgWgMQg2gEgvgZIgZgNQgOgHgMAAQgYgCgYAUQgGAEghAiQgUATgXAPIADATQAEATAKAMQAKAMAUAHQAKAEAbAHQBRAUA3AyQALAKAJALQAXAJAjAQQArASAhgBQAWgBAggJIA1gQIAugJQAcgFARgHQAUgIAjgWQAkgYASgIIAhgLQAVgHALgHQAQgJAQgSIAcgiQAwg2BHgVQBIgVBFATQBEATAzA3QAyA3AMBGQAPBbgxBtQggBGgwAyQg1A3hAAVIg1AOQggAHgTAKQgUAKgiAeQgjAdgUAKQgaANgpAGQguAFgXAFQgVAEghAKIg1AQQhJATheAAIg2gBg");
	var mask_1_graphics_16 = new cjs.Graphics().p("Ag8J9QgYgBgagEQgcgEgWgEIgTgEIgWgFQgYgDgOgGQg4gQgwgcIgrgJIgggJQhagZhCgiIAAgBQg+gggqgqIgdgWIgLgJQgrgkggguQgdgmgWgtIgGgMQgehMgVhGIgShCIgXhZIgOg1QgHgdgCgRQgKg1ADgsIAAgBQAFhEAig6QAQgaAVgXQAYgbAdgSQAigWAmgJQAUgEAUgCIABgBQA2gVA7gBQAcAAAbAFIABAAQBlg1BvgKIAfgCQAugCApAGQAfgBAeAFQAqAGAmAOQAlAPAfAWIAJAGQAZATATAWQAgAhAOAlIACABQASAOAOARIAJAOQALASAFATQACAFABAFIACAIQAAAWgFAVIgDAMIgEALIgLAfQgCAOgLAWIgCAEQgGAPgJAPIgDAOIgDAYIgCAWQgDAJABAJQgBALgFAMQgFATgJASIAOADQATgDAcgBIAHgBQAggFAXgKQAPgLASgJIALgHQAogZADgHIAFgEQAKgKAUgKQAPgKAJgJIAGgGQAHgIAJgNQAGgMAJgLIAGgKIAdgkQAEgIAVgNIAKgHQAKgIAGgHQAOgOAQgVIAXgdIAJgJQAggiAqgUQAegOAhgFQAVgEAUAAQA6gBA0AaQAMAFALAHQA0AfAnA6IAHAKQAoA+AKBKQAEAfgCAhQgCA8gZBMIgHAWQgVBBgaAqIgVAjQgbArgfAeQgUAUgVAPQgFAGgQAHQgKAHgOAIQgZANgRAOIgFAEQgUARgiAiIgFAFQgdAagYATIgRAKQgWANgbAKQgsANgZAOIgoASIgOAHIgyAZIgDACIgMAFIgCABQgqAZg0AQQgvAPg3AEIgNABIgcABIgpABQgWAAgZAFQgVADgSAAIgIAAg");
	var mask_1_graphics_17 = new cjs.Graphics().p("AgXLJQgjgBgWgCIgVAAIgYgBQgfADgMgDQg+gFg+gSIgxgHIgigHQhmgVhKgkIgBAAQhGgigtguIgjgUIgOgIQg3gigogqQgogkgcgtIgIgNQgohJgahVIgUhKIgbhjIgPg5IgLgyQgMg8AEgwIAAAAQAFhLApg/QATgdAZgXQAdgbAigRQAngTAsgDQAWgCAWADIADgCQA5gdA/gJQAegEAeAAIABAAQB3gvB5AIQASABARACQAxAGArAQQAiABAgAJQAuAMAlAYQAlAYAZAhIAGAKQAVAdAKAeQAQAugJArIAAADQgCAXgHASIgIAMQgNAQgQAGIgHACIgHACQgRANgTAGQgHAAgDADQgHABgFAFQgLAIgMASQgEALgSAaIgDAEQgKAQgNANIgBAQQABAPACALQACANAGAIQACAHAKAIQAHAKAFALQAMAXAEAaIABAPQACAJAHALIAEAHQAFAFADAAQABAAAHgGQAQgJgIgDQgEgDAMgHIACgEQAEgEACgEIACgEQAAgFAEgLQAHgOgBgIQgCgDAJgHIAAgBQAEgGACgFIABgGIABgOIgBgDQACgKgDgCQABgEACgBQABgBABAAQAAgBABAAQAAAAAAAAQABABgBAAIACgGIAEgJIABgEQAFgBAGAAQAKABANgDIAigLQANgHAWgGIAIgEQAqgVAZgHQAYgJATgSIADgDIAPgLQAPgQAVgSIAFgGQAZgXARgUQAMgVAOgMIAIgLQAegjADgNIAEgGQAHgRANgQQAJgPADgOQACgEABgFQACgLACgSQgBgQADgMIACgNIAOgxQACgNAPgQIAHgLIAOgUIAcgqQANgSAMgOIAKgKQAkglAxgTQAjgNAjgDQAXgCAWADQA/AGA2AmIAWARQAzApAkBGIAGALQAlBJAIBRQAEAjgCAjQgCA/gXBaIgGAZQgUBPgUArQgIAVgJAUQgWAzgZAnQgQAcgSAVQgFAKgMAKQgJALgLAKQgVAWgRATIgEAFQgVAZgiAlIgFAGIg3A2IgSAOQgWASgaAPQgpAXgcAVIgoAcIgNAKIgzAiIgDACIgMAIIgCABQgmApgzAaQgxAdg6AKIgNACIggADIgsAHQgWADgcANQgdANgVADQgVADgZAAIgIAAg");
	var mask_1_graphics_18 = new cjs.Graphics().p("AjwN4Ig2gFIgmgFQhwgQhUgmIgBgBQhPgjgvgyIgpgSIgQgHQhEgggwgmQgygjgkgtIgKgNQgyhHgghkIgVhQIgdhtIgRhAIgNg1QgOhCAEgzIAAgBQAFhSAxhDQAWggAcgXQAhgcAogOQAtgQAwACQAZABAYAGIAEgDQA9glBEgRQAfgIAhgEIABAAQCIgqCFAaIAmAJQA2AOArAaQAlADAjANQAxASAlAiQAjAhAUAtIAFANQAPAmABAmQABA8ggAxIgCADQgWAhgcASQgMAHgNAEQglANgmgHIgSgFIgPgEQgjAEghgJQgMgFgGAAQgKgDgJACQgRADgSATQgFAIgaAdIgFAFQgNAQgQANIABASQACARAGALQAGANANAIQAGAGASAHQARAIANAKQAgAWAVAeIAKASIAiAWIARAJQAPAGAMAAQAMAAATgIQAhgMgDgCQADgDAYgGIAJgEQALgEAHgEIAGgFQAJgGAPgOIAegbQACgDASgIIACgBQALgGAGgGIAGgGIALgSIACgEIALgVQAHgJAHgGQAIgHAHgDIAPgTIAUgaIAJgLIAPgLQANgJAOgLIAkgZQAPgNATgNIAIgGQAtgkAVgTQAVgWAQgmIADgFQAGgMAGgQIAag/IADgKIAdhJQAJgeAIgPIAGgPQAUgtADgTIACgJIALgtQADgVgCgTIgBgLIgJglQgGgUgDgOQgCgJgBgGQgDgfACgfQAAgRAJgVIAFgOIALgZQAKgZAQgXQANgUAOgQIALgMQAognA4gSQAngNAnAAQAZAAAYAFQBEAPA3AwIAWAXQAxAzAiBSIAFAMQAhBTAHBZQADAmgCAnQgCBAgVBoIgFAcQgSBdgOAsIgNAwQgSA7gTAxQgNAjgNAbQgFANgIANQgIAPgJAOIghA2IgFAGQgVAhghAoIgGAHQgXAagiAlIgSASQgXAWgZAWQglAfgfAeIgoAkIgOANIgyAtIgDACIgNAJIgBADQgjA3gyAmQgzAqg9AQIgOACIgjAHQgcAFgTAHQgVAHggAVQgfAVgVAGQgZAIgkADIg+AEIgWACIgbAFQgmAIgKgBQgeAEggAAQgnAAgqgFg");
	var mask_1_graphics_19 = new cjs.Graphics().p("Aj4Q4QiWgJhsgvQhXgkgzg4QgdgIgkgNQhQgeg5ghQhGgogtg0Qg8hEglhzIg3jOIghh/QgQhIAEg5QAGhZA3hHQA5hLBTgXQAzgOA1AIQAcAEAZAJQBehCB1gbQCbglCPAsQBUAZA8AvQAoAFAmASQA1AYAiArQAkArAPA3QAOA4gKA3QgOBMg7A5Qg5A6hMANQhMANhKgjIgXgMQg1gDgvgZIgZgNQgPgHgMgBQgXgBgYATQgGAFgiAhQgTATgXAPIACATQAFAUAJALQAKANAUAIQAKAEAbAGQBSAVA2AxQALAKAKALQAXAJAiAQQAtASAggBQAWAAAggKIA1gQIAugJQAcgFARgGQAUgIAigXQAkgYATgHIAhgMQAUgGAMgHQAPgKARgTIAcgiQAXgaAdgSQAVgcAqgvICTijQAvg1ARgfQASghAOg6QAOg8AOhjQASh7AHglQAPhUACgaQAGg+gPguQgHgWgTgkQgWgpgGgRQgahBANhJQAOhJAvg0QAwg0BHgUQBIgTBDAUQBXAaBABTQAzBCAgBnQApCFgGCMQgCBDgTB0IgcC3QgRBngSBOQgPBAgOAsQgSA6gYAtQgYAvgpA1QgYAgg1A9IibCyQgoAvgZAXIgPAOIgCADQgfBGgwAyQg1A4hBAVIg0ANQggAIgTAJQgUAKgjAeQgiAdgVALQgZAMgpAGQgvAGgXAEQgVAEggAKIg0AQQhKAUheAAIg2gCg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(7).to({graphics:mask_1_graphics_7,x:96.0672,y:107.4029}).wait(1).to({graphics:mask_1_graphics_8,x:82.2061,y:105.0854}).wait(1).to({graphics:mask_1_graphics_9,x:68.3356,y:104.9009}).wait(1).to({graphics:mask_1_graphics_10,x:60.4349,y:112.2613}).wait(1).to({graphics:mask_1_graphics_11,x:58.9857,y:121.5125}).wait(1).to({graphics:mask_1_graphics_12,x:59.5805,y:132.5078}).wait(1).to({graphics:mask_1_graphics_13,x:55.6688,y:135.7442}).wait(1).to({graphics:mask_1_graphics_14,x:71.7324,y:137.6379}).wait(1).to({graphics:mask_1_graphics_15,x:88.8698,y:139.1565}).wait(1).to({graphics:mask_1_graphics_16,x:95.0845,y:138.41}).wait(1).to({graphics:mask_1_graphics_17,x:101.3059,y:129.775}).wait(1).to({graphics:mask_1_graphics_18,x:107.514,y:113.3081}).wait(1).to({graphics:mask_1_graphics_19,x:113.7175,y:97.6452}).wait(11));

	// lent_2
	this.instance_4 = new lib.lent_2("synched",0);
	this.instance_4.setTransform(121.55,92.55,1,1,0,0,0,89.5,85.2);
	this.instance_4._off = true;

	var maskedShapeInstanceList = [this.instance_4];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(7).to({_off:false},0).wait(23));

	// lent_1_mask (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_1 = new cjs.Graphics().p("AtpKNIOD2hINQIRIuDWhg");
	var mask_2_graphics_2 = new cjs.Graphics().p("ArkOFIIU5OIO1E5IoUZOg");
	var mask_2_graphics_3 = new cjs.Graphics().p("Ao1RcICH6eIPkBPIiHaeg");
	var mask_2_graphics_4 = new cjs.Graphics().p("Ap0nXIPaifIEPaNIvaCfg");
	var mask_2_graphics_5 = new cjs.Graphics().p("AsWlmIOYmFIKVYeIuYGEg");
	var mask_2_graphics_6 = new cjs.Graphics().p("AuLjOIMjpUIP0VUIsjJUg");
	var mask_2_graphics_7 = new cjs.Graphics().p("AvMgYIJ/sBIUaQ+Ip/MBg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(1).to({graphics:mask_2_graphics_1,x:-68.4543,y:118.2309}).wait(1).to({graphics:mask_2_graphics_2,x:-50.0858,y:121.3759}).wait(1).to({graphics:mask_2_graphics_3,x:-30.23,y:119.481}).wait(1).to({graphics:mask_2_graphics_4,x:-10.0173,y:120.6124}).wait(1).to({graphics:mask_2_graphics_5,x:9.4013,y:120.7083}).wait(1).to({graphics:mask_2_graphics_6,x:26.9202,y:115.8023}).wait(1).to({graphics:mask_2_graphics_7,x:41.5736,y:106.1547}).wait(23));

	// lent_1
	this.instance_5 = new lib.lent_1("synched",0);
	this.instance_5.setTransform(35,117.8,1,1,0,0,0,35,18.2);
	this.instance_5._off = true;

	var maskedShapeInstanceList = [this.instance_5];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).wait(29));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,360,267.1);


(lib.legal = function(mode,startPosition,loop,reversed) {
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
	this.frame_50 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(50).call(this.frame_50).wait(1));

	// st
	this.instance = new lib.legal_text();
	this.instance.setTransform(77.1,40.6,1,1,0,0,0,77.1,40.6);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(50));

	// legal_text
	this.instance_1 = new lib.legal_text();
	this.instance_1.setTransform(77.1,45.6,1,1,0,0,0,77.1,40.6);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(19).to({_off:false},0).to({y:40.6,alpha:0.5},20,cjs.Ease.quartInOut).wait(12));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,244,58.5);


(lib.icon_price_info = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_price_text();
	this.instance.setTransform(138.1,51.95,1,1,0,0,0,62.4,8.9);

	this.instance_1 = new lib.icon_price_rect();
	this.instance_1.setTransform(109,36,1,1,0,0,0,109,36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_price_info, new cjs.Rectangle(0,0,217.9,72), null);


(lib.icon_price_fix = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1,out:15};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14).call(this.frame_14).wait(16));

	// icon_price_img
	this.instance = new lib.icon_price_img("synched",0);
	this.instance.setTransform(10.5,91.2,1,1,0,0,0,10.5,91.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.19,scaleY:1.19},14,cjs.Ease.quartInOut).to({scaleX:1,scaleY:1},15,cjs.Ease.quartInOut).wait(1));

	// icon_price_text_in
	this.instance_1 = new lib.icon_price_text();
	this.instance_1.setTransform(144.1,79,1,1,0,0,0,62.4,8.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:62.5,scaleX:1.05,scaleY:1.05,x:144.15},14,cjs.Ease.quartInOut).to({regX:62.4,scaleX:1,scaleY:1,x:144.1},15,cjs.Ease.quartInOut).wait(1));

	// icon_price_rect
	this.instance_2 = new lib.icon_price_rect();
	this.instance_2.setTransform(115,63.05,1,1,0,0,0,109,36);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2,-17.3,225.9,119);


(lib.icon_price_1 = function(mode,startPosition,loop,reversed) {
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
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29).call(this.frame_29).wait(1));

	// st
	this.instance = new lib.icon_price_img("synched",0);
	this.instance.setTransform(53.5,50,1,1,0,0,0,53.5,50);

	this.instance_1 = new lib.icon_price_info();
	this.instance_1.setTransform(115,63.05,1,1,0,0,0,109,36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(29));

	// icon_price_img
	this.instance_2 = new lib.icon_price_img("synched",0);
	this.instance_2.setTransform(10.5,91.2,0.22,0.22,0,0,0,10.5,91.2);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({scaleX:1,scaleY:1},18,cjs.Ease.backOut).wait(11));

	// icon_price_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_8 = new cjs.Graphics().p("A2TFoIAAhGIBfAAIAAAAQAzgBApgHIAAAAQA0gIAggRIAAAAQAqgVANgjIAAAAIABgDIAEgUIABAAQAPAAAHgCIAAAAQAUgGAMgPIAAAAQAMgPAAgVIAAAAQABgQgEgSIAAAAIAIgDIACgBQAfgPAHgxIAAAAQADgPAAgYIAAAAQAxgYAfgKIAAAAQAegJAOgSIAAAAQAHgHAEgKIAAAAQAaAUAhAGIAAAAIAGACQAYAEAYABIAAAAQBFAAA8gjIAAAAQA0gfAXgpIAAAAIABgBQAshXgRhEIAAAAQgEgPgHgOIAAAAIeUAAIAALPgAugkRIANgIIgBAJg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(8).to({graphics:mask_graphics_8,x:154.2753,y:69.0498}).wait(22));

	// icon_price_info
	this.instance_3 = new lib.icon_price_info();
	this.instance_3.setTransform(-73,63.05,1,1,0,0,0,109,36);
	this.instance_3._off = true;

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(8).to({_off:false},0).to({x:115},21,cjs.Ease.quartInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.7,-6.9,224.6,107.7);


(lib.icon_point_info = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_point_text();
	this.instance.setTransform(168.1,22.05,1,1,0,0,0,61.4,8.9);

	this.instance_1 = new lib.icon_point_rect();
	this.instance_1.setTransform(123.6,24.1,1,1,0,0,0,123.6,24.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_point_info, new cjs.Rectangle(0,0,247.2,48.2), null);


(lib.icon_point_fix = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1,"out":15};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14).call(this.frame_14).wait(16));

	// icon_point_img
	this.instance = new lib.icon_point_img("synched",0);
	this.instance.setTransform(29.5,80.1,1,1,0,0,0,29.5,80.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:80,scaleX:1.12,scaleY:1.12,y:80.05},14,cjs.Ease.quartInOut).to({regY:80.1,scaleX:1,scaleY:1,y:80.1},15,cjs.Ease.quartInOut).wait(1));

	// icon_point_text_in
	this.instance_1 = new lib.icon_point_text();
	this.instance_1.setTransform(168.1,63.9,1,1,0,0,0,61.4,8.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:9,scaleX:1.05,scaleY:1.05,x:168.05,y:63.95},14,cjs.Ease.quartInOut).to({regY:8.9,scaleX:1,scaleY:1,x:168.1,y:63.9},15,cjs.Ease.quartInOut).wait(1));

	// icon_point_rect
	this.instance_2 = new lib.icon_point_rect();
	this.instance_2.setTransform(123.6,65.95,1,1,0,0,0,123.6,24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.5,-9.6,250.7,102.1);


(lib.icon_point_1 = function(mode,startPosition,loop,reversed) {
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
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29).call(this.frame_29).wait(1));

	// st
	this.instance = new lib.icon_point_img("synched",0);
	this.instance.setTransform(50.2,45.5,1,1,0,0,0,50.2,45.5);

	this.instance_1 = new lib.icon_point_info();
	this.instance_1.setTransform(123.6,65.95,1,1,0,0,0,123.6,24.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(29));

	// icon_point_img
	this.instance_2 = new lib.icon_point_img("synched",0);
	this.instance_2.setTransform(29.5,80.1,0.28,0.28,0,0,0,29.4,80.2);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({regX:29.5,regY:80.1,scaleX:1,scaleY:1},18,cjs.Ease.backOut).wait(11));

	// icon_point_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_9 = new cjs.Graphics().p("AwoH8IAAhtIAEAAIATgBIHjhlQAMgCALgKQAIgIAFgKQAGgNAAgLIAAgIIgBgBQgDgQgNgKIiziPIA3gcQA+ggA0gqQBPhDAghOIAAgBQAQg0gBguIb2AAIAAMVg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(9).to({graphics:mask_graphics_9,x:136.5,y:50.775}).wait(21));

	// icon_point_info
	this.instance_3 = new lib.icon_point_info();
	this.instance_3.setTransform(-74.4,65.95,1,1,0,0,0,123.6,24.1);
	this.instance_3._off = true;

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(9).to({_off:false},0).to({x:123.6},20,cjs.Ease.quartInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2,-5.7,249.2,97.5);


(lib.icon_drive_info = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_drive_text();
	this.instance.setTransform(76.65,40.35,1,1,0,0,0,60.2,8.9);

	this.instance_1 = new lib.icon_drive_rect();
	this.instance_1.setTransform(117.2,35.4,1,1,0,0,0,117.2,35.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.icon_drive_info, new cjs.Rectangle(0,0,234.5,70.7), null);


(lib.icon_drive_fix = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1,"out":15};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14).call(this.frame_14).wait(16));

	// icon_drive_img
	this.instance = new lib.icon_drive_img("synched",0);
	this.instance.setTransform(227,65,1,1,0,0,0,86,65);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.07,scaleY:1.07,x:226.95},14,cjs.Ease.quartInOut).to({scaleX:1,scaleY:1,x:227},15,cjs.Ease.quartInOut).wait(1));

	// icon_drive_text_in
	this.instance_1 = new lib.icon_drive_text();
	this.instance_1.setTransform(76.65,40.65,1,1,0,0,0,60.2,8.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:9,scaleX:1.05,scaleY:1.05,x:76.6,y:40.7},14,cjs.Ease.quartInOut).to({regY:8.9,scaleX:1,scaleY:1,x:76.65,y:40.65},15,cjs.Ease.quartInOut).wait(1));

	// icon_drive_rect
	this.instance_2 = new lib.icon_drive_rect();
	this.instance_2.setTransform(117.2,35.7,1,1,0,0,0,117.2,35.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-4.5,242.6,79.2);


(lib.icon_drive_1 = function(mode,startPosition,loop,reversed) {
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
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29).call(this.frame_29).wait(1));

	// st
	this.instance = new lib.icon_drive_img("synched",0);
	this.instance.setTransform(191.2,37,1,1,0,0,0,50.2,37);

	this.instance_1 = new lib.icon_drive_info();
	this.instance_1.setTransform(117.2,35.7,1,1,0,0,0,117.2,35.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(29));

	// icon_drive_img
	this.instance_2 = new lib.icon_drive_img("synched",0);
	this.instance_2.setTransform(226.95,65.05,0.47,0.47,0,0,0,86,65);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({scaleX:1,scaleY:1,x:227,y:65},18,cjs.Ease.backOut).wait(11));

	// icon_drive_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_9 = new cjs.Graphics().p("Ax/H8IAAv3MAibAAAIAACyQgPgBgOAFQgPAHgLANQgLAOgDARQgDAQAFARIBKHYIABAHQALA1AoAkQATARAWAKIAACag");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(9).to({graphics:mask_graphics_9,x:45.275,y:33.3}).wait(21));

	// icon_drive_info
	this.instance_3 = new lib.icon_drive_info();
	this.instance_3.setTransform(288.2,35.7,1,1,0,0,0,117.2,35.4);
	this.instance_3._off = true;

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(9).to({_off:false},0).to({x:117.2},20,cjs.Ease.quartInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-3.3,242.2,77.89999999999999);


(lib.heart = function(mode,startPosition,loop,reversed) {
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
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29).call(this.frame_29).wait(1));

	// st
	this.instance = new lib.heart_shape_3("synched",0);
	this.instance.setTransform(52.35,24.45,1,1,0,0,0,8.1,16);

	this.instance_1 = new lib.heart_shape_2("synched",0);
	this.instance_1.setTransform(36.3,22.6,1,1,0,0,0,10.4,22.6);

	this.instance_2 = new lib.heart_shape_1("synched",0);
	this.instance_2.setTransform(20.7,24.9,1,1,0,0,0,20.7,20.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(29));

	// heart_shape_2_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_19 = new cjs.Graphics().p("AgtBeQgbgNgQgZQgPgZAAgeQgBgeAPgYQAPgZAbgOQAbgOAcACQAdADAZASQAYASALAbQAJAWgCAYQgCAagMAUQgNAVgVANQgWAOgYACIgKABQgXAAgWgLg");
	var mask_graphics_20 = new cjs.Graphics().p("AghB7IgHgBQgMgBgLgFQgRgGgNgNIgFgEQgKgLgGgOQgIgSAAgUQAAgSAFgOQAEgPAIgQIACgDQAIgQAJgLQALgOAOgKIABgBIAWgQQATgLASgEIAGgBQAdgHAaAKQATAHAPAOQAKAJAHAMIAGAOQAHAUgCAWQgCAVgLATIgJANIgFAGQgJALgNAOQgHAHgGAEIgDADQgIAGgKALQgKAHgKAFIgCACIgGADIgKAEIgBABIgFACQgLAEgMAAIgFgBg");
	var mask_graphics_21 = new cjs.Graphics().p("Ag/CXQgUgDgSgNIgGgEQgOgMgIgQQgLgVAAgXQAAgUAHgSQAFgQAJgTIACgDQAKgVAIgMQAMgTANgNIABgBIAYgXQAVgTARgIIAIgEQAegRAfAEIABAAQAXACAUAPQANAJAJANQAFAIAEAIQAKAXgDAaQgDAagOAUIgMAOIgHAHIgZAdIgOAPIgDAEQgHAGgLASIgSAUIgCAEIgGAFIgJAJIgDACIgEAEQgMAKgRAEIgHAAIgOABIgPgBg");
	var mask_graphics_22 = new cjs.Graphics().p("Ag+C5QgZAAgWgNIgHgEQgSgNgLgSQgNgWAAgbQAAgYAJgUQAFgRALgYIACgDQALgZAIgOQAMgXAMgQIABgBIAagfQAXgZARgNIAIgHQAigbAjgCIABAAQAcgCAZAPQAQAJAMAPQAGAHAFAKQANAZgEAfQgDAegSAWIgPAQIgIAHIgeAiIgOASIgDAFQgGAHgLAYIgRAcIgDAGIgEAIIgJANIgDADIgEAGQgNAQgTAIIgGADQgQAFgPAAIgDAAg");
	var mask_graphics_23 = new cjs.Graphics().p("Ah1DRQgcgNgPgYQgQgZAAgeQAAgbALgWQAGgTAMgcIAVgwQANgcAMgTQAIgMAUgbQAggpATgSQAlgmAogIQAggGAfAPQAfAPAQAdQAPAcgEAjQgEAigVAYIgcAaQgKAKgXAcIgTAbQgEAHgMAgIgPAjIgHASIgJASIgCAFIgFAIQgNAVgUANQgVAOgYACIgLAAQgXAAgWgLg");
	var mask_graphics_24 = new cjs.Graphics().p("AhdDbQgPgBgPgGQgJgEgJgFQgSgLgMgRIgFgJQgNgWAAgbIAAAAQAAgYAJgUIADgJIAMghIAHgQIAMgaIAMgZIAJgTQAIgOAMgRIABgCIAdglIAQgUQAXgbASgNQAKgHAJgGQARgJASgDIABgBQAQgGARgBIASABQAZADAVAPIAFACQAQAMANAWIAIAPQAHAPADAMQAEATgBAXQAAAKgCAKQgEAagLASIgIALIgQATIgWAXIgQAPQgOAOgKAFIgCACQgKAEgPASIgHAEIgPAJQgDABgEAEIgCAGIgBADIgIAQIgDAFIgEAJIgBABIgIAPQgEAIgFAFIgEAEIgGAGIgCABQgPAOgSAGIgMAEQgMACgLAAIgHAAg");
	var mask_graphics_25 = new cjs.Graphics().p("AiADXQgKgDgLgGQgUgLgNgSIgGgIQgOgYAAgcIAAAAQAAgaAKgVIAEgJQAEgPAJgUIAHgRIANgcIAMgZIALgUQAIgOAPgUIABgCIAegmIASgVQAYgaAXgMQALgHAKgEQAUgGATABIACgBQASgGATACQAKAAAJADQAbAHATASIAEAEQAMAMANAbIAHARQAHARADAMQAFATABAZIgBAWQgCAdgHATIgGANQgGAMgJALQgIALgOAMQgJAIgKAGQgRALgOACIgCABIgkAFIgJgBQgLgCgJgEIgHgFIgEAJIgBACIgHASIgDAFIgEAJIgBABIgHARQgEAJgFAHIgDAEIgFAHIgCACQgOAQgTAJIgNAGQgPAFgQAAIgDAAQgOAAgOgEg");
	var mask_graphics_26 = new cjs.Graphics().p("AidDSQgcgNgPgZQgQgZAAgeQAAgbALgWQAGgTAMgcIAVgwQANgbAMgTQAIgNAUgaQAggpATgTQAmgmAngHQAWgEAVAFIABAAQAegIAgALQAfAMASAZQAJAOAMAgQAMAhAFAQQAGAcACArQABAsgIAXQgKAegbAUQgcAUgfAAQggABgcgTQgVgPgMgUIgFAMIgPAjIgGATIgJASIgCAEIgFAIQgNAVgVANQgVAOgYACIgLABQgXAAgWgLg");
	var mask_graphics_27 = new cjs.Graphics().p("AhoDaQgcADgZgNQgcgNgPgZQgQgZAAgeQAAgbALgWQAGgTAMgcIAVgwQANgbAMgTQAIgNAUgaQAggpATgTQAmgmAngHQAVgEAWAFIABAAQAegIAgALQAfAMASAZQAJAOAMAgQAMAhAFAQQAGAcACArQABAigGAUQgEAYgRASQgRAVgXAIQgXAHgXgFIgfgLIgeAoIgSAhIgPAUQgJALgKAFQgIADgIgBQgJAAgHgDQgOAJgRABIgJABQgMAAgLgFg");
	var mask_graphics_28 = new cjs.Graphics().p("AghD0QgPgDgMgKQgPgEgNgJQgMgKgIgOQgZABgYgMQgcgNgPgYQgQgZAAgeQAAgbALgWQAGgTAMgbIAVgxQANgcAMgTQAIgMAUgbQAggpATgSQAmgmAngIQAVgEAWAGIABgBQAegIAgAMQAfALASAaQAJANAMAgQAMAhAFARQAGAcACAqQABAagDAPQABATgHAQQgGAWgOAPQgOAOgTAIQgNAEgRAKIg1BDIgWAfIgWAWQgPALgQAEIgJAAQgLAAgKgDg");
	var mask_graphics_29 = new cjs.Graphics().p("AgvEOQgVgIgRgQQgQgQgIgVQgIgVABgXQgYABgXgMQgbgNgQgYQgPgZAAgeQgBgbAMgWQAFgSAMgcIAWgxQANgcAMgTQAIgMAUgbQAggpASgSQAmgmAngIQAWgEAVAGIACgBQAegIAfAMQAfALASAaQAJANANAgQAMAhAEARQAHAcACAqIgBAdQAHANADAOQAFAWgFAWQgFAVgOAWQgJANgUAZIhOBfQgQATgJAJQgPAPgOAJQgUALgWACIgKABQgSAAgRgGg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(19).to({graphics:mask_graphics_19,x:36.8424,y:30.0648}).wait(1).to({graphics:mask_graphics_20,x:38.6563,y:27.2021}).wait(1).to({graphics:mask_graphics_21,x:40.475,y:24.2994}).wait(1).to({graphics:mask_graphics_22,x:42.2859,y:21.4199}).wait(1).to({graphics:mask_graphics_23,x:44.0902,y:18.5166}).wait(1).to({graphics:mask_graphics_24,x:45.3578,y:18.5361}).wait(1).to({graphics:mask_graphics_25,x:46.6739,y:18.5123}).wait(1).to({graphics:mask_graphics_26,x:48.0547,y:18.4882}).wait(1).to({graphics:mask_graphics_27,x:48.0561,y:18.6956}).wait(1).to({graphics:mask_graphics_28,x:48.0525,y:21.1417}).wait(1).to({graphics:mask_graphics_29,x:48.6308,y:24.007}).wait(1));

	// heart_shape_3
	this.instance_3 = new lib.heart_shape_3("synched",0);
	this.instance_3.setTransform(52.35,24.45,1,1,0,0,0,8.1,16);
	this.instance_3._off = true;

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(11));

	// heart_shape_2_mask (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_9 = new cjs.Graphics().p("AgZBlQgZgGgSgRQgYgUgIggQgIggALgdQALgeAbgTQAbgTAfgBQAbAAAaAOQAaAPAOAZQAMAVABAZQABAZgKAWQgKAWgUAQQgUARgYAFQgKACgLAAQgNAAgNgEg");
	var mask_1_graphics_10 = new cjs.Graphics().p("AAEByQgOABgTgFIgWgIIgMgGQgHgEgHgGIgNgMIgIgHQgOgPgJgNQgNgTgFgUIAAAAQgEgRADgRQACgSAJgPIAFgJQAHgKAJgIQANgKAPgFIASgEIAMAAQAQAAANAFQAIABAKAGIAFADIADACIAHACQAEABAGAAQARAAAOAEQAJAAAKACIABAAQASAGAPALQANALAIANIAEAHQAIAPACARQABAKgBALIgCALQgDAQgJANQgFAIgFAGQgGAGgGAEQgIAGgKAEQgJAGgMAFIgBABQgHAFgYAEIgbAFIgCABIgBgBg");
	var mask_1_graphics_11 = new cjs.Graphics().p("AgLCHQgPgBgZgKQgPgGgKgFQgIgEgGgFQgHgFgIgJIgOgQIgIgJQgSgVgJgOQgRgYgGgXIAAAAQgEgVAFgWQAFgVANgRIAIgJQAKgLAOgGQATgKAUAAQAMgBAMACIAPAFQASAHANANQAHAGAKANIAGAGIAEADIAHAFQAFACAIgBQAUgCARADQAMgCANAAIACAAQAWADAUANQARAMALAQIAEAHQAKASACAVQAAANgCANQgBAHgDAHQgHATgOAPQgHAHgIAGQgIAGgKADQgMAFgMABQgMAFgQAEIgCAAQgEAEglADQgVACgLAAIgEAAg");
	var mask_1_graphics_12 = new cjs.Graphics().p("AgaCfQgRgDgfgPQgegOgNgMQgIgHgIgMIgPgUIgog0QgWgdgFgbQgFgYAIgaQAHgZASgSQASgTAZgIQAYgJAaAEQAZADAWAOQAWAOANAWIAQAdIAKAPQAGAGACABQAGADAKgCQAYgEATACQAPgFAQAAQAcgBAaAPQAZAPAOAYQAMAVABAZQABAZgKAXQgKAWgUAQQgTAQgYAFQgQADgQgBQgQAFgVACIgyADIgaABIgRgBg");
	var mask_1_graphics_13 = new cjs.Graphics().p("AgFDQIgIgCQgPgDgXgLIgKgFQgNgGgJgGIgPgMIgKgKIgEgEIgQgUIgNgSIgFgGQgNgSgIgPQgMgRgIgQIgCgDQgSghgEgjQgEgbAHggIADgQQAHgXAKgQIAFgHQAMgQAQgMIAIgGQAXgPAYgDIAGgBQAbgEAZAKIAEABQAUAJAPAQIAJAMQAIALAHASIADAGIAHATIAEAKIAEADQABADADABQAHAGADAFQAAABAAAAQAAABAAAAQABABAAAAQAAABABAAIADADIABAAQAJACAJAKIAFAFIAOANQAGAEAHAHIAFAGIAEADIAPANQAIAIAIALIAIALIAEAGIABABQAEAEAFACQALAIAIAMIAEADIAGAGQAJANADAQIAAABQADAQgDAQQgBAGgDAGQgDAJgGAIQgIANgNAJIgBABQgNAJgRAEIgBABQgQAIgUADIgEABQgFABgQAAQgMACgQABIgKABIgcABIgOAAIgKAAg");
	var mask_1_graphics_14 = new cjs.Graphics().p("AABEDIgIgBQgQgDgbgMIgMgGQgRgJgJgHQgIgGgHgKIgLgMIgEgFIgSgXIgQgWIgFgGQgPgWgGgTQgOgQgJgWIgCgEQgQgngDgrQgCgeAGgmIADgUQAFgdAIgTIAEgJQAKgUARgSIAIgIQAWgVAagKIAGgDQAfgKAfAHIAFABQAXAHATASQAFAGAFAHQALANAGATIACAIIAEAYQACAHgBAFIABAGIgBAIQgBAOgIAKQgEAFgBADIABAGIAAAAQADAJAEAVIACAJQADANAFAJIAJASIAFAHIAFAEQAJAIAGAJQAHAIAJAQIAKAOIAFAFIACABQAEADAHABQATACANAHIAJgBIALADQASAGAOAPIABABQAPAPAFAVIACAOQAAALgCAMQgEATgLAPIgBACQgLAPgRAJIgCACQgSAMgWAEIgFABQgIABgPAAQgOADgTACIgMABIggABIgQABIgNgBg");
	var mask_1_graphics_15 = new cjs.Graphics().p("AgHE3QgQgCgfgPQgegOgNgMQgIgHgJgMIgPgVIgngzQgVgdgGgaQgQgTgKgfQgOgrgCg1QgBgoAHg8QAFgsAIgXQAIgYARgYQAagkAggTQAmgWAnAFQAfAEAYAVQAXAWAIAdQAIAegKAeQgKAfgXATQgJAHgCAEQgBACgBAIQgDAUgDApQgBATACANQABAIAGAPIADAJQANAMAJAPIAQAdIAKAPQAGAGADABQAFACAKgCQAZgDATACQAPgFAPgBQAcAAAaAOQAaAPAOAZQAMAVABAZQABAagKAWQgKAWgUAQQgUARgYAFQgPADgQgBQgQAFgWACIgyACIgaABIgRgBg");
	var mask_1_graphics_16 = new cjs.Graphics().p("AAdE7IgGAAIgogKIgFgCQgRgEgLgGIgUgLQgHgFgHgHIgGgGIgSgTIgGgHIgNgQIgOgSIgJgNQgOgTgHgPQgHgLgDgLQgJgLgGgOQgHgMgFgQIgGgSQgLglgBgtIAAgBQgBgjAFgzIADgTQACgXAEgRQAEgRAGgOIAGgMQAKgTANgRIASgTQAKgJAJgGQANgNAOgIQAKgFAKgEQAbgKAbAEIAIABQAYAFAVARIALAJQAWAVAMAaIACAFQAIATAAARQABAMgCANQgCAPgFAPQgFAPgIAKIgDAGIgEAHIgCALIgFAmIgFAXIgHAeQgCAIAAAMIAAAIIAEALIACAIQAAAFAEAMIABADIACADQAEAEABgBQADAAAGgDIAPgJIAIAEIAHAEIANABIALADIAGACIAHADQAOAEAMAIIALAJIAKAIIAKALIAGAGQAFAEAFACIAGAHQALAKAGALQAEAGADAGIACAFQAGAQgBASIAAAFQgBARgKARIAAABQgJAPgPAKIgFAEQgMAIgNADIgBAAQgOAJgVAFIgEACQgMAEgeACIgEABIgWABIgRABIgIgBg");
	var mask_1_graphics_17 = new cjs.Graphics().p("AAyE/IgsgGIgGgBQgTgDgLgEIgWgKQgIgFgJgHIgGgFIgVgRIgGgHQgIgIgHgKIgOgSIgKgNQgPgVgJgOQgHgMgEgLQgJgNgFgOQgIgNgGgQIgGgSQgMgogCgwIAAAAQgBglAGg1IACgUQAEgZAEgRQAFgSAHgOIAHgNQAMgTAOgRQAKgLALgIQAKgIALgGQANgNAQgJQAJgFALgEQAdgKAdAGIAIADQAXAHAXATIALAKQAYAXAOAZIACAFQALAUADARIADAZIgBAgQgBASgEAKIgBAHIgCAHIgBANQgCARgFAVQgEAMgFAMQgGAQgIALIgKARIgFAGIgDAFIABAAIAJAIIAJAHIAFAEIAFAFQAOAHALAKQAFAEAGAHIAJAKIAKAMIAHAGQAFAEAGABIAIAEQANAGAJAIQAHACAGAFIAEACQAMALAHAQIACAEQAHARgBATIgBABQgCARgJAPIgDAGQgIAMgMAIIgBAAQgMANgTAIIgFACQgOAIgcAEIgFAAIgXABIgbADIgGAAg");
	var mask_1_graphics_18 = new cjs.Graphics().p("AAXFBIgHAAQgVgBgLgDQgLgDgOgGIgSgKIgHgFIgYgQIgIgHQgHgIgIgKIgPgUIgKgOQgRgWgJgOQgIgMgFgLQgJgOgFgPQgJgMgHgRIgHgUQgNgpgBgyIAAgBQgBgmAGg5IADgUQADgbAFgRQAGgRAJgQIAIgNQANgVAQgQQALgKAMgIQAMgIALgFQANgPARgJQAKgFAMgEQAfgKAeAJIAHADQAYAJAYAWIAMALQAYAYARAZIADAFQAOAVAFAQIAHAaIAFAjQAEAUgBAKIABAIIAAAIIgBAOQAAASgIAWQgFAMgGAKQgKAQgNALIgSANIgJAEQgHACgIABIgKABQgOgDgJgEIgBgBIADAEIAEAIQAOAJAKAMIAKAOIAIALIAKAOIAIAHQAFADAIgBIAIACQARACAMAEQAJAAAJABIAFABQATAFAPAOIAEAEQAQAPAGAWIABABQAFATgFAUIgBAIQgFAQgKANQgLAQgSAMIgEADQgRAMgaAEIgFABQgMACgNgBQgNADgPABIgHABIgvgCg");
	var mask_1_graphics_19 = new cjs.Graphics().p("AgHFIQgQgDgfgPQgegOgNgMQgIgHgJgMIgPgUIgng0QgVgdgGgZQgQgTgKggQgOgqgCg2QgBgnAHg8QAFgsAIgYQAIgYARgXQAaglAggSQANgIANgEQAUgZAigJQAhgKAeAMQAbAKAfAdQAgAfAYAfQAUAZAIARQAKAVAMArIAOAqQAHAggPAgQgPAggdAPQgdAQgkgEQgjgFgYgXQgVgWgOgpIgBANQgBATACAMQABAJAGAPIADAKQANALAJAPIAQAdIAKAPQAGAGADABQAFADAKgCQAZgEATACQAPgFAPAAQAcgBAaAPQAaAPAOAYQAMAWABAZQABAZgKAXQgKAWgUAQQgUAQgYAFQgPADgQgBQgQAFgWACIgyADIgaABIgRgBg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(9).to({graphics:mask_1_graphics_9,x:51.7943,y:41.3329}).wait(1).to({graphics:mask_1_graphics_10,x:48.0057,y:40.575}).wait(1).to({graphics:mask_1_graphics_11,x:44.2226,y:38.87}).wait(1).to({graphics:mask_1_graphics_12,x:40.4334,y:36.899}).wait(1).to({graphics:mask_1_graphics_13,x:38.6715,y:32.0054}).wait(1).to({graphics:mask_1_graphics_14,x:38.3025,y:26.86}).wait(1).to({graphics:mask_1_graphics_15,x:38.4729,y:21.6037}).wait(1).to({graphics:mask_1_graphics_16,x:37.3988,y:21.1398}).wait(1).to({graphics:mask_1_graphics_17,x:37.1798,y:20.7007}).wait(1).to({graphics:mask_1_graphics_18,x:37.6244,y:20.2618}).wait(1).to({graphics:mask_1_graphics_19,x:38.4729,y:19.9851}).wait(11));

	// heart_shape_2
	this.instance_4 = new lib.heart_shape_2("synched",0);
	this.instance_4.setTransform(36.3,22.6,1,1,0,0,0,10.4,22.6);
	this.instance_4._off = true;

	var maskedShapeInstanceList = [this.instance_4];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(9).to({_off:false},0).wait(21));

	// heart_shape_1_mask (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_1 = new cjs.Graphics().p("AhDCQQgkgRgYgfQgigvADg5QADg5AngrQAbgdAngNQAmgNAmAGQAmAGAhAZQAgAYAQAkQARAjgCAoQgDAogUAiQgUAhgjAVQgjAVgnACIgIAAQgiAAghgQg");
	var mask_2_graphics_2 = new cjs.Graphics().p("AgXCfIgQgBQgLABgLgBIgOgCQgTgCgRgHQgXgKgTgSIAAAAQgUgSgMgXQgRgjACgoQADgnAUghIAIgKQALgRAPgOIARgOQATgMAYgIIAUgHQAUgFAVgCQAWgCAcACIAKABQAkAFAaAMIAOAHQAqAVAXAlIAAABQAPAZAFAdQADAQgBAQQgBAMgCALQgGAdgQAXIgGAJQgPASgTANQgSAMgUAHIgLADIgTADIgQADQgVAEgVABIgLAAIgWgBg");
	var mask_2_graphics_3 = new cjs.Graphics().p("Ah+CiQgcgGgZgRIgBAAQgZgTgQgZQgXgnADguQACgtAbgkIAKgLQANgTATgPQAJgIAMgGQAVgNAdgHIAYgGQAXgFAYgCQAagCAgABIALABQAuADAcAKIARAFQA0ATAdAoIABABQATAaAGAhQAEASgBATQgBANgDANQgIAhgUAZIgIAJQgSAUgYALQgXALgXADIgOABIgXAAIgRACQgaACgWABIgmAAIgTAAIgXAHIgQACIgOABQgOAAgOgDg");
	var mask_2_graphics_4 = new cjs.Graphics().p("AiNCuQghgCgfgSIgBAAQgfgSgTgcQgdgrADg0QADgyAhgoIALgMQAQgVAWgQQALgIANgHQAZgMAigHIAbgFQAZgEAcgCQAcgCAmAAIANAAQA3ACAdAHIAUAEQA/AQAjAqIABABQAYAdAIAkQAFAVgCAVQgBAPgDAPQgKAlgZAbIgJAJQgWAUgdALQgbAKgbAAIgQgBIgagEIgUAAIg2ACIgqABQgLAAgLABQgMAIgNAFIgRAGQgVAGgVAAIgHAAg");
	var mask_2_graphics_5 = new cjs.Graphics().p("AjoCpQglgSgXgfQgjgvADg5QADg4AogsIANgNQAbgjAsgUQAcgMAngHQAogHAygDQAjgCA2AAQA/AAAgAEQBaAKAvAzQAdAeAKApQAKAogLAoQgMApgdAdQgdAdgpAMQgpALgogJIgegIIgVgBQhIgBgjADIgZADQgMALgOAJQgjAUgnACIgIAAQgjAAghgPg");
	var mask_2_graphics_6 = new cjs.Graphics().p("ACmC9QgRgEgPgIIgRgJIgKgGQgHgFgLgCIgCAAIgWgHQgNgFgLgDIgPgDIgNgDIgOgEIgTAAIgFAAIgWABIgCAAIgOAHIgQAHQgiAMgeAEIgSACIgBAAQgMADgMABQgcADgdgIIgCgBQgdgJgYgSIgQgQQgNgOgIgPQgVgnACgtQACgrAZgkIAJgMIAOgRIAQgNQAJgLALgIQAUgQAagLIASgGQAVgHAagFIAdgFIAogDQAegDAcgBIATAAIAcABIANAAQASgBATAAIAUADQAlADAgAMIANAEIAUAIQANAEANAHQAKAEALAGIAVAMQAQALAPAPQAHAGAIAJIAEAEIAMAPQAPAUAKAaIAFATQAGAWAAAWQAAAXgHAVIgEALQgKAbgSAUIgRAQQgMALgPAHQgZAMgcAEIgBAAIgSABQgRAAgRgEg");
	var mask_2_graphics_7 = new cjs.Graphics().p("ADlDeIgBAAQgdgBgagMQgRgHgPgLIgPgOIgJgKQgHgJgJgEIgCgBQgMgIgJgEQgOgLgKgEIgPgIIgNgGIgOgIIgUgBIgGAAIgYgCIgCAAIgQAEIgTAFQgpAHgeAEIgUACIAAAAQgMAGgOAEQgeAIgfgEIgDgBQgggFgcgSQgKgHgKgJQgOgOgLgRQgagpADgwQACgxAegmIALgMQAHgKAJgJQAIgIAJgGQALgLANgIQAWgOAfgKIAUgFQAYgGAdgEIAfgDIAtgEIA+gBIAUABQAQAAAPADIAOgCQAUgBAVACIAVAEQAjAGAmAWIAOAHIAUALQALAGAOALIAVAPIAWAPQAOALARAUIAQASIAFAFIAMAPQAQAVAKAfIAHATQAHAaAAAYQAAAYgIAXIgFANQgMAcgWAVQgIAJgKAHQgPALgRAGQgcALgdAAIgDAAg");
	var mask_2_graphics_8 = new cjs.Graphics().p("ADwD7IgDgBQgfgEgbgRQgSgLgNgPQgIgJgGgKIgIgNQgHgNgHgGIgCgBIgUgTQgOgQgJgGIgPgLIgOgKIgOgMIgWgCIgGgBIgagEIgCAAIgTABIgVACIhNAHIgWADIgBAAQgMAIgOAGQgfAOgjgBIgDAAQgjgBghgSQgMgHgLgJQgRgOgMgSQgegrACg1QADg1AjgpIAMgMQAIgLAJgJQAJgJAKgHQANgKAPgIQAZgNAjgIIAXgFQAagFAggDIAjgCIAwgCQAngBAcABIAVABQARACARADIAPgCQAWgCAXAEQALACAMAEQAgAJAsAfIAPAKIAUAPQAKAHAOAPIAVATIAWATQANAMASAYIASAUIAEAGIANAQQARAXAMAhIAHAWQAIAdAAAZQAAAagJAZIgFAOQgOAfgZAWQgKAJgLAGQgRALgUAGQgWAHgXAAIgUgCg");
	var mask_2_graphics_9 = new cjs.Graphics().p("AD6EYQgkgIgdgYQgdgXgOghQgLgdgIgNIgVgaQgOgVgIgJQgFgGgKgJIgPgNIgNgQQgQgBgPgDIgdgIIgWgBQhIgBgkADIgYADQgMALgPAJQgjAUgnACQgnACglgRQgkgSgYgfQgiguADg5QADg5AngsIAOgNQAagjAtgUQAcgMAngHQAogHAxgDQAjgCA3AAQBAAAAeAEQATACARAEIAQgCQAngEAjAOQAdAMAzApQAZAUALAMIAWAcIAWAWIAWAWQAMAOAUAdIASAWIASAXQASAYANAlQARAvAAAjQAAAkgQAiQgQAigcAWQgcAXglAIQgSAEgSAAQgRAAgSgEg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(1).to({graphics:mask_2_graphics_1,x:-19.3512,y:15.0796}).wait(1).to({graphics:mask_2_graphics_2,x:-15.2212,y:13.9139}).wait(1).to({graphics:mask_2_graphics_3,x:-11.0918,y:13.2167}).wait(1).to({graphics:mask_2_graphics_4,x:-6.9663,y:12.8767}).wait(1).to({graphics:mask_2_graphics_5,x:-2.8294,y:12.6353}).wait(1).to({graphics:mask_2_graphics_6,x:0.2163,y:13.7}).wait(1).to({graphics:mask_2_graphics_7,x:3.2388,y:16.626}).wait(1).to({graphics:mask_2_graphics_8,x:6.2904,y:19.6198}).wait(1).to({graphics:mask_2_graphics_9,x:9.313,y:22.6375}).wait(21));

	// heart_shape_1
	this.instance_5 = new lib.heart_shape_1("synched",0);
	this.instance_5.setTransform(20.7,24.9,1,1,0,0,0,20.7,20.4);
	this.instance_5._off = true;

	var maskedShapeInstanceList = [this.instance_5];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).wait(29));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,60.5,45.2);


(lib.girl_img = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.grl();
	this.instance.setTransform(-204,309,1,1,0,0,180,207.2,309);

	this.instance_1 = new lib.grl();
	this.instance_1.setTransform(617.6,309,1,1,0,0,180,207.2,309);

	this.instance_2 = new lib.grl();
	this.instance_2.setTransform(207.2,309,1,1,0,0,0,207.2,309);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-411.3,0,1236.1,618);


(lib.girl_1 = function(mode,startPosition,loop,reversed) {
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
	this.frame_300 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(300).call(this.frame_300).wait(1));

	// st
	this.girl = new lib.girl_img();
	this.girl.name = "girl";
	this.girl.setTransform(207.2,309,1,1,0,0,0,207.2,309);

	this.timeline.addTween(cjs.Tween.get(this.girl).to({_off:true},1).wait(300));

	// girl
	this.girl_1 = new lib.girl_img();
	this.girl_1.name = "girl_1";
	this.girl_1.setTransform(207.15,309,1.95,1.95,0,0,0,207.2,309);
	this.girl_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.girl_1).wait(1).to({_off:false},0).to({scaleX:0.95,scaleY:0.95,x:207.2},23,cjs.Ease.quartOut).to({regY:308.9,scaleX:1.05,scaleY:1.05,x:207.25},276).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-998.9,-293.5,2410.4,1205.1);


(lib.drive_start = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_drive_img("synched",0);
	this.instance.setTransform(227,65,1,1,0,0,0,86,65);

	this.instance_1 = new lib.icon_drive_info();
	this.instance_1.setTransform(117.2,35.7,1,1,0,0,0,117.2,35.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.drive_start, new cjs.Rectangle(0,0,241.5,74), null);


(lib.tagline = function(mode,startPosition,loop,reversed) {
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
	this.frame_50 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(50).call(this.frame_50).wait(1));

	// st
	this.instance = new lib.heart();
	this.instance.setTransform(93.7,54.5,1,1,0,0,0,30.1,22.6);

	this.instance_1 = new lib.tag_1_3("synched",0);
	this.instance_1.setTransform(184.15,52.7,1,1,0,0,0,53,10.5);

	this.instance_2 = new lib.tag_1_2("synched",0);
	this.instance_2.setTransform(39.35,55.65,1,1,0,0,0,38.1,7.5);

	this.instance_3 = new lib.tag_1_1("synched",0);
	this.instance_3.setTransform(77.7,12.3,1,1,0,0,0,77.7,12.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(50));

	// heart
	this.instance_4 = new lib.heart();
	this.instance_4.setTransform(93.7,54.5,1,1,0,0,0,30.1,22.6);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(32).to({_off:false},0).wait(19));

	// tag_1_3_mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_9 = new cjs.Graphics().p("AzmD1IAAnpMAnNAAAIAAHpg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(9).to({graphics:mask_graphics_9,x:125.5,y:60.15}).wait(42));

	// tag_1_3
	this.instance_5 = new lib.tag_1_3("synched",0);
	this.instance_5.setTransform(140.15,13.7,1,1,0,0,0,53,10.5);
	this.instance_5._off = true;

	var maskedShapeInstanceList = [this.instance_5];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({_off:false},0).to({y:52.7},12,cjs.Ease.quartOut).wait(1).to({startPosition:0},0).to({x:183.15},28,cjs.Ease.quartInOut).wait(1));

	// tag_1_2_mask (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_9 = new cjs.Graphics().p("AzmD1IAAnpMAnNAAAIAAHpg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(9).to({graphics:mask_1_graphics_9,x:125.5,y:60.15}).wait(42));

	// tag_1_2
	this.instance_6 = new lib.tag_1_2("synched",0);
	this.instance_6.setTransform(39.35,16.65,1,1,0,0,0,38.1,7.5);
	this.instance_6._off = true;

	var maskedShapeInstanceList = [this.instance_6];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({_off:false},0).to({y:55.65},12,cjs.Ease.quartOut).wait(30));

	// tag_1_1_mask (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_1 = new cjs.Graphics().p("AuDD1IAAnpIcHAAIAAHpg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(1).to({graphics:mask_2_graphics_1,x:90,y:3.5}).wait(50));

	// tag_1_1
	this.instance_7 = new lib.tag_1_1("synched",0);
	this.instance_7.setTransform(77.7,46.3,1,1,0,0,0,77.7,12.3);
	this.instance_7._off = true;

	var maskedShapeInstanceList = [this.instance_7];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({_off:false},0).to({y:2.3},20,cjs.Ease.quintOut).to({y:12.3},14,cjs.Ease.quadInOut).wait(16));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-10,237.1,87.1);


(lib.price_start = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_price_img("synched",0);
	this.instance.setTransform(10.5,91.2,1,1,0,0,0,10.5,91.2);

	this.instance_1 = new lib.icon_price_info();
	this.instance_1.setTransform(115,63.05,1,1,0,0,0,109,36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.price_start, new cjs.Rectangle(0,0,223.9,100), null);


(lib.point_start = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.icon_point_img("synched",0);
	this.instance.setTransform(29.5,80.1,1,1,0,0,0,29.5,80.1);

	this.instance_1 = new lib.icon_point_info();
	this.instance_1.setTransform(123.6,65.95,1,1,0,0,0,123.6,24.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.point_start, new cjs.Rectangle(0,0,247.2,91), null);


(lib.icon_start = function(mode,startPosition,loop,reversed) {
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
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(59).call(this.frame_59).wait(1));

	// st
	this.icon_point = new lib.icon_point_1();
	this.icon_point.name = "icon_point";
	this.icon_point.setTransform(151,219.6,1.0113,1.011,0,0,0,123.6,45.5);

	this.icon_drive = new lib.icon_drive_1();
	this.icon_drive.name = "icon_drive";
	this.icon_drive.setTransform(150.75,160.45,1.0352,1.0344,0,0,0,120.8,37);

	this.icon_price = new lib.icon_price_1();
	this.icon_price.name = "icon_price";
	this.icon_price.setTransform(151.1,56.8,1.1166,1.116,0,0,0,112,50);

	this.instance = new lib.lent();
	this.instance.setTransform(180,133.6,1,1,0,0,0,180,133.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.icon_price},{t:this.icon_drive},{t:this.icon_point}]}).to({state:[]},1).wait(59));

	// icon_point
	this.icon_point_1 = new lib.icon_point_1();
	this.icon_point_1.name = "icon_point_1";
	this.icon_point_1.setTransform(151,219.6,1.0113,1.011,0,0,0,123.6,45.5);
	this.icon_point_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.icon_point_1).wait(39).to({_off:false},0).wait(21));

	// icon_drive
	this.icon_drive_1 = new lib.icon_drive_1();
	this.icon_drive_1.name = "icon_drive_1";
	this.icon_drive_1.setTransform(150.75,160.45,1.0352,1.0344,0,0,0,120.8,37);
	this.icon_drive_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.icon_drive_1).wait(34).to({_off:false},0).wait(26));

	// icon_price
	this.icon_price_1 = new lib.icon_price_1();
	this.icon_price_1.name = "icon_price_1";
	this.icon_price_1.setTransform(151.1,56.8,1.1166,1.116,0,0,0,112,50);
	this.icon_price_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.icon_price_1).wait(29).to({_off:false},0).wait(31));

	// lent
	this.instance_1 = new lib.lent();
	this.instance_1.setTransform(180,133.6,1,1,0,0,0,180,133.6);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(59));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,360,267.1);


(lib.icon_price_start = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1,"out":15};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14).call(this.frame_14).wait(16));

	// price_start
	this.instance = new lib.price_start();
	this.instance.setTransform(112,68.8,1,1,0,0,0,112,68.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.05,scaleY:1.05},14,cjs.Ease.cubicInOut).to({scaleX:1,scaleY:1},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5.6,-3.4,235.2,105.10000000000001);


(lib.icon_point_start = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1,"out":15};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14).call(this.frame_14).wait(16));

	// point_start
	this.instance = new lib.point_start();
	this.instance.setTransform(123.6,68.2,1,1,0,0,0,123.6,68.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.05,scaleY:1.05},14,cjs.Ease.cubicInOut).to({scaleX:1,scaleY:1},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.2,-3.4,259.7,95.7);


(lib.icon_drive_start = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1,"out":15};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14).call(this.frame_14).wait(16));

	// drive_start
	this.instance = new lib.drive_start();
	this.instance.setTransform(120.8,37,1,1,0,0,0,120.8,37);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.05,scaleY:1.05},14,cjs.Ease.cubicInOut).to({scaleX:1,scaleY:1},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6,-1.8,253.6,77.7);


(lib.tagline_start = function(mode,startPosition,loop,reversed) {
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
	this.frame_50 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(50).call(this.frame_50).wait(1));

	// st
	this.instance = new lib.tagline();
	this.instance.setTransform(118.5,38.5,1,1,0,0,0,118.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(50));

	// tagline
	this.instance_1 = new lib.tagline();
	this.instance_1.setTransform(118.5,88.5,1,1,0,0,0,118.5,38.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({y:38.5},18,cjs.Ease.quartInOut).wait(32));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,237.1,127.1);


(lib.start_icon = function(mode,startPosition,loop,reversed) {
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
		this.icon_price_start.gotoAndPlay('in');
	}
	this.frame_14 = function() {
		this.icon_drive_start.gotoAndPlay('in');
		this.icon_price_start.gotoAndPlay('out');
	}
	this.frame_29 = function() {
		this.icon_point_start.gotoAndPlay('in');
		this.icon_drive_start.gotoAndPlay('out');
	}
	this.frame_44 = function() {
		this.icon_point_start.gotoAndPlay('out');
		this.gotoAndPlay(0);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14).call(this.frame_14).wait(15).call(this.frame_29).wait(15).call(this.frame_44).wait(1));

	// icon_point
	this.icon_point_start = new lib.icon_point_start();
	this.icon_point_start.name = "icon_point_start";
	this.icon_point_start.setTransform(125.3,218.6,1.0113,1.011,0,0,0,123.6,45.5);

	this.timeline.addTween(cjs.Tween.get(this.icon_point_start).wait(45));

	// icon_drive
	this.icon_drive_start = new lib.icon_drive_start();
	this.icon_drive_start.name = "icon_drive_start";
	this.icon_drive_start.setTransform(125.05,159.45,1.0352,1.0344,0,0,0,120.8,37);

	this.timeline.addTween(cjs.Tween.get(this.icon_drive_start).wait(45));

	// icon_price
	this.icon_price_start = new lib.icon_price_start();
	this.icon_price_start.name = "icon_price_start";
	this.icon_price_start.setTransform(125.4,55.8,1.1166,1.116,0,0,0,112,50);

	this.timeline.addTween(cjs.Tween.get(this.icon_price_start).wait(45));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,250.3,264.6);


// stage content:
(lib._300x600_drivee = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,119];
	// timeline functions:
	this.frame_0 = function() {
		// Получаем ссылки на элементы
		var area_0 = this.area_0,
		    area_1 = this.area_1,
		    area_2 = this.area_2,
		    area_3 = this.area_3,
		    back = this.back,
		    girl = this.girl,
		    icon_price = this.icon_price,
		    icon_drive = this.icon_drive,
		    icon_point = this.icon_point,
		    start_icon = this.start_icon;
			
		window.buttons.push(area_0, area_1, area_2, area_3);
		setAdfox();
		
		// Переменные для параллакса
		var parallaxEnabled = false;
		var mouseX = 0;
		var backStartX = 150;
		var parallaxStrength = 0.1;
		var stageWidth = 300;
		var stageHeight = 600;
		
		// Флаг для отслеживания первого наведения и готовности обработчиков
		var isFirstHover = true;
		var handlersReady = false;
		
		// Устанавливаем girl в начальную позицию при загрузке
		if (girl) {
		    girl.x = backStartX;
		}
		
		// Скрываем иконки при старте
		if (icon_price) icon_price.visible = false;
		if (icon_drive) icon_drive.visible = false;
		if (icon_point) icon_point.visible = false;
		if (start_icon) start_icon.visible = true;
		
		// Функция для возврата girl в начальную позицию
		function resetBackPosition() {
		    if (!girl) return;
		    
		    parallaxEnabled = false;
		    
		    createjs.Tween.get(girl)
		        .to({x: backStartX}, 800, createjs.Ease.quadOut);
		}
		
		// Функция для обновления параллакса
		function updateParallax() {
		    if (!parallaxEnabled || !girl) return;
		    
		    var centerX = stageWidth / 2;
		    var currentMouseX = mouseX;
		    if (currentMouseX < 0) currentMouseX = 0;
		    if (currentMouseX > stageWidth) currentMouseX = stageWidth;
		    
		    var normalizedOffset = (currentMouseX - centerX) / centerX;
		    var maxMovement = 330;
		    var newX = backStartX - (normalizedOffset * maxMovement * parallaxStrength);
		    
		    createjs.Tween.get(girl, {override: true})
		        .to({x: newX}, 100, createjs.Ease.quadOut);
		}
		
		// Функция для включения параллакса на любой области
		function enableParallax(event) {
		    if (girl) {
		        parallaxEnabled = true;
		        mouseX = event.stageX || this.stage.mouseX;
		        
		        if (mouseX >= 0 && mouseX <= stageWidth) {
		            createjs.Tween.get(girl)
		                .to({x: backStartX}, 200, createjs.Ease.quadOut)
		                .call(function() {
		                    updateParallax();
		                });
		        }
		    }
		}
		
		// Функция для первого наведения (срабатывает только после готовности обработчиков)
		function handleFirstHover() {
		    if (isFirstHover && handlersReady) {
		        if (start_icon) {
		            start_icon.visible = false;
		        }
		        
		        if (icon_price) icon_price.visible = true;
		        if (icon_drive) icon_drive.visible = true;
		        if (icon_point) icon_point.visible = true;
		        
		        isFirstHover = false;
		    }
		}
		
		// Функция активации обработчиков через 2 секунды
		function activateHandlers() {
		    handlersReady = true;
		}
		
		// Запускаем таймер на 2 секунды для активации обработчиков
		setTimeout(function() {
		    activateHandlers();
		}, 2000);
		
		// Универсальная функция для mouseover всех областей
		function onAreaMouseover(event) {
		    // Включаем параллакс (всегда)
		    enableParallax(event);
		    
		    // Первое наведение и показ иконок только после готовности
		    if (handlersReady) {
		        handleFirstHover();
		    }
		}
		
		// Универсальная функция для mouseout всех областей
		function onAreaMouseout() {
		    if (girl) {
		        resetBackPosition();
		    }
		}
		
		// Настраиваем параллакс на ВСЕ области
		if (area_0) {
		    area_0.addEventListener("mouseover", onAreaMouseover);
		    area_0.addEventListener("mouseout", onAreaMouseout);
		}
		
		if (area_1) {
		    area_1.addEventListener("mouseover", onAreaMouseover);
		    area_1.addEventListener("mouseout", onAreaMouseout);
		}
		
		if (area_2) {
		    area_2.addEventListener("mouseover", onAreaMouseover);
		    area_2.addEventListener("mouseout", onAreaMouseout);
		}
		
		if (area_3) {
		    area_3.addEventListener("mouseover", onAreaMouseover);
		    area_3.addEventListener("mouseout", onAreaMouseout);
		}
		
		// Настройка анимаций для area_1 (работают только после готовности)
		if (area_1 && icon_price) {
		    area_1.addEventListener("mouseover", function(event) {
		        if (!handlersReady) return;
		        
		        if (icon_price) {
		            icon_price.gotoAndPlay('in');
		        }
		    });
		    
		    area_1.addEventListener("mouseout", function() {
		        if (!handlersReady) return;
		        
		        if (icon_price) {
		            icon_price.gotoAndPlay('out');
		        }
		    });
		}
		
		// Настройка анимаций для area_2
		if (area_2 && icon_drive) {
		    area_2.addEventListener("mouseover", function() {
		        if (!handlersReady) return;
		        
		        if (icon_drive) {
		            icon_drive.gotoAndPlay('in');
		        }
		    });
		    
		    area_2.addEventListener("mouseout", function() {
		        if (!handlersReady) return;
		        
		        if (icon_drive) {
		            icon_drive.gotoAndPlay('out');
		        }
		    });
		}
		
		// Настройка анимаций для area_3
		if (area_3 && icon_point) {
		    area_3.addEventListener("mouseover", function() {
		        if (!handlersReady) return;
		        
		        if (icon_point) {
		            icon_point.gotoAndPlay('in');
		        }
		    });
		    
		    area_3.addEventListener("mouseout", function() {
		        if (!handlersReady) return;
		        
		        if (icon_point) {
		            icon_point.gotoAndPlay('out');
		        }
		    });
		}
		
		// Обработчик движения мыши по сцене
		this.stage.addEventListener("stagemousemove", function(event) {
		    if (!parallaxEnabled || !girl) return;
		    
		    mouseX = event.stageX;
		    
		    if (mouseX < 0 || mouseX > stageWidth || 
		        event.stageY < 0 || event.stageY > stageHeight) {
		        resetBackPosition();
		        return;
		    }
		    
		    updateParallax();
		});
		
		// Обработчик выхода мыши за пределы сцены
		this.stage.addEventListener("mouseleave", function(event) {
		    if (parallaxEnabled) {
		        resetBackPosition();
		    }
		});
	}
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(119).call(this.frame_119).wait(1));

	// logo_drivee
	this.instance = new lib.logo_drivee();
	this.instance.setTransform(68.6,41.95,1,1,0,0,0,42.6,16.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(120));

	// age
	this.instance_1 = new lib.age();
	this.instance_1.setTransform(280.7,582.75,1,1,0,0,0,11.2,11.2);
	this.instance_1.alpha = 0.6992;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(120));

	// legal
	this.instance_2 = new lib.legal();
	this.instance_2.setTransform(100.1,552.5,1,1,0,0,0,77.1,38.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(120));

	// tagline
	this.instance_3 = new lib.tagline_start();
	this.instance_3.setTransform(143.5,456.95,1,1,0,0,0,118.5,38.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// area_3
	this.area_3 = new lib.button();
	this.area_3.name = "area_3";
	this.area_3.setTransform(21.15,349.7,2.6102,1,0,0,0,0.4,-0.1);
	new cjs.ButtonHelper(this.area_3, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_3).wait(120));

	// area_2
	this.area_2 = new lib.button();
	this.area_2.name = "area_2";
	this.area_2.setTransform(21.15,247.7,2.6102,1,0,0,0,0.4,-0.1);
	new cjs.ButtonHelper(this.area_2, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_2).wait(120));

	// area_1
	this.area_1 = new lib.button();
	this.area_1.name = "area_1";
	this.area_1.setTransform(21.15,146.7,2.6102,1,0,0,0,0.4,-0.1);
	new cjs.ButtonHelper(this.area_1, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_1).wait(120));

	// icon_point
	this.icon_point = new lib.icon_point_fix();
	this.icon_point.name = "icon_point";
	this.icon_point.setTransform(151,356.2,1.0113,1.011,0,0,0,123.6,45.5);

	this.timeline.addTween(cjs.Tween.get(this.icon_point).wait(120));

	// icon_drive
	this.icon_drive = new lib.icon_drive_fix();
	this.icon_drive.name = "icon_drive";
	this.icon_drive.setTransform(150.75,297.05,1.0352,1.0344,0,0,0,120.8,37);

	this.timeline.addTween(cjs.Tween.get(this.icon_drive).wait(120));

	// icon_price
	this.icon_price = new lib.icon_price_fix();
	this.icon_price.name = "icon_price";
	this.icon_price.setTransform(151.1,193.4,1.1166,1.116,0,0,0,112,50);

	this.timeline.addTween(cjs.Tween.get(this.icon_price).wait(120));

	// start_icon
	this.start_icon = new lib.start_icon();
	this.start_icon.name = "start_icon";
	this.start_icon.setTransform(150.9,269.9,1,1,0,0,0,125.2,132.3);
	this.start_icon._off = true;

	this.timeline.addTween(cjs.Tween.get(this.start_icon).wait(59).to({_off:false},0).wait(61));

	// lent_fix
	this.instance_4 = new lib.lent_fix();
	this.instance_4.setTransform(180,270.2,1,1,0,0,0,180,133.6);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(59).to({_off:false},0).wait(61));

	// area_0
	this.area_0 = new lib.button();
	this.area_0.name = "area_0";
	this.area_0.setTransform(0,0,2.9999,6);
	new cjs.ButtonHelper(this.area_0, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_0).wait(120));

	// icon_start
	this.instance_5 = new lib.icon_start();
	this.instance_5.setTransform(180,270.2,1,1,0,0,0,180,133.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({_off:true},59).wait(61));

	// frame
	this.instance_6 = new lib.frame("synched",0);
	this.instance_6.setTransform(150.05,300,1.0002,1,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// black_gradient
	this.instance_7 = new lib.black_gradient("synched",0);
	this.instance_7.setTransform(150,600.1,1,1.59,0,0,0,150,300.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(120));

	// girl
	this.girl = new lib.girl_1();
	this.girl.name = "girl";
	this.girl.setTransform(139.7,300.45,0.97,0.97,0,0,0,162.6,308.9);

	this.timeline.addTween(cjs.Tween.get(this.girl).wait(120));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-304,300,1086,300.29999999999995);
// library properties:
lib.properties = {
	id: '74DC08400BF4A84D91EB64AD1B980CED',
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
an.compositions['74DC08400BF4A84D91EB64AD1B980CED'] = {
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