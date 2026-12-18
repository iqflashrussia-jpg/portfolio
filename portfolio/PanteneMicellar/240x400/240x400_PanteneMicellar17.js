(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.webFontTxtInst = {};
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [];



lib.updateListCache = function (cacheList) {
	for(var i = 0; i < cacheList.length; i++) {
		if(cacheList[i].cacheCanvas)
			cacheList[i].updateCache();
	}
};

lib.addElementsToCache = function (textInst, cacheList) {
	var cur = textInst;
	while(cur != null && cur != exportRoot) {
		if(cacheList.indexOf(cur) != -1)
			break;
		cur = cur.parent;
	}
	if(cur != exportRoot) {
		var cur2 = textInst;
		var index = cacheList.indexOf(cur);
		while(cur2 != null && cur2 != cur) {
			cacheList.splice(index, 0, cur2);
			cur2 = cur2.parent;
			index++;
		}
	}
	else {
		cur = textInst;
		while(cur != null && cur != exportRoot) {
			cacheList.push(cur);
			cur = cur.parent;
		}
	}
};

lib.gfontAvailable = function(family, totalGoogleCount) {
	lib.properties.webfonts[family] = true;
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];
	for(var f = 0; f < txtInst.length; ++f)
		lib.addElementsToCache(txtInst[f], gFontsUpdateCacheList);

	loadedGoogleCount++;
	if(loadedGoogleCount == totalGoogleCount) {
		lib.updateListCache(gFontsUpdateCacheList);
	}
};

lib.tfontAvailable = function(family, totalTypekitCount) {
	lib.properties.webfonts[family] = true;
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];
	for(var f = 0; f < txtInst.length; ++f)
		lib.addElementsToCache(txtInst[f], tFontsUpdateCacheList);

	loadedTypekitCount++;
	if(loadedTypekitCount == totalTypekitCount) {
		lib.updateListCache(tFontsUpdateCacheList);
	}
};
// symbols:



(lib.Bitmap1 = function() {
	this.initialize(img.Bitmap1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,240,399);


(lib.Bitmap2 = function() {
	this.initialize(img.Bitmap2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,90,90);


(lib.Bitmap4 = function() {
	this.initialize(img.Bitmap4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,240,266);


(lib.Bitmap5 = function() {
	this.initialize(img.Bitmap5);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,76,48);


(lib.Bitmap6 = function() {
	this.initialize(img.Bitmap6);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,238,233);// helper functions:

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


(lib.txt_3_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#231F20").s().p("AgnBjIAAgcQAMABAGgDQAHgEACgKIAAgCIgriXIAfAAIARBDIAJAuIAHgtIAOhEIAhAAIgiCSQgDANgEAKQgEAKgHAHQgGAGgKADQgIACgMAAIgHAAg");
	this.shape.setTransform(42.7,13.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#231F20").s().p("Ag3BjIAAgdIAJAAQADAAACgCQADgDABgEIACgKIAEiVIBXAAIAADEIgfAAIAAioIgaAAIgEB3QgBAbgKALQgFAGgJADQgJADgLAAg");
	this.shape_1.setTransform(30.1,13.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#231F20").s().p("AAVBjIAAiKIgMAvIgZBbIggAAIAAjFIAbAAIAAB8IAMgqIAYhSIAiAAIAADFg");
	this.shape_2.setTransform(18.3,13.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#231F20").s().p("AgTBiQgIgDgGgHQgMgNAAgYIAAhlQAAgYAMgNQAGgGAIgEQAJgDAKAAQAXAAAMANQAGAGADAKQACAJAAAMIAAATIgdAAIAAgVQAAgLgEgEQgFgFgHAAQgGAAgFAFQgEAEAAALIAABpQAAALAEAEQAFAFAGAAQAHAAAFgFQAEgEAAgLIAAgcIAdAAIAAAaQAAAMgCAKQgDAJgGAGQgGAHgJADQgIADgMAAQgKAAgJgDg");
	this.shape_3.setTransform(6.9,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_3_2, new cjs.Rectangle(-0.6,0,55.6,32.2), null);


(lib.txt_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#231F20").s().p("AgcBHIAAiNIA5AAIAAAVIgkAAIAAAnIAcAAIAAATIgcAAIAAApIAkAAIAAAVg");
	this.shape.setTransform(23.2,7.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#231F20").s().p("AAMBHIAAg9IgYAAIAAA9IgVAAIAAiNIAVAAIAAA9IAYAAIAAg9IAWAAIAACNg");
	this.shape_1.setTransform(15.2,7.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#231F20").s().p("AAQBHIgEgaIgZAAIgEAaIgUAAIAWiNIAfAAIAWCNgAgKAaIATAAIgJhHg");
	this.shape_2.setTransform(4,7.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_3_1, new cjs.Rectangle(0.2,0,25.9,14.2), null);


(lib.txt_2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#231F20").s().p("AgtBjIAAjFIAfAAIAABLIAOAAQAXAAAMAMQALALAAAYIAAAaQAAAYgLAMQgHAHgIADQgJADgLAAgAgOBHIAOAAQAHAAAEgEQAEgEAAgLIAAgeQAAgKgEgEQgEgEgHAAIgOAAg");
	this.shape.setTransform(50,13.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#231F20").s().p("AgTBiQgJgDgFgHQgMgNAAgYIAAgVIAdAAIAAAXQAAALAEAEQAFAFAHAAQAHAAAEgFQAEgEAAgNIAAgQQAAgOgFgFQgEgGgKAAIgIAAIAAgbIAKAAQAHAAAFgFQAFgEAAgMIAAgLQAAgNgEgFQgEgFgHAAQgHAAgFAFQgEAEAAALIAAAQIgdAAIAAgPQAAgYAMgMQAGgHAIgDQAJgDAKAAQAXAAAMANQAFAGADAKQADAJAAAMIAAAFQAAAfgVAJQAMAFAEAKQAFALAAAPIAAAPQAAAMgDAKQgDAJgFAGQgGAHgJADQgJADgLAAQgKAAgJgDg");
	this.shape_1.setTransform(38.7,13.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#231F20").s().p("AARBjIAAhRIgKAAQgKAAgFAGQgFAGAAAOIAAAfIAAAJIAAAHIgBAEIgCAEIgfAAIADgLIAAgNIAAgfQAAgPAFgLQAEgLAMgFQgKgDgFgLQgFgKAAgPIAAgPQAAgXAKgLQAGgGAJgDQAIgDALAAIAvAAIAADFgAgJhBQgDAFAAALIAAATQAAAMAFAFQAFAEAHAAIAMAAIAAg8IgPAAQgHAAgEAEg");
	this.shape_2.setTransform(27.2,13.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#231F20").s().p("AgtBjIAAjFIAtAAQAXAAAMANQALAMAAAYIAAAaQAAAXgLAMQgHAGgIAEQgJADgLAAIgOAAIAABKgAgOgDIAOAAQAHAAAEgEQADgEAAgKIAAgeQAAgKgDgEQgEgEgHAAIgOAAg");
	this.shape_3.setTransform(17,13.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#231F20").s().p("AgoBjIAAjFIBRAAIAAAdIgyAAIAACog");
	this.shape_4.setTransform(6.2,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_2_2, new cjs.Rectangle(-1,0,58.6,32.2), null);


(lib.txt_2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#231F20").s().p("AgKBGIAAh3IgXAAIAAgUIBDAAIAAAUIgXAAIAAB3g");
	this.shape.setTransform(58.9,10);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#231F20").s().p("AgdBGIAAiLIA7AAIAAAUIglAAIAAAnIAdAAIAAATIgdAAIAAApIAlAAIAAAUg");
	this.shape_1.setTransform(51.8,10);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#231F20").s().p("AARBGIgFgZIgaAAIgDAZIgUAAIAWiLIAgAAIAVCLgAAKAZIgKhFIgKBFIAUAAg");
	this.shape_2.setTransform(44,10);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#231F20").s().p("AghBGIAAiLIAhAAQAIAAAGACQAGACAEAEQAEAEACAGQACAGAAAIIAAAFQAAALgDAHQgEAHgIADQAFACADACQAEACACAEQADAIAAALIAAAMQAAAQgJAIQgEAEgGADQgGACgIAAgAgLAyIAMAAQAFAAADgDQADgDAAgIIAAgMQAAgKgEgDQgDgEgGAAIgKAAgAgLgMIAIAAQAGAAADgDQAEgDAAgJIAAgHQAAgIgDgEQgCgDgGAAIgKAAg");
	this.shape_3.setTransform(36,10);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#231F20").s().p("AAcBGIAAiLIAWAAIAACLgAgxBGIAAiLIAWAAIAAA1IAKAAQARAAAHAJQAIAHAAARIAAATQAAAQgIAJQgEAEgFADQgGACgJAAgAgbAyIAKAAQAFAAAEgDQACgCAAgIIAAgVQAAgIgCgDQgEgCgFAAIgKAAg");
	this.shape_4.setTransform(26.1,10);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#231F20").s().p("AAZBGIAAhkIgPBkIgUAAIgQhiIAABiIgTAAIAAiLIAfAAIAPBjIAOhjIAfAAIAACLg");
	this.shape_5.setTransform(14.9,10);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#231F20").s().p("AgNBFQgGgCgEgEQgJgKAAgQIAAhIQAAgSAJgIQAEgFAGgCQAGgCAHAAQAQAAAIAJQAFAEACAHQACAGAAAJIAAANIgVAAIAAgPQAAgIgDgDQgDgCgGAAQgDAAgEACQgDADAAAIIAABLQAAAIADACQAEADADAAQAGAAADgDQADgCAAgIIAAgUIAVAAIAAATQAAAIgCAGQgCAHgFAFQgDAEgHACQgGACgIABQgHgBgGgCg");
	this.shape_6.setTransform(5.7,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_2_1, new cjs.Rectangle(-0.2,0,64.9,24), null);


(lib.txt_1_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#231F20").s().p("AgpBjIAAjFIBTAAIAAAdIg0AAIAAA3IApAAIAAAbIgpAAIAAA6IA0AAIAAAcg");
	this.shape.setTransform(93.2,13.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#231F20").s().p("AAVBjIAAiKIgMAvIgaBbIgfAAIAAjFIAcAAIAAB8IALgqIAYhSIAiAAIAADFg");
	this.shape_1.setTransform(81.9,13.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#231F20").s().p("AARBjIAAhVIgiAAIAABVIgfAAIAAjFIAfAAIAABVIAiAAIAAhVIAgAAIAADFg");
	this.shape_2.setTransform(69.8,13.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#231F20").s().p("AAXBjIgFgkIglAAIgGAkIgcAAIAfjFIAtAAIAfDFgAAOAkIgOhjIgPBjIAdAAg");
	this.shape_3.setTransform(58.1,13.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#231F20").s().p("AgOBjIAAioIghAAIAAgdIBfAAIAAAdIghAAIAACog");
	this.shape_4.setTransform(47.4,13.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#231F20").s().p("AAVBjIAAiKIgMAvIgaBbIgfAAIAAjFIAcAAIAAB8IALgqIAYhSIAiAAIAADFg");
	this.shape_5.setTransform(36.4,13.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#231F20").s().p("AARBjIAAioIgiAAIAACoIgfAAIAAjFIBhAAIAADFg");
	this.shape_6.setTransform(24.4,13.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#231F20").s().p("AAVBjIAAiKIgMAvIgaBbIgfAAIAAjFIAcAAIAAB8IALgqIAYhSIAiAAIAADFg");
	this.shape_7.setTransform(8.1,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_1_3, new cjs.Rectangle(0,0,100.4,32.2), null);


(lib.txt_1_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#231F20").s().p("AgpBjIAAjFIBTAAIAAAdIg0AAIAAA3IApAAIAAAbIgpAAIAAA6IA0AAIAAAcg");
	this.shape.setTransform(94.4,13.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#231F20").s().p("AAVBjIAAiKIgMAvIgZBbIggAAIAAjFIAbAAIAAB8IAMgqIAYhSIAiAAIAADFg");
	this.shape_1.setTransform(83.1,13.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#231F20").s().p("AARBjIAAhVIgiAAIAABVIgfAAIAAjFIAfAAIAABVIAiAAIAAhVIAgAAIAADFg");
	this.shape_2.setTransform(71.1,13.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#231F20").s().p("AgpBjIAAjFIBTAAIAAAdIg0AAIAAA3IApAAIAAAbIgpAAIAAA6IA0AAIAAAcg");
	this.shape_3.setTransform(60.1,13.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#231F20").s().p("AAyBwIAAgbIiBAAIAAjEIAfAAIAACoIAbAAIAAioIAdAAIAACoIAbAAIAAioIAgAAIAACpIANAAIAAA2g");
	this.shape_4.setTransform(46.2,14.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#231F20").s().p("AAWBjIAAiKIgOAvIgYBbIggAAIAAjFIAbAAIAAB8IAMgqIAYhSIAiAAIAADFg");
	this.shape_5.setTransform(31.1,13.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#231F20").s().p("AARBjIAAhQQgFAGgHADQgHACgHAAQgJAAgIgDQgGgDgFgGQgFgHgDgIQgCgHAAgKIAAhUIAfAAIAABRQAAAKAFAFQAGAEAGAAQAHAAAFgEQAEgGAAgKIAAhQIAfAAIAADFg");
	this.shape_6.setTransform(19.1,13.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#231F20").s().p("AgTBiQgJgDgGgHQgMgNAAgYIAAhlQAAgYAMgNQAGgGAJgEQAJgDAKAAQAXAAAMANQAGAGADAKQADAJAAAMIAABlQAAAMgDAKQgDAJgGAGQgGAHgJADQgJADgLAAQgKAAgJgDgAgLhDQgEAEAAALIAABpQAAALAEAEQAFAFAGAAQAHAAAFgFQAEgEAAgLIAAhpQAAgLgEgEQgFgFgHAAQgGAAgFAFg");
	this.shape_7.setTransform(7.7,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_1_2, new cjs.Rectangle(0.2,0,101.4,32.2), null);


(lib.txt_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#231F20").s().p("AgpBjIAAjFIBTAAIAAAdIg0AAIAAA3IApAAIAAAbIgpAAIAAA6IA0AAIAAAcg");
	this.shape.setTransform(128.1,13.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#231F20").s().p("AgTBiQgJgDgGgHQgMgNAAgYIAAhlQAAgYAMgNQAGgGAJgEQAJgDAKAAQAXAAAMANQAGAGADAKQADAJAAAMIAABlQAAAMgDAKQgDAJgGAGQgGAHgJADQgJADgLAAQgKAAgJgDgAgLhDQgEAEAAALIAABpQAAALAEAEQAFAFAGAAQAHAAAFgFQAEgEAAgLIAAhpQAAgLgEgEQgFgFgHAAQgGAAgFAFg");
	this.shape_1.setTransform(117.2,13.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#231F20").s().p("AARBjIAAhVIgiAAIAABVIgfAAIAAjFIAfAAIAABVIAiAAIAAhVIAgAAIAADFg");
	this.shape_2.setTransform(105.6,13.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#231F20").s().p("AgtBjIAAjFIAtAAQAXAAALANQAMAMAAAYIAAAaQAAAXgMAMQgFAGgJAEQgJADgLAAIgOAAIAABKgAgOgDIAOAAQAHAAAEgEQADgEABgKIAAgeQgBgKgDgEQgEgEgHAAIgOAAg");
	this.shape_3.setTransform(94.8,13.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#231F20").s().p("AARBjIAAhRIgKAAQgKAAgFAGQgFAGAAAOIAAAfIAAAJIAAAHIgBAEIgCAEIgfAAIADgLIAAgNIAAgfQAAgPAFgLQAEgLAMgFQgKgDgFgLQgFgKAAgPIAAgPQAAgXAKgLQAGgGAJgDQAIgDALAAIAvAAIAADFgAgJhBQgDAFAAALIAAATQAAAMAFAFQAFAEAHAAIAMAAIAAg8IgPAAQgHAAgEAEg");
	this.shape_4.setTransform(83.1,13.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#231F20").s().p("Ag3BjIAAgdIAJAAQAEAAACgCQACgDABgEIABgKIAGiVIBWAAIAADEIggAAIAAioIgZAAIgEB3QgBAbgLALQgEAGgJADQgIADgMAAg");
	this.shape_5.setTransform(70.9,13.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#231F20").s().p("Ag3BjIAAgdIAJAAQADAAACgCQADgDABgEIACgKIAEiVIBXAAIAADEIggAAIAAioIgaAAIgDB3QgBAbgKALQgGAGgIADQgJADgLAAg");
	this.shape_6.setTransform(58.3,13.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#231F20").s().p("AgpBjIAAjFIBTAAIAAAdIg0AAIAAA3IApAAIAAAbIgpAAIAAA6IA0AAIAAAcg");
	this.shape_7.setTransform(47.4,13.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#231F20").s().p("AAaBwIAAgbIhQAAIAAjEIAeAAIAACoIAiAAIAAioIAgAAIAACpIANAAIAAA2g");
	this.shape_8.setTransform(36,14.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#231F20").s().p("AAWBjIAAiKIgOAvIgZBbIgfAAIAAjFIAbAAIAAB8IAMgqIAYhSIAiAAIAADFg");
	this.shape_9.setTransform(23.3,13.3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#231F20").s().p("AAkBjIAAiNIgWCNIgcAAIgXiLIAACLIgbAAIAAjFIArAAIAWCLIAViLIArAAIAADFg");
	this.shape_10.setTransform(9.6,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.txt_1_1, new cjs.Rectangle(0,0,135.3,32.2), null);


(lib.sq = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AjCGBIAAsBIGFAAIAAMBg");
	this.shape.setTransform(19.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.sq, new cjs.Rectangle(0,0,39,77), null);


(lib.pil = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap6();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.pil, new cjs.Rectangle(0,0,238,233), null);


(lib.LOGOPANTENE = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1D1D1C").s().p("AHhBtIAAgBQAGgGAAgQIAAirQAAgQgGgGIAAgBICCAAIADAaIgBABQgSgIgjgBIgfABIAABPIAgAAQAXAAAGgEIABAAIAAAYIgBAAQgGgEgXAAIggAAIAABTIAhACQAkAAAQgJIABABIgDAagAGfBtIhrioIAACoIgbAAIAAgBQAGgGAAgQIAAilQAAgUgLgIIAAgBIAwAAIBnCdIAAidIAbAAIAAABQgGAGAAAQIAADCgAB8BtIAAgBQAGgGAAgQIAAirQAAgQgGgGIAAgBICCAAIADAaIgCABQgRgIgjgBIggABIAABPIAhAAQAXAAAGgEIABAAIAAAYIgBAAQgGgEgXAAIghAAIAABTIAiACQAkAAAQgJIABABIgDAagAgIBtIAAgBQAGgGAAgQIAAiwQgjAAgWAMIgBgBIADgdICXAAIADAdIgCABQgNgHgXgDIgVgCIAACwQAAAQAGAGIAAABgAh3BtIhsioIAACoIgbAAIAAgBQAGgGAAgQIAAilQAAgVgKgHIAAgBIAvAAIBnCdIAAidIAbAAIAAABQgGAGAAAQIAADCgAk6BtIgbhOIhGAAIgbBOIgdAAIAAgBQAKgHAGgTIA7isQAEgMgIgFIAAgBIAyAAIBBC/QAGATAJAGIAAABgAmVANIA6AAIgdhVgApmBtIAAgBQAGgGAAgQIAAirQAAgQgGgGIAAgBIBWAAQAgAAAWASQAYAUAAAhQAAAZgUAUQgXAXgmAAIgkAAIAAA3QAAAQAGAGIAAABgAo3ANIAdAAQAVAAAMgNQALgMAAgZQAAgXgKgOQgMgQgVgBIgeAAg");
	this.shape.setTransform(61.5,10.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.LOGOPANTENE, new cjs.Rectangle(0,0,123.1,21.9), null);


(lib.LOGO_LINE = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#93714C","#93714C","#BC9E71","#DBC18D","#E9D099","#93714C"],[0,0.004,0.216,0.392,0.498,1],-44,11.8,55.8,-14.9).s().p("AipA1QgHgIAAgOIAAg9QAAgOAHgIQAGgIAPAAQAOAAAGAIQAHAHAAAPIAAAMIgRAAIAAgNQAAgGgDgDQgDgDgEAAQgEAAgDADQgDADAAAGIAAA/QAAAHADACQADADAEAAQAEAAADgDQADgCAAgHIAAgRIARAAIAAAQQAAAPgHAHQgGAIgOAAQgOAAgHgIgAjqA1QgIgHAAgPIAAg9QAAgOAIgIQAHgIAOAAQANAAAIAIQAHAIAAAOIAAA9QAAAPgHAHQgIAIgNAAQgOAAgHgIgAjcgoQgDACAAAHIAAA/QAAAHADACQACADAFAAQAFAAACgDQACgCAAgHIAAg/QAAgHgCgCQgDgDgEAAQgEAAgDADgAl3A1QgHgIAAgOIAAg9QAAgOAHgIQAIgIANAAQAPAAAGAIQAIAIAAAOIAAA9QAAAPgIAHQgGAIgPAAQgNAAgIgIgAlpgoQgCADAAAGIAAA/QAAAHACACQADADAEAAQAFAAACgDQADgCAAgHIAAg/QAAgGgDgDQgCgDgFAAQgDAAgEADgAGOA8IAAh2IAzAAIAAARIggAAIAAAhIAZAAIAAAQIgZAAIAAAjIAgAAIAAARgAFwA8IgXhWIAABWIgRAAIAAh2IAYAAIATBGIAAhGIARAAIAAB2gAEMA8IAAh2IAzAAIAAARIggAAIAAAhIAaAAIAAAQIgaAAIAAAjIAgAAIAAARgADfA8IAAhlIgUAAIAAgRIA6AAIAAARIgUAAIAABlgACxA8IgYhWIAABWIgQAAIAAh2IAXAAIATBGIAAhGIARAAIAAB2gABuA8IgDgWIgXAAIgDAWIgRAAIATh2IAbAAIATB2gABWAWIASAAIgJg7gAAIA8IAAh2IAcAAQANAAAIAHQAGAHAAAPIAAAQQAAANgGAHQgIAIgNAAIgJAAIAAAtgAAbgBIAJAAQAEAAACgCQADgEAAgFIAAgSQAAgGgDgDQgCgCgEAAIgJAAgAguA8IAAh2IATAAIAAB2gAhwA8IAAh2IATAAIAAAsIAJAAQAOAAAHAIQAHAHAAAOIAAAPQAAAOgHAIQgHAIgOAAgAhdArIAJAAQAEAAADgDQACgCAAgHIAAgRQAAgHgCgCQgDgDgEAAIgJAAgAkPA8IAAhlIgQAAIgCBGQAAARgHAHQgHAHgNAAIgDAAIAAgRIAFgBQABAAAAAAQABAAAAAAQABAAAAgBQAAAAABAAIACgEIABgGIADhZIA0AAIAAB2gAnAA8IAAh2IAcAAQAPAAAGAHQAHAHAAANIAAAEQAAAJgDAGQgDAGgGADQAIADADAGQADAHAAAJIAAAJQAAAPgHAGQgHAIgOAAgAmtArIALAAQAEAAADgDQACgDAAgGIAAgLQAAgIgDgDQgCgDgHAAIgIAAgAmtgKIAHAAQAFAAADgDQADgCAAgHIAAgHQAAgHgCgCQgCgDgFAAIgJAAg");
	this.shape.setTransform(156.2,8.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#231F20").s().p("AgqAIIAAgPIBVAAIAAAPg");
	this.shape_1.setTransform(104.1,8.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#231F20").s().p("AAXA7IAAh1IATAAIAAB1gAgpA7IAAh1IASAAIAAAsIAJAAQAOAAAGAIQAHAGAAAOIAAAQQAAAOgHAIQgEAEgEABQgFACgHAAgAgXAqIAJAAQAEAAADgCQACgCAAgHIAAgSQAAgGgCgDQgDgCgEAAIgJAAg");
	this.shape_2.setTransform(92.7,8.8);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#231F20").s().p("AgLA7QgFgCgEgEQgHgIAAgOIAAg9QAAgOAHgIQAEgEAFgCQAFgCAGAAQAOAAAHAIQADAEACAFQACAGAAAHIAAAMIgSAAIAAgNQAAgHgCgCQgDgDgFAAQgDAAgDADQgCACAAAHIAAA/QAAAGACADQADADADAAQAFAAADgDQACgDAAgGIAAgRIASAAIAAAQQAAAHgCAGQgCAFgDAEQgEAEgFACQgFACgHAAQgGAAgFgCg");
	this.shape_3.setTransform(84.8,8.8);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#231F20").s().p("AgLA7QgGgCgDgEQgHgIAAgOIAAg9QAAgOAHgIQADgEAGgCQAFgCAGAAQAOAAAHAIQAEAEACAFQABAGAAAHIAAA9QAAAHgBAGQgCAFgEAEQgDAEgGACQgFACgHAAQgGAAgFgCgAgGgoQgDACABAHIAAA/QgBAGADADQADADADAAQAFAAACgDQACgDAAgGIAAg/QAAgHgCgCQgCgDgFAAQgDAAgDADg");
	this.shape_4.setTransform(78.3,8.8);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#231F20").s().p("AAPA7IAAhkIgQAAIgCBGQAAARgHAGQgDAEgFACQgFABgHAAIgDAAIAAgRIAGAAIADgBIACgEIABgHIADhYIA0AAIAAB1g");
	this.shape_5.setTransform(71.1,8.8);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#231F20").s().p("AgLA7QgGgCgDgEQgIgIAAgOIAAg9QAAgOAIgIQADgEAGgCQAFgCAGAAQAOAAAHAIQADAEACAFQACAGABAHIAAA9QgBAHgCAGQgCAFgDAEQgDAEgGACQgFACgHAAQgGAAgFgCgAgGgoQgDACAAAHIAAA/QAAAGADADQADADADAAQAEAAADgDQACgDAAgGIAAg/QAAgHgCgCQgDgDgEAAQgDAAgDADg");
	this.shape_6.setTransform(64.3,8.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#231F20").s().p("AgcA7IAAh1IAcAAQAGAAAGABQAFACADADQAEAEABAFQACAFAAAHIAAAEQAAAJgDAGQgDAGgGADIAGADIAEAFQAEAHAAAJIAAAKQAAAOgHAHQgEAEgFABQgGACgHAAgAgJAqIAJAAQAFAAADgCQACgDAAgGIAAgLQAAgIgDgDQgDgDgFAAIgIAAgAgJgKIAHAAQAEAAADgDQADgCAAgIIAAgGQAAgHgCgDQgCgCgEAAIgJAAg");
	this.shape_7.setTransform(57.7,8.8);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#231F20").s().p("AgYA7IAAh1IAxAAIAAARIgfAAIAAAhIAZAAIAAAQIgZAAIAAAiIAfAAIAAARg");
	this.shape_8.setTransform(48.9,8.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#231F20").s().p("AAXA7IAAh1IATAAIAAB1gAgpA7IAAh1IASAAIAAAsIAJAAQAOAAAGAIQAHAGAAAOIAAAQQAAAOgHAIQgEAEgEABQgFACgHAAgAgXAqIAJAAQAEAAADgCQACgCAAgHIAAgSQAAgGgCgDQgDgCgEAAIgJAAg");
	this.shape_9.setTransform(41,8.8);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#231F20").s().p("AAKA7IAAgzIgUAAIAAAzIgSAAIAAh1IASAAIAAAyIAUAAIAAgyIATAAIAAB1g");
	this.shape_10.setTransform(32.8,8.8);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#231F20").s().p("AgaA7IAAh1IASAAIAAAsIAIAAQAOAAAHAIQAGAGABAOIAAAQQgBAOgGAIQgEAEgFABQgFACgHAAgAgIAqIAIAAQAEAAACgCQADgCAAgHIAAgSQAAgGgDgDQgCgCgEAAIgIAAg");
	this.shape_11.setTransform(26.2,8.8);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#231F20").s().p("AAPA7IAAhkIgQAAIgCBGQAAARgHAGQgDAEgFACQgFABgHAAIgDAAIAAgRIAGAAIADgBIACgEIABgHIADhYIA0AAIAAB1g");
	this.shape_12.setTransform(19,8.8);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#231F20").s().p("AANA7IAAhSIgIAcIgPA2IgSAAIAAh1IAQAAIAABKIAHgZIAOgxIAVAAIAAB1g");
	this.shape_13.setTransform(12,8.8);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#231F20").s().p("AgLA7QgFgCgEgEQgHgIAAgOIAAg9QAAgOAHgIQAEgEAFgCQAFgCAGAAQAOAAAHAIQADAEACAFQACAGAAAHIAAAMIgSAAIAAgNQAAgHgDgCQgCgDgFAAQgDAAgCADQgDACAAAHIAAA/QAAAGADADQACADADAAQAFAAACgDQADgDAAgGIAAgRIASAAIAAAQQAAAHgCAGQgCAFgDAEQgDAEgGACQgFACgHAAQgGAAgFgCg");
	this.shape_14.setTransform(5.3,8.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.LOGO_LINE, new cjs.Rectangle(0,0,201.1,21), null);


(lib.gitl = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap1();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.gitl, new cjs.Rectangle(0,0,240,399), null);


(lib.down = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.Bitmap4, null, new cjs.Matrix2D(260.762,0,0,1,-925.7,-247.7)).s().p("A0XC3IAAltMAovAAAIAAFtg");
	this.shape.setTransform(130.4,18.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.down, new cjs.Rectangle(0,0,260.8,36.6), null);


(lib.bub1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap2();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.bub1, new cjs.Rectangle(0,0,90,90), null);


(lib.birk = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap5();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.birk, new cjs.Rectangle(0,0,76,48), null);


(lib.b3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.Bitmap4, null, new cjs.Matrix2D(1,0,0,1,-198.2,-133)).s().p("AjnUyIgExWQAOlzAAhDQAAhZgDjCIgHmiQgEjzgBinIHZAAIgTMpIAAc6g");
	this.shape.setTransform(30.9,133);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.b3, new cjs.Rectangle(7.3,0,47.4,266), null);


(lib.b2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.Bitmap4, null, new cjs.Matrix2D(1,0,0,1,-135.1,-133)).s().p("AlBUyIgLhsIgbm/QgamzgCiTIgDr0IgSr+IMjAAQABCnADDzIAHGiQADDCAABZQAACRgoOqIgvHRg");
	this.shape.setTransform(40.9,133);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.b2, new cjs.Rectangle(0,0,81.9,266), null);


(lib.b1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.Bitmap4, null, new cjs.Matrix2D(1,0,0,1,-56.4,-133)).s().p("AmBUyIAFh4QgGhBgEiSQgEh5gCnrQgDn/AEiFQAFi+AotDIACgvILVAAIATL+IACL8QAAMrgMDuIgEBQg");
	this.shape.setTransform(56.4,133);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.b1, new cjs.Rectangle(16.6,0,79.7,266), null);


(lib.bubble_pic = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bub1();
	this.instance.parent = this;
	this.instance.setTransform(45,45,1,1,0,0,0,45,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:716.5,y:45.1},99).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,90,90);


(lib.bubble_inside = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bubble_pic();
	this.instance.parent = this;
	this.instance.setTransform(45,45,1,1,0,0,0,45,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:45.1,scaleY:0.93,y:45.1},6).to({regY:45,scaleY:1,y:45},6).to({regX:45.1,scaleX:0.96,x:45.2},7).to({regX:45,scaleX:1,x:45},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,90,90);


(lib.bubble_path1_ = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bubble_inside();
	this.instance.parent = this;
	this.instance.setTransform(-334.9,384.1,0.844,0.844,0,0,0,45,45.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:45,scaleX:1,scaleY:1,guide:{path:[-334.9,384,-345.3,348.3,-349.8,321.8,-354.3,295.8,-354.1,272.9,-354,252,-349.8,227.5,-346.8,209.7,-338.9,176,-338.7,175.2,-321.4,109.2,-309.2,62.7,-303.4,28.4,-285.7,-75.3,-309.9,-152.9,-313.6,-165,-335,-231.3,-347.2,-269.3,-352.2,-288.9,-359,-314.7,-360.4,-333.7,-361.9,-354.2,-357.9,-373.9,-351,-407.6,-344.2,-425.1,-340.9,-433.9,-338.9,-435.9]}},164).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-372.9,346,76,76);


(lib.bubble_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(104).call(this.frame_104).wait(1));

	// bubble_path1_
	this.instance = new lib.bubble_path1_();
	this.instance.parent = this;
	this.instance.setTransform(161.8,-274.9,0.473,0.473,0,0,0,45.1,45);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(104).to({_off:false},0).wait(1));

	// bubble_path1_
	this.instance_1 = new lib.bubble_path1_();
	this.instance_1.parent = this;
	this.instance_1.setTransform(303.6,-274.9,0.473,0.473,0,0,0,45.1,45);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(78).to({_off:false},0).wait(27));

	// bubble_path1_
	this.instance_2 = new lib.bubble_path1_();
	this.instance_2.parent = this;
	this.instance_2.setTransform(556.2,-575.9,1.459,1.459,0,0,0,45.3,44.6);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(69).to({_off:false},0).wait(36));

	// bubble_path1_
	this.instance_3 = new lib.bubble_path1_();
	this.instance_3.parent = this;
	this.instance_3.setTransform(670.7,-575.6,1.622,1.622,0,0,0,45.2,44.6);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(53).to({_off:false},0).wait(52));

	// bubble_path1_
	this.instance_4 = new lib.bubble_path1_();
	this.instance_4.parent = this;
	this.instance_4.setTransform(803.8,-583.5,1.566,1.566,0,0,0,45.2,44.6);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(15).to({_off:false},0).wait(90));

	// bubble_path1_
	this.instance_5 = new lib.bubble_path1_();
	this.instance_5.parent = this;
	this.instance_5.setTransform(903.7,-745.8,2.09,2.09,0,0,0,45.1,44.8);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(46).to({_off:false},0).wait(59));

	// bubble_path1_
	this.instance_6 = new lib.bubble_path1_();
	this.instance_6.parent = this;
	this.instance_6.setTransform(824.6,-624.8,1.733,1.733,0,0,0,45.1,44.8);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(31).to({_off:false},0).wait(74));

	// bubble_path1_
	this.instance_7 = new lib.bubble_path1_();
	this.instance_7.parent = this;
	this.instance_7.setTransform(-117,-226.9,0.66,0.68,0,0,180,45.1,44.9);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(3).to({_off:false},0).wait(102));

	// bubble_path1_
	this.instance_8 = new lib.bubble_path1_();
	this.instance_8.parent = this;
	this.instance_8.setTransform(-116.6,-282.3,0.868,0.895,0,0,180,45,45);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(95).to({_off:false},0).wait(10));

	// bubble_path1_
	this.instance_9 = new lib.bubble_path1_();
	this.instance_9.parent = this;
	this.instance_9.setTransform(374,-380.9,0.895,0.895,0,0,0,45.1,45);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(87).to({_off:false},0).wait(18));

	// bubble_path1_
	this.instance_10 = new lib.bubble_path1_();
	this.instance_10.parent = this;
	this.instance_10.setTransform(522,-389.9,1.041,1.041,0,0,0,45,45);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(39).to({_off:false},0).wait(66));

	// bubble_path1_
	this.instance_11 = new lib.bubble_path1_();
	this.instance_11.parent = this;
	this.instance_11.setTransform(410.6,-334.6,1,1,0,0,0,45,45);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(105));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-7.3,-33.6,76,76);


// stage content:
(lib._240x400_PanteneMicellar17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Ayt/MMAlbAAAMAAAA+ZMglbAAAg");
	this.shape.setTransform(119.8,199.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(314));

	// Bitmap 2
	this.instance = new lib.bubble_all();
	this.instance.parent = this;
	this.instance.setTransform(230.1,426.5,1,1,0,0,0,209,-112.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(314));

	// LOGO PANTENE
	this.instance_1 = new lib.LOGOPANTENE();
	this.instance_1.parent = this;
	this.instance_1.setTransform(122.5,57.5,1.479,1.479,0,0,0,61.6,10.8);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(140).to({_off:false},0).to({alpha:1},8).wait(96).to({alpha:0},9).to({_off:true},1).wait(60));

	// LOGO PANTENE
	this.instance_2 = new lib.LOGOPANTENE();
	this.instance_2.parent = this;
	this.instance_2.setTransform(122.2,204,1.455,1.455,0,0,0,61.6,10.8);
	this.instance_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:1},8).wait(27).to({alpha:0},9).to({_off:true},1).wait(269));

	// LOGO PANTENE
	this.instance_3 = new lib.LOGOPANTENE();
	this.instance_3.parent = this;
	this.instance_3.setTransform(122.2,186,1.471,1.471,0,0,0,61.6,10.8);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(255).to({_off:false},0).to({alpha:1},8).wait(41).to({alpha:0},9).wait(1));

	// LOGO_LINE
	this.instance_4 = new lib.LOGO_LINE();
	this.instance_4.parent = this;
	this.instance_4.setTransform(122.1,215,0.82,0.82,0,0,0,100.6,10.6);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(261).to({_off:false},0).to({alpha:1},8).wait(35).to({alpha:0},9).wait(1));

	// txt_3_2
	this.instance_5 = new lib.txt_3_2();
	this.instance_5.parent = this;
	this.instance_5.setTransform(115.4,227.1,3.007,3.007,0,0,0,27.8,16.1);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(209).to({_off:false},0).to({x:106.5,alpha:1},6,cjs.Ease.get(1)).wait(29).to({alpha:0},10).to({_off:true},1).wait(59));

	// txt_3_1
	this.instance_6 = new lib.txt_3_1();
	this.instance_6.parent = this;
	this.instance_6.setTransform(76.9,155.9,3.007,3.007,0,0,0,13,7.1);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(204).to({_off:false},0).to({x:68.1,alpha:1},6,cjs.Ease.get(1)).wait(34).to({alpha:0},10).to({_off:true},1).wait(59));

	// Bitmap 6
	this.instance_7 = new lib.pil();
	this.instance_7.parent = this;
	this.instance_7.setTransform(121.1,516.5,1,1,-15,0,0,119,116.5);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(171).to({_off:false},0).to({scaleX:1.1,scaleY:1.1,rotation:4.7,x:121,y:-136.4},37).to({_off:true},1).wait(105));

	// Layer 8 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_141 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_178 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_179 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_180 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_181 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_182 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_183 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_184 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_185 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_186 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_187 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_188 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_189 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_190 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_191 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_192 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_193 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_194 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_195 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_196 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_197 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_198 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_199 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_200 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_201 = new cjs.Graphics().p("Ay0fQMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_202 = new cjs.Graphics().p("Ay0d8MAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_203 = new cjs.Graphics().p("Ay0clMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_204 = new cjs.Graphics().p("Ay0bOMAAAg+eMAlpAAAMAAAA+eg");
	var mask_graphics_205 = new cjs.Graphics().p("Ay0Z3MAAAg+eMAlpAAAMAAAA+eg");
	var mask_graphics_206 = new cjs.Graphics().p("Ay0YgMAAAg+eMAlpAAAMAAAA+eg");
	var mask_graphics_207 = new cjs.Graphics().p("Ay0XKMAAAg+fMAlpAAAMAAAA+fg");
	var mask_graphics_208 = new cjs.Graphics().p("Ay0VzMAAAg+fMAlpAAAMAAAA+fg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(141).to({graphics:mask_graphics_141,x:120.5,y:200}).wait(37).to({graphics:mask_graphics_178,x:120.5,y:200}).wait(1).to({graphics:mask_graphics_179,x:120.5,y:182.6}).wait(1).to({graphics:mask_graphics_180,x:120.5,y:165.2}).wait(1).to({graphics:mask_graphics_181,x:120.5,y:147.9}).wait(1).to({graphics:mask_graphics_182,x:120.5,y:130.5}).wait(1).to({graphics:mask_graphics_183,x:120.5,y:113.1}).wait(1).to({graphics:mask_graphics_184,x:120.5,y:95.8}).wait(1).to({graphics:mask_graphics_185,x:120.5,y:78.4}).wait(1).to({graphics:mask_graphics_186,x:120.5,y:61.1}).wait(1).to({graphics:mask_graphics_187,x:120.5,y:43.7}).wait(1).to({graphics:mask_graphics_188,x:120.5,y:26.3}).wait(1).to({graphics:mask_graphics_189,x:120.5,y:9}).wait(1).to({graphics:mask_graphics_190,x:120.5,y:-8.4}).wait(1).to({graphics:mask_graphics_191,x:120.5,y:-25.8}).wait(1).to({graphics:mask_graphics_192,x:120.5,y:-43.1}).wait(1).to({graphics:mask_graphics_193,x:120.5,y:-60.5}).wait(1).to({graphics:mask_graphics_194,x:120.5,y:-77.9}).wait(1).to({graphics:mask_graphics_195,x:120.5,y:-95.2}).wait(1).to({graphics:mask_graphics_196,x:120.5,y:-112.6}).wait(1).to({graphics:mask_graphics_197,x:120.5,y:-130}).wait(1).to({graphics:mask_graphics_198,x:120.5,y:-147.3}).wait(1).to({graphics:mask_graphics_199,x:120.5,y:-164.7}).wait(1).to({graphics:mask_graphics_200,x:120.5,y:-182.1}).wait(1).to({graphics:mask_graphics_201,x:120.5,y:-199.4}).wait(1).to({graphics:mask_graphics_202,x:120.5,y:-208.4}).wait(1).to({graphics:mask_graphics_203,x:120.5,y:-217.1}).wait(1).to({graphics:mask_graphics_204,x:120.5,y:-225.7}).wait(1).to({graphics:mask_graphics_205,x:120.5,y:-234.4}).wait(1).to({graphics:mask_graphics_206,x:120.5,y:-243.1}).wait(1).to({graphics:mask_graphics_207,x:120.5,y:-251.8}).wait(1).to({graphics:mask_graphics_208,x:120.5,y:-260.5}).wait(1).to({graphics:null,x:0,y:0}).wait(105));

	// txt_2_2
	this.instance_8 = new lib.txt_2_2();
	this.instance_8.parent = this;
	this.instance_8.setTransform(120.6,227.1,3.007,3.007,0,0,0,29.3,16.1);
	this.instance_8.alpha = 0;
	this.instance_8._off = true;

	var maskedShapeInstanceList = [this.instance_8];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(146).to({_off:false},0).to({x:111.7,alpha:1},6,cjs.Ease.get(1)).to({_off:true},57).wait(105));

	// txt_2_1
	this.instance_9 = new lib.txt_2_1();
	this.instance_9.parent = this;
	this.instance_9.setTransform(129.5,161.7,3.007,3.007,0,0,0,32.5,12);
	this.instance_9.alpha = 0;
	this.instance_9._off = true;

	var maskedShapeInstanceList = [this.instance_9];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(141).to({_off:false},0).to({x:120.6,alpha:1},6,cjs.Ease.get(1)).to({_off:true},62).wait(105));

	// Layer 11
	this.instance_10 = new lib.sq();
	this.instance_10.parent = this;
	this.instance_10.setTransform(122.4,201,6.181,5.183,0,0,0,19.8,38.6);
	this.instance_10.alpha = 0;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(130).to({_off:false},0).to({scaleY:5.19,y:200.7,alpha:1},10).to({_off:true},1).wait(173));

	// txt_1_3
	this.instance_11 = new lib.txt_1_3();
	this.instance_11.parent = this;
	this.instance_11.setTransform(106,111,1.427,1.427,0,0,0,50.1,16.1);
	this.instance_11.alpha = 0;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(66).to({_off:false},0).to({x:96.9,alpha:1},8,cjs.Ease.get(1)).to({_off:true},67).wait(173));

	// txt_1_2
	this.instance_12 = new lib.txt_1_2();
	this.instance_12.parent = this;
	this.instance_12.setTransform(107.9,74.6,1.427,1.427,0,0,0,50.7,16.1);
	this.instance_12.alpha = 0;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(59).to({_off:false},0).to({x:97.9,alpha:1},8,cjs.Ease.get(1)).to({_off:true},74).wait(173));

	// txt_1_1
	this.instance_13 = new lib.txt_1_1();
	this.instance_13.parent = this;
	this.instance_13.setTransform(132.1,38.3,1.427,1.427,0,0,0,67.7,16.1);
	this.instance_13.alpha = 0;
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(52).to({_off:false},0).to({x:122.1,alpha:1},8,cjs.Ease.get(1)).to({_off:true},81).wait(173));

	// b1
	this.instance_14 = new lib.b1();
	this.instance_14.parent = this;
	this.instance_14.setTransform(115.2,267.2,1.736,1.736,0,0,0,48.2,133.1);
	this.instance_14.alpha = 0;
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(44).to({_off:false},0).wait(1).to({regX:56.4,regY:133,scaleX:1.52,scaleY:1.52,x:127.6,y:267,alpha:0.296},0).wait(1).to({scaleX:1.37,scaleY:1.37,x:126.3,alpha:0.502},0).wait(1).to({scaleX:1.26,scaleY:1.26,x:125.4,alpha:0.652},0).wait(1).to({scaleX:1.17,scaleY:1.17,x:124.6,alpha:0.765},0).wait(1).to({scaleX:1.11,scaleY:1.11,x:124.1,alpha:0.848},0).wait(1).to({scaleX:1.07,scaleY:1.07,x:123.7,alpha:0.909},0).wait(1).to({scaleX:1.03,scaleY:1.03,x:123.5,alpha:0.952},0).wait(1).to({scaleX:1.01,scaleY:1.01,x:123.3,alpha:0.98},0).wait(1).to({scaleX:1,scaleY:1,x:123.2,y:266.9,alpha:0.995},0).wait(1).to({regX:48.1,scaleX:1,scaleY:1,x:115,y:267,alpha:1},0).wait(3).to({regX:56.4,x:122.9},0).wait(1).to({x:121.7},0).wait(1).to({x:119.9},0).wait(1).to({x:117.5},0).wait(1).to({x:114.5},0).wait(1).to({x:110.7},0).wait(1).to({x:106.3},0).wait(1).to({x:100.9},0).wait(1).to({x:94.3},0).wait(1).to({x:86.2},0).wait(1).to({x:79.4},0).wait(1).to({x:74.1},0).wait(1).to({x:70},0).wait(1).to({x:66.9},0).wait(1).to({x:64.5},0).wait(1).to({x:62.8},0).wait(1).to({x:61.8},0).wait(1).to({regX:48.1,x:53.1},0).to({_off:true},67).wait(173));

	// Layer 16 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_56 = new cjs.Graphics().p("Au5fQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_57 = new cjs.Graphics().p("Au7fQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_58 = new cjs.Graphics().p("AvCfQMAAAgqfMAxNAAAMAAAAqfg");
	var mask_1_graphics_59 = new cjs.Graphics().p("AvMfQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_60 = new cjs.Graphics().p("AvafQMAAAgqfMAxNAAAMAAAAqfg");
	var mask_1_graphics_61 = new cjs.Graphics().p("AvrfQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_62 = new cjs.Graphics().p("AwAfQMAAAgqfMAxNAAAMAAAAqfg");
	var mask_1_graphics_63 = new cjs.Graphics().p("AwYfQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_64 = new cjs.Graphics().p("Aw1fQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_65 = new cjs.Graphics().p("AxYfQMAAAgqfMAxNAAAMAAAAqfg");
	var mask_1_graphics_66 = new cjs.Graphics().p("Ax8fQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_67 = new cjs.Graphics().p("AyafQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_68 = new cjs.Graphics().p("Ay0fQMAAAgqfMAxNAAAMAAAAqfg");
	var mask_1_graphics_69 = new cjs.Graphics().p("AzJfQMAAAgqfMAxNAAAMAAAAqfg");
	var mask_1_graphics_70 = new cjs.Graphics().p("AzafQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_71 = new cjs.Graphics().p("AzofQMAAAgqfMAxNAAAMAAAAqfg");
	var mask_1_graphics_72 = new cjs.Graphics().p("AzyfQMAAAgqfMAxMAAAMAAAAqfg");
	var mask_1_graphics_73 = new cjs.Graphics().p("Az5fQMAAAgqfMAxNAAAMAAAAqfg");
	var mask_1_graphics_74 = new cjs.Graphics().p("Az7fQMAAAgqfMAxMAAAMAAAAqfg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(56).to({graphics:mask_1_graphics_56,x:219.5,y:200}).wait(1).to({graphics:mask_1_graphics_57,x:219.3,y:200}).wait(1).to({graphics:mask_1_graphics_58,x:218.7,y:200}).wait(1).to({graphics:mask_1_graphics_59,x:217.6,y:200}).wait(1).to({graphics:mask_1_graphics_60,x:216.3,y:200}).wait(1).to({graphics:mask_1_graphics_61,x:214.5,y:200}).wait(1).to({graphics:mask_1_graphics_62,x:212.5,y:200}).wait(1).to({graphics:mask_1_graphics_63,x:210,y:200}).wait(1).to({graphics:mask_1_graphics_64,x:207.1,y:200}).wait(1).to({graphics:mask_1_graphics_65,x:203.7,y:200}).wait(1).to({graphics:mask_1_graphics_66,x:200,y:200}).wait(1).to({graphics:mask_1_graphics_67,x:197,y:200}).wait(1).to({graphics:mask_1_graphics_68,x:194.5,y:200}).wait(1).to({graphics:mask_1_graphics_69,x:192.4,y:200}).wait(1).to({graphics:mask_1_graphics_70,x:190.6,y:200}).wait(1).to({graphics:mask_1_graphics_71,x:189.3,y:200}).wait(1).to({graphics:mask_1_graphics_72,x:188.2,y:200}).wait(1).to({graphics:mask_1_graphics_73,x:187.6,y:200}).wait(1).to({graphics:mask_1_graphics_74,x:187.3,y:200}).wait(1).to({graphics:null,x:0,y:0}).wait(239));

	// b2
	this.instance_15 = new lib.b2();
	this.instance_15.parent = this;
	this.instance_15.setTransform(115,267,1,1,0,0,0,40.9,133);
	this.instance_15._off = true;

	var maskedShapeInstanceList = [this.instance_15];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(56).to({_off:false},0).wait(1).to({x:115.2},0).wait(1).to({x:115.6},0).wait(1).to({x:116.4},0).wait(1).to({x:117.3},0).wait(1).to({x:118.6},0).wait(1).to({x:120.1},0).wait(1).to({x:121.9},0).wait(1).to({x:124.1},0).wait(1).to({x:126.7},0).wait(1).to({x:130},0).wait(1).to({x:132.8},0).wait(1).to({x:134.9},0).wait(1).to({x:136.6},0).wait(1).to({x:137.8},0).wait(1).to({x:138.8},0).wait(1).to({x:139.5},0).wait(1).to({x:139.9},0).wait(1).to({x:140.1},0).to({_off:true},67).wait(173));

	// b3
	this.instance_16 = new lib.b3();
	this.instance_16.parent = this;
	this.instance_16.setTransform(115.1,267,1,1,0,0,0,36.4,133);
	this.instance_16._off = true;

	var maskedShapeInstanceList = [this.instance_16];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(56).to({_off:false},0).wait(1).to({regX:30.9,x:110.2},0).wait(1).to({x:111.9},0).wait(1).to({x:114.6},0).wait(1).to({x:118.3},0).wait(1).to({x:122.9},0).wait(1).to({x:128.6},0).wait(1).to({x:135.3},0).wait(1).to({x:143.4},0).wait(1).to({x:153.4},0).wait(1).to({x:165.7},0).wait(1).to({x:176},0).wait(1).to({x:184},0).wait(1).to({x:190.1},0).wait(1).to({x:194.9},0).wait(1).to({x:198.5},0).wait(1).to({x:201.1},0).wait(1).to({x:202.7},0).wait(1).to({regX:36.4,x:208.7},0).to({_off:true},67).wait(173));

	// Bitmap 5
	this.instance_17 = new lib.birk();
	this.instance_17.parent = this;
	this.instance_17.setTransform(158.3,168.8,0.338,1,0,23.2,35.7,38.1,24.2);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(74).to({_off:false},0).to({regY:24.1,scaleX:1.05,skewX:0,skewY:-4,x:197.9,y:149.4},9,cjs.Ease.get(1)).to({regX:38,regY:24,scaleX:1,skewY:2.6,x:194,y:153.8},5).to({scaleX:1,skewY:0,x:196,y:152},6,cjs.Ease.get(1)).to({_off:true},47).wait(173));

	// Bitmap 1
	this.instance_18 = new lib.gitl();
	this.instance_18.parent = this;
	this.instance_18.setTransform(120.1,200.6,1.15,1.15,0,0,0,120,199.5);
	this.instance_18.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(1).to({scaleX:1.11,scaleY:1.11,alpha:0.305},0).wait(1).to({scaleX:1.07,scaleY:1.07,alpha:0.51},0).wait(1).to({scaleX:1.05,scaleY:1.05,alpha:0.66},0).wait(1).to({scaleX:1.03,scaleY:1.03,alpha:0.773},0).wait(1).to({scaleX:1.02,scaleY:1.02,alpha:0.858},0).wait(1).to({scaleX:1.01,scaleY:1.01,y:200.5,alpha:0.921},0).wait(1).to({scaleX:1,scaleY:1,y:200.6,alpha:0.965},0).wait(1).to({scaleX:1,scaleY:1,y:200.5,alpha:0.991},0).wait(1).to({scaleX:1,scaleY:1,x:120,alpha:1},0).wait(20).to({alpha:0},15).to({_off:true},1).wait(269));

	// Bitmap 4
	this.instance_19 = new lib.down();
	this.instance_19.parent = this;
	this.instance_19.setTransform(119.8,381.7,1,1,0,0,0,130.4,18.2);
	this.instance_19.alpha = 0;
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(44).to({_off:false},0).to({alpha:1},10).to({_off:true},87).wait(173));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(102,171.1,276.1,610.3);
// library properties:
lib.properties = {
	id: '3344EC940CA64EDF9DB52CD4F8A35EA2',
	width: 240,
	height: 400,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"Bitmap1.png", id:"Bitmap1"},
		{src:"Bitmap2.png", id:"Bitmap2"},
		{src:"Bitmap4.png", id:"Bitmap4"},
		{src:"Bitmap5.png", id:"Bitmap5"},
		{src:"Bitmap6.png", id:"Bitmap6"}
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
an.compositions['3344EC940CA64EDF9DB52CD4F8A35EA2'] = {
	getStage: function() { return exportRoot.getStage(); },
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



})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
