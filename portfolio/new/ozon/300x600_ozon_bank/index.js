(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"index_atlas_P_1", frames: [[1894,421,145,144],[1174,966,345,242],[327,1210,268,284],[1100,0,623,472],[0,1113,325,255],[871,527,111,109],[984,527,91,90],[481,527,388,348],[1543,909,376,278],[0,0,479,702],[481,0,617,525],[597,1210,236,256],[1894,567,91,90],[1725,0,271,419],[1100,474,441,490],[1521,1189,512,152],[0,877,512,234],[514,877,337,331],[1543,474,349,433],[853,966,319,288]]}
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



(lib.ball = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.coin = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.home = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_1 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_2_1 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_2_2 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_2_3 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_2_4 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_2_5 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_2_6 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_3 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_4_1 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_4_2 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_4_3 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.img_creative_4_4 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.leg_1 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.leg_3 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.ruble = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.thermos = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.watch_1 = function() {
	this.initialize(ss["index_atlas_P_1"]);
	this.gotoAndStop(19);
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


(lib.undefined = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.watch_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,319,288);


(lib.text_ico_4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAMAcIgMgSIgLASIgVAAIAWgcIgUgbIAVAAIAJAPIAKgPIAVAAIgUAbIAWAcg");
	this.shape.setTransform(54.425,22.925);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AATAcIAAg3IASAAIAAA3gAgkAcIAAg3IASAAIAAAPIAMAAQAGAAAEADQAFACACAEQADAEABAHQgBAGgDAFQgCAEgFADQgEACgGAAgAgSAOIAIAAQADAAACgCQABAAAAgBQABAAAAgBQAAAAAAgBQABgBAAAAQgBgEgCgBQgCgCgDAAIgIAAg");
	this.shape_1.setTransform(46.75,22.925);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAKAcIAAgVIgTAAIAAAVIgSAAIAAg3IASAAIAAATIATAAIAAgTIASAAIAAA3g");
	this.shape_2.setTransform(39.075,22.925);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAJAcIAAgSIgPAAQgJAAgGgFQgFgFAAgKIAAgRIASAAIAAAQQAAAEACABQABABAEAAIAKAAIAAgWIASAAIAAA3g");
	this.shape_3.setTransform(32.425,22.925);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAKAcIAAgdIgWAdIgQAAIAAg3IASAAIAAAdIABAAIAWgdIAQAAIAAA3g");
	this.shape_4.setTransform(26.15,22.925);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAMAcIAAgmIgPAAIAAASQAAAKgFAFQgGAFgJAAIgHAAIAAgRIAEAAQABAAAAAAQABAAAAAAQABAAAAgBQAAAAABAAQABgCAAgEIAAgfIA0AAIAAA3g");
	this.shape_5.setTransform(19.075,22.925);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgRAaQgHgEgDgGQgDgHgBgJQABgJADgGQADgHAHgDQAFgEAIAAQAFABAFACQAEACADAEIAAgHIASAAIAAA3IgSAAIAAgIQgDAEgEACQgFAEgFAAQgIgBgFgDgAgIgJQgEAEAAAFQAAAGAEADQAEADAEABQAGgBADgDQADgDABgGQgBgFgDgEQgDgDgGAAQgEAAgEADg");
	this.shape_6.setTransform(12.25,22.95);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAKAcIAAgVIgTAAIAAAVIgSAAIAAg3IASAAIAAATIATAAIAAgTIASAAIAAA3g");
	this.shape_7.setTransform(5.475,22.925);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgNAZQgGgDgFgGQgDgHAAgJQAAgJADgGQAEgHAGgDQAHgDAIAAQAIAAAHACQAFAEAEAGQADAHAAAJIAAAEIgmAAQABAGADACQAEACAFAAQAFAAAEgBIAHgEIAHAOIgKAEQgHACgHAAQgIAAgHgEgAALgGQAAgFgDgCQgDgDgFAAQgEAAgDADQgCACgBAFIAVAAIAAAAg");
	this.shape_8.setTransform(46.75,10.05);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAKAcIAAgdIgWAdIgQAAIAAg3IASAAIAAAdIAAAAIAXgdIAQAAIAAA3g");
	this.shape_9.setTransform(40.2,10.025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgIAcIAAgmIgSAAIAAgRIA1AAIAAARIgSAAIAAAmg");
	this.shape_10.setTransform(34.025,10.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AALAcIAAgSIgDAAIgNASIgXAAIAQgTQgGgCgEgFQgDgEAAgGQAAgJAGgFQAFgFAJAAIAiAAIAAA3gAgDgLQAAAAgBABQAAAAAAABQgBAAAAABQAAABAAAAQAAABAAAAQAAABABAAQAAABAAAAQABABAAAAQACACADAAIAJAAIAAgMIgJAAQgDAAgCACg");
	this.shape_11.setTransform(27.875,10.025);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AAKAcIAAgVIgTAAIAAAVIgSAAIAAg3IASAAIAAATIATAAIAAgTIASAAIAAA3g");
	this.shape_12.setTransform(21.425,10.025);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgPAmQgKgFgGgJQgGgKAAgOQAAgMAGgLQAGgJAKgFQALgGAMAAQAKABAHACQAHACAGAEIgKARQgEgDgFgBQgFgDgGAAQgHAAgFAEQgGADgDAFQgDAGgBAGQABAIADAFQADAFAGADQAFAEAHAAQAGAAAFgCQAFgCAEgDIAKARQgGADgHADQgHACgKABQgMAAgLgGg");
	this.shape_13.setTransform(14.1,8.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text_ico_4, new cjs.Rectangle(0,0,59.9,30.8), null);


(lib.text_ico_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAUAqIgUgdIgSAdIgYAAIAfgsIgcgnIAXAAIAQAZIARgZIAXAAIgcAnIAfAsg");
	this.shape.setTransform(89.725,21.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AANAqIghgoIAAAoIgTAAIAAhTIATAAIAAAlIAdglIAZAAIgiAnIAoAsg");
	this.shape_1.setTransform(81.425,21.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AApAqIgggqIAAAqIgQAAIAAgqIgiAqIgaAAIAmgrIgggoIAZAAIAdAmIAAgmIAQAAIAAAmIAdgmIAZAAIghAoIAlArg");
	this.shape_2.setTransform(69.95,21.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgRAaQgHgEgDgGQgDgHgBgJQABgJADgGQADgHAHgDQAFgEAIAAQAGABAEACQAEACADAEIAAgHIASAAIAAA3IgSAAIAAgIQgDAEgEACQgEAEgGAAQgIgBgFgDgAgIgJQgEAEAAAFQAAAGAEADQADADAFABQAGgBADgDQADgDAAgGQAAgFgDgEQgDgDgGAAQgFAAgDADg");
	this.shape_3.setTransform(56.45,22.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgIAcIAAgmIgSAAIAAgRIA1AAIAAARIgSAAIAAAmg");
	this.shape_4.setTransform(50.325,22.925);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgRAaQgHgEgDgGQgEgHAAgJQAAgJAEgGQADgHAHgDQAFgEAIAAQAFABAFACQAEACADAEIAAgHIASAAIAAA3IgSAAIAAgIQgDAEgEACQgFAEgFAAQgIgBgFgDgAgIgJQgEAEAAAFQAAAGAEADQAEADAEABQAGgBADgDQAEgDgBgGQABgFgEgEQgDgDgGAAQgEAAgEADg");
	this.shape_5.setTransform(43.95,22.95);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAMAcIAAgmIgPAAIAAASQAAAKgFAFQgGAFgJAAIgHAAIAAgRIAEAAQABAAAAAAQABAAAAAAQABAAAAgBQAAAAABAAQABgCAAgEIAAgfIA0AAIAAA3g");
	this.shape_6.setTransform(36.925,22.925);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAKAcIAAgmIgTAAIAAAmIgSAAIAAg3IASAAIAlAAIAAA3g");
	this.shape_7.setTransform(30.375,22.925);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgPAZQgHgDgEgHQgEgGAAgJQAAgIAEgGQAEgIAHgDQAHgDAIgBQAJABAHADQAHADAEAIQAEAGAAAIQAAAJgEAGQgEAHgHADQgHAFgJAAQgIAAgHgFgAgIgJQgEAEAAAFQAAAGAEADQADADAFABQAFgBAEgDQAEgDAAgGQAAgFgEgEQgEgDgFAAQgFAAgDADg");
	this.shape_8.setTransform(23.625,22.95);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AALAcIAAgdIgXAdIgQAAIAAg3IASAAIAAAdIABAAIAWgdIAQAAIAAA3g");
	this.shape_9.setTransform(13.7,22.925);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AALAcIAAgSIgDAAIgNASIgXAAIAQgTQgGgCgEgFQgDgEAAgGQAAgJAGgFQAFgFAJAAIAiAAIAAA3gAgDgLQAAAAgBABQAAAAAAABQgBAAAAABQAAABAAAAQAAABAAAAQAAABABAAQAAABAAAAQABABAAAAQACACADAAIAJAAIAAgMIgJAAQgDAAgCACg");
	this.shape_10.setTransform(98.775,10.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AALAcIAAgdIgXAdIgQAAIAAg3IASAAIAAAdIAAAAIAXgdIAQAAIAAA3g");
	this.shape_11.setTransform(92.25,10.025);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgIAcIAAgmIgSAAIAAgRIA1AAIAAARIgSAAIAAAmg");
	this.shape_12.setTransform(86.075,10.025);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AALAcIAAgSIgDAAIgNASIgXAAIAQgTQgGgCgEgFQgDgEAAgGQAAgJAGgFQAFgFAJAAIAiAAIAAA3gAgDgLQAAAAgBABQAAAAAAABQAAAAgBABQAAABAAAAQAAABAAAAQABABAAAAQAAABAAAAQABABAAAAQACACADAAIAJAAIAAgMIgJAAQgDAAgCACg");
	this.shape_13.setTransform(79.925,10.025);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AAKAcIAAgVIgTAAIAAAVIgSAAIAAg3IASAAIAAATIATAAIAAgTIASAAIAAA3g");
	this.shape_14.setTransform(73.475,10.025);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgKAZQgHgDgEgGQgDgHAAgJQAAgIADgHQAEgHAHgDQAHgDAIAAIALAAIAJAEIgHAPIgFgCIgHgBQgEAAgCACQgDABgBADQgCACAAAEQAAAEACADIAEAEQACACAEAAIAHgBIAFgDIAHAPIgJAEQgFABgGAAQgIAAgHgEg");
	this.shape_15.setTransform(67.5,10.05);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgIAUIAHgUIgHAAIAAgSIASAAIAAASIgKAUg");
	this.shape_16.setTransform(60.15,12.8);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AATAcIAAg3IASAAIAAA3gAgkAcIAAg3IASAAIAAAPIAMAAQAGAAAEADQAFACACAEQADAEABAHQgBAGgDAFQgCAEgFADQgEACgGAAgAgSAOIAIAAQADAAACgCQABAAAAgBQABAAAAgBQAAAAAAgBQABgBAAAAQgBgEgCgBQgCgCgDAAIgIAAg");
	this.shape_17.setTransform(54.4,10.025);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AATAjIAAgOIglAAIAAAOIgPAAIAAgdIAHAAIADgGIABgHIAAgbIASAAIAXAAIAIAAIAAAoIAHAAIAAAdgAgEgHIgBAHIgDAGIARAAIAAgZIgNAAg");
	this.shape_18.setTransform(46.6,10.8);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgPAZQgHgDgEgGQgEgIAAgIQAAgIAEgHQAEgGAHgEQAHgDAIAAQAJAAAHADQAHAEAEAGQAEAHAAAIQAAAIgEAIQgEAGgHADQgHAEgJAAQgIAAgHgEgAgIgJQgEAEAAAFQAAAGAEADQADAEAFAAQAFAAAEgEQAEgDAAgGQAAgFgEgEQgEgDgFAAQgFAAgDADg");
	this.shape_19.setTransform(39.775,10.05);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgbAcIAAg3IAkAAQAIAAAFAEQAEAEAAAGQAAAEgCADQgDAEgFABQAFABAEACQACADAAAHQABAFgDAEQgCADgFACQgEACgEAAgAgJAPIALAAQABAAABAAQABAAAAAAQABAAAAgBQABAAAAAAQAAAAABgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQgBAAAAAAQAAgBgBAAQAAAAgBAAQAAgBgBAAQgBAAgBAAIgLAAgAgJgGIAKAAIAFgBIABgDIgBgDIgFgBIgKAAg");
	this.shape_20.setTransform(33.45,10.025);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgNAZQgHgDgDgGQgEgHgBgJQABgJAEgGQADgHAGgDQAHgDAIAAQAIAAAGACQAHAEADAGQADAHABAJIAAAEIgoAAQACAGAEACQADACAFAAQAFAAAEgBIAHgEIAGAOIgKAEQgGACgGAAQgJAAgHgEgAALgGQAAgFgEgCQgDgDgEAAQgDAAgDADQgDACgCAFIAWAAIAAAAg");
	this.shape_21.setTransform(27.1,10.05);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgeApIAAhPIASAAIAAAIIAAAAQADgEAEgDQAFgDAFABQAHAAAGACQAGAEADAGQAEAHABAKQgBAJgEAGQgDAGgGAEQgGADgHAAQgFAAgFgDQgEgCgDgEIAAAAIAAAggAgIgUQgEAEAAAGQAAAGAEADQADADAFAAQAGAAADgDQADgDABgGQgBgGgDgEQgDgDgGAAQgFAAgDADg");
	this.shape_22.setTransform(20.6,11.15);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgNAZQgGgDgEgGQgFgHAAgJQAAgJAFgGQADgHAHgDQAGgDAIAAQAIAAAGACQAGAEAEAGQADAHABAJIAAAEIgoAAQABAGAFACQADACAFAAQAFAAAEgBIAHgEIAGAOIgKAEQgFACgHAAQgJAAgHgEgAALgGQgBgFgDgCQgDgDgEAAQgDAAgDADQgEACgBAFIAWAAIAAAAg");
	this.shape_23.setTransform(13.85,10.05);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AARAqIAAhCIgiAAIAABCIgSAAIAAhTIBHAAIAABTg");
	this.shape_24.setTransform(6.45,8.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text_ico_3, new cjs.Rectangle(0,0,104.3,30.8), null);


(lib.text_ico_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AgbAcIAAg3IAkAAQAIAAAFAEQAEAEAAAGQAAAEgDADQgCAEgGABQAHABACACQADADAAAHQAAAFgCAEQgDADgEACQgEACgEAAgAgJAPIAMAAQAAAAABAAQABAAAAAAQABAAAAgBQABAAAAAAQAAAAABgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQgBAAAAAAQAAgBgBAAQAAAAgBAAQAAgBgBAAQgBAAAAAAIgMAAgAgJgGIALAAIAEgBIABgDIgBgDIgEgBIgLAAg");
	this.shape.setTransform(59.75,22.925);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgPAZQgHgDgEgHQgEgGAAgJQAAgIAEgGQAEgIAHgDQAHgDAIgBQAJABAHADQAHADAEAIQAEAGAAAIQAAAJgEAGQgEAHgHADQgHAFgJAAQgIAAgHgFgAgIgJQgEAEAAAFQAAAGAEADQADADAFABQAFgBAEgDQAEgDAAgGQAAgFgEgEQgEgDgFAAQgFAAgDADg");
	this.shape_1.setTransform(53.075,22.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgfAoIAAhOIASAAIAAAHIABAAQACgEAFgCQAFgCAFgBQAIAAAFAEQAGADADAHQAEAGAAAKQAAAJgEAGQgDAGgGAEQgFADgIABQgFAAgFgEQgFgCgCgEIgBAAIAAAfgAgIgUQgEAEAAAGQAAAGAEADQAEACAEABQAGgBADgCQAEgDgBgGQABgGgEgEQgDgDgGAAQgEAAgEADg");
	this.shape_2.setTransform(46.3,24.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgSAaQgFgEgEgGQgEgHABgJQgBgJAEgGQAEgHAFgDQAHgEAHAAQAGABAEACQAFACACAEIAAgHIATAAIAAA3IgTAAIAAgIQgCAEgFACQgEAEgGAAQgHgBgHgDgAgIgJQgEAEAAAFQAAAGAEADQADADAFABQAGgBADgDQAEgDAAgGQAAgFgEgEQgDgDgGAAQgFAAgDADg");
	this.shape_3.setTransform(38.95,22.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgaAcIAAg3IAjAAQAJAAADAEQAFAEAAAGQAAAEgDADQgCAEgGABQAHABACACQAEADAAAHQgBAFgCAEQgCADgEACQgFACgEAAgAgIAPIAKAAQABAAABAAQABAAAAAAQABAAAAgBQABAAAAAAQAAAAABgBQAAAAAAgBQAAAAAAgBQABAAAAgBQAAAAgBgBQAAAAAAgBQAAAAAAgBQgBAAAAAAQAAgBgBAAQAAAAgBAAQAAgBgBAAQgBAAgBAAIgKAAgAgIgGIAKAAIAEgBIABgDIgBgDIgEgBIgKAAg");
	this.shape_4.setTransform(32.6,22.925);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgPAZQgHgDgEgHQgEgGAAgJQAAgIAEgGQAEgIAHgDQAHgDAIgBQAJABAHADQAHADAEAIQAEAGAAAIQAAAJgEAGQgEAHgHADQgHAFgJAAQgIAAgHgFgAgIgJQgEAEAAAFQAAAGAEADQADADAFABQAFgBAEgDQAEgDAAgGQAAgFgEgEQgEgDgFAAQgFAAgDADg");
	this.shape_5.setTransform(25.925,22.95);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgIAcIAAgmIgSAAIAAgRIA1AAIAAARIgSAAIAAAmg");
	this.shape_6.setTransform(19.825,22.925);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AATAcIAAg3IASAAIAAA3gAgkAcIAAg3IASAAIAAAPIAMAAQAGAAAEADQAFACACAEQADAEABAHQgBAGgDAFQgCAEgFADQgEACgGAAgAgSAOIAIAAQADAAACgCQABAAAAgBQABAAAAgBQAAAAAAgBQABgBAAAAQgBgEgCgBQgCgCgDAAIgIAAg");
	this.shape_7.setTransform(65.65,10.025);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AAKAcIAAgVIgTAAIAAAVIgSAAIAAg3IASAAIAAATIATAAIAAgTIASAAIAAA3g");
	this.shape_8.setTransform(57.975,10.025);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgPAZQgHgDgEgGQgEgIAAgIQAAgIAEgHQAEgGAHgEQAHgDAIAAQAJAAAHADQAHAEAEAGQAEAHAAAIQAAAIgEAIQgEAGgHADQgHAEgJAAQgIAAgHgEgAgIgJQgEAEAAAFQAAAGAEADQADAEAFAAQAFAAAEgEQAEgDAAgGQAAgFgEgEQgEgDgFAAQgFAAgDADg");
	this.shape_9.setTransform(51.225,10.05);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AALAcIAAgdIgXAdIgQAAIAAg3IASAAIAAAdIABAAIAWgdIAQAAIAAA3g");
	this.shape_10.setTransform(44.4,10.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AAMAcIAAgmIgPAAIAAASQAAAKgFAFQgGAFgJAAIgHAAIAAgRIAEAAQABAAAAAAQABAAAAAAQABAAAAgBQAAAAABAAQABgCAAgEIAAgfIA0AAIAAA3g");
	this.shape_11.setTransform(37.325,10.025);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AAMAcIAAgmIgPAAIAAASQAAAKgFAFQgGAFgJAAIgHAAIAAgRIAEAAQABAAAAAAQABAAAAAAQABAAAAgBQAAAAABAAQABgCAAgEIAAgfIA0AAIAAA3g");
	this.shape_12.setTransform(30.525,10.025);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAKAcIAAgdIgWAdIgQAAIAAg3IASAAIAAAdIABAAIAWgdIAQAAIAAA3g");
	this.shape_13.setTransform(23.9,10.025);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AAiAqIgLgvIgBAAIgPAjIgNAAIgPgjIgMAvIgTAAIAVhTIAOAAIARAqIAAAAIASgqIAOAAIAVBTg");
	this.shape_14.setTransform(15.125,8.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text_ico_2, new cjs.Rectangle(7.8,0,64.3,30.8), null);


(lib.text_ico_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AgVAoIAAgVIgLAAIAAgEIALAAIAAgGIgLAAIAAgPIALAAIAAgiIAaAAQAJAAAHAEQAGADADAFQADAGAAAHQAAAIgDAFQgDAFgGADQgHADgJAAIgJAAIAAAGIAVAAIAAAEIgVAAIAAAVgAgEgGIAHAAQAFAAADgBQADgCAAgGQAAgFgDgCQgDgCgFAAIgHAAg");
	this.shape.setTransform(70.65,8.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgFAoIAAg+IgFAAIAAgSIAWAAIAABQg");
	this.shape_1.setTransform(64.6,8.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgSAaQgFgEgEgGQgDgHAAgJQAAgJADgHQAEgGAFgEQAHgCAHAAQAFgBAFADQAEADADAEIAAgIIATAAIAAA2IgTAAIAAgHQgDAEgEACQgFADgFAAQgHAAgHgDgAgIgJQgEAEAAAFQAAAGAEADQADAEAFAAQAGAAADgEQADgDABgGQgBgFgDgEQgDgDgGAAQgFAAgDADg");
	this.shape_2.setTransform(56.15,10.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgNAcIgLgDIAFgNIAJACIAKACQADAAACgCQABAAAAgBQAAAAABAAQAAgBAAAAQAAgBAAAAQAAgBAAgBQAAAAAAgBQgBAAAAgBQAAAAgBAAIgFgBIgLAAIAAgLIALAAQAAAAABgBQAAAAABAAQAAAAABAAQAAgBABAAQAAAAAAgBQABAAAAgBQAAAAAAAAQAAgBAAAAQAAgBAAgBQAAAAAAgBQgBAAAAAAQAAgBgBAAIgFgBIgIABIgJACIgDgNIAKgCIAMgBQALgBAGAEQAHADAAAJQAAAFgDADQgDADgGABQAGABAEADQADAEAAAGQAAAIgGAEQgGAFgNAAIgNgCg");
	this.shape_3.setTransform(49.975,10.0469);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAUAcIAAg3IASAAIAAA3gAglAcIAAg3IASAAIAAAPIANAAQAGAAAEADQAFACADAEQACAEAAAHQAAAGgCAFQgDAEgFADQgEACgGAAgAgTAOIAJAAQAEAAACgCQAAAAAAgBQABAAAAgBQAAAAAAgBQAAgBAAAAQAAgEgBgBQgCgCgEAAIgJAAg");
	this.shape_4.setTransform(39.95,10.025);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgfApIAAhPIASAAIAAAIIABAAQACgEAFgDQAEgDAGABQAHAAAGACQAGAEAEAGQADAHAAAKQAAAJgDAGQgEAGgGAEQgGADgHAAQgGAAgEgDQgFgCgCgEIgBAAIAAAggAgIgUQgEAEAAAGQAAAGAEADQAEADAEAAQAGAAADgDQAEgDgBgGQABgGgEgEQgDgDgGAAQgEAAgEADg");
	this.shape_5.setTransform(32.25,11.15);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgSAaQgFgEgEgGQgEgHABgJQgBgJAEgHQAEgGAFgEQAHgCAHAAQAGgBAEADQAFADACAEIAAgIIATAAIAAA2IgTAAIAAgHQgCAEgFACQgEADgGAAQgHAAgHgDgAgIgJQgEAEAAAFQAAAGAEADQADAEAFAAQAFAAAEgEQAEgDAAgGQAAgFgEgEQgEgDgFAAQgFAAgDADg");
	this.shape_6.setTransform(24.9,10.05);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgaAcIAAg3IAjAAQAJAAADAEQAFAEAAAGQAAAEgDADQgCAEgGABQAHABACACQAEADAAAHQAAAFgDAEQgCADgEACQgEACgFAAgAgIAPIALAAQAAAAABAAQABAAAAAAQABAAAAgBQABAAAAAAQAAAAABgBQAAAAAAgBQAAAAAAgBQABAAAAgBQAAAAgBgBQAAAAAAgBQAAAAAAgBQgBAAAAAAQAAgBgBAAQAAAAgBAAQAAgBgBAAQgBAAAAAAIgLAAgAgIgGIAKAAIAEgBIABgDIgBgDIgEgBIgKAAg");
	this.shape_7.setTransform(18.55,10.025);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgPAZQgHgDgEgGQgEgIAAgIQAAgIAEgHQAEgGAHgEQAHgDAIAAQAJAAAHADQAHAEAEAGQAEAHAAAIQAAAIgEAIQgEAGgHADQgHAEgJAAQgIAAgHgEgAgIgJQgEAEAAAFQAAAGAEADQADAEAFAAQAFAAAEgEQAEgDAAgGQAAgFgEgEQgEgDgFAAQgFAAgDADg");
	this.shape_8.setTransform(11.875,10.05);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgIAqIAAhCIgWAAIAAgRIA+AAIAAARIgXAAIAABCg");
	this.shape_9.setTransform(5.3,8.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text_ico_1, new cjs.Rectangle(0,0,76.4,17.9), null);


(lib.termos = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.thermos();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,349,433);


(lib.tag_4_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AA+BKIgWhNIgBAAIgYA6IgdAAIgYg6IAAAAIgWBNIgvAAIAuiTIAjAAIAaBAIAAAAIAchAIAjAAIAtCTg");
	this.shape.setTransform(234.175,23);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgjBFQgTgKgLgRQgJgSgBgYQABgYAJgRQALgSARgKQARgJAWAAQAXAAAQAJQARAIAJASQAJARAAAaIAAALIhpAAQACAOALAHQAKAGAOAAQAOAAAKgEQAMgEAGgFIASAkQgMAIgPAFQgPAEgTABQgYgBgSgJgAAegQQgCgNgHgHQgIgIgMAAQgLAAgJAHQgIAGgCAPIA7AAIAAAAg");
	this.shape_1.setTransform(214.85,23.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAdBKIAAhPIgBAAIg+BPIgqAAIAAiTIAwAAIAABPIABAAIA+hPIArAAIAACTg");
	this.shape_2.setTransform(197.35,23);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAbBKIAAg3Ig1AAIAAA3IgwAAIAAiTIAwAAIAAAxIA1AAIAAgxIAwAAIAACTg");
	this.shape_3.setTransform(179.15,23);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgwBGQgQgJgJgRQgJgSgBgaQABgZAJgSQAJgRAQgJQAQgJAUAAQARAAALAHQAMAGAHAMIAAAAIAAgUIAxAAIAACTIgxAAIAAgUIAAAAQgHALgMAHQgLAGgRABQgUAAgQgJgAgXgZQgKAKAAAPQAAAQAKAJQAJAKAOAAQAPAAAKgKQAJgJABgQQgBgPgJgKQgKgIgPgBQgOABgJAIg");
	this.shape_4.setTransform(160.35,23);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhJBKIAAiTIBhAAQAWAAAMAKQALAKAAAQQAAALgGAJQgHAKgOADIAAABQAPABAJAIQAIAJAAAQQAAAPgHAJQgGAKgLAFQgLAEgNAAgAgYApIAfAAQAIAAAEgEQAEgEAAgGQAAgHgEgCQgEgDgIAAIgfAAgAgYgRIAdAAQAHAAAEgDQADgDAAgFQAAgGgDgDQgEgDgHAAIgdAAg");
	this.shape_5.setTransform(143.275,23);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAdBKIAAhPIgBAAIg+BPIgrAAIAAiTIAxAAIAABPIABAAIA+hPIArAAIAACTg");
	this.shape_6.setTransform(125.15,23);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("ABKBKIgzhEIAABEIgtAAIAAhEIgyBEIg/AAIBChQIg4hDIA8AAIArA6IAAg6IAtAAIAAA6IAsg6IA7AAIg4BDIBCBQg");
	this.shape_7.setTransform(102.225,23);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("Ag6BqIAlhOIhCiFIA4AAIAhBSIAlhSIAxAAIhhDTg");
	this.shape_8.setTransform(79.525,26.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AhRBKIAAgtIAKAAQAGAAADgEQAEgDABgLIAAhUICKAAIAACTIgwAAIAAhoIgqAAIAAAyQAAAcgPANQgPANgYAAg");
	this.shape_9.setTransform(60.9,23.025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgbBFQgTgJgKgSQgLgSAAgYQAAgXALgSQAKgRATgKQASgKAXAAQAQAAANAEQANADAMAIIgUAmQgGgEgIgDQgHgCgKAAQgKAAgHAFQgJAEgEAHQgFAIgBAKQABALAFAHQAEAJAJADQAHAFAKAAQAKgBAHgCQAIgCAGgEIAUAmQgMAIgNADQgNAEgQAAQgXgBgSgJg");
	this.shape_10.setTransform(45.375,23);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgoBqQgTgJgNgXQgMgWAAgnQAAgjALgYQALgZATgLQAJgEALgEIAWgGIAQgGQAIgCACgEQADgDABgDIAxAAQgBAPgGAMQgGAMgPAFQgFACgKACIgTAGIgSAFQgKADgGADQgMAGgGAMQgFAMgBARIABAAQAHgTAPgJQAPgJATAAQAUABAQAJQAPAJAKARQAJAQAAAYQAAAXgKASQgKARgSAKQgTAKgaAAQgWAAgUgJgAgWALQgKAJAAARQAAAPAKAKQAJAJANAAQAQAAAJgJQAKgKAAgPQAAgRgKgJQgJgJgQAAQgNAAgJAJg");
	this.shape_11.setTransform(28.7,19.35);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgqBFQgTgKgKgRQgLgTgBgXQABgXALgSQAKgRATgKQASgKAYAAQAZAAASAKQASAKAMARQAKASAAAXQAAAXgKATQgMARgSAKQgSAJgZABQgYgBgSgJgAgYgZQgKAKAAAPQAAAQAKAJQAKAKAOAAQAPAAAJgKQALgJAAgQQAAgPgLgKQgJgIgPgBQgOABgKAIg");
	this.shape_12.setTransform(10.55,23);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_4_3, new cjs.Rectangle(0,0,247,40.3), null);


(lib.tag_4_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AA+BKIgWhNIgBAAIgYA6IgdAAIgYg6IAAAAIgWBNIgvAAIAuiTIAjAAIAaBAIAAAAIAchAIAjAAIAtCTg");
	this.shape.setTransform(195.525,23);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AA0BKIAAiTIAwAAIAACTgAhjBKIAAiTIAwAAIAAAoIAhAAQARAAAMAGQANAGAIAMQAGAKABATQgBASgGANQgIAMgNAFQgMAGgRAAgAgzAkIAXAAQAKAAAEgDQAFgFAAgIQAAgJgFgDQgEgEgKgBIgXAAg");
	this.shape_1.setTransform(172.85,23);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAbBKIAAg3Ig1AAIAAA3IgwAAIAAiTIAwAAIAAAxIA1AAIAAgxIAxAAIAACTg");
	this.shape_2.setTransform(152.35,23);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgYBKIAAhnIgvAAIAAgsICOAAIAAAsIgvAAIAABng");
	this.shape_3.setTransform(136.05,23);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgwBGQgPgJgKgRQgKgSAAgaQAAgZAKgSQAKgRAPgJQAQgJATAAQASAAALAHQAMAGAHAMIABAAIAAgUIAwAAIAACTIgwAAIAAgUIgBAAQgHALgMAHQgLAGgSABQgTAAgQgJgAgXgZQgKAKAAAPQAAAQAKAJQAJAKAOAAQAPAAAJgKQAKgJABgQQgBgPgKgKQgJgIgPgBQgOABgJAIg");
	this.shape_4.setTransform(119,23);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhQBKIAAgtIAJAAQAGAAADgEQAEgDAAgLIAAhUICLAAIAACTIgwAAIAAhoIgqAAIAAAyQgBAcgOANQgOANgZAAg");
	this.shape_5.setTransform(100.3,23.025);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAcBKIAAhnIg2AAIAABnIgxAAIAAiTIAxAAIBmAAIAACTg");
	this.shape_6.setTransform(82.725,23);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgbBFQgTgJgKgSQgLgSAAgYQAAgXALgSQAKgRATgKQASgKAXAAQAQAAANAEQANADAMAIIgUAmQgGgEgIgDQgHgCgKAAQgKAAgHAFQgJAEgEAHQgFAIgBAKQABALAFAHQAEAJAJADQAHAFAKAAQAKgBAHgCQAIgCAGgEIAUAmQgMAIgNADQgNAEgQAAQgXgBgSgJg");
	this.shape_7.setTransform(66.675,23);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgjBFQgTgKgLgRQgJgSgBgYQABgYAJgRQALgSARgKQARgJAWAAQAXAAAQAJQARAIAJASQAJARAAAaIAAALIhpAAQACAOALAHQAKAGAOAAQAOAAAKgEQAMgEAGgFIASAkQgMAIgPAFQgPAEgTABQgYgBgSgJgAAegQQgCgNgHgHQgIgIgMAAQgLAAgJAHQgIAGgCAPIA7AAIAAAAg");
	this.shape_8.setTransform(51.05,23.025);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgoBqQgTgJgNgXQgMgWAAgnQAAgjALgYQALgZATgLQAJgEALgEIAWgGIAQgGQAIgCACgEQADgDABgDIAwAAQAAAPgGAMQgGAMgPAFQgFACgKACIgTAGIgTAFQgJADgGADQgMAGgGAMQgFAMgBARIABAAQAHgTAPgJQAPgJATAAQAUABAQAJQAPAJAKARQAJAQAAAYQAAAXgKASQgKARgSAKQgTAKgaAAQgXAAgTgJgAgWALQgKAJAAARQAAAPAKAKQAJAJANAAQAQAAAJgJQAKgKAAgPQAAgRgKgJQgJgJgQAAQgNAAgJAJg");
	this.shape_9.setTransform(33.65,19.35);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgbBFQgTgJgKgSQgLgSAAgYQAAgXALgSQAKgRATgKQASgKAXAAQAQAAANAEQANADAMAIIgUAmQgGgEgIgDQgHgCgKAAQgKAAgHAFQgJAEgEAHQgFAIgBAKQABALAFAHQAEAJAJADQAHAFAKAAQAKgBAHgCQAIgCAGgEIAUAmQgMAIgNADQgNAEgQAAQgXgBgSgJg");
	this.shape_10.setTransform(9.025,23);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_4_2, new cjs.Rectangle(0,0,208.4,40.3), null);


(lib.tag_4_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AgwBGQgPgJgKgRQgKgSAAgaQAAgZAKgSQAKgRAPgJQAQgJATAAQASAAALAHQAMAGAHAMIABAAIAAgUIAwAAIAACTIgwAAIAAgUIgBAAQgHALgMAHQgLAGgSABQgTAAgQgJgAgXgZQgKAKAAAPQAAAQAKAJQAJAKAOAAQAPAAAKgKQAJgJABgQQgBgPgJgKQgKgIgPgBQgOABgJAIg");
	this.shape.setTransform(86.25,23);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgYBKIAAhnIgvAAIAAgsICOAAIAAAsIgvAAIAABng");
	this.shape_1.setTransform(69.9,23);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhTBtIAAjUIAxAAIAAAVIAAAAQAHgMAMgGQAMgIARABQATgBAQAKQAQAIAJASQAKASAAAaQAAAZgKARQgJASgQAIQgQAJgTAAQgRAAgMgGQgMgIgHgKIAAAAIAABUgAgXg2QgKAJAAARQAAAQAKAIQAJAJAOAAQAPAAAKgJQAJgIABgQQgBgRgJgJQgKgJgPAAQgOAAgJAJg");
	this.shape_2.setTransform(53.5,25.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgwBGQgPgJgKgRQgJgSgBgaQABgZAJgSQAKgRAPgJQAQgJAUAAQARAAALAHQAMAGAHAMIAAAAIAAgUIAxAAIAACTIgxAAIAAgUIAAAAQgHALgMAHQgLAGgRABQgUAAgQgJgAgXgZQgKAKAAAPQAAAQAKAJQAJAKAOAAQAPAAAKgKQAJgJAAgQQAAgPgJgKQgKgIgPgBQgOABgJAIg");
	this.shape_3.setTransform(33.9,23);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAkBwIhchsIAABsIgyAAIAAjfIAyAAIAABjIBPhjIBEAAIhcBpIBsB2g");
	this.shape_4.setTransform(14.175,19.175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_4_1, new cjs.Rectangle(0,0,97.7,40.3), null);


(lib.tag_3_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAZBBIAAhFIAAAAIg3BFIglAAIAAiBIAqAAIAABFIABAAIA3hFIAlAAIAACBg");
	this.shape.setTransform(169.525,20.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAZBBIAAhFIAAAAIg3BFIglAAIAAiBIAqAAIAABFIABAAIA3hFIAlAAIAACBg");
	this.shape_1.setTransform(153.275,20.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgYA9QgQgJgKgPQgJgQAAgVQAAgUAJgQQAKgPAQgJQARgJATAAQAOAAAMAEQAMADAKAGIgRAiQgHgEgGgCQgHgCgIAAQgJAAgGAEQgIAEgEAGQgEAHgBAJQABAKAEAHQAEAGAIAEQAGADAJAAQAIAAAHgCQAGgCAHgDIARAiQgKAGgMADQgMAEgOAAQgTgBgRgIg");
	this.shape_2.setTransform(139,20.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgYA9QgQgJgKgPQgJgQAAgVQAAgUAJgQQAKgPAQgJQARgJATAAQAPAAALAEQALADALAGIgSAiQgGgEgGgCQgHgCgJAAQgIAAgGAEQgHAEgFAGQgEAHAAAJQAAAKAEAHQAFAGAHAEQAGADAIAAQAJAAAHgCQAGgCAGgDIASAiQgLAGgLADQgLAEgPAAQgTgBgRgIg");
	this.shape_3.setTransform(126.2,20.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAZBBIAAhFIAAAAIg3BFIglAAIAAiBIAqAAIAABFIABAAIA3hFIAlAAIAACBg");
	this.shape_4.setTransform(111.475,20.275);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AA3BBIgUhEIAAAAIgWA0IgZAAIgVg0IgBAAIgTBEIgqAAIApiBIAfAAIAXA5IABAAIAYg5IAeAAIAoCBg");
	this.shape_5.setTransform(93.45,20.275);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AglA9QgQgJgKgPQgKgQAAgVQAAgUAKgQQAKgPAQgJQARgJAUAAQAVAAARAJQAQAJAKAPQAJAQABAUQgBAVgJAQQgKAPgQAJQgRAIgVABQgUgBgRgIgAgVgVQgIAIgBANQABAOAIAIQAIAIANAAQANAAAIgIQAJgIABgOQgBgNgJgIQgIgIgNgBQgNABgIAIg");
	this.shape_6.setTransform(75.7,20.275);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAQBBIgsg8IAAA8IgqAAIAAiBIAqAAIAAAzIAmgzIA1AAIg0A7IA8BGg");
	this.shape_7.setTransform(60.525,20.275);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgfBDQgQgDgMgFIAMgfIAVAGQAMADAMAAQAKAAAFgDQAFgDAAgFQAAgHgFgDQgGgDgIAAIgaAAIAAgbIAaAAQAHAAADgEQAEgDAAgFQAAgGgFgCQgFgCgIAAQgKAAgKABIgUAFIgJgfIAYgFQANgDARAAQAaAAAPAIQAPAIAAAUQAAAMgHAHQgGAIgOADIAAAAQAOACAIAIQAJAJAAANQAAAUgPAKQgPAKgfABQgPAAgPgDg");
	this.shape_8.setTransform(38.175,20.275);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AggA9QgQgJgJgQQgJgPAAgVQAAgVAJgPQAJgQAPgJQAPgHAUgBQAUAAAOAIQAPAHAIAQQAIAPAAAXIAAAKIhdAAQADAMAIAGQAJAFANABQALgBAKgDIAQgIIAQAgQgLAGgNAFQgNAEgRABQgVgBgRgIgAAagOQgBgMgHgGQgHgHgLABQgJAAgIAFQgHAGgCANIA0AAIAAAAg");
	this.shape_9.setTransform(24.8,20.3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgjBdQgRgIgLgUQgLgTAAgiQAAgfAKgWQAJgVARgJIASgIIAUgGIANgEQAHgCACgEQADgDAAgDIArAAQAAAOgFAKQgGALgNAFIgNADIgRAFIgQAEIgNAFQgMAGgEALQgFALgBAPIABAAQAGgRANgIQAOgHAQgBQASAAAOAJQAOAIAIAPQAIANAAAVQAAAVgJAQQgJAPgQAJQgQAIgXABQgUAAgRgJgAgUAKQgIAIgBAOQABAOAIAIQAJAJAMAAQAMAAAJgJQAJgIAAgOQAAgOgJgIQgJgIgMgBQgMABgJAIg");
	this.shape_10.setTransform(9.425,17.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_3_3, new cjs.Rectangle(0,0,179.2,35.5), null);


(lib.tag_3_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAuBjIguhFIgtBFIg4AAIBKhnIhDheIA4AAIAmA7IAng7IA4AAIhDBeIBKBng");
	this.shape.setTransform(189.025,16.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAfBjIhRhfIAABfIgrAAIAAjFIArAAIAABYIBGhYIA8AAIhRBdIBfBog");
	this.shape_1.setTransform(169.4,16.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("ABhBjIhMhiIAABiIgpAAIAAhiIhMBiIg+AAIBYhmIhMhfIA6AAIBEBaIAAhaIApAAIAABaIBDhaIA7AAIhLBfIBXBmg");
	this.shape_2.setTransform(142.3,16.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgqA+QgOgIgIgQQgJgPAAgXQAAgWAJgPQAIgQAOgIQAOgIARAAQAOAAALAGQALAGAFAKIABAAIAAgRIArAAIAACBIgrAAIAAgSIgBAAQgFALgLAFQgLAGgOABQgRAAgOgIgAgUgVQgJAIAAANQAAAOAJAIQAHAIANAAQANAAAIgIQAJgIAAgOQAAgNgJgIQgIgIgNgBQgNABgHAIg");
	this.shape_3.setTransform(110.3,20.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgUBBIAAhbIgqAAIAAgmIB9AAIAAAmIgqAAIAABbg");
	this.shape_4.setTransform(95.9,20.275);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgqA+QgOgIgJgQQgIgPAAgXQAAgWAIgPQAJgQAOgIQANgIASAAQAPAAAKAGQAKAGAHAKIAAAAIAAgRIArAAIAACBIgrAAIAAgSIAAAAQgHALgKAFQgKAGgPABQgSAAgNgIgAgVgVQgIAIgBANQABAOAIAIQAJAIAMAAQANAAAJgIQAIgIAAgOQAAgNgIgIQgJgIgNgBQgMABgJAIg");
	this.shape_5.setTransform(80.9,20.275);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhHBBIAAgnIAIAAQAGAAADgDQADgEAAgJIAAhKIB7AAIAACBIgrAAIAAhbIglAAIAAAsQgBAYgMALQgNAMgWAAg");
	this.shape_6.setTransform(64.35,20.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAYBBIAAhbIgvAAIAABbIgrAAIAAiBIArAAIBaAAIAACBg");
	this.shape_7.setTransform(48.925,20.275);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AglA9QgRgJgJgPQgKgQAAgVQAAgUAKgQQAJgPARgJQARgJAUAAQAVAAAQAJQASAJAIAPQAKAQAAAUQAAAVgKAQQgIAPgSAJQgQAIgVABQgUgBgRgIgAgVgVQgIAIgBANQABAOAIAIQAJAIAMAAQANAAAJgIQAIgIABgOQgBgNgIgIQgJgIgNgBQgMABgJAIg");
	this.shape_8.setTransform(33,20.275);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAZBBIAAhFIAAAAIg3BFIglAAIAAiBIAqAAIAABFIABAAIA3hFIAlAAIAACBg");
	this.shape_9.setTransform(9.475,20.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_3_2, new cjs.Rectangle(0,0,200.7,35.5), null);


(lib.tag_3_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAZBBIAAgqIgGAAIghAqIg1AAIAmgsQgPgFgIgLQgIgLAAgOQABgVAMgMQANgLAVAAIBRAAIAACBgAgIgcQgEAEAAAGQAAAGAEAEQAFAEAIAAIAUAAIAAgcIgUAAQgIAAgFAEg");
	this.shape.setTransform(229.475,20.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAZBBIAAhFIAAAAIg3BFIglAAIAAiBIAqAAIAABFIABAAIA3hFIAlAAIAACBg");
	this.shape_1.setTransform(214.075,20.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgVBBIAAhbIgpAAIAAgmIB9AAIAAAmIgqAAIAABbg");
	this.shape_2.setTransform(199.55,20.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAZBBIAAgqIgGAAIghAqIg1AAIAmgsQgPgFgIgLQgIgLAAgOQABgVAMgMQANgLAVAAIBRAAIAACBgAgIgcQgEAEAAAGQAAAGAEAEQAFAEAIAAIAUAAIAAgcIgUAAQgIAAgFAEg");
	this.shape_3.setTransform(185.025,20.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAXBBIAAgwIguAAIAAAwIgrAAIAAiBIArAAIAAArIAuAAIAAgrIArAAIAACBg");
	this.shape_4.setTransform(169.85,20.275);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgYA9QgQgJgKgPQgJgQAAgVQAAgUAJgQQAKgPAQgJQARgJATAAQAOAAAMAEQALADALAGIgRAiQgHgEgGgCQgHgCgIAAQgJAAgGAEQgIAEgEAGQgEAHgBAJQABAKAEAHQAEAGAIAEQAGADAJAAQAIAAAHgCQAGgCAHgDIARAiQgLAGgLADQgMAEgOAAQgTgBgRgIg");
	this.shape_5.setTransform(155.75,20.275);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgUAuIAQguIgSAAIAAgtIAtAAIAAAtIgZAug");
	this.shape_6.setTransform(138.275,26.85);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAtBBIAAiBIAsAAIAACBgAhYBBIAAiBIArAAIAAAjIAdAAQAPAAALAFQALAFAGALQAHAJAAARQAAAQgHALQgGAKgLAFQgLAFgPAAgAgtAgIAUAAQAJAAAEgDQAEgEAAgHQAAgIgEgDQgEgEgJAAIgUAAg");
	this.shape_7.setTransform(124.7,20.275);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AAsBUIAAgiIhXAAIAAAiIgkAAIAAhFIARAAQAEgIACgIQACgIABgLIAAg/IApAAIA6AAIARAAIAABiIARAAIAABFgAgMgTQAAAKgCAJQgCAIgDAHIAoAAIAAg9IghAAg");
	this.shape_8.setTransform(106.3,22.125);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AglA9QgRgJgJgPQgKgQAAgVQAAgUAKgQQAJgPARgJQAQgJAVAAQAVAAAQAJQASAJAIAPQAKAQAAAUQAAAVgKAQQgIAPgSAJQgQAIgVABQgVgBgQgIgAgVgVQgIAIgBANQABAOAIAIQAJAIAMAAQANAAAJgIQAIgIABgOQgBgNgIgIQgJgIgNgBQgMABgJAIg");
	this.shape_9.setTransform(90.25,20.275);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AhABBIAAiBIBVAAQATAAALAIQAKAJAAAOQAAAKgGAIQgFAJgOADQAOACAHAGQAIAIAAAOQAAAOgGAIQgFAIgKAEQgKAEgLAAgAgVAkIAbAAQAHAAAEgDQADgDAAgGQABgGgEgDQgEgCgGAAIgcAAgAgVgPIAZAAQAGAAAEgCQADgDAAgFQAAgFgDgDQgEgCgGAAIgZAAg");
	this.shape_10.setTransform(75.2,20.275);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AggA9QgQgJgJgQQgJgPAAgVQAAgVAJgPQAJgQAPgJQAPgHAUgBQAUAAAPAIQAOAHAIAQQAIAPAAAXIAAAKIhdAAQADAMAIAGQAJAFANABQAMgBAJgDIARgIIAPAgQgLAGgNAFQgNAEgRABQgVgBgRgIgAAagOQgBgMgHgGQgHgHgLABQgJAAgIAFQgHAGgCANIA0AAIAAAAg");
	this.shape_11.setTransform(60.25,20.3);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AhJBgIAAi6IArAAIAAARIAAAAQAHgKAKgGQAKgGAPAAQARAAAOAIQAOAIAJAQQAHAPABAXQgBAXgHAOQgJAQgOAIQgOAIgRAAQgPgBgKgGQgKgFgHgLIAAAAIAABLgAgUgvQgJAIAAAOQAAAOAJAIQAIAHAMAAQANAAAJgHQAIgIAAgOQAAgOgIgIQgJgIgNgBQgMABgIAIg");
	this.shape_12.setTransform(44.9,22.875);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgfA9QgRgJgJgQQgJgPAAgVQAAgVAJgPQAJgQAPgJQAPgHAUgBQAUAAAOAIQAPAHAIAQQAIAPAAAXIAAAKIhdAAQACAMAKAGQAIAFAMABQANgBAJgDIAQgIIAQAgQgKAGgOAFQgNAEgRABQgVgBgQgIgAAZgOQAAgMgHgGQgHgHgLABQgJAAgIAFQgHAGgCANIAzAAIAAAAg");
	this.shape_13.setTransform(29.05,20.3);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AApBjIAAicIhRAAIAACcIgsAAIAAjFICpAAIAADFg");
	this.shape_14.setTransform(11.575,16.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_3_1, new cjs.Rectangle(0,0,239,35.5), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AAhB5IAAhdIgBAAIhHBdIgxAAIAAiqIA4AAIAABcIABAAIBHhcIAxAAIAACqgAgahDQgPgIgHgNQgIgOgBgSIAkAAQAAALAGAHQAGAIAMAAQAOAAAFgIQAHgHAAgLIAjAAQAAASgIAOQgIANgOAIQgNAHgSAAQgQAAgNgHg");
	this.shape.setTransform(140.05,22.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgxBPQgVgLgMgUQgNgVAAgbQAAgaANgVQAMgUAVgLQAWgMAbAAQAcAAAVAMQAWALAMAUQAMAVABAaQgBAbgMAVQgMAUgWALQgVAMgcAAQgbAAgWgMgAgcgcQgLAKAAASQAAATALAKQAMALAQAAQARAAALgLQALgKABgTQgBgSgLgKQgLgLgRAAQgQAAgMALg");
	this.shape_1.setTransform(119.125,26.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgbBVIAAh3Ig2AAIAAgyICjAAIAAAyIg2AAIAAB3g");
	this.shape_2.setTransform(100.35,26.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhgB9IAAjzIA4AAIAAAXIABAAQAIgOAOgHQANgIAUAAQAWAAASAKQATAKALAVQAKAUABAeQgBAegKATQgLAUgTAKQgSAKgWAAQgUAAgNgHQgOgIgIgNIgBAAIAABhgAgbg+QgLAKAAATQAAASALALQALAKAQAAQARAAALgKQALgLAAgSQAAgTgLgKQgLgLgRAAQgQAAgLALg");
	this.shape_3.setTransform(81.5,29.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("Ag3BRQgTgLgKgUQgMgUAAgeQAAgdAMgUQAKgUATgLQARgKAXAAQAUAAANAIQAOAIAIANIABAAIAAgXIA4AAIAACpIg4AAIAAgXIgBAAQgIANgOAIQgNAIgUAAQgXAAgRgKgAgbgcQgLAKAAASQAAATALAKQALALAQAAQARAAALgLQALgKAAgTQAAgSgLgKQgLgLgRAAQgQAAgLALg");
	this.shape_4.setTransform(59,26.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAVBVIg6hOIAABOIg3AAIAAipIA3AAIAABDIAyhDIBFAAIhEBNIBPBcg");
	this.shape_5.setTransform(39.15,26.425);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AggBPQgVgLgMgUQgMgUAAgcQAAgbAMgUQAMgUAVgLQAWgMAaAAQASAAAPAFQAPAEAOAIIgXAsQgHgFgJgCQgJgDgLAAQgLAAgJAFQgJAFgGAIQgGAJAAAMQAAANAGAJQAGAIAJAFQAJAFALAAQALAAAJgDQAJgCAHgFIAXAsQgOAIgPAFQgPAEgSAAQgaAAgWgMg");
	this.shape_6.setTransform(10.375,26.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_2_3, new cjs.Rectangle(0,0,152.7,46.3), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AhCB8IAAhCIgjAAIAAgLIAjAAIAAgTIgjAAIAAgwIAjAAIAAhnIBSAAQAcAAATAJQATAJAKASQAKAQAAAXQAAAXgKASQgKAPgTAKQgTAKgcAAIgdAAIAAATIBDAAIAAALIhDAAIAABCgAgNgUIAXAAQAQABAJgGQAJgHAAgQQAAgPgJgGQgJgHgQABIgXAAg");
	this.shape.setTransform(223.725,22.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgUB8IAAjCIgOAAIAAg1IBFAAIAAD3g");
	this.shape_1.setTransform(205.175,22.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("Ag4BRQgRgLgLgUQgLgUAAgeQAAgdALgUQALgUARgLQASgKAXAAQAUAAANAIQAOAIAIANIABAAIAAgXIA3AAIAACpIg3AAIAAgXIgBAAQgIANgOAIQgNAIgUAAQgXAAgSgKgAgbgcQgLAKAAASQAAATALAKQALALAQAAQARAAALgLQALgKAAgTQAAgSgLgKQgLgLgRAAQgQAAgLALg");
	this.shape_2.setTransform(179,26.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgpBXQgVgDgPgGIAPgpIAcAHQAPAEAQAAQANAAAGgEQAHgDAAgHQAAgJgHgEQgGgEgMAAIgiAAIAAgkIAjAAQAIAAAGgEQAEgEAAgHQAAgHgHgEQgGgDgLAAQgNAAgMADIgbAGIgMgpIAfgGQASgEAVAAQAjAAATAKQAUALAAAaQAAAPgJAKQgIAKgTADIAAABQATADALAKQALALAAASQAAAagTANQgTAOgqAAQgTAAgUgEg");
	this.shape_3.setTransform(160,26.4239);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AhUBVIAAipIBvAAQAaAAANALQANALAAATQABANgIALQgHAKgRAEIAAABQASACAJAJQAKAKAAATQAAARgIALQgHALgNAFQgMAFgPAAgAgcAvIAkAAQAJAAAFgEQAFgEAAgIQAAgHgFgEQgFgDgJAAIgkAAgAgcgTIAhAAQAIAAAFgEQAEgEAAgGQAAgHgEgDQgFgDgIAAIghAAg");
	this.shape_4.setTransform(132.975,26.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgxBPQgVgLgMgUQgNgVAAgbQAAgaANgVQAMgUAVgLQAWgMAbAAQAcAAAVAMQAWALAMAUQAMAVABAaQgBAbgMAVQgMAUgWALQgVAMgcAAQgbAAgWgMgAgcgcQgLAKAAASQAAATALAKQAMALAQAAQARAAALgLQALgKABgTQgBgSgLgKQgLgLgRAAQgQAAgMALg");
	this.shape_5.setTransform(112.475,26.425);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhgB9IAAjzIA4AAIAAAXIABAAQAIgOAOgHQANgIAUAAQAWAAASAKQATAKAKAVQALAUABAeQgBAegLATQgKAUgTAKQgSAKgWAAQgUAAgNgHQgOgIgIgNIgBAAIAABhgAgbg+QgLAKgBATQABASALALQALAKARAAQAQAAALgKQALgLAAgSQAAgTgLgKQgLgLgQAAQgRAAgLALg");
	this.shape_6.setTransform(91.65,29.85);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("Ag3BRQgTgLgLgUQgKgUgBgeQABgdAKgUQALgUATgLQARgKAXAAQAUAAAOAIQANAIAIANIAAAAIAAgXIA5AAIAACpIg5AAIAAgXIAAAAQgIANgNAIQgOAIgUAAQgXAAgRgKgAgbgcQgLAKgBASQABATALAKQALALAQAAQARAAALgLQALgKAAgTQAAgSgLgKQgLgLgRAAQgQAAgLALg");
	this.shape_7.setTransform(69.15,26.425);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AhUBVIAAipIBvAAQAaAAANALQANALAAATQABANgIALQgHAKgRAEIAAABQASACAJAJQAKAKAAATQAAARgIALQgHALgNAFQgMAFgPAAgAgcAvIAkAAQAJAAAFgEQAFgEAAgIQAAgHgFgEQgFgDgJAAIgkAAgAgcgTIAhAAQAIAAAFgEQAEgEAAgGQAAgHgEgDQgFgDgIAAIghAAg");
	this.shape_8.setTransform(49.425,26.425);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgxBPQgVgLgMgUQgNgVAAgbQAAgaANgVQAMgUAVgLQAWgMAbAAQAcAAAVAMQAWALAMAUQAMAVABAaQgBAbgMAVQgMAUgWALQgVAMgcAAQgbAAgWgMgAgcgcQgLAKAAASQAAATALAKQAMALAQAAQARAAALgLQALgKABgTQgBgSgLgKQgLgLgRAAQgQAAgMALg");
	this.shape_9.setTransform(28.925,26.425);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgbBVIAAh3Ig2AAIAAgyICjAAIAAAyIg2AAIAAB3g");
	this.shape_10.setTransform(10.15,26.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_2_2, new cjs.Rectangle(0,0,237,46.3), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AA8BVIAAipIA3AAIAACpgAhzBVIAAipIA4AAIAAAuIAnAAQATAAAOAHQAOAGAJAOQAIANAAAVQAAAVgIAOQgJAOgOAHQgOAGgTAAgAg7AqIAaAAQALAAAFgFQAHgEAAgKQAAgJgHgFQgFgFgLAAIgaAAg");
	this.shape.setTransform(173.4,26.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAfBVIAAg/Ig9AAIAAA/Ig4AAIAAipIA4AAIAAA5IA9AAIAAg5IA4AAIAACpg");
	this.shape_1.setTransform(149.8,26.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgxBPQgVgLgMgUQgNgVAAgbQAAgaANgVQAMgUAVgLQAWgMAbAAQAcAAAVAMQAWALAMAUQAMAVABAaQgBAbgMAVQgMAUgWALQgVAMgcAAQgbAAgWgMgAgcgcQgLAKAAASQAAATALAKQAMALAQAAQARAAALgLQALgKABgTQgBgSgLgKQgLgLgRAAQgQAAgMALg");
	this.shape_2.setTransform(129.125,26.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAhBVIAAhbIgBAAIhHBbIgxAAIAAipIA4AAIAABbIAAAAIBIhbIAxAAIAACpg");
	this.shape_3.setTransform(108.1,26.425);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AhdBWIAAg1IALAAQAHABAEgEQAEgFABgMIAAhhICgAAIAACpIg4AAIAAh3IgxAAIAAA5QAAAggRAPQgQAQgdAAg");
	this.shape_4.setTransform(86.375,26.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhdBWIAAg1IALAAQAHABAEgEQAEgFABgMIAAhhICgAAIAACpIg4AAIAAh3IgxAAIAAA5QAAAggRAPQgQAQgdAAg");
	this.shape_5.setTransform(65.525,26.45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAhBVIAAhbIgBAAIhHBbIgxAAIAAipIA4AAIAABbIAAAAIBIhbIAxAAIAACpg");
	this.shape_6.setTransform(45.1,26.425);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("ABoCBIgjiSIgBAAIgvBtIgoAAIgwhtIgBAAIgjCSIg8AAIBCkBIAsAAIA1CDIABAAIA2iDIArAAIBCEBg");
	this.shape_7.setTransform(18.125,22.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_2_1, new cjs.Rectangle(0,0,188.6,46.3), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("Ag7BVQgSgLgMgVQgLgVgBggQABgfALgVQAMgWASgKQAUgLAXAAQAWAAANAIQAPAJAJAOIABAAIAAgZIA6AAIAACzIg6AAIAAgZIgBAAQgJAOgPAJQgNAHgWABQgXAAgUgLgAgcgdQgMAKgBATQABAUAMAKQALAMARAAQASAAAMgMQAMgKAAgUQAAgTgMgKQgMgMgSAAQgRAAgLAMg");
	this.shape.setTransform(205.15,27.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAWBaIg8hSIAABSIg7AAIAAizIA7AAIAABHIAzhHIBJAAIhHBRIBTBig");
	this.shape_1.setTransform(184.225,27.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAgBaIAAhDIhAAAIAABDIg7AAIAAizIA7AAIAAA8IBAAAIAAg8IA8AAIAACzg");
	this.shape_2.setTransform(161.65,27.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("Ag6BVQgUgLgLgVQgMgVAAggQAAgfAMgVQALgWAUgKQATgLAXAAQAVAAAOAIQAPAJAIAOIABAAIAAgZIA7AAIAACzIg7AAIAAgZIgBAAQgIAOgPAJQgOAHgVABQgXAAgTgLgAgdgdQgLAKAAATQAAAUALAKQAMAMARAAQASAAAMgMQALgKABgUQgBgTgLgKQgMgMgSAAQgRAAgMAMg");
	this.shape_3.setTransform(138.85,27.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AhmCJIAAkRIA8AAICDAAIAAA5IiDAAIAAApIA0AAQAZAAAVAIQAVAJAMATQANATABAgQgBAfgNATQgMAUgVAJQgVAJgZAAgAgqBSIArAAQASAAAKgIQALgJAAgQQAAgRgLgJQgKgIgSAAIgrAAg");
	this.shape_4.setTransform(116.625,23.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAiBdIAAheQAAgVgIgJQgJgKgQAAQgPAAgJAKQgKAKAAAXIAABbIg7AAIAAizIA6AAIAAAbIABAAQAJgQAPgJQAOgIAUAAQAUAAAPAHQAPAJAJAQQAIARABAaIAABug");
	this.shape_5.setTransform(82.825,27.65);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgzBUQgXgMgNgVQgNgWAAgdQAAgcANgWQANgVAXgMQAXgMAcAAQAeAAAWAMQAXAMANAVQANAWAAAcQAAAdgNAWQgNAVgXAMQgWAMgeAAQgcAAgXgMgAgdgdQgMAKAAATQAAAUAMAKQAMAMARAAQASAAAMgMQAMgKAAgUQAAgTgMgKQgMgMgSAAQgRAAgMAMg");
	this.shape_6.setTransform(60.775,27.95);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AhRBaIAAgtIBUhUIhOAAIAAgyICXAAIAAArIhWBXIBcAAIAAAxg");
	this.shape_7.setTransform(41.075,27.95);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AhIB8QgggRgUggQgSgggBgrQABgqASggQAUggAggRQAggSAoAAQApAAAgASQAhARATAgQATAgAAAqQAAArgTAgQgTAgghARQggASgpAAQgoAAgggSgAgmhFQgSAJgKATQgKARAAAYQAAAZAKARQAKASASAKQARAKAVAAQAWAAARgKQASgKAKgSQAKgRABgZQgBgYgKgRQgKgTgSgJQgRgKgWAAQgVAAgRAKg");
	this.shape_8.setTransform(17.05,23.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_1_3, new cjs.Rectangle(0,0,219,49), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AAjCAIAAhiIgBAAIhLBiIg0AAIAAizIA7AAIAABgIABAAIBLhgIA0AAIAACzgAgdhIQgNgHgJgOQgJgOABgUIAlAAQAAALAGAIQAGAIAOAAQAOAAAGgIQAGgIABgLIAlAAQAAAUgJAOQgJAOgOAHQgOAJgSgBQgSABgPgJg");
	this.shape.setTransform(147.95,24.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgzBUQgXgMgNgVQgNgWAAgdQAAgcANgWQANgVAXgMQAXgMAcAAQAeAAAWAMQAXAMANAVQANAWAAAcQAAAdgNAWQgNAVgXAMQgWAMgeAAQgcAAgXgMgAgdgdQgMAKAAATQAAAUAMAKQAMAMARAAQASAAAMgMQAMgKAAgUQAAgTgMgKQgMgMgSAAQgRAAgMAMg");
	this.shape_1.setTransform(125.825,27.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgdBaIAAh+Ig5AAIAAg1ICtAAIAAA1Ig6AAIAAB+g");
	this.shape_2.setTransform(106.025,27.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhlCEIAAkBIA7AAIAAAZIAAAAQAJgOAPgJQAOgIAVAAQAXAAAUALQASAKAMAWQAMAVAAAgQAAAggMAUQgMAVgSALQgUALgXAAQgVgBgOgHQgPgJgJgOIAAAAIAABngAgchBQgMAKAAAUQAAAUAMAKQALALARAAQASAAALgLQAMgKABgUQgBgUgMgKQgLgMgSAAQgRAAgLAMg");
	this.shape_3.setTransform(86.1,31.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("Ag6BVQgTgLgMgVQgMgVAAggQAAgfAMgVQAMgWATgKQATgLAXAAQAVAAAOAIQAPAJAJAOIAAAAIAAgZIA7AAIAACzIg7AAIAAgZIAAAAQgJAOgPAJQgOAHgVABQgXAAgTgLgAgcgdQgMAKAAATQAAAUAMAKQALAMARAAQASAAAMgMQALgKABgUQgBgTgLgKQgMgMgSAAQgRAAgLAMg");
	this.shape_4.setTransform(62.25,27.95);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAWBaIg8hSIAABSIg7AAIAAizIA7AAIAABHIAzhHIBJAAIhHBRIBTBig");
	this.shape_5.setTransform(41.325,27.95);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AghBUQgWgMgNgVQgNgWgBgdQABgcANgWQANgVAWgMQAWgMAdAAQASAAAQAFQAQAEAPAIIgYAwQgIgGgKgCQgJgDgMAAQgMAAgIAFQgLAFgFAJQgHAKAAAMQAAANAHAKQAFAJALAFQAIAFAMAAQAMAAAJgDQAKgDAIgFIAYAwQgPAIgQAEQgQAFgSAAQgdAAgWgMg");
	this.shape_6.setTransform(10.925,27.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_1_2, new cjs.Rectangle(0,0,161.3,49), null);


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
	this.shape.graphics.f("#FFFFFF").s().p("AhGCEIAAhHIgkAAIAAgMIAkAAIAAgUIgkAAIAAgyIAkAAIAAhuIBXAAQAeABAUAJQAUAKAKATQAKARAAAYQAAAZgKASQgKARgUAKQgUAKgeAAIgeAAIAAAUIBGAAIAAAMIhGAAIAABHgAgNgVIAYAAQAQABAKgHQAKgHAAgRQAAgQgKgGQgKgHgQAAIgYAAg");
	this.shape.setTransform(225,23.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgVCEIAAjOIgPAAIAAg5IBJAAIAAEHg");
	this.shape_1.setTransform(205.375,23.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("Ag7BVQgSgLgMgVQgLgVgBggQABgfALgVQAMgWASgKQAUgLAXAAQAWAAANAIQAPAJAJAOIABAAIAAgZIA6AAIAACzIg6AAIAAgZIgBAAQgJAOgPAJQgNAHgWABQgXAAgUgLgAgcgdQgMAKgBATQABAUAMAKQALAMARAAQASAAAMgMQAMgKAAgUQAAgTgMgKQgMgMgSAAQgRAAgLAMg");
	this.shape_2.setTransform(177.7,27.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgsBdQgVgEgRgHIARgrIAdAIQAQAEARAAQAOAAAGgEQAIgEAAgHQAAgJgIgFQgGgEgNAAIgkAAIAAgmIAlAAQAJAAAFgEQAFgFAAgHQAAgIgHgDQgHgDgLAAQgOAAgOACIgbAHIgNgrQAOgEASgDQATgEAXAAQAlAAAUALQAWALAAAcQAAAQgKAKQgJALgTADIAAABQATADAMALQALAMAAATQAAAbgUAOQgVAOgqAAQgWAAgVgDg");
	this.shape_3.setTransform(157.65,27.9489);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AA/BaIAAizIA7AAIAACzgAh5BaIAAizIA7AAIAAAxIAoAAQAVAAAPAHQAPAHAJAPQAJANAAAXQAAAWgJAPQgJAOgPAHQgPAHgVAAgAg+AsIAcAAQALABAGgGQAGgEAAgKQAAgLgGgFQgGgEgLAAIgcAAg");
	this.shape_4.setTransform(124.925,27.95);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhlCEIAAkBIA7AAIAAAZIABAAQAIgOAOgJQAPgIAUAAQAYAAATALQAUAKALAWQALAVABAgQgBAggLAUQgLAVgUALQgTALgYAAQgUgBgPgHQgOgJgIgOIgBAAIAABngAgdhBQgMAKABAUQgBAUAMAKQAMALARAAQASAAAMgLQALgKAAgUQAAgUgLgKQgMgMgSAAQgRAAgMAMg");
	this.shape_5.setTransform(99.9,31.55);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("Ag6BVQgUgLgLgVQgLgVgBggQABgfALgVQALgWAUgKQATgLAYAAQAUAAAPAIQAOAJAIAOIABAAIAAgZIA7AAIAACzIg7AAIAAgZIgBAAQgIAOgOAJQgPAHgUABQgYAAgTgLgAgdgdQgLAKAAATQAAAUALAKQAMAMARAAQASAAAMgMQAMgKAAgUQAAgTgMgKQgMgMgSAAQgRAAgMAMg");
	this.shape_6.setTransform(76.05,27.95);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AhZBaIAAizIB1AAQAcAAAOAMQAOALAAAVQAAAOgIALQgHALgSAEIAAAAQASADALAJQAKAKAAAVQAAASgIAMQgJALgMAFQgNAGgRAAgAgdAyIAmAAQAJAAAFgFQAFgEAAgIQAAgIgFgEQgFgDgJgBIgmAAgAgdgUIAjAAQAIAAAEgFQAFgDAAgHQAAgIgFgCQgEgDgIAAIgjAAg");
	this.shape_7.setTransform(55.3,27.95);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgzBUQgXgMgNgVQgNgWAAgdQAAgcANgWQANgVAXgMQAXgMAcAAQAeAAAWAMQAXAMANAVQANAWAAAcQAAAdgNAWQgNAVgXAMQgWAMgeAAQgcAAgXgMgAgdgdQgMAKAAATQAAAUAMAKQAMAMARAAQASAAAMgMQAMgKAAgUQAAgTgMgKQgMgMgSAAQgRAAgMAMg");
	this.shape_8.setTransform(33.575,27.95);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgdCJIAAjaIhIAAIAAg3IDLAAIAAA3IhIAAIAADag");
	this.shape_9.setTransform(12.275,23.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_1_1, new cjs.Rectangle(0,0,239,49), null);


(lib.tag_0_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AhtCOIAAkVIA/AAIAAAbIABAAQAJgPAQgJQAPgJAXAAQAZAAAVAMQAVALAMAXQAMAXABAiQgBAigMAWQgMAXgVAMQgVAMgZAAQgXgBgPgIQgQgJgJgPIgBAAIAABugAgfhHQgNAMAAAVQAAAVANAMQAMALATABQATgBANgLQAMgMABgVQgBgVgMgMQgNgMgTAAQgTAAgMAMg");
	this.shape.setTransform(214.475,33.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ag4BaQgYgMgOgYQgOgXAAgfQAAgeAOgXQAOgYAYgMQAZgNAfgBQAgABAYANQAZAMAOAYQAOAXAAAeQAAAfgOAXQgOAYgZAMQgYANggAAQgfAAgZgNgAgfggQgNAMgBAUQABAVANAMQAMAMATAAQATAAANgMQAMgMABgVQgBgUgMgMQgNgMgTAAQgTAAgMAMg");
	this.shape_1.setTransform(189.8,30.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("Ag1CLQgZgNgQgdQgQgdAAgyQAAguAOggQAOghAZgOQALgGAPgFIAegJIAVgGQAJgEAEgEQADgEAAgFIBBAAQAAAVgIAPQgJAPgTAHQgHADgMADIgaAHIgYAHQgMADgIAEQgQAIgHAQQgHAQgCAWIACAAQAJgYATgMQAVgMAYABQAbAAAUAMQAVAMAMAWQAMAVAAAfQAAAfgNAXQgNAXgYANQgZANgiAAQgdAAgagMgAgeAPQgNALAAAWQAAAVANAMQANAMASAAQATAAANgMQANgMAAgVQAAgWgNgLQgNgMgTgBQgSABgNAMg");
	this.shape_2.setTransform(166,25.325);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("ABEBhIAAjBIA/AAIAADBgAiCBhIAAjBIA/AAIAAA1IArAAQAXAAAQAIQAQAHAKAPQAJAQAAAYQAAAYgJAPQgKAQgQAIQgQAHgXAAgAhDAwIAeAAQAMAAAGgFQAHgGAAgKQAAgMgHgFQgGgGgMAAIgeAAg");
	this.shape_3.setTransform(138.975,30.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AhfBhIAAjBIB+AAQAdABAPAMQAPAMAAAWQABAPgJAMQgIAMgUAEIAAABQAVACAKALQALALAAAWQAAATgJANQgIAMgOAGQgOAGgRAAgAggA2IApAAQAKgBAGgEQAFgFAAgIQAAgJgFgEQgGgEgKAAIgpAAgAgggWIAmAAQAJAAAFgEQAFgEAAgIQAAgHgFgEQgFgDgJAAIgmAAg");
	this.shape_4.setTransform(113.375,30.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAmCJIAAhpIgBAAIhSBpIg3AAIAAjBIA/AAIAABoIABAAIBRhoIA4AAIAADBgAgehNQgQgIgJgQQgJgPAAgUIAoAAQAAALAHAJQAGAJAPAAQAPAAAGgJQAIgJAAgLIAnAAQAAAUgJAPQgIAQgPAIQgQAIgUABQgTgBgPgIg");
	this.shape_5.setTransform(78.65,26.075);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("Ag3BaQgZgMgOgYQgOgXAAgfQAAgeAOgXQAOgYAZgMQAYgNAfgBQAfABAZANQAYAMAOAYQAOAXABAeQgBAfgOAXQgOAYgYAMQgZANgfAAQgfAAgYgNgAggggQgNAMAAAUQAAAVANAMQANAMATAAQATAAANgMQAMgMABgVQgBgUgMgMQgNgMgTAAQgTAAgNAMg");
	this.shape_6.setTransform(54.85,30.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AhfBhIAAjBIB+AAQAdABAPAMQAPAMAAAWQABAPgJAMQgIAMgUAEIAAABQAVACAKALQALALAAAWQAAATgJANQgIAMgOAGQgOAGgRAAgAggA2IApAAQAKgBAGgEQAFgFAAgIQAAgJgFgEQgGgEgKAAIgpAAgAgggWIAmAAQAJAAAFgEQAFgEAAgIQAAgHgFgEQgFgDgJAAIgmAAg");
	this.shape_7.setTransform(32.525,30.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgkBaQgYgMgOgYQgOgWAAggQAAgeAOgXQAOgYAYgMQAYgNAfgBQAUABARAEQARAFAQAKIgaAyQgJgFgJgDQgKgDgOAAQgMAAgKAFQgLAFgGAKQgGAKgBAOQABAPAGAKQAGAJALAGQAKAFAMAAQAOAAAKgDQAJgDAJgFIAaAyQgQAKgRAFQgRAEgUAAQgfAAgYgNg");
	this.shape_8.setTransform(11.8,30.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_0_2, new cjs.Rectangle(0,0,228.6,52.7), null);


(lib.tag_0_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAmCJIAAhpIgBAAIhRBpIg4AAIAAjBIA/AAIAABoIABAAIBShoIA3AAIAADBgAgfhNQgPgIgJgQQgJgPAAgUIAoAAQABALAGAJQAGAJAPAAQAPAAAHgJQAGgJAAgLIApAAQAAAUgJAPQgKAQgPAIQgQAIgTABQgTgBgQgIg");
	this.shape.setTransform(136.2,26.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ag/BbQgVgLgMgXQgNgXAAgiQAAghANgXQAMgXAVgLQAVgNAZAAQAXABAPAIQAPAKAKAOIAAAAIAAgaIBAAAIAADBIhAAAIAAgaIAAAAQgKAPgPAIQgPAJgXAAQgZAAgVgMgAgfggQgNAMAAAUQAAAVANAMQAMAMATAAQATAAANgMQAMgMABgVQgBgUgMgMQgNgMgTAAQgTAAgMAMg");
	this.shape_1.setTransform(111.425,30.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhqBhIAAg7IANAAQAIABAEgFQAFgGAAgNIAAhvIC3AAIAADBIhAAAIAAiIIg3AAIAABCQgBAkgTARQgTARggAAg");
	this.shape_2.setTransform(86.925,30.125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgvBaQgYgMgOgXQgNgXAAgfQAAggANgXQANgYAXgMQAXgMAdAAQAdAAAWALQAWALALAYQAMAXAAAiIAAAOIiKAAQAEASANAJQANAIATAAQASAAAOgGQAPgFAJgGIAXAvQgPAKgUAHQgUAGgZAAQggAAgYgNgAAmgVQgBgSgKgJQgKgJgQAAQgPAAgLAIQgLAJgCATIBMAAIAAAAg");
	this.shape_3.setTransform(65.175,30.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("ABCB8IAAgyIiDAAIAAAyIg1AAIAAhlIAaAAQAGgMAEgNQADgMAAgQIAAhdIA+AAIBVAAIAaAAIAACSIAZAAIAABlgAgRgcQAAAPgDAMQgDAMgFAMIA7AAIAAhbIgwAAg");
	this.shape_4.setTransform(42.075,32.85);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("Ag2CGQgkgSgVgjQgVgiAAgvQAAguAVgjQAVghAkgUQAkgSAugBQAiABAaAJQAaAKATAOIgjA4QgOgJgRgGQgSgHgVAAQgaAAgTAKQgUAKgMAUQgLATgBAaQABAbALATQAMATAUALQATAKAaAAQAVAAASgHQARgGAOgKIAjA6QgTAOgaAIQgaAKgiAAQguAAgkgTg");
	this.shape_5.setTransform(16.225,25.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tag_0_1, new cjs.Rectangle(0,0,150.5,52.7), null);


(lib.ruble_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ruble();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,337,331);


(lib.ozon_bank_logo = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AOeF6QhWhcAAidQgBiaBZhbQBThXCBAAQBKABA6AfQA4AeAWAxIAFAAIAAhbICpAAIAAJyIipAAIAAhUIgFAAQgbAug0AdQg5AfhKAAQiDAAhThXgAQmABQguAzAABRQAABQAuAxQAuAzBMAAQBLAAAwg0QAvgzABhPQgBhQgvgzQgwgyhLAAQhMAAguAzgACmFqQhlhtgBi/QAAjtBMh2QBUiFDEgQIEYgWIAAChIj8AYQh3ALgwAxQgtAugFBrIAEAAQAhg5A5ghQA7ggBMAAQCBAABVBVQBaBaAACOQAACShkBgQhjBeiUAAQicAAhfhngAEkABQgzAxAABRQAABRAzAzQAwAyBKAAQBKAAAygyQAygzAAhRQAAhRgygxQgxgthLAAQhKAAgwAtgA4oF0QhihdAAiUQAAiTBiheQBihcCYgBQCYABBhBcQBiBeAACTQAACUhiBdQhhBdiYAAQiYAAhihdgA2rAAQguAyAABRQAABRAuAyQAvAxBOAAQBNAAAvgxQAvgyAAhRQAAhRgvgyQgugwhOAAQhOAAgvAwgEgtyAF0QhjhdAAiUQAAiTBjheQBhhcCXgBQCYABBiBcQBjBeAACTQgBCThiBeQhiBdiYAAQiWAAhihdgEgr2AAAQgvAyAABRQAABRAvAyQAvAxBNAAQBOAAAvgxQAugyAAhRQAAhRgugyQgvgwhOAAQhNAAgvAwgEAr/AG7IjkksIAAEsIipAAIAApyICpAAIAAECIDSkCIDRAAIkCEcIEaFWgEAg5AG7IAAj9IkOAAIAAD9IipAAIAApyICpAAIAADjIEOAAIAAjjICpAAIAAJygAm4G7IAAleQAAiNiBAAQiTAAAAC3IAAE0IipAAIAApyICnAAIAABfIAEAAQAgg2AzgeQA3geBDgBQBsAAA+A+QBEBCAACEIAAGCgEgjoAG7IAAiGIFUleIlMAAIAAiOIIdAAIAACFIlUFfIFkAAIAACOg");
	this.shape.setTransform(303,46.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,606,93);


(lib.ozon_bank = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AgEASIAPgSIgPgRIAPAAIARARIgRASgAgbASIARgSIgRgRIAQAAIAQARIgQASg");
	this.shape.setTransform(95.925,8.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AALAjIgcghIAAAhIgPAAIAAhFIAPAAIAAAfIAYgfIAVAAIgcAhIAhAkg");
	this.shape_1.setTransform(89.725,7.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAPAjIAAgeIgcAAIAAAeIgQAAIAAhFIAQAAIAAAaIAcAAIAAgaIAPAAIAABFg");
	this.shape_2.setTransform(82.15,7.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AATAjIgFgOIgaAAIgFAOIgSAAIAchFIAPAAIAcBFgAAJAHIgJgXIgIAXIARAAg");
	this.shape_3.setTransform(74.975,7.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgZAjIAAhFIAPAAIAhAAIAAAPIghAAIAAAKIANAAQAGAAAFACQAFADAEAEQADAFABAHQgBAIgDAGQgEAFgFACQgFACgGAAgAgKAVIALAAQAEAAACgCQADgCAAgFQAAgEgDgCQgCgCgEAAIgLAAg");
	this.shape_4.setTransform(68.5,7.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAPAjIAAgeIgdAAIAAAeIgPAAIAAhFIAPAAIAAAaIAdAAIAAgaIAPAAIAABFg");
	this.shape_5.setTransform(59,7.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgSAgQgIgEgFgJQgFgIAAgLQAAgKAFgIQAFgIAIgFQAIgFAKABQALgBAIAFQAIAFAFAIQAFAIAAAKQAAALgFAIQgFAJgIAEQgIAEgLABQgKgBgIgEgAgJgRQgEADgDAEQgDAEAAAGQAAAGADAFQADAEAEADQAEADAFgBQAGABAEgDQAFgDACgEQACgFABgGQgBgGgCgEQgCgEgFgDQgEgCgGAAQgFAAgEACg");
	this.shape_6.setTransform(51.5,7.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgOAjIgNgFIAHgNIAJADQAFACAGAAQAGAAADgCQADgDAAgDQAAgEgFgCQgEgCgIAAIgGAAIAAgNIAGAAQAHAAAEgCQAEgCAAgEQAAgDgDgBQgDgCgFAAQgFAAgFACIgJADIgGgPIALgDQAGgCAIABQAMgBAHAFQAHAEAAAKQAAAGgEAEQgEAEgHACQAIABAFADQAFAEAAAJQAAAGgDAFQgDAEgGADQgGADgKAAQgIgBgGgBg");
	this.shape_7.setTransform(44.525,7.5);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgSAgQgIgEgFgJQgFgIAAgLQAAgKAFgIQAFgIAIgFQAIgFAKABQAKgBAJAFQAIAFAFAIQAFAIAAAKQAAALgFAIQgFAJgIAEQgJAEgKABQgKgBgIgEgAgJgRQgFADgCAEQgDAEAAAGQAAAGADAFQACAEAFADQAEADAFgBQAFABAFgDQAEgDADgEQACgFABgGQgBgGgCgEQgDgEgEgDQgFgCgFAAQgFAAgEACg");
	this.shape_8.setTransform(37.7,7.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AALASIgPgSIAPgRIARAAIgRARIARASgAgKASIgRgSIARgRIAPAAIgQARIAQASg");
	this.shape_9.setTransform(30.925,8.625);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgSAgQgIgEgFgJQgFgIAAgLQAAgKAFgIQAFgIAIgFQAIgFAKABQAKgBAJAFQAIAFAFAIQAFAIAAAKQAAALgFAIQgFAJgIAEQgJAEgKABQgKgBgIgEgAgJgRQgFADgCAEQgDAEAAAGQAAAGADAFQACAEAFADQAEADAFgBQAGABAEgDQAEgDADgEQACgFABgGQgBgGgCgEQgDgEgEgDQgEgCgGAAQgFAAgEACg");
	this.shape_10.setTransform(21.5,7.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgSAgQgIgEgFgJQgFgIAAgLQAAgKAFgIQAFgIAIgFQAIgFAKABQALgBAIAFQAIAFAFAIQAFAIAAAKQAAALgFAIQgFAJgIAEQgIAEgLABQgKgBgIgEgAgJgRQgEADgDAEQgDAEAAAGQAAAGADAFQADAEAEADQAEADAFgBQAGABAEgDQAFgDACgEQACgFABgGQgBgGgCgEQgCgEgFgDQgEgCgGAAQgFAAgEACg");
	this.shape_11.setTransform(13.7,7.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgSAgQgIgEgFgJQgFgIAAgLQAAgKAFgIQAFgIAIgFQAJgFAJABQAKgBAJAFQAIAFAFAIQAFAIAAAKQAAALgFAIQgFAJgIAEQgJAEgKABQgJgBgJgEgAgJgRQgEADgDAEQgDAEAAAGQAAAGADAFQADAEAEADQAFADAEgBQAFABAFgDQAEgDADgEQADgFAAgGQAAgGgDgEQgDgEgEgDQgFgCgFAAQgEAAgFACg");
	this.shape_12.setTransform(5.9,7.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,101.1,15.6);


(lib.legal_creative_4 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AgEAGIAAgLIAJAAIAAALg");
	this.shape.setTransform(158.5,58.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAPAgIgFgOIgUAAIgEAOIgMAAIAVg/IALAAIAVA/gAgHAHIAOAAIgHgXg");
	this.shape_1.setTransform(154.75,56.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AALAgIAAgcIgVAAIAAAcIgKAAIAAg/IAKAAIAAAZIAVAAIAAgZIAKAAIAAA/g");
	this.shape_2.setTransform(149.4,56.125);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgbAAIAAAOIAZAAIAAAKIgZAAIAAARIAcAAIAAALg");
	this.shape_3.setTransform(144.4,56.125);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AALAgIAAgcIgVAAIAAAcIgKAAIAAg/IAKAAIAAAZIAVAAIAAgZIAKAAIAAA/g");
	this.shape_4.setTransform(139.15,56.125);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_5.setTransform(134.15,56.125);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAQAgIAAgyIgLAyIgJAAIgLgyIAAAyIgKAAIAAg/IAQAAIAJArIAKgrIAQAAIAAA/g");
	this.shape_6.setTransform(128.525,56.125);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgMAeQgFgDgDgKIALgEQABAGACACQADACADAAQAEAAACgDQAEgCAAgEQAAgEgEgCQgCgDgEAAIgDAAIAAgJQALABAAgKQgBgEgCgCQgCgDgDAAQgGAAgCAIIgKgDQADgPAPAAQAIAAAFAEQAGAFAAAHQAAAKgJAFQALAEgBALQAAAJgFAFQgGAFgJAAQgHAAgFgDg");
	this.shape_7.setTransform(123.05,56.125);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgUApIgLAAIAAg/IAKAAIAAAqIAVgqIAKAAIAAA/g");
	this.shape_8.setTransform(118.2,56.125);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAKAAIAAAZIAPAAQAIAAAFAGQAFAEAAAJQAAAHgEAGQgEAGgKAAgAgLAVIALAAIAGAAIADgDQACgCAAgDQAAgJgLAAIgLAAg");
	this.shape_9.setTransform(110.95,56.125);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgQAAIAAA0g");
	this.shape_10.setTransform(105.95,56.125);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AAVAgIAAg/IALAAIAAA/gAgfAgIAAg/IALAAIAAAZIAPAAQAIAAAEAGQAFAEAAAJQAAAHgEAGQgEAGgJAAgAgUAVIALAAIAHAAIACgDQABgCAAgDQAAgJgJAAIgMAAg");
	this.shape_11.setTransform(100.075,56.125);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAnAAIAAALIgdAAIAAAOIAPAAQAIAAAGAGQAEAEAAAJQAAAIgEAFQgEAGgKAAgAgLAVIALAAIAGAAIAEgDIABgFQAAgJgKAAIgMAAg");
	this.shape_12.setTransform(93.8,56.125);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgQAAIAAA0g");
	this.shape_13.setTransform(86.75,56.125);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_14.setTransform(82.15,56.125);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AAUAgIgGgQIgFgJQgBgDgDAAIAAAcIgJAAIAAgcQgBAAAAAAQgBAAAAABQgBAAAAAAQgBABgBABIgEAJIgGAQIgMAAIAGgRQADgIADgDQACgDAEgBIgFgEIgCgIQgCgGgCgCQgBgCgGAAIAAgKQAJAAADAEQAEADADAIIADALQACACADAAIAAgbIAJAAIAAAbQABAAAAAAQABAAABAAQAAgBAAAAQABAAAAgBIAEgLQADgIADgDQAEgEAJAAIAAAKIgBAAQgFAAgCADIgDAIQgCAGgCACIgDADQADABACACQADADADAJIAIARg");
	this.shape_15.setTransform(76.3,56.1);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_16.setTransform(70.075,56.125);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AAQAgIAAgyIgLAyIgJAAIgLgyIAAAyIgKAAIAAg/IAQAAIAJArIAKgrIAQAAIAAA/g");
	this.shape_17.setTransform(64.125,56.125);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAVgqIAKAAIAAA/g");
	this.shape_18.setTransform(56.35,56.125);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgLAcQgFgFgBgIIAKgCQABAFACACQACACACAAQADAAACgDQACgDAAgGQAAgGgCgDQgCgCgDAAQgEAAgEAEIgIgCIAFggIAaAAIAAALIgSAAIgCALQAEgCACAAQAHAAAEAFQAGAGAAAKQAAAIgFAHQgFAHgIAAQgHAAgEgEg");
	this.shape_19.setTransform(49.675,56.225);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgRAgQABgGADgGQADgGAIgJIAHgKQACgEAAgEQAAgEgBgCQgCgCgDAAQgGAAgBAKIgKgBQABgKAFgFQAEgEAHAAQAIAAAEAFQAFAFAAAHIgBAIIgEAHIgHAJIgGAHIgCAEIAUAAIAAALg");
	this.shape_20.setTransform(45.425,56.125);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgLAaQgFgIAAgSQAAgRAFgIQAEgHAHAAQAIAAAEAHQAFAIAAARQAAASgFAIQgEAHgIAAQgHAAgEgHgAgEgSQgCAEAAAOQAAAPACAEQACAEACAAQADAAACgEQACgEAAgPQAAgOgCgEQgCgEgDAAQgCAAgCAEg");
	this.shape_21.setTransform(41.375,56.175);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgRAgQABgGADgGQADgGAIgJIAHgKQACgEAAgEQAAgEgBgCQgCgCgDAAQgGAAgBAKIgKgBQABgKAFgFQAEgEAHAAQAIAAAEAFQAFAFAAAHIgBAIIgEAHIgHAJIgGAHIgCAEIAUAAIAAALg");
	this.shape_22.setTransform(37.225,56.125);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgEAGIAAgLIAJAAIAAALg");
	this.shape_23.setTransform(34.25,58.725);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AABAgIAAgtQgEAGgIADIAAgLQAEgCAFgEQAEgFACgFIAIAAIAAA/g");
	this.shape_24.setTransform(30.85,56.125);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AACAgIAAgtQgFAGgIADIAAgLQAFgCAEgEQADgFACgFIAIAAIAAA/g");
	this.shape_25.setTransform(26.75,56.125);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgEAGIAAgLIAJAAIAAALg");
	this.shape_26.setTransform(24,58.725);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AACAgIAAgtQgFAGgIADIAAgLQAEgCAFgEQAEgFACgFIAIAAIAAA/g");
	this.shape_27.setTransform(20.6,56.125);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgLAaQgFgIAAgSQAAgRAFgIQAEgHAHAAQAIAAAEAHQAFAIAAARQAAASgFAIQgEAHgIAAQgHAAgEgHgAgEgSQgCAEAAAOQAAAPACAEQACAEACAAQADAAACgEQACgEAAgPQAAgOgCgEQgCgEgDAAQgCAAgCAEg");
	this.shape_28.setTransform(16.775,56.175);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgGAHIANAAIgHgXg");
	this.shape_29.setTransform(10,56.125);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AAKAgIAAgcIgUAAIAAAcIgKAAIAAg/IAKAAIAAAZIAUAAIAAgZIALAAIAAA/g");
	this.shape_30.setTransform(4.65,56.125);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgHAHIAOAAIgHgXg");
	this.shape_31.setTransform(253.2,43.875);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AALAgIAAgcIgVAAIAAAcIgKAAIAAg/IAKAAIAAAZIAVAAIAAgZIAKAAIAAA/g");
	this.shape_32.setTransform(247.85,43.875);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAKAAIAAAZIAPAAQAIAAAFAGQAFAEAAAJQAAAHgEAGQgEAGgKAAgAgLAVIALAAIAGAAIAEgDQABgCAAgDQAAgJgKAAIgMAAg");
	this.shape_33.setTransform(242.65,43.875);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AgVAgIAAgKIACAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAABAAIABgGIAAguIAkAAIAAA/IgLAAIAAg0IgPAAIAAAaIAAAQQgBAFgCADQgDACgFABIgHgBg");
	this.shape_34.setTransform(237.05,43.9);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_35.setTransform(232.35,43.875);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgQAAIAAA0g");
	this.shape_36.setTransform(227.55,43.875);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAVgqIAKAAIAAA/g");
	this.shape_37.setTransform(222.65,43.875);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAVAAQAIAAADABQADACADAEQADAEgBAFQAAAFgCADQgCAEgDACQAFABACAEQADAEAAAGQAAAHgEAEQgCAFgGABQgCABgLAAgAgKAVIAKAAIAHAAIADgDIABgFIgBgFIgEgDIgIgBIgIAAgAgKgGIAHAAIAGAAQABAAABAAQAAAAABgBQAAAAABAAQAAgBABAAQABgCAAgDIgBgFIgDgCIgKAAIgFAAg");
	this.shape_38.setTransform(217.4,43.875);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgQAAIAAA0g");
	this.shape_39.setTransform(212.4,43.875);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgOAZQgIgJAAgPQAAgQAIgJQAGgIAKAAQAJAAAFAGQAFAEACAJIgKADQgBgGgEgCQgDgDgDAAQgGAAgDAFQgEAFAAALQAAAMAEAFQADAFAFAAQAEAAADgDQAEgDABgHIAKAEQgDAKgFAFQgGAFgIAAQgJAAgGgIg");
	this.shape_40.setTransform(207.45,43.875);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFFF").s().p("AALApIAAgpIgVApIgKAAIAAhAIAKAAIAAAqIAVgqIAKAAIAABAgAgGgeQgDgEgBgGIAFAAQABAHAEAAQAGAAAAgHIAGAAQgBAGgDAEQgDADgFAAQgDAAgDgDg");
	this.shape_41.setTransform(202.15,43.025);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_42.setTransform(197.15,43.875);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFFF").s().p("AARAnIAAgOIghAAIAAAOIgIAAIAAgZIAEAAQADgGABgJQABgKAAgTIAAgIIAkAAIAAA0IAEAAIAAAZgAgJAOIATAAIAAgpIgPAAQAAAbgEAOg");
	this.shape_43.setTransform(191.875,44.575);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFFFFF").s().p("AANAgIAAgbIgCAAIgGABIgDADIgEAJIgIAOIgNAAIAHgMIAGgLIAFgFQgGgBgEgEQgEgFAAgHQAAgGADgEQACgFAEgBQAEgCAHAAIAXAAIAAA/gAgDgUQgBAAAAABQgBAAAAAAQAAAAgBABQAAAAAAABQgCACAAADQAAADACACQAAAAAAABQABAAAAAAQAAABABAAQAAAAABAAQACABAGAAIAIAAIAAgQIgIAAIgIAAg");
	this.shape_44.setTransform(182.975,43.875);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAUgqIALAAIAAA/g");
	this.shape_45.setTransform(177.9,43.875);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFFFF").s().p("AAOAnIAAgOIgkAAIAAg/IAKAAIAAA0IAUAAIAAg0IALAAIAAA0IAEAAIAAAZg");
	this.shape_46.setTransform(172.725,44.575);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgGAHIANAAIgHgXg");
	this.shape_47.setTransform(167.15,43.875);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FFFFFF").s().p("AAQAgIAAgyIgLAyIgJAAIgLgyIAAAyIgKAAIAAg/IAQAAIAJArIAKgrIAQAAIAAA/g");
	this.shape_48.setTransform(161.425,43.875);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_49.setTransform(156.025,43.875);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_50.setTransform(150.575,43.875);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFFFFF").s().p("AgFAgIAAgHQgXgBAAgYQAAgYAXgBIAAgGIAKAAIAAAGQAYABAAAYQAAAYgYABIAAAHgAAFAOQANAAAAgOQAAgOgNAAgAgRAAQAAAOAMAAIAAgcQgMAAAAAOg");
	this.shape_51.setTransform(144.55,43.875);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FFFFFF").s().p("AALAgIAAgcIgVAAIAAAcIgKAAIAAg/IAKAAIAAAZIAVAAIAAgZIAKAAIAAA/g");
	this.shape_52.setTransform(138.7,43.875);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgUApIgLAAIAAg/IAKAAIAAAqIAVgqIAKAAIAAA/g");
	this.shape_53.setTransform(133.4,43.875);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FFFFFF").s().p("AgEAGIAAgLIAJAAIAAALg");
	this.shape_54.setTransform(126.3,46.475);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FFFFFF").s().p("AgVAgIAAgKIACAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAABAAIABgGIAAguIAkAAIAAA/IgLAAIAAg0IgPAAIAAAaIgBAQQAAAFgCADQgDACgFABIgHgBg");
	this.shape_55.setTransform(122.4,43.9);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgUApIgLAAIAAg/IAKAAIAAAqIAUgqIALAAIAAA/g");
	this.shape_56.setTransform(117.4,43.875);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAVAAQAIAAADABQAEACACAEQACAEABAFQAAAFgCADQgDAEgDACQAFABADAEQACAEAAAGQAAAHgDAEQgEAFgEABQgDABgLAAgAgLAVIAKAAIAIAAIADgDIABgFIgBgFIgEgDIgIgBIgJAAgAgLgGIAHAAIAHAAQABAAABAAQAAAAABgBQAAAAABAAQAAgBAAAAQACgCAAgDIgBgFIgDgCIgKAAIgGAAg");
	this.shape_57.setTransform(112.15,43.875);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FFFFFF").s().p("AAPAgIgFgOIgUAAIgEAOIgMAAIAVg/IALAAIAUA/gAgHAHIAOAAIgHgXg");
	this.shape_58.setTransform(106.7,43.875);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_59.setTransform(101.725,43.875);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFFFFF").s().p("AAKAgIAAg0IgTAAIAAA0IgLAAIAAg/IApAAIAAA/g");
	this.shape_60.setTransform(96.45,43.875);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFFFFF").s().p("AAMAgIgMgWIgKAWIgOAAIATggIgRgfIAMAAIAKATIAKgTIANAAIgQAfIASAgg");
	this.shape_61.setTransform(87.9,43.875);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAVgqIAKAAIAAA/g");
	this.shape_62.setTransform(82.8,43.875);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFFFFF").s().p("AAHAgIgGgQIgEgJQgBgCgEgBIAAAcIgKAAIAAg/IAKAAIAAAbQAEAAABgCIADgJQACgIACgDQADgEADgBIAJgBIAAAKIgBAAQgFAAgCACQgCADgBAFIgDAIIgEAEQAEAAACAEIAFALIAHARg");
	this.shape_63.setTransform(78.15,43.85);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FFFFFF").s().p("AgPAZQgHgJAAgPQAAgQAHgJQAHgIAKAAQAIAAAHAGQAEAEACAJIgLADQgBgGgDgCQgCgDgFAAQgFAAgEAFQgDAFAAALQAAAMADAFQAEAFAFAAQAEAAADgDQADgDABgHIALAEQgCAKgGAFQgGAFgIAAQgJAAgHgIg");
	this.shape_64.setTransform(72.95,43.875);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgQAAIAAA0g");
	this.shape_65.setTransform(68.05,43.875);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FFFFFF").s().p("AALAgIAAgcIgVAAIAAAcIgKAAIAAg/IAKAAIAAAZIAVAAIAAgZIAKAAIAAA/g");
	this.shape_66.setTransform(63.1,43.875);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_67.setTransform(58.1,43.875);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAUgqIALAAIAAA/g");
	this.shape_68.setTransform(52.9,43.875);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#FFFFFF").s().p("AgVAgIAAgKIACAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAAAAAQACgBAAgFIAAguIAkAAIAAA/IgLAAIAAg0IgPAAIAAAaIAAAQQgBAFgDADQgCACgGABIgGgBg");
	this.shape_69.setTransform(47.4,43.9);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FFFFFF").s().p("AAHAgIgGgQIgEgJQgBgCgEgBIAAAcIgKAAIAAg/IAKAAIAAAbQAEAAABgCIADgJQACgIACgDQADgEADgBIAJgBIAAAKIgBAAQgFAAgCACQgCADgBAFIgDAIIgEAEQAEAAACAEIAFALIAIARg");
	this.shape_70.setTransform(43.05,43.85);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgbAAIAAAOIAZAAIAAAKIgZAAIAAARIAcAAIAAALg");
	this.shape_71.setTransform(34.75,43.875);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#FFFFFF").s().p("AgWAgIAAgKIADAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAABAAIAAgGIAAguIAkAAIAAA/IgKAAIAAg0IgPAAIAAAaIgBAQQAAAFgCADQgDACgFABIgIgBg");
	this.shape_72.setTransform(29.35,43.9);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_73.setTransform(24.65,43.875);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#FFFFFF").s().p("AARAnIAAgOIghAAIAAAOIgIAAIAAgZIAEAAQADgGABgJQABgKAAgTIAAgIIAkAAIAAA0IAEAAIAAAZgAgJAOIATAAIAAgpIgPAAQAAAbgEAOg");
	this.shape_74.setTransform(19.375,44.575);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FFFFFF").s().p("AgMAeQgFgDgCgKIAKgEQABAGACACQADACADAAQAEAAADgDQACgCAAgEQAAgEgCgCQgDgDgEAAIgCAAIAAgJQAJABABgKQAAgEgCgCQgDgDgDAAQgGAAgCAIIgKgDQADgPAPAAQAIAAAGAEQAEAFAAAHQAAAKgIAFQAKAEAAALQABAJgGAFQgGAFgJAAQgIAAgEgDg");
	this.shape_75.setTransform(14.45,43.875);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgGAHIANAAIgHgXg");
	this.shape_76.setTransform(9.55,43.875);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_77.setTransform(4.575,43.875);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAVAAQAHAAAEABQADACADAEQADAEAAAFQgBAFgCADQgCAEgDACQAFABADAEQACAEAAAGQAAAHgEAEQgDAFgEABQgEABgKAAgAgLAVIAKAAIAIAAIADgDIABgFIgBgFIgEgDIgIgBIgJAAgAgLgGIAIAAIAHAAQAAAAABAAQAAAAABgBQAAAAABAAQAAgBAAAAQACgCAAgDIgBgFIgDgCIgJAAIgHAAg");
	this.shape_78.setTransform(253.25,31.625);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#FFFFFF").s().p("AgUALIAKgBQACAMAIAAQAFAAADgCQADgDAAgDIgBgEIgDgDIgIgDIgKgEQgDgCgDgEQgBgEgBgEQABgGACgEQADgEADgCQAFgCAFAAQAJAAAGAFQAFAFAAAJIgLABQgBgFgBgCQgDgDgEAAQgEAAgCACQAAABgBAAQAAABAAAAQgBABAAABQAAAAAAABQAAAAAAABQAAABABAAQAAABAAAAQABABAAAAIAIAEQAIACAFADQADACABAEQACAEABAGQgBAIgEAGQgFAFgMAAQgSAAgCgWg");
	this.shape_79.setTransform(245.4,31.625);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgQAAIAAA0g");
	this.shape_80.setTransform(240.75,31.625);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#FFFFFF").s().p("AgOAZQgIgJAAgPQAAgQAIgJQAGgIAKAAQAJAAAFAGQAFAEACAJIgKADQgBgGgEgCQgDgDgDAAQgGAAgDAFQgEAFAAALQAAAMAEAFQADAFAFAAQAEAAADgDQAEgDABgHIAKAEQgDAKgFAFQgGAFgIAAQgJAAgGgIg");
	this.shape_81.setTransform(235.8,31.625);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#FFFFFF").s().p("AgLAeQgFgDgCgFQgCgGAAgOIAAgiIALAAIAAAiIAAALQAAAEADACQADADADAAQAEAAACgCQACgCABgCQABgDAAgKIAAgjIALAAIAAAhQAAANgCAGQgBAGgEADQgGAEgIAAQgHAAgEgDg");
	this.shape_82.setTransform(230.45,31.675);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IATAAQAGAAAFABQADACADAEQAEAEACAGQABAGAAAJQAAAIgCAGQgBAGgEAEQgDAEgDABQgFACgFAAgAgLAVIAIAAIAHgBIAEgDQABgBABgFIABgLIgBgKQgBgEgCgDIgFgDIgHAAIgGAAg");
	this.shape_83.setTransform(225.2,31.625);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_84.setTransform(219.575,31.625);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#FFFFFF").s().p("AALAgIgIgOIgEgJQgBgBAAAAQAAgBgBAAQAAAAgBAAQAAgBgBAAIgFgBIgCAAIAAAbIgLAAIAAg/IAXAAQAHAAAEACQAEABACAFQACAEAAAGQAAAHgDAFQgEAEgHABIAGAFIAGALIAHAMgAgMgEIAIAAQAGAAACgBQAAAAABAAQAAAAABgBQAAAAAAAAQABgBAAAAIABgFIgBgFQAAgBgBAAQAAgBAAAAQgBAAAAAAQgBgBAAAAIgIAAIgIAAg");
	this.shape_85.setTransform(214.275,31.625);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_86.setTransform(209.025,31.625);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#FFFFFF").s().p("AgJAhIAMhBIAHAAIgMBBg");
	this.shape_87.setTransform(205.425,31.625);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#FFFFFF").s().p("AgMAeQgEgDgCgFQgCgGAAgOIAAgiIAKAAIAAAiIABALQAAAEADACQADADADAAQAEAAACgCQADgCABgCQABgDAAgKIAAgjIAKAAIAAAhQAAANgBAGQgCAGgFADQgFAEgHAAQgIAAgFgDg");
	this.shape_88.setTransform(201.7,31.675);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#FFFFFF").s().p("AALAgIgIgOIgEgJQgBgBAAAAQAAgBgBAAQAAAAgBAAQAAgBgBAAIgFgBIgCAAIAAAbIgLAAIAAg/IAXAAQAHAAAEACQAEABACAFQACAEAAAGQAAAHgDAFQgEAEgHABIAGAFIAGALIAHAMgAgMgEIAIAAQAGAAACgBQAAAAABAAQAAAAABgBQAAAAAAAAQABgBAAAAIABgFIgBgFQAAgBgBAAQAAgBAAAAQgBAAAAAAQgBgBAAAAIgIAAIgIAAg");
	this.shape_89.setTransform(196.625,31.625);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#FFFFFF").s().p("AgEAGIAAgLIAJAAIAAALg");
	this.shape_90.setTransform(192.7,34.225);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#FFFFFF").s().p("AAKAgIgUgpIAAApIgKAAIAAg/IALAAIAUAqIAAgqIAKAAIAAA/g");
	this.shape_91.setTransform(188.95,31.625);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_92.setTransform(183.425,31.625);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#FFFFFF").s().p("AgUAgIAAgMIAagoIgXAAIAAgLIAlAAIAAAKIgcAqIAdAAIAAALg");
	this.shape_93.setTransform(178.275,31.625);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_94.setTransform(173.175,31.625);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#FFFFFF").s().p("AgEAGIAAgLIAJAAIAAALg");
	this.shape_95.setTransform(169.3,34.225);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgbAAIAAAOIAZAAIAAAKIgZAAIAAARIAcAAIAAALg");
	this.shape_96.setTransform(165.9,31.625);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#FFFFFF").s().p("AgOAZQgIgJAAgPQAAgQAIgJQAGgIAKAAQAJAAAFAGQAFAEACAJIgKADQgBgGgEgCQgDgDgDAAQgGAAgDAFQgEAFAAALQAAAMAEAFQADAFAFAAQAEAAADgDQAEgDABgHIAKAEQgDAKgFAFQgGAFgIAAQgJAAgGgIg");
	this.shape_97.setTransform(160.65,31.625);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#FFFFFF").s().p("AAKAgIgUgpIAAApIgKAAIAAg/IALAAIAUAqIAAgqIAKAAIAAA/g");
	this.shape_98.setTransform(155.3,31.625);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgGAHIANAAIgHgXg");
	this.shape_99.setTransform(149.95,31.625);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#FFFFFF").s().p("AAKAgIgUgpIAAApIgKAAIAAg/IALAAIAUAqIAAgqIAKAAIAAA/g");
	this.shape_100.setTransform(144.6,31.625);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#FFFFFF").s().p("AgEAgIAAg/IAJAAIAAA/g");
	this.shape_101.setTransform(140.925,31.625);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#FFFFFF").s().p("AgRAgIAAg/IAjAAIAAALIgZAAIAAAPIAWAAIAAAKIgWAAIAAAbg");
	this.shape_102.setTransform(137.75,31.625);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#FFFFFF").s().p("AAPAgIgFgOIgUAAIgEAOIgMAAIAVg/IALAAIAVA/gAgHAHIAOAAIgHgXg");
	this.shape_103.setTransform(130.1,31.625);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#FFFFFF").s().p("AALAgIAAgcIgVAAIAAAcIgKAAIAAg/IAKAAIAAAZIAVAAIAAgZIAKAAIAAA/g");
	this.shape_104.setTransform(124.75,31.625);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#FFFFFF").s().p("AANAgIAAgbIgCAAIgGABIgDADIgEAJIgIAOIgNAAIAHgMIAGgLIAFgFQgGgBgEgEQgEgFAAgHQAAgGADgEQACgFAEgBQAEgCAHAAIAXAAIAAA/gAgDgUQgBAAAAABQgBAAAAAAQAAAAgBABQAAAAAAABQgCACAAADQAAADACACQAAAAAAABQABAAAAAAQAAABABAAQAAAAABAAQACABAGAAIAIAAIAAgQIgIAAIgIAAg");
	this.shape_105.setTransform(116.575,31.625);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAVgqIAKAAIAAA/g");
	this.shape_106.setTransform(111.5,31.625);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#FFFFFF").s().p("AAKAgIAAgcIgTAAIAAAcIgLAAIAAg/IALAAIAAAZIATAAIAAgZIALAAIAAA/g");
	this.shape_107.setTransform(106.15,31.625);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAVA/gAgGAHIANAAIgHgXg");
	this.shape_108.setTransform(100.8,31.625);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAVAAQAHAAAEABQADACADAEQACAEAAAFQAAAFgCADQgCAEgDACQAFABACAEQADAEAAAGQAAAHgEAEQgCAFgGABQgDABgKAAgAgKAVIAKAAIAHAAIADgDIABgFIgBgFIgEgDIgIgBIgIAAgAgKgGIAHAAIAHAAQAAAAABAAQAAAAABgBQAAAAABAAQAAgBAAAAQACgCAAgDIgBgFIgDgCIgJAAIgGAAg");
	this.shape_109.setTransform(95.55,31.625);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAUgqIALAAIAAA/g");
	this.shape_110.setTransform(90.15,31.625);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#FFFFFF").s().p("AAUAgIgGgQIgFgJQgCgDgCAAIAAAcIgJAAIAAgcQgBAAAAAAQgBAAAAABQgBAAAAAAQgBABgBAAIgEAKIgGAQIgNAAIAHgRQADgIADgDQACgEADAAIgEgEIgCgIQgCgGgCgCQgCgCgFAAIAAgJQAJgBAEADQADAEADAIIADALQACACADAAIAAgbIAJAAIAAAbQABAAAAAAQABAAAAAAQABgBAAAAQABgBAAAAIAEgLQADgIADgEQADgDAKABIAAAJIgCAAQgEAAgCACIgEAJQgBAGgCACIgDADQADABACADQADACADAJIAIARg");
	this.shape_111.setTransform(84.2,31.6);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#FFFFFF").s().p("AgPAgIAAgKIAEAAQAEAAACgBQABgCACgFIgUguIAMAAIALAhIALghIALAAIgSAwQgDAJgDAEQgCAEgFAAIgHgBg");
	this.shape_112.setTransform(78.55,31.675);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#FFFFFF").s().p("AgVAgIAAgKIACAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAAAAAIABgGIAAguIAlAAIAAA/IgLAAIAAg0IgPAAIAAAaIAAAQQgBAFgDADQgCACgGABIgGgBg");
	this.shape_113.setTransform(73.4,31.65);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#FFFFFF").s().p("AgPAZQgHgJAAgPQAAgQAHgJQAHgIAKAAQAIAAAHAGQAEAEACAJIgLADQgBgGgCgCQgEgDgEAAQgEAAgEAFQgEAFAAALQAAAMAEAFQADAFAFAAQAEAAAEgDQACgDABgHIALAEQgCAKgGAFQgGAFgIAAQgJAAgHgIg");
	this.shape_114.setTransform(68.35,31.625);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAmAAIAAALIgbAAIAAAOIAOAAQAJAAAEAGQAFAEAAAJQAAAIgEAFQgEAGgKAAgAgKAVIAKAAIAHAAIACgDIACgFQAAgJgLAAIgKAAg");
	this.shape_115.setTransform(63.15,31.625);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_116.setTransform(57.525,31.625);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#FFFFFF").s().p("AAMAgIgMgWIgLAWIgMAAIASggIgRgfIAMAAIAKATIALgTIAMAAIgRAfIASAgg");
	this.shape_117.setTransform(49.6,31.625);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgMAAIAVg/IAKAAIAVA/gAgGAHIANAAIgHgXg");
	this.shape_118.setTransform(44.45,31.625);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#FFFFFF").s().p("AgVAgIAAgKIACAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAABAAIABgGIAAguIAkAAIAAA/IgLAAIAAg0IgPAAIAAAaIAAAQQgBAFgDADQgCACgFABIgHgBg");
	this.shape_119.setTransform(38.95,31.65);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgUApIgLAAIAAg/IAKAAIAAAqIAVgqIAKAAIAAA/g");
	this.shape_120.setTransform(33.95,31.625);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAVAAQAHAAAEABQADACADAEQADAEAAAFQgBAFgCADQgCAEgDACQAFABADAEQACAEAAAGQAAAHgEAEQgDAFgEABQgEABgKAAgAgLAVIAKAAIAIAAIADgDIABgFIgBgFIgEgDIgIgBIgJAAgAgLgGIAIAAIAHAAQAAAAABAAQAAAAABgBQAAAAABAAQAAgBAAAAQACgCAAgDIgBgFIgDgCIgJAAIgHAAg");
	this.shape_121.setTransform(28.7,31.625);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#FFFFFF").s().p("AAPAgIgFgOIgUAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgHAHIAOAAIgHgXg");
	this.shape_122.setTransform(23.25,31.625);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_123.setTransform(18.275,31.625);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#FFFFFF").s().p("AAKAgIAAg0IgTAAIAAA0IgLAAIAAg/IApAAIAAA/g");
	this.shape_124.setTransform(13,31.625);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_125.setTransform(4.875,31.625);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgbAAIAAAOIAZAAIAAAKIgZAAIAAARIAcAAIAAALg");
	this.shape_126.setTransform(253.65,19.375);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_127.setTransform(248.75,19.375);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#FFFFFF").s().p("AAKAgIAAgcIgTAAIAAAcIgLAAIAAg/IALAAIAAAZIATAAIAAgZIALAAIAAA/g");
	this.shape_128.setTransform(243.5,19.375);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAmAAIAAALIgcAAIAAAOIAPAAQAJAAAEAGQAFAEAAAJQAAAIgEAFQgEAGgKAAgAgLAVIALAAIAGAAIADgDIACgFQAAgJgLAAIgLAAg");
	this.shape_129.setTransform(238.3,19.375);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_130.setTransform(232.675,19.375);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_131.setTransform(227.475,19.375);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#FFFFFF").s().p("AARAnIAAgOIghAAIAAAOIgIAAIAAgZIAEAAQADgGABgJQABgKAAgTIAAgIIAkAAIAAA0IAEAAIAAAZgAgJAOIATAAIAAgpIgPAAQAAAbgEAOg");
	this.shape_132.setTransform(222.175,20.075);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_133.setTransform(216.775,19.375);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#FFFFFF").s().p("AAKAgIAAg0IgUAAIAAA0IgKAAIAAg/IApAAIAAA/g");
	this.shape_134.setTransform(211.2,19.375);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#FFFFFF").s().p("AgEAGIAAgLIAJAAIAAALg");
	this.shape_135.setTransform(205.25,21.975);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#FFFFFF").s().p("AgCAUIAJgUIgJgTIAHAAIAMATIgMAUgAgQAUIAJgUIgJgTIAIAAIAKATIgKAUg");
	this.shape_136.setTransform(202.175,20.3);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#FFFFFF").s().p("AAHAgIgGgQIgEgJQgCgCgDgBIAAAcIgLAAIAAg/IALAAIAAAbQAEAAABgCIADgJQACgIACgDQADgDADgCIAJAAIAAAKIgBAAQgFgBgBACQgCADgCAFIgDAIIgEAEQADABADADIAFALIAIARg");
	this.shape_137.setTransform(198.1,19.35);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#FFFFFF").s().p("AAKAgIAAgcIgTAAIAAAcIgLAAIAAg/IALAAIAAAZIATAAIAAgZIALAAIAAA/g");
	this.shape_138.setTransform(192.9,19.375);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgMAAIAVg/IAKAAIAVA/gAgGAHIANAAIgHgXg");
	this.shape_139.setTransform(187.55,19.375);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAnAAIAAALIgdAAIAAAOIAPAAQAIAAAGAGQAEAEAAAJQAAAIgEAFQgEAGgKAAgAgLAVIALAAIAGAAIAEgDIABgFQAAgJgKAAIgMAAg");
	this.shape_140.setTransform(182.35,19.375);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#FFFFFF").s().p("AALAgIAAgcIgVAAIAAAcIgKAAIAAg/IAKAAIAAAZIAVAAIAAgZIAKAAIAAA/g");
	this.shape_141.setTransform(174.6,19.375);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_142.setTransform(169.075,19.375);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#FFFFFF").s().p("AgMAeQgFgDgDgKIAKgEQACAGACACQACACAEAAQAEAAACgDQADgCABgEQgBgEgDgCQgCgDgFAAIgCAAIAAgJQAKABAAgKQAAgEgCgCQgCgDgDAAQgGAAgCAIIgLgDQAEgPAPAAQAIAAAFAEQAFAFABAHQAAAKgJAFQALAEAAALQgBAJgFAFQgGAFgJAAQgIAAgEgDg");
	this.shape_143.setTransform(163.8,19.375);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_144.setTransform(158.725,19.375);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#FFFFFF").s().p("AAJAUIgLgUIALgTIAIAAIgKATIAKAUgAgEAUIgMgUIAMgTIAHAAIgJATIAJAUg");
	this.shape_145.setTransform(153.775,20.3);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_146.setTransform(146.575,19.375);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_147.setTransform(140.825,19.375);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_148.setTransform(135.075,19.375);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#FFFFFF").s().p("AANAgIAAgbIgCAAIgGABIgDADIgEAJIgIAOIgNAAIAHgMIAGgLIAFgFQgGgBgEgEQgEgFAAgHQAAgGADgEQACgFAEgBQAEgCAHAAIAXAAIAAA/gAgDgUQgBAAAAABQgBAAAAAAQAAAAgBABQAAAAAAABQgCACAAADQAAADACACQAAAAAAABQABAAAAAAQAAABABAAQAAAAABAAQACABAGAAIAIAAIAAgQIgIAAIgIAAg");
	this.shape_149.setTransform(126.975,19.375);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#FFFFFF").s().p("AgOAZQgIgJAAgPQAAgQAIgJQAGgIAKAAQAJAAAFAGQAFAEACAJIgKADQgBgGgEgCQgCgDgEAAQgFAAgFAFQgDAFAAALQAAAMADAFQAEAFAFAAQAEAAADgDQAEgDABgHIAKAEQgDAKgFAFQgFAFgJAAQgJAAgGgIg");
	this.shape_150.setTransform(121.85,19.375);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgPAAIAAA0g");
	this.shape_151.setTransform(116.95,19.375);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgbAAIAAAOIAZAAIAAAKIgZAAIAAARIAcAAIAAALg");
	this.shape_152.setTransform(112.35,19.375);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#FFFFFF").s().p("AANAgIAAgbIgCAAIgGABIgDADIgEAJIgIAOIgNAAIAHgMIAGgLIAFgFQgGgBgEgEQgEgFAAgHQAAgGADgEQACgFAEgBQAEgCAHAAIAXAAIAAA/gAgDgUQgBAAAAABQgBAAAAAAQAAAAgBABQAAAAAAABQgCACAAADQAAADACACQAAAAAAABQABAAAAAAQAAABABAAQAAAAABAAQACABAGAAIAIAAIAAgQIgIAAIgIAAg");
	this.shape_153.setTransform(106.875,19.375);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#FFFFFF").s().p("AgVAgIAAgKIACAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAABAAIABgGIAAgvIAkAAIAABAIgLAAIAAg0IgPAAIAAAaIAAAQQgBAFgCADQgDADgFAAIgHgBg");
	this.shape_154.setTransform(101.6,19.4);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAVAAQAHAAAEABQAEACACAEQADAEAAAFQgBAFgCADQgCAEgDACQAFABADAEQACAEAAAGQAAAHgEAEQgDAFgEABQgEABgKAAgAgLAVIAKAAIAIAAIADgDIABgFIgBgFIgEgDIgIgBIgJAAgAgLgGIAIAAIAHAAQAAAAABAAQAAAAABgBQAAAAABAAQAAgBAAAAQACgCAAgDIgBgFIgDgCIgJAAIgHAAg");
	this.shape_155.setTransform(96.65,19.375);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgHAHIAOAAIgHgXg");
	this.shape_156.setTransform(91.2,19.375);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgQAAIAAA0g");
	this.shape_157.setTransform(86.3,19.375);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#FFFFFF").s().p("AgOAZQgIgJAAgPQAAgQAIgJQAGgIAKAAQAJAAAFAGQAFAEACAJIgKADQgBgGgEgCQgCgDgEAAQgFAAgFAFQgDAFAAALQAAAMADAFQAEAFAFAAQAEAAADgDQAEgDABgHIAKAEQgDAKgFAFQgFAFgJAAQgJAAgGgIg");
	this.shape_158.setTransform(81.35,19.375);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_159.setTransform(75.825,19.375);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#FFFFFF").s().p("AARAnIAAgOIghAAIAAAOIgIAAIAAgZIAEAAQADgGABgJQABgKAAgTIAAgIIAkAAIAAA0IAEAAIAAAZgAgJAOIATAAIAAgpIgPAAQAAAbgEAOg");
	this.shape_160.setTransform(70.225,20.075);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgbAAIAAAOIAZAAIAAAKIgZAAIAAARIAcAAIAAALg");
	this.shape_161.setTransform(65.35,19.375);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_162.setTransform(60.475,19.375);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#FFFFFF").s().p("AAKAgIAAg0IgTAAIAAA0IgLAAIAAg/IApAAIAAA/g");
	this.shape_163.setTransform(55.2,19.375);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#FFFFFF").s().p("AAPAgIgFgOIgUAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgHAHIAOAAIgHgXg");
	this.shape_164.setTransform(47.55,19.375);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgPAAIAAA0g");
	this.shape_165.setTransform(42.65,19.375);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_166.setTransform(38.075,19.375);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#FFFFFF").s().p("AAPAgIgFgOIgUAAIgEAOIgMAAIAVg/IALAAIAVA/gAgHAHIAOAAIgHgXg");
	this.shape_167.setTransform(32.8,19.375);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#FFFFFF").s().p("AAHAgIgHgQIgCgJQgCgCgEgBIAAAcIgLAAIAAg/IALAAIAAAbQAEAAABgCIADgJQACgIADgDQACgDACgCIAKAAIAAAKIgCAAQgEgBgBACQgDADgBAFIgDAIIgEAEQADABADADIAGALIAGARg");
	this.shape_168.setTransform(28.15,19.35);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#FFFFFF").s().p("AAKAgIgUgpIAAApIgKAAIAAg/IALAAIAUAqIAAgqIAKAAIAAA/g");
	this.shape_169.setTransform(20.65,19.375);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_170.setTransform(15.125,19.375);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#FFFFFF").s().p("AgUAgIAAgMIAagoIgXAAIAAgLIAlAAIAAAKIgcAqIAdAAIAAALg");
	this.shape_171.setTransform(9.975,19.375);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_172.setTransform(4.875,19.375);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#FFFFFF").s().p("AgEAGIAAgLIAJAAIAAALg");
	this.shape_173.setTransform(254.95,9.725);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_174.setTransform(251.55,7.125);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgPAAIAAA0g");
	this.shape_175.setTransform(246.75,7.125);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_176.setTransform(242.175,7.125);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgGAHIANAAIgHgXg");
	this.shape_177.setTransform(236.9,7.125);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#FFFFFF").s().p("AAHAgIgHgQIgCgJQgCgDgEABIAAAbIgKAAIAAg/IAKAAIAAAcQAEgBABgCIADgJQACgIADgDQACgDACgBIAKgBIAAAKIgBAAQgFAAgCABQgBADgCAFIgDAJIgEADQADAAADAEIAFALIAHARg");
	this.shape_178.setTransform(232.25,7.1);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#FFFFFF").s().p("AAKAgIgUgpIAAApIgKAAIAAg/IAKAAIAVAqIAAgqIAKAAIAAA/g");
	this.shape_179.setTransform(222.45,7.125);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_180.setTransform(216.925,7.125);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#FFFFFF").s().p("AgUAgIAAgMIAagoIgXAAIAAgLIAlAAIAAAKIgcAqIAdAAIAAALg");
	this.shape_181.setTransform(211.775,7.125);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_182.setTransform(206.675,7.125);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_183.setTransform(196.325,7.125);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#FFFFFF").s().p("AAKAgIAAg0IgTAAIAAA0IgLAAIAAg/IApAAIAAA/g");
	this.shape_184.setTransform(190.75,7.125);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgcAAIAAAOIAaAAIAAAKIgaAAIAAARIAdAAIAAALg");
	this.shape_185.setTransform(181.15,7.125);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAVgqIAKAAIAAA/g");
	this.shape_186.setTransform(175.95,7.125);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#FFFFFF").s().p("AAKAgIAAgcIgTAAIAAAcIgLAAIAAg/IALAAIAAAZIATAAIAAgZIALAAIAAA/g");
	this.shape_187.setTransform(170.6,7.125);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#FFFFFF").s().p("AAPAgIgEgOIgVAAIgEAOIgLAAIAUg/IAKAAIAWA/gAgGAHIANAAIgHgXg");
	this.shape_188.setTransform(165.25,7.125);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAVAAQAHAAAEABQADACADAEQACAEAAAFQAAAFgCADQgCAEgDACQAFABACAEQADAEAAAGQAAAHgEAEQgCAFgGABQgDABgKAAgAgLAVIAKAAIAIAAIADgDIABgFIgBgFIgEgDIgIgBIgJAAgAgLgGIAIAAIAHAAQAAAAABAAQAAAAABgBQAAAAABAAQAAgBAAAAQACgCAAgDIgBgFIgDgCIgJAAIgHAAg");
	this.shape_189.setTransform(160,7.125);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAUgqIALAAIAAA/g");
	this.shape_190.setTransform(154.6,7.125);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#FFFFFF").s().p("AAUAgIgGgQIgFgJQgCgDgCABIAAAbIgJAAIAAgbQgBgBAAAAQgBABAAAAQgBAAAAAAQgBABgBAAIgEAKIgGAQIgMAAIAGgRQAEgIACgDQACgEAEAAIgFgDIgCgJQgCgGgCgCQgBgCgGABIAAgKQAJAAADACQAEADADAJIADALQACACADABIAAgcIAJAAIAAAcQABgBAAAAQABAAAAAAQABgBAAAAQABgBAAAAIAEgLQADgJADgDQAEgCAJAAIAAAKIgBAAQgFAAgCABIgEAJQgBAGgCACIgDADQADABACADQADACADAJIAIARg");
	this.shape_191.setTransform(148.65,7.1);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#FFFFFF").s().p("AgPAgIAAgKIAEAAQAEAAACgBQABgCABgFIgTguIAMAAIAMAhIAKghIALAAIgSAwQgDAJgDAEQgCAEgFAAIgHgBg");
	this.shape_192.setTransform(143,7.175);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#FFFFFF").s().p("AgVAgIAAgKIACAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAAAAAQACgCAAgEIAAgvIAkAAIAABAIgLAAIAAg0IgPAAIAAAaIAAAQQgBAFgDADQgCADgGAAIgGgBg");
	this.shape_193.setTransform(137.85,7.15);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#FFFFFF").s().p("AgPAZQgHgJAAgPQAAgQAHgJQAHgIAKAAQAIAAAHAGQAEAEACAJIgLADQgBgGgDgCQgCgDgFAAQgFAAgEAFQgDAFAAALQAAAMADAFQAEAFAFAAQAEAAADgDQADgDABgHIALAEQgCAKgGAFQgGAFgIAAQgJAAgHgIg");
	this.shape_194.setTransform(132.8,7.125);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAmAAIAAALIgcAAIAAAOIAPAAQAJAAAEAGQAFAEAAAJQAAAIgEAFQgEAGgKAAgAgLAVIALAAIAGAAIADgDIACgFQAAgJgLAAIgLAAg");
	this.shape_195.setTransform(127.6,7.125);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_196.setTransform(121.975,7.125);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgVApIgKAAIAAg/IAKAAIAAAqIAUgqIALAAIAAA/g");
	this.shape_197.setTransform(111.85,7.125);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgbAAIAAAOIAZAAIAAAKIgZAAIAAARIAcAAIAAALg");
	this.shape_198.setTransform(102.25,7.125);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#FFFFFF").s().p("AALAgIAAgpIgUApIgLAAIAAg/IAKAAIAAAqIAUgqIALAAIAAA/g");
	this.shape_199.setTransform(97.05,7.125);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgQAAIAAA0g");
	this.shape_200.setTransform(92.15,7.125);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#FFFFFF").s().p("AAVAgIAAg/IALAAIAAA/gAgfAgIAAg/IALAAIAAAZIAPAAQAIAAAEAGQAFAEAAAJQAAAHgEAGQgEAGgJAAgAgUAVIALAAIAHAAIACgDQABgCAAgDQAAgJgJAAIgMAAg");
	this.shape_201.setTransform(86.275,7.125);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_202.setTransform(80.225,7.125);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#FFFFFF").s().p("AAHAgIgHgQIgCgJQgCgDgEABIAAAbIgKAAIAAg/IAKAAIAAAcQAEgBABgCIADgJQACgIADgDQACgDACgBIAKgBIAAAKIgBAAQgFAAgCABQgBADgCAFIgDAJIgEADQADAAADAEIAFALIAHARg");
	this.shape_203.setTransform(75.65,7.1);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#FFFFFF").s().p("AgEAgIAAg0IgQAAIAAgLIApAAIAAALIgPAAIAAA0g");
	this.shape_204.setTransform(70.9,7.125);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#FFFFFF").s().p("AgRAZQgIgJAAgQQAAgKAEgIQADgHAGgEQAFgDAHAAQALAAAIAIQAHAJAAAPQAAAQgIAJQgGAIgMAAQgKAAgHgIgAgJgQQgFAGAAAKQAAALAFAGQAEAFAFAAQAGAAAFgFQAEgGAAgLQAAgKgEgGQgEgFgHAAQgFAAgEAFg");
	this.shape_205.setTransform(65.775,7.125);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#FFFFFF").s().p("AAPAgIgFgOIgUAAIgEAOIgMAAIAVg/IALAAIAUA/gAgHAHIAOAAIgHgXg");
	this.shape_206.setTransform(55.6,7.125);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#FFFFFF").s().p("AgMAeQgFgDgCgKIAKgEQABAGACACQADACADAAQAEAAADgDQACgCAAgEQAAgEgCgCQgDgDgFAAIgBAAIAAgJQAKABgBgKQAAgEgBgCQgDgDgDAAQgGAAgCAIIgLgDQAEgPAPAAQAIAAAGAEQAEAFAAAHQAAAKgIAFQALAEgBALQABAJgGAFQgGAFgJAAQgHAAgFgDg");
	this.shape_207.setTransform(50.55,7.125);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#FFFFFF").s().p("AALApIAAgpIgVApIgKAAIAAhAIAKAAIAAAqIAUgqIALAAIAABAgAgHgeQgDgEAAgGIAFAAQAAAHAFAAQAGAAABgHIAEAAQAAAGgDAEQgDADgFAAQgDAAgEgDg");
	this.shape_208.setTransform(41.1,6.275);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IAmAAIAAALIgbAAIAAAOIAZAAIAAAKIgZAAIAAARIAcAAIAAALg");
	this.shape_209.setTransform(36.1,7.125);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#FFFFFF").s().p("AgWAgIAAgKIADAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAABAAIAAgGIAAgvIAkAAIAABAIgKAAIAAg0IgPAAIAAAaIgBAQQAAAFgCADQgDADgFAAIgIgBg");
	this.shape_210.setTransform(30.7,7.15);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#FFFFFF").s().p("AgVAgIAAg/IAmAAIAAALIgbAAIAAAOIAOAAQAJAAAEAGQAFAEAAAJQAAAIgEAFQgEAGgKAAgAgKAVIAKAAIAHAAIACgDIACgFQAAgJgLAAIgKAAg");
	this.shape_211.setTransform(25.8,7.125);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#FFFFFF").s().p("AgPAgIAAgKIAEAAQAEAAABgBQACgCACgFIgUguIAMAAIALAhIALghIALAAIgSAwQgDAJgCAEQgEAEgEAAIgHgBg");
	this.shape_212.setTransform(20.75,7.175);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#FFFFFF").s().p("AgTAgIAAg/IARAAQAIAAADABQAFABADAFQADAFAAAIQAAAHgDAEQgCAEgEACQgEACgJAAIgHAAIAAAYgAgJgCIAGAAIAHgBIAEgDQABgCAAgDQAAgDgBgDIgEgDIgIAAIgFAAg");
	this.shape_213.setTransform(16.125,7.125);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#FFFFFF").s().p("AgLAaQgFgIAAgSQAAgRAFgIQAEgHAHAAQAIAAAEAHQAFAIAAARQAAASgFAIQgEAHgIAAQgHAAgEgHgAgEgSQgCAEAAAOQAAAPACAEQACAEACAAQADAAACgEQACgEAAgPQAAgOgCgEQgCgEgDAAQgCAAgCAEg");
	this.shape_214.setTransform(6.875,7.175);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#FFFFFF").s().p("AAAAFIgEAKIgGgFIADgEIAEgEIgFgCIgEAAIACgIIAIAFIAAgLIAFAAIgBAMIADgCIAGgDIACAHIgJACIAGAJIgFAEg");
	this.shape_215.setTransform(3.4,5.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208},{t:this.shape_207},{t:this.shape_206},{t:this.shape_205},{t:this.shape_204},{t:this.shape_203},{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,258,63.3);


(lib.legal_creative_3 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.leg_3();
	this.instance.setTransform(0,1,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,1,256,117);


(lib.legal_creative_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.leg_1();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,256,76);


(lib.home_1 = function(mode,startPosition,loop,reversed) {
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
p.nominalBounds = new cjs.Rectangle(0,0,268,284);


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

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgRF8IgQgHIgxgYQhOgqhDg1QhdhLg2hXQhFhtgBh8QABhkBHhHQBGhHBlAAQA9AAA2AdQA0AbAiAwQAigwA1gbQA3gdA8AAQBlAABHBHQBGBHABBkQAAB8hGBtQg2BXheBLQhCA1hPAqIgwAYQgYALgKAAQgHgBgKgDg");
	this.shape.setTransform(44.45,38.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,88.9,76.8);


(lib.gradient_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.lf(["#8CB4FF","#1465FF"],[0,0.988],75.4,56.2,-101.2,-94).s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,600);


(lib.gradient_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.rf(["#C3FF7D","#42C6FF","#005AFF"],[0,0.498,0.937],-0.9,92.1,0,-0.9,92.1,373.5).s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,600);


(lib.gradient_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.rf(["#C3FF7D","#42C6FF","#005AFF"],[0,0.498,0.937],193,70,0,193,70,373.5).s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,600);


(lib.gradient_0 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.rf(["#C3FF7D","#42C6FF","#005AFF"],[0,0.498,0.937],214.1,-310,0,214.1,-310,373.5).s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gradient_0, new cjs.Rectangle(0,0,300,600), null);


(lib.cta_txt_back = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("ADFLKQgWgKgOgTInzpsQgXgcAAglQAAgkAXgdIIEpsQAcghAqgEQArgEAhAcQAhAbAEArQAEAqgcAhInNIpIG+IqQAbAhgEArQgEAqggAcQgPAMgRAGQgRAGgTAAQgXAAgVgKg");
	this.shape.setTransform(2.2,11,0.0695,0.0692,0,0,0,-14.5,13.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAeA7IAAgSIg7AAIAAASIgRAAIAAgiIALAAIAFgNIACgMIABgQIAAgqIA/AAIAABTIALAAIAAAigAgJgQIgBAPIgCANIgEANIAiAAIAAhCIgbAAg");
	this.shape_1.setTransform(53.325,10.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAcAxIgIgWIgnAAIgIAWIgUAAIAnhhIARAAIAnBhgAAOAKIgOglIgNAlIAbAAg");
	this.shape_2.setTransform(43.725,9.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgUAxQgJgCgHgFIAIgQQAHAEAGACQAIACAHAAQAJAAAFgDQAFgEAAgGQABgIgIgEQgGgDgNAAIgJAAIAAgPIAJAAQALAAAFgDQAGgEABgGQAAgGgFgCQgEgDgHAAQgIAAgHACIgMAFIgIgQIAQgFQAJgDAKAAQARAAAIAGQAJAGAAAMQAAAKgGAGQgFAFgKADQAHABAGACQAFACAEAGQACAFAAAJQAAAHgDAHQgEAGgJAEQgIAEgNAAQgLAAgJgCg");
	this.shape_3.setTransform(34.6,9.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAcAxIgIgWIgnAAIgIAWIgUAAIAnhhIARAAIAnBhgAAOAKIgOglIgNAlIAbAAg");
	this.shape_4.setTransform(25.725,9.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAXAxIAAgrIgtAAIAAArIgSAAIAAhhIASAAIAAAmIAtAAIAAgmIASAAIAABhg");
	this.shape_5.setTransform(15.775,9.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta_txt_back, new cjs.Rectangle(0.7,0,59.8,20.3), null);


(lib.cta_txt = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#005AFF").s().p("AgkAxIAAhhIAVAAIAAAjIATAAQAIAAAIADQAHADAFAHQAFAGAAALQAAAMgFAHQgFAHgHADQgIADgIAAgAgPAeIAPAAQAHgBADgDQAEgCAAgHQAAgGgEgDQgDgCgHAAIgPAAg");
	this.shape.setTransform(78.45,9.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#005AFF").s().p("AgKAxIAAhNIgaAAIAAgUIBJAAIAAAUIgaAAIAABNg");
	this.shape_1.setTransform(70.125,9.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#005AFF").s().p("AAWAxIAAg8IguA8IgSAAIAAhhIAVAAIAAA9IAAAAIAug9IASAAIAABhg");
	this.shape_2.setTransform(61.2,9.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#005AFF").s().p("AAnAxIgMg3IgBAAIgSApIgPAAIgRgpIgBAAIgOA3IgWAAIAZhhIARAAIATAxIABAAIAUgxIAQAAIAZBhg");
	this.shape_3.setTransform(49.8,9.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#005AFF").s().p("AgjAxIAAhhIAjAAQAMAAAIAEQAIAEAEAIQAEAHgBAIQABAKgEAHQgEAHgIAEQgIAEgMABIgNAAIAAAhgAgNgDIALAAQAHAAADgEQAFgDAAgGQAAgGgFgEQgDgDgHABIgLAAg");
	this.shape_4.setTransform(39.95,9.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#005AFF").s().p("AgaAsQgLgFgHgMQgHgMAAgPQAAgOAHgMQAHgLALgHQAMgGAOAAQAPAAAMAGQALAHAHALQAHAMAAAOQAAAPgHAMQgHAMgLAFQgMAHgPAAQgOAAgMgHgAgNgYQgHADgDAHQgDAGAAAIQAAAJADAHQADAFAHAEQAGADAHAAQAIAAAHgDQAGgEADgFQADgHABgJQgBgIgDgGQgDgHgGgDQgHgDgIgBQgHABgGADg");
	this.shape_5.setTransform(30.1,9.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#005AFF").s().p("AgJA1IAAgJQgPAAgKgFQgKgGgFgKQgGgKAAgNQAAgMAGgKQAFgKAKgGQAKgFAPAAIAAgJIATAAIAAAJQAPAAAKAFQAKAGAFAKQAGAKAAAMQAAANgGAKQgFAKgKAGQgKAFgPAAIAAAJgAAJAYQAMAAAGgHQAGgFAAgMQAAgLgGgGQgGgGgMAAgAgagRQgGAGAAALQAAAMAGAFQAFAHAMAAIAAgvQgLAAgGAGg");
	this.shape_6.setTransform(18.775,9.7);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#005AFF").s().p("AgaAsQgLgFgHgMQgGgMAAgPQAAgOAGgMQAHgLALgHQANgGANAAQAPAAALAGQAMAHAHALQAGAMAAAOQAAAPgGAMQgHAMgMAFQgLAHgPAAQgNAAgNgHgAgNgYQgHADgDAHQgDAGgBAIQABAJADAHQADAFAHAEQAGADAHAAQAIAAAHgDQAFgEAEgFQAEgHAAgJQAAgIgEgGQgEgHgFgDQgHgDgIgBQgHABgGADg");
	this.shape_7.setTransform(7.45,9.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta_txt, new cjs.Rectangle(0,0,84.5,20.3), null);


(lib.cta_rect_back = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#FFFFFF").ss(1.5,1,1).p("AkEitIIJAAQBJAAAyAzQAzAzAABHQAABIgzAzQgyAyhJAAIoJAAQhJAAgygyQgzgzAAhIQAAhHAzgzQAygzBJAAg");
	this.shape.setTransform(43.5,17.3754,1,1.0014);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta_rect_back, new cjs.Rectangle(-1,-1,89,36.8), null);


(lib.cta_rect = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("An6CuQhIAAgyg0QgzgyAAhIQAAhHAzgzQAygyBIgBIP1AAQBHABAzAyQAzAzAABHQAABIgzAyQgzA0hHAAg");
	this.shape.setTransform(68,17.3754,1,1.0014);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta_rect, new cjs.Rectangle(0,0,136,34.8), null);


(lib.creative_4_4 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_4_2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,91,90);


(lib.creative_4_3 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_4_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,236,256);


(lib.creative_4_2 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_4_3();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,271,419);


(lib.creative_4_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_4_4();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,441,490);


(lib.creative_3 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_3();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.creative_3, new cjs.Rectangle(0,0,617,525), null);


(lib.creative_2_6 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_2_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,325,255);


(lib.creative_2_5 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_2_2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,111,109);


(lib.creative_2_4 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_2_3();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,91,90);


(lib.creative_2_3 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_2_4();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,388,348);


(lib.creative_2_2 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_2_5();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,376,278);


(lib.creative_2_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_2_6();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,479,702);


(lib.creative_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.img_creative_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.creative_1, new cjs.Rectangle(0,0,623,472), null);


(lib.coin_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.coin();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,345,242);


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


(lib.bottom_gradient_3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.lf(["rgba(217,217,217,0)","#005AFF"],[0,0.988],0,-87,0,87).s().p("A3bNwIAA7fMAu3AAAIAAbfg");
	this.shape.setTransform(150,88.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,176.1);


(lib.ball_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.ball();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,145,144);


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
	this.shape.graphics.f("#FFFFFF").s().p("AgDAsIAAgoIgoAAIAAgHIAoAAIAAgoIAIAAIAAAoIAnAAIAAAHIgnAAIAAAog");
	this.shape.setTransform(22.4,12.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgWA5QgJgFgGgKQgFgJAAgOQAAgKACgJQADgIAFgJQAGgJAJgKIAUgaIAWAAIgsA1IABAAQAFgFAGgDQAFgDAGAAQAMAAAJAFQAIAGAFAJQAFAIAAAMQAAANgGAKQgFAJgKAFQgJAGgNgBQgMABgKgGgAgRACQgHAHAAAMQAAAMAHAGQAGAHALAAQALAAAHgHQAGgGAAgNQAAgLgGgHQgHgGgLAAQgLAAgGAGg");
	this.shape_1.setTransform(12.425,12.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgEA9IAAhnIgIAAIAAgSIAYAAIAAB5g");
	this.shape_2.setTransform(4.6,12.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,30,24.9);


(lib.ads = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AAUArIgGgTIgbAAIgGATIgPAAIAbhVIAOAAIAcBVgAgJAJIASAAIgJgfg");
	this.shape.setTransform(46.825,8.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAVArIAAhCIgOBCIgNAAIgOhCIAABCIgNAAIAAhVIAVAAIAMA6IAMg6IAWAAIAABVg");
	this.shape_1.setTransform(39.2,8.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAUArIgGgTIgbAAIgGATIgPAAIAbhVIAOAAIAcBVgAgJAJIASAAIgJgfg");
	this.shape_2.setTransform(31.525,8.8);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgdArIAAgOIADAAQAFAAABgBQABgCABgGIAAg+IAwAAIAABVIgOAAIAAhHIgUAAIAAAkIgBAVQgBAHgDAEQgDADgIAAIgJAAg");
	this.shape_3.setTransform(24.25,8.825);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAJArIgIgWQgCgIgDgEQgCgDgFAAIAAAlIgOAAIAAhVIAOAAIAAAlQAFgBACgCQABgDADgKQADgKACgEQAEgFAEgBIAMgBIAAANIgCAAQgGAAgCACQgDADgBAIIgFALIgEAFQAEABADAEIAHAPIAKAXg");
	this.shape_4.setTransform(18.45,8.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgaArIAAhVIAzAAIAAAOIgkAAIAAATIAiAAIAAAOIgiAAIAAAXIAmAAIAAAPg");
	this.shape_5.setTransform(11.95,8.8);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgaArIAAhVIAXAAQAMAAAEACQAGACAEAGQAEAHAAAJQAAAKgEAGQgDAFgFADQgGACgMAAIgJAAIAAAhgAgMgDIAIAAIAKgBQADgBACgDQACgDAAgEQAAgEgCgDQgCgEgDgBIgLgBIgHAAg");
	this.shape_6.setTransform(5.4,8.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,52.6,17.7);


(lib.tagline_0 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.tag_0_2();
	this.instance.setTransform(114.2,69.1,1,1,0,0,0,114.2,26.4);

	this.instance_1 = new lib.tag_0_1();
	this.instance_1.setTransform(75.2,26.4,1,1,0,0,0,75.2,26.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(29));

	// tag_0_2
	this.instance_2 = new lib.tag_0_2();
	this.instance_2.setTransform(114.2,87.1,1,1,0,0,0,114.2,26.4);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(3).to({_off:false},0).to({y:69.1,alpha:1},14,cjs.Ease.cubicInOut).wait(13));

	// tag_0_1
	this.instance_3 = new lib.tag_0_1();
	this.instance_3.setTransform(75.2,44.4,1,1,0,0,0,75.2,26.4);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({y:26.4,alpha:1},14,cjs.Ease.cubicInOut).wait(15));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,228.6,113.4);


(lib.ico_4 = function(mode,startPosition,loop,reversed) {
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

	// creative_2_5
	this.instance = new lib.creative_2_5("synched",0);
	this.instance.setTransform(24.8,24.4,0.4,0.4,-6.9987,0,0,55.8,54.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:55.6,regY:54.9,scaleX:0.54,scaleY:0.54,rotation:-29.9985,x:7.85,y:19.15},14,cjs.Ease.cubicInOut).to({regX:55.8,regY:54.7,scaleX:0.4,scaleY:0.4,rotation:-6.9987,x:24.8,y:24.4},15,cjs.Ease.cubicInOut).wait(1));

	// creative_4_4
	this.instance_1 = new lib.creative_4_4("synched",0);
	this.instance_1.setTransform(43.6,83.3,0.5099,0.5099,-8.9984,0,0,45.5,45.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.57,scaleY:0.57,rotation:-21.9985,x:14.8,y:93.05},14,cjs.Ease.cubicInOut).to({scaleX:0.5099,scaleY:0.5099,rotation:-8.9984,x:43.6,y:83.3},15,cjs.Ease.cubicInOut).wait(1));

	// creative_4_1
	this.instance_2 = new lib.creative_4_1("synched",0);
	this.instance_2.setTransform(78.75,74.65,0.28,0.28,5.9974,0,0,220.8,244.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:221.1,regY:244.5,scaleX:0.34,scaleY:0.34,rotation:14.998},14,cjs.Ease.cubicInOut).to({regX:220.8,regY:244.9,scaleX:0.28,scaleY:0.28,rotation:5.9974},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32.9,-25.1,205.5,199.79999999999998);


(lib.ico_3 = function(mode,startPosition,loop,reversed) {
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

	// creative_2_4
	this.instance = new lib.creative_2_4("synched",0);
	this.instance.setTransform(127.4,44,0.78,0.78,-16.9989,0,0,45.6,45.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:45.7,regY:45.2,scaleX:0.92,scaleY:0.92,rotation:-0.9988,x:143.75,y:34.85},14,cjs.Ease.cubicInOut).to({regX:45.6,regY:45.1,scaleX:0.78,scaleY:0.78,rotation:-16.9989,x:127.4,y:44},15,cjs.Ease.cubicInOut).wait(1));

	// ball
	this.instance_1 = new lib.ball_1("synched",0);
	this.instance_1.setTransform(124.1,144.1,0.22,0.22,0,0,0,72.8,72.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:72.9,regY:72.4,scaleX:0.46,scaleY:0.46,x:127.55},14,cjs.Ease.cubicInOut).to({regX:72.8,regY:72.3,scaleX:0.22,scaleY:0.22,x:124.1},15,cjs.Ease.cubicInOut).wait(1));

	// home
	this.instance_2 = new lib.home_1("synched",0);
	this.instance_2.setTransform(56,108.95,0.35,0.35,0,0,0,134.3,142.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:134.6,regY:142.3,scaleX:0.41,scaleY:0.41,rotation:-15.999,x:56.05},14,cjs.Ease.cubicInOut).to({regX:134.3,regY:142.2,scaleX:0.35,scaleY:0.35,rotation:0,x:56},15,cjs.Ease.cubicInOut).wait(1));

	// creative_2_6
	this.instance_3 = new lib.creative_2_6("synched",0);
	this.instance_3.setTransform(81.25,79.9,0.5,0.5,0,0,0,162.5,127.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:0.55,scaleY:0.55,rotation:8.9979,y:70.25},14,cjs.Ease.cubicInOut).to({scaleX:0.5,scaleY:0.5,rotation:0,y:79.9},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18,-13.1,204.4,193.2);


(lib.ico_2 = function(mode,startPosition,loop,reversed) {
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

	// creative_2_5
	this.instance = new lib.creative_2_5("synched",0);
	this.instance.setTransform(24.8,113.5,0.4,0.4,-6.9987,0,0,55.8,54.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:55.6,regY:54.8,scaleX:0.43,scaleY:0.43,rotation:-23.999,y:123.15},14,cjs.Ease.cubicInOut).to({regX:55.8,regY:54.7,scaleX:0.4,scaleY:0.4,rotation:-6.9987,y:113.5},15,cjs.Ease.cubicInOut).wait(1));

	// creative_2_4
	this.instance_1 = new lib.creative_2_4("synched",0);
	this.instance_1.setTransform(167.4,77.35,0.78,0.78,0,0,0,45.6,45.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.83,scaleY:0.83,rotation:4.9993,x:177.75,y:70.2},14,cjs.Ease.cubicInOut).to({scaleX:0.78,scaleY:0.78,rotation:0,x:167.4,y:77.35},15,cjs.Ease.cubicInOut).wait(1));

	// ruble
	this.instance_2 = new lib.ruble_1("synched",0);
	this.instance_2.setTransform(111.25,99.4,0.33,0.33,0,0,0,168.7,165.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:165.7,scaleX:0.36,scaleY:0.36,rotation:13.9997,x:111.2},14,cjs.Ease.cubicInOut).to({regY:165.5,scaleX:0.33,scaleY:0.33,rotation:0,x:111.25},15,cjs.Ease.cubicInOut).wait(1));

	// coin
	this.instance_3 = new lib.coin_1("synched",0);
	this.instance_3.setTransform(65.6,53.4,0.28,0.28,-29.9943,0,0,172.8,120.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:172.7,regY:121.2,scaleX:0.3,scaleY:0.3,rotation:-46.9974,x:65.65},14,cjs.Ease.cubicInOut).to({regX:172.8,regY:120.8,scaleX:0.28,scaleY:0.28,rotation:-29.9943,x:65.6},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.6,-9.2,225.29999999999998,181.1);


(lib.ico_1 = function(mode,startPosition,loop,reversed) {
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

	// ball
	this.instance = new lib.ball_1("synched",0);
	this.instance.setTransform(8.05,105.65,0.11,0.11,0,0,0,73.2,72.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:72.4,scaleX:0.32,scaleY:0.32},14,cjs.Ease.cubicInOut).to({regY:72.3,scaleX:0.11,scaleY:0.11},15,cjs.Ease.cubicInOut).wait(1));

	// creative_2_5
	this.instance_1 = new lib.creative_2_5("synched",0);
	this.instance_1.setTransform(108.75,122.25,0.45,0.45,0,0,0,55.6,54.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:55.8,scaleX:0.52,scaleY:0.52,rotation:11.9985,x:113.6,y:125.45},14,cjs.Ease.cubicInOut).to({regX:55.6,scaleX:0.45,scaleY:0.45,rotation:0,x:108.75,y:122.25},15,cjs.Ease.cubicInOut).wait(1));

	// termos
	this.instance_2 = new lib.termos("synched",0);
	this.instance_2.setTransform(92.25,86.5,0.38,0.38,0,0,0,174.6,216.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:174.7,regY:216.7,scaleX:0.42,scaleY:0.42},14,cjs.Ease.cubicInOut).to({regX:174.6,regY:216.6,scaleX:0.38,scaleY:0.38},15,cjs.Ease.cubicInOut).wait(1));

	// watch
	this.instance_3 = new lib.undefined(undefined);

	this.instance_3.setTransform(50.9,53.3,0.2699,0.2699,-71.0017,0,0,159.8,144.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:159.6,regY:144.7,scaleX:0.29,scaleY:0.29,rotation:-74.9985,x:46.95},14,cjs.Ease.cubicInOut).to({regX:159.8,regY:144.4,scaleX:0.2699,scaleY:0.2699,rotation:-71.0017,x:50.9},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.3,-4.5,180.8,182);


(lib.cta_back = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.cta_txt_back();
	this.instance.setTransform(54.65,17.35,1,1,0,0,0,42.2,10.1);

	this.instance_1 = new lib.cta_rect_back();
	this.instance_1.setTransform(68,17.4,1,1,0,0,0,68,17.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta_back, new cjs.Rectangle(-0.7,-0.7,88.5,36.2), null);


(lib.cta = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.cta_txt();
	this.instance.setTransform(67.95,17.35,1,1,0,0,0,42.2,10.1);

	this.instance_1 = new lib.cta_rect();
	this.instance_1.setTransform(68,17.4,1,1,0,0,0,68,17.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.cta, new cjs.Rectangle(0,0,136,34.8), null);


(lib.creative_4 = function(mode,startPosition,loop,reversed) {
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
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(120));

	// st
	this.instance = new lib.creative_4_3("synched",0);
	this.instance.setTransform(118,267,1,1,0,0,0,118,128);

	this.instance_1 = new lib.creative_4_2("synched",0);
	this.instance_1.setTransform(135.5,209.5,1,1,0,0,0,135.5,209.5);

	this.instance_2 = new lib.creative_4_1("synched",0);
	this.instance_2.setTransform(267.5,272,1,1,0,0,0,220.5,245);

	this.instance_3 = new lib.creative_4_4("synched",0);
	this.instance_3.setTransform(45.5,211,1,1,0,0,0,45.5,45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(119));

	// creative_4_3
	this.instance_4 = new lib.creative_4_3("synched",0);
	this.instance_4.setTransform(53.6,360.35,1,1,22.9982,0,0,53.6,221.3);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({_off:false},0).to({regY:221.5,rotation:10.4787,x:53.5,y:360.5},18).to({regY:221.4,rotation:0,x:53.6,y:360.4},100).wait(1));

	// creative_4_2
	this.instance_5 = new lib.creative_4_2("synched",0);
	this.instance_5.setTransform(135.5,209.5,1,1,0,0,0,135.5,209.5);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).wait(119));

	// creative_4_1
	this.instance_6 = new lib.creative_4_1("synched",0);
	this.instance_6.setTransform(267.5,272,1,1,0,0,0,220.5,245);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).wait(119));

	// creative_4_4
	this.instance_7 = new lib.creative_4_4("synched",0);
	this.instance_7.setTransform(109.95,251,1,1,0,0,0,45.5,45);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({_off:false},0).to({x:45.5,y:211},28,cjs.Ease.cubicInOut).wait(91));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.3,0,497.3,517);


(lib.creative_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// creative_2_5
	this.instance = new lib.creative_2_5("synched",0);
	this.instance.setTransform(122.1,114.5,1,1,0,0,0,55.5,54.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// creative_2_3
	this.instance_1 = new lib.creative_2_3("synched",0);
	this.instance_1.setTransform(129.8,461.85,0.9536,0.9536,0,0,0,194,174.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// creative_2_1
	this.instance_2 = new lib.creative_2_1("synched",0);
	this.instance_2.setTransform(360.5,351,1,1,0,0,0,239.5,351);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// creative_2_6
	this.instance_3 = new lib.creative_2_6("synched",0);
	this.instance_3.setTransform(125,292.35,0.9138,0.9137,0,0,0,162.5,127.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// creative_2_2
	this.instance_4 = new lib.creative_2_2("synched",0);
	this.instance_4.setTransform(360.8,206.35,1,1,0,0,0,188,139);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// creative_2_4
	this.instance_5 = new lib.creative_2_4("synched",0);
	this.instance_5.setTransform(465.75,158.3,1,1,0,0,0,45.5,45);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.creative_2, new cjs.Rectangle(-55.2,0,655.2,702), null);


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
		this.stop();
		this.start_button_1.gotoAndStop(0);
		this.start_button_2.gotoAndStop(0);
		this.start_button_3.gotoAndStop(0);
		this.start_button_4.gotoAndStop(0);
	}
	this.frame_1 = function() {
		this.start_button_1.gotoAndPlay('in');
	}
	this.frame_15 = function() {
		this.start_button_1.gotoAndPlay('out');
		this.start_button_2.gotoAndPlay('in');
	}
	this.frame_30 = function() {
		this.start_button_2.gotoAndPlay('out');
		this.start_button_3.gotoAndPlay('in');
	}
	this.frame_45 = function() {
		this.start_button_3.gotoAndPlay('out');
		this.start_button_4.gotoAndPlay('in');
	}
	this.frame_60 = function() {
		this.start_button_4.gotoAndPlay('out');
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(14).call(this.frame_15).wait(15).call(this.frame_30).wait(15).call(this.frame_45).wait(15).call(this.frame_60).wait(1));

	// button_4
	this.start_button_4 = new lib.ico_4();
	this.start_button_4.name = "start_button_4";
	this.start_button_4.setTransform(171.15,187.65,0.59,0.59,0,0,0,73.8,74.7);

	this.timeline.addTween(cjs.Tween.get(this.start_button_4).wait(61));

	// button_3
	this.start_button_3 = new lib.ico_3();
	this.start_button_3.name = "start_button_3";
	this.start_button_3.setTransform(45.25,187.75,0.52,0.52,0,0,0,85.9,80.1);

	this.timeline.addTween(cjs.Tween.get(this.start_button_3).wait(61));

	// button_2
	this.start_button_2 = new lib.ico_2();
	this.start_button_2.name = "start_button_2";
	this.start_button_2.setTransform(171.1,46.3,0.6,0.6,0,0,0,101.6,77.2);

	this.timeline.addTween(cjs.Tween.get(this.start_button_2).wait(61));

	// button_1
	this.start_button_1 = new lib.ico_1();
	this.start_button_1.name = "start_button_1";
	this.start_button_1.setTransform(45.25,49.25,0.57,0.57,0,0,0,79.4,84.5);

	this.timeline.addTween(cjs.Tween.get(this.start_button_1).wait(61));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,231.9,231.7);


(lib.cta_in_out_back = function(mode,startPosition,loop,reversed) {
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

	// cta
	this.instance = new lib.cta_back();
	this.instance.setTransform(68,17.4,1,1,0,0,0,68,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.1,scaleY:1.1},14,cjs.Ease.cubicInOut).to({scaleX:1,scaleY:1},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-7.7,-2.7,97.8,40.300000000000004);


(lib.cta_in_out = function(mode,startPosition,loop,reversed) {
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

	// cta
	this.instance = new lib.cta();
	this.instance.setTransform(68,17.4,1,1,0,0,0,68,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.1,scaleY:1.1},14,cjs.Ease.cubicInOut).to({scaleX:1,scaleY:1},15,cjs.Ease.cubicInOut).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.8,-1.7,149.70000000000002,38.300000000000004);


(lib.result_creative_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_1 = function() {
		this.creative_4.gotoAndPlay(1);
	}
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(118).call(this.frame_119).wait(1));

	// tag_4_3
	this.instance = new lib.tag_4_3();
	this.instance.setTransform(169.85,180.15,1,1,0,0,0,123.5,20.2);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).to({x:142.85,alpha:1},14,cjs.Ease.cubicInOut).wait(101));

	// tag_4_2
	this.instance_1 = new lib.tag_4_2();
	this.instance_1.setTransform(151.2,147.85,1,1,0,0,0,104.2,20.2);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(3).to({_off:false},0).to({x:124.2,alpha:1},14,cjs.Ease.cubicInOut).wait(103));

	// tag_4_1
	this.instance_2 = new lib.tag_4_1();
	this.instance_2.setTransform(94.95,114.9,1,1,0,0,0,48.9,20.2);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({x:67.95,alpha:1},14,cjs.Ease.cubicInOut).wait(105));

	// area_cta_back_4
	this.area_cta_back_4 = new lib.button();
	this.area_cta_back_4.name = "area_cta_back_4";
	this.area_cta_back_4.setTransform(204.05,225.3,0.87,0.35,0,0,0,36.9,50.1);
	this.area_cta_back_4._off = true;
	new cjs.ButtonHelper(this.area_cta_back_4, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_cta_back_4).wait(46).to({_off:false},0).wait(74));

	// cta_back_4
	this.cta_back_4 = new lib.cta_in_out_back();
	this.cta_back_4.name = "cta_back_4";
	this.cta_back_4.setTransform(239.95,225.4,1,1,0,0,0,68,17.4);
	this.cta_back_4.alpha = 0;
	this.cta_back_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.cta_back_4).wait(35).to({_off:false},0).to({alpha:0.8008},11,cjs.Ease.cubicInOut).wait(74));

	// area_cta_4
	this.area_cta_4 = new lib.button();
	this.area_cta_4.name = "area_cta_4";
	this.area_cta_4.setTransform(73.15,226.3,1.36,0.35,0,0,0,36.9,50.1);
	this.area_cta_4._off = true;
	new cjs.ButtonHelper(this.area_cta_4, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_cta_4).wait(35).to({_off:false},0).wait(85));

	// cta_4
	this.cta_4 = new lib.cta_in_out();
	this.cta_4.name = "cta_4";
	this.cta_4.setTransform(91,226.4,1,1,0,0,0,68,17.4);
	this.cta_4.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.cta_4).wait(19).to({y:235.4},0).to({y:226.4,alpha:1},16,cjs.Ease.cubicInOut).wait(85));

	// heart
	this.instance_3 = new lib.heart("synched",0);
	this.instance_3.setTransform(263.5,68.85,0.2812,0.281,0,0,0,44.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// ads
	this.instance_4 = new lib.ads("synched",0);
	this.instance_4.setTransform(47.3,26.05,1,1,0,0,0,26.3,8.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// ozon_bank_logo
	this.instance_5 = new lib.ozon_bank_logo("synched",0);
	this.instance_5.setTransform(106.95,66.95,0.2771,0.2769,0,0,0,302.9,46.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// creative_1
	this.creative_4 = new lib.creative_4();
	this.creative_4.name = "creative_4";
	this.creative_4.setTransform(152.5,733,0.45,0.45,0,0,0,243.9,258.7);

	this.timeline.addTween(cjs.Tween.get(this.creative_4).to({y:374},35,cjs.Ease.quintOut).wait(85));

	// legal_creative_1
	this.instance_6 = new lib.legal_creative_4("synched",0);
	this.instance_6.setTransform(148,549.3,1,1,0,0,0,128,37.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// ozon_bank
	this.instance_7 = new lib.ozon_bank("synched",0);
	this.instance_7.setTransform(71,498.2,1,1,0,0,0,50.5,7.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(120));

	// age
	this.instance_8 = new lib.age("synched",0);
	this.instance_8.setTransform(263.3,498.25,1,1,0,0,0,15,12.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

	// gradient_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#C3FF7D","#42C6FF","#005AFF"],[0,0.498,0.937],193,70,0,193,70,373.5).s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,849.2);


(lib.result_creative_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(119).call(this.frame_119).wait(1));

	// tag_3_3
	this.instance = new lib.tag_3_3();
	this.instance.setTransform(109.45,184.3,1,1,0,0,0,89.5,17.8);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).to({y:170.3,alpha:1},14,cjs.Ease.cubicInOut).wait(101));

	// tag_3_2
	this.instance_1 = new lib.tag_3_2();
	this.instance_1.setTransform(120.35,156.3,1,1,0,0,0,100.4,17.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(3).to({_off:false},0).to({y:142.3,alpha:1},14,cjs.Ease.cubicInOut).wait(103));

	// tag_3_1
	this.instance_2 = new lib.tag_3_1();
	this.instance_2.setTransform(139.5,126.8,1,1,0,0,0,119.5,17.8);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({y:112.8,alpha:1},14,cjs.Ease.cubicInOut).wait(105));

	// area_cta_back_3
	this.area_cta_back_3 = new lib.button();
	this.area_cta_back_3.name = "area_cta_back_3";
	this.area_cta_back_3.setTransform(204.05,215.3,0.87,0.35,0,0,0,36.9,50.1);
	this.area_cta_back_3._off = true;
	new cjs.ButtonHelper(this.area_cta_back_3, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_cta_back_3).wait(42).to({_off:false},0).wait(78));

	// cta_back_3
	this.cta_back_3 = new lib.cta_in_out_back();
	this.cta_back_3.name = "cta_back_3";
	this.cta_back_3.setTransform(239.95,215.4,1,1,0,0,0,68,17.4);
	this.cta_back_3.alpha = 0;
	this.cta_back_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.cta_back_3).wait(31).to({_off:false},0).to({alpha:0.8008},11,cjs.Ease.cubicInOut).wait(78));

	// area_cta_3
	this.area_cta_3 = new lib.button();
	this.area_cta_3.name = "area_cta_3";
	this.area_cta_3.setTransform(73.15,216.3,1.36,0.35,0,0,0,36.9,50.1);
	this.area_cta_3._off = true;
	new cjs.ButtonHelper(this.area_cta_3, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_cta_3).wait(31).to({_off:false},0).wait(89));

	// cta_3
	this.cta_3 = new lib.cta_in_out();
	this.cta_3.name = "cta_3";
	this.cta_3.setTransform(91,216.4,1,1,0,0,0,68,17.4);
	this.cta_3.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.cta_3).wait(19).to({scaleX:0.57,scaleY:0.57,y:216.35},0).to({scaleX:1,scaleY:1,y:216.4,alpha:1},12,cjs.Ease.cubicInOut).wait(89));

	// heart
	this.instance_3 = new lib.heart("synched",0);
	this.instance_3.setTransform(263.5,68.85,0.2812,0.281,0,0,0,44.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// ads
	this.instance_4 = new lib.ads("synched",0);
	this.instance_4.setTransform(47.3,26.05,1,1,0,0,0,26.3,8.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// ozon_bank_logo
	this.instance_5 = new lib.ozon_bank_logo("synched",0);
	this.instance_5.setTransform(106.95,66.95,0.2771,0.2769,0,0,0,302.9,46.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// creative_1
	this.instance_6 = new lib.creative_3();
	this.instance_6.setTransform(147.55,348.25,1.01,1.01,0,0,0,308.6,262.7);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).to({regX:308.7,scaleX:0.41,scaleY:0.41,x:147.5},18,cjs.Ease.quintOut).to({regX:308.6,scaleX:0.37,scaleY:0.37,x:147.55},100).wait(1));

	// legal_creative_1
	this.instance_7 = new lib.legal_creative_3("synched",0);
	this.instance_7.setTransform(148,499.3,1,1,0,0,0,128,37.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(120));

	// ozon_bank
	this.instance_8 = new lib.ozon_bank("synched",0);
	this.instance_8.setTransform(71,448.2,1,1,0,0,0,50.5,7.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

	// age
	this.instance_9 = new lib.age("synched",0);
	this.instance_9.setTransform(263.3,448.25,1,1,0,0,0,15,12.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(120));

	// bottom_gradient_3
	this.instance_10 = new lib.bottom_gradient_3("synched",0);
	this.instance_10.setTransform(150,511.95,1,1,0,0,0,150,88);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(120));

	// gradient_1
	this.instance_11 = new lib.gradient_3("synched",0);
	this.instance_11.setTransform(150,300,1,1,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-164.1,0,623.1,613.2);


(lib.result_creative_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(119).call(this.frame_119).wait(1));

	// tag_2_3
	this.instance = new lib.tag_2_3();
	this.instance.setTransform(149.9,184.45,1,1,0,0,0,76.3,23.2);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).to({x:97.95,alpha:1},14,cjs.Ease.cubicInOut).wait(101));

	// tag_2_2
	this.instance_1 = new lib.tag_2_2();
	this.instance_1.setTransform(192.45,148.2,1,1,0,0,0,118.5,23.2);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(3).to({_off:false},0).to({x:140.5,alpha:1},14,cjs.Ease.cubicInOut).wait(103));

	// tag_2_1
	this.instance_2 = new lib.tag_2_1();
	this.instance_2.setTransform(168.15,110.4,1,1,0,0,0,94.2,23.2);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({x:116.2,alpha:1},14,cjs.Ease.cubicInOut).wait(105));

	// area_cta_back_2
	this.area_cta_back_2 = new lib.button();
	this.area_cta_back_2.name = "area_cta_back_2";
	this.area_cta_back_2.setTransform(204.05,236.8,0.87,0.35,0,0,0,36.9,50.1);
	this.area_cta_back_2._off = true;
	new cjs.ButtonHelper(this.area_cta_back_2, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_cta_back_2).wait(46).to({_off:false},0).wait(74));

	// cta_back_2
	this.cta_back_2 = new lib.cta_in_out_back();
	this.cta_back_2.name = "cta_back_2";
	this.cta_back_2.setTransform(239.95,236.9,1,1,0,0,0,68,17.4);
	this.cta_back_2.alpha = 0;
	this.cta_back_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.cta_back_2).wait(34).to({_off:false},0).to({alpha:0.8008},12,cjs.Ease.cubicInOut).wait(74));

	// area_cta_2
	this.area_cta_2 = new lib.button();
	this.area_cta_2.name = "area_cta_2";
	this.area_cta_2.setTransform(73.15,236.3,1.36,0.35,0,0,0,36.9,50.1);
	this.area_cta_2._off = true;
	new cjs.ButtonHelper(this.area_cta_2, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_cta_2).wait(34).to({_off:false},0).wait(86));

	// cta_2
	this.cta_2 = new lib.cta_in_out();
	this.cta_2.name = "cta_2";
	this.cta_2.setTransform(91,236.4,1,1,0,0,0,68,17.4);
	this.cta_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.cta_2).wait(19).to({y:257.4},0).to({y:236.4,alpha:1},15,cjs.Ease.cubicInOut).wait(86));

	// heart
	this.instance_3 = new lib.heart("synched",0);
	this.instance_3.setTransform(263.5,68.85,0.2812,0.281,0,0,0,44.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// ads
	this.instance_4 = new lib.ads("synched",0);
	this.instance_4.setTransform(47.3,26.05,1,1,0,0,0,26.3,8.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// ozon_bank_logo
	this.instance_5 = new lib.ozon_bank_logo("synched",0);
	this.instance_5.setTransform(106.95,66.95,0.2771,0.2769,0,0,0,302.9,46.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// legal_creative_1
	this.instance_6 = new lib.legal_creative_1("synched",0);
	this.instance_6.setTransform(148,541.3,1,1,0,0,0,128,37.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// ozon_bank
	this.instance_7 = new lib.ozon_bank("synched",0);
	this.instance_7.setTransform(71,490.2,1,1,0,0,0,50.5,7.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(120));

	// age
	this.instance_8 = new lib.age("synched",0);
	this.instance_8.setTransform(263.3,490.25,1,1,0,0,0,15,12.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

	// bottom_gradient_3
	this.instance_9 = new lib.bottom_gradient_3("synched",0);
	this.instance_9.setTransform(150,511.95,1,1,0,0,0,150,88);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(120));

	// creative_1
	this.instance_10 = new lib.creative_2();
	this.instance_10.setTransform(193.35,770.45,0.46,0.46,0,0,0,345.8,351.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({y:419.45},51,cjs.Ease.quintOut).wait(69));

	// gradient_1
	this.instance_11 = new lib.gradient_2("synched",0);
	this.instance_11.setTransform(150,300,1,1,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,311,931.7);


(lib.result_creative_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"in":1};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(119).call(this.frame_119).wait(1));

	// tag_1_3
	this.instance = new lib.tag_1_3();
	this.instance.setTransform(129,211.05,1,1,0,0,0,109.5,24.4);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).to({y:200.05,alpha:1},14,cjs.Ease.cubicInOut).wait(101));

	// tag_1_2
	this.instance_1 = new lib.tag_1_2();
	this.instance_1.setTransform(100.35,171.4,1,1,0,0,0,80.6,24.4);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(3).to({_off:false},0).to({y:160.4,alpha:1},14,cjs.Ease.cubicInOut).wait(103));

	// tag_1_1
	this.instance_2 = new lib.tag_1_1();
	this.instance_2.setTransform(139.45,131.75,1,1,0,0,0,119.5,24.4);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({y:120.75,alpha:1},14,cjs.Ease.cubicInOut).wait(105));

	// area_cta_back_1
	this.area_cta_back_1 = new lib.button();
	this.area_cta_back_1.name = "area_cta_back_1";
	this.area_cta_back_1.setTransform(204.05,248.3,0.87,0.35,0,0,0,36.9,50.1);
	this.area_cta_back_1._off = true;
	new cjs.ButtonHelper(this.area_cta_back_1, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_cta_back_1).wait(39).to({_off:false},0).wait(81));

	// cta_back_1
	this.cta_back_1 = new lib.cta_in_out_back();
	this.cta_back_1.name = "cta_back_1";
	this.cta_back_1.setTransform(239.95,248.4,1,1,0,0,0,68,17.4);
	this.cta_back_1.alpha = 0;
	this.cta_back_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.cta_back_1).wait(29).to({_off:false},0).to({alpha:0.8008},10,cjs.Ease.cubicInOut).wait(81));

	// area_cta_1
	this.area_cta_1 = new lib.button();
	this.area_cta_1.name = "area_cta_1";
	this.area_cta_1.setTransform(73.15,248.3,1.36,0.35,0,0,0,36.9,50.1);
	this.area_cta_1._off = true;
	new cjs.ButtonHelper(this.area_cta_1, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_cta_1).wait(29).to({_off:false},0).wait(91));

	// cta_1
	this.cta_1 = new lib.cta_in_out();
	this.cta_1.name = "cta_1";
	this.cta_1.setTransform(91,248.4,1,1,0,0,0,68,17.4);
	this.cta_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.cta_1).wait(19).to({scaleX:0.81,scaleY:0.81},0).to({scaleX:1,scaleY:1,alpha:1},10).wait(91));

	// creative_1
	this.instance_3 = new lib.creative_1();
	this.instance_3.setTransform(150.7,387.2,1.46,1.46,0,0,0,311.5,236.2);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({regX:311.6,scaleX:0.46,scaleY:0.46,x:150.75,y:387.15},28,cjs.Ease.quintOut).to({regX:311.7,scaleX:0.43,scaleY:0.43,x:150.7},90).wait(1));

	// heart
	this.instance_4 = new lib.heart("synched",0);
	this.instance_4.setTransform(263.5,68.85,0.2812,0.281,0,0,0,44.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// ads
	this.instance_5 = new lib.ads("synched",0);
	this.instance_5.setTransform(47.3,26.05,1,1,0,0,0,26.3,8.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// ozon_bank_logo
	this.instance_6 = new lib.ozon_bank_logo("synched",0);
	this.instance_6.setTransform(106.95,66.95,0.2771,0.2769,0,0,0,302.9,46.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// legal_creative_1
	this.instance_7 = new lib.legal_creative_1("synched",0);
	this.instance_7.setTransform(148,541.3,1,1,0,0,0,128,37.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(120));

	// ozon_bank
	this.instance_8 = new lib.ozon_bank("synched",0);
	this.instance_8.setTransform(71,490.2,1,1,0,0,0,50.5,7.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

	// age
	this.instance_9 = new lib.age("synched",0);
	this.instance_9.setTransform(263.3,490.25,1,1,0,0,0,15,12.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(120));

	// gradient_1
	this.instance_10 = new lib.gradient_1("synched",0);
	this.instance_10.setTransform(150,300,1,1,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-304.1,0,909.6,731.5);


// stage content:
(lib._300x600_ozon_bank = function(mode,startPosition,loop,reversed) {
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
		var result_1 = this.result_1,
		    result_2 = this.result_2,
		    result_3 = this.result_3,
		    result_4 = this.result_4,
		    area_1 = this.area_1,
		    area_2 = this.area_2,
		    area_3 = this.area_3,
		    area_4 = this.area_4,
		    button_1 = this.button_1,
		    button_2 = this.button_2,
		    button_3 = this.button_3,
		    button_4 = this.button_4,
		    start_icon = this.start_icon;
		
		// CTA области и клипы находятся внутри result клипов
		var area_cta_1 = result_1.area_cta_1,
		    area_cta_2 = result_2.area_cta_2,
		    area_cta_3 = result_3.area_cta_3,
		    area_cta_4 = result_4.area_cta_4,
		    cta_1 = result_1.cta_1,
		    cta_2 = result_2.cta_2,
		    cta_3 = result_3.cta_3,
		    cta_4 = result_4.cta_4;
		
		// Back области и клипы также внутри result клипов
		var area_cta_back_1 = result_1.area_cta_back_1,
		    area_cta_back_2 = result_2.area_cta_back_2,
		    area_cta_back_3 = result_3.area_cta_back_3,
		    area_cta_back_4 = result_4.area_cta_back_4,
		    cta_back_1 = result_1.cta_back_1,
		    cta_back_2 = result_2.cta_back_2,
		    cta_back_3 = result_3.cta_back_3,
		    cta_back_4 = result_4.cta_back_4;
		
		// Ссылки для CTA
		var link_1 = "https://example.com/1",
		    link_2 = "https://example.com/2",
		    link_3 = "https://example.com/3",
		    link_4 = "https://example.com/4";
		
		// Инициализация
		start_icon.gotoAndPlay(1); // Запускаем анимацию start_icon
		
		// Скрываем все по умолчанию
		result_1.visible = false;
		result_2.visible = false;
		result_3.visible = false;
		result_4.visible = false;
		button_1.visible = false; // Скрываем кнопки
		button_2.visible = false;
		button_3.visible = false;
		button_4.visible = false;
		
		// Настраиваем обработчики
		setupAreaEvents(area_1, 1, result_1, button_1);
		setupAreaEvents(area_2, 2, result_2, button_2);
		setupAreaEvents(area_3, 3, result_3, button_3);
		setupAreaEvents(area_4, 4, result_4, button_4);
		
		if (area_cta_1) setupCtaAreaEvents(area_cta_1, 1, cta_1, link_1);
		if (area_cta_2) setupCtaAreaEvents(area_cta_2, 2, cta_2, link_2);
		if (area_cta_3) setupCtaAreaEvents(area_cta_3, 3, cta_3, link_3);
		if (area_cta_4) setupCtaAreaEvents(area_cta_4, 4, cta_4, link_4);
		
		// Настраиваем обработчики для back областей
		if (area_cta_back_1) setupBackAreaEvents(area_cta_back_1, 1, cta_back_1);
		if (area_cta_back_2) setupBackAreaEvents(area_cta_back_2, 2, cta_back_2);
		if (area_cta_back_3) setupBackAreaEvents(area_cta_back_3, 3, cta_back_3);
		if (area_cta_back_4) setupBackAreaEvents(area_cta_back_4, 4, cta_back_4);
		
		function setupAreaEvents(area, number, result, button) {
		    if (!area) return;
		    
		    area.addEventListener("mouseover", function() {
		        // Показываем все кнопки при первом наведении на любую area
		        if (!button_1.visible) {
		            button_1.visible = true;
		            button_2.visible = true;
		            button_3.visible = true;
		            button_4.visible = true;
		        }
		        
		        if (button) button.gotoAndPlay("in");
		        
		        // Скрываем start_icon при первом наведении на любую area
		        if (start_icon && start_icon.visible) {
		            start_icon.gotoAndStop(0);
		            start_icon.visible = false;
		        }
		    });
		    
		    area.addEventListener("mouseout", function() {
		        if (button) button.gotoAndPlay("out");
		    });
		    
		    area.addEventListener("click", function() {
		        result_1.visible = false;
		        result_2.visible = false;
		        result_3.visible = false;
		        result_4.visible = false;
		        
		        result.visible = true;
		        result.gotoAndPlay("in");
		        
		        area_1.visible = false;
		        area_2.visible = false;
		        area_3.visible = false;
		        area_4.visible = false;
		    });
		}
		
		function setupCtaAreaEvents(ctaArea, number, ctaClip, link) {
		    if (!ctaArea) return;
		    
		    ctaArea.addEventListener("mouseover", function() {
		        if (ctaClip) ctaClip.gotoAndPlay("in");
		    });
		    
		    ctaArea.addEventListener("mouseout", function() {
		        if (ctaClip) ctaClip.gotoAndPlay("out");
		    });
		    
		    ctaArea.addEventListener("click", function() {
		        window.open(link, "_blank");
		    });
		}
		
		function setupBackAreaEvents(backArea, number, backClip) {
		    if (!backArea) return;
		    
		    backArea.addEventListener("mouseover", function() {
		        if (backClip) backClip.gotoAndPlay("in");
		    });
		    
		    backArea.addEventListener("mouseout", function() {
		        if (backClip) backClip.gotoAndPlay("out");
		    });
		    
		    backArea.addEventListener("click", function() {
		        // Сбрасываем все результаты в нулевой кадр и скрываем
		        result_1.gotoAndStop(0);
		        result_1.visible = false;
		        result_2.gotoAndStop(0);
		        result_2.visible = false;
		        result_3.gotoAndStop(0);
		        result_3.visible = false;
		        result_4.gotoAndStop(0);
		        result_4.visible = false;
		        
		        // Показываем все основные области area_1 - area_4
		        area_1.visible = true;
		        area_2.visible = true;
		        area_3.visible = true;
		        area_4.visible = true;
		    });
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// area_4
	this.area_4 = new lib.button();
	this.area_4.name = "area_4";
	this.area_4.setTransform(212.1,399.15,1,1,0,0,0,50,50);
	new cjs.ButtonHelper(this.area_4, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_4).wait(1));

	// area_3
	this.area_3 = new lib.button();
	this.area_3.name = "area_3";
	this.area_3.setTransform(83.05,399.15,1,1,0,0,0,50,50);
	new cjs.ButtonHelper(this.area_3, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_3).wait(1));

	// area_2
	this.area_2 = new lib.button();
	this.area_2.name = "area_2";
	this.area_2.setTransform(212.1,258.1,1,1,0,0,0,50,50);
	new cjs.ButtonHelper(this.area_2, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_2).wait(1));

	// area_1
	this.area_1 = new lib.button();
	this.area_1.name = "area_1";
	this.area_1.setTransform(83.05,258.1,1,1,0,0,0,50,50);
	new cjs.ButtonHelper(this.area_1, 0, 1, 2, false, new lib.button(), 3);

	this.timeline.addTween(cjs.Tween.get(this.area_1).wait(1));

	// result_creative_4
	this.result_4 = new lib.result_creative_4();
	this.result_4.name = "result_4";
	this.result_4.setTransform(150,300,1,1,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.result_4).wait(1));

	// result_creative_3
	this.result_3 = new lib.result_creative_3();
	this.result_3.name = "result_3";
	this.result_3.setTransform(156.2,300,1,1,0,0,0,156.2,300);

	this.timeline.addTween(cjs.Tween.get(this.result_3).wait(1));

	// result_creative_2
	this.result_2 = new lib.result_creative_2();
	this.result_2.name = "result_2";
	this.result_2.setTransform(150,300,1,1,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.result_2).wait(1));

	// result_creative_1
	this.result_1 = new lib.result_creative_1();
	this.result_1.name = "result_1";
	this.result_1.setTransform(150,300,1,1,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get(this.result_1).wait(1));

	// start_icon
	this.start_icon = new lib.start_icon();
	this.start_icon.name = "start_icon";
	this.start_icon.setTransform(157.6,324.25,1,1,0,0,0,115.9,115.9);

	this.timeline.addTween(cjs.Tween.get(this.start_icon).wait(1));

	// creative_0
	this.instance = new lib.text_ico_4();
	this.instance.setTransform(245.35,454.75,1,1,0,0,0,67.8,11.3);

	this.instance_1 = new lib.text_ico_3();
	this.instance_1.setTransform(102.2,463.55,1,1,0,0,0,69,20.1);

	this.instance_2 = new lib.text_ico_2();
	this.instance_2.setTransform(98.25,329.75,1,1,0,0,0,52.8,20.1);

	this.instance_3 = new lib.text_ico_1();
	this.instance_3.setTransform(219.6,327.3,1,1,0,0,0,50.3,11.2);

	this.button_4 = new lib.ico_4();
	this.button_4.name = "button_4";
	this.button_4.setTransform(212.85,396,0.59,0.59,0,0,0,73.8,74.7);

	this.button_3 = new lib.ico_3();
	this.button_3.name = "button_3";
	this.button_3.setTransform(86.95,396.1,0.52,0.52,0,0,0,85.9,80.1);

	this.button_2 = new lib.ico_2();
	this.button_2.name = "button_2";
	this.button_2.setTransform(212.8,254.65,0.6,0.6,0,0,0,101.6,77.2);

	this.button_1 = new lib.ico_1();
	this.button_1.name = "button_1";
	this.button_1.setTransform(86.95,257.6,0.57,0.57,0,0,0,79.4,84.5);

	this.instance_4 = new lib.tagline_0();
	this.instance_4.setTransform(136.9,143.75,1,1,0,0,0,117.9,47.7);

	this.instance_5 = new lib.heart("synched",0);
	this.instance_5.setTransform(263.5,68.85,0.2812,0.281,0,0,0,44.5,38.5);

	this.instance_6 = new lib.ads("synched",0);
	this.instance_6.setTransform(47.3,26.05,1,1,0,0,0,26.3,8.8);

	this.instance_7 = new lib.ozon_bank_logo("synched",0);
	this.instance_7.setTransform(106.95,66.95,0.2771,0.2769,0,0,0,302.9,46.6);

	this.instance_8 = new lib.legal_creative_4("synched",0);
	this.instance_8.setTransform(148,553.3,1,1,0,0,0,128,37.9);

	this.instance_9 = new lib.ozon_bank("synched",0);
	this.instance_9.setTransform(71,502.2,1,1,0,0,0,50.5,7.8);

	this.instance_10 = new lib.age("synched",0);
	this.instance_10.setTransform(263.3,502.25,1,1,0,0,0,15,12.5);

	this.instance_11 = new lib.gradient_0();
	this.instance_11.setTransform(150,300,1,1,0,0,0,150,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.button_1},{t:this.button_2},{t:this.button_3},{t:this.button_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-1543,300,1853.3,631.7);
// library properties:
lib.properties = {
	id: '17E7177170D2104EAB697643652CB5DE',
	width: 300,
	height: 600,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"index_atlas_P_1.png", id:"index_atlas_P_1"}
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