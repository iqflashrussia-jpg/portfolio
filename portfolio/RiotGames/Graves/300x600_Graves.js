(function (lib, img, cjs, ss, an) {

var p; // shortcut to reference prototypes
lib.ssMetadata = [];


// symbols:



(lib.bg = function() {
	this.initialize(img.bg);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,680,600);


(lib.new_Graves = function() {
	this.initialize(img.new_Graves);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,719,471);


(lib.rnd_lt = function() {
	this.initialize(img.rnd_lt);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,200,200);


(lib.smoke = function() {
	this.initialize(img.smoke);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,113,105);


(lib.vsp = function() {
	this.initialize(img.vsp);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,325,265);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop));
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


(lib.txt_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F9C7").s().p("AggAnIABgSQADAHAIAAQAHAAAFgIIABgCIgXgtQgHgMgFgBIAgAAQgEABAAAEQAAADACADIAPAeIAPgeIACgGQAAgDgFgCIAcAAQgFABgGANIgaAvQgKAUgQAAQgHAAgFgCg");
	this.shape.setTransform(105.6,0,3,3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F9C7").s().p("AgeAoQAHAAAAgNIAAg0QAAgIgDgDQgDgDgCAAIAkAAQANAAAHAHQAHAHAAAKQAAALgIAHQgIAHgOAAQgFABgEgCIAAASQAAAKAHADgAgHgBIAIABQANAAAAgOQAAgGgEgEQgEgEgGAAIgHAAg");
	this.shape_1.setTransform(81.9,-0.3,3,3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3F9C7").s().p("AgZAoQAGgCAAgLIAAg1QAAgKgHgDIA1AAIAAAVQgDgKgMAAIgOAAIAAA3QAAALAFACg");
	this.shape_2.setTransform(62.3,-0.3,3,3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F9C7").s().p("AALAoQAHgCAAgLIAAgmIgiAoQAAAJAGACIgdAAQAGgDAAgKIAAg1QAAgLgHgCIAeAAQgBAAAAAAQAAAAgBABQAAAAgBAAQAAABgBABQgCADAAAHIAAAmIAigoQAAgJgHgCIAeAAQgBAAAAAAQAAAAgBABQAAAAgBAAQAAABgBABQgCADAAAHIAAA1QAAALAGACg");
	this.shape_3.setTransform(39.9,-0.3,3,3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F3F9C7").s().p("AgeAoQAGgBAAgNIAAg0QAAgLgGgCIAdAAQgGACAAALIAAARIAKAAQAOAAAIAHQAGAGAAAKQAAALgHAIQgIAHgOAAgAgHAdIAHAAQAOAAAAgOQAAgOgOAAIgHAAg");
	this.shape_4.setTransform(8.3,-0.3,3,3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F3F9C7").s().p("AgNAoQAFgDAAgKIAAg3IgOAAQgFAAgDADIgFAIIACgWIBDAAIACAWQgEgLgKAAIgNAAIAAA3QAAAKAGADg");
	this.shape_5.setTransform(-13.8,-0.3,3,3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F3F9C7").s().p("AAMAoQAEgCAAgEIgEgNIgeAAIgCAHIgBAGQAAAEAFACIgbAAQAGgDAFgMIAZhAIANAAIAbBAQAEAMAHADgAgOAKIAWAAIgKgcg");
	this.shape_6.setTransform(-33.9,-0.3,3,3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F3F9C7").s().p("AAGAoQAHgBAAgMIAAgTQgJADgIAAQgZAAAAgaIAAgMQAAgKgGgCIAcAAQgGACAAAKIAAAMQAAAPANAAQAGAAAHgCIAAgVQAAgPgGgBIAdAAQgGACAAALIAAAyQAAAPAGABg");
	this.shape_7.setTransform(-59.3,-0.3,3,3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F9C7").s().p("AAMAoQAFgCgBgEIgEgNIgeAAIgEANQAAAEAGACIgbAAQAGgDAFgMIAZhAIANAAIAbBAQAEAMAHADgAgNAKIAVAAIgLgcg");
	this.shape_8.setTransform(-79.4,-0.3,3,3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3F9C7").s().p("AALAoQAGgDAAgKIAAgWIghAAIAAAWQAAAKAGADIgeAAQAGgBAAgMIAAg1QAAgHgCgDQgBgBAAgBQgBAAAAAAQgBgBAAAAQAAAAgBAAIAeAAQgBAAAAAAQAAAAgBABQAAAAgBAAQAAABAAABQgDADAAAHIAAAVIAhAAIAAgVQAAgNgGAAIAdAAQgGAAAAANIAAA1QAAAKAHADg");
	this.shape_9.setTransform(-106.2,-0.3,3,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_4, new cjs.Rectangle(-118.4,-12.3,236.9,24.8), null);


(lib.txt_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F9C7").s().p("AAMAzQAFgCABgLIAAgmIgiAoQAAAKAGABIgeAAQAHgCAAgLIAAg0QAAgKgHgDIAeAAQgGAAAAANIAAAlIAignQgBgJgFgCIAcAAQAAAAAAAAQgBAAAAAAQgBAAAAABQgBAAAAABQgDAEAAAHIAAA0QABAKAFADgAgTgwIAMgDQAAALAIAAQAHAAABgLIALADQgDAPgRAAQgQAAgDgPg");
	this.shape.setTransform(139.8,-0.3,3,3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F9C7").s().p("AgdAeQgKgLAAgSQAAgRALgMQAMgNARAAQASAAALAMQAKALAAASQAAARgLAMQgMANgRAAQgSAAgLgMgAgQgVQgGAHAAANQAAANAHAJQAGAJAKAAQAKAAAGgIQAGgHAAgNQAAgNgGgIQgHgJgLAAQgJAAgGAHg");
	this.shape_1.setTransform(113,3,3,3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3F9C7").s().p("AgfAoQAHgCAAgMIAAg0QAAgLgHgCIA6AAIAAAVQgDgKgLAAIgVAAIAAAVIAMAAQAOAAAHAGQAHAGAAAJQAAALgIAHQgHAIgOAAgAgIAdIAJAAQAOAAgBgOQAAgNgOAAIgIAAg");
	this.shape_2.setTransform(88.5,3.1,3,3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F9C7").s().p("AgfAoQAFgCABgMIAAgzQgBgHgDgFQAAAAAAgBQgBAAAAAAQgBgBAAAAQgBAAAAAAIAnAAQALAAAGAGQAGAGAAAHQAAAHgEAFQgEAFgHACQAJABAFAFQAFAGgBAIQAAAIgFAGQgHAHgLAAgAgJAdIAMAAQANAAgBgMQABgNgOAAIgLAAgAgJgFIAKAAQALgBAAgMQAAgKgLAAIgKAAg");
	this.shape_3.setTransform(58.5,3.1,3,3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F3F9C7").s().p("AgeAoQAGgCAAgMIAAg0QAAgLgGgCIAdAAQgHACAAALIAAARIALAAQAOAAAIAHQAGAFAAALQAAALgIAHQgIAIgNAAgAgIAdIAIAAQAOAAAAgOQAAgOgOAAIgIAAg");
	this.shape_4.setTransform(29,3.1,3,3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F3F9C7").s().p("AgOAoQAGgDAAgLIAAg2IgOAAQgGAAgDADIgEAHIACgVIBDAAIACAVIgEgHQgEgDgHAAIgNAAIAAA2QABALAFADg");
	this.shape_5.setTransform(6.9,3.1,3,3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F3F9C7").s().p("AALAoQAHgCAAgMIAAgmIgiApQAAAJAGACIgdAAQAGgDAAgLIAAgzQAAgMgHgCIAeAAQgBAAAAAAQAAAAgBABQAAAAgBAAQAAABgBAAQgCAEAAAIIAAAlIAigoQAAgJgHgCIAeAAQgGAAAAAOIAAAzQAAAMAGACg");
	this.shape_6.setTransform(-18.3,3.1,3,3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F3F9C7").s().p("AAKAoQAGgCAAgMIAAg2IgfAAIAAA2QAAAMAGACIgdAAQAGgCAAgMIAAgzQAAgMgHgCIBOAAQgFADAAALIAAAzQAAAMAFACg");
	this.shape_7.setTransform(-44.6,3.1,3,3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F9C7").s().p("AggAnIABgSQAEAHAHAAQAHAAAGgIIABgCIgZgtQgFgMgGgBIAhAAQgEABgBAEIACAGIAPAeIAQgeIABgGQAAgDgFgCIAcAAQgEABgHANIgaAvQgJAUgRAAQgHAAgFgCg");
	this.shape_8.setTransform(-70.5,3.5,3,3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3F9C7").s().p("AgOAoQAGgDAAgLIAAg2IgPAAQgFAAgDADIgEAHIACgVIBDAAIACAVIgEgHQgFgDgGAAIgNAAIAAA2QABAMAGACg");
	this.shape_9.setTransform(-95.3,3.1,3,3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F3F9C7").s().p("AgWAdQgKgLAAgQQAAgRALgMQAMgOATAAQAMAAAKAFIAAAXQgHgQgQAAQgKAAgHAJQgGAIAAAMQAAAMAGAJQAHAIAKAAQAPAAAJgMIAAAOQgJALgRAAQgSAAgLgNg");
	this.shape_10.setTransform(-118.5,3,3,3);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F3F9C7").s().p("AggAoQAHgDAAgLIAAgzQAAgHgDgFQgBAAAAgBQgBAAAAAAQgBgBAAAAQgBAAgBAAIAoAAQALAAAHAGQAFAGAAAHQAAAHgEAFQgEAFgGACQAIABAFAFQAFAGAAAIQgBAIgFAGQgHAHgLAAgAgIAdIAKAAQAOAAAAgMQAAgNgPAAIgJAAgAgIgFIAJAAQALgBAAgMQAAgKgLAAIgJAAg");
	this.shape_11.setTransform(-141.8,3.1,3,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_3, new cjs.Rectangle(-151.8,-15.8,303.8,31.7), null);


(lib.txt_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F9C7").s().p("AgOAoQAGgDAAgLIAAg2IgOAAQgGAAgDADIgEAHIACgVIBDAAIACAVQgEgKgLAAIgMAAIAAA2QAAALAGADg");
	this.shape.setTransform(145.1,0.1,3,3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F9C7").s().p("AALAoQAGgCAAgMIAAgVIghAAIAAAVQAAALAGADIgeAAQAHgDAAgLIAAgzQAAgIgDgEQgBAAAAgBQAAAAgBAAQAAgBgBAAQAAAAgBAAIAeAAQgGAAAAAOIAAAUIAhAAIAAgUQAAgOgGAAIAeAAQgGAAAAAOIAAAzQAAALAGADg");
	this.shape_1.setTransform(120,0.1,3,3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3F9C7").s().p("AgcAoQAHgDAAgMIAAgyQAAgIgDgEQgDgCgCAAIA2AAIAAAVQgEgKgLAAIgOAAIAAAXIAMAAQAGAAAEgEIAAASQAAgEgKAAIgMAAIAAAYIAPAAQAIAAAEgDQADgCAEgHIgEAXg");
	this.shape_2.setTransform(96.9,0.1,3,3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F9C7").s().p("AALAoQAHgCAAgMIAAgmIgiApQAAAJAGACIgeAAQAHgCgBgMIAAgzQABgLgHgDIAeAAQgGAAAAAOIAAAlIAigoQAAgIgHgDIAdAAQAAAAAAAAQgBAAAAABQgBAAAAAAQgBABAAAAQgDAEABAIIAAAzQAAALAFADg");
	this.shape_3.setTransform(73.6,0.1,3,3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F3F9C7").s().p("AALAoIADgBQACgBAAgEIgCgGIgQgpIgQAqIgBAFQAAADAEADIgbAAQAGgCAFgOIAZg/IAMAAIAaBAQAFAMAGADg");
	this.shape_4.setTransform(47.2,0.1,3,3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F3F9C7").s().p("AANAoIgcglIAAAXQAAALAGADIgeAAQAGgDABgLIAAgzQAAgIgDgEQgBAAAAgBQgBAAAAAAQgBgBAAAAQAAAAgBAAIAeAAQgGAAAAAOIAAAWIASgWQAHgHAAgEQAAgBAAAAQAAgBgBAAQAAgBgBAAQAAAAgBAAIAgAAQgIACgLAMIgUAWIAXAcQAIALAJAEg");
	this.shape_5.setTransform(22.8,0.1,3,3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F3F9C7").s().p("AgeAoQAGgCAAgMIAAg0QAAgLgGgCIAdAAQgGACAAALIAAARIAKAAQAOAAAIAHQAGAFAAALQAAALgHAHQgIAIgOAAgAgHAdIAHAAQAOAAAAgOQAAgOgOAAIgHAAg");
	this.shape_6.setTransform(-8.7,0.1,3,3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F3F9C7").s().p("AgNAoQAFgDAAgLIAAg2IgOAAQgFAAgDADIgFAHIACgVIBDAAIACAVQgEgKgKAAIgNAAIAAA2QAAALAGADg");
	this.shape_7.setTransform(-30.8,0.1,3,3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F9C7").s().p("AAMAoQAEgCAAgEIgEgNIgeAAIgCAIIgBAEQAAAFAFACIgbAAQAGgDAFgNIAZg/IANAAIAbBAQAEAMAHADgAgOALIAWAAIgKgdg");
	this.shape_8.setTransform(-50.8,0.1,3,3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3F9C7").s().p("AAGAoQAHgCAAgLIAAgUQgJAEgIAAQgZAAAAgZIAAgNQAAgKgGgCIAcAAQgGACAAAKIAAAMQAAAPANAAQAGAAAHgCIAAgUQAAgPgGgCIAdAAQgGACAAAMIAAAwQAAAPAGACg");
	this.shape_9.setTransform(-76.2,0.1,3,3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F3F9C7").s().p("AAMAoQAFgCgBgEIgEgNIgeAAIgEAMQAAAFAGACIgbAAQAGgDAFgNIAZg/IANAAIAbBAQAEAMAHADgAgNALIAVAAIgLgdg");
	this.shape_10.setTransform(-96.3,0.1,3,3);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F3F9C7").s().p("AANAoIgcglIAAAXQAAALAGADIgeAAQAHgDAAgLIAAgzQAAgIgDgEQgBAAAAgBQAAAAgBAAQAAgBgBAAQAAAAgBAAIAeAAQgGAAAAAOIAAAWIATgWQAGgHAAgEQAAgBAAAAQAAgBAAAAQgBgBAAAAQgBAAAAAAIAfAAQgGAAgNAOIgUAWIAXAcQAIALAJAEg");
	this.shape_11.setTransform(-121.2,0.1,3,3);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F3F9C7").s().p("AgWAdQgKgLAAgQQAAgRALgMQAMgOATAAQANAAAJAFIAAAXQgGgQgRAAQgJAAgHAJQgHAIAAAMQAAAMAGAJQAHAIAKAAQAPAAAJgMIAAAOQgJALgRAAQgSAAgLgNg");
	this.shape_12.setTransform(-145.8,0,3,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_2, new cjs.Rectangle(-155.7,-12.5,311.6,25.1), null);


(lib.txt_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F9C7").s().p("AAGAoQAHgCAAgMIAAgSIgDAAQgHAAgDAIIgLAYIgYAAQAHgCADgHIAJgQQAEgHAEgCQgTgEAAgRQAAgKAHgGQAIgIANAAIAjAAQgIACAAAMIAAAzQABALAFADgAgHgYQgDADAAAGQAAAFADAEQAFAFAGAAIAJAAIAAgbIgJAAQgGAAgFAEg");
	this.shape.setTransform(192.6,0.1,3,3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F9C7").s().p("AgWAdQgKgLAAgQQAAgRALgMQAMgOATAAQAMAAAKAFIAAAXQgGgQgRAAQgKAAgHAJQgGAIAAAMQAAAMAGAJQAHAIAKAAQAPAAAJgMIAAAOQgJALgRAAQgSAAgLgNg");
	this.shape_1.setTransform(170.2,0,3,3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3F9C7").s().p("AgeAoQAGgCAAgMIAAg0QAAgMgGgBIAdAAQgHABAAAMIAAARIALAAQAOAAAIAHQAGAFAAALQAAALgIAIQgIAHgNAAgAgIAdIAIAAQAOAAAAgOQAAgOgOAAIgIAAg");
	this.shape_2.setTransform(148.1,0.1,3,3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F9C7").s().p("AgOAoQAGgDAAgLIAAg2IgOAAQgGAAgDADIgEAHIACgVIBDAAIACAVIgFgHQgDgDgHAAIgNAAIAAA2QABALAFADg");
	this.shape_3.setTransform(126,0.1,3,3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F3F9C7").s().p("AAMAoQAEgCAAgEIgEgNIgdAAIgEANQAAADAFADIgbAAQAGgCAFgNIAZhAIAOAAIAaBAQAEAMAHADgAgNAKIAVAAIgKgcg");
	this.shape_4.setTransform(105.8,0.1,3,3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F3F9C7").s().p("AggAoQAGgDAAgLIAAgzQAAgOgHAAIAoAAQALAAAGAGQAGAFAAAJQAAAOgOAEQAIABAFAGQAFAFAAAHQAAAJgGAGQgHAHgMAAgAgJAdIAMAAQANAAAAgMQAAgNgPAAIgKAAgAgJgGIAKAAQALAAAAgMQAAgKgLAAIgKAAg");
	this.shape_5.setTransform(80.7,0.1,3,3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F3F9C7").s().p("AgdAeQgKgLAAgSQAAgRALgMQAMgNASAAQARAAALAMQAKALAAASQAAARgLAMQgMANgRAAQgSAAgLgMgAgPgVQgHAHAAANQAAANAHAJQAGAJALAAQAJAAAGgIQAGgHAAgNQAAgNgGgIQgHgJgKAAQgKAAgFAHg");
	this.shape_6.setTransform(55.9,0,3,3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F3F9C7").s().p("AgdAoQAFgBAAgNIAAgzQAAgIgDgEQAAAAAAgBQgBAAAAAAQgBgBAAAAQgBAAAAAAIAjAAQAMAAAIAIQAGAHABAJQAAAMgIAGQgIAIgOgBIgKgBIAAARQAAALAHADgAgIgBIAIABQAOAAAAgOQAAgOgOAAIgIAAg");
	this.shape_7.setTransform(32,0.1,3,3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F9C7").s().p("AALAoQAGgCAAgMIAAglIghAoQAAAJAGACIgdAAQAGgDAAgLIAAg0QAAgLgHgCIAeAAQgBAAAAAAQAAAAgBABQAAAAgBAAQAAABgBAAQgCAEAAAHIAAAmIAhgoQAAgJgGgCIAeAAQgGAAAAANIAAA0QAAAMAGACg");
	this.shape_8.setTransform(7.9,0.1,3,3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3F9C7").s().p("AgeAoQAHAAAAgOIAAgzQAAgIgDgEQgDgCgCAAIAkAAQANAAAHAIQAHAHAAAJQAAALgIAHQgIAIgOgBQgFAAgEgBIAAARQAAALAHADgAgHgBIAIABQANAAAAgOQAAgGgEgEQgEgEgGAAIgHAAg");
	this.shape_9.setTransform(-15.8,0.1,3,3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F3F9C7").s().p("AgNAoQAFgDAAgLIAAg2IgOAAQgIAAgFAKIACgVIBEAAIABAVQgEgKgKAAIgNAAIAAA2QAAALAGADg");
	this.shape_10.setTransform(-38.2,0.1,3,3);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F3F9C7").s().p("AgWAdQgKgLAAgQQAAgRALgMQAMgOATAAQAMAAAKAFIAAAXQgGgQgRAAQgJAAgHAJQgHAIAAAMQAAAMAGAJQAHAIAKAAQAPAAAJgMIAAAOQgJALgRAAQgSAAgLgNg");
	this.shape_11.setTransform(-61.4,0,3,3);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F3F9C7").s().p("AAMAoQAFgDAAgLIAAglIghAoQAAAJAFACIgcAAQAFgCABgMIAAg0QgBgKgFgDIAdAAQgGAAAAANIAAAmIAhgoQAAgIgFgDIAdAAQgBAAAAAAQgBAAAAABQgBAAAAAAQgBABAAAAQgCAEgBAHIAAA0QAAALAHADg");
	this.shape_12.setTransform(-86.2,0.1,3,3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F3F9C7").s().p("AgZAoQAGgCAAgMIAAg0QAAgLgHgCIA1AAIAAAVQgDgKgMAAIgOAAIAAA3QAAALAFACg");
	this.shape_13.setTransform(-108.5,0.1,3,3);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F3F9C7").s().p("AgcAoQAGgDAAgLIAAg0QAAgHgCgEQgDgCgCAAIA1AAIAAAVQgDgKgLAAIgOAAIAAAXIAMAAQAJAAABgEIAAASQgBgEgJAAIgMAAIAAAYIAPAAQAHAAAFgDQADgCAEgHIgEAXg");
	this.shape_14.setTransform(-127.2,0.1,3,3);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F3F9C7").s().p("AgeAoQAGAAAAgOIAAgzQAAgOgGAAIAjAAQAMAAAHAIQAHAHAAAJQAAAMgHAGQgIAIgOgBQgFAAgEgBIAAARQAAAMAHACgAgHgBIAIABQANAAAAgOQAAgOgOAAIgHAAg");
	this.shape_15.setTransform(-147.6,0.1,3,3);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F3F9C7").s().p("AAMAoQAEgCAAgEIgEgNIgeAAIgCAHIgBAGQAAADAFADIgbAAQAGgDAFgMIAZhAIANAAIAbBAQAEAMAHADgAgOAKIAWAAIgKgcg");
	this.shape_16.setTransform(-171.7,0.1,3,3);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#F3F9C7").s().p("AgbAkIAAgWQAGAQASAAQAOAAAAgMQAAgNgZAAIAAgKIAIAAQAQAAAAgNQAAgLgMAAQgQAAgGAQIAAgXQALgFANAAQALAAAIAFQAIAGAAAJQAAARgRAEQASADAAAPQAAALgIAGQgIAHgNAAQgRAAgJgGg");
	this.shape_17.setTransform(-194.9,0,3,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_1, new cjs.Rectangle(-203.4,-12.5,406.8,25.1), null);


(lib.smn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.smoke();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.smn, new cjs.Rectangle(0,0,113,105), null);


(lib.shape_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FAA62C").s().p("EAhDAMMQEcj5ELlOIAAGBQhiBnhjBfgAIeMMQD2h8D1jEQJnnpDNruIMtAAIAANyQkzGJlWEcgACgMMQD2j6CnktQBAhxAshqIAfhTQBDi2AjlfIAMitIIeAAQg4GhisEnQjKFVnNFRQiCBfh2BKgAuZMMQg6gcguggQA3grBAhAQB/iAAvhrIBHAOQBcAPBjABQE7AFENh7QEPh6CXhqIBhhSIgxBgQg+B4hJB0QizEei7C2gEgnBAMMQgzgtgwgsIhFhGQD4mhGGkrQB7hfB6hIIBig0ICjCmQgbEvBXDYQAdBECBDEQAqBACKBRg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.shape_btn, new cjs.Rectangle(-266.6,-78,533.3,156), null);


(lib.rndlt = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.rnd_lt();
	this.instance.parent = this;
	this.instance.setTransform(-100,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.rndlt, new cjs.Rectangle(-100,-100,200,200), null);


(lib.rnd_n = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rnd_lt();
	this.instance.parent = this;
	this.instance.setTransform(-9,-49,0.091,0.494);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.rnd_n, new cjs.Rectangle(-9,-49,18.2,98.8), null);


(lib.riot_logo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EB462A").s().p("A0PYuQgQjbgLgXIggikQgiimgIgNQgKgmAAg6QAAh0A2hgIBZjAQBajCAHgEQgPhpgphnQhTjPiGADIgtgDQg5gBg5AHQi2AZhyBqQAwgHAzgGQBkgMAIAFIAXCTQAZCcAQAqQAVA8A8CKQBACVALAJIhqBDQhwBEgeAFQgVAEgxAFQgmADgMAFQhBAbg9AyIixCKQjACThLAqQh1jxgYg/QgOglgjh5Igih2QA7gOBBgTQCDgmAjgaQASgMAUgUQAqgnARghIBVAIIACCbQANguAKhLQATiVgWiRQgThigXhoQgtjNgPgbQAZhrAXh6QAuj1gJhPQgKhcgehZQgchTg8iAQAsgXA1glQBrhKAthEIglAYQgwAeg4AZQi0BSi+AMIgblAQA1ANBsgdQDYg7EQjSIA8B8QBDCdAnCnQBEgiBXgmQCthMBegRICChyQADAAAEADQBFAoBOA2QCdBqAyBCQA1BBAQAXQAXAhA0BVQA8BkANAiQAKAcgHAfIgVA9QgZBEgTAoQgDAGAIAFQAhAeArAiQBVBEAyARQASAKAmAFQBOAMBqgTICqgiQAzg8BBhGQCEiLBLgvQBfg7AegLQApgPCUgaQCigdA1gZQA9geAMhBQALg4gYiKIgah/IFJgmIALAEQBzAsCEAtQEIBbBWAEQBIAIAnADQBFAFAxgOQCKgnBIjVIE0icIAoBMQAsBbATBGIAKB9QAKCcgECaIg2gDQhEgChDAGQjWAUh9BgQgFgggOgkQgbhJgpgWIAgBnQAiCNAMC9IhVCcQhaCqgYBLQg1ClgFBcQgKDDB1CzQgdg3gUi8IAAgBIHIIkIAWDZQAkEVBGExQkxACgWgCIn0hPIgFgBQgFAAgGADQkjB2gSAAIg3gEQhAgFgtgIQASjnAPj8QAfn5gLhqIgtA2Qg8BEhIBFQjoDfkQCcQiFhFiNiNQkakZgqllQgGgngBhJQgCiVAVivIhdgQIgPAvQgRA7gLA9QgkDBAnCJIBDDeQBGDpAOA5QAUBMAEBiQAEBwgUBPIoejoIAokpQAokqgDgDQAGgggBgoQgChNgjgiIgNgTQgRgXgXgQIANhZIB/B6QgEgLgKgTQgTgngYgkQhNhzhigrIAahgQAahhgBgGIithLIgrA+Qg5BLhKA/QjsDJk1AHQBaAXB/gNQD+gZC3iwIB2CoQB2CpAAACQAAACAXAtQAVA6gPBBIg7HTQgNBtAHB2QALCyA+AlIAFimIIIDVIjUH6IiDglQiKgiglAJQgtAMgtAaQg5Ahk8DJIjxACQgGhpgJhugAFOgHQBVByCMAOQBmAKBsg+QBrg9A/hoQBFhxgLh6QgMiLhzh5QAZAFAhAMQBEAYAxAgIgLgVQgQgZgYgXQhQhKiNgSIhAgJQhKgHgzAKQhVARgkASQhGAjhPBhQhUBngXBQQgRA9gCCSIABAWQACAcAHAcQAaBZBLA4QgTgbgTgoQgkhPAHhBIAIAvQATA3A4AkQgMgQgLgZQgWg0AGgxQAPA3ArA6gAT8AjQAygiBnjsIBdjmQAKgiADg8IAChHIALj0QA3AnBKAXIA/AQQgQgOiYhtIiUhqIq9AfQDPAbDjCaQBxBNBJBIQAOAKgJAjQgFASgIAPQgCAThJCXIhICTQgZAkgSBfQgIAvgEAoIBnjSgAz9qPQAJAcgRA7QgIAdgKAYQBmhMA0jYQAQhDAKhJIAGg8QhBgbh8hNQg+gngxghQjuBPiOCRQhIBIgYA5QBAhAAzgjIAmgVIgCFhQglAAgtgPQgWgIgQgIQDQCJDQhIQBBgWA5gpIAsgkg");
	this.shape.setTransform(-0.1,-7.9,0.226,0.226);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AjGG5IgIgCQgLgFgNgNQgqgogwhkIhAhyQhZiQh7iUQAAAAAAgBQAAgBAAAAQAAAAAAgBQABAAAAAAQBTggAegfQB8itBIhPQADgCACACID8DGQAFAFADgEICDhzQACgDAEACICKBPQAEABACgCIBkhyQADgEADADICuCQIABADQAAAAAAABQAAAAAAABQAAABgBAAQAAABAAAAQgVAjgDAxQgFBTA1BcIAVAwQATAzgLAKIg4AqQhBAugnARQgDABgCgDQg1hKgYg1IgGgPQgFgKgJgYQgRgvgRhCIABBAQAFBJAQAzIAQAsQAWAwAXAZQACACAAADQABADgDACQgzAghCAdQgGABgDgDQgmgkgog8QhFhngph+IgBgBIAIBIQALBTAQArQAQAtAeAtQAaAmAWATQAFAGgCACQgYAQiLAkQgEABgDgDQhThxgZgsQgHgNgQgmQgghLgph4IAHA0QAJBAAOA7QAsC9BHA8Ig5AYQgqANgiAAQgSAAgPgEg");
	this.shape_1.setTransform(-4.7,-40.4,0.226,0.226);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("Ag9BQQhAgIgsgqQB5gNB5gyIBhgvQhgChh0AAIgTgBg");
	this.shape_2.setTransform(-3.9,-30.3,0.226,0.226);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AiNDZQhJgUhAgtIA8hJQByBFB8AAQBDABAmgTQAlgRAAgcQAAgbgpgIQgXgEhbgFQiHgGg9geQhCgeAAhCQAAhDBBgmQBDgoB5AAQCkAABlBDIg/BIQhegzhoAAQhFAAglANQgkAMAAAXQAAAXAnAJQAZAGAyACQBKAEAVACQBuAKAwAdQA0AgAABAQAABKhEApQhFAph/AAQhVAAhHgUg");
	this.shape_3.setTransform(58.5,52.9,0.226,0.226);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("Aj9DiIAAnDIHpAAIAABXIl7AAIAABcIEHAAIAABWIkHAAIAABjIGNAAIAABXg");
	this.shape_4.setTransform(31.3,52.9,0.226,0.226);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("ADaDiIAAlAIgCAAIjYECIjWkCIgCAAIAAFAIhuAAIAAnDICBAAIDFDvIDHjvICAAAIAAHDg");
	this.shape_5.setTransform(0.8,52.9,0.226,0.226);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("ADFDiIg0hhIkhAAIgzBhIhwAAIDwnDICHAAIDwHDgAhjAqIDGAAIhji5g");
	this.shape_6.setTransform(-29.2,52.9,0.226,0.226);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AiEDcQg7gUgrgkQhOhAAAhkQAAhiBPhBQAsgkA7gUQA7gTBDgBQCxABBVBrIhyAoQg5g7hcgBQhXAAg4AsQg4AqAABBQAABHBDAsQA3AkBOABQBCAAA2gbQA0gaAXgrIjaAAIAAhWIFUAAIAAAaQAABnhSBCQgsAjg8AUQg9AThGAAQhEAAg8gTg");
	this.shape_7.setTransform(-57.6,52.9,0.226,0.226);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("EgQJAgPQiMgKhzgVQg6gLgdgJQAQkLgdj6QgKhOgMhDIgLgzQhhgXiug9QhXgfhEgaQhCA+kcDEQiOBiiCBVQiTjziRl+Qgth4goh3IgfhfQEPgjDWhZQBDgcA1gdIAogZQgEjphAiyQgUg2gYgsQgLgVgIgLQAsigATjZIAJi6QgChXgWicIgXiMQABgCh8AUIh7AVIg0o6QDMBEFojPQBwhAB0hUIBbhIICmGIQCUhVCxhTIDohnIDhBtQAzgZBMg5IBDg1QAqgkBVhgIBMhYIFADjIDqiqQAOAHGgEWIg/CqIDhAHIgSiJQAhgEHzgaIADABQBhAdCrAwQDZA8CEAeQB/AdBDgNQAVgEAMgIIAJgHQAWgiAFhZIAChTQDRg6C6hTICQhGQAxBgBLDrQAlB2AcBiIANIlIiMgEQiZgChGAGQhFAHhDAdQgiAOgUANIAsDZQjOCChDC9QgiBfAIBEQAlCmDQDsQBoB2BiBVQAYBlBnFlQAUBRDKJkInMAPQhXAGhTgOQgqgGgYgIQiygziVgRQhLgIgnACQgqADiVBJQhKAkhCAkQgnADipgJIiigLQA5lmAKk4QAChhgChRIgDg+QiTCUi2BzQhcA5g9AcQh2hDiPhvQhHg3gxgrIj5PVQkHhWiDgMQhBgGgOAMQg/AwmAESg");
	this.shape_8.setTransform(-1.7,-9.1,0.226,0.226);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("EgQLAhsQiSgLh3gWQg8gKgjgKIg9gTIAEg/QANjNgYjJQgRiNgbhfQiLgmjRhOQhjBQjgCiQjFCQgwAfIhFAsIgqhGQiVj2iRl9Qgvh5goh6IgjhrIgchbIBegMQDLgaCsg7QBzgnBTgvQgJi/g1iVQgQgugTgkQgKgSgGgJIgXggIAKgmQApiTASjLQAIhaADhkQgCg3gIhUQgIhRgKg+IkXAlIg3sMQCAAfAdABQDMAIFUjUQBrhCBrhQIBWhEIC5GeIH2j3IDtBuQBAgnBQhDQA9g0CFieIAvg4IFODrIDminIICFcIJegmQC/A9DBA3QGDBrANgqQAHgTADgoQAEgngCgmIgEhBIA+gRQDHg3C0hPICNhGIBKgqIAmBMQAzBkBLDqQAmB3AeBsIADAKIAPKFIhWgDIhFgDQhRgChBAAQhaAAguAFQg3AEgzAXIAqDTIgyAfQg9AogxAwQifCXAJChQAgCIDPDoQBoB1BhBZICEHfIAAABID/MWIpuAVQhIAAhFgMQgngHgbgIQiag6iQgLQhIgHgqAFQgaAEhdAsQhYAphbAyIgQAIInlgWIAOhWQA9mIAFlHQh6BliHBPQhDAogyAXIglAQIgjgUQiEhMiih/IjxOtIhQgbQkjhfhwAAIgJAAQhZBDlbD3IgXARg");
	this.shape_9.setTransform(-1.7,-9.4,0.226,0.226);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AzQWTQpNhynJjVQnDjTj5kUQkIkkAAlBQAAlAEIkkQD6kUHCjSQHKjWJMhyQJNhyKDAAQKFAAJMByQJNByHJDWQHFDUD3ESQEIEjAAFBQAAFDkIEiQj4EUnEDTQnJDVpMByQpMByqGAAQqEAApMhyg");
	this.shape_10.setTransform(0,-10.7,0.226,0.226);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AziXiQpUh1nSjZQnRjakFkfQkck7AAlgQAAlfEck6QEFkhHRjZQHSjZJVh1QJVhzKMgBQKNABJWBzQJVB1HRDZQHTDaEDEgQEcE5AAFgQAAFhkcE6QkFEgnRDZQnRDZpVB1QpVBzqOABQqMgBpWhzg");
	this.shape_11.setTransform(0,-10.7,0.226,0.226);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.riot_logo, new cjs.Rectangle(-75,-58.2,150,116.6), null);


(lib.pl_line = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#000000","#0C252C","#183B42","#081D21","#000000"],[0,0.294,0.514,0.718,1],-150,0,150,0).s().p("A3bWEMAAAgkPIAlAgQB5BjBxA9QCQBNCpA/QDEBICeAYQDfAiC2AFQEMAHEhguQEPgrDNhhQBmgxAxgoQAcgTAVgeQAtg8gcg3QgYgwg3gMQghgIgmAGIgagcQCJitDDiFQBihCCYhNMAAAAsHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.pl_line, new cjs.Rectangle(-150,-141.2,300,282.5), null);


(lib.pic = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.new_Graves();
	this.instance.parent = this;
	this.instance.setTransform(-359.5,-235.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.pic, new cjs.Rectangle(-359.5,-235.5,719,471), null);


(lib.logo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask_logo (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AguHBQgwgxhbAAIqVAAQgUAAgZgCIghApIk6AAIBIhWIAAhyQhUhBgdhQQgYhCAAh/QAAgsAIgvQAqAoA6AAQA6AAApgoQApgoAAg4QAAgwhHg5IEBgBIg6hFIC0AAIAABFIBhAAIgeglIE3AAIAAAXQAWgNASgJIgBgBIADAAQCThLClADQCjgDCVBLIBNAAIAAAlIBWAAIAAglIGYAAIAAAlID7ABQgbAVgQAZQgUAdAAAeQAAA4ApAoQApAoA6AAQA6AAAqgoQAIAsAAAvQAABigcBRQgeBXg7BBIACAWQAABKgzAyQg6A7hmAAQhQAAhEgYIgSgGIgCgHIqRAAQhbAAgvAxQgZAagFAcQgGgcgZgag");
	mask.setTransform(1,-0.1);

	// pic
	this.instance = new lib.new_Graves();
	this.instance.parent = this;
	this.instance.setTransform(-130,-421);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.logo, new cjs.Rectangle(-129.4,-50.4,260.9,100.4), null);


(lib.link = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#009900").s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvg");
	this.shape.setTransform(150,300);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = null;


(lib.line = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D9D088").s().p("AkpQGQlwgKnEhFQlBgxmOiSQlXh/kjicQjnh8jzjJQi8iahxiAQBqBuDFCdQEMDXDMBlQFVCoEPBpQGmCkE/AtQHeBDF+ALQIwAQIVhZQHyhTGrjFQDWhiByhRQAzgnAqg7QBVh2grhnQglhZhqgcQhCgShNAHIASASIgTAAIhThQIALgRQB+iwDxjJQGllgJRj9QmyDUj+CrQmNENkVFfIA1A4QBMgMBEAPQBvAaAxBgQA4BwhaB6QgtA9g4AnQhiBRjQBjQmfDFolBXQn9BRncAAQhKAAhKgCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.line, new cjs.Rectangle(-324.5,-103.2,649.2,206.4), null);


(lib.grd = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#000000","rgba(0,51,51,0.722)","rgba(134,142,127,0)"],[0,0.529,1],0,-85,0,85.1).s().p("Egu3AMqIAA5TMBdvAAAIAAZTg");
	this.shape.setTransform(0,81);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.grd, new cjs.Rectangle(-300,0,600,162), null);


(lib.det_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.vsp();
	this.instance.parent = this;
	this.instance.setTransform(-138,-119);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_13, new cjs.Rectangle(-138,-119,325,265), null);


(lib.btn_color = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndStop(0);
		this.stop();
	}
	this.frame_1 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1));

	// blue
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#1B7285","#021B1F"],[0,1],0,63,0,-62.9).s("#006666").ss(2,1,1).dr(-252.5,-64,505,128);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1).to({_off:false},0).wait(1));

	// red
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#DD5E0D","#571D03"],[0,1],0,63,0,-62.9).s("#993300").ss(2,1,1).dr(-252.5,-64,505,128);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-253.4,-65,507,130);


(lib.blk = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(191,150,55,0)","#BF9637","#C09637","rgba(194,151,56,0)"],[0,0.325,0.62,1],-63.5,0,63.5,0).s().dr(-63.5,-63.5,127,127);
	this.shape.setTransform(0,0,1,1.182,0,32.2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.blk, new cjs.Rectangle(-103.5,-63.5,207,127), null);


(lib.biglt = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rnd_lt();
	this.instance.parent = this;
	this.instance.setTransform(-100,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.biglt, new cjs.Rectangle(-100,-100,200,200), null);


(lib.bg_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bg();
	this.instance.parent = this;
	this.instance.setTransform(-340,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.bg_1, new cjs.Rectangle(-340,-300,680,600), null);


(lib._12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#C6AC6C","#624926"],[0,1],0,-13.9,0,16.7).s().p("ADlCMIAAhmIhiAAIAAgdIBiAAIAAhjIAdAAIAABjIBhAAIAAAdIhhAAIAABmgAifCMIA/hHQAogsAQgZQATgeAAgZQAAgagPgPQgOgNgVAAQgSAAgMAKQgMAKAAAOQAAAVAWAGIgfAfQgNgFgIgMQgJgNAAgQQAAgfAXgVQAZgXAsAAQAjAAAXATQAZAVAAAlQAAAegYAkQgRAZgvA0IgVAYIBLAAQAkAAAMgVIgJA3gAlACMQAVgLAAgoIAAipIgjAlIgUgVQAfgeAkgnIAdAAIAADeQAAApAWAKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib._12, new cjs.Rectangle(-35.5,-13.9,71.1,27.9), null);


(lib.mc_sm = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gdn_sm = function() {
			this.stop();
		}

		setTimeout(this.gdn_sm.bind(this), 30000);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(200));

	// smn
	this.instance = new lib.smn();
	this.instance.parent = this;
	this.instance.setTransform(0.1,0,0.86,0.86,172.7,0,0,56.4,52.6);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(70).to({_off:false},0).to({scaleX:1.02,scaleY:1.02,x:-10.5,y:-9.1,alpha:0.379},59).to({scaleX:1.35,scaleY:1.35,x:-33.2,y:-27.8},32).to({scaleX:1.73,scaleY:1.73,x:-58.9,y:-49.1,alpha:0},38).wait(1));

	// smn
	this.instance_1 = new lib.smn();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0.1,0,0.86,0.86,172.7,0,0,56.4,52.6);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(45).to({_off:false},0).to({scaleX:1.02,scaleY:1.02,x:-10.5,y:-9.1,alpha:0.379},18).to({scaleX:1.35,scaleY:1.35,x:-33.2,y:-27.8},55).to({scaleX:1.73,scaleY:1.73,x:-58.9,y:-49.1,alpha:0},47).to({_off:true},1).wait(34));

	// smn
	this.instance_2 = new lib.smn();
	this.instance_2.parent = this;
	this.instance_2.setTransform(0.1,0,0.86,0.86,172.7,0,0,56.4,52.6);
	this.instance_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({scaleX:1.06,scaleY:1.06,x:-13.5,y:-11.6,alpha:0.379},21).to({scaleX:1.35,scaleY:1.35,x:-33.2,y:-27.8},27).to({scaleX:1.73,scaleY:1.73,x:-58.9,y:-49.1,alpha:0},53).to({_off:true},1).wait(66));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-53.9,-50.9,107.9,101.9);


(lib.mc_rnd_n = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gdn = function() {
			this.stop();
		}

		setTimeout(this.gdn.bind(this), 30000);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(60));

	// rnd
	this.instance = new lib.rnd_n();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9,-49,18.2,98.8);


(lib.mc_logo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gdn = function() {
			this.stop();
		}

		setTimeout(this.gdn.bind(this), 30000);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(120));

	// mask_logo_txt (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AyvGiIAngvIAAmWIgngvIBzAAIAAGuIC0AAIg6BGgAMgGKIgDgBIgbhuIAOAMQAiAbArAPIAAAAQArAPAqAAIAAAAQAkAAAfgRIAAAAQAjgUAAgfIAAAAQAAgfgigYIAAAAQgVgPg4gYIAAAAQhJgegcgWIAAAAQgwgnAAg4IAAAAQAAg8AwgjIAAAAQAwgiBVAAIAAAAQA8AAA2AQIAAAAIAEABIAABiIgKgJQgUgUgfgLIAAAAQgfgMggAAIAAAAQglAAgZANIAAAAQgdAPAAAeIAAAAQAAAbAiAYIAAAAQAUAOA5AYIAAAAQBIAfAcAWIAAAAQAwAkAAAyIAAAAQAAA8gxAsIAAAAQg3AxhZAAIAAAAQhMAAg+gWgAo0EwQg+gzAAhTIAAAAQAAhVBAg0IAAAAQA/gzBnAAIAAAAQAqAAAsAJIAAAAIAFABIAABGIgCgCQgQgRglgHIAAAAQgYgFgZAAIAAAAQg/AAgoAkIAAAAQgoAlAAA6IAAAAQAAA8ArApIAAAAQArApA/AAIAAAAQAiAAAjgIIAAAAIAAhfIgkgrIBoAAIAAC0IgHABQhRAPgtAAIAAAAQhnAAg+gygAApFVIAAAAIgBAAIAkgsIAAkQIgcggIBYAAIC9C+IAAi+IBmAAIgkAiIAAE6Ij5j+IAAD+gAGxFVIAjgrIAAkIIgjgpICSAAQBdAAA2AtIAAAAQA2AuAABPIAAAAQAABOg5AyIAAAAQg4AyhaAAIAAAAgAIWEjIAgAAQA7AAAmgbIAAAAQAtggAAg/IAAAAQAAg/gighIAAAAQgigghBAAIAAAAIgpAAgAjuFVIAkgsIAAkGIgkgqID7AAIAABQIgYgdIh8AAIAABRIBYAAIAAA0IhYAAIAABwICwAAIgrA0gAt9FVIAkgsIAAkGIgkgqID7AAIAABPIgZgcIh7AAIAABRIBYAAIAAA0IhYAAIAABwICgAAIAOASQATAVAVANIAAAAgARuAKQgLgKAAgRIAAAAQAAgQAMgMIAAAAQAMgKAPAAIAAAAQAQAAALALIAAAAQALALAAAQIAAAAQAAARgLAKIAAAAQgLALgQAAIAAAAQgRAAgLgLgARzgnQgJAKAAAMIAAAAQAAAOAJAIIAAAAQAKAKANAAIAAAAQANAAAJgKIAAAAQAJgJAAgNIAAAAQAAgMgJgKIAAAAQgJgKgNAAIAAAAQgNAAgKAKgASRAEIgBgKIgDgEIAAAAIgEAAIgFAAIAAAOIgLAAIAAgqIAUAAIAJADIAAAAQAFACAAAHIAAAAQAAAGgCACIAAAAQgDACgFABIAAAAIAGADQAEADAAAGIAAAAIAAAEIABADgASEgSIAEAAQAFAAABgBIAAAAQADgCAAgEIAAAAQAAgDgEgCIAAAAIgHgBIAAAAIgCAAgAFChGQgYgJgPgQIAAAAQgRgTgFgZIAAAAQgDgPAAghIAAAAIAAikIgcghIBYAAIAADBQAABVBEAAIAAAAQAjAAAUgTIAAAAQASgSAAgdIAAAAIAAjUIBYAAIgcAhIAAD5IAcAhIhYAAIAAgVQgRAPgZAHIAAAAQgWAHgWAAIAAAAQgcAAgXgJgAgihqQg3gtAAhKIAAAAQAAhLA5gvIAAAAQA3guBbAAIAAAAQAtAAAkAJIAAAAIAAA/QgFgHgPgHIAAAAQgdgOgrAAIAAAAQg4AAgkAhIAAAAQgiAhAAAzIAAAAQAAA1AlAlIAAAAQAnAkA3AAIAAAAQAeAAAggHIAAAAIAAhUIgggmIBcAAIAACfQgNAEgVADIAAAAQgrAIgpAAIAAAAQhcAAg2gtgAI5hFIAhgnIAAjtIghgnIDkAAIAABJIgWgaIhxAAIAABJIBQAAIAAAvIhQAAIAABlICgAAIgnAvgAiIhFIgxh1IhtAAIgwB1Ig2AAIB5kfIgXgcIBfAAIB5EaIAlAhgAjJjjIgnheIgmBeIBNAAgAqPhFIAhgnIAAjtIghgnIDkAAIAABJIgWgaIhxAAIAABJIBQAAIAAAvIhQAAIAABlICcAAIgVAvgAt7hFIAdgjIAAkWIgdgjIBaAAIAAEsICWAAIgnAwgAMfizQgKgKAAgPIAAAAQAAgOALgKIAAAAQAKgKAPAAIAAAAIABAAQAPAAAKAKIAAAAQAKAKAAAOIAAAAQAAAPgKAKIAAAAQgLAKgPAAIAAAAQgQAAgKgKgAMrjbQgGAFAAAJIAAAAQAAAJAFAHIAAAAQAGAHAJAAIAAAAQAJAAAGgGIAAAAQAFgFAAgJIAAAAQAAgJgFgHIAAAAQgGgHgJAAIAAAAQgJAAgFAGgANfirIAIgKIAAgtIgIgKIAsAAIAHATIgNgGIgOAAIAAANIAVAAIADAKIgYAAIAAAdg");
	mask.setTransform(2.7,-1.6);

	// bl_1
	this.logo_blk_2 = new lib.blk();
	this.logo_blk_2.parent = this;
	this.logo_blk_2.setTransform(-292,0,1.78,1.78);
	this.logo_blk_2.compositeOperation = "lighter";

	var maskedShapeInstanceList = [this.logo_blk_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.logo_blk_2).wait(29).to({x:290},51).wait(40));

	// mask_logo_frame (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	mask_1.graphics.p("Ag5G8QgvgxhaAAIAAAAIqOAAQgUAAgYgCIAAAAIAYgdIKiABQA8AAAtAUIAAAAQAmARAZAeIAAAAQAZgeAkgRIAAAAQAugUA7AAIAAAAIEQAAIAAACIACgCIFxAAIAIAeIqLAAQhaAAgvAxIAAAAQgYAagFAbIAAAAQgGgbgZgagASNDDQA0g9AbhKIAAAAQAdhMAAhSIAAAAIgBglIAAAAQgjARgoAAIAAAAQhGAAgygxIAAAAQgygwAAhEIAAAAQAAgmASgkIAAAAIjGAAIAAgfIEGABQgYATgNAaIAAAAQgOAcAAAfIAAAAQAAA4ApAnIAAAAQAoAoA6AAIAAAAQA6AAApgoIAAAAQAIAsAAAuIAAAAQAABdgiBUIAAAAQghBTg9BDIAAAAQgEgUgHgOgAz6BVQgdhDAAh0IAAAAQAAgrAIgvIAAAAQApAoA6AAIAAAAQA6AAAogoIAAAAQApgnAAg4IAAAAQAAgfgOgcIAAAAQgNgagYgTIAAAAIDtgBIAEAFIAAAaIixAAQASAiAAAoIAAAAQAABEgyAwIAAAAQgyAxhGAAIAAAAQgoAAgjgRIAAAAQgBARAAAUIAAAAQAABoAUA2IAAAAQAVA4BCBEIAAAAIAAAoQhRhKgchBgAFwllIAAgfIBWAAIAAAfgArullIAAgfIBZAAIAZAfgAl4mRQAVgOASgIIAAAAIAVAYQgbANghAVIAAAAgADamoIgTgDQhlgnhvAAIAAAAIgaAAQhzAAhqAqIAAAAIhLAAQCShLCjADIAAAAQChgDCUBLIAAAAg");
	mask_1.setTransform(0.7,-0.4);

	// bl_2
	this.logo_blk_1 = new lib.blk();
	this.logo_blk_1.parent = this;
	this.logo_blk_1.setTransform(-286,0,1.78,1.78);
	this.logo_blk_1.compositeOperation = "lighter";

	var maskedShapeInstanceList = [this.logo_blk_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.logo_blk_1).wait(43).to({x:290},56).wait(21));

	// logo
	this.instance = new lib.logo();
	this.instance.parent = this;
	this.instance.setTransform(339,300.2,1,1,0,0,0,340,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-131,-420.8,719,471.1);


(lib.mc_line = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.line();
	this.instance.parent = this;
	this.instance.setTransform(0.1,-92.6,0.493,0.493,0,0,0,0.2,0);

	this.instance_1 = new lib.pl_line();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,2.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc_line, new cjs.Rectangle(-160,-143.4,320,287), null);


(lib.mc_biglt = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29));

	// biglt
	this.instance = new lib.biglt();
	this.instance.parent = this;
	this.instance.setTransform(0.7,0.7,6.358,6.358,0,0,0,0.1,0.1);
	this.instance.compositeOperation = "lighter";
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).to({_off:true},2).wait(2).to({_off:false},0).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},1).wait(2).to({_off:false},0).to({_off:true},3).wait(5).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = null;


(lib.masked_shape = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask_btn (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgncgJ/MBO5AAAIAAT/MhO5AAAg");
	mask.setTransform(-0.8,-1);

	// shape_btn
	this.instance = new lib.shape_btn();
	this.instance.parent = this;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.masked_shape, new cjs.Rectangle(-253.3,-64.9,505,128), null);


(lib.fn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bg_1();
	this.instance.parent = this;
	this.instance.filters = [new cjs.BlurFilter(4, 4, 1)];
	this.instance.cache(-342,-302,684,604);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fn, new cjs.Rectangle(-342,-302,688,608), null);


(lib.det_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Aj/EAQhqhqAAiWQAAiVBqhqQBphqCWAAQCWAABrBqQBpBqAACVQAACWhpBqQhrBqiWAAQiWAAhphqg");
	mask.setTransform(-1.3,-0.5);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(316,189);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_12, new cjs.Rectangle(-37.5,-36.7,72.5,72.5), null);


(lib.det_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ABZGGQgjgFhigaIhdgZQgagEgggIQhAgSgjgcQhCg0gRhQQgFgYgCgXIgBgSQgQgcgHguQgQhaAnhcQArhmBMg3QBAgvBLgGQBYgHBnAAIAWAGQAcAKAaASQBUA3AoBvICWDvIAABYQgIBiglAtQgmAuhHAmIhBAeQgaAFgaAAQgbAAgbgFg");
	mask.setTransform(-2,-2.1);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(61,189);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_10, new cjs.Rectangle(-43.3,-41.5,82.8,78.9), null);


(lib.det_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AmbJkIhWggQhuABgsgEQgbgCgWgHIgRgFIgIgTQgMAAgPgBQgegDgNgIQgMgHgIgMIgGgLQgWgBgagHQgzgLgSgRQgSgRgPgWIgLgSIgIgnQgVgfgGgVIgIgeQgLgCgOgIQgdgQgSgaQgSgZgNgrIgJglIAAjmIiGhTQArgqAHgUQAFgMAHg6IAGg3IBzBOIAWgaIFAg+IBKAPIAbgHIAYAAIBEBIIAxAJQAZAGALAQQAQAbAWAWIAPAIQAQAHALAAIA9AAIAzAHIAcANQAdAOAHAHQALALAfAkIAhAAIARgEQATgEAIAIQAMAPAOAIIAzAAIAOgCQAQgEASgJQAdgNAggDIAVgKQAXgJAOgBQAWgBAagGIAxgmIBJgcQB0hJAEgGQACgCAlgWIAkgVIAUgPIAAgmIAfgoIAigJIAoAAIAtgjIAVgjQAYglALgLQARgSAwgUIAsgNIBEAIIBFBzQAVAiA2CRIAfATIA7CnIgGAfIBQD7QAKAiABAWIAYASIAKBiIAAAcIgXAjIgVAQIgVBBIgkAMIjzgLQgEAAgtALIhmgKQgLgNgCgFIgCgxIgtATIm2ABIiAANQgMAOgWAEIgeADIgNABIhwAtIgtAAIiYA4IgoAAIhGAvg");
	mask.setTransform(-67,-2);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(-118.9,-24);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_9, new cjs.Rectangle(-194.1,-63.2,254.4,122.5), null);


(lib.det_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ADeXVQghg5gGgmQgDgRABgPQABgKgGgTQgEgMgwhiQguhegIgfQgIgigvhRIgrhLQgRAIgnAGIgtAIIgPABIgnAxQguA2gpAaQgxAggwAqQgxArgYAhQgUAcg6AqIhPA3QhMA8gcAbQgcAaglApI1MAAQB0itAagfQARgUAwg0IAtgvIhOAcQhTAfgVAMQgjAUhTAzQgKAHgNAGQgaAMgPgGQgVgHACgnQACgsAhg0QAlg2BQhNQBShOBRg3QBEguA8g8IAvgxQgIgCgIgGQgQgMABgWQABgaAigvQAigwAogiQArglAyghQA3gkAWgDIAogHQBPhHA6gwQAlgeAtgXIAngSIASgoQAVgqAPgOQAQgOAUgMIARgJIAAhHIgfgIIgUgZIAChBIEHhlICdgnIAaAFQAbADAKgIQAPgPAugOIBXgIIAOgSIGQANIBWgxIAABFIAnAYIEHgcIBMAUQAaAAACgEIAVg3IAwg/IgVgOIAVgiIA/gMQBDgQAbgbQDejWAog5QAYgkBcheQAugwApgoIA1gzQA6g6AUgkQAfg8BFiLIAkg6QAng+AXgTQAZgVAWgWQAUgTABgEQACgFAJgtIBTBMQBcBSAsAiQBvBXBCAwQCHBgA0AMIDDAvIAADnIhfhRIgJBVIgrgKIgCAYIBYA/IA9AxIAACkQgcgggHgdQgHgdgJgIQgSgSg2gGQgugFg3ABQg0ACgKgCQgSgCgSgOIgOgNIASBGQAWBNAUAoQAZA0ARAyQASA6gBAhQgBAqASAgQAWApAyASQBJAaA3AHIAAFaQgbgTgngTQhOgng9gEQgcgCh5AMQhbAIgygUIiFg7QhMgjgYgEIgpgGIAsArQDZCkAPAYQAVAlA+BbQBKBvASAQIBsBdIAdAGQAjAHAZAAQAZAAAyARQAaAKAUAIIAAAjIhFgPQhQgOgzgDQhSgFg1gKQhNgQgkgeQgvgmgLgKQgQgQgBgOQgBgMgXgQIgWgNQgNgLgMgRQgXghACgbQADgsgCgVQgEgkgRgcQgRgagYgcIgVgWIAEA2QAGA7AJAaIAiBiQAbBPAKAfQAQA5APBbIA1BrQAEAPgNASQgZAkhQAPQhPAQg5gGIgpgIIheBMIAVBQIAfAgQAfAmAEATQAFAXgHAOQgHANgPgBQgNAAgagHIgYgIIAbBQQAeBYATApQAeBCAQAdg");
	mask.setTransform(-15,-32.2);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(-149,-119.5);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_8, new cjs.Rectangle(-240.4,-181.5,450.9,297.5), null);


(lib.det_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AowORQiGgGgugHQgdgEgdgGIgYgFIgXgZIg8gJIgYgaIhTgPIgWgOQgXgRgKgSQgJgQgLgZIgvhsQgIgEgNgJQgYgPgSgXQgSgVgOgsIgLgoIAAhuIgsgNQgvgSgVgQQgVgRgagrIgXgnQgGAEgKAEQgUAIgWgDQgWgBgYgLIh7hAQgXgZgDgNQgCgJgFgNIgFgLQgtgagXgXIghggQgPgSgGgaIgQhQIhkAAQgPACgVgDQgpgEgcgQQgcgRglgjIgggeQgXgjgRg6Qgih1Akh6QAjh6BlhNQAygnAsgNIAbgJQAigIAigDQBugJBEAwQBFAyAWBGQAKAkgDAaIBeBUIgIhcIKQjWIA9gGQBGgEAnAKIA6gYIAtg9IARgIIBkAPIA/AjIGlGFIgRAhIAOAMIBDgyIAlAmIAAAhIAmAEIABAcQACAjAMAjQAOAoApATQAoASBOAAQBHAABTgUQA1gNCBgqQB5gnBhg6QBuhBACgwQACg3AvgqQAXgVAXgLQCHg7CMgEQBHgBDuAZQB/AOCDA1QBsAtBeA+IgKArQgBAEgUAUQgVAVgZAVQgXATgoA+IgjA6QhFCLggA8QgTAlg6A4Ig2AzQgpAogtAwQhcBegZAkQgnA5jeDWQgbAahEARIg+AMIgWAiIAWAOIgwA/IgWA3QgBAEgbAAIhMgUIkHAcIgogYIAAhFIhWAxImQgNIgNASIhYAIQguANgPAQQgJAIgbgDIgagFIidAnIkHBlIAAAPIhRAIg");
	mask.setTransform(63,-7);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_7, new cjs.Rectangle(-155.5,-101,436.9,188), null);


(lib.det_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AVLPRQh+gehDgrQhHguiEhvQhhhShahTQhThMiFhBQiqhVimgRQjtgahGACQiMADiHA7QgXALgXAVQgvAqgCA3QgCAwhvBCQhgA5h5AnQiBAqg1ANQhTAUhHAAQhOAAgogSQgpgSgPgpQgLgjgCgjIgBgcIgmgEIAAghIglgmIhEAyIgNgMIBJiMIA5hAIiCBIIBgiCIA6g3IBhAAIgGAcIA/gcQgNgFgNgIQgagRABgQQADgYALgfQANgmAQgQQAZgXBshOQgtgugZgNQgRgIgfgIIgcgIQhAAZhJAIQgvAFgigHQgSgDgWgKQgNgGgJgMIgHgLIAdgMIAhAAQAJgBAygfQAtgbAYgQQAZgSCOhHIApgUQApgVAMgEQATgGB+gFICAAAIgOAeQgGANADAfQACAQADANQgGACgGAGQgOANgGAVQgKAcAEAqQAWgNCjhBICfg+QAHgUgCgUQgBgPAIgSQAGgRAMgOQAJgLA1geQBCgmAKgGIAegXIAHgIIAagVQAWgRAigfIAugsQAPgMAYgbQAZgYAfgRQAMgMARgcQATgeAGgHQAmgpA0guQBHg+A6ghQCWhWBkAFQAxACAXAWQAMALACAKIAAA+IgTATIgQAdQgQAggCARQgCAbgCA+IA2A0IAFAbICJgBIAGgUIAOgNQASgPAUgKQATgKA0gDQAZgCAWAAIBAAZIAKASIAOADQASAEASgBQAegBASgEIAAAWIACAJQAAAJgKAHQgLAHgVAJIgVAHIAjAMQAnANAXABQAjADA9AKIAAAgQAuAcAEgDIA6gaIBmAKQAGAAAtAMIAAXWQgxgHhAgQg");
	mask.setTransform(-18.8,15);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(-232.5,128);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_6, new cjs.Rectangle(-165.6,-84.9,292.6,199.9), null);


(lib.det_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgCCSIikjVQgGgLgCgOQgGgdAOgQQAVgaASgKIAVgHQAZgEAVAPQAiAYCaCdIATAKQAUAPAHASQAJAVgPAkQgOAjgUAOQgbATgqACIgIAAQguAAgNgkg");
	mask.setTransform(0.6,-1);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(0,138);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_5, new cjs.Rectangle(-17,-19.2,35.4,36.5), null);


(lib.det_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AiZEoQgdgOgfgYIgagWQgGgGgFgLQgKgYAJgbIDrl/QABgLAEgPQAJgeAQgQQAYgWAwAJQA2AJAyAsQAxAqANAtQAKAjgOAUQgIANgQAGIgOAFIkdFpQgIAKgOAHQgNAHgOAAQgOAAgPgIg");
	mask.setTransform(2.5,-2.4);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(-61,190);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_4, new cjs.Rectangle(-23.1,-32.7,51.3,60.7), null);


(lib.det_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AGvL1IgRgKIgRgKQhqhLgChUIgDgIIuCp8QgVABgegDQg9gGgwgTQgzgUgdgeQgWgWgFgVIgMgvQgRgPgOgeQgcg9AOhPQARhfA3hcQA3haA8glQA1ghAygOQAogLAbADQAeAEARAGIAlgFQApgBAZAQQAZAPAeAmQAQATAKAPIAuBEIAKAoIOMJtIASAAQAxgDAxANQATAEAQAGQAYALATAPQBmBFAXCHQAYCHhECEQhJCMiHA4QhBAbg8AAQhCAAg9ggg");
	mask.setTransform(-2.1,-0.5);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(108,-72);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_3, new cjs.Rectangle(-96.2,-79.3,188.3,157.8), null);


(lib.det_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AIuNJIhLgEQgWgDgegKQg8gUgngnQgogmgXhAIgQg4It+q2QgTADgdgDQg4gEgugXQg1gbgigfQghgfgIgdQgHgXgDgQIgCgLQgVgUgPgoQgdhRAihkQAmhuBWhdQBLhQA7gTQAqgOA2AAQAcAAASACIBVgDIAfAKQAjANARASQATAUAiA0QAfAxAIAUQAKAZAKAhIOMKlIgBAAIASANIAxgCQA6ADAuAdQBgAzApBCQAQAbAOA3QAMAqAEBBQADAgAAAYIgEAtQgHAygOAZQgXAngbAoQgkAzgVAUQgaAZgkATQgoAXgtAKQg1AMhLAAIgRAAg");
	mask.setTransform(-3.1,-1.8);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(103,127);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det_2, new cjs.Rectangle(-101.2,-85.8,196.3,168.1), null);


(lib.btn_txt = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndStop(3);
		this.stop();
	}
	this.frame_1 = function() {
		this.stop();
	}
	this.frame_2 = function() {
		this.stop();
	}
	this.frame_3 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1));

	// txt
	this.instance = new lib.txt_1();
	this.instance.parent = this;

	this.instance_1 = new lib.txt_2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,0,1.2,1.2);

	this.instance_2 = new lib.txt_3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(0,0,1.2,1.2);

	this.instance_3 = new lib.txt_4();
	this.instance_3.parent = this;
	this.instance_3.setTransform(0,0,1.2,1.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-203.4,-12.5,406.8,25.1);


(lib.btn_mv = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{over:1,out:15});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(14).call(this.frame_14).wait(16));

	// blk
	this.instance = new lib.blk();
	this.instance.parent = this;
	this.instance.setTransform(-0.4,0,4.292,2.414,0,-29.6,0,-0.1,0);
	this.instance.alpha = 0;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},14).to({alpha:0},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-520,-133.2,1040,266.5);


(lib.btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgncAKAIAAz/MBO5AAAIAAT/g");
	mask.setTransform(0,0.1);

	// btn_blk
	this.btn_mv = new lib.btn_mv();
	this.btn_mv.parent = this;
	this.btn_mv.setTransform(-12,-0.7);

	var maskedShapeInstanceList = [this.btn_mv];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.btn_mv).wait(1));

	// btn_txt
	this.btn_txt = new lib.btn_txt();
	this.btn_txt.parent = this;
	this.btn_txt.setTransform(175.8,14.2,1,1,0,0,0,175.8,14.2);

	this.timeline.addTween(cjs.Tween.get(this.btn_txt).wait(1));

	// masked_shape
	this.instance = new lib.masked_shape();
	this.instance.parent = this;
	this.instance.setTransform(0.9,1);
	this.instance.alpha = 0.102;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// pl_btn
	this.btn_color = new lib.btn_color();
	this.btn_color.parent = this;
	this.btn_color.setTransform(-332.6,506.9,1,1,0,0,0,-332.6,506.9);

	this.timeline.addTween(cjs.Tween.get(this.btn_color).wait(1));

}).prototype = getMCSymbolPrototype(lib.btn, new cjs.Rectangle(-265.7,-77,533.3,156), null);


(lib.br_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhDAcIgIgWIAFgXIAPgLIA5gFIBGAGIAEASIgLAJIAAAPIgLABIgDgJIgggBIgsAFIgKARIgKAGg");
	mask.setTransform(-1.8,0.3);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(-141,172);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.br_2, new cjs.Rectangle(-9.4,-3,15.2,6.8), null);


(lib.br_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhqBOIgIgIIgCgEIAGgWIAMAAQANgBAFgDQANgHAmgtQARguAPgNQAMgKAWgNIAeAAIAyAhIAAATIgGAOIg9ABQgLAQgLAGQgHAEgPAMIgNANIgXAgIgSAQIABASIgQAFQgigKgJgHg");
	mask.setTransform(5.6,-5.2);

	// pic
	this.instance = new lib.pic();
	this.instance.parent = this;
	this.instance.setTransform(-157,178);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.br_1, new cjs.Rectangle(-6.1,-14.7,23.4,19), null);


(lib.smoke_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// sm1
	this.sm1 = new lib.mc_sm();
	this.sm1.parent = this;
	this.sm1.setTransform(45.7,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.sm1).wait(1));

	// sm2
	this.sm2 = new lib.mc_sm();
	this.sm2.parent = this;
	this.sm2.setTransform(-45.7,0);

	this.timeline.addTween(cjs.Tween.get(this.sm2).wait(1));

}).prototype = getMCSymbolPrototype(lib.smoke_1, new cjs.Rectangle(-99.6,-50.9,199.2,101.9), null);


(lib.rndlt_n = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gdn = function() {
			this.stop();
		}

		setTimeout(this.gdn.bind(this), 30000);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(196));

	// mc_rnd
	this.mc_rnd_5 = new lib.mc_rnd_n();
	this.mc_rnd_5.parent = this;
	this.mc_rnd_5.setTransform(-111,28.3,0.25,0.25);
	this.mc_rnd_5.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_5).wait(22).to({alpha:1},0).to({guide:{path:[-110.9,25.3,-106.1,22.2,-104.4,17,-100.8,6.6,-115.8,-3.6,-122.6,-8.2,-135,-13,-148.8,-18.4,-152,-20.3,-159.5,-24.5,-160.2,-30.2,-161,-37,-152.9,-47.9,-145.7,-57.6,-133,-64.9,-119.5,-71.7,-114.9,-74.5,-107.4,-79.1,-108.8,-84.3,-110.5,-90.6,-124.9,-101.9,-136.6,-111,-150.4,-119.6,-163.4,-127.7,-165.8,-129.7,-171.1,-134,-171.8,-139.5,-172.4,-145.1,-168.9,-156.8,-165.9,-166.5,-159.2,-173.7,-155.5,-177.6,-149.2,-183.6,-144.9,-188.8,-146,-195.8,-147.4,-204.4,-156.9,-219.8,-176.2,-251.4,-180.5,-275.4,-182.2,-285.1,-181.3,-292.5], orient:'auto'}},173).wait(1));

	// mc_rnd
	this.mc_rnd_4 = new lib.mc_rnd_n();
	this.mc_rnd_4.parent = this;
	this.mc_rnd_4.setTransform(-62.9,-29.4,0.25,0.25);
	this.mc_rnd_4.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_4).wait(14).to({alpha:1},0).to({guide:{path:[-62.9,-29.5,-57.1,-41.6,-63.9,-51,-65.7,-53.4,-73.5,-63.1,-78.6,-69.4,-80.4,-73.2,-85.3,-83.7,-74.9,-96,-70,-101.9,-62.4,-105.9,-58.1,-108.1,-49.5,-112.1,-42.3,-116.1,-37.8,-122.3,-31.8,-130.2,-28,-144,-18.5,-178.5,-18.1,-200.4,-17.5,-229.1,-30.8,-253.9,-48.6,-287.5,-54.3,-303.6,-57.5,-312.8,-58.5,-320.2], orient:'auto'}},173).to({_off:true},1).wait(8));

	// mc_rnd
	this.mc_rnd_3 = new lib.mc_rnd_n();
	this.mc_rnd_3.parent = this;
	this.mc_rnd_3.setTransform(-111,25.3,0.25,0.25);
	this.mc_rnd_3.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_3).wait(14).to({alpha:1},0).to({guide:{path:[-111.1,25.3,-111.3,23.5,-111.1,21.1,-110.3,11.3,-100.9,0,-96.1,-5.6,-87,-11.4,-76.9,-17.3,-73.1,-19.6,-66.9,-23.4,-67.1,-25.7,-67.4,-28.5,-76.9,-31,-102.1,-37.5,-111.3,-43.3,-123.9,-51.1,-108.9,-58,-102.9,-60.7,-91.9,-64.2,-80.4,-67.9,-76.2,-69.7,-68.2,-73.1,-64,-77.5,-58.9,-82.9,-58,-91,-56.9,-98.8,-59.6,-105.9,-61.6,-110.9,-66.9,-118.1,-74,-127.7,-75.6,-130.4,-80.3,-138.1,-81.9,-145.9,-83.2,-152.2,-86.3,-159.2,-89.1,-165.3,-89.2,-168.1,-89.5,-172.8,-86,-179.6,-82.1,-187,-71.9,-200.9,-64.8,-210.4,-51.5,-226.9,-39,-242.1,-34.1,-249,-26.1,-260.3,-22.9,-269.1,-21.2,-273.7,-20.7,-278.2], orient:'auto'}},173).to({_off:true},1).wait(8));

	// mc_rnd
	this.mc_rnd_2 = new lib.mc_rnd_n();
	this.mc_rnd_2.parent = this;
	this.mc_rnd_2.setTransform(-110.2,28.6,0.25,0.25);
	this.mc_rnd_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_2).wait(9).to({alpha:1},0).to({guide:{path:[-110.1,28.6,-113.1,24.7,-115.4,19.7,-122,5,-113.9,-6.9,-109.8,-12.9,-104.5,-18.5,-98.7,-24.1,-96.4,-26.5,-88.5,-34.7,-87.9,-43.9,-87.7,-47.1,-86.6,-54.8,-85.7,-60.7,-85.9,-63.9,-86.3,-73.2,-95.9,-80.9,-99,-83.5,-109.7,-90.5,-119.5,-97.1,-123.9,-100.9,-138.1,-113.4,-124.9,-120.9,-118.6,-124.4,-100.3,-129.4,-69.9,-137.7,-69.8,-137.7,-54.1,-142.5,-51.2,-146.6,-49.4,-149.1,-52.1,-151.7,-54.8,-154.2,-62,-156.8,-73.7,-161,-97.4,-165.4,-124.7,-170.4,-133.1,-172.7,-150.9,-177.6,-157.2,-185.1,-164.9,-194.2,-157.9,-208.8,-151.6,-222.1,-138,-233.4,-130.3,-239.8,-115.6,-250.1,-104.3,-259.1,-101.9,-267.9,-100.7,-272.4,-101.4,-277.8], orient:'auto'}},173).to({_off:true},1).wait(13));

	// mc_rnd
	this.mc_rnd_1 = new lib.mc_rnd_n();
	this.mc_rnd_1.parent = this;
	this.mc_rnd_1.setTransform(-107.2,32,0.25,0.25);
	this.mc_rnd_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_1).wait(1).to({alpha:1},0).to({x:-196.9,y:-324.7},172).to({_off:true},1).wait(22));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-113.3,-41.7,52.7,86.2);


(lib.mc_hand = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{gls:1});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(40));

	// det_4
	this.instance = new lib.det_4();
	this.instance.parent = this;
	this.instance.setTransform(21.4,-84.9);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(17).to({_off:false},0).to({scaleX:1.77,scaleY:1.5,rotation:469.8,guide:{path:[21.5,-84.8,21.6,-84.8,22.6,-87.6,23.7,-90.4,25.7,-96,31.1,-109.8,36.9,-120.5,46.3,-138.1,55.6,-145.9,64.9,-153.7,74,-151.7,99.8,-146.2,121.6,-63,146.8,33.1,165.3,228.5], orient:'cw'}},22).wait(1));

	// det_5
	this.instance_1 = new lib.det_5();
	this.instance_1.parent = this;
	this.instance_1.setTransform(15.5,-87.7,1.3,1.3,0,0,0,0.1,0);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(11).to({_off:false},0).to({regX:0,scaleX:2,scaleY:2,rotation:360,guide:{path:[15.6,-87.6,25.9,-92.6,40.4,-96.9,77.8,-107.8,112.7,-101.9,161.5,-93.6,198.5,-52.7,237.3,-9.8,261.1,67], orient:'cw'}},18).wait(11));

	// hand
	this.hand = new lib.det_9();
	this.hand.parent = this;
	this.hand.setTransform(66.5,5);

	this.timeline.addTween(cjs.Tween.get(this.hand).wait(9).to({regX:0.2,regY:0.1,scaleX:1.06,scaleY:1.06,rotation:-2,x:76.2,y:0.5},2).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:0,x:67.3,y:5},8).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-411.9,-254.5,719,471);


(lib.mc_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"over":1,"out":10});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(9).call(this.frame_9).wait(11));

	// btn
	this.btn = new lib.btn();
	this.btn.parent = this;
	this.btn.setTransform(0.1,0.1,0.396,0.396,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.btn).wait(1).to({regX:0,regY:0,scaleX:0.4,scaleY:0.4,x:0,y:0},0).wait(1).to({scaleX:0.4,scaleY:0.4},0).wait(1).to({scaleX:0.41,scaleY:0.41},0).wait(1).to({scaleX:0.42,scaleY:0.42},0).wait(1).to({scaleX:0.44,scaleY:0.44},0).wait(1).to({scaleX:0.45,scaleY:0.45},0).wait(1).to({scaleX:0.47,scaleY:0.47},0).wait(1).to({scaleX:0.47,scaleY:0.47},0).wait(1).to({regX:0.1,regY:0.1,scaleX:0.48,scaleY:0.48,x:0.1,y:0.1},0).wait(1).to({regX:0,regY:0,scaleX:0.47,scaleY:0.47,x:0,y:0},0).wait(1).to({scaleX:0.47,scaleY:0.47},0).wait(1).to({scaleX:0.46,scaleY:0.46},0).wait(1).to({scaleX:0.45,scaleY:0.45},0).wait(1).to({scaleX:0.44,scaleY:0.44},0).wait(1).to({scaleX:0.43,scaleY:0.43},0).wait(1).to({scaleX:0.42,scaleY:0.41},0).wait(1).to({scaleX:0.41,scaleY:0.4},0).wait(1).to({scaleX:0.4,scaleY:0.4},0).wait(1).to({regX:0.1,regY:0.1,scaleX:0.4,scaleY:0.4,x:0.1,y:0.1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-210.7,-53,411.9,105.5);


(lib.mc_bg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// fn
	this.instance = new lib.fn();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc_bg, new cjs.Rectangle(-342,-302,688,608), null);


(lib.fire = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{fire:1});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(51));

	// msk_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_3 = new cjs.Graphics().p("EghaAQ1MAT2guJMAqfAU8IEVQfIAABMIAFAWQAGAcAAAfQgCBkg9BeQg9BfhWAXQgbAIgagBIgUgCIg6AiI5gNTg");
	var mask_graphics_4 = new cjs.Graphics().p("EghaAQ1MAT2guKMAqfAU9IEVQfIAABNIAFAVQAGAcAAAfQgCBkg9BeQg9BghWAWQgbAIgagBIgUgCIg6AjI5gNRg");
	var mask_graphics_5 = new cjs.Graphics().p("EghaAQ2MAT2guLMAqfAU8IEVQgIAABMIAFAWQAGAcAAAfQgCBkg9BfQg9BehWAYQgbAGgaAAIgUgDIg6AjI5gNTg");
	var mask_graphics_6 = new cjs.Graphics().p("EghaAQ1MAT2guJMAqfAU8IEVQfIAABNIAFAVQAGAcAAAfQgCBkg9BeQg9BghWAWQgbAIgagBIgUgCIg6AjI5gNRg");
	var mask_graphics_7 = new cjs.Graphics().p("EghaAQ2MAT2guLMAqfAU8IEVQgIAABNIAFAVQAGAcAAAfQgCBkg9BfQg9BfhWAXQgbAGgaAAIgUgDIg6AkI5gNRg");
	var mask_graphics_8 = new cjs.Graphics().p("EghaAQ2MAT2guKMAqfAU7IEVQgIAABMIAFAWQAGAcAAAfQgCBkg9BfQg9BehWAXQgbAIgagBIgUgDIg6AjI5gNTg");
	var mask_graphics_9 = new cjs.Graphics().p("EghaAQ1MAT2guJMAqfAU8IEVQfIAABNIAFAVQAGAcAAAfQgCBkg9BeQg9BghWAWQgbAIgagBIgUgCIg6AjI5gNRg");
	var mask_graphics_10 = new cjs.Graphics().p("EghaAQ2MAT2guLMAqfAU8IEVQgIAABMIAFAWQAGAcAAAfQgCBkg9BfQg9BfhWAXQgbAGgaAAIgUgDIg6AjI5gNTg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(3).to({graphics:mask_graphics_3,x:-196.5,y:-68.6}).wait(1).to({graphics:mask_graphics_4,x:-195.8,y:-67.7}).wait(1).to({graphics:mask_graphics_5,x:-195,y:-66.9}).wait(1).to({graphics:mask_graphics_6,x:-194.3,y:-66}).wait(1).to({graphics:mask_graphics_7,x:-193.6,y:-65.2}).wait(1).to({graphics:mask_graphics_8,x:-192.9,y:-64.3}).wait(1).to({graphics:mask_graphics_9,x:-192.2,y:-63.5}).wait(1).to({graphics:mask_graphics_10,x:-191.5,y:-62.6}).wait(41));

	// rndlt
	this.instance = new lib.rndlt();
	this.instance.parent = this;
	this.instance.setTransform(119.4,87.8);
	this.instance.compositeOperation = "lighter";
	this.instance._off = true;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).to({x:-313.6,y:-213.4},7).wait(41));

	// msk_1 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_3 = new cjs.Graphics().p("EghqAQWMAVdgtFMAt4AQCIhyY1IgBBZIAJAuQAJA0gCAeQgDApghA7QgnBEg9A2Qg4AxhAAGIg2gFIhHAhI3ZIeg");
	var mask_1_graphics_4 = new cjs.Graphics().p("EghqAQWMAVdgtFMAt4AQDIhyY0IgBBZIAJAuQAJA0gCAeQgDAqghA6QgnBDg9A3Qg4AxhAAGIg2gFIhHAhI3ZIeg");
	var mask_1_graphics_5 = new cjs.Graphics().p("EghqAQWMAVdgtFMAt4AQDIhyY0IgBBZIAJAuQAJA0gCAeQgDAqghA6QgnBEg9A2Qg4AxhAAFIg2gEIhHAhI3ZIeg");
	var mask_1_graphics_6 = new cjs.Graphics().p("EghqAQXMAVdgtGMAt4AQDIhyY1IgBBYIAJAuQAJA0gCAfQgDApghA6QgnBEg9A2Qg4AxhAAFIg2gEIhHAiI3ZIdg");
	var mask_1_graphics_7 = new cjs.Graphics().p("EghqAQXMAVdgtGMAt4AQCIhyY2IgBBYIAJAuQAJA0gCAfQgDApghA6QgnBDg9A3Qg4AxhAAGIg2gFIhHAiI3ZIdg");
	var mask_1_graphics_8 = new cjs.Graphics().p("EghqAQXMAVdgtGMAt4AQCIhyY2IgBBYIAJAuQAJA0gCAeQgDApghA7QgnBEg9A2Qg4AxhAAGIg2gFIhHAiI3ZIdg");
	var mask_1_graphics_9 = new cjs.Graphics().p("EghqAQWMAVdgtFMAt4AQCIhyY1IgBBZIAJAuQAJA0gCAeQgDApghA7QgnBDg9A3Qg4AxhAAGIg2gFIhHAhI3ZIeg");
	var mask_1_graphics_10 = new cjs.Graphics().p("EghqAQWMAVdgtFMAt4AQDIhyY0IgBBZIAJAuQAJA0gCAeQgDApghA7QgnBEg9A2Qg4AxhAAFIg2gEIhHAhI3ZIeg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(3).to({graphics:mask_1_graphics_3,x:-98.5,y:-122.6}).wait(1).to({graphics:mask_1_graphics_4,x:-97.8,y:-122.2}).wait(1).to({graphics:mask_1_graphics_5,x:-97.1,y:-121.8}).wait(1).to({graphics:mask_1_graphics_6,x:-96.4,y:-121.4}).wait(1).to({graphics:mask_1_graphics_7,x:-95.7,y:-120.9}).wait(1).to({graphics:mask_1_graphics_8,x:-95,y:-120.5}).wait(1).to({graphics:mask_1_graphics_9,x:-94.2,y:-120.1}).wait(1).to({graphics:mask_1_graphics_10,x:-93.5,y:-119.6}).wait(41));

	// rndlt
	this.instance_1 = new lib.rndlt();
	this.instance_1.parent = this;
	this.instance_1.setTransform(242.1,99.8);
	this.instance_1.compositeOperation = "lighter";
	this.instance_1._off = true;

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(3).to({_off:false},0).to({x:-281.4,y:-328.7},7).wait(41));

	// det_13
	this.instance_2 = new lib.det_13();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-35.2,-18.2);
	this.instance_2.alpha = 0;
	this.instance_2.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:1},3).wait(7).to({alpha:0},40).wait(1));

	// rndlt
	this.instance_3 = new lib.rndlt();
	this.instance_3.parent = this;
	this.instance_3.setTransform(122.1,4);
	this.instance_3.alpha = 0;
	this.instance_3.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:114.1,y:-1,alpha:1},3).to({x:122.1,y:4},7).to({alpha:0},40).wait(1));

	// rndlt
	this.instance_4 = new lib.rndlt();
	this.instance_4.parent = this;
	this.instance_4.setTransform(156.1,117.2);
	this.instance_4.alpha = 0;
	this.instance_4.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:169.1,y:126.2,alpha:1},3).to({x:176.1,y:133.2},7).to({x:177.3,y:139.9,alpha:0},40).wait(1));

	// rndlt
	this.instance_5 = new lib.rndlt();
	this.instance_5.parent = this;
	this.instance_5.setTransform(266.3,122.7);
	this.instance_5.alpha = 0;
	this.instance_5.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:268.8,y:119.4,alpha:1},3).to({x:269.8,y:117.4},7).to({x:264.1,y:119.8,alpha:0.629},15).to({x:267.6,y:123.7,alpha:0},25).wait(1));

	// det_13
	this.instance_6 = new lib.det_13();
	this.instance_6.parent = this;
	this.instance_6.setTransform(60.7,-30.4);
	this.instance_6.alpha = 0;
	this.instance_6.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({x:71.7,y:-23.4,alpha:1},3).to({x:60.7,y:-30.4},7).to({alpha:0},40).wait(1));

	// det_2
	this.instance_7 = new lib.det_2();
	this.instance_7.parent = this;
	this.instance_7.setTransform(178.6,57.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({x:182.6,y:59},3).to({x:178.6,y:57.6},22).wait(26));

	// det_3
	this.instance_8 = new lib.det_3();
	this.instance_8.parent = this;
	this.instance_8.setTransform(93.2,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({x:95.9,y:80.2},3).to({x:93.2,y:79.3},22).wait(26));

	// det_12
	this.instance_9 = new lib.det_12();
	this.instance_9.parent = this;
	this.instance_9.setTransform(263.1,112.8,0.589,0.793,30,0,0,-0.1,0.1);
	this.instance_9.alpha = 0;
	this.instance_9.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({x:268.4,y:120.7,alpha:1},3).to({x:264.1,y:119.8},22).to({x:262.1,y:117.8,alpha:0},25).wait(1));

	// det_10
	this.instance_10 = new lib.det_10();
	this.instance_10.parent = this;
	this.instance_10.setTransform(277.6,130.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({x:281.6,y:131.8},3).to({x:277.6,y:130.8},22).wait(26));

	// det_12
	this.instance_11 = new lib.det_12();
	this.instance_11.parent = this;
	this.instance_11.setTransform(156.1,119,0.589,0.793,30,0,0,-0.1,0.1);
	this.instance_11.alpha = 0;
	this.instance_11.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({x:158.1,y:121,alpha:1},3).to({x:156.1,y:119},7).to({alpha:0},40).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-173.2,-228.2,871.3,853.7);


(lib.det_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{st:1});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(60));

	// rndlt
	this.instance = new lib.rndlt();
	this.instance.parent = this;
	this.instance.setTransform(-20,-0.5,0.5,0.5,0,0,0,0,2.6);
	this.instance.alpha = 0;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:-0.1,regY:2.5,y:-0.6,alpha:0.398},7).to({regX:-0.2,regY:2.4,x:-20.1,alpha:0},5).to({regX:-0.3,regY:2.3,y:-0.7,alpha:0.262},6).to({alpha:0.461},8).to({regX:0,regY:2.6,x:-20,y:-0.5,alpha:0},33).wait(1));

	// rndlt
	this.instance_1 = new lib.rndlt();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-28.3,14,0.02,0.02,0,0,0,-5,5);
	this.instance_1.alpha = 0;
	this.instance_1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.03,scaleY:0.03,x:-28.4,y:14.1,alpha:0.488},26).to({scaleX:0.02,scaleY:0.02,x:-28.3,y:14,alpha:0},33).wait(1));

	// rndlt
	this.instance_2 = new lib.rndlt();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-3,3.3,0.025,0.025,0,0,0,0,2);
	this.instance_2.alpha = 0;
	this.instance_2.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:2.5,scaleX:0.04,scaleY:0.04,y:3.4,alpha:1},26).to({regY:2,scaleX:0.03,scaleY:0.03,y:3.3,alpha:0},33).wait(1));

	// br_2
	this.instance_3 = new lib.br_2();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-26.4,9.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regY:0.1,rotation:20,x:-28,y:8.7},5).wait(36).to({regY:0,rotation:0,x:-26.4,y:9.4},18).wait(1));

	// br_1
	this.instance_4 = new lib.br_1();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-9.9,2.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:-0.1,regY:0.1,rotation:-12,x:-10},5).wait(36).to({y:2.8},0).to({regX:0,regY:0,rotation:0,x:-9.9,y:2.7},18).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Al5IEQgBgfALgSQAQgdAOgLQgDgPAAgTQgBgmAKgTIAZgsIgmg4QgZglgBgVQAAgNAAgWIAAgTQgKgIgLgLQgVgVAAgNQAAgOALgVIAKgSIgBhaIgKgaIgBhaIgDgXIAKgQIgQgZIAAgXIAbgYQAggeAYgbQAlgsBOhRIAPAAIgFAXIAYgPQAfgQAXgDIA5gIIAXgPQAcgPAUgGQAigJARACIgBAMQg2AYgKAHQgGAFgGAIIgGAGIA3ADQA6AEAOAGQAVAKADAIIgQAEIgUgGIAUANQAUAPAFAIIAbADIADANIByAMIABANIgRASIAdBAIApASIgDASIgMAGIAoBBIAfANIABAPIgNAFIAWA1IATASIAAAbIgPAEIAPAOIgJAYQgRAMgZASQgwAmggAkQgkAohDA1Qg/AygoAXQgyAcgMAIQgWARgJASQgIARgDAgIgBAdIjBBLIiYA/QgCgMgBgQg");
	mask.setTransform(5.4,4.9);

	// pic
	this.instance_5 = new lib.pic();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-167,181);

	var maskedShapeInstanceList = [this.instance_5];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-526.9,-54.8,719.5,471.7);


(lib.btn_start = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_18 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(18).call(this.frame_18).wait(1));

	// btn_move
	this.btn_move = new lib.mc_btn();
	this.btn_move.parent = this;
	this.btn_move.setTransform(-153.5,223.1,1.192,1.192,0,0,0,-128.8,187.1);
	this.btn_move.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.btn_move).wait(1).to({regX:0,regY:0,scaleX:1.19,scaleY:1.19,x:0,y:0,alpha:0.025},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:0.102},0).wait(1).to({scaleX:1.15,scaleY:1.15,alpha:0.228},0).wait(1).to({scaleX:1.12,scaleY:1.12,alpha:0.394},0).wait(1).to({scaleX:1.08,scaleY:1.08,alpha:0.578},0).wait(1).to({scaleX:1.05,scaleY:1.05,alpha:0.751},0).wait(1).to({scaleX:1.02,scaleY:1.02,alpha:0.887},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.972},0).wait(1).to({regX:-128.8,regY:187.1,scaleX:1,scaleY:1,x:-128.8,y:187.1,alpha:1},0).to({scaleX:1.05,scaleY:1.05,x:-135.2,y:196.4},4).to({scaleX:1,scaleY:1,x:-128.8,y:187.1},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-251.2,-63.3,491.1,125.8);


(lib.bg_xy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mc_bg
	this.bg1 = new lib.mc_bg();
	this.bg1.parent = this;
	this.bg1.setTransform(0,0,1.1,1.1);
	this.bg1.alpha = 0.602;
	this.bg1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.bg1).wait(1));

	// mc_bg
	this.bg2 = new lib.mc_bg();
	this.bg2.parent = this;
	this.bg2.setTransform(0,0,1.1,1.1);
	this.bg2.filters = [new cjs.BlurFilter(17, 17, 1)];
	this.bg2.cache(-344,-304,692,612);

	this.timeline.addTween(cjs.Tween.get(this.bg2).wait(1));

}).prototype = getMCSymbolPrototype(lib.bg_xy, new cjs.Rectangle(-385,-341,778,690), null);


(lib.bg_move = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29));

	// bg_xy
	this.bg_xy = new lib.bg_xy();
	this.bg_xy.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.bg_xy).wait(2).to({x:4,y:2},0).wait(2).to({scaleX:1.01,scaleY:1.01,x:0,y:0},0).wait(2).to({scaleX:1,scaleY:1,y:-2},0).wait(2).to({regY:0.1,scaleX:1.03,scaleY:1.03,y:5},0).wait(2).to({regY:0,scaleX:1,scaleY:1,x:-4,y:0},0).wait(2).to({scaleX:1.02,scaleY:1.02,x:-0.9},0).wait(2).to({scaleX:1,scaleY:1,x:-6},0).wait(2).to({scaleX:1.02,scaleY:1.02,x:1},0).wait(2).to({scaleX:1,scaleY:1,x:-6},0).wait(2).to({x:-4,y:4},0).wait(2).to({x:-8,y:0},0).wait(2).to({scaleX:1.04,scaleY:1.04,x:-4,y:-4.9},0).wait(2).to({scaleX:1,scaleY:1,x:-3,y:0},0).wait(2).to({x:-8},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-385,-341,778,690);


(lib.tel = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gdn_tl = function() {
			this.stop();
		}

		setTimeout(this.gdn_tl.bind(this), 30000);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(120));

	// mc_hand
	this.mc_hand = new lib.mc_hand();
	this.mc_hand.parent = this;
	this.mc_hand.setTransform(-101.9,-6,1,1,0,0,0,-52,-22);

	this.timeline.addTween(cjs.Tween.get(this.mc_hand).wait(1).to({regX:5,regY:0.8,x:-44.9,y:16.8},0).wait(4).to({y:16.9},0).wait(2).to({x:-45},0).wait(2).to({y:17},0).wait(2).to({y:17.1},0).wait(1).to({x:-45.1},0).wait(1).to({y:17.2},0).wait(1).to({y:17.3},0).wait(1).to({x:-45.2},0).wait(1).to({y:17.4},0).wait(1).to({y:17.5},0).wait(1).to({x:-45.3,y:17.6},0).wait(2).to({x:-45.4,y:17.7},0).wait(1).to({y:17.8},0).wait(1).to({x:-45.5,y:17.9},0).wait(1).to({y:18},0).wait(1).to({x:-45.6,y:18.1},0).wait(1).to({y:18.2},0).wait(1).to({x:-45.7,y:18.3},0).wait(1).to({y:18.4},0).wait(1).to({x:-45.8,y:18.5},0).wait(1).to({y:18.6},0).wait(1).to({x:-45.9,y:18.8},0).wait(1).to({y:18.9},0).wait(1).to({x:-46,y:19},0).wait(1).to({y:19.1},0).wait(1).to({x:-46.1,y:19.2},0).wait(1).to({x:-46.2,y:19.3},0).wait(1).to({y:19.4},0).wait(1).to({x:-46.3,y:19.5},0).wait(1).to({y:19.6},0).wait(1).to({x:-46.4,y:19.7},0).wait(1).to({y:19.8},0).wait(1).to({x:-46.5,y:19.9},0).wait(1).to({y:20},0).wait(1).to({x:-46.6,y:20.1},0).wait(1).to({y:20.2},0).wait(1).to({y:20.3},0).wait(1).to({x:-46.7},0).wait(1).to({y:20.4},0).wait(1).to({y:20.5},0).wait(1).to({x:-46.8},0).wait(1).to({y:20.6},0).wait(2).to({y:20.7},0).wait(1).to({x:-46.9},0).wait(2).to({y:20.8},0).wait(4).to({regX:-52,regY:-22,x:-103.9,y:-2},0).wait(1).to({regX:5,regY:0.8,x:-46.9,y:20.8},0).wait(4).to({y:20.7},0).wait(2).to({x:-46.8},0).wait(2).to({y:20.6},0).wait(2).to({y:20.5},0).wait(1).to({x:-46.7},0).wait(1).to({y:20.4},0).wait(2).to({x:-46.6,y:20.3},0).wait(1).to({y:20.2},0).wait(1).to({y:20.1},0).wait(1).to({x:-46.5},0).wait(1).to({y:20},0).wait(1).to({y:19.9},0).wait(1).to({x:-46.4,y:19.8},0).wait(1).to({y:19.7},0).wait(1).to({x:-46.3,y:19.6},0).wait(1).to({y:19.5},0).wait(1).to({x:-46.2,y:19.4},0).wait(1).to({y:19.3},0).wait(1).to({x:-46.1,y:19.2},0).wait(1).to({y:19.1},0).wait(1).to({x:-46,y:19},0).wait(1).to({x:-45.9,y:18.9},0).wait(1).to({y:18.8},0).wait(1).to({x:-45.8,y:18.7},0).wait(1).to({y:18.6},0).wait(1).to({x:-45.7,y:18.5},0).wait(1).to({y:18.3},0).wait(1).to({x:-45.6,y:18.2},0).wait(1).to({y:18.1},0).wait(1).to({x:-45.5,y:18},0).wait(1).to({y:17.9},0).wait(1).to({x:-45.4,y:17.8},0).wait(1).to({y:17.7},0).wait(1).to({x:-45.3,y:17.6},0).wait(2).to({x:-45.2,y:17.5},0).wait(1).to({y:17.4},0).wait(1).to({y:17.3},0).wait(1).to({x:-45.1},0).wait(1).to({y:17.2},0).wait(1).to({y:17.1},0).wait(1).to({x:-45},0).wait(1).to({y:17},0).wait(2).to({y:16.9},0).wait(1).to({x:-44.9},0).wait(2).to({y:16.8},0).wait(4).to({regX:-52,regY:-22,x:-101.9,y:-6},0).wait(1));

	// det_6
	this.instance = new lib.det_6();
	this.instance.parent = this;
	this.instance.setTransform(130.6,-125.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:-19.3,regY:15,x:111.2,y:-110.6},0).wait(4).to({y:-110.5},0).wait(3).to({x:111.1},0).wait(1).to({y:-110.4},0).wait(2).to({x:111,y:-110.3},0).wait(2).to({y:-110.2},0).wait(1).to({x:110.9,y:-110.1},0).wait(2).to({x:110.8,y:-110},0).wait(1).to({x:110.7,y:-109.9},0).wait(1).to({y:-109.8},0).wait(1).to({x:110.6},0).wait(1).to({y:-109.7},0).wait(1).to({x:110.5,y:-109.6},0).wait(1).to({x:110.4,y:-109.5},0).wait(1).to({x:110.3,y:-109.4},0).wait(1).to({y:-109.3},0).wait(1).to({x:110.2,y:-109.2},0).wait(1).to({x:110.1,y:-109.1},0).wait(1).to({x:110,y:-109},0).wait(1).to({x:109.9,y:-108.9},0).wait(1).to({y:-108.8},0).wait(1).to({x:109.8,y:-108.6},0).wait(1).to({x:109.7,y:-108.5},0).wait(1).to({x:109.6,y:-108.4},0).wait(1).to({x:109.5,y:-108.3},0).wait(1).to({x:109.4,y:-108.2},0).wait(1).to({y:-108.1},0).wait(1).to({x:109.3,y:-108},0).wait(1).to({x:109.2,y:-107.9},0).wait(1).to({x:109.1,y:-107.8},0).wait(1).to({y:-107.7},0).wait(1).to({x:109,y:-107.6},0).wait(1).to({x:108.9,y:-107.5},0).wait(1).to({x:108.8,y:-107.4},0).wait(1).to({y:-107.3},0).wait(1).to({x:108.7,y:-107.2},0).wait(1).to({y:-107.1},0).wait(1).to({x:108.6},0).wait(1).to({x:108.5,y:-107},0).wait(1).to({y:-106.9},0).wait(2).to({x:108.4,y:-106.8},0).wait(2).to({y:-106.7},0).wait(1).to({x:108.3},0).wait(2).to({y:-106.6},0).wait(4).to({regX:0,regY:0,x:127.6,y:-121.6},0).wait(1).to({regX:-19.3,regY:15,x:108.3,y:-106.6},0).wait(4).to({y:-106.7},0).wait(3).to({x:108.4},0).wait(1).to({y:-106.8},0).wait(2).to({x:108.5,y:-106.9},0).wait(2).to({y:-107},0).wait(1).to({x:108.6},0).wait(1).to({y:-107.1},0).wait(1).to({x:108.7,y:-107.2},0).wait(1).to({y:-107.3},0).wait(1).to({x:108.8},0).wait(1).to({x:108.9,y:-107.4},0).wait(1).to({y:-107.5},0).wait(1).to({x:109,y:-107.6},0).wait(1).to({x:109.1,y:-107.7},0).wait(1).to({y:-107.8},0).wait(1).to({x:109.2,y:-107.9},0).wait(1).to({x:109.3,y:-108},0).wait(1).to({x:109.4,y:-108.1},0).wait(1).to({y:-108.2},0).wait(1).to({x:109.5,y:-108.3},0).wait(1).to({x:109.6,y:-108.4},0).wait(1).to({x:109.7,y:-108.5},0).wait(1).to({x:109.8,y:-108.6},0).wait(1).to({y:-108.7},0).wait(1).to({x:109.9,y:-108.8},0).wait(1).to({x:110,y:-108.9},0).wait(1).to({x:110.1,y:-109.1},0).wait(1).to({x:110.2,y:-109.2},0).wait(1).to({y:-109.3},0).wait(1).to({x:110.3,y:-109.4},0).wait(1).to({x:110.4,y:-109.5},0).wait(1).to({x:110.5,y:-109.6},0).wait(1).to({y:-109.7},0).wait(1).to({x:110.6,y:-109.8},0).wait(1).to({x:110.7},0).wait(1).to({y:-109.9},0).wait(1).to({x:110.8,y:-110},0).wait(1).to({x:110.9,y:-110.1},0).wait(2).to({x:111,y:-110.2},0).wait(1).to({y:-110.3},0).wait(2).to({x:111.1,y:-110.4},0).wait(2).to({x:111.2,y:-110.5},0).wait(3).to({y:-110.6},0).wait(4).to({regX:0,regY:0,x:130.6,y:-125.6},0).wait(1));

	// det_1
	this.gol = new lib.det_1();
	this.gol.parent = this;
	this.gol.setTransform(62.6,-176.1);

	this.timeline.addTween(cjs.Tween.get(this.gol).wait(1).to({regX:-11.6,regY:3.7,x:51,y:-172.4},0).wait(2).to({y:-172.3},0).wait(2).to({x:50.9,y:-172.2},0).wait(2).to({y:-172.1},0).wait(1).to({x:50.8,y:-172},0).wait(1).to({y:-171.9},0).wait(1).to({x:50.7,y:-171.8},0).wait(1).to({x:50.6,y:-171.6},0).wait(1).to({y:-171.5},0).wait(1).to({x:50.5,y:-171.3},0).wait(1).to({x:50.4,y:-171.1},0).wait(1).to({x:50.3,y:-171},0).wait(1).to({y:-170.8},0).wait(1).to({x:50.2,y:-170.6},0).wait(1).to({x:50.1,y:-170.3},0).wait(1).to({x:50,y:-170.1},0).wait(1).to({x:49.8,y:-169.9},0).wait(1).to({x:49.7,y:-169.6},0).wait(1).to({x:49.6,y:-169.3},0).wait(1).to({x:49.5,y:-169.1},0).wait(1).to({x:49.4,y:-168.8},0).wait(1).to({x:49.2,y:-168.5},0).wait(1).to({x:49.1,y:-168.2},0).wait(1).to({x:49,y:-167.9},0).wait(1).to({x:48.8,y:-167.6},0).wait(1).to({x:48.7,y:-167.3},0).wait(1).to({x:48.5,y:-167},0).wait(1).to({x:48.4,y:-166.7},0).wait(1).to({x:48.3,y:-166.4},0).wait(1).to({x:48.1,y:-166.1},0).wait(1).to({x:48,y:-165.8},0).wait(1).to({x:47.9,y:-165.5},0).wait(1).to({x:47.7,y:-165.2},0).wait(1).to({x:47.6,y:-164.9},0).wait(1).to({x:47.5,y:-164.6},0).wait(1).to({x:47.3,y:-164.3},0).wait(1).to({x:47.2,y:-164.1},0).wait(1).to({x:47.1,y:-163.8},0).wait(1).to({x:47,y:-163.6},0).wait(1).to({x:46.9,y:-163.3},0).wait(1).to({x:46.8,y:-163.1},0).wait(1).to({x:46.7,y:-162.9},0).wait(1).to({x:46.6,y:-162.7},0).wait(1).to({x:46.5,y:-162.5},0).wait(1).to({x:46.4,y:-162.3},0).wait(1).to({x:46.3,y:-162.2},0).wait(1).to({y:-162},0).wait(1).to({x:46.2,y:-161.9},0).wait(1).to({y:-161.8},0).wait(1).to({x:46.1,y:-161.7},0).wait(1).to({y:-161.6},0).wait(1).to({y:-161.5},0).wait(1).to({x:46},0).wait(1).to({y:-161.4},0).wait(2).to({regX:0,regY:0,x:57.6,y:-165.1},0).wait(1).to({regX:-11.6,regY:3.7,x:46,y:-161.4},0).wait(2).to({y:-161.5},0).wait(2).to({x:46.1,y:-161.6},0).wait(2).to({y:-161.7},0).wait(1).to({x:46.2,y:-161.8},0).wait(1).to({y:-161.9},0).wait(1).to({x:46.3,y:-162},0).wait(1).to({y:-162.1},0).wait(1).to({x:46.4,y:-162.3},0).wait(1).to({x:46.5,y:-162.4},0).wait(1).to({x:46.6,y:-162.6},0).wait(1).to({y:-162.8},0).wait(1).to({x:46.7,y:-163},0).wait(1).to({x:46.8,y:-163.2},0).wait(1).to({x:46.9,y:-163.4},0).wait(1).to({x:47,y:-163.6},0).wait(1).to({x:47.1,y:-163.9},0).wait(1).to({x:47.2,y:-164.1},0).wait(1).to({x:47.3,y:-164.4},0).wait(1).to({x:47.5,y:-164.6},0).wait(1).to({x:47.6,y:-164.9},0).wait(1).to({x:47.7,y:-165.2},0).wait(1).to({x:47.8,y:-165.5},0).wait(1).to({x:48,y:-165.7},0).wait(1).to({x:48.1,y:-166},0).wait(1).to({x:48.2,y:-166.3},0).wait(1).to({x:48.4,y:-166.6},0).wait(1).to({x:48.5,y:-166.9},0).wait(1).to({x:48.7,y:-167.2},0).wait(1).to({x:48.8,y:-167.5},0).wait(1).to({x:48.9,y:-167.8},0).wait(1).to({x:49.1,y:-168.1},0).wait(1).to({x:49.2,y:-168.4},0).wait(1).to({x:49.3,y:-168.7},0).wait(1).to({x:49.5,y:-169},0).wait(1).to({x:49.6,y:-169.3},0).wait(1).to({x:49.7,y:-169.6},0).wait(1).to({x:49.8,y:-169.8},0).wait(1).to({x:49.9,y:-170.1},0).wait(1).to({x:50,y:-170.3},0).wait(1).to({x:50.2,y:-170.5},0).wait(1).to({x:50.3,y:-170.8},0).wait(1).to({y:-171},0).wait(1).to({x:50.4,y:-171.2},0).wait(1).to({x:50.5,y:-171.3},0).wait(1).to({x:50.6,y:-171.5},0).wait(1).to({x:50.7,y:-171.7},0).wait(1).to({y:-171.8},0).wait(1).to({x:50.8,y:-171.9},0).wait(1).to({y:-172},0).wait(1).to({x:50.9,y:-172.1},0).wait(1).to({y:-172.2},0).wait(1).to({y:-172.3},0).wait(1).to({x:51},0).wait(1).to({y:-172.4},0).wait(2).to({regX:0,regY:0,x:62.6,y:-176.1},0).wait(1));

	// det_7
	this.instance_1 = new lib.det_7();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-102,-5.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:63,regY:-7,x:-39,y:-12.6},0).wait(6).to({y:-12.5},0).wait(3).to({x:-39.1,y:-12.4},0).wait(2).to({y:-12.3},0).wait(2).to({x:-39.2,y:-12.2},0).wait(1).to({y:-12.1},0).wait(2).to({x:-39.3,y:-12},0).wait(1).to({y:-11.9},0).wait(1).to({x:-39.4,y:-11.8},0).wait(1).to({y:-11.7},0).wait(1).to({x:-39.5,y:-11.6},0).wait(1).to({y:-11.5},0).wait(1).to({x:-39.6,y:-11.4},0).wait(1).to({y:-11.3},0).wait(1).to({x:-39.7,y:-11.2},0).wait(1).to({y:-11.1},0).wait(1).to({x:-39.8,y:-11},0).wait(1).to({y:-10.9},0).wait(1).to({x:-39.9,y:-10.8},0).wait(1).to({y:-10.7},0).wait(1).to({x:-40,y:-10.6},0).wait(1).to({y:-10.5},0).wait(1).to({x:-40.1,y:-10.4},0).wait(1).to({x:-40.2,y:-10.2},0).wait(1).to({y:-10.1},0).wait(1).to({x:-40.3,y:-10},0).wait(1).to({y:-9.9},0).wait(1).to({x:-40.4,y:-9.8},0).wait(1).to({y:-9.7},0).wait(1).to({x:-40.5,y:-9.6},0).wait(1).to({y:-9.5},0).wait(1).to({x:-40.6,y:-9.4},0).wait(1).to({y:-9.3},0).wait(2).to({x:-40.7,y:-9.2},0).wait(1).to({y:-9.1},0).wait(1).to({x:-40.8,y:-9},0).wait(2).to({y:-8.9},0).wait(2).to({x:-40.9,y:-8.8},0).wait(2).to({y:-8.7},0).wait(6).to({regX:0,regY:0,x:-104,y:-1.7},0).wait(1).to({regX:63,regY:-7,x:-40.9,y:-8.7},0).wait(6).to({y:-8.8},0).wait(3).to({x:-40.8,y:-8.9},0).wait(2).to({y:-9},0).wait(2).to({x:-40.7,y:-9.1},0).wait(1).to({y:-9.2},0).wait(2).to({x:-40.6,y:-9.3},0).wait(1).to({y:-9.4},0).wait(1).to({x:-40.5,y:-9.5},0).wait(2).to({y:-9.6},0).wait(1).to({x:-40.4,y:-9.7},0).wait(1).to({y:-9.8},0).wait(1).to({x:-40.3,y:-9.9},0).wait(1).to({y:-10},0).wait(1).to({x:-40.2,y:-10.1},0).wait(1).to({y:-10.2},0).wait(1).to({x:-40.1,y:-10.3},0).wait(1).to({y:-10.4},0).wait(1).to({x:-40,y:-10.6},0).wait(1).to({x:-39.9,y:-10.7},0).wait(1).to({y:-10.8},0).wait(1).to({x:-39.8,y:-10.9},0).wait(1).to({y:-11},0).wait(1).to({x:-39.7,y:-11.1},0).wait(1).to({y:-11.2},0).wait(1).to({x:-39.6,y:-11.3},0).wait(1).to({y:-11.4},0).wait(1).to({x:-39.5,y:-11.5},0).wait(1).to({y:-11.6},0).wait(1).to({x:-39.4,y:-11.7},0).wait(1).to({y:-11.8},0).wait(1).to({x:-39.3,y:-11.9},0).wait(1).to({y:-12},0).wait(1).to({x:-39.2,y:-12.1},0).wait(2).to({y:-12.2},0).wait(1).to({x:-39.1,y:-12.3},0).wait(2).to({y:-12.4},0).wait(2).to({x:-39,y:-12.5},0).wait(2).to({y:-12.6},0).wait(6).to({regX:0,regY:0,x:-102,y:-5.7},0).wait(1));

	// det_8
	this.instance_2 = new lib.det_8();
	this.instance_2.parent = this;
	this.instance_2.setTransform(47.1,109.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:-15,regY:-32.8,x:32.1,y:76.9},0).wait(58).to({regX:0,regY:0,x:47.1,y:109.7},0).wait(1).to({regX:-15,regY:-32.8,x:32.1,y:76.9},0).wait(59).to({regX:0,regY:0,x:47.1,y:109.7},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-464.3,-245.3,722.9,486.1);


(lib.shake_tel = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{shake:1});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(9));

	// tel
	this.tel = new lib.tel();
	this.tel.parent = this;
	this.tel.setTransform(-102.7,-2.6,1,1,0,0,0,-102.7,-2.6);

	this.timeline.addTween(cjs.Tween.get(this.tel).wait(9));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-464.3,-245.3,722.9,486.1);


(lib.push = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(15));

	// fire
	this.fire = new lib.fire();
	this.fire.parent = this;
	this.fire.setTransform(178.7,151.2,1,1,0,0,0,182.2,156.2);

	this.timeline.addTween(cjs.Tween.get(this.fire).wait(2).to({x:174.4,y:147.8},0).wait(2).to({x:178.7,y:151.2},0).wait(2).to({regX:182.1,scaleX:1.04,scaleY:1.04,x:172.1,y:148.3},0).wait(2).to({regX:182.2,scaleX:1,scaleY:1,x:178.7,y:151.2},0).wait(2).to({regX:182.1,scaleX:1.02,scaleY:1.02,x:171.4,y:146.9},0).wait(2).to({regX:182.2,scaleX:1,scaleY:1,x:178.7,y:151.2},0).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-176.7,-233.2,871.3,837.4);


(lib.man = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// push
	this.push = new lib.push();
	this.push.parent = this;
	this.push.setTransform(11.5,-27.1,1,1,0,0,0,182.2,156.2);

	this.timeline.addTween(cjs.Tween.get(this.push).wait(30));

	// tel
	this.shake_tel = new lib.shake_tel();
	this.shake_tel.parent = this;
	this.shake_tel.setTransform(115.3,-3.7,1,1,0,0,0,-95,-2.6);

	this.timeline.addTween(cjs.Tween.get(this.shake_tel).wait(30));

	// mc_biglt
	this.mc_biglt = new lib.mc_biglt();
	this.mc_biglt.parent = this;
	this.mc_biglt.setTransform(212,-29);

	this.timeline.addTween(cjs.Tween.get(this.mc_biglt).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-347.4,-416.5,871.3,837.4);


(lib.bg_shake = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gdn = function() {
			this.stop();
		}

		setTimeout(this.gdn.bind(this), 30000);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(215));

	// bg_move
	this.bg_move = new lib.bg_move();
	this.bg_move.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.bg_move).to({x:-61},24).to({x:58},125).to({x:0},65).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-385,-341,778,690);


(lib.mc_man = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// man
	this.man = new lib.man();
	this.man.parent = this;
	this.man.setTransform(-95.8,-3.7,1,1,0,0,0,11.5,0);

	this.timeline.addTween(cjs.Tween.get(this.man).to({regX:11.3,regY:-0.1,scaleX:1.14,scaleY:1.14,x:-108.9,y:-3.8},24).to({regX:11.5,regY:0,scaleX:1,scaleY:1,x:-80.8,y:-3.7},125).to({x:-95.8},65).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-454.7,-420.2,871.3,837.4);


// stage content:
(lib._300x600_Graves = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{go:4});

	// timeline functions:
	this.frame_1 = function() {
		var gdnCount = false;

		this.gdn = function() {
			gdnCount = true;
			this.gotoAndStop(1);
			this.stopAll();
		}

		this.stopAll = function() {

			this.mc_man.gotoAndStop(0);
			this.man.gotoAndStop(0);
			this.mc_man.man.shake_tel.tel.stop();
			this.mc_man.man.shake_tel.tel.mc_hand.stop();
			this.mc_man.man.push.fire.stop();

			this.bg_shake.stop();
			this.logo.gotoAndStop(0);
			this.rndlt.gotoAndStop(0);

			this.sm.sm1.gotoAndStop(0);
			this.sm.sm2.gotoAndStop(0);

			this.sm0.sm1.gotoAndStop(0);
			this.sm0.sm2.gotoAndStop(0);

		}

		setTimeout(this.gdn.bind(this), 30000);

		this.cta.addEventListener("click", mainMouseClickHandler.bind(this));

		function mainMouseClickHandler()
		{
			window.open(clickTag, '_blank');
		}

		this.btn_go.addEventListener("mouseover", btnMouseOverHandler.bind(this));
		this.btn_go.addEventListener("mouseout", btnMouseOutHandler.bind(this));
		this.btn_go.addEventListener("click", btnMouseClickHandler.bind(this));

		function btnMouseOverHandler()
		{
			if (gdnCount == false) {
			this.btn_start.btn_move.gotoAndPlay("over");
			this.btn_start.btn_move.btn.btn_mv.gotoAndPlay("over");
			}
		}

		function btnMouseOutHandler()
		{
			if (gdnCount == false) {
			this.btn_start.btn_move.gotoAndPlay("out");
			this.btn_start.btn_move.btn.btn_mv.gotoAndPlay("out");
			}
		}

		function btnMouseClickHandler()
		{
			window.open(clickTag, '_blank');
		}
	}
	this.frame_4 = function() {
		//var choice = Math.round(Math.random() * 90);
		//this.gotoAndPlay(choice);
	}
	this.frame_17 = function() {
		this.mc_man.man.push.fire.gotoAndPlay("fire");
		this.mc_man.man.shake_tel.gotoAndPlay("shake");
		this.mc_man.man.shake_tel.tel.gol.gotoAndPlay("st");

		var rndBg = Math.round(Math.random() * 10);
		this.bg_shake.bg_move.gotoAndPlay(rndBg);
		this.mc_man.man.mc_biglt.gotoAndPlay(rndBg);

		this.mc_biglt.gotoAndPlay(rndBg);

		this.mc_man.man.push.gotoAndPlay(rndBg);
	}
	this.frame_20 = function() {
		this.mc_man.man.push.fire.gotoAndPlay("fire");
		this.mc_man.man.shake_tel.gotoAndPlay("shake");
		this.mc_man.man.shake_tel.tel.gol.gotoAndPlay("st");

		var rndBg = Math.round(Math.random() * 10);
		this.bg_shake.bg_move.gotoAndPlay(rndBg);
		this.mc_man.man.mc_biglt.gotoAndPlay(rndBg);

		this.mc_biglt.gotoAndPlay(rndBg);

		this.mc_man.man.push.gotoAndPlay(rndBg);
	}
	this.frame_32 = function() {
		this.mc_man.man.shake_tel.tel.mc_hand.gotoAndPlay("gls");
	}
	this.frame_99 = function() {
		this.gotoAndPlay("go");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3).call(this.frame_4).wait(13).call(this.frame_17).wait(3).call(this.frame_20).wait(12).call(this.frame_32).wait(67).call(this.frame_99).wait(1));

	// link
	this.btn_go = new lib.link();
	this.btn_go.parent = this;
	this.btn_go.setTransform(150,465.5,0.667,0.083,0,0,0,150,300.6);
	new cjs.ButtonHelper(this.btn_go, 0, 1, 2, false, new lib.link(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn_go).wait(100));

	// link
	this.cta = new lib.link();
	this.cta.parent = this;
	this.cta.setTransform(150,300,1,1,0,0,0,150,299.9);
	new cjs.ButtonHelper(this.cta, 0, 1, 2, false, new lib.link(), 3);

	this.timeline.addTween(cjs.Tween.get(this.cta).wait(100));

	// rndlt
	this.rndlt = new lib.rndlt_n();
	this.rndlt.parent = this;
	this.rndlt.setTransform(214.8,85.6);
	this.rndlt.alpha = 0.5;
	this.rndlt.compositeOperation = "lighter";
	this.rndlt._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt).wait(39).to({_off:false},0).wait(61));

	// 12
	this.instance = new lib._12();
	this.instance.parent = this;
	this.instance.setTransform(267.4,581.2,0.5,0.5,0,0,0,0.2,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(100));

	// btn
	this.btn_start = new lib.btn_start();
	this.btn_start.parent = this;
	this.btn_start.setTransform(21.2,657.6,1,1,0,0,0,-128.8,187.1);

	this.timeline.addTween(cjs.Tween.get(this.btn_start).wait(100));

	// riot_logo
	this.instance_1 = new lib.riot_logo();
	this.instance_1.parent = this;
	this.instance_1.setTransform(150.1,548.5,0.5,0.5,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// rndlt
	this.rndlt_1 = new lib.rndlt_n();
	this.rndlt_1.parent = this;
	this.rndlt_1.setTransform(300.8,365.6);
	this.rndlt_1.alpha = 0.5;
	this.rndlt_1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.rndlt_1).wait(100));

	// mc_biglt
	this.mc_biglt = new lib.mc_biglt();
	this.mc_biglt.parent = this;
	this.mc_biglt.setTransform(150,465.5);
	this.mc_biglt.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get(this.mc_biglt).wait(100));

	// rndlt
	this.rndlt_2 = new lib.rndlt_n();
	this.rndlt_2.parent = this;
	this.rndlt_2.setTransform(57.9,466.4,1,1,0,0,180);
	this.rndlt_2.alpha = 0.5;
	this.rndlt_2.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.rndlt_2).wait(100));

	// line
	this.instance_2 = new lib.mc_line();
	this.instance_2.parent = this;
	this.instance_2.setTransform(150,456.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// man
	this.mc_man = new lib.mc_man();
	this.mc_man.parent = this;
	this.mc_man.setTransform(1.1,270.8,0.582,0.582,0,0,0,-229.6,-26.2);

	this.timeline.addTween(cjs.Tween.get(this.mc_man).wait(100));

	// smn
	this.sm = new lib.smoke_1();
	this.sm.parent = this;
	this.sm.setTransform(223.3,277.7,1.506,1.506,-90);

	this.timeline.addTween(cjs.Tween.get(this.sm).wait(100));

	// logo
	this.logo = new lib.mc_logo();
	this.logo.parent = this;
	this.logo.setTransform(343.3,311.2,0.997,0.997,0,0,0,193.9,242);

	this.timeline.addTween(cjs.Tween.get(this.logo).wait(100));

	// smn
	this.sm0 = new lib.smoke_1();
	this.sm0.parent = this;
	this.sm0.setTransform(118.6,231.6);

	this.timeline.addTween(cjs.Tween.get(this.sm0).wait(100));

	// grd
	this.instance_3 = new lib.grd();
	this.instance_3.parent = this;
	this.instance_3.setTransform(300,81,1,1,0,0,0,0,81);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

	// bg_shake
	this.bg_shake = new lib.bg_shake();
	this.bg_shake.parent = this;
	this.bg_shake.setTransform(131,282);

	this.timeline.addTween(cjs.Tween.get(this.bg_shake).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-174.7,-49.4,1060.9,978.4);
// library properties:
lib.properties = {
	width: 300,
	height: 600,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/bg.jpg?1482484190328", id:"bg"},
		{src:"images/new_Graves.jpg?1482484190328", id:"new_Graves"},
		{src:"images/rnd_lt.png?1482484190328", id:"rnd_lt"},
		{src:"images/smoke.png?1482484190328", id:"smoke"},
		{src:"images/vsp.png?1482484190328", id:"vsp"}
	],
	preloads: []
};




})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{}, AdobeAn = AdobeAn||{});
var lib, images, createjs, ss, AdobeAn;
