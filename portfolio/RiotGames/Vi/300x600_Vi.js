(function (lib, img, cjs, ss, an) {

var p; // shortcut to reference prototypes
lib.ssMetadata = [];


// symbols:



(lib.bg = function() {
	this.initialize(img.bg);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,340,534);


(lib.dev = function() {
	this.initialize(img.dev);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,498,563);


(lib.lightning1 = function() {
	this.initialize(img.lightning1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,200,360);


(lib.plsmoke = function() {
	this.initialize(img.plsmoke);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,249);


(lib.rnd_lt = function() {
	this.initialize(img.rnd_lt);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,200,200);


(lib.smoke = function() {
	this.initialize(img.smoke);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,113,105);// helper functions:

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


(lib.Символ22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// СТАНЬ НОВОЙ ЛЕГЕНДОЙ! (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AL1BTIgCgHIgGgJQgEgFgFgDQgEgDgHAAIgzAAQgHAAgEADQgFADgEAFIgGAJIgCAHIgBAAIAAgrIADAAIAFAAIABgDIAjhYIATAAIAkBYIACACIADABIAGAAIAAArgALTAoIgZg/IgXA/IAwAAgAP9A3QgEgEABgFQgBgFAEgDQADgDAGgBQAFABAEADQAEADAAAFQAAAFgEAEQgEADgFAAQgGAAgDgDgAMbAzQgMgIgGgMQgHgMAAgQQABgPAGgNQAIgNAMgIQANgHARgBQAQABAMAHQAMAHAGAMQAHANgBAOQAAAQgGANQgIANgMAIQgNAIgRAAQgQAAgMgHgAMpghQgHAEgEAIQgEAJAAALQAAAMAEAKQAEAKAIAFQAGAFALABQAIgBAHgEQAHgEADgJQAEgIAAgLQAAgMgEgJQgEgKgHgGQgIgFgKAAQgIAAgGAEgAhiAzQgMgIgGgMQgGgMgBgQQAAgPAIgNQAHgNANgIQAMgHARgBQAQABAMAHQAMAHAGAMQAGANAAAOQABAQgIANQgGANgNAIQgNAIgQAAQgRAAgMgHgAhVghQgGAEgEAIQgEAJAAALQAAAMAEAKQAEAKAHAFQAIAFAKABQAIgBAHgEQAGgEAEgJQAEgIAAgLQAAgMgEgJQgEgKgHgGQgHgFgLAAQgIAAgHAEgAlDAzQgMgIgGgMQgGgMgBgQQAAgPAIgNQAHgNANgIQAMgHARgBQAQABAMAHQAMAHAGAMQAGANAAAOQABAQgIANQgGANgNAIQgNAIgQAAQgRAAgMgHgAk2ghQgGAEgEAIQgEAJAAALQAAAMAEAKQAEAKAHAFQAIAFAKABQAIgBAHgEQAGgEAEgJQAEgIAAgLQAAgMgEgJQgEgKgHgGQgHgFgLAAQgIAAgHAEgAv4A2QgLgFgGgHQgHgIgDgKQgEgJAAgLQAAgKAEgLQADgKAIgIQAHgJALgFQAMgFAOAAQALABAHACIALAEIAAAfQgEgKgHgGQgJgFgLAAQgKAAgHAFQgHAFgFAJQgEAJAAAKQAAALAEAJQAFAKAHAFQAIAFAKAAQAIAAAJgEQAJgFAGgHIAAASQgGAHgJAEQgKAEgLAAQgNAAgKgEgAPAA4IAEgCQACgBABgEQACgEAAgHIAAg0IgvA3QAAAGABADIAEAEIADACIgnAAIADgCQACgBABgEQACgEAAgHIAAhHQAAgIgCgDQgBgEgCgCIgDgBIAnAAIgCABQgCACgCAEQgCADAAAIIAAAzIAvg2QAAgGgCgDQgBgEgCgBIgEgBIAoAAIgCABQgDACgBADQgCAEAAAIIAABHQAAAHACAEQABAEADABIACACgAJVA4IADgBIAEgFQACgEAAgIIAAgdIguAAIAAAdQgBAIACAEIAEAFIADABIgpAAIADgBIAEgFQACgEAAgIIAAhHQAAgIgCgEIgDgFIgEgBIApAAIgDABQgCABgCAEQgCAEABAIIAAAcIAuAAIAAgcQAAgIgCgEQgCgEgCgBIgDgBIApAAIgEABIgDAFQgCAEAAAIIAABHQAAAHACAEQABAEACACIAEABgAG4A4IADgBIADgGQACgEABgIIAAhGQgBgIgCgEIgEgFIgEgBIBKAAIAAAdIgDgHQgCgDgEgCQgEgCgHAAIgVAAIAAAfIASAAIAIgBIAEgDIACgCIAAAZIgCgCIgDgCIgIgBIgTAAIAAAgIAXAAQAGAAAFgCQAFgBADgEIAGgIIgFAegAFmA4IAEgCQACgBABgEQACgEAAgIIAAhGQAAgIgDgEQgCgDgCgCIgEgBIBLAAIAAAcIgEgGQgCgDgEgCQgEgCgHAAIgUAAIAABKQAAAHABAEQACAEACABIADACgAEPA4IACgBIAEgGQACgEAAgIIAAhGQAAgIgCgEIgFgFIgDgBIBKAAIAAAdIgEgHQgCgDgDgCQgFgCgGAAIgVAAIAAAfIASAAIAIgBIAEgDIABgCIAAAZIgBgCIgEgCIgIgBIgSAAIAAAgIAWAAQAHAAAEgCQAFgBAEgEIAGgIIgGAegADcA4IACgBIAEgCQABgCAAgDIgBgDIgCgFIgXg5IgVA5IgCAFIgBADQAAADACACIADACIACABIglAAIADgCIAFgFQAEgFAEgJIAihWIAQAAIAjBXQAEAJADAEIAGAFIADACgABDA4IADgCQACgBACgEQABgEAAgHIAAg0IguA3QgBAGACADIADAEIAEACIgnAAIACgCQACgBABgEQACgEAAgHIAAhHQAAgIgCgDQgBgEgCgCIgCgBIAnAAIgDABQgCACgCAEQgBADAAAIIAAAzIAug2QAAgGgBgDQgCgEgCgBIgDgBIAoAAIgDABQgCACgBADQgCAEAAAIIAABHQAAAHACAEQABAEACABIADACgAjiA4IADgBQACgCABgEQACgEAAgIIAAhGQAAgIgCgDQgCgEgCgCIgEgBIA3AAQALAAAHAEQAGADAEAGQADAGAAAHQAAAFgCAGQgDAFgDAEQgFADgGACQAIAAAFAEQAGAEACAGQADAGAAAHQAAAHgDAHQgEAGgHAEQgHAFgLAAgAjDApIARAAQAGAAAEgCQAEgDACgDQABgEAAgEQAAgIgFgFQgEgEgKgBIgPAAgAjDgGIAPAAQAHAAAEgFQADgEAAgHQAAgGgDgEQgFgEgHAAIgOAAgAmQA4IAEgBIADgFQACgEAAgIIAAgdIguAAIAAAdQAAAIABAEIAFAFIACABIgoAAIADgBIADgFQACgEAAgIIAAhHQAAgIgCgEIgDgFIgDgBIAoAAIgCABQgCABgDAEQgBAEAAAIIAAAcIAuAAIAAgcQAAgIgCgEQgBgEgCgBIgEgBIApAAIgDABIgDAFQgCAEAAAIIAABHQAAAHACAEQABAEACACIADABgApXA4IADgCQACgCACgEQABgDABgIIAAhHQgBgHgBgDQgBgEgDgBIgDgCIAnAAIgDACQgCABgBAEQgCAEgBAGIAAAXIAQAAQANABAJAEQAIAEAFAHQADAHAAAJQAAAKgEAIQgFAIgJAEQgJAFgMAAgAo5ApIAMAAQAGAAAEgCQAEgDADgEQACgEAAgGQgBgIgEgFQgFgGgKAAIgLAAgAqKA4IAEgBIADgFQACgEAAgIIAAgdIguAAIAAAdQAAAIABAEIAFAFIACABIgoAAIACgBIAEgFQADgEAAgIIAAhHQAAgIgDgEIgDgFIgDgBIAoAAIgCABQgCABgDAEQgBAEAAAIIAAAcIAuAAIAAgcQAAgIgCgEQgCgEgBgBIgEgBIApAAIgDABIgEAFQgBAEgBAIIAABHQABAHABAEQACAEACACIADABgAsBA4IACgBIAEgCIABgFIgBgEIgCgHIgEgHIgoAAIgEAKIgBAEIgBADQABAEABACIADACIACABIgkAAIADgCIAFgFQADgFAEgJIAihWIATAAIAjBXQAEAIADAEQADAFADABIADACgAsFAQIgQgnIgPAnIAfAAgAuVA4IACgBIAEgFQACgEAAgIIAAhKIgUAAQgGAAgDACQgDACgBADIgEAHIABgOIACgPIBbAAIADAdIgDgHQgCgDgFgCQgEgCgGAAIgRAAIAABKQABAHABAEIAEAFIACACgAQEAYIgFgJQgBgFgBgIIgCggQgBgJgBgFIgDgGIgCgBIAkAAIgCABIgDAGQgBAEgBAKIgCAgQgBAIgCAFIgEAJIgCADIgCgDgAOjg9QgFgDgEgEQgDgFgBgGIAPgDQACAGADAEQADAEAFAAQAEAAAEgEQADgEAAgGIAQADQgBAGgEAFQgDAEgHADQgFADgIAAQgHAAgHgDgAAmg9QgFgDgEgEQgDgFgCgGIAQgDQABAGADAEQADAEAGAAQAEAAADgEQADgEABgGIAPADQgBAGgEAFQgDAEgGADQgFADgJAAQgHAAgGgDg");
	mask.setTransform(106.4,11.6);

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66481F","#CBAC62"],[0,1],0,10.6,0,-10.5).s().p("AwkBlIAAjJMAhJAAAIAADJg");
	this.shape.setTransform(106.7,11.4);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Символ22, new cjs.Rectangle(1.6,3.3,209.6,16.7), null);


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


(lib.rnd_n = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rnd_lt();
	this.instance.parent = this;
	this.instance.setTransform(-49,-50,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-49,-50,100,100);


(lib.rd = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rnd_lt();
	this.instance.parent = this;
	this.instance.setTransform(-100,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.rd, new cjs.Rectangle(-100,-100,200,200), null);


(lib.pl_line = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A3bWEMAAAgkPIAlAgQB5BjBxA9QCQBNCpA/QDEBICeAYQDfAiC2AFQEMAHEhguQEPgrDNhhQBmgxAxgoQAcgTAVgeQAtg8gcg3QgYgwg3gMQghgIgmAGIgagcQCJitDDiFQBihCCYhNMAAAAsHg");

	// Layer 2
	this.instance = new lib.plsmoke();
	this.instance.parent = this;
	this.instance.setTransform(-150,-141,1,1.067);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.pl_line, new cjs.Rectangle(-150,-141,300,265.8), null);


(lib.moln = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 5
	this.instance = new lib.lightning1();
	this.instance.parent = this;
	this.instance.setTransform(-120,-148);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.moln, new cjs.Rectangle(-120,-148,200,360), null);


(lib.ltb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rnd_lt();
	this.instance.parent = this;
	this.instance.setTransform(-50,-50,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.ltb, new cjs.Rectangle(-50,-50,100,100), null);


(lib.logo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask_logo (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AguHBQgwgxhbAAIqVAAQgUAAgZgCIghApIk6AAIBIhWIAAhyQhUhBgdhQQgYhCAAh/QAAgsAIgvQAqAoA6AAQA6AAApgoQApgoAAg4QAAgwhHg5IEBgBIg6hFIC0AAIAABFIBhAAIgeglIE3AAIAAAXQAWgNASgJIgBgBIADAAQCThLClADQCjgDCVBLIBNAAIAAAlIBWAAIAAglIGYAAIAAAlID7ABQgbAVgQAZQgUAdAAAeQAAA4ApAoQApAoA6AAQA6AAAqgoQAIAsAAAvQAABigcBRQgeBXg7BBIACAWQAABKgzAyQg6A7hmAAQhQAAhEgYIgSgGIgCgHIqRAAQhbAAgvAxQgZAagFAcQgGgcgZgag");
	mask.setTransform(1,-0.1);

	// pic
	this.instance = new lib.dev();
	this.instance.parent = this;
	this.instance.setTransform(-131,-51);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.logo, new cjs.Rectangle(-129.4,-50.4,260.9,100.5), null);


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


(lib.gr = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,255,255,0)","#00CCFF","#00CCFF","rgba(0,255,255,0)"],[0,0.325,0.62,1],-63.5,0,63.5,0).s().dr(-63.5,-63.5,127,127);
	this.shape.setTransform(0.1,0,1.605,0.967,0,35.8,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.gr, new cjs.Rectangle(-137.8,-49.8,275.7,99.7), null);


(lib.dv = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.dev();
	this.instance.parent = this;
	this.instance.setTransform(-249,-281.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.dv, new cjs.Rectangle(-249,-281.5,498,563), null);


(lib.drk2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ADUI9IgYgPIhrh2IiKjKIgKgrIhShiIgjgrQgigrAAgCQAAgEgVg3Ig1hXIAEgMIgfg+QgDgMgBgQQgCgfAGgUIAKgfQgSgPgMgbQgWg2Aig+QAjg9ATgWQAKgLACACIAeAAIAqBGIAaAeIATAJIACAlIAOASIAMAGIAEAkIATAkIAeAjIAiAPIAdACIAKAgIBSCgQABAEAlAMIAjADIAzBaIABBJIAnAvIACAQQADARAFAIQAHANAqAbIAVASIgSATQgSAYABARQABAbAQASIAeAMIggBPQgMgEgNgDQgbgFgLAMQgKAMgEAYQgDAMAAAKIAWAVIAIAUIgeAjg");
	mask.setTransform(0,1);

	// dev.jpg
	this.instance = new lib.dev();
	this.instance.parent = this;
	this.instance.setTransform(-440,-384);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.drk2, new cjs.Rectangle(-34.8,-56.2,69.7,114.5), null);


(lib.drk1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AoeIIIhmiRIAGg7IAAgWQgLgXgHggQgPhCATgzQASgyAcgpIAZgfQANgFASgHQAlgMAgAAQA0AAArAOIAbAUQgNgXgIghQgRhEAXg1QAchBAdgeQAgghAwgIQAqgGBBADQAgABAZACIAZAGQgBgeAIgkQARhIAvggQA0ghA7gGQAsgEAnALQAZAHAiAbQARANAMAMIAyhDIBFgbIAtgEQAzADAjAhQBfBbAKAkQAHAagHA4IgFA3IgTAjIguApIjCgMIgjB3Igxg8IgjAAIhlAzQhmAzgDADQgDADgaA7IgZA7IgZgRIhnA3IhQBVIgRAHIhZBWIAOAKIgZAXIgTAAIhXBLIhTBog");
	mask.setTransform(2.4,0.1);

	// dev.jpg
	this.instance = new lib.dev();
	this.instance.parent = this;
	this.instance.setTransform(-67,-151);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.drk1, new cjs.Rectangle(-64,-53.8,132.7,107.8), null);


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


(lib.bg_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bg();
	this.instance.parent = this;
	this.instance.setTransform(-170,-267);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.bg_1, new cjs.Rectangle(-170,-267,340,534), null);


(lib._12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#C6AC6C","#624926"],[0,1],0,-13.9,0,16.7).s().p("ADlCMIAAhmIhiAAIAAgdIBiAAIAAhjIAdAAIAABjIBhAAIAAAdIhhAAIAABmgAifCMIA/hHQAogsAQgZQATgeAAgZQAAgagPgPQgOgNgVAAQgSAAgMAKQgMAKAAAOQAAAVAWAGIgfAfQgNgFgIgMQgJgNAAgQQAAgfAXgVQAZgXAsAAQAjAAAXATQAZAVAAAlQAAAegYAkQgRAZgvA0IgVAYIBLAAQAkAAAMgVIgJA3gAlACMQAVgLAAgoIAAipIgjAlIgUgVQAfgeAkgnIAdAAIAADeQAAApAWAKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib._12, new cjs.Rectangle(-35.5,-13.9,71.1,27.9), null);


(lib.o8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhjBUIAAhKIA2htIAQgNQAPgNACAAQACAAAVAKIAVAKIASBHIAxAYIgGAnIhpAQIghAhIgTAwg");
	mask.setTransform(1.9,1.2);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(230.1,48);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.o8, new cjs.Rectangle(-8.1,-11.4,19.9,25.3), null);


(lib.o7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhoA+QgDgIgCgRQgDghAIglQAVhcAngTQARgJAugFQAXgDATAAIAyBIIgFBfIg5AVIgaAkIgfBTIgkAQg");
	mask.setTransform(-0.2,5.2);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(224.1,33);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.o7, new cjs.Rectangle(-11.2,-11,22.2,32.4), null);


(lib.o6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ah+BTIAAhzIAfhTIAagkIB5gqIAeAPIAoBIIAFCMQgOABgPAFQgfAJgKAWQgQAjgSBHIg2ARIhfhvg");
	mask.setTransform(-0.2,0.5);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(211.1,12);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.o6, new cjs.Rectangle(-12.9,-18.9,25.4,38.8), null);


(lib.o5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgyCbIhkhmIgjg2QAHhhAKgbQAKggAIgQQANgeATgIQAegOAPAAIASgMQAYgLAfgBQAlgBAZASQAcATACAiQAEAuAIA2IAyA4IAgA+IgiAEIhiDPg");
	mask.setTransform(0.8,0.1);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(191.1,-16);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.o5, new cjs.Rectangle(-17.8,-24.8,37.3,50), null);


(lib.o4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAzCvIiQgCIg4ghIAAiIQgMg1gKgUQgHgNAIgbIAIgZIA2guIAdgMIBdAAIBJAyIAgAiQAhApAMAhQALAhAAAfQAAARgCAJIgOA7IhGBNg");
	mask.setTransform(0.8,-1.5);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(-210,194.1);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.o4, new cjs.Rectangle(-16.7,-20.7,35,38.5), null);


(lib.o3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhkCjQgHgIgGgNIgEgMQgdg7gcgdQgRgSAAgsIAEgqQAFgQAJgVQATgpAXgWQAYgWAfgIQAPgFALAAIA8gFQBEgBAmAWQAlAXAXA/QAMAfAEAbIAACHIg9BGIg6gQIgUAEIhLAvQhCgbgMgNg");
	mask.setTransform(-1.1,-1.7);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(-175,191.1);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.o3, new cjs.Rectangle(-20.2,-22,38.4,40.7), null);


(lib.o2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgVDTQg9gLgfgWQgfgWghgvIgagqQgIgdAAgnQAChRAtg8IAZgfQAkghA4gIQA4gIA8AQQAeAIASAJIAkAnQAmAtAKAhQAKAhABAmQAAASgBAMIgoAkIgtBZIgeAIQg3A4gFAAQgVAAgkgHg");
	mask.setTransform(1.9,0.2);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(-142,173.1);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.o2, new cjs.Rectangle(-19.3,-21.5,42.4,43.5), null);


(lib.o1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AinCgQgNgSgIgTIgGgPIAagsQgPgWgLgjQgWhEAWhAQAqh8BUgMQBngRA3AiQAeATAfAhQAPARAKAMIAeBDIAABCIjwDrIgBAcIgxAjQg9hOgWgeg");
	mask.setTransform(-1.2,4.8);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(-118,144.1);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.o1, new cjs.Rectangle(-21.8,-22,41.2,53.6), null);


(lib.mcbg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bg_1();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(109).to({scaleX:1.01,scaleY:1.01},0).wait(1).to({scaleX:1,scaleY:1},0).wait(2).to({scaleX:1.03,scaleY:1.03},0).wait(1).to({scaleX:1,scaleY:1},0).wait(2).to({scaleX:1.02,scaleY:1.02},0).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:1.01,scaleY:1.01},0).wait(133));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-170,-267,340,534);


(lib.mc_sm = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// smn
	this.instance = new lib.smn();
	this.instance.parent = this;
	this.instance.setTransform(0.1,0,0.86,0.86,172.7,0,0,56.4,52.6);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(120).to({_off:false},0).to({scaleX:1.02,scaleY:1.02,x:-10.5,y:-9.1,alpha:0.379},59).to({scaleX:1.35,scaleY:1.35,x:-33.2,y:-27.8},32).to({scaleX:1.73,scaleY:1.73,x:-58.9,y:-49.1,alpha:0},38).wait(1));

	// smn
	this.instance_1 = new lib.smn();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0.1,0,0.86,0.86,172.7,0,0,56.4,52.6);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(95).to({_off:false},0).to({scaleX:1.02,scaleY:1.02,x:-10.5,y:-9.1,alpha:0.379},18).to({scaleX:1.35,scaleY:1.35,x:-33.2,y:-27.8},55).to({scaleX:1.73,scaleY:1.73,x:-58.9,y:-49.1,alpha:0},47).to({_off:true},1).wait(34));

	// smn
	this.instance_2 = new lib.smn();
	this.instance_2.parent = this;
	this.instance_2.setTransform(0.1,0,0.86,0.86,172.7,0,0,56.4,52.6);
	this.instance_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(82).to({scaleX:1.06,scaleY:1.06,x:-13.5,y:-11.6,alpha:0.379},21).to({scaleX:1.35,scaleY:1.35,x:-33.2,y:-27.8},27).to({scaleX:1.73,scaleY:1.73,x:-58.9,y:-49.1,alpha:0},53).to({_off:true},1).wait(66));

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
p.nominalBounds = new cjs.Rectangle(-49,-50,100,100);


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
p.nominalBounds = new cjs.Rectangle(-132,-50.8,498,563);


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


(lib.det13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ai+CDQBggSA+gqQAegVAMgRIAdgnQAggrARgTQAcgeAhggIASAFQATALAFAYQgMAfgaAmQgzBJhBAcQhOAigqAKQgjAHgyAAIgWAAg");
	mask.setTransform(-15.2,9.1);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(40,133.1);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det13, new cjs.Rectangle(-34.2,-4,38.1,26.3), null);


(lib.det12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhvCPQgPhbAeg+QAdg8BDgvQAjgYAtgdQAbgbAKgYIgbBKQgfBPgUAZQgyA2geAuQg5BVAIBQQgNghgIgug");
	mask.setTransform(-3.3,8.8);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(31.1,128.1);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.det12, new cjs.Rectangle(-14.9,-13.4,23.4,44.4), null);


(lib.d11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ABiBoQhEgagsg4IgegxQgWgigrgWQhYgrhuA9QAPgOAagOQA1gdAzACQAzABA3AlQAbASARASIAqAzQAzA1AkAHQAkAHBCgQQAhgJAagJIAeA8QgZAMgoAHQgaAEgaAAQgxAAgsgRg");
	mask.setTransform(-27,-8);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(50,92);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d11, new cjs.Rectangle(-57.8,-20.1,61.6,24.3), null);


(lib.d10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ABrBHQgmgKgkgWQgrgggWgNQgmgZgigBQglgCgcAHQgVAGgWANQgSAKgqAOQgoANgOAAQgbAAgWATQADgFAHgHQAMgMAQgFIArgKQAdgIATgOQAhgaASgIQAlgQA3ACQA0ABA0AdQAdAPAvAcQAnASA2gFQA/gGAvgnIBEg5IAcA/QgZAUghAXQhEAsgvAEIgfABQgjAAgegHg");
	mask.setTransform(-35,3.2);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(54,102);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d10, new cjs.Rectangle(-72.6,-4.6,75.1,15.7), null);


(lib.d9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AihBYQgzgEgagrQgMgWgGgIQgKgNgOgCQgbgDgTAMQgJAGgEAHQADgLAJgKQARgXAcgDQAWgDAhAoQAiApAegCQAUgBAYgVQAIgGAmgmQBBhCAygCQAzgBBCAgQA/AfAWgEQAfgGATgVQALgKADgJIAgAfQgJAQgRAQQggAfgigBQgUgBhMgjQhBggglAOQgTAHgbAXIgwArQg8AzgyAAIgHAAg");
	mask.setTransform(-32,4);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(40,80);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d9, new cjs.Rectangle(-66,-4.7,68,17.6), null);


(lib.d8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjMCLQgcgThAAKIAXgLQAbgKAYAEQAMACAkAOQAbAJAVgBQAfgDAngeQAwglBWheQBOhUBEgiQAigRASAAIAVAvQgeAOgmAWQhLAsgmApQhGBNghAaQhDA1hFAAIgCABQgvAAgggYg");
	mask.setTransform(-27,13.5);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(46,85);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d8, new cjs.Rectangle(-56.6,-2.7,59.4,32.5), null);


(lib.d7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhOIeIAPgMQgJADgOgCQgcgBgZgUQgqghgbgcQgrguglg+Qgig6gchjIgVhXIARAYQATAZAKAKQAQAPAPAJQgHg1AEgeIALhUQglAngkARQgZAMgwAMQgrAKgZABQgSABgegCIgagDIAxgKQA0gLAPgHQAQgHAYgRQAXgRAIgJQAJgMACgFQgQAMgfABQgUABgRgEIgNgFIAdgFQAegGALgKQAMgJgMgGIgNgEIgzgGIAngCQArgEALgDQASgFAlgiQgHAFgQAFQggAJgqgBQgrgCgmggIgfggIAiATQAnASAbgBQAcgCATgJQAKgFADgEQgfgCgPgKQgKgFgHgHIgEgFIANADQAOADAGgGQAFgEALgSQAMgVANgMQAXgWAogPQglgBghgMQgUgIgSgQIgPgQIAcALQAjALAdAAQAdAAASgFQAJgEADgDQgogFgOgKQgJgGgGgLIgDgKIAOAKQATAKAZABQAaABAagWQAOgKAIgMQgBgDgEgEQgGgIgMgBQgLAAAbgGIAcgGIAMgMQAOgNALgGQAQgJAXgFQgVgFgPgPQgIgJgEgMIgDgLIAMAMQAOANAMABQAUADArgHQgHgDgJgFQgQgLgDgLQgCgLAAgIIAAgGIAJAOQAKAPAMACQALABARgCIAagEIAjgBQgRgPgbgBIgkABIgQABIAUgFQAXgEATgCQAdgBBQAIQAAgFgEgGQgGgLgOgFIgYgHIAiAGQAiAHALAJIAbAWIAjgDQAGgFAAgOQAAgOgDgMIgCgIIAIAQQAJARABAGQABAKgBAKIAcAJQAgALANAPIAgAlQARAVANAJQASAQANAgQgWgYgKgEQgOgGANAWQASAfAjAcIgggGIAHAQQAGAQAEAFQAGAIABACQABAEgCAGQgDAKgCAKQgCAPAEAJQAHAPAFAeIgGAYIALAGQALAKAAANQAAANgIAJIgIAIIgDA/IAFAIQAJAIATgEQATgEATglQAQgdAGgbQAEgRACghIABgcIAFAlQAFArgDAYQgEAlgEALIBEhQIASAAIAAA3QgNAHgSAPQgiAbgWAgQgWAiggBJIgbBFIhSC7QgugMhEgBQg+gBhBAjQgyAbgXAcQgPAVgMAUIgJAQg");
	mask.setTransform(-5,-25.8);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(13,96);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d7, new cjs.Rectangle(-62.5,-80,115,108.4), null);


(lib.d6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgzJLQhhgIgwh/Qgwh+A5hSQARgZAagSIAXgNQAOgLAQgTQAhgnAMgqQANguAFg1QAFgvgDgUIgEgYIg7AMQgciZgEhIQgDgzAOg2QANgyAYgmQASgfAogVQATgLAQgFIB6AcIAgA4QAiBOAJBoQAIBlgXC/IgYDMQAAAigcBiQgZBWgUAwQgVA0gxBNQggASgmAAIgQgBg");
	mask.setTransform(-7,31);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(51,24);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d6, new cjs.Rectangle(-28.9,-27.7,43.8,117.6), null);


(lib.d5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ACrGZIgagKIgBgYIgaAFQgcAEgCgBIhBgnIg3AFIgegKQgwgbg4gjQhxhHgtgsQgsgtgdhYIgVhOIB3kAIAugkQA3gnArgOQA9gSBGgCQBUgDBNAXQBFAWA/AsQAfAWASARIAWARQAYAUALASQAXAkAMA3QASBWgSBwQgRBzhQCBQhGBxgcADIgHABQgPAAgWgHg");
	mask.setTransform(-2,1);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(-52,82);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d5, new cjs.Rectangle(-43.8,-40.5,83.8,83.1), null);


(lib.d4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Aj4YUIgXhiIjFgLIAAgiIghg4IAAgaIAbgWIABhWQgKgCgPgHQgegOgcgaQgcgZgUgpIgPgkQgOgIgQgRQgggggLgqQgLgpAFg2IAGguIAUgmIABhhIAqgnIABhfIA5hGIACjHIA6hGIAAhbIgVgUIAAhjIglgLIg2gaIgBgOIgoAAIkIjvQgXgBgRgPQghggANgbQAHgOAcgwIAagsIAQgGIgCgYIA8hjIBPAAIAXAXIALgGIgRhXIg0g3IgDgtIBehZIARAAIADgVIAmgfIgzAAIgRgUIAAiIIgQglQgDgIgBgKQAAgVANgPQANgPBehQIBchNIAfAAIA6AxIAlgBIChAwIgtgrIgCgaIBdikIDThmIAaAAIA3AwID8A8IAegCQAhADARAaQARAagDAkQgBASgFANIgMAbIAMANICrETIAnAeIAdgCQAhgBASAHQAdAKAWASIAAhgIAUg/IBRhYIAfABIBUAfIAGGrIgJAMQAIApgKAUQgJAVgfAMIghBUIAFAgIgqCWIgeABIgCA0IhBDUIgmAEIhGBKIA0DcIBFARIACBaIgEAPIAUASIAACbIAKAOIAADHIg+CSIgCB0IhDCNIgrAAIgBg4IgUABIggA7IAACMIhDBPIAAAmIgNALIgjAAIgNgeIgBg6IgSAAIgyBNIg4AIIhSAhIgBBsIhkAOIgGAKIgkAAIgOh7IhMANIhKAAIgYAPIgUAnIgPA4IhRAAIgRAOgAlkCcIAABfIAYAqIAAD6IAhAzIAXAAIAug4IABi9IAZgTIh3jEIgQAAgAigqzIjJjdIAAgcIgwAiIiZgiIAwA8IAUgSIAeAAIEwDPgAh7yaIAYAgIAAASIAWAAID9DyIAagVIh1inIAAhgIgRgNIhZgFIgdgIIgTgYg");
	mask.setTransform(-10,-89.1);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(-149,30);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d4, new cjs.Rectangle(-109.2,-244.7,198.5,311.2), null);


(lib.d3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AGQRkQjdhziOhVQiMhWhkhcIhHhLIgXAUQgVgPgegaQg8gzgtgyQgsgygwg8IgngyIgUAAIifj9IANgKQg/hqgQgnQgKgZgEgWIgCgRIARgQIgdg4IAAgYQgDgKgEgPQgGgfACgdQACgdAFgVIAEgPIgfg/IgDgQQgCgVAFgXIAKgyIgjg4QgEgIAAgRQAAgiAWgqQAWgqAYgeIAUgVIAeAAQgCgHAAgMQABgWANgRQAOgRATgGQAKgDAHABIAIgdIDgkUIAWAAQAAgOAGgQQAMghAfgMQAfgNAlARQATAIAMALIEYEOIBahCIALgGQAPgEASAJQAcAOCPBfIAJAPQAKASABAOQABAXgLAbIAPATIAEDjIhAA3IhKgUIALAiIAAAhIAVgHQAXgGAKAJQAQAOBPCTIAGAaQAFAcgDAOQgFAVg7CWIAlgaIAcAAQAIgKASgLQAlgVAzgCQAygCBQArQAoAWAeAWIBSA2QBZBBAeAyQAmBAAdBaQAfBggGA2QgHBFg7B6QhECLhHAwIhnBIIAGAWIgSBPIA5AnIgDAmIg7CQQhSgohug5g");
	mask.setTransform(-46,-39);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;
	this.instance.setTransform(100,-54);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d3, new cjs.Rectangle(-137.8,-161.1,183.6,244.3), null);


(lib.d2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Aj8J1IAOjoIAJgcIgXhRQgFgPgHgPIgGgMQgVgLgcgRQg5gigkggQglggg7heIg0hXIAjAOQAlAOASgEQAdgGAdgSQgKgNgNgOQgcgbgXgDQgXgDgjAFIggAGIgoAgIgPgFIgJgwIAmgUQApgVAVgDQAigFBJAUQgTgrgBghQgFhsAWgfQATgaApgbQAxghA0gOQAxgMA7gFQAdgDAUAAIA1gGIgOAMIA0AAIAggxQAug3A+gYQBIgcBaANQBWAMAkAnQAnApAlAwQArA2AQAgQASAhAXAoQAXAnAGAIIAnAtIAABDIgUAaIACCEIAJAMQAJAOAAATQgCAggSArIgJAgIgLALIgCB3IAPAPQAPAUAAAZQAAAZgVAOIgVAJIg/AAIiAhnIAQAiQATAnAMARQATAbAeAeIgIAUQgVgFgggGQg/gLg0AAQg1gBhGAGIg8AGQgYAFggAIQhBASgnAVQhAAig9AuIgSAAIhCBOg");
	mask.setTransform(-17.3,-17.8);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d2, new cjs.Rectangle(-81.4,-81.5,128.2,127.4), null);


(lib.d1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AYHV6QgggygbgtQgRgrgMgVQgVglg4gfIiehXQhkg3glgZQglgZg7hTIgzhOIh6iHIgzgtIgvgRIh1hTIiTiCIgjABIgmghIgMBNIhAAjIgOgFIgZgzIANiMQhQgkgugmIg7guQgPABgPgKIg1gkIgNASQgSAPgSgOQguglAFgcQACgNADgKIADgHIg5gyQgRgEgZgIQgygTgjgbQgjgbgdglIgWgfIgQAtQgYA1gnAkQgnAjgwAbQgXAOgQAGIgZBHQgdBQgZAwQgoBOg3BXIAlAtQAIANgDALQgDARgZAZQgCAEgFACQgJADgMgJQgMgIgLgLIgIgIIgWAyQgZA5gXAjQgkA5g0BCIAdAdIgBAeIgJAOQgKAQgJAIQgIAIgVABIgTAAIgUgHIg2BOQg7BagWA7QgXA8gWB7QgLA+gHAyIoqAAIAAg+QgNgCgNgNQgZgaABg2QACg3APgcIAPgRIAXgOQAGgRAKgXQAUguAVgdQAVgeAbgWIAXgQIAegKIAHhTIgRgJQAAguAFhDQAIiEAShkQAShkAmihIAiiMIgCgmIAfhoIAegJQAoiNAQg2QAKghAOglIALgfIh+hpIAegdIAvgSIgrg8IAWgNIAwgPIg8hIIgDgiIgJgaIAoAAIAUAIIAmAAIACgbIAPgcICBAAIAFgmQAIgtANgeQAOgfARggIAOgaQAKgUAWgcQAtg5A/gpQCDhWC/ACQBAABB1AZQA7ANAuAMIBHAbQBMAeAXANQAkAVAPAMIAzAGIBXBFIA2gDQA6AAAWANQAjAUBLA/ICmCzIAgALQAlAQAXAaQBVBcAOAhQAOAfAPAsIA/BKQBKBXAyBAQBSBmBEBUIA1AfQAkAXAPAUIA1BDIAAAcIgqApIA3BFQBGBOBQAuQCBBID0CAICBBWIAALqg");
	mask.setTransform(69.4,140.2);

	// dv
	this.instance = new lib.dv();
	this.instance.parent = this;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.d1, new cjs.Rectangle(-110.1,20.3,359.2,260.2), null);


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


(lib.a = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// gr
	this.instance = new lib.gr();
	this.instance.parent = this;
	this.instance.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// rd
	this.instance_1 = new lib.rd();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,0,2.44,2.44);
	this.instance_1.alpha = 0.199;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.a, new cjs.Rectangle(-244,-244,488.1,488.1), null);


(lib.tl = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_22 = new cjs.Graphics().p("AiIDfQgDgWgEhhIgDhdQgDgIACgLQACgWAVgLQAfgSAngRQAygVAXgDIAtgGQAUABAHATQAMAcAuCnIgDAWQgIAYgbADQhBAPgkARIhsAyQgIAEgJAAIgBABQgRAAgDgWgAALg8QgTAChHAiQgVALgFAMQgDAGABAEIAACgQAAASAIABQAFABAEgEQAegZAmgWQAmgXBRgMQANgCgNgPQgZhsgHgaQgEgQgSgBIggAFg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(22).to({graphics:mask_graphics_22,x:-1.4,y:24.5}).wait(128));

	// Layer 5
	this.instance = new lib.a();
	this.instance.parent = this;
	this.instance.setTransform(-401.1,-101.1,1.41,1.41,18.5);
	this.instance._off = true;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(22).to({_off:false},0).to({x:371.3,y:136.9},64).wait(64));

	// Layer 3 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	mask_1.graphics.p("AkCEJQABgSgDgbQgGg1gUgqIgvhkQgZg3gEgjQAGgVAMgXQAXguAWgKQAWgLAQAIQAHADADAGIAcAmQAiAjAjgJQAjgKAagvQANgXAGgWQACgOALgQQAXgfApgJQAygLAmAGQAhAFA7AXQBYAjBABKQAPARAJAYQADAMABAIIgKBlQgGA3AGA/IgRAAQgVgUgegWQg7grgrgGQgqgGgsgCIglgBQgCgNgMgLQgYgVgzAMQg0AMg3AdQgcAOgQAMIgSAjIAEArIgNAQQgPATgCAPQgEAXgPAtg");
	mask_1.setTransform(2.8,12.1);

	// Layer 4
	this.instance_1 = new lib.a();
	this.instance_1.parent = this;
	this.instance_1.setTransform(236.1,-393.1,1.41,1.41,-62.7,0,0,0.1,0);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-185.3,y:358,alpha:0},99).wait(51));

	// Layer 1
	this.instance_2 = new lib.d2();
	this.instance_2.parent = this;
	this.instance_2.setTransform(17.4,17.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(150));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.6,-263.7,498,563);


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
	this.frame_51 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(51).call(this.frame_51).wait(1));

	// mc_rnd
	this.mc_rnd_5 = new lib.mc_rnd_n();
	this.mc_rnd_5.parent = this;
	this.mc_rnd_5.setTransform(-111,28.3,0.25,0.25);
	this.mc_rnd_5.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_5).wait(22).to({alpha:1},0).to({guide:{path:[-110.9,25.3,-106.1,22.1,-104.4,17,-100.8,6.6,-115.8,-3.5,-122.6,-8.2,-135,-13,-136.4,-13.5,-137.6,-14], orient:'auto'}},28).to({_off:true},1).wait(1));

	// mc_rnd
	this.mc_rnd_4 = new lib.mc_rnd_n();
	this.mc_rnd_4.parent = this;
	this.mc_rnd_4.setTransform(-62.9,-29.4,0.25,0.25);
	this.mc_rnd_4.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_4).wait(14).to({x:-100.5,y:-17.7,alpha:1},0).to({guide:{path:[-100.4,-17.6,-106.8,-11.2,-109.1,9.3], orient:'auto'}},28).to({_off:true},1).wait(9));

	// mc_rnd
	this.mc_rnd_3 = new lib.mc_rnd_n();
	this.mc_rnd_3.parent = this;
	this.mc_rnd_3.setTransform(-111,25.3,0.25,0.25);
	this.mc_rnd_3.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_3).wait(14).to({x:-110.1,y:27.3,alpha:1},0).to({guide:{path:[-110,27.3,-108.2,16.1,-98.8,1.5,-88.8,-14,-74.9,-9], orient:'auto'}},28).to({_off:true},1).wait(9));

	// mc_rnd
	this.mc_rnd_2 = new lib.mc_rnd_n();
	this.mc_rnd_2.parent = this;
	this.mc_rnd_2.setTransform(-110.2,28.6,0.25,0.25);
	this.mc_rnd_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_2).wait(9).to({alpha:1},0).to({x:-103.2,y:-16.7},28).to({_off:true},1).wait(14));

	// mc_rnd
	this.mc_rnd_1 = new lib.mc_rnd_n();
	this.mc_rnd_1.parent = this;
	this.mc_rnd_1.setTransform(-107.2,32,0.25,0.25);

	this.timeline.addTween(cjs.Tween.get(this.mc_rnd_1).wait(1).to({guide:{path:[-107.1,32,-108.1,28.7,-109.7,25.1,-115.5,12.4,-124.9,8.1,-137,2.5,-153.8,11,-172.3,20.4,-184.7,42], orient:'auto'}},27).to({_off:true},1).wait(23));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-123.3,-41.9,73.1,86.5);


(lib.lag = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_101 = new cjs.Graphics().p("ApsHOQgLgFgXgFIgVgEIgJgOQgkgJgiAEIgiADIgJAAIAAhpIAWAAIAqAXIBFAJIBIj/IBUlcQAEgIACgLQAEgVgKgKQghgegzgCIhWAAIgFgQIAdhtIAMgKIDeBPIAhAIIiUHjIgRAJIgqErIgHAZQgIAUgIAAIgDAAg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(101).to({graphics:mask_graphics_101,x:-79.8,y:31.3}).wait(89));

	// Layer 7
	this.instance = new lib.a();
	this.instance.parent = this;
	this.instance.setTransform(147,-491.5,1.41,1.41,-69.2);
	this.instance._off = true;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(101).to({_off:false},0).to({x:-229,y:313.7},58).wait(31));

	// Layer 3 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_53 = new cjs.Graphics().p("AhKGoQgdgahRhOQhDhBgjgZQgngdgzggIgrgbQADg1AShGQAjiMBIhRQBShdBBgpQA7gkA0ABQApABAvATQAXAKAQAJIAsApQAvAvAOAZQAWAoAOAwQhWhfgdgWQgagTg5gHQg/gHggAWQgzAhgfAbQg0AsgcAwQgrBHgzB4IAAAQQAEASAQAMQARAMDKC6IDFC2QAXglAggpQBChSA0gVQA8gYBIgMQBEgLAyAFQAoAFAYAKQALAFAEAFIBpBzIAAAKQgLgNgYgNQgxgbhHgCQhTgChFATQhBARgvAgQgtAhgXAcQgRAXgPAmQgRAtgGAeIgWAFQilijhKg/gArXhJQgDg0AKhKQAUiSBChnQBDhnBtg7QA2gdApgJIAjgBQAnABARAHIAsAVQAjAWBEBDQBBBCAqAyQAUAaAIAMIgXABQgLgTgWgZQgsgzg3gmQhCgtgtgLQgrgMguANQg5AQgmAXQg2AigxA+QgsA6gWBeQgKAwgCAjIACAQQAGARASAMQAcARCwBdIg9Bog");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(53).to({graphics:mask_1_graphics_53,x:39.1,y:-42.7}).wait(137));

	// Layer 6
	this.instance_1 = new lib.a();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-280,-356.5,1.41,1.41,45);
	this.instance_1._off = true;

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(53).to({_off:false},0).to({x:277.1,y:218.7},80).wait(57));

	// Layer 4 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_53 = new cjs.Graphics().p("AhcBxIjZhkQgJgLgQgNQghgcgjgTQgkgSgogJIgigGIgrgNIglhVQACgiAIgsQAQhWAfguQAfguAmgnIAggeIAEAVQAJgRAXgXQAwguBMgZQBMgZBCgIQAggDASABIANARIATgRICQAAIAQAKIAPgKIA7APQBFATAzATQAzATA1AgQAaARAQAMIhLAIIhlBIIgFAgQgNAEgOAGQgdAMgGALQgKASgHAoIgzBIIgUAMIAAAWIhLCDIgWAsQgVAxgBAZQgFA3gRAOQgEAEgKAAQgSAAgmgMg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(53).to({graphics:mask_2_graphics_53,x:-59.3,y:-64}).wait(137));

	// Layer 5
	this.instance_2 = new lib.a();
	this.instance_2.parent = this;
	this.instance_2.setTransform(114.6,-460.7,1.41,1.41,105.2);
	this.instance_2._off = true;

	var maskedShapeInstanceList = [this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(53).to({_off:false},0).to({rotation:108,x:-115.5,y:246},136).wait(1));

	// Layer 1
	this.instance_3 = new lib.d1();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-69.4,-150.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(190));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-318.4,-431.8,498,563);


(lib.hr6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.det12();
	this.instance.parent = this;
	this.instance.setTransform(5.5,-7.6,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:-3.3,regY:8.8,x:0,y:0},0).wait(1).to({scaleY:1},0).wait(1).to({scaleY:1,rotation:15.1},0).wait(1).to({scaleY:1},0).wait(1).to({scaleY:1,rotation:15.2,y:0.1},0).wait(1).to({scaleY:1.01,rotation:15.3,x:-0.1},0).wait(1).to({scaleY:1.01,rotation:15.5,y:0},0).wait(1).to({scaleY:1.01,rotation:15.6},0).wait(1).to({scaleY:1.01,rotation:15.7,y:0.1},0).wait(1).to({scaleY:1.02,rotation:15.9},0).wait(1).to({scaleY:1.02,rotation:16.1,x:-0.2},0).wait(1).to({scaleY:1.02,rotation:16.3},0).wait(1).to({scaleY:1.03,rotation:16.6,x:-0.3},0).wait(1).to({scaleY:1.03,rotation:16.8},0).wait(1).to({scaleY:1.04,rotation:17.1,x:-0.4,y:0.2},0).wait(1).to({scaleY:1.04,rotation:17.4,y:0.1},0).wait(1).to({scaleY:1.05,rotation:17.7,x:-0.5,y:0.2},0).wait(1).to({scaleY:1.05,rotation:18},0).wait(1).to({scaleY:1.06,rotation:18.3,x:-0.6},0).wait(1).to({scaleY:1.07,rotation:18.6,x:-0.7},0).wait(1).to({scaleY:1.07,rotation:19},0).wait(1).to({scaleY:1.08,rotation:19.4,x:-0.8},0).wait(1).to({scaleY:1.09,rotation:19.7,x:-0.9,y:0.3},0).wait(1).to({scaleY:1.09,rotation:20.1,y:0.2},0).wait(1).to({scaleY:1.1,rotation:20.5,x:-1,y:0.3},0).wait(1).to({scaleY:1.11,rotation:21,x:-1.1},0).wait(1).to({scaleY:1.12,rotation:21.4},0).wait(1).to({scaleY:1.12,rotation:21.8,x:-1.2},0).wait(1).to({scaleY:1.13,rotation:22.2,x:-1.3},0).wait(1).to({scaleY:1.14,rotation:22.7,x:-1.4,y:0.4},0).wait(1).to({scaleY:1.15,rotation:23.1,x:-1.5,y:0.3},0).wait(1).to({scaleY:1.15,rotation:23.6,x:-1.6,y:0.4},0).wait(1).to({scaleY:1.16,rotation:24},0).wait(1).to({scaleY:1.17,rotation:24.4,x:-1.7},0).wait(1).to({scaleY:1.18,rotation:24.9,x:-1.8},0).wait(1).to({scaleY:1.19,rotation:25.3,x:-1.9},0).wait(1).to({scaleY:1.19,rotation:25.7,x:-2},0).wait(1).to({scaleY:1.2,rotation:26.2},0).wait(1).to({scaleY:1.21,rotation:26.6,x:-2.1},0).wait(1).to({scaleY:1.22,rotation:27,x:-2.2},0).wait(1).to({scaleY:1.22,rotation:27.4,x:-2.3},0).wait(1).to({scaleY:1.23,rotation:27.7,x:-2.4},0).wait(1).to({scaleY:1.24,rotation:28.1},0).wait(1).to({scaleY:1.24,rotation:28.5,x:-2.5},0).wait(1).to({scaleY:1.25,rotation:28.8,x:-2.6},0).wait(1).to({scaleY:1.25,rotation:29.1,x:-2.7},0).wait(1).to({scaleY:1.26,rotation:29.4},0).wait(1).to({scaleY:1.26,rotation:29.7,x:-2.8,y:0.3},0).wait(1).to({scaleY:1.27,rotation:30,x:-2.9},0).wait(1).to({scaleY:1.27,rotation:30.2,y:0.4},0).wait(1).to({scaleY:1.28,rotation:30.4,x:-3},0).wait(1).to({scaleY:1.28,rotation:30.6,y:0.3},0).wait(1).to({scaleY:1.28,rotation:30.8,x:-3.1},0).wait(1).to({scaleY:1.29,rotation:31},0).wait(1).to({scaleY:1.29,rotation:31.1},0).wait(1).to({scaleY:1.29,rotation:31.2},0).wait(1).to({scaleY:1.29,rotation:31.3},0).wait(1).to({scaleY:1.29},0).wait(1).to({rotation:31.4},0).wait(1).to({regX:0.1,regY:-0.1,scaleY:1.3,x:5.6,y:-7.7},0).wait(1).to({regX:-3.3,regY:8.8,scaleY:1.29,x:-3.3,y:0.4},0).wait(2).to({scaleY:1.29,rotation:31.3},0).wait(1).to({scaleY:1.29,rotation:31.2},0).wait(1).to({scaleY:1.29,x:-3.2},0).wait(1).to({scaleY:1.29,rotation:31.1,x:-3.3},0).wait(1).to({scaleY:1.29,rotation:30.9,x:-3.2},0).wait(1).to({scaleY:1.28,rotation:30.8},0).wait(1).to({scaleY:1.28,rotation:30.6},0).wait(1).to({scaleY:1.28,rotation:30.4,x:-3.1,y:0.5},0).wait(1).to({scaleY:1.27,rotation:30.2},0).wait(1).to({scaleY:1.27,rotation:30,x:-3},0).wait(1).to({scaleY:1.27,rotation:29.8,y:0.4},0).wait(1).to({scaleY:1.26,rotation:29.5,x:-2.9},0).wait(1).to({scaleY:1.26,rotation:29.3,y:0.5},0).wait(1).to({scaleY:1.25,rotation:29,x:-2.8},0).wait(1).to({scaleY:1.25,rotation:28.7,x:-2.7,y:0.4},0).wait(1).to({scaleY:1.24,rotation:28.3,y:0.5},0).wait(1).to({scaleY:1.23,rotation:28,x:-2.6},0).wait(1).to({scaleY:1.23,rotation:27.6,x:-2.5,y:0.4},0).wait(1).to({scaleY:1.22,rotation:27.3,x:-2.4,y:0.5},0).wait(1).to({scaleY:1.21,rotation:26.9},0).wait(1).to({scaleY:1.21,rotation:26.5,x:-2.3},0).wait(1).to({scaleY:1.2,rotation:26.1,x:-2.2},0).wait(1).to({scaleY:1.19,rotation:25.7,x:-2.1,y:0.4},0).wait(1).to({scaleY:1.18,rotation:25.3,x:-2,y:0.5},0).wait(1).to({scaleY:1.18,rotation:24.8,x:-1.9,y:0.4},0).wait(1).to({scaleY:1.17,rotation:24.4},0).wait(1).to({scaleY:1.16,rotation:23.9,x:-1.8},0).wait(1).to({scaleY:1.15,rotation:23.5,x:-1.7},0).wait(1).to({scaleY:1.15,rotation:23.1,x:-1.6},0).wait(1).to({scaleY:1.14,rotation:22.6,x:-1.5},0).wait(1).to({scaleY:1.13,rotation:22.2,x:-1.4},0).wait(1).to({scaleY:1.12,rotation:21.7,x:-1.3},0).wait(1).to({scaleY:1.11,rotation:21.3,y:0.3},0).wait(1).to({scaleY:1.11,rotation:20.8,x:-1.2,y:0.4},0).wait(1).to({scaleY:1.1,rotation:20.4,x:-1.1,y:0.3},0).wait(1).to({scaleY:1.09,rotation:20,x:-1},0).wait(1).to({scaleY:1.08,rotation:19.6,x:-0.9},0).wait(1).to({scaleY:1.08,rotation:19.2,x:-0.8},0).wait(1).to({scaleY:1.07,rotation:18.8,x:-0.7},0).wait(1).to({scaleY:1.06,rotation:18.4},0).wait(1).to({scaleY:1.05,rotation:18,x:-0.6},0).wait(1).to({scaleY:1.05,rotation:17.7},0).wait(1).to({scaleY:1.04,rotation:17.3,y:0.2},0).wait(1).to({scaleY:1.04,rotation:17,x:-0.5},0).wait(1).to({scaleY:1.03,rotation:16.7,x:-0.4},0).wait(1).to({scaleY:1.03,rotation:16.5},0).wait(1).to({scaleY:1.02,rotation:16.2,x:-0.3},0).wait(1).to({scaleY:1.02,rotation:16},0).wait(1).to({scaleY:1.01,rotation:15.8},0).wait(1).to({scaleY:1.01,rotation:15.6,y:0.1},0).wait(1).to({scaleY:1.01,rotation:15.4,x:-0.2},0).wait(1).to({scaleY:1.01,rotation:15.3,y:0.2},0).wait(1).to({scaleY:1,rotation:15.2,y:0.1},0).wait(1).to({scaleY:1,rotation:15.1},0).wait(1).to({scaleY:1,rotation:15},0).wait(1).to({scaleY:1},0).wait(1).to({regX:0,regY:0,x:5.5,y:-7.6},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-311,-212.3,626.7,672.7);


(lib.hr5copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.det13();
	this.instance.parent = this;
	this.instance.setTransform(15.2,-9.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:-15.2,regY:9.1,scaleX:1,rotation:-0.1,x:0,y:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.3,y:0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.8,y:0.3},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:-1.3,x:0.1,y:0.4},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-2.1,x:0.2,y:0.6},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:-3,y:0.9},0).wait(1).to({scaleX:1.03,scaleY:1.02,rotation:-4,x:0.3,y:1.2},0).wait(1).to({scaleX:1.04,scaleY:1.02,rotation:-5.2,x:0.4,y:1.6},0).wait(1).to({scaleX:1.04,scaleY:1.02,rotation:-6.4,x:0.6,y:1.9},0).wait(1).to({scaleX:1.05,scaleY:1.03,rotation:-7.7,x:0.7,y:2.4},0).wait(1).to({scaleX:1.06,scaleY:1.03,rotation:-8.9,x:0.8,y:2.7},0).wait(1).to({scaleX:1.07,scaleY:1.04,rotation:-10.2,x:1,y:3.1},0).wait(1).to({scaleX:1.08,scaleY:1.04,rotation:-11.3,x:1.2,y:3.4},0).wait(1).to({scaleX:1.09,scaleY:1.05,rotation:-12.4,x:1.4,y:3.8},0).wait(1).to({scaleX:1.09,scaleY:1.05,rotation:-13.3,x:1.5,y:4},0).wait(1).to({scaleX:1.1,scaleY:1.05,rotation:-14,x:1.6,y:4.2},0).wait(1).to({scaleX:1.1,scaleY:1.06,rotation:-14.6,y:4.4},0).wait(1).to({scaleX:1.1,scaleY:1.06,rotation:-14.9,x:1.7,y:4.5},0).wait(1).to({regX:0.2,regY:-0.1,scaleX:1.1,rotation:-15,x:15.4,y:-9.2},0).wait(1).to({regX:-15.2,regY:9.1,rotation:-14.9,x:1.5,y:4.6},0).wait(1).to({scaleX:1.1,scaleY:1.06,rotation:-14.7,y:4.5},0).wait(1).to({scaleX:1.1,scaleY:1.06,rotation:-14.4,x:1.4,y:4.4},0).wait(1).to({scaleX:1.1,scaleY:1.05,rotation:-13.9,y:4.3},0).wait(1).to({scaleX:1.09,scaleY:1.05,rotation:-13.3,x:1.3,y:4.1},0).wait(1).to({scaleX:1.09,scaleY:1.05,rotation:-12.5,x:1.2,y:3.9},0).wait(1).to({scaleX:1.08,scaleY:1.05,rotation:-11.7,x:1,y:3.6},0).wait(1).to({scaleX:1.07,scaleY:1.04,rotation:-10.7,x:0.9,y:3.3},0).wait(1).to({scaleX:1.07,scaleY:1.04,rotation:-9.7,x:0.8,y:3},0).wait(1).to({scaleX:1.06,scaleY:1.03,rotation:-8.6,x:0.6,y:2.7},0).wait(1).to({scaleX:1.05,scaleY:1.03,rotation:-7.4,x:0.5,y:2.3},0).wait(1).to({scaleX:1.04,scaleY:1.02,rotation:-6.3,x:0.4,y:2},0).wait(1).to({scaleX:1.03,scaleY:1.02,rotation:-5.1,x:0.3,y:1.6},0).wait(1).to({scaleX:1.03,scaleY:1.02,rotation:-4,x:0.1,y:1.3},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:-3.1,x:0,y:1},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-2.2,y:0.7},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:-1.4,x:-0.1,y:0.5},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:-0.8,y:0.3},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.4,x:-0.2,y:0.2},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.1,y:0.1},0).wait(1).to({regX:0,regY:0,scaleX:1,rotation:0,x:15.2,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:1,scaleY:1,rotation:0.1,x:0.1,y:0},0).wait(1).to({scaleX:0.99,scaleY:1,rotation:0.5,x:0.2,y:-0.1},0).wait(1).to({scaleX:0.97,scaleY:1,rotation:1.1,x:0.3,y:-0.2},0).wait(1).to({scaleX:0.95,scaleY:1.01,rotation:1.9,x:0.5,y:-0.3},0).wait(1).to({scaleX:0.92,scaleY:1.01,rotation:2.9,x:0.8,y:-0.6},0).wait(1).to({scaleX:0.89,scaleY:1.02,rotation:4.2,x:1,y:-0.8},0).wait(1).to({scaleX:0.85,scaleY:1.03,rotation:5.6,x:1.5,y:-1},0).wait(1).to({scaleX:0.81,scaleY:1.03,rotation:7.2,x:1.9,y:-1.3},0).wait(1).to({scaleX:0.76,scaleY:1.04,rotation:8.9,x:2.4,y:-1.5},0).wait(1).to({scaleX:0.72,scaleY:1.05,rotation:10.7,x:2.9,y:-1.7},0).wait(1).to({scaleX:0.67,scaleY:1.06,rotation:12.5,x:3.3,y:-1.9},0).wait(1).to({scaleX:0.62,scaleY:1.07,rotation:14.2,x:3.7,y:-2},0).wait(1).to({scaleX:0.58,scaleY:1.08,rotation:15.8,x:4.2,y:-2.1},0).wait(1).to({scaleX:0.54,scaleY:1.08,rotation:17.3,x:4.6},0).wait(1).to({scaleX:0.51,scaleY:1.09,rotation:18.6,x:4.9},0).wait(1).to({scaleX:0.48,scaleY:1.09,rotation:19.6,x:5.1,y:-2.2},0).wait(1).to({scaleX:0.46,scaleY:1.1,rotation:20.3,x:5.4},0).wait(1).to({scaleX:0.45,scaleY:1.1,rotation:20.8,x:5.5,y:-2.1},0).wait(1).to({regX:0.1,regY:-0.1,scaleX:0.45,scaleY:1.1,rotation:21,x:15.4,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:0.45,rotation:20.9,x:5.4,y:-2},0).wait(1).to({scaleX:0.45,scaleY:1.1,rotation:20.7,x:5.3},0).wait(1).to({scaleX:0.46,scaleY:1.1,rotation:20.4,x:5.2,y:-2.1},0).wait(1).to({scaleX:0.47,scaleY:1.09,rotation:20},0).wait(1).to({scaleX:0.48,scaleY:1.09,rotation:19.5,x:5},0).wait(1).to({scaleX:0.5,scaleY:1.09,rotation:18.9,x:4.9,y:-2},0).wait(1).to({scaleX:0.52,scaleY:1.09,rotation:18.1,x:4.7},0).wait(1).to({scaleX:0.54,scaleY:1.08,rotation:17.3,x:4.5},0).wait(1).to({scaleX:0.57,scaleY:1.08,rotation:16.3,x:4.2},0).wait(1).to({scaleX:0.6,scaleY:1.07,rotation:15.3,x:3.9},0).wait(1).to({scaleX:0.63,scaleY:1.07,rotation:14.2,x:3.7,y:-1.9},0).wait(1).to({scaleX:0.66,scaleY:1.06,rotation:13,x:3.4,y:-1.8},0).wait(1).to({scaleX:0.69,scaleY:1.06,rotation:11.8,x:3,y:-1.7},0).wait(1).to({scaleX:0.72,scaleY:1.05,rotation:10.5,x:2.7,y:-1.6},0).wait(1).to({scaleX:0.75,scaleY:1.04,rotation:9.3,x:2.3,y:-1.5},0).wait(1).to({scaleX:0.79,scaleY:1.04,rotation:8,x:2,y:-1.3},0).wait(1).to({scaleX:0.82,scaleY:1.03,rotation:6.8,x:1.7,y:-1.1},0).wait(1).to({scaleX:0.85,scaleY:1.03,rotation:5.7,x:1.4,y:-0.9},0).wait(1).to({scaleX:0.88,scaleY:1.02,rotation:4.6,x:1.1,y:-0.8},0).wait(1).to({scaleX:0.91,scaleY:1.02,rotation:3.6,x:0.8,y:-0.6},0).wait(1).to({scaleX:0.93,scaleY:1.01,rotation:2.6,x:0.5,y:-0.4},0).wait(1).to({scaleX:0.95,scaleY:1.01,rotation:1.9,x:0.3,y:-0.3},0).wait(1).to({scaleX:0.97,scaleY:1.01,rotation:1.2,x:0.2,y:-0.1},0).wait(1).to({scaleX:0.98,scaleY:1,rotation:0.7,x:0.1,y:0},0).wait(1).to({scaleX:0.99,scaleY:1,rotation:0.3,x:-0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.1,y:0.1},0).wait(1).to({regX:0,regY:0,scaleX:1,rotation:0,x:15.2,y:-9.1},0).wait(32).to({regX:-15.2,regY:9.1,x:0,y:0},0).wait(1).to({rotation:-0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.2,x:0.1,y:0.1},0).wait(1).to({scaleY:1,rotation:-0.3},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.5,y:0.2},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.7,y:0.3},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.9},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-1.2,y:0.4},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-1.5,x:0.2,y:0.5},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-1.9,y:0.6},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-2.3,y:0.7},0).wait(1).to({scaleX:1.01,scaleY:1.02,rotation:-2.7,x:0.3,y:0.9},0).wait(1).to({scaleX:1.01,scaleY:1.02,rotation:-3.2,y:1},0).wait(1).to({scaleX:1.02,scaleY:1.02,rotation:-3.7,x:0.4,y:1.2},0).wait(1).to({scaleX:1.02,scaleY:1.02,rotation:-4.2,x:0.5,y:1.4},0).wait(1).to({scaleX:1.02,scaleY:1.03,rotation:-4.7,y:1.5},0).wait(1).to({scaleX:1.02,scaleY:1.03,rotation:-5.3,x:0.6,y:1.7},0).wait(1).to({scaleX:1.03,scaleY:1.03,rotation:-5.8,x:0.7,y:1.9},0).wait(1).to({scaleX:1.03,scaleY:1.04,rotation:-6.4,x:0.8,y:2.1},0).wait(1).to({scaleX:1.03,scaleY:1.04,rotation:-7,y:2.2},0).wait(1).to({scaleX:1.04,scaleY:1.04,rotation:-7.6,x:0.9,y:2.4},0).wait(1).to({scaleX:1.04,scaleY:1.05,rotation:-8.2,x:1,y:2.6},0).wait(1).to({scaleX:1.04,scaleY:1.05,rotation:-8.8,x:1.1,y:2.8},0).wait(1).to({scaleX:1.05,scaleY:1.06,rotation:-9.4,x:1.2,y:2.9},0).wait(1).to({scaleX:1.05,scaleY:1.06,rotation:-10,x:1.3,y:3.1},0).wait(1).to({scaleX:1.05,scaleY:1.06,rotation:-10.6,x:1.4,y:3.3},0).wait(1).to({scaleX:1.05,scaleY:1.07,rotation:-11.1,x:1.5,y:3.5},0).wait(1).to({scaleX:1.06,scaleY:1.07,rotation:-11.7,x:1.6,y:3.6},0).wait(1).to({scaleX:1.06,scaleY:1.07,rotation:-12.2,x:1.7,y:3.8},0).wait(1).to({scaleX:1.06,scaleY:1.07,rotation:-12.6,x:1.8,y:3.9},0).wait(1).to({scaleX:1.06,scaleY:1.08,rotation:-13.1,y:4.1},0).wait(1).to({scaleX:1.06,scaleY:1.08,rotation:-13.5,x:1.9,y:4.2},0).wait(1).to({scaleX:1.07,scaleY:1.08,rotation:-13.8,x:2,y:4.3},0).wait(1).to({scaleX:1.07,scaleY:1.08,rotation:-14.1,y:4.4},0).wait(1).to({scaleX:1.07,scaleY:1.08,rotation:-14.4,x:2.1,y:4.5},0).wait(1).to({scaleX:1.07,scaleY:1.09,rotation:-14.6},0).wait(1).to({scaleX:1.07,scaleY:1.09,rotation:-14.8,y:4.6},0).wait(1).to({scaleX:1.07,scaleY:1.09,rotation:-14.9,x:2.2},0).wait(1).to({rotation:-15},0).wait(1).to({regX:0.1,regY:-0.1,x:15.4,y:-9.2},0).wait(1).to({regX:-15.2,regY:9.1,x:2.1,y:4.8},0).wait(1).to({rotation:-14.9,y:4.7},0).wait(1).to({scaleX:1.07,scaleY:1.09,rotation:-14.7,x:2},0).wait(1).to({scaleX:1.07,scaleY:1.08,rotation:-14.5,y:4.6},0).wait(1).to({scaleX:1.07,scaleY:1.08,rotation:-14.2,x:1.9,y:4.5},0).wait(1).to({scaleX:1.07,scaleY:1.08,rotation:-13.8,y:4.4},0).wait(1).to({scaleX:1.06,scaleY:1.08,rotation:-13.3,x:1.8,y:4.3},0).wait(1).to({scaleX:1.06,scaleY:1.08,rotation:-12.8,x:1.7,y:4.2},0).wait(1).to({scaleX:1.06,scaleY:1.07,rotation:-12.3,x:1.6,y:4},0).wait(1).to({scaleX:1.06,scaleY:1.07,rotation:-11.7,x:1.5,y:3.8},0).wait(1).to({scaleX:1.05,scaleY:1.06,rotation:-11,x:1.4,y:3.6},0).wait(1).to({scaleX:1.05,scaleY:1.06,rotation:-10.3,x:1.2,y:3.4},0).wait(1).to({scaleX:1.05,scaleY:1.06,rotation:-9.6,y:3.1},0).wait(1).to({scaleX:1.04,scaleY:1.05,rotation:-8.8,x:1,y:2.9},0).wait(1).to({scaleX:1.04,scaleY:1.05,rotation:-8,x:0.9,y:2.7},0).wait(1).to({scaleX:1.03,scaleY:1.04,rotation:-7.2,x:0.8,y:2.4},0).wait(1).to({scaleX:1.03,scaleY:1.04,rotation:-6.4,x:0.7,y:2.2},0).wait(1).to({scaleX:1.03,scaleY:1.03,rotation:-5.6,x:0.5,y:1.9},0).wait(1).to({scaleX:1.02,scaleY:1.03,rotation:-4.8,y:1.6},0).wait(1).to({scaleX:1.02,scaleY:1.02,rotation:-4,x:0.4,y:1.4},0).wait(1).to({scaleX:1.02,scaleY:1.02,rotation:-3.3,x:0.3,y:1.2},0).wait(1).to({scaleX:1.01,scaleY:1.02,rotation:-2.7,x:0.2,y:1},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-2.1,x:0.1,y:0.8},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-1.5,y:0.6},0).wait(1).to({scaleX:1,scaleY:1.01,rotation:-1.1,x:0,y:0.5},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.7,y:0.4},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.4,x:-0.1,y:0.2},0).wait(1).to({scaleX:1,scaleY:1,rotation:-0.2,x:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:0,x:-0.1,y:0.1},0).wait(1).to({regX:0,regY:0,x:15.2,y:-9.1},0).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-193.8,-157.5,498,563);


(lib.hr5copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.det13();
	this.instance.parent = this;
	this.instance.setTransform(15.2,-9.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:-15.2,regY:9.1,x:0,y:0},0).wait(1).to({rotation:0.1},0).wait(1).to({scaleY:1,rotation:0.2},0).wait(1).to({scaleY:1,rotation:0.3,y:-0.1},0).wait(1).to({scaleY:1,rotation:0.5,x:-0.1},0).wait(1).to({scaleY:1,rotation:0.7},0).wait(1).to({scaleY:1,rotation:0.9,y:-0.2},0).wait(1).to({scaleY:1.01,rotation:1.2,x:-0.2},0).wait(1).to({scaleY:1.01,rotation:1.5,y:-0.3},0).wait(1).to({scaleY:1.01,rotation:1.9,x:-0.3,y:-0.4},0).wait(1).to({scaleY:1.01,rotation:2.3,y:-0.5},0).wait(1).to({scaleX:1,scaleY:1.02,rotation:2.7,x:-0.4},0).wait(1).to({scaleY:1.02,rotation:3.2,y:-0.7},0).wait(1).to({scaleY:1.02,rotation:3.7,x:-0.5,y:-0.8},0).wait(1).to({scaleY:1.02,rotation:4.2,x:-0.6,y:-0.9},0).wait(1).to({scaleY:1.03,rotation:4.7,x:-0.7,y:-1},0).wait(1).to({scaleY:1.03,rotation:5.3,y:-1.1},0).wait(1).to({scaleY:1.03,rotation:5.8,x:-0.8,y:-1.3},0).wait(1).to({scaleY:1.04,rotation:6.4,x:-0.9,y:-1.4},0).wait(1).to({scaleY:1.04,rotation:7,y:-1.5},0).wait(1).to({scaleY:1.04,rotation:7.6,x:-1,y:-1.7},0).wait(1).to({scaleX:1,scaleY:1.05,rotation:8.2,x:-1.1,y:-1.8},0).wait(1).to({scaleY:1.05,rotation:8.8,x:-1.2,y:-2},0).wait(1).to({scaleY:1.06,rotation:9.4,y:-2.2},0).wait(1).to({scaleY:1.06,rotation:10,x:-1.3,y:-2.3},0).wait(1).to({scaleY:1.06,rotation:10.6,x:-1.4,y:-2.4},0).wait(1).to({scaleY:1.07,rotation:11.1,y:-2.6},0).wait(1).to({scaleY:1.07,rotation:11.7,x:-1.5,y:-2.7},0).wait(1).to({scaleY:1.07,rotation:12.2,y:-2.8},0).wait(1).to({scaleY:1.07,rotation:12.6,x:-1.6,y:-2.9},0).wait(1).to({scaleY:1.08,rotation:13.1,y:-3},0).wait(1).to({scaleX:1,scaleY:1.08,rotation:13.5,x:-1.7,y:-3.1},0).wait(1).to({scaleY:1.08,rotation:13.8,y:-3.2},0).wait(1).to({scaleY:1.08,rotation:14.1,x:-1.8,y:-3.3},0).wait(1).to({scaleY:1.08,rotation:14.4},0).wait(1).to({scaleY:1.09,rotation:14.6,y:-3.4},0).wait(1).to({scaleY:1.09,rotation:14.8},0).wait(1).to({scaleY:1.09,rotation:14.9,x:-1.9,y:-3.5},0).wait(1).to({rotation:15},0).wait(1).to({regX:0.1,regY:-0.1,x:15.4,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,x:-2,y:-3.3},0).wait(1).to({rotation:14.9},0).wait(1).to({scaleY:1.09,rotation:14.7,x:-1.9},0).wait(1).to({scaleY:1.08,rotation:14.5,y:-3.2},0).wait(1).to({scaleY:1.08,rotation:14.2,y:-3.1},0).wait(1).to({scaleY:1.08,rotation:13.8,x:-1.8,y:-3},0).wait(1).to({scaleY:1.08,rotation:13.3,y:-2.9},0).wait(1).to({scaleX:1,scaleY:1.08,rotation:12.8,x:-1.7,y:-2.8},0).wait(1).to({scaleY:1.07,rotation:12.3,x:-1.6,y:-2.7},0).wait(1).to({scaleY:1.07,rotation:11.7,y:-2.5},0).wait(1).to({scaleY:1.06,rotation:11,x:-1.5,y:-2.4},0).wait(1).to({scaleY:1.06,rotation:10.3,x:-1.4,y:-2.2},0).wait(1).to({scaleY:1.06,rotation:9.6,x:-1.3,y:-2},0).wait(1).to({scaleY:1.05,rotation:8.8,x:-1.2,y:-1.8},0).wait(1).to({scaleY:1.05,rotation:8,x:-1.1,y:-1.6},0).wait(1).to({scaleX:1,scaleY:1.04,rotation:7.2,y:-1.4},0).wait(1).to({scaleY:1.04,rotation:6.4,x:-1,y:-1.2},0).wait(1).to({scaleY:1.03,rotation:5.6,x:-0.8,y:-1},0).wait(1).to({scaleY:1.03,rotation:4.8,y:-0.9},0).wait(1).to({scaleY:1.02,rotation:4,x:-0.6,y:-0.7},0).wait(1).to({scaleY:1.02,rotation:3.3,x:-0.5,y:-0.6},0).wait(1).to({scaleY:1.02,rotation:2.7,y:-0.4},0).wait(1).to({scaleX:1,scaleY:1.01,rotation:2.1,x:-0.4,y:-0.3},0).wait(1).to({scaleY:1.01,rotation:1.5,x:-0.3,y:-0.1},0).wait(1).to({scaleY:1.01,rotation:1.1,x:-0.2},0).wait(1).to({scaleY:1,rotation:0.7,x:-0.1,y:0},0).wait(1).to({scaleY:1,rotation:0.4,y:0.1},0).wait(1).to({scaleY:1,rotation:0.2},0).wait(1).to({scaleY:1,rotation:0,x:0,y:0.2},0).wait(1).to({regX:0,regY:0,x:15.2,y:-9.1},0).wait(146).to({regX:-15.2,regY:9.1,scaleX:1,rotation:0.1,x:0,y:0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.3,y:0},0).wait(1).to({scaleX:0.99,scaleY:1,rotation:0.8,x:0.1,y:-0.1},0).wait(1).to({scaleX:0.98,scaleY:1,rotation:1.3,y:-0.2},0).wait(1).to({scaleX:0.98,scaleY:1.01,rotation:2.1,y:-0.4},0).wait(1).to({scaleX:0.97,scaleY:1.01,rotation:3,y:-0.6},0).wait(1).to({scaleX:0.95,scaleY:1.02,rotation:4,y:-0.8},0).wait(1).to({scaleX:0.94,scaleY:1.02,rotation:5.2,y:-1.1},0).wait(1).to({scaleX:0.93,scaleY:1.02,rotation:6.4,x:0.2,y:-1.3},0).wait(1).to({scaleX:0.91,scaleY:1.03,rotation:7.7,x:0.3,y:-1.6},0).wait(1).to({scaleX:0.9,scaleY:1.03,rotation:8.9,x:0.4,y:-1.8},0).wait(1).to({scaleX:0.88,scaleY:1.04,rotation:10.2,y:-2.1},0).wait(1).to({scaleX:0.87,scaleY:1.04,rotation:11.3,x:0.5,y:-2.3},0).wait(1).to({scaleX:0.86,scaleY:1.05,rotation:12.4,x:0.6,y:-2.5},0).wait(1).to({scaleX:0.85,scaleY:1.05,rotation:13.3,y:-2.7},0).wait(1).to({scaleX:0.84,scaleY:1.05,rotation:14,y:-2.8},0).wait(1).to({scaleX:0.83,scaleY:1.06,rotation:14.6,x:0.7,y:-2.9},0).wait(1).to({scaleX:0.83,scaleY:1.06,rotation:14.9,y:-3},0).wait(1).to({regX:0.1,regY:-0.1,scaleX:0.83,rotation:15,x:15.4,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:0.83,rotation:14.9,x:0.6,y:-3},0).wait(1).to({scaleX:0.83,scaleY:1.06,rotation:14.7,y:-2.9},0).wait(1).to({scaleX:0.83,scaleY:1.06,rotation:14.4},0).wait(1).to({scaleX:0.84,scaleY:1.05,rotation:13.9,x:0.5,y:-2.8},0).wait(1).to({scaleX:0.85,scaleY:1.05,rotation:13.3,y:-2.7},0).wait(1).to({scaleX:0.86,scaleY:1.05,rotation:12.5,y:-2.5},0).wait(1).to({scaleX:0.87,scaleY:1.05,rotation:11.7,y:-2.4},0).wait(1).to({scaleX:0.88,scaleY:1.04,rotation:10.7,x:0.4,y:-2.2},0).wait(1).to({scaleX:0.89,scaleY:1.04,rotation:9.7,x:0.3,y:-2},0).wait(1).to({scaleX:0.9,scaleY:1.03,rotation:8.6,x:0.2,y:-1.8},0).wait(1).to({scaleX:0.91,scaleY:1.03,rotation:7.4,y:-1.5},0).wait(1).to({scaleX:0.93,scaleY:1.02,rotation:6.3,y:-1.3},0).wait(1).to({scaleX:0.94,scaleY:1.02,rotation:5.1,x:0.1,y:-1.1},0).wait(1).to({scaleX:0.95,scaleY:1.02,rotation:4,x:0,y:-0.8},0).wait(1).to({scaleX:0.97,scaleY:1.01,rotation:3.1,y:-0.6},0).wait(1).to({scaleX:0.98,scaleY:1.01,rotation:2.2,y:-0.4},0).wait(1).to({scaleX:0.98,scaleY:1,rotation:1.4,y:-0.2},0).wait(1).to({scaleX:0.99,scaleY:1,rotation:0.8,x:-0.1,y:-0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.4,y:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.1,y:0.1},0).wait(1).to({regX:0,regY:0,scaleX:1,rotation:0,x:15.2,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:1,scaleY:1,rotation:0.1,x:0,y:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.5,y:-0.1},0).wait(1).to({scaleX:0.99,scaleY:1,rotation:1.1,y:-0.2},0).wait(1).to({scaleX:0.99,scaleY:1.01,rotation:1.9,y:-0.4},0).wait(1).to({scaleX:0.98,scaleY:1.01,rotation:2.9,x:-0.1,y:-0.6},0).wait(1).to({scaleX:0.97,scaleY:1.02,rotation:4.2,y:-0.9},0).wait(1).to({scaleX:0.96,scaleY:1.03,rotation:5.6,y:-1.2},0).wait(1).to({scaleX:0.95,scaleY:1.03,rotation:7.2,x:-0.2,y:-1.5},0).wait(1).to({scaleX:0.93,scaleY:1.04,rotation:8.9,y:-1.9},0).wait(1).to({scaleX:0.92,scaleY:1.05,rotation:10.7,x:-0.1,y:-2.3},0).wait(1).to({scaleX:0.91,scaleY:1.06,rotation:12.5,x:-0.2,y:-2.6},0).wait(1).to({scaleX:0.89,scaleY:1.07,rotation:14.2,y:-3},0).wait(1).to({scaleX:0.88,scaleY:1.08,rotation:15.8,x:-0.1,y:-3.3},0).wait(1).to({scaleX:0.87,scaleY:1.08,rotation:17.3,x:-0.2,y:-3.6},0).wait(1).to({scaleX:0.86,scaleY:1.09,rotation:18.6,x:-0.1,y:-3.8},0).wait(1).to({scaleX:0.85,scaleY:1.09,rotation:19.6,x:-0.2,y:-4.1},0).wait(1).to({scaleX:0.85,scaleY:1.1,rotation:20.3,x:-0.1,y:-4.2},0).wait(1).to({scaleX:0.84,scaleY:1.1,rotation:20.8,y:-4.3},0).wait(1).to({regX:0.1,regY:-0.1,scaleX:0.84,scaleY:1.1,rotation:21,x:15.4,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:0.84,rotation:20.9,x:-0.3,y:-4.2},0).wait(1).to({scaleX:0.84,scaleY:1.1,rotation:20.7},0).wait(1).to({scaleX:0.84,scaleY:1.1,rotation:20.4,y:-4.1},0).wait(1).to({scaleX:0.85,scaleY:1.09,rotation:20,y:-4},0).wait(1).to({scaleX:0.85,scaleY:1.09,rotation:19.5,y:-3.9},0).wait(1).to({scaleX:0.86,scaleY:1.09,rotation:18.9,y:-3.8},0).wait(1).to({scaleX:0.86,scaleY:1.09,rotation:18.1,y:-3.6},0).wait(1).to({scaleX:0.87,scaleY:1.08,rotation:17.3,y:-3.5},0).wait(1).to({scaleX:0.88,scaleY:1.08,rotation:16.3,y:-3.3},0).wait(1).to({scaleX:0.88,scaleY:1.07,rotation:15.3,y:-3.1},0).wait(1).to({scaleX:0.89,scaleY:1.07,rotation:14.2,y:-2.9},0).wait(1).to({scaleX:0.9,scaleY:1.06,rotation:13,y:-2.7},0).wait(1).to({scaleX:0.91,scaleY:1.06,rotation:11.8,y:-2.4},0).wait(1).to({scaleX:0.92,scaleY:1.05,rotation:10.5,x:-0.4,y:-2.1},0).wait(1).to({scaleX:0.93,scaleY:1.04,rotation:9.3,y:-1.9},0).wait(1).to({scaleX:0.94,scaleY:1.04,rotation:8,x:-0.3,y:-1.6},0).wait(1).to({scaleX:0.95,scaleY:1.03,rotation:6.8,y:-1.3},0).wait(1).to({scaleX:0.96,scaleY:1.03,rotation:5.7,x:-0.2,y:-1.1},0).wait(1).to({scaleX:0.97,scaleY:1.02,rotation:4.6,x:-0.3,y:-0.9},0).wait(1).to({scaleX:0.97,scaleY:1.02,rotation:3.6,x:-0.2,y:-0.6},0).wait(1).to({scaleX:0.98,scaleY:1.01,rotation:2.6,x:-0.3,y:-0.5},0).wait(1).to({scaleX:0.99,scaleY:1.01,rotation:1.9,x:-0.2,y:-0.3},0).wait(1).to({scaleX:0.99,scaleY:1.01,rotation:1.2,y:-0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.7,x:-0.1,y:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.3},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.1,y:0.1},0).wait(1).to({regX:0,regY:0,scaleX:1,rotation:0,x:15.2,y:-9.1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-193.8,-157.5,498,563);


(lib.hr5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.det13();
	this.instance.parent = this;
	this.instance.setTransform(15.2,-9.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:-15.2,regY:9.1,scaleX:1,rotation:0.1,x:0,y:0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.3,x:-0.1,y:0},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:0.8,x:-0.2,y:-0.1},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:1.3,x:-0.4,y:-0.2},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:2.1,x:-0.6,y:-0.4},0).wait(1).to({scaleX:1.03,scaleY:1.01,rotation:3,x:-0.9,y:-0.6},0).wait(1).to({scaleX:1.04,scaleY:1.02,rotation:4,x:-1.2,y:-0.9},0).wait(1).to({scaleX:1.05,scaleY:1.02,rotation:5.2,x:-1.5,y:-1.2},0).wait(1).to({scaleX:1.06,scaleY:1.02,rotation:6.4,x:-1.8,y:-1.6},0).wait(1).to({scaleX:1.07,scaleY:1.03,rotation:7.7,x:-2.1,y:-1.9},0).wait(1).to({scaleX:1.08,scaleY:1.03,rotation:8.9,x:-2.4,y:-2.3},0).wait(1).to({scaleX:1.1,scaleY:1.04,rotation:10.2,x:-2.8,y:-2.7},0).wait(1).to({scaleX:1.11,scaleY:1.04,rotation:11.3,x:-3,y:-3},0).wait(1).to({scaleX:1.12,scaleY:1.05,rotation:12.4,x:-3.3,y:-3.4},0).wait(1).to({scaleX:1.12,scaleY:1.05,rotation:13.3,x:-3.5,y:-3.7},0).wait(1).to({scaleX:1.13,scaleY:1.05,rotation:14,x:-3.7,y:-3.9},0).wait(1).to({scaleX:1.14,scaleY:1.06,rotation:14.6,x:-3.8,y:-4.1},0).wait(1).to({scaleX:1.14,scaleY:1.06,rotation:14.9,y:-4.2},0).wait(1).to({regX:0.1,regY:0,scaleX:1.14,rotation:15,x:15.3,y:-9},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:1.14,rotation:14.9,x:-4.1,y:-4.2},0).wait(1).to({scaleX:1.14,scaleY:1.06,rotation:14.7,x:-4,y:-4.1},0).wait(1).to({scaleX:1.13,scaleY:1.06,rotation:14.4,x:-3.9,y:-4},0).wait(1).to({scaleX:1.13,scaleY:1.05,rotation:13.9,x:-3.8,y:-3.8},0).wait(1).to({scaleX:1.12,scaleY:1.05,rotation:13.3,x:-3.6,y:-3.6},0).wait(1).to({scaleX:1.12,scaleY:1.05,rotation:12.5,x:-3.4,y:-3.4},0).wait(1).to({scaleX:1.11,scaleY:1.05,rotation:11.7,x:-3.2,y:-3.1},0).wait(1).to({scaleX:1.1,scaleY:1.04,rotation:10.7,x:-3,y:-2.8},0).wait(1).to({scaleX:1.09,scaleY:1.04,rotation:9.7,x:-2.8,y:-2.5},0).wait(1).to({scaleX:1.08,scaleY:1.03,rotation:8.6,x:-2.5,y:-2.2},0).wait(1).to({scaleX:1.07,scaleY:1.03,rotation:7.4,x:-2.2,y:-1.8},0).wait(1).to({scaleX:1.06,scaleY:1.02,rotation:6.3,x:-1.9,y:-1.5},0).wait(1).to({scaleX:1.05,scaleY:1.02,rotation:5.1,x:-1.6,y:-1.2},0).wait(1).to({scaleX:1.04,scaleY:1.02,rotation:4,x:-1.3,y:-0.9},0).wait(1).to({scaleX:1.03,scaleY:1.01,rotation:3.1,x:-1,y:-0.7},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:2.2,x:-0.7,y:-0.5},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:1.4,x:-0.5,y:-0.3},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:0.8,x:-0.3,y:-0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.4,x:-0.2,y:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.1,x:-0.1,y:0.1},0).wait(1).to({regX:0,regY:0,scaleX:1,rotation:0,x:15.2,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:1,scaleY:1,rotation:0.1,x:0,y:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.5,x:-0.1,y:-0.1},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:1.1,x:-0.3,y:-0.2},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:1.9,x:-0.6,y:-0.4},0).wait(1).to({scaleX:1.03,scaleY:1.01,rotation:2.9,x:-0.8,y:-0.7},0).wait(1).to({scaleX:1.04,scaleY:1.02,rotation:4.2,x:-1.3,y:-1},0).wait(1).to({scaleX:1.06,scaleY:1.03,rotation:5.6,x:-1.6,y:-1.3},0).wait(1).to({scaleX:1.07,scaleY:1.03,rotation:7.2,x:-2.1,y:-1.8},0).wait(1).to({scaleX:1.09,scaleY:1.04,rotation:8.9,x:-2.5,y:-2.3},0).wait(1).to({scaleX:1.11,scaleY:1.05,rotation:10.7,x:-3,y:-2.8},0).wait(1).to({scaleX:1.12,scaleY:1.06,rotation:12.5,x:-3.5,y:-3.4},0).wait(1).to({scaleX:1.14,scaleY:1.07,rotation:14.2,x:-3.9,y:-3.9},0).wait(1).to({scaleX:1.16,scaleY:1.08,rotation:15.8,x:-4.2,y:-4.5},0).wait(1).to({scaleX:1.17,scaleY:1.08,rotation:17.3,x:-4.6,y:-5},0).wait(1).to({scaleX:1.18,scaleY:1.09,rotation:18.6,x:-4.9,y:-5.4},0).wait(1).to({scaleX:1.19,scaleY:1.09,rotation:19.6,x:-5.1,y:-5.8},0).wait(1).to({scaleX:1.2,scaleY:1.1,rotation:20.3,x:-5.2,y:-6.1},0).wait(1).to({scaleX:1.21,scaleY:1.1,rotation:20.8,x:-5.4,y:-6.2},0).wait(1).to({regX:0.1,regY:-0.1,scaleX:1.21,scaleY:1.1,rotation:21,x:15.4,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:1.21,rotation:20.9,x:-5.5,y:-6.2},0).wait(1).to({scaleX:1.21,scaleY:1.1,rotation:20.7},0).wait(1).to({scaleX:1.2,scaleY:1.1,rotation:20.4,y:-6.1},0).wait(1).to({scaleX:1.2,scaleY:1.09,rotation:20,x:-5.3,y:-5.9},0).wait(1).to({scaleX:1.19,scaleY:1.09,rotation:19.5,x:-5.2,y:-5.7},0).wait(1).to({scaleX:1.19,scaleY:1.09,rotation:18.9,x:-5.1,y:-5.5},0).wait(1).to({scaleX:1.18,scaleY:1.09,rotation:18.1,x:-4.9,y:-5.2},0).wait(1).to({scaleX:1.17,scaleY:1.08,rotation:17.3,x:-4.7,y:-4.9},0).wait(1).to({scaleX:1.16,scaleY:1.08,rotation:16.3,x:-4.5,y:-4.6},0).wait(1).to({scaleX:1.15,scaleY:1.07,rotation:15.3,x:-4.3,y:-4.2},0).wait(1).to({scaleX:1.14,scaleY:1.07,rotation:14.2,x:-4,y:-3.9},0).wait(1).to({scaleX:1.13,scaleY:1.06,rotation:13,x:-3.7,y:-3.5},0).wait(1).to({scaleX:1.12,scaleY:1.06,rotation:11.8,x:-3.4,y:-3.1},0).wait(1).to({scaleX:1.1,scaleY:1.05,rotation:10.5,x:-3.1,y:-2.7},0).wait(1).to({scaleX:1.09,scaleY:1.04,rotation:9.3,x:-2.8,y:-2.3},0).wait(1).to({scaleX:1.08,scaleY:1.04,rotation:8,x:-2.4,y:-2},0).wait(1).to({scaleX:1.07,scaleY:1.03,rotation:6.8,x:-2.1,y:-1.6},0).wait(1).to({scaleX:1.06,scaleY:1.03,rotation:5.7,x:-1.7,y:-1.3},0).wait(1).to({scaleX:1.05,scaleY:1.02,rotation:4.6,x:-1.5,y:-1},0).wait(1).to({scaleX:1.03,scaleY:1.02,rotation:3.6,x:-1.1,y:-0.7},0).wait(1).to({scaleX:1.03,scaleY:1.01,rotation:2.6,x:-0.9,y:-0.5},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:1.9,x:-0.6,y:-0.4},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:1.2,x:-0.5,y:-0.2},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:0.7,x:-0.3,y:-0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.3,x:-0.2,y:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.1,x:-0.1,y:0.1},0).wait(1).to({regX:0,regY:0,scaleX:1,rotation:0,x:15.2,y:-9.1},0).wait(11).to({regX:-15.2,regY:9.1,x:0,y:0},0).wait(1).to({scaleX:1,rotation:0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.2,x:-0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.3,y:-0.1},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:0.5,x:-0.2},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:0.7},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:0.9,x:-0.3,y:-0.2},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:1.2,x:-0.4,y:-0.3},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:1.5,x:-0.5},0).wait(1).to({scaleX:1.03,scaleY:1.01,rotation:1.9,x:-0.7,y:-0.4},0).wait(1).to({scaleX:1.03,scaleY:1.01,rotation:2.3,x:-0.8,y:-0.5},0).wait(1).to({scaleX:1.04,scaleY:1.02,rotation:2.7,x:-1,y:-0.6},0).wait(1).to({scaleX:1.05,scaleY:1.02,rotation:3.2,x:-1.1,y:-0.7},0).wait(1).to({scaleX:1.05,scaleY:1.02,rotation:3.7,x:-1.3,y:-0.8},0).wait(1).to({scaleX:1.06,scaleY:1.02,rotation:4.2,x:-1.5,y:-0.9},0).wait(1).to({scaleX:1.07,scaleY:1.03,rotation:4.7,x:-1.7,y:-1.1},0).wait(1).to({scaleX:1.07,scaleY:1.03,rotation:5.3,x:-1.9,y:-1.2},0).wait(1).to({scaleX:1.08,scaleY:1.03,rotation:5.8,x:-2.1,y:-1.4},0).wait(1).to({scaleX:1.09,scaleY:1.04,rotation:6.4,x:-2.3,y:-1.5},0).wait(1).to({scaleX:1.1,scaleY:1.04,rotation:7,x:-2.5,y:-1.7},0).wait(1).to({scaleX:1.11,scaleY:1.04,rotation:7.6,x:-2.7,y:-1.9},0).wait(1).to({scaleX:1.12,scaleY:1.05,rotation:8.2,x:-2.9,y:-2.1},0).wait(1).to({scaleX:1.12,scaleY:1.05,rotation:8.8,x:-3.1,y:-2.2},0).wait(1).to({scaleX:1.13,scaleY:1.06,rotation:9.4,x:-3.3,y:-2.4},0).wait(1).to({scaleX:1.14,scaleY:1.06,rotation:10,x:-3.5,y:-2.6},0).wait(1).to({scaleX:1.15,scaleY:1.06,rotation:10.6,x:-3.6,y:-2.8},0).wait(1).to({scaleX:1.16,scaleY:1.07,rotation:11.1,x:-3.8,y:-3},0).wait(1).to({scaleX:1.16,scaleY:1.07,rotation:11.7,x:-4,y:-3.2},0).wait(1).to({scaleX:1.17,scaleY:1.07,rotation:12.2,x:-4.2,y:-3.3},0).wait(1).to({scaleX:1.18,scaleY:1.07,rotation:12.6,x:-4.3,y:-3.4},0).wait(1).to({scaleX:1.18,scaleY:1.08,rotation:13.1,x:-4.4,y:-3.6},0).wait(1).to({scaleX:1.19,scaleY:1.08,rotation:13.5,x:-4.6,y:-3.7},0).wait(1).to({scaleX:1.19,scaleY:1.08,rotation:13.8,x:-4.7,y:-3.9},0).wait(1).to({scaleX:1.2,scaleY:1.08,rotation:14.1,x:-4.8,y:-4},0).wait(1).to({scaleX:1.2,scaleY:1.08,rotation:14.4,x:-4.9,y:-4.1},0).wait(1).to({scaleX:1.21,scaleY:1.09,rotation:14.6,x:-5},0).wait(1).to({scaleX:1.21,scaleY:1.09,rotation:14.8,y:-4.2},0).wait(1).to({scaleX:1.21,scaleY:1.09,rotation:14.9,y:-4.3},0).wait(1).to({scaleX:1.21,rotation:15},0).wait(1).to({regX:0,regY:0,scaleX:1.21,x:15.2,y:-9.1},0).wait(1).to({regX:-15.2,regY:9.1,scaleX:1.21,x:-5.1,y:-4.2},0).wait(1).to({scaleX:1.21,rotation:14.9},0).wait(1).to({scaleX:1.21,scaleY:1.09,rotation:14.7,y:-4.1},0).wait(1).to({scaleX:1.2,scaleY:1.08,rotation:14.5,x:-5,y:-4},0).wait(1).to({scaleX:1.2,scaleY:1.08,rotation:14.2,x:-4.9,y:-3.9},0).wait(1).to({scaleX:1.19,scaleY:1.08,rotation:13.8,x:-4.8,y:-3.8},0).wait(1).to({scaleX:1.19,scaleY:1.08,rotation:13.3,x:-4.6,y:-3.6},0).wait(1).to({scaleX:1.18,scaleY:1.08,rotation:12.8,x:-4.5,y:-3.5},0).wait(1).to({scaleX:1.17,scaleY:1.07,rotation:12.3,x:-4.3,y:-3.3},0).wait(1).to({scaleX:1.16,scaleY:1.07,rotation:11.7,x:-4.1,y:-3.1},0).wait(1).to({scaleX:1.16,scaleY:1.06,rotation:11,x:-3.9,y:-2.9},0).wait(1).to({scaleX:1.15,scaleY:1.06,rotation:10.3,x:-3.6,y:-2.6},0).wait(1).to({scaleX:1.13,scaleY:1.06,rotation:9.6,x:-3.4,y:-2.4},0).wait(1).to({scaleX:1.12,scaleY:1.05,rotation:8.8,x:-3.1,y:-2.2},0).wait(1).to({scaleX:1.11,scaleY:1.05,rotation:8,x:-2.9,y:-1.9},0).wait(1).to({scaleX:1.1,scaleY:1.04,rotation:7.2,x:-2.6,y:-1.7},0).wait(1).to({scaleX:1.09,scaleY:1.04,rotation:6.4,x:-2.3,y:-1.5},0).wait(1).to({scaleX:1.08,scaleY:1.03,rotation:5.6,x:-2,y:-1.3},0).wait(1).to({scaleX:1.07,scaleY:1.03,rotation:4.8,x:-1.8,y:-1.1},0).wait(1).to({scaleX:1.06,scaleY:1.02,rotation:4,x:-1.5,y:-0.9},0).wait(1).to({scaleX:1.05,scaleY:1.02,rotation:3.3,x:-1.3,y:-0.7},0).wait(1).to({scaleX:1.04,scaleY:1.02,rotation:2.7,x:-1,y:-0.5},0).wait(1).to({scaleX:1.03,scaleY:1.01,rotation:2.1,x:-0.8,y:-0.4},0).wait(1).to({scaleX:1.02,scaleY:1.01,rotation:1.5,x:-0.6,y:-0.2},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:1.1,x:-0.4},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:0.7,x:-0.3,y:-0.1},0).wait(1).to({scaleX:1.01,scaleY:1,rotation:0.4,x:-0.2,y:0},0).wait(1).to({scaleX:1,scaleY:1,rotation:0.2,x:-0.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:0,x:0,y:0.1},0).wait(1).to({regX:0,regY:0,scaleX:1,x:15.2,y:-9.1},0).wait(7));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-193.8,-157.5,498,563);


(lib.hr4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.d11();
	this.instance.parent = this;
	this.instance.setTransform(27.1,8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:0.1,scaleX:0.88,x:27.2},59).to({regX:0,scaleX:1,x:27.1},60).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-171.9,-181.5,498,563);


(lib.hr3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.d10();
	this.instance.parent = this;
	this.instance.setTransform(35,-3.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.86},39).to({scaleX:1},40).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-160,-182.7,498,563);


(lib.hr2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.d9();
	this.instance.parent = this;
	this.instance.setTransform(32.1,-4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.84},59).to({scaleX:1},60).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-176.9,-205.5,498,563);


(lib.hr1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.d8();
	this.instance.parent = this;
	this.instance.setTransform(27,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.73},49).to({scaleX:1},50).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-176,-210,498,563);


(lib.hnd1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ArDGUIBVi0IFDBwIhhCqgAnygMICGh1IFeDeIiQB1gAh8kKIAvgbIAhAAIBIg7IEODzIiZBngAFtmnIDChSICVEOIiwA4g");
	mask.setTransform(-11.9,-77.3);

	// Layer 7
	this.instance = new lib.a();
	this.instance.parent = this;
	this.instance.setTransform(-551.4,-85.8,1.815,1.815,0,0,0,-0.1,0);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:0,scaleX:1.41,scaleY:1.41,x:443.4,y:-89},81).wait(71));

	// Layer 3 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_16 = new cjs.Graphics().p("AmXLUIA8jKIAAgeIB+lKIBDiCIAAg7ICPAAIBgmrIC0DgIgvBgIgKBkIAKB3IBDBeIBaAyIAhAGIgQGeIh4AmIAGjdQACgYgIgXQgQgvgwAAQgwAAgTBFQgJAiAAAiIgOCyIi2ASIAmitQAFgmgDgnQgFhOgjgCQgzgCgbAUQglAegSBWQgbB/geBYg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(16).to({graphics:mask_1_graphics_16,x:-0.6,y:72.4}).wait(136));

	// Layer 9
	this.instance_1 = new lib.a();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-6.1,-473.2,1.41,1.41,90);
	this.instance_1._off = true;

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(16).to({_off:false},0).to({x:5.8,y:467.6},92).wait(44));

	// Layer 4 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	mask_2.graphics.p("AgJEZIAPgEQAUgHATgOQBAgpAphTQAqhTAKhqIABhaQgBgWgNgcQgZg5g2glICTmTIAyDcIBTAOIAABRIgJAcIAPACIAACYIAQAZIAADPIhGCSIgBhkQgBgLgHgKQgPgVgbADQgbACgNAYIgHAYIgJERIgyBLIAAhzQgFgMgJgLQgSgUgYACQghAFgPAQQgSAVgCAzIgJDyIhNBMg");
	mask_2.setTransform(41.2,67.8);

	// Layer 8
	this.instance_2 = new lib.a();
	this.instance_2.parent = this;
	this.instance_2.setTransform(42,-440.2,1.41,1.41,90);
	this.instance_2._off = true;

	var maskedShapeInstanceList = [this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(45).to({_off:false},0).to({y:431},106).wait(1));

	// d4
	this.instance_3 = new lib.d4();
	this.instance_3.parent = this;
	this.instance_3.setTransform(10,89.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(152));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-388,-162.4,498,563);


(lib.head = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// det13
	this.instance = new lib.hr5copy2();
	this.instance.parent = this;
	this.instance.setTransform(-23.6,53.2,0.371,0.554,0,29.5,28.1,55.8,123.5);

	this.instance_1 = new lib.hr5();
	this.instance_1.parent = this;
	this.instance_1.setTransform(54.4,112.6,1,1,-6.2,0,0,55.1,124);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// det12
	this.instance_2 = new lib.hr6();
	this.instance_2.parent = this;
	this.instance_2.setTransform(53.7,87.2,0.732,0.732,-24.5,0,0,2.4,123.9);

	this.instance_3 = new lib.hr6();
	this.instance_3.parent = this;
	this.instance_3.setTransform(16.1,116.8,1,1,0,0,0,2.3,124);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// d7
	this.instance_4 = new lib.d7();
	this.instance_4.parent = this;
	this.instance_4.setTransform(27,22.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// d8
	this.instance_5 = new lib.hr5copy2();
	this.instance_5.parent = this;
	this.instance_5.setTransform(26.4,31.2,0.506,0.507,0,5.9,-172.7,55.1,123.9);

	this.instance_6 = new lib.hr5copy();
	this.instance_6.parent = this;
	this.instance_6.setTransform(-10.5,110.4,1,1,0,25.8,24.4,55.1,123.9);

	this.instance_7 = new lib.hr1();
	this.instance_7.parent = this;
	this.instance_7.setTransform(46.6,113.2,1,1,0,0,0,73,71.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// d9
	this.instance_8 = new lib.hr2();
	this.instance_8.parent = this;
	this.instance_8.setTransform(43.2,115.5,1,1,0,0,0,72,76);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// d10
	this.instance_9 = new lib.hr3();
	this.instance_9.parent = this;
	this.instance_9.setTransform(47.2,113.1,1,1,0,0,0,89,98.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// d11
	this.instance_10 = new lib.hr4();
	this.instance_10.parent = this;
	this.instance_10.setTransform(47,113.3,1,1,0,0,0,77,100);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

}).prototype = getMCSymbolPrototype(lib.head, new cjs.Rectangle(-359.7,-245.9,698.6,712.7), null);


(lib.glowe2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_249 = function() {
		//this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(249).call(this.frame_249).wait(1));

	// lt
	this.rndlt = new lib.rndlt_n();
	this.rndlt.parent = this;
	this.rndlt.setTransform(21.1,-100.1);
	this.rndlt.alpha = 0.5;
	this.rndlt.compositeOperation = "lighter";
	this.rndlt._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt).wait(78).to({_off:false},0).wait(172));

	// lt
	this.rndlt_1 = new lib.rndlt_n();
	this.rndlt_1.parent = this;
	this.rndlt_1.setTransform(33.8,-89.5);
	this.rndlt_1.alpha = 0.5;
	this.rndlt_1.compositeOperation = "lighter";
	this.rndlt_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt_1).wait(63).to({_off:false},0).wait(187));

	// lt
	this.rndlt_2 = new lib.rndlt_n();
	this.rndlt_2.parent = this;
	this.rndlt_2.setTransform(46,-67.6);
	this.rndlt_2.alpha = 0.5;
	this.rndlt_2.compositeOperation = "lighter";
	this.rndlt_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt_2).wait(48).to({_off:false},0).wait(202));

	// lt
	this.rndlt_3 = new lib.rndlt_n();
	this.rndlt_3.parent = this;
	this.rndlt_3.setTransform(61,-40.6);
	this.rndlt_3.alpha = 0.5;
	this.rndlt_3.compositeOperation = "lighter";
	this.rndlt_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt_3).wait(34).to({_off:false},0).wait(216));

	// o8
	this.instance = new lib.o8();
	this.instance.parent = this;
	this.instance.setTransform(-83.1,-63.3);
	this.instance.alpha = 0.051;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(78).to({_off:false},0).to({alpha:1},15).wait(57).to({alpha:0.051},0).wait(100));

	// o7
	this.instance_1 = new lib.o7();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-78.3,-47.4);
	this.instance_1.alpha = 0.051;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(63).to({_off:false},0).to({alpha:1},15).wait(65).to({alpha:0.051},0).wait(107));

	// o6
	this.instance_2 = new lib.o6();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-64.3,-26.1);
	this.instance_2.alpha = 0.051;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(48).to({_off:false},0).to({alpha:1},15).wait(73).to({alpha:0.051},0).wait(114));

	// o5
	this.instance_3 = new lib.o5();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-44.5,1.8);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(16).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false,alpha:0.051},0).wait(14).to({alpha:1},14).wait(81).to({alpha:0.051},0).wait(121));

	// tet15
	this.instance_4 = new lib.drk2();
	this.instance_4.parent = this;
	this.instance_4.setTransform(146.4,-14.1,1,1,0,0,0,203.3,2.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(93).to({alpha:0},16).to({_off:true},1).wait(19).to({_off:false,alpha:1},0).wait(121));

	// d3
	this.instance_5 = new lib.d3();
	this.instance_5.parent = this;
	this.instance_5.setTransform(46.1,39);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(250));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-496.9,-401,892,667.5);


(lib.glowe = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_249 = function() {
		//this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(249).call(this.frame_249).wait(1));

	// lt
	this.rndlt = new lib.rndlt_n();
	this.rndlt.parent = this;
	this.rndlt.setTransform(176.4,-102.4);
	this.rndlt.alpha = 0.5;
	this.rndlt.compositeOperation = "lighter";
	this.rndlt._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt).wait(75).to({_off:false},0).wait(175));

	// lt
	this.rndlt_1 = new lib.rndlt_n();
	this.rndlt_1.parent = this;
	this.rndlt_1.setTransform(141,-95.1);
	this.rndlt_1.alpha = 0.5;
	this.rndlt_1.compositeOperation = "lighter";
	this.rndlt_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt_1).wait(69).to({_off:false},0).wait(181));

	// lt
	this.rndlt_2 = new lib.rndlt_n();
	this.rndlt_2.parent = this;
	this.rndlt_2.setTransform(108.1,-74.9);
	this.rndlt_2.alpha = 0.5;
	this.rndlt_2.compositeOperation = "lighter";
	this.rndlt_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt_2).wait(57).to({_off:false},0).wait(193));

	// lt
	this.rndlt_3 = new lib.rndlt_n();
	this.rndlt_3.parent = this;
	this.rndlt_3.setTransform(78.5,-40.6);
	this.rndlt_3.alpha = 0.5;
	this.rndlt_3.compositeOperation = "lighter";
	this.rndlt_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.rndlt_3).wait(39).to({_off:false},0).wait(211));

	// o4
	this.instance = new lib.o4();
	this.instance.parent = this;
	this.instance.setTransform(69.8,-75.6);
	this.instance.alpha = 0.051;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(75).to({_off:false},0).to({alpha:1},18).wait(34).to({alpha:0},0).wait(123));

	// o3
	this.instance_1 = new lib.o3();
	this.instance_1.parent = this;
	this.instance_1.setTransform(38,-69.2);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(65).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false,alpha:0.262},0).to({alpha:1},15).wait(50).to({alpha:0.262},0).wait(116));

	// o2
	this.instance_2 = new lib.o2();
	this.instance_2.parent = this;
	this.instance_2.setTransform(3,-52.6);
	this.instance_2.alpha = 0.051;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(57).to({_off:false},0).to({alpha:1},18).wait(67).to({alpha:0.051},0).wait(108));

	// o1
	this.instance_3 = new lib.o1();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-22.9,-27.6);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(24).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(10).to({_off:false,alpha:0.051},0).to({alpha:1},18).wait(93).to({alpha:0.051},0).wait(100));

	// det14
	this.instance_4 = new lib.drk1();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-140.2,119.9,1,1,0,0,0,-160.8,163.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(109).to({alpha:0},17).wait(1).to({alpha:1},0).wait(123));

	// d4
	this.instance_5 = new lib.hnd1();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-139,119.1,1,1,0,0,0,-139,119.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(250));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-994,-528.7,1445.6,929.3);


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
	this.instance = new lib.a();
	this.instance.parent = this;
	this.instance.setTransform(-0.4,0,4.292,2.414,0,-29.6,0,-0.1,0);
	this.instance.alpha = 0;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:-0.2,scaleX:2.86,scaleY:1.61,x:-0.7,alpha:0.57},14).to({regX:-0.1,scaleX:4.29,scaleY:2.41,x:-0.4,alpha:0},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1338.6,-512.1,2677.2,1024.2);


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


(lib.tors = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.tl();
	this.instance.parent = this;
	this.instance.setTransform(17.4,17.8,1,1,0,0,0,17.4,17.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.05,scaleY:1.05},49).to({scaleX:1,scaleY:1},50).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.7,-856.3,931.1,1155.7);


(lib.mcdev = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// moln
	this.instance = new lib.moln();
	this.instance.parent = this;
	this.instance.setTransform(-10,7.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(111).to({_off:false},0).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},1).wait(6).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(125));

	// lt
	this.instance_1 = new lib.ltb();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-0.2,-142.1,0.186,0.186,0,0,0,0.2,0);
	this.instance_1.alpha = 0.5;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(111).to({_off:false},0).to({regX:0.3,scaleX:6.2,scaleY:6.2,x:0.4,y:-141.5},4).to({_off:true},1).wait(6).to({_off:false,regX:0.2,scaleX:0.19,scaleY:0.19,x:-0.2,y:-142.1},0).to({regX:0.3,scaleX:6.2,scaleY:6.2,x:0.4,y:-141.5},4).to({_off:true},1).wait(123));

	// glowe
	this.instance_2 = new lib.glowe();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-11.1,-2.7,1,1,0,0,0,-139.1,119.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:0,regY:0,x:127.9,y:-121.8},0).wait(1).to({x:127.8,y:-121.7},0).wait(1).to({rotation:-0.1,x:127.7,y:-121.5},0).wait(1).to({x:127.4,y:-121.2},0).wait(1).to({rotation:-0.2,x:127.2,y:-120.9},0).wait(1).to({rotation:-0.3,x:126.8,y:-120.5},0).wait(1).to({rotation:-0.4,x:126.4,y:-120.1},0).wait(1).to({rotation:-0.6,x:126,y:-119.6},0).wait(1).to({rotation:-0.7,x:125.5,y:-119},0).wait(1).to({rotation:-0.9,x:124.9,y:-118.4},0).wait(1).to({rotation:-1.1,x:124.3,y:-117.7},0).wait(1).to({rotation:-1.3,x:123.7,y:-117},0).wait(1).to({rotation:-1.5,x:123,y:-116.2},0).wait(1).to({rotation:-1.7,x:122.2,y:-115.4},0).wait(1).to({rotation:-1.9,x:121.4,y:-114.5},0).wait(1).to({rotation:-2.1,x:120.6,y:-113.6},0).wait(1).to({rotation:-2.4,x:119.8,y:-112.7},0).wait(1).to({rotation:-2.6,x:118.9,y:-111.7},0).wait(1).to({rotation:-2.9,x:118,y:-110.7},0).wait(1).to({rotation:-3.2,x:117.1,y:-109.7},0).wait(1).to({rotation:-3.4,x:116.1,y:-108.6},0).wait(1).to({rotation:-3.7,x:115.2,y:-107.6},0).wait(1).to({rotation:-4,x:114.2,y:-106.5},0).wait(1).to({rotation:-4.2,x:113.3,y:-105.4},0).wait(1).to({rotation:-4.5,x:112.3,y:-104.3},0).wait(1).to({rotation:-4.8,x:111.3,y:-103.3},0).wait(1).to({rotation:-5,x:110.4,y:-102.2},0).wait(1).to({rotation:-5.3,x:109.5,y:-101.2},0).wait(1).to({rotation:-5.6,x:108.5,y:-100.2},0).wait(1).to({rotation:-5.8,x:107.7,y:-99.2},0).wait(1).to({rotation:-6,x:106.8,y:-98.2},0).wait(1).to({rotation:-6.3,x:106,y:-97.3},0).wait(1).to({rotation:-6.5,x:105.2,y:-96.5},0).wait(1).to({rotation:-6.7,x:104.5,y:-95.7},0).wait(1).to({rotation:-6.9,x:103.8,y:-94.9},0).wait(1).to({rotation:-7,x:103.2,y:-94.2},0).wait(1).to({rotation:-7.2,x:102.6,y:-93.6},0).wait(1).to({rotation:-7.3,x:102.1,y:-93},0).wait(1).to({rotation:-7.4,x:101.7,y:-92.5},0).wait(1).to({rotation:-7.5,x:101.3,y:-92.1},0).wait(1).to({rotation:-7.6,x:101,y:-91.8},0).wait(1).to({rotation:-7.7,x:100.8,y:-91.6},0).wait(1).to({x:100.7,y:-91.4},0).wait(1).to({regX:-139.1,regY:119,x:-21.2,y:45.3},0).wait(1).to({regX:0,regY:0,x:100.6,y:-91.3},0).wait(1).to({scaleX:1,scaleY:1,x:100.4,y:-91.1},0).wait(1).to({scaleX:1,scaleY:1,x:100.1,y:-90.7},0).wait(1).to({scaleX:0.99,scaleY:0.99,x:99.7,y:-90.3},0).wait(1).to({scaleX:0.99,scaleY:0.99,x:99.2,y:-89.7},0).wait(1).to({scaleX:0.98,scaleY:0.98,x:98.6,y:-88.9},0).wait(1).to({scaleX:0.98,scaleY:0.98,x:97.8,y:-88},0).wait(1).to({scaleX:0.97,scaleY:0.97,x:97,y:-87.1},0).wait(1).to({scaleX:0.96,scaleY:0.96,x:96.1,y:-86},0).wait(1).to({scaleX:0.95,scaleY:0.95,x:95,y:-84.8},0).wait(1).to({scaleX:0.94,scaleY:0.94,x:94,y:-83.6},0).wait(1).to({scaleX:0.93,scaleY:0.93,rotation:-7.6,x:92.9,y:-82.3},0).wait(1).to({scaleX:0.93,scaleY:0.93,x:91.7,y:-80.9},0).wait(1).to({scaleX:0.92,scaleY:0.92,x:90.5,y:-79.6},0).wait(1).to({scaleX:0.91,scaleY:0.91,x:89.4,y:-78.2},0).wait(1).to({scaleX:0.9,scaleY:0.9,x:88.3,y:-76.9},0).wait(1).to({scaleX:0.89,scaleY:0.89,x:87.2,y:-75.7},0).wait(1).to({scaleX:0.88,scaleY:0.88,x:86.2,y:-74.6},0).wait(1).to({scaleX:0.87,scaleY:0.87,x:85.4,y:-73.6},0).wait(1).to({scaleX:0.87,scaleY:0.87,x:84.6,y:-72.7},0).wait(1).to({scaleX:0.86,scaleY:0.86,x:83.9,y:-71.9},0).wait(1).to({scaleX:0.86,scaleY:0.86,x:83.4,y:-71.3},0).wait(1).to({scaleX:0.85,scaleY:0.85,x:83,y:-70.9},0).wait(1).to({scaleX:0.85,scaleY:0.85,x:82.8,y:-70.6},0).wait(1).to({regX:-138.9,regY:119,x:-21.1,y:45.3},0).wait(1).to({regX:0,regY:0,scaleX:0.85,scaleY:0.85,x:82.7,y:-70.6},0).wait(1).to({scaleX:0.85,scaleY:0.85,x:83.1,y:-71},0).wait(1).to({scaleX:0.86,scaleY:0.86,x:83.6,y:-71.6},0).wait(1).to({scaleX:0.87,scaleY:0.87,x:84.4,y:-72.5},0).wait(1).to({scaleX:0.87,scaleY:0.87,x:85.4,y:-73.7},0).wait(1).to({scaleX:0.88,scaleY:0.88,x:86.6,y:-75.1},0).wait(1).to({scaleX:0.89,scaleY:0.89,x:87.9,y:-76.6},0).wait(1).to({scaleX:0.91,scaleY:0.91,x:89.4,y:-78.4},0).wait(1).to({scaleX:0.92,scaleY:0.92,x:91,y:-80.2},0).wait(1).to({scaleX:0.93,scaleY:0.93,x:92.6,y:-82.1},0).wait(1).to({scaleX:0.95,scaleY:0.95,rotation:-7.7,x:94.2,y:-83.9},0).wait(1).to({scaleX:0.96,scaleY:0.96,x:95.7,y:-85.7},0).wait(1).to({scaleX:0.97,scaleY:0.97,x:97.1,y:-87.3},0).wait(1).to({scaleX:0.98,scaleY:0.98,x:98.3,y:-88.6},0).wait(1).to({scaleX:0.99,scaleY:0.99,x:99.2,y:-89.8},0).wait(1).to({scaleX:1,scaleY:1,x:99.9,y:-90.6},0).wait(1).to({scaleX:1,scaleY:1,x:100.4,y:-91.1},0).wait(1).to({regX:-139.1,regY:119,scaleX:1,scaleY:1,x:-21.2,y:45.3},0).wait(1).to({regX:0,regY:0,x:100.7,y:-91.4},0).wait(19).to({regX:-139.1,regY:119,x:-21.2,y:45.3},0).wait(1).to({regX:0,regY:0,x:96.6,y:-89},0).wait(1).to({x:85.8,y:-82.7},0).wait(1).to({x:74,y:-75.9},0).wait(1).to({regX:-139.1,regY:119,x:-52.8,y:63.7},0).wait(1).to({regX:0,regY:0,x:73,y:-75.3},0).wait(1).to({x:83.8,y:-81.6},0).wait(1).to({x:95.6,y:-88.4},0).wait(1).to({regX:-139.1,regY:119,x:-21.2,y:45.3},0).wait(5).to({regX:0,regY:0,scaleX:1.11,scaleY:1.11,rotation:-12.9,x:98.6,y:-88.1},0).wait(1).to({regX:-138.8,regY:119,scaleX:1.23,scaleY:1.23,rotation:-18.9,x:-23.2,y:109.1},0).wait(1).to({regX:0,regY:0,scaleX:1.22,scaleY:1.22,rotation:-18.4,x:92,y:-85.3},0).wait(1).to({scaleX:1.2,scaleY:1.2,rotation:-17,x:94,y:-85.9},0).wait(1).to({scaleX:1.15,scaleY:1.15,rotation:-14.9,x:96.6,y:-86.9},0).wait(1).to({scaleX:1.1,scaleY:1.1,rotation:-12.4,x:98.8,y:-88.2},0).wait(1).to({scaleX:1.05,scaleY:1.05,rotation:-10,x:100,y:-89.7},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:-8.3,x:100.4,y:-90.8},0).wait(1).to({regX:-139.1,regY:119,scaleX:1,scaleY:1,rotation:-7.7,x:-21.2,y:45.3},0).wait(23).to({regX:0,regY:0,x:100.9,y:-91.6},0).wait(1).to({rotation:-7.5,x:101.5,y:-92.3},0).wait(1).to({rotation:-7.2,x:102.5,y:-93.4},0).wait(1).to({rotation:-6.8,x:103.9,y:-94.9},0).wait(1).to({rotation:-6.4,x:105.6,y:-96.8},0).wait(1).to({rotation:-5.8,x:107.6,y:-99.1},0).wait(1).to({rotation:-5.2,x:109.9,y:-101.6},0).wait(1).to({rotation:-4.5,x:112.3,y:-104.3},0).wait(1).to({rotation:-3.8,x:114.9,y:-107.1},0).wait(1).to({rotation:-3.1,x:117.4,y:-110},0).wait(1).to({rotation:-2.4,x:119.8,y:-112.7},0).wait(1).to({rotation:-1.7,x:122.1,y:-115.2},0).wait(1).to({rotation:-1.1,x:124.1,y:-117.4},0).wait(1).to({rotation:-0.7,x:125.7,y:-119.2},0).wait(1).to({rotation:-0.3,x:126.9,y:-120.6},0).wait(1).to({rotation:-0.1,x:127.7,y:-121.5},0).wait(1).to({regX:-139.1,regY:119.1,rotation:0,x:-11.1,y:-2.7},0).wait(1).to({regX:0,regY:0,rotation:0.2,x:128.2,y:-122.2},0).wait(1).to({rotation:0.3,x:128.4,y:-122.7},0).wait(1).to({rotation:0.5,x:128.6,y:-123.1},0).wait(1).to({rotation:0.6,x:128.9,y:-123.5},0).wait(1).to({rotation:0.8,x:129.1,y:-123.9},0).wait(1).to({rotation:0.9,x:129.3,y:-124.4},0).wait(1).to({rotation:1.1,x:129.6,y:-124.8},0).wait(1).to({rotation:1.2,x:129.8,y:-125.2},0).wait(1).to({rotation:1.4,x:130,y:-125.6},0).wait(1).to({rotation:1.5,x:130.2,y:-126},0).wait(1).to({rotation:1.7,x:130.5,y:-126.5},0).wait(1).to({rotation:1.8,x:130.7,y:-126.9},0).wait(1).to({rotation:2,x:130.9,y:-127.3},0).wait(1).to({rotation:2.1,x:131.1,y:-127.7},0).wait(1).to({rotation:2.3,x:131.3,y:-128.1},0).wait(1).to({rotation:2.4,x:131.6,y:-128.5},0).wait(1).to({rotation:2.6,x:131.8,y:-129},0).wait(1).to({rotation:2.7,x:132,y:-129.4},0).wait(1).to({rotation:2.9,x:132.2,y:-129.8},0).wait(1).to({rotation:3,x:132.4,y:-130.2},0).wait(1).to({rotation:3.2,x:132.6,y:-130.6},0).wait(1).to({rotation:3.3,x:132.9,y:-131},0).wait(1).to({rotation:3.5,x:133.1,y:-131.4},0).wait(1).to({rotation:3.6,x:133.3,y:-131.8},0).wait(1).to({rotation:3.8,x:133.5,y:-132.2},0).wait(1).to({rotation:4,x:133.7,y:-132.6},0).wait(1).to({rotation:4.1,x:133.9,y:-133.1},0).wait(1).to({rotation:4.3,x:134.1,y:-133.5},0).wait(1).to({rotation:4.4,x:134.3,y:-133.9},0).wait(1).to({rotation:4.6,x:134.5,y:-134.3},0).wait(1).to({rotation:4.7,x:134.7,y:-134.7},0).wait(1).to({rotation:4.9,x:134.9,y:-135.1},0).wait(1).to({rotation:5,x:135.1,y:-135.5},0).wait(1).to({rotation:5.2,x:135.3,y:-135.9},0).wait(1).to({rotation:5.3,x:135.5,y:-136.3},0).wait(1).to({rotation:5.5,x:135.7,y:-136.7},0).wait(1).to({rotation:5.6,x:135.9,y:-137.1},0).wait(1).to({rotation:5.8,x:136.1,y:-137.5},0).wait(1).to({rotation:5.9,x:136.3,y:-137.9},0).wait(1).to({rotation:6.1,x:136.5,y:-138.3},0).wait(1).to({rotation:6.2,x:136.7,y:-138.7},0).wait(1).to({rotation:6.4,x:136.9,y:-139.1},0).wait(1).to({rotation:6.5,x:137.1,y:-139.5},0).wait(1).to({regX:-139.1,regY:119,rotation:6.7,x:-14.7,y:-37.8},0).wait(1).to({regX:0,regY:0,rotation:6.5,x:137,y:-139.3},0).wait(1).to({rotation:6.3,x:136.8,y:-138.9},0).wait(1).to({rotation:6.2,x:136.6,y:-138.4},0).wait(1).to({rotation:6,x:136.4,y:-138},0).wait(1).to({rotation:5.8,x:136.1,y:-137.5},0).wait(1).to({rotation:5.6,x:135.9,y:-137},0).wait(1).to({rotation:5.5,x:135.7,y:-136.6},0).wait(1).to({rotation:5.3,x:135.5,y:-136.1},0).wait(1).to({rotation:5.1,x:135.2,y:-135.7},0).wait(1).to({rotation:4.9,x:135,y:-135.2},0).wait(1).to({rotation:4.8,x:134.8,y:-134.7},0).wait(1).to({rotation:4.6,x:134.5,y:-134.3},0).wait(1).to({rotation:4.4,x:134.3,y:-133.8},0).wait(1).to({rotation:4.2,x:134.1,y:-133.3},0).wait(1).to({rotation:4,x:133.8,y:-132.9},0).wait(1).to({rotation:3.9,x:133.6,y:-132.4},0).wait(1).to({rotation:3.7,x:133.3,y:-131.9},0).wait(1).to({rotation:3.5,x:133.1,y:-131.4},0).wait(1).to({rotation:3.3,x:132.8,y:-131},0).wait(1).to({rotation:3.2,x:132.6,y:-130.5},0).wait(1).to({rotation:3,x:132.4,y:-130},0).wait(1).to({rotation:2.8,x:132.1,y:-129.5},0).wait(1).to({rotation:2.6,x:131.9,y:-129.1},0).wait(1).to({rotation:2.5,x:131.6,y:-128.6},0).wait(1).to({rotation:2.3,x:131.4,y:-128.1},0).wait(1).to({rotation:2.1,x:131.1,y:-127.6},0).wait(1).to({rotation:1.9,x:130.8,y:-127.1},0).wait(1).to({rotation:1.8,x:130.6,y:-126.6},0).wait(1).to({rotation:1.6,x:130.3,y:-126.2},0).wait(1).to({rotation:1.4,x:130.1,y:-125.7},0).wait(1).to({rotation:1.2,x:129.8,y:-125.2},0).wait(1).to({rotation:1.1,x:129.5,y:-124.7},0).wait(1).to({rotation:0.9,x:129.3,y:-124.2},0).wait(1).to({rotation:0.7,x:129,y:-123.7},0).wait(1).to({rotation:0.5,x:128.8,y:-123.2},0).wait(1).to({rotation:0.4,x:128.5,y:-122.7},0).wait(1).to({rotation:0.2,x:128.2,y:-122.2},0).wait(1).to({regX:-139.1,regY:119.1,rotation:0,x:-11.1,y:-2.7},0).wait(1));

	// glowe2
	this.instance_3 = new lib.glowe2();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-3.7,-1.2,1,1,0,0,0,146.3,-14.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({regX:0,regY:0,x:-150,y:13.4},0).wait(1).to({rotation:0.1,x:-149.9,y:13.2},0).wait(1).to({rotation:0.3,x:-149.7,y:12.8},0).wait(1).to({rotation:0.6,x:-149.5,y:12.2},0).wait(1).to({rotation:0.9,x:-149.2,y:11.5},0).wait(1).to({rotation:1.3,x:-148.8,y:10.6},0).wait(1).to({rotation:1.7,x:-148.3,y:9.6},0).wait(1).to({rotation:2.3,x:-147.7,y:8.5},0).wait(1).to({rotation:2.8,x:-147.1,y:7.2},0).wait(1).to({rotation:3.5,x:-146.4,y:5.8},0).wait(1).to({rotation:4.2,x:-145.6,y:4.3},0).wait(1).to({rotation:4.9,x:-144.7,y:2.6},0).wait(1).to({rotation:5.7,x:-143.8,y:0.8},0).wait(1).to({rotation:6.5,x:-142.7,y:-1},0).wait(1).to({rotation:7.4,x:-141.6,y:-3},0).wait(1).to({rotation:8.3,x:-140.4,y:-5},0).wait(1).to({rotation:9.3,x:-139.1,y:-7.1},0).wait(1).to({rotation:10.2,x:-137.7,y:-9.3},0).wait(1).to({rotation:11.2,x:-136.2,y:-11.6},0).wait(1).to({rotation:12.3,x:-134.7,y:-13.8},0).wait(1).to({rotation:13.3,x:-133.1,y:-16.1},0).wait(1).to({rotation:14.3,x:-131.4,y:-18.4},0).wait(1).to({rotation:15.4,x:-129.7,y:-20.8},0).wait(1).to({rotation:16.5,x:-127.9,y:-23.1},0).wait(1).to({rotation:17.5,x:-126,y:-25.4},0).wait(1).to({rotation:18.6,x:-124.2,y:-27.7},0).wait(1).to({rotation:19.6,x:-122.3,y:-29.9},0).wait(1).to({rotation:20.6,x:-120.4,y:-32.1},0).wait(1).to({rotation:21.6,x:-118.5,y:-34.2},0).wait(1).to({rotation:22.5,x:-116.7,y:-36.2},0).wait(1).to({rotation:23.4,x:-114.8,y:-38.1},0).wait(1).to({rotation:24.3,x:-113.1,y:-40},0).wait(1).to({rotation:25.2,x:-111.3,y:-41.7},0).wait(1).to({rotation:25.9,x:-109.7,y:-43.3},0).wait(1).to({rotation:26.7,x:-108.1,y:-44.8},0).wait(1).to({rotation:27.3,x:-106.7,y:-46.2},0).wait(1).to({rotation:27.9,x:-105.4,y:-47.4},0).wait(1).to({rotation:28.5,x:-104.2,y:-48.5},0).wait(1).to({rotation:28.9,x:-103.2,y:-49.5},0).wait(1).to({rotation:29.3,x:-102.3,y:-50.2},0).wait(1).to({rotation:29.6,x:-101.6,y:-50.8},0).wait(1).to({rotation:29.8,x:-101.1,y:-51.3},0).wait(1).to({rotation:30,x:-100.8,y:-51.6},0).wait(1).to({regX:146.3,regY:-14.8,x:33.4,y:8.8},0).wait(1).to({regX:0,regY:0,x:-100.8,y:-51.6},0).wait(2).to({scaleX:1,scaleY:1,x:-100.9,y:-51.7},0).wait(1).to({scaleX:1,scaleY:1,x:-101},0).wait(1).to({scaleX:1,scaleY:1,x:-101.2,y:-51.8},0).wait(1).to({scaleX:1,scaleY:1,x:-101.4},0).wait(1).to({scaleX:1.01,scaleY:1.01,x:-101.6,y:-51.9},0).wait(1).to({scaleX:1.01,scaleY:1.01,x:-101.8,y:-52},0).wait(1).to({scaleX:1.01,scaleY:1.01,x:-102.1,y:-52.1},0).wait(1).to({scaleX:1.01,scaleY:1.01,x:-102.4,y:-52.2},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:29.9,x:-102.7,y:-52.3},0).wait(1).to({scaleX:1.02,scaleY:1.02,x:-103.1,y:-52.5},0).wait(1).to({scaleX:1.02,scaleY:1.02,x:-103.4,y:-52.6},0).wait(1).to({scaleX:1.02,scaleY:1.02,x:-103.8,y:-52.7},0).wait(1).to({scaleX:1.02,scaleY:1.02,x:-104.1,y:-52.8},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-104.4,y:-53},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-104.7,y:-53.1},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-105,y:-53.2},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-105.3,y:-53.3},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-105.5,y:-53.4},0).wait(1).to({scaleX:1.04,scaleY:1.04,x:-105.7},0).wait(1).to({scaleX:1.04,scaleY:1.04,x:-105.9,y:-53.5},0).wait(1).to({scaleX:1.04,scaleY:1.04,x:-106},0).wait(1).to({x:-106.1},0).wait(1).to({regX:146.3,regY:-14.7,scaleX:1.04,scaleY:1.04,x:33.3,y:8.8},0).wait(1).to({regX:0,regY:0,scaleX:1.04,scaleY:1.04,x:-106,y:-53.6},0).wait(1).to({x:-105.9},0).wait(1).to({scaleX:1.04,scaleY:1.04,x:-105.8,y:-53.5},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-105.5,y:-53.4},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-105.2,y:-53.3},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-104.9,y:-53.2},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:-104.5,y:-53},0).wait(1).to({scaleX:1.02,scaleY:1.02,x:-104,y:-52.9},0).wait(1).to({scaleX:1.02,scaleY:1.02,x:-103.6,y:-52.7},0).wait(1).to({scaleX:1.02,scaleY:1.02,x:-103.1,y:-52.5},0).wait(1).to({scaleX:1.01,scaleY:1.01,x:-102.6,y:-52.3},0).wait(1).to({scaleX:1.01,scaleY:1.01,rotation:30,x:-102.2,y:-52.2},0).wait(1).to({scaleX:1.01,scaleY:1.01,x:-101.8,y:-52},0).wait(1).to({scaleX:1,scaleY:1,x:-101.4,y:-51.9},0).wait(1).to({scaleX:1,scaleY:1,x:-101.1,y:-51.8},0).wait(1).to({scaleX:1,scaleY:1,x:-100.9,y:-51.7},0).wait(1).to({scaleX:1,scaleY:1,x:-100.8},0).wait(1).to({regX:146.3,regY:-14.8,x:33.4,y:8.8},0).wait(1).to({regX:0,regY:0,x:-100.7,y:-51.6},0).wait(19).to({regX:146.3,regY:-14.8,x:33.4,y:8.8},0).wait(1).to({regX:0,regY:0,rotation:31.9,x:-96.5,y:-56},0).wait(1).to({rotation:37,x:-84.3,y:-67.5},0).wait(1).to({rotation:42.6,x:-69.7,y:-79.4},0).wait(1).to({regX:146.3,regY:-14.7,rotation:45,x:50.7,y:8.9},0).wait(1).to({regX:0,regY:0,rotation:43.1,x:-68.4,y:-80.4},0).wait(1).to({rotation:38,x:-81.8,y:-69.6},0).wait(1).to({rotation:32.4,x:-95.3,y:-57.1},0).wait(1).to({regX:146.3,regY:-14.8,rotation:30,x:33.4,y:8.8},0).wait(7).to({regX:0,regY:0,scaleX:1.02,scaleY:1.02,rotation:36.7,x:-94.3,y:-56.8},0).wait(1).to({scaleX:1.08,scaleY:1.08,rotation:51.9,x:-71.4,y:-67},0).wait(1).to({regX:146.2,regY:-14.7,scaleX:1.11,scaleY:1.11,rotation:60,x:40.5,y:61.6},0).wait(1).to({regX:0,regY:0,scaleX:1.1,scaleY:1.1,rotation:59,x:-56.7,y:-70.1},0).wait(1).to({scaleX:1.09,scaleY:1.09,rotation:56.2,x:-62.7,y:-69},0).wait(1).to({scaleX:1.08,scaleY:1.08,rotation:51.7,x:-71.6,y:-66.8},0).wait(1).to({scaleX:1.06,scaleY:1.06,rotation:46,x:-81.4,y:-63.4},0).wait(1).to({scaleX:1.04,scaleY:1.04,rotation:40,x:-90.1,y:-59.2},0).wait(1).to({scaleX:1.02,scaleY:1.02,rotation:34.7,x:-96.2,y:-55.3},0).wait(1).to({scaleX:1,scaleY:1,rotation:31.2,x:-99.5,y:-52.5},0).wait(1).to({regX:146.3,regY:-14.8,scaleX:1,scaleY:1,rotation:30,x:33.4,y:8.8},0).wait(19).to({regX:0,regY:0,rotation:29.8,x:-101.2,y:-51.2},0).wait(1).to({rotation:29.1,x:-102.7,y:-49.9},0).wait(1).to({rotation:28.1,x:-105.1,y:-47.7},0).wait(1).to({rotation:26.6,x:-108.3,y:-44.7},0).wait(1).to({rotation:24.7,x:-112.2,y:-40.8},0).wait(1).to({rotation:22.6,x:-116.6,y:-36.2},0).wait(1).to({rotation:20.1,x:-121.3,y:-31},0).wait(1).to({rotation:17.5,x:-126.1,y:-25.3},0).wait(1).to({rotation:14.7,x:-130.8,y:-19.2},0).wait(1).to({rotation:11.9,x:-135.2,y:-13},0).wait(1).to({rotation:9.2,x:-139.1,y:-7},0).wait(1).to({rotation:6.7,x:-142.5,y:-1.3},0).wait(1).to({rotation:4.4,x:-145.3,y:3.7},0).wait(1).to({rotation:2.6,x:-147.4,y:7.8},0).wait(1).to({rotation:1.2,x:-148.9,y:10.9},0).wait(1).to({rotation:0.3,x:-149.8,y:12.9},0).wait(1).to({regX:146.3,regY:-14.7,rotation:0,x:-3.7,y:-1.2},0).wait(1).to({regX:0,regY:0,rotation:-0.2,x:-150.3,y:13.8},0).wait(1).to({rotation:-0.5,x:-150.5,y:14.1},0).wait(1).to({rotation:-0.7,x:-150.7,y:14.4},0).wait(1).to({rotation:-0.9,x:-151,y:14.7},0).wait(1).to({rotation:-1.2,x:-151.2,y:15},0).wait(1).to({rotation:-1.4,x:-151.4,y:15.3},0).wait(1).to({rotation:-1.6,x:-151.6,y:15.6},0).wait(1).to({rotation:-1.9,x:-151.9,y:15.9},0).wait(1).to({rotation:-2.1,x:-152.1,y:16.2},0).wait(1).to({rotation:-2.3,x:-152.3,y:16.5},0).wait(1).to({rotation:-2.6,x:-152.5,y:16.8},0).wait(1).to({rotation:-2.8,x:-152.7,y:17},0).wait(1).to({rotation:-3,x:-152.9,y:17.3},0).wait(1).to({rotation:-3.3,x:-153.1,y:17.6},0).wait(1).to({rotation:-3.5,x:-153.3,y:17.9},0).wait(1).to({rotation:-3.7,x:-153.5,y:18.2},0).wait(1).to({rotation:-3.9,x:-153.7,y:18.5},0).wait(1).to({rotation:-4.2,x:-153.9,y:18.8},0).wait(1).to({rotation:-4.4,x:-154.1,y:19.1},0).wait(1).to({rotation:-4.6,x:-154.3,y:19.4},0).wait(1).to({rotation:-4.9,x:-154.5,y:19.7},0).wait(1).to({rotation:-5.1,x:-154.7,y:20},0).wait(1).to({rotation:-5.3,x:-154.9,y:20.3},0).wait(1).to({rotation:-5.6,x:-155,y:20.5},0).wait(1).to({rotation:-5.8,x:-155.2,y:20.8},0).wait(1).to({rotation:-6,x:-155.4,y:21.1},0).wait(1).to({rotation:-6.3,x:-155.6,y:21.4},0).wait(1).to({rotation:-6.5,x:-155.7,y:21.7},0).wait(1).to({rotation:-6.7,x:-155.9,y:22},0).wait(1).to({rotation:-7,x:-156.1,y:22.3},0).wait(1).to({rotation:-7.2,x:-156.2,y:22.6},0).wait(1).to({rotation:-7.4,x:-156.4,y:22.8},0).wait(1).to({rotation:-7.7,x:-156.6,y:23.1},0).wait(1).to({rotation:-7.9,x:-156.7,y:23.4},0).wait(1).to({rotation:-8.1,x:-156.9,y:23.7},0).wait(1).to({rotation:-8.4,x:-157,y:24},0).wait(1).to({rotation:-8.6,x:-157.2,y:24.3},0).wait(1).to({rotation:-8.8,x:-157.3,y:24.5},0).wait(1).to({rotation:-9.1,x:-157.5,y:24.8},0).wait(1).to({rotation:-9.3,x:-157.6,y:25.1},0).wait(1).to({rotation:-9.5,x:-157.7,y:25.4},0).wait(1).to({rotation:-9.8,x:-157.9,y:25.7},0).wait(1).to({rotation:-10,x:-158,y:25.9},0).wait(1).to({regX:146.3,regY:-14.7,rotation:-10.2,x:-16.7,y:-14.2},0).wait(1).to({regX:0,regY:0,rotation:-9.9,x:-157.9,y:25.9},0).wait(1).to({rotation:-9.7,x:-157.8,y:25.6},0).wait(1).to({rotation:-9.4,x:-157.6,y:25.2},0).wait(1).to({rotation:-9.1,x:-157.5,y:24.9},0).wait(1).to({rotation:-8.9,x:-157.3,y:24.6},0).wait(1).to({rotation:-8.6,x:-157.1,y:24.3},0).wait(1).to({rotation:-8.3,x:-157,y:23.9},0).wait(1).to({rotation:-8.1,x:-156.8,y:23.6},0).wait(1).to({rotation:-7.8,x:-156.6,y:23.3},0).wait(1).to({rotation:-7.5,x:-156.4,y:22.9},0).wait(1).to({rotation:-7.3,x:-156.2,y:22.6},0).wait(1).to({rotation:-7,x:-156,y:22.3},0).wait(1).to({rotation:-6.7,x:-155.8,y:22},0).wait(1).to({rotation:-6.5,x:-155.7,y:21.6},0).wait(1).to({rotation:-6.2,x:-155.5,y:21.3},0).wait(1).to({rotation:-5.9,x:-155.2,y:21},0).wait(1).to({rotation:-5.6,x:-155,y:20.6},0).wait(1).to({rotation:-5.4,x:-154.8,y:20.3},0).wait(1).to({rotation:-5.1,x:-154.6,y:20},0).wait(1).to({rotation:-4.8,x:-154.4,y:19.6},0).wait(1).to({rotation:-4.6,x:-154.2,y:19.3},0).wait(1).to({rotation:-4.3,x:-154,y:19},0).wait(1).to({rotation:-4,x:-153.7,y:18.6},0).wait(1).to({rotation:-3.8,x:-153.5,y:18.3},0).wait(1).to({rotation:-3.5,x:-153.3,y:17.9},0).wait(1).to({rotation:-3.2,x:-153.1,y:17.6},0).wait(1).to({rotation:-3,x:-152.8,y:17.3},0).wait(1).to({rotation:-2.7,x:-152.6,y:16.9},0).wait(1).to({rotation:-2.4,x:-152.3,y:16.6},0).wait(1).to({rotation:-2.2,x:-152.1,y:16.2},0).wait(1).to({rotation:-1.9,x:-151.8,y:15.9},0).wait(1).to({rotation:-1.6,x:-151.6,y:15.6},0).wait(1).to({rotation:-1.3,x:-151.3,y:15.2},0).wait(1).to({rotation:-1.1,x:-151.1,y:14.9},0).wait(1).to({rotation:-0.8,x:-150.8,y:14.5},0).wait(1).to({rotation:-0.5,x:-150.5,y:14.2},0).wait(1).to({rotation:-0.3,x:-150.3,y:13.8},0).wait(1).to({regX:146.3,regY:-14.7,rotation:0,x:-3.7,y:-1.2},0).wait(1));

	// lag
	this.instance_4 = new lib.lag();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-7.1,-3,1,1,0,0,0,-69.4,-150.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(250));

	// tl
	this.instance_5 = new lib.tors();
	this.instance_5.parent = this;
	this.instance_5.setTransform(211.4,-299.9,1,1,0,0,0,233.8,-278.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(250));

	// head
	this.instance_6 = new lib.head();
	this.instance_6.parent = this;
	this.instance_6.setTransform(-41.9,5.4,1,1,0,0,0,7,125.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(250));

	// d5
	this.instance_7 = new lib.d5();
	this.instance_7.parent = this;
	this.instance_7.setTransform(41.7,-85);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({regX:-2,regY:1,x:39.7,y:-83.9},0).wait(1).to({rotation:0.1},0).wait(2).to({rotation:0.3,x:39.8,y:-83.8},0).wait(1).to({rotation:0.4,x:39.9,y:-83.7},0).wait(1).to({rotation:0.6,x:40,y:-83.6},0).wait(1).to({rotation:0.8,x:40.1,y:-83.5},0).wait(1).to({rotation:1,x:40.3,y:-83.3},0).wait(1).to({rotation:1.3,x:40.4,y:-83.1},0).wait(1).to({rotation:1.6,x:40.5,y:-83},0).wait(1).to({rotation:1.9,x:40.7,y:-82.7},0).wait(1).to({rotation:2.3,x:41,y:-82.5},0).wait(1).to({rotation:2.6,x:41.2,y:-82.3},0).wait(1).to({rotation:3,x:41.4,y:-82},0).wait(1).to({rotation:3.5,x:41.7,y:-81.7},0).wait(1).to({rotation:3.9,x:42,y:-81.5},0).wait(1).to({rotation:4.4,x:42.2,y:-81.2},0).wait(1).to({rotation:4.9,x:42.5,y:-80.8},0).wait(1).to({rotation:5.4,x:42.8,y:-80.5},0).wait(1).to({rotation:5.9,x:43.1,y:-80.2},0).wait(1).to({rotation:6.5,x:43.5,y:-79.9},0).wait(1).to({rotation:7,x:43.8,y:-79.5},0).wait(1).to({rotation:7.6,x:44.1,y:-79.1},0).wait(1).to({rotation:8.1,x:44.4,y:-78.8},0).wait(1).to({rotation:8.7,x:44.7,y:-78.5},0).wait(1).to({rotation:9.2,x:45.1,y:-78.1},0).wait(1).to({rotation:9.7,x:45.4,y:-77.8},0).wait(1).to({rotation:10.3,x:45.7,y:-77.4},0).wait(1).to({rotation:10.8,x:46,y:-77.1},0).wait(1).to({rotation:11.3,x:46.3,y:-76.8},0).wait(1).to({rotation:11.8,x:46.6,y:-76.5},0).wait(1).to({rotation:12.2,x:46.9,y:-76.2},0).wait(1).to({rotation:12.6,x:47.1,y:-76},0).wait(1).to({rotation:13,x:47.3,y:-75.8},0).wait(1).to({rotation:13.4,x:47.5,y:-75.5},0).wait(1).to({rotation:13.7,x:47.7,y:-75.3},0).wait(1).to({rotation:14,x:47.9,y:-75.1},0).wait(1).to({rotation:14.3,x:48.1,y:-75},0).wait(1).to({rotation:14.5,x:48.2,y:-74.8},0).wait(1).to({rotation:14.7,x:48.3,y:-74.7},0).wait(1).to({rotation:14.8,x:48.4,y:-74.6},0).wait(1).to({rotation:14.9,y:-74.5},0).wait(1).to({rotation:15,x:48.5},0).wait(1).to({regX:0,regY:0,x:50.7,y:-75},0).wait(1).to({regX:-2,regY:1,x:48.4,y:-74.5},0).wait(24).to({regX:0,regY:0,x:50.7,y:-75},0).wait(82).to({regX:-2,regY:1,rotation:14.9,x:48.4,y:-74.6},0).wait(1).to({rotation:14.5,x:48.2,y:-74.8},0).wait(1).to({rotation:13.9,x:47.8,y:-75.2},0).wait(1).to({rotation:13.1,x:47.3,y:-75.7},0).wait(1).to({rotation:12.1,x:46.7,y:-76.3},0).wait(1).to({rotation:10.9,x:46,y:-77.1},0).wait(1).to({rotation:9.6,x:45.3,y:-77.9},0).wait(1).to({rotation:8.2,x:44.4,y:-78.8},0).wait(1).to({rotation:6.7,x:43.6,y:-79.7},0).wait(1).to({rotation:5.3,x:42.7,y:-80.6},0).wait(1).to({rotation:4,x:42,y:-81.4},0).wait(1).to({rotation:2.8,x:41.3,y:-82.2},0).wait(1).to({rotation:1.8,x:40.7,y:-82.8},0).wait(1).to({rotation:1,x:40.2,y:-83.3},0).wait(1).to({rotation:0.5,x:39.9,y:-83.6},0).wait(1).to({rotation:0.1,x:39.7,y:-83.9},0).wait(1).to({regX:0,regY:0,rotation:0,x:41.7,y:-85},0).wait(1).to({regX:-2,regY:1,x:39.7,y:-84},0).wait(43).to({regX:0,regY:0,x:41.7,y:-85},0).wait(1).to({regX:-2,regY:1,x:39.7,y:-84},0).wait(37).to({regX:0,regY:0,x:41.7,y:-85},0).wait(1));

	// d6
	this.instance_8 = new lib.d6();
	this.instance_8.parent = this;
	this.instance_8.setTransform(-56.6,-28.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1).to({regX:-7,regY:31,x:-63.6,y:2.5},0).wait(1).to({scaleY:1,rotation:-0.1,x:-63.5},0).wait(1).to({scaleY:1,rotation:-0.2},0).wait(1).to({scaleY:1,rotation:-0.3,x:-63.4,y:2.4},0).wait(1).to({scaleY:0.99,rotation:-0.4,x:-63.3},0).wait(1).to({scaleY:0.99,rotation:-0.6,x:-63.2,y:2.3},0).wait(1).to({scaleY:0.99,rotation:-0.9,x:-63.1,y:2.2},0).wait(1).to({scaleY:0.98,rotation:-1.1,x:-63},0).wait(1).to({scaleY:0.98,rotation:-1.4,x:-62.8,y:2.1},0).wait(1).to({scaleY:0.97,rotation:-1.8,x:-62.6,y:1.9},0).wait(1).to({scaleY:0.97,rotation:-2.1,x:-62.5,y:1.8},0).wait(1).to({scaleY:0.96,rotation:-2.5,x:-62.3,y:1.7},0).wait(1).to({scaleY:0.96,rotation:-2.9,x:-62.1,y:1.5},0).wait(1).to({scaleY:0.95,rotation:-3.4,x:-61.8,y:1.3},0).wait(1).to({scaleY:0.94,rotation:-3.9,x:-61.6,y:1.2},0).wait(1).to({scaleY:0.94,rotation:-4.3,x:-61.4,y:1},0).wait(1).to({scaleY:0.93,rotation:-4.9,x:-61.1,y:0.8},0).wait(1).to({scaleY:0.92,rotation:-5.4,x:-60.8,y:0.6},0).wait(1).to({scaleY:0.91,rotation:-5.9,x:-60.6,y:0.4},0).wait(1).to({scaleY:0.91,rotation:-6.5,x:-60.4,y:0.2},0).wait(1).to({scaleY:0.9,rotation:-7,x:-60.1,y:0},0).wait(1).to({scaleY:0.89,rotation:-7.6,x:-59.9,y:-0.3},0).wait(1).to({scaleY:0.88,rotation:-8.1,x:-59.7,y:-0.5},0).wait(1).to({scaleY:0.87,rotation:-8.7,x:-59.4,y:-0.7},0).wait(1).to({scaleY:0.87,rotation:-9.2,x:-59.2,y:-0.9},0).wait(1).to({scaleY:0.86,rotation:-9.7,x:-59,y:-1.1},0).wait(1).to({scaleY:0.85,rotation:-10.3,x:-58.8,y:-1.3},0).wait(1).to({scaleY:0.84,rotation:-10.8,x:-58.6,y:-1.5},0).wait(1).to({scaleY:0.84,rotation:-11.2,x:-58.4,y:-1.7},0).wait(1).to({scaleY:0.83,rotation:-11.7,x:-58.3,y:-1.9},0).wait(1).to({scaleY:0.82,rotation:-12.1,x:-58.1,y:-2.1},0).wait(1).to({scaleY:0.82,rotation:-12.5,x:-58,y:-2.3},0).wait(1).to({scaleY:0.81,rotation:-12.9,x:-57.8,y:-2.5},0).wait(1).to({scaleY:0.81,rotation:-13.3,x:-57.7,y:-2.6},0).wait(1).to({scaleY:0.8,rotation:-13.6,x:-57.6,y:-2.7},0).wait(1).to({scaleY:0.8,rotation:-13.9,x:-57.5,y:-2.8},0).wait(1).to({scaleY:0.79,rotation:-14.2,x:-57.4,y:-3},0).wait(1).to({scaleY:0.79,rotation:-14.4,x:-57.3},0).wait(1).to({scaleY:0.79,rotation:-14.6,x:-57.2,y:-3.1},0).wait(1).to({scaleY:0.79,rotation:-14.7,y:-3.2},0).wait(1).to({scaleY:0.78,rotation:-14.8},0).wait(1).to({scaleY:0.78,rotation:-14.9,x:-57.1,y:-3.3},0).wait(1).to({rotation:-15,y:-3.4},0).wait(1).to({regX:-0.1,regY:-0.1,scaleY:0.78,x:-56.7,y:-28.5},0).wait(1).to({regX:-7,regY:31,x:-57,y:-3.2},0).wait(24).to({regX:-0.1,regY:-0.1,x:-56.7,y:-28.5},0).wait(82).to({regX:-7,regY:31,scaleY:0.78,rotation:-14.9,x:-57,y:-3.2},0).wait(1).to({scaleY:0.79,rotation:-14.5,x:-57.2,y:-3},0).wait(1).to({scaleY:0.8,rotation:-13.9,x:-57.4,y:-2.7},0).wait(1).to({scaleY:0.81,rotation:-13.1,x:-57.6,y:-2.4},0).wait(1).to({scaleY:0.82,rotation:-12.1,x:-58,y:-2},0).wait(1).to({scaleY:0.84,rotation:-10.9,x:-58.4,y:-1.5},0).wait(1).to({scaleY:0.86,rotation:-9.6,x:-59,y:-0.9},0).wait(1).to({scaleY:0.88,rotation:-8.2,x:-59.6,y:-0.3},0).wait(1).to({scaleY:0.9,rotation:-6.7,x:-60.2,y:0.2},0).wait(1).to({scaleY:0.92,rotation:-5.3,x:-60.8,y:0.7},0).wait(1).to({scaleY:0.94,rotation:-4,x:-61.5,y:1.3},0).wait(1).to({scaleY:0.96,rotation:-2.8,x:-62.1,y:1.7},0).wait(1).to({scaleY:0.97,rotation:-1.8,x:-62.6,y:2},0).wait(1).to({scaleY:0.99,rotation:-1,x:-63,y:2.3},0).wait(1).to({scaleY:0.99,rotation:-0.5,x:-63.3,y:2.5},0).wait(1).to({scaleY:1,rotation:-0.1,x:-63.5,y:2.6},0).wait(1).to({regX:0,regY:0,scaleY:1,rotation:0,x:-56.6,y:-28.5},0).wait(1).to({regX:-7,regY:31,x:-63.6,y:2.5},0).wait(43).to({regX:0,regY:0,x:-56.6,y:-28.5},0).wait(1).to({regX:-7,regY:31,x:-63.6,y:2.5},0).wait(37).to({regX:0,regY:0,x:-56.6,y:-28.5},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-866.1,-877.6,1543.1,1224.8);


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
p.nominalBounds = new cjs.Rectangle(-534.9,-202.9,1060.3,405.4);


(lib.btn_start = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn_move
	this.btn_move = new lib.mc_btn();
	this.btn_move.parent = this;
	this.btn_move.setTransform(-128.8,187.1,1,1,0,0,0,-128.8,187.1);

	this.timeline.addTween(cjs.Tween.get(this.btn_move).wait(1).to({regX:0,regY:0,scaleX:1,scaleY:1,x:0,y:0},0).wait(1).to({scaleX:1.01,scaleY:1.01},0).wait(1).to({scaleX:1.01,scaleY:1.01},0).wait(1).to({scaleX:1.02,scaleY:1.02},0).wait(1).to({scaleX:1.02,scaleY:1.02},0).wait(1).to({scaleX:1.02,scaleY:1.02},0).wait(1).to({scaleX:1.03,scaleY:1.03},0).wait(1).to({scaleX:1.03,scaleY:1.03},0).wait(1).to({scaleX:1.04,scaleY:1.04},0).wait(1).to({scaleX:1.04,scaleY:1.04},0).wait(1).to({scaleX:1.05,scaleY:1.05},0).wait(1).to({scaleX:1.05,scaleY:1.05},0).wait(1).to({scaleX:1.05,scaleY:1.05},0).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1.07,scaleY:1.07},0).wait(1).to({scaleX:1.07,scaleY:1.07},0).wait(1).to({scaleX:1.08,scaleY:1.08},0).wait(1).to({scaleX:1.08,scaleY:1.08},0).wait(1).to({scaleX:1.08,scaleY:1.08},0).wait(1).to({scaleX:1.09,scaleY:1.09},0).wait(1).to({scaleX:1.09,scaleY:1.09},0).wait(1).to({scaleX:1.1,scaleY:1.1},0).wait(1).to({regX:-128.8,regY:187.1,scaleX:1.1,scaleY:1.1,x:-141.7,y:205.8},0).wait(1).to({regX:0,regY:0,scaleX:1.1,scaleY:1.1,x:0,y:0},0).wait(1).to({scaleX:1.09,scaleY:1.09},0).wait(1).to({scaleX:1.09,scaleY:1.09},0).wait(1).to({scaleX:1.08,scaleY:1.08},0).wait(1).to({scaleX:1.08,scaleY:1.08},0).wait(1).to({scaleX:1.08,scaleY:1.08},0).wait(1).to({scaleX:1.07,scaleY:1.07},0).wait(1).to({scaleX:1.07,scaleY:1.07},0).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1.06,scaleY:1.06},0).wait(1).to({scaleX:1.05,scaleY:1.05},0).wait(1).to({scaleX:1.05,scaleY:1.05},0).wait(1).to({scaleX:1.04,scaleY:1.04},0).wait(1).to({scaleX:1.04,scaleY:1.04},0).wait(1).to({scaleX:1.04,scaleY:1.04},0).wait(1).to({scaleX:1.03,scaleY:1.03},0).wait(1).to({scaleX:1.03,scaleY:1.03},0).wait(1).to({scaleX:1.02,scaleY:1.02},0).wait(1).to({scaleX:1.02,scaleY:1.02},0).wait(1).to({scaleX:1.02,scaleY:1.02},0).wait(1).to({scaleX:1.01,scaleY:1.01},0).wait(1).to({scaleX:1.01,scaleY:1.01},0).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({regX:-128.8,regY:187.1,scaleX:1,scaleY:1,x:-128.8,y:187.1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-534.9,-202.9,1060.3,405.4);


(lib.moviedev = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.mcdev();
	this.instance.parent = this;
	this.instance.setTransform(-94.5,-254.8,1,1,0,0,0,-94.5,-264.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:-94.6,scaleX:0.98,scaleY:0.98,y:-264.8},99).to({regX:-94.5,scaleX:1,scaleY:1,y:-254.8},100).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-866.1,-867.6,1543.1,1224.8);


// stage content:
(lib._300x600_Vi = function(mode,startPosition,loop) {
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
	this.frame_99 = function() {
		this.gotoAndPlay("go");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(98).call(this.frame_99).wait(1));

	// frame
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#93743D").ss(2,1,1).p("EgYIgvaMAwRAAAMAAABe1MgwRAAAg");
	this.shape.setTransform(150,300,0.971,0.989);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

	// link
	this.btn_go = new lib.link();
	this.btn_go.parent = this;
	this.btn_go.setTransform(150,543.5,0.667,0.083,0,0,0,150,300.6);
	new cjs.ButtonHelper(this.btn_go, 0, 1, 2, false, new lib.link(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn_go).wait(100));

	// link
	this.cta = new lib.link();
	this.cta.parent = this;
	this.cta.setTransform(150,300,1,1,0,0,0,150,299.9);
	new cjs.ButtonHelper(this.cta, 0, 1, 2, false, new lib.link(), 3);

	this.timeline.addTween(cjs.Tween.get(this.cta).wait(100));

	// logo
	this.logo = new lib.mc_logo();
	this.logo.parent = this;
	this.logo.setTransform(261.6,560.8,0.575,0.574,0,0,0,194,242.1);

	this.timeline.addTween(cjs.Tween.get(this.logo).wait(100));

	// 12
	this.instance = new lib._12();
	this.instance.parent = this;
	this.instance.setTransform(33.7,21.9,0.6,0.6,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(100));

	// txt
	this.instance_1 = new lib.Символ22();
	this.instance_1.parent = this;
	this.instance_1.setTransform(150.1,479.8,1.279,1.279,0,0,0,106.5,11.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// btn
	this.btn_start = new lib.btn_start();
	this.btn_start.parent = this;
	this.btn_start.setTransform(21.2,734.6,1,1,0,0,0,-128.8,187.1);

	this.timeline.addTween(cjs.Tween.get(this.btn_start).wait(100));

	// line
	this.instance_2 = new lib.mc_line();
	this.instance_2.parent = this;
	this.instance_2.setTransform(150,481.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// dev
	this.instance_3 = new lib.moviedev();
	this.instance_3.parent = this;
	this.instance_3.setTransform(55.6,-34.8,1,1,0,0,0,-94.5,-264.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

	// sm
	this.sm0 = new lib.smoke_1();
	this.sm0.parent = this;
	this.sm0.setTransform(150,394.1,1.706,1.706,0,0,0,0,0.1);

	this.sm0_1 = new lib.smoke_1();
	this.sm0_1.parent = this;
	this.sm0_1.setTransform(150.1,161.7,1.706,1.706,0,0,0,0,0.1);

	this.sm0_2 = new lib.smoke_1();
	this.sm0_2.parent = this;
	this.sm0_2.setTransform(130.1,431.6,1.706,1.706,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sm0_2},{t:this.sm0_1},{t:this.sm0}]}).wait(100));

	// bg_shake
	this.mcbg = new lib.mcbg();
	this.mcbg.parent = this;
	this.mcbg.setTransform(150,267);

	this.timeline.addTween(cjs.Tween.get(this.mcbg).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-566,-337.6,1543.1,1387.6);
// library properties:
lib.properties = {
	width: 300,
	height: 600,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/bg.jpg?1490624199517", id:"bg"},
		{src:"images/dev.jpg?1490624199517", id:"dev"},
		{src:"images/lightning1.png?1490624199517", id:"lightning1"},
		{src:"images/plsmoke.jpg?1490624199517", id:"plsmoke"},
		{src:"images/rnd_lt.png?1490624199517", id:"rnd_lt"},
		{src:"images/smoke.png?1490624199517", id:"smoke"}
	],
	preloads: []
};




})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{}, AdobeAn = AdobeAn||{});
var lib, images, createjs, ss, AdobeAn;
