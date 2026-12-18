(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtInst = {};
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];

// library properties:
lib.properties = {
	width: 300,
	height: 600,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"300x600_LoL_Ziggs_001_atlas_P_.png", id:"300x600_LoL_Ziggs_001_atlas_P_"},
		{src:"300x600_LoL_Ziggs_001_atlas_NP_.jpg", id:"300x600_LoL_Ziggs_001_atlas_NP_"}
	]
};



lib.ssMetadata = [
		{name:"300x600_LoL_Ziggs_001_atlas_P_", frames: [[469,0,3,18],[0,829,174,35],[325,771,88,108],[0,658,217,169],[441,659,47,59],[415,771,81,70],[219,659,104,126],[441,720,54,30],[0,0,300,249],[325,659,114,110],[242,251,240,205],[0,251,240,208],[242,458,240,199],[0,461,240,195],[302,0,165,139],[302,141,166,99]]},
		{name:"300x600_LoL_Ziggs_001_atlas_NP_", frames: [[0,0,260,301],[126,425,250,123],[262,0,137,423],[0,303,124,263]]}
];



lib.updateListCache = function (cacheList) {
	for(var i = 0; i < cacheList.length; i++) {
		if(cacheList[i].cacheCanvas)
			cacheList[i].updateCache();
	}
};

lib.addElementsToCache = function (textInst, cacheList) {
	var cur = textInst;
	while(cur != exportRoot) {
		if(cacheList.indexOf(cur) != -1)
			break;
		cur = cur.parent;
	}
	if(cur != exportRoot) {	//we have found an element in the list
		var cur2 = textInst;
		var index = cacheList.indexOf(cur);
		while(cur2 != cur) { //insert all it's children just before it
			cacheList.splice(index, 0, cur2);
			cur2 = cur2.parent;
			index++;
		}
	}
	else {	//append element and it's parents in the array
		cur = textInst;
		while(cur != exportRoot) {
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



(lib.Растровоеизображение1 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Растровоеизображение2 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bg = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_NP_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.blik = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_NP_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bomb = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.BOOM = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hand1 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hand2_2 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.head = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.noga = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.plashka = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.smoke1 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_NP_"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.smoke2 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_NP_"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.telo1 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.v2pngкопия = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.v3 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.v5 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.v6 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.v7 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.v8 = function() {
	this.spriteSheet = ss["300x600_LoL_Ziggs_001_atlas_P_"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.Symbol9123123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.smoke2();
	this.instance.parent = this;
	this.instance.setTransform(-62,-131.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-62,-131.5,124,263);


(lib.Symbol1012322 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.noga();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,54,30);


(lib.Symbol11123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bg();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,260,301);


(lib.Symbol10123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.smoke1();
	this.instance.parent = this;
	this.instance.setTransform(-68.5,-211.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-68.5,-211.5,137,423);


(lib.Symbol7123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.hand2_2();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,81,70);


(lib.Symbol6123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.head();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,104,126);


(lib.Symbol8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC400").s().p("AgJAXQgEgKgBgNQABgMAEgJQAEgKAFAAQAFAAAFAKQAFAJgBAMQABANgFAKQgFAJgFAAQgFAAgEgJg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,196,0,0.8)").s().p("AgJAXQgEgKgBgNQABgMAEgJQAEgKAFAAQAFAAAFAKQAFAJgBAMQABANgFAKQgFAJgFAAQgFAAgEgJg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},2).wait(2));

	// Layer 2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["rgba(255,196,0,0.451)","rgba(255,255,255,0)"],[0,1],0,0,0,0,0,4.4).s().p("AgNApQgFgRAAgYQAAgXAFgRQAGgRAHAAQAIAAAGARQAFARAAAXQAAAYgFARQgGARgIAAQgHAAgGgRg");
	this.shape_2.setTransform(0,2.6);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2,-3.2,4,11.8);


(lib.Symbol5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.Растровоеизображение1();
	this.instance.parent = this;
	this.instance.setTransform(-2,-9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2,-9.2,3.5,18.4);


(lib.Symbol3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(153,102,0,0)","rgba(255,204,0,0.71)","rgba(255,255,255,0)"],[0,0.486,1],-94.2,0,94.3,0).s().p("AutMuIAA5cIdbAAIAAZcg");
	this.shape.setTransform(94.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,188.5,163);


(lib.Symbol1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AzGJBIAAyBMAmNAAAIAASBg");
	mask.setTransform(125.7,61.1);

	// Layer 1
	this.instance = new lib.blik();
	this.instance.parent = this;

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(3.3,3.3,244.8,115.5);


(lib.Символ22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// СТАНЬ НОВОЙ ЛЕГЕНДОЙ! (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AL0BTIgCgIIgGgJQgDgFgFgDQgFgDgHAAIgyAAQgHAAgFADQgFADgEAFIgFAJIgDAIIgBAAIAAgrIAEAAIAEgBIABgDIAjhXIATAAIAkBXIADADIADABIAFAAIAAArgALTAoIgZg+IgYA+IAxAAgAP9A2QgEgDAAgFQAAgFAEgEQACgDAHAAQAFAAAEADQADAEAAAFQAAAFgDADQgEADgFABQgHgBgCgDgAMbAyQgMgHgGgMQgHgNAAgPQAAgOAHgOQAIgNAMgHQANgIAQAAQARAAALAHQANAIAFAMQAHAMAAAOQAAAQgHANQgHANgNAIQgMAHgRABQgRAAgLgIgAMoggQgHAEgDAIQgEAIgBAMQABALAEAKQADAJAIAGQAHAFAKAAQAJAAAHgEQAGgFAEgIQADgIAAgMQAAgKgDgKQgEgJgHgGQgIgGgKAAQgJAAgGAFgAhiAyQgLgHgHgMQgGgNAAgPQAAgOAHgOQAHgNANgHQANgIARAAQAQAAAMAHQALAIAHAMQAGAMAAAOQAAAQgHANQgHANgMAIQgNAHgRABQgQAAgNgIgAhUggQgGAEgEAIQgFAIAAAMQAAALAFAKQAEAJAHAGQAHAFALAAQAIAAAGgEQAHgFAEgIQADgIAAgMQAAgKgDgKQgFgJgHgGQgHgGgLAAQgHAAgHAFgAlDAyQgLgHgHgMQgGgNAAgPQAAgOAHgOQAHgNANgHQANgIARAAQAQAAAMAHQALAIAHAMQAGAMAAAOQAAAQgHANQgHANgMAIQgNAHgRABQgQAAgNgIgAk1ggQgGAEgEAIQgFAIAAAMQAAALAFAKQAEAJAHAGQAHAFALAAQAIAAAGgEQAHgFAEgIQADgIAAgMQAAgKgDgKQgFgJgHgGQgHgGgLAAQgHAAgHAFgAv4A1QgLgEgGgIQgHgIgDgJQgEgKABgKQAAgKADgKQAEgLAHgIQAIgIALgFQALgFAOAAQALAAAHACIAMAEIAAAfQgFgJgHgGQgIgGgMAAQgJAAgIAFQgHAFgEAJQgEAJAAAKQAAALAEAJQAEAJAHAFQAIAGAKAAQAJAAAIgFQAJgEAHgIIAAATQgHAGgJAEQgJAFgLAAQgOAAgKgFgAPAA3IADgBQACgCACgDQACgEAAgIIAAgyIgvA1QAAAGABAEIADAEIAEABIgoAAIADgBQACgCACgDQABgEAAgIIAAhGQAAgHgBgEQgCgEgCgBIgDgCIAoAAIgDACQgCABgBAEQgCAEAAAHIAAAzIAvg2QAAgGgCgDQgCgDgCgBIgDgCIAnAAIgCACQgCABgBAEQgCAEgBAHIAABGQABAIACAEQABADACACIACABgAJVA3IADgBIADgFQACgEABgIIAAgdIgvAAIAAAdQAAAIACAEIADAFIADABIgoAAIACgBIAFgFQACgEAAgIIAAhFQAAgIgCgEIgEgFIgDgCIAoAAIgDACQgBABgCAEQgCAEAAAIIAAAbIAvAAIAAgbQgBgIgCgEQgCgEgBgBIgDgCIAoAAIgDABIgEAGQgCADAAAJIAABFQAAAIACAEQACAEACABIADABgAG3A3IADgBIAEgFQACgFAAgIIAAhFQAAgHgCgEIgFgFIgDgCIBJAAIAAAdIgCgHQgDgDgEgCQgEgCgGAAIgVAAIAAAfIASAAIAIgBIAEgCIABgCIAAAXIgBgBIgDgDIgIgBIgTAAIAAAgIAWAAQAHAAAEgBQAFgCADgDIAHgJIgGAegAFlA3IAEgBQACgCACgDQABgEAAgIIAAhGQAAgHgCgEQgCgEgDgBIgDgCIBKAAIAAAdIgDgGQgCgDgEgDQgFgCgGAAIgUAAIAABKQAAAHABAEQABADACACIADABgAEOA3IADgBIADgFQACgFAAgIIAAhFQAAgHgCgEIgEgFIgEgCIBKAAIAAAdIgDgHQgCgDgEgCQgEgCgHAAIgUAAIAAAfIASAAIAIgBIADgCIABgCIAAAXIgBgBIgDgDIgIgBIgSAAIAAAgIAVAAQAIAAAEgBQAEgCAEgDIAGgJIgFAegADcA3IACAAIADgCQABgCAAgDIgBgEIgCgFIgWg3IgWA4IgCAEIAAADQAAAEABABIADADIADAAIglAAIADgBIAFgGQAEgEADgJIAihWIARAAIAjBWQAEAJADAEIAFAGIAEABgABDA3IADgBQACgCABgDQACgEAAgIIAAgyIgvA1QAAAGACAEIADAEIADABIglAAIABgBQABgCACgDQACgEAAgIIAAhGQAAgHgCgEQgCgEgBgBIgBgCIAlAAIgDACQgCABgBAEQgCAEAAAHIAAAzIAvg2QAAgGgCgDQgBgDgCgBIgDgCIAnAAIgCACQgCABgCAEQgCAEAAAHIAABGQAAAIACAEQACADACACIACABgAjiA3IADgBQACgBACgEQACgEAAgJIAAhEQAAgIgCgEQgCgEgDgBIgDgCIA3AAQAKABAIADQAGAEADAGQADAGAAAGQAAAGgCAFQgCAFgEAEQgEAEgHABQAJAAAFAEQAGAEACAGQADAGAAAGQAAAIgEAGQgEAHgHAEQgHAEgLAAgAjDAoIARAAQAGAAAEgCQAEgCACgEQACgDgBgFQABgHgFgFQgEgFgLAAIgPAAgAjDgGIAPAAQAIAAADgEQAEgFAAgHQAAgFgEgFQgEgEgIAAIgOAAgAmPA3IADgBIAEgFQABgEABgIIAAgdIguAAIAAAdQAAAIABAEIAEAFIACABIgoAAIADgBIAEgFQACgEAAgIIAAhFQAAgIgCgEIgEgFIgDgCIAoAAIgCACQgCABgCAEQgBAEAAAIIAAAbIAuAAIAAgbQgBgIgBgEQgCgEgCgBIgDgCIAoAAIgCABIgEAGQgCADAAAJIAABFQAAAIACAEQACAEACABIACABgApWA3IADgBQACgCABgEQACgEAAgHIAAhGQAAgHgCgEQgBgDgCgCIgDgCIAnAAIgDACQgDACgBADQgCAEAAAHIAAAXIAQAAQANAAAIAEQAJAFAEAFQADAHABAJQgBAKgEAIQgFAIgIAFQgJAEgMAAgAo4ApIALAAQAGAAAEgDQAEgCADgFQACgEAAgFQAAgJgEgFQgGgFgKAAIgKAAgAqJA3IADgBIAEgFQABgEABgIIAAgdIguAAIAAAdQgBAIACAEIAEAFIADABIgpAAIADgBIAEgFQACgEAAgIIAAhFQAAgIgCgEIgDgFIgEgCIApAAIgDACQgCABgCAEQgCAEABAIIAAAbIAuAAIAAgbQgBgIgBgEQgCgEgCgBIgDgCIAoAAIgDABIgDAGQgCADAAAJIAABFQAAAIACAEQABAEACABIADABgAsAA3IACAAIADgDIABgEIgBgFIgCgGIgDgHIgpAAIgDAKIgBAEIgBADQAAADACACIACADIACAAIgkAAIAEgBIAEgGQAEgEADgKIAjhVIATAAIAjBWQAEAJADAEQADAEACACIAEABgAsFAQIgQgmIgOAmIAeAAgAuVA3IACgBIAFgFQABgEAAgIIAAhJIgTAAQgGAAgDACQgDACgCAEIgEAHIABgPIACgPIBcAAIADAeIgEgHQgCgEgEgCQgEgCgGAAIgRAAIAABJQAAAIACAEIADAFIADABgAQDAYIgEgJQgCgGAAgIIgDgfQAAgJgCgEIgCgGIgCgCIAkAAIgDACIgDAGQgBAEAAAJIgCAfQgCAIgCAGIgDAIIgCAEIgDgDgAOjg9QgGgCgDgFQgEgEgBgGIAQgEQABAHADAEQADADAFAAQAFAAADgEQADgDABgHIAPAEQgBAGgDAEQgEAFgGACQgFADgJAAQgHAAgGgDgAAlg9QgFgCgEgFQgDgEgBgGIAQgEQABAHACAEQAEADAFAAQAFAAADgEQACgDABgHIAPAEQgBAGgDAEQgDAFgHACQgFADgIAAQgHAAgHgDg");
	mask.setTransform(106.4,11.6);

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66481F","#CBAC62"],[0,1],0,10.6,0,-10.5).s().p("AwkBlIAAjJMAhJAAAIAADJg");
	this.shape.setTransform(106.7,11.4);

	this.shape.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(1.6,3.3,209.6,16.7);


(lib.Символ21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Растровоеизображение2();
	this.instance.parent = this;
	this.instance.setTransform(174,34.6,1,0.416,180);

	this.instance_1 = new lib.Растровоеизображение2();
	this.instance_1.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,174,35);


(lib.Символ19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFC400","rgba(255,255,255,0)"],[0,1],0,0,0,0,0,366.6).s().p("EgoKAoLQwowpgB3iQAB3gQowqQQqwoXggBQXiABQpQoQQpQqgBXgQABXiwpQpQwpQp3igBQ3gABwqwpg");
	this.shape.setTransform(363.6,363.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,727.2,727.2);


(lib.Символ18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFC400","rgba(255,255,255,0)"],[0,1],0,0,0,0,0,263.3).s().p("A81c1Qr8r8AAw5QAAw4L8r9QL9r8Q4AAQQ5AAL9L8QL8L9AAQ4QAAQ5r8L8Qr9L9w5AAQw4AAr9r9g");
	this.shape.setTransform(261.1,261.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,522.1,522.1);


(lib.Символ16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#B29655","rgba(255,255,255,0)"],[0,1],0,0,0,0,0,63).s().p("Am0G1Qi2i1ABkAQgBj/C2i1QC1i2D/ABQEAgBC1C2QC1C1AAD/QAAEAi1C1Qi1C1kAAAQj/AAi1i1g");
	this.shape.setTransform(61.9,61.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,123.8,123.8);


(lib.Символ15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("A1ZXDMAAAguFMAqyAAAMAAAAuFg");
	this.shape.setTransform(153.5,251.5,1.12,1.705);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,307,503);


(lib.Символ14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#CBAC62","#66481F"],[0,1],0,-5.7,0,5.8).s().p("AgGA7IAAg1IgyAAIAAgNIAyAAIAAgyIANAAIAAAyIAyAAIAAANIgyAAIAAA1g");
	this.shape.setTransform(27.3,8.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#CBAC62","#66481F"],[0,1],0,-6.8,0,6.9).s().p("AgxBHIAggkQANgOAGgLQAJgKAEgJQAFgJgBgKQAAgIgDgGQgEgHgFgDQgGgDgFAAQgKAAgFAGQgGAFgBAGQAAAFAEAEQACAEAFABIgPAQQgHgCgEgHQgEgFgBgJQAAgKAGgJQAFgJAKgGQALgFAOAAQALAAAKAEQAJAFAGAIQAHAKgBANQABALgHALQgFAKgKAMIgWAbIgKAMIAkAAQAIAAAFgCIAIgDIAEgFIgFAcg");
	this.shape_1.setTransform(14.6,7.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#CBAC62","#66481F"],[0,1],0,-6.7,0,6.7).s().p("AgMBGIAFgDQACgDACgFQACgFABgLIAAhVIgKAKIgIAJIgLgLIASgRIAOgSIAPAAIAABwQAAALADAFQACAFADADIAEADg");
	this.shape_2.setTransform(3,7.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,33,14.3);


(lib.Символ13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFB600","rgba(255,102,0,0.357)","rgba(255,102,0,0.18)","rgba(255,102,0,0)"],[0,0.42,0.588,0.816],-78.3,-68.1,26.4,-24.1).s().p("AqwKwQgMgMBsg0IBDhzQAnkFjsh2Qhzgch7BcQgNiBABhBQAAmREckeQEekdGSgBQGTABEdEdQEdEeAAGRQAAGTkdEdQkdEemTAAQmSAAkekeg");
	this.shape.setTransform(68,68,0.698,0.698,135);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,136,136);


(lib.Символ11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FF6600","rgba(255,102,0,0.357)","rgba(255,102,0,0.18)","rgba(255,102,0,0)"],[0.094,0.42,0.588,0.816],0,0,0,0,0,21.9).s().p("AiYCZQg/hAAAhZQAAhYA/hAQA/hABZAAQBZAABABAQBABAAABYQAABZhABAQhABAhZgBQhZABg/hAg");
	this.shape.setTransform(21.7,21.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,43.4,43.4);


(lib.Символ10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFF00","rgba(255,102,0,0.357)","rgba(255,102,0,0.18)","rgba(255,102,0,0)"],[0.094,0.42,0.588,0.816],0,-9.9,0,10).s().p("AgCBdIAAi5IAFAAIAAC5g");
	this.shape.setTransform(0.4,9.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0.8,18.7);


(lib.Символ4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FF6600"],[0,1],0,8.6,17,-1.2).s().p("AAQD+IhdihIhjgNQh8rkDUGNQBgDJAUgaQA1ATAVAvQAiAQAQAwQAoBXAWBVQAgBghaBdg");
	this.shape.setTransform(17.7,26.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4.6,-13.8,44.7,80.6);


(lib.Символ2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FF6200","rgba(255,255,255,0)"],[0,1],-166.4,0,166.5,0).s().p("EgZ/AhRMAAAhChMAz/AAAMAAABChg");
	this.shape.setTransform(166.5,213);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,333,426);


(lib.Анимация6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.BOOM();
	this.instance.parent = this;
	this.instance.setTransform(-75.7,-59,0.698,0.698);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-75.7,-59,151.5,118);


(lib.Анимация1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FF6200","rgba(255,255,255,0)"],[0,1],-43.2,-42.5,12.1,6.4).s().p("AgwFuQiYgUhdh6Qhch6AUiWQAViYB5hdQB6hdCWAVQCYAUBdB6QBdB6gVCWQgUCYh6BdQhkBMh5AAQgYAAgbgEg");
	this.shape.setTransform(0,0,1.081,1.1,180);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40,-40.7,80.1,81.5);


(lib.Symbol22123222 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("At4DLIAAmKIbxAAIAAGKg");
	mask.setTransform(89,20.4);

	// Слой 4
	this.instance = new lib.Символ16();
	this.instance.parent = this;
	this.instance.setTransform(-73.1,25.9,1.194,1,-11.2,0,0,61.8,61.8);
	this.instance.alpha = 0.09;
	this.instance.compositeOperation = "lighter";
	this.instance._off = true;

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(23).to({_off:false},0).to({regY:61.7,scaleX:1.61,rotation:0,skewX:-9.8,skewY:-11.1,x:83,y:26,alpha:1},12,cjs.Ease.get(-1)).to({scaleX:1.19,scaleY:1,skewX:-8.4,skewY:-11.2,x:252.3,y:25.9,alpha:0.09},13,cjs.Ease.get(1)).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,178,42);


(lib.Symbol8123123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		//this.gotoAndPlay(Math.random()*180);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(137));

	// Symbol 9
	this.instance = new lib.Symbol9123123();
	this.instance.parent = this;
	this.instance.setTransform(-243.5,-39);
	this.instance.alpha = 0;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleY:1.32,y:-80.4,alpha:0.512},69).to({scaleY:1.62,y:-121,alpha:0},67).wait(1));

	// Symbol 10
	this.instance_1 = new lib.Symbol10123();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-246.1,-36.5,1,0.719);
	this.instance_1.alpha = 0.449;
	this.instance_1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleY:1,y:-96,alpha:0},68).wait(1).to({scaleY:0.48,y:13},0).to({scaleY:0.72,y:-36.5,alpha:0.449},67).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-314.6,-188.5,137,304);


(lib.Symbol4123копия = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hand2.png
	this.instance = new lib.Symbol7123();
	this.instance.parent = this;
	this.instance.setTransform(89,120.5,1,1,0,0,0,69,10.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41));

	// head.png
	this.instance_1 = new lib.Symbol6123();
	this.instance_1.parent = this;
	this.instance_1.setTransform(79.5,112.5,1,1,0,0,0,80.5,90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(41));

	// telo1.png
	this.instance_2 = new lib.telo1();
	this.instance_2.parent = this;
	this.instance_2.setTransform(45,92);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(41));

	// noga.png
	this.instance_3 = new lib.Symbol1012322();
	this.instance_3.parent = this;
	this.instance_3.setTransform(85,153,1,1,0,0,0,27,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(41));

	// hand1.png
	this.instance_4 = new lib.hand1();
	this.instance_4.parent = this;
	this.instance_4.setTransform(26,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(41));

	// bomb.png
	this.instance_5 = new lib.bomb();
	this.instance_5.parent = this;
	this.instance_5.setTransform(82,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,0,171,202);


(lib.Symbol112 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol11123();
	this.instance.parent = this;
	this.instance.setTransform(126,148.5,1,1,0,0,0,130,150.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({x:129,y:151.5},0).wait(2).to({y:150.5},0).wait(2).to({x:131,y:149.5},0).wait(2).to({x:130},0).wait(2).to({x:128,y:152.5},0).wait(2).to({x:131,y:149.5},0).wait(2).to({x:130,y:151.5},0).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4,-2,260,301);


(lib.Symbol6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol8();
	this.instance.parent = this;
	this.instance.setTransform(-0.3,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2.3,-3.3,4,11.8);


(lib.Symbol4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*100);
	}
	this.frame_104 = function() {
		this.gotoAndPlay(2);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(104).call(this.frame_104).wait(1));

	// Layer 1
	this.instance = new lib.Symbol5();
	this.instance.parent = this;
	this.instance.setTransform(0,0,1,1,8.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0},1).to({scaleX:1,scaleY:1,rotation:-17.3,guide:{path:[0,0,1.3,-4.6,1.5,-13.1,2,-30,-3.3,-49.5,-5.4,-57.4,-10.2,-75.3,-12.1,-82.4,-13.7,-88.7], orient:'auto'},alpha:0.77},15).to({scaleX:1,scaleY:1,rotation:8.7,guide:{path:[-13.7,-88.9,-15.7,-97.1,-17.1,-104,-23.9,-138.5,-19.1,-161.7,-15.7,-178,-1.1,-217.6,11.9,-252.8,13.2,-268.1,14.5,-283,5.6,-326.7,0.8,-349.9,-0.6,-358.4,-3,-372.8,-2.8,-381.1], orient:'auto'},alpha:0},50).wait(39));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-22.2,-384.2,36.7,393.3);


(lib.Symbol2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{s:0});

	// timeline functions:
	this.frame_138 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(138).call(this.frame_138).wait(1));

	// Слой 2
	this.instance = new lib.Символ22();
	this.instance.parent = this;
	this.instance.setTransform(150,133.5,1.279,1.279,0,0,0,106.5,11.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(139));

	// flash0.ai (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AqVDjIAAgFQAMgKAEgQQADgKAAgUIgBhJIABhJIgBghQgDgRgSgLIADgDIA9AAIAADnIBkAAQgJAVgNAJQgNAKgWAAgAHmDYQgEgBgFgFQgEgEgCgFIgLgpIAlAPQAWAJAQADQAaAHAdgLQAZgJABgRQACgTgVgOQgHgFgOgHIgWgKIgcgMQgRgJgLgGQgjgWAGgpQAFgjAngOQAxgSBEAPQADABACADQADAEAAABQABAFAAAjIgcgLQgQgGgLgCQgYgEgZAJQgRAFgCANQgCAPAOALQAIAGANAGIAWAMIAeANQATAIAKAHQAeARAEAcQAEAbgXAaQgdAhgpABIgDAAQgcAAg6gHgAkLC2QgigLgTgYQgSgZABgiQAAghAVgZQAVgYAlgJQAqgMA1AKQACAAADADQADACAAADQABAEAAAUIgcgGQgQgEgMgBQgkgBgYASQgXATgCAfQgBAgAWAXQAXAYAjADQAeABAHgGQAHgGACgbQABgMgHgLIgOgTIA5AAIAABhQgoAIgbACIgJAAQgfAAgbgKgAgEC4Ig2gBIg2ABQAOgNACgTIAAgiIAAgjIAAgkQACgRgEgKQgFgOgOgJICOAAIAAAkQgPgMgYABQgkABgGgBIAAAsIAvAAIAAAcIgvAAIAAA9IBgAAQgKARgIAFQgLAIgNAAIgCgBgAEOC4IgEgCQAPgLADgQQABgEAAgbIABhMQAAgUgCgIQgEgOgNgJQAXABAqgCQAmgBAZAGQBBATAEA+QACAegQAZQgQAZgdALQgMAEgfAGIgRABgAFDAWIAACHQAiAAASgEQAZgIAOgVQALgUgBgUQgBgTgOgTQgOgSgZgFQgJgCgPAAIgXABgAnrC3QATgNADgWQgCgZABgMQABgLgBgVIABgfQAAgSgCgKQgDgPgMgIICLAAIAAAkQgPgJgSgCQgSgBghACIAAArIAxAAIAAAcIgwAAIAAA9IBAAAQAOgBAIADQALADAGAKIAHAGIAIAHgAAoC3QASgMADgRQABgCAAggIAAhSIgEgVIgEgVIAkAAQAGABAHAFIBWBSIAOAMIAAhjIA8AAQgTAIgDASQgCAKACAWIAAB6IhGg+IhHhBIAACFgAAVgtQgxgVgDgxQgDg4AugZQAtgZBCALIAEAEIADAFIAAAUIgcgEQgRgDgMgBQgcAAgTAQQgSAQgCAaQgDAZARAVQAQAVAcAFIADABIAvgGQACgUgBgKQAAgQgMgLIgEgGIAyAAIAABXQgmAHgaAAIgDAAQghAAgcgMgADdgiQgZgBgPgPQgPgPgBgZIAAhJIAAgWQgDgOgOgJIAzAAIAAA4QAAAuACAOQAEAkAngCQAjgCABglIAAhvIAzAAQgNAIgDAOIAAAXIAABVQAAAIADALIAEAUQgLAEgPgCQgNAAgCgFIgfAFQgPADgKAAIgEAAgAG9glQgUgBgdAAIgwABQAQgdgBgtQgEgxACgYQAAgFgGgGIgKgNIB/AAIAAAhQgNgJgYABQggAAgGgBIAAAoIAsAAIAAAaIgsAAIAAA3IBZAAQgKAOgHAGQgIAGgLAAIgFAAgAmKglIgtgBIguAAIgDgCQANgIACgOIAAgZIAAhaIAAgZQgDgOgOgKIA0AAIAACiIBVAAQgKAPgGAGQgJAGgLAAIgFAAgAjOgnIAWgwQAihPAGgMQAFgKAAgFQgBgIgHgIIAWAAIAXABQADAAADADIAFAHIAxBsIANAaIAPAbIgmgBQgGAAgEgJQgNgegHgOQgCgDgFgDQgFgEgDAAQgmgCgJAGQgJAFgNAhQgIASgFADIgHABIgUgCgAiKh8IAqAAIgVgygAlfglQARgXAAgiQgEgoACgUQACgVgDgIIgNgZIB9AAIAAAiQgNgLgXABQghABgGgBIAAAoIArAAIAAAaIgrAAIAAA2IBVAAQgDATgEAEQgEAEgSAAgAIDiBIAXADIgCAFIgPACIAPAGIgVAYgAHVhuQgBgHAGgGQAHgGAIAAQATABACAQQABAIgHAFQgFAHgKAAQgSgBgCgRgAHih1QgDADAAACQABADADAFQADADAEABQABABAFgEIAKgIIgKgGQgEgEgDAAQgCAAgFAEg");
	mask.setTransform(147.8,75.2);

	// Layer 4
	this.instance_1 = new lib.Symbol3();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-15.7,52.5,1,1.061,0,19.6,0,94.2,81.5);
	this.instance_1.compositeOperation = "lighter";
	this.instance_1._off = true;

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(23).to({_off:false},0).wait(1).to({regX:94.3,x:-15.5},0).wait(1).to({x:-15.3},0).wait(1).to({x:-15.1},0).wait(1).to({x:-14.7},0).wait(1).to({x:-14.2},0).wait(1).to({x:-13.6},0).wait(1).to({x:-12.8,y:52.6},0).wait(1).to({x:-11.9},0).wait(1).to({x:-10.9},0).wait(1).to({x:-9.7},0).wait(1).to({x:-8.4,y:52.7},0).wait(1).to({x:-6.9},0).wait(1).to({x:-5.2,y:52.8},0).wait(1).to({x:-3.4},0).wait(1).to({x:-1.4,y:52.9},0).wait(1).to({x:0.9},0).wait(1).to({x:3.3,y:53},0).wait(1).to({x:6},0).wait(1).to({x:8.8,y:53.1},0).wait(1).to({x:11.9,y:53.2},0).wait(1).to({x:15.3,y:53.3},0).wait(1).to({x:18.9,y:53.4},0).wait(1).to({x:22.8,y:53.5},0).wait(1).to({x:27,y:53.6},0).wait(1).to({x:31.5,y:53.7},0).wait(1).to({x:36.3,y:53.8},0).wait(1).to({x:41.4,y:53.9},0).wait(1).to({x:46.8,y:54.1},0).wait(1).to({x:52.6,y:54.2},0).wait(1).to({x:58.7,y:54.4},0).wait(1).to({x:65.1,y:54.5},0).wait(1).to({x:71.9,y:54.7},0).wait(1).to({x:79,y:54.9},0).wait(1).to({x:86.4,y:55},0).wait(1).to({x:94.2,y:55.2},0).wait(1).to({x:102.2,y:55.4},0).wait(1).to({x:110.4,y:55.6},0).wait(1).to({x:118.9,y:55.9},0).wait(1).to({x:127.5,y:56.1},0).wait(1).to({x:136.2,y:56.3},0).wait(1).to({x:144.9,y:56.5},0).wait(1).to({x:153.7,y:56.7},0).wait(1).to({x:162.3,y:56.9},0).wait(1).to({x:170.9,y:57.2},0).wait(1).to({x:179.3,y:57.4},0).wait(1).to({x:187.5,y:57.6},0).wait(1).to({x:195.5,y:57.8},0).wait(1).to({x:203.2,y:58},0).wait(1).to({x:210.7,y:58.1},0).wait(1).to({x:217.8,y:58.3},0).wait(1).to({x:224.7,y:58.5},0).wait(1).to({x:231.3,y:58.7},0).wait(1).to({x:237.5,y:58.8},0).wait(1).to({x:243.5,y:59},0).wait(1).to({x:249.1,y:59.1},0).wait(1).to({x:254.5,y:59.2},0).wait(1).to({x:259.6,y:59.4},0).wait(1).to({x:264.4,y:59.5},0).wait(1).to({x:269,y:59.6},0).wait(1).to({x:273.3,y:59.7},0).wait(1).to({x:277.3,y:59.8},0).wait(1).to({x:281.2,y:59.9},0).wait(1).to({x:284.8,y:60},0).wait(1).to({x:288.2,y:60.1},0).wait(1).to({x:291.4,y:60.2},0).wait(1).to({x:294.4},0).wait(1).to({x:297.2,y:60.3},0).wait(1).to({x:299.9,y:60.4},0).wait(1).to({x:302.3},0).wait(1).to({x:304.6,y:60.5},0).wait(1).to({x:306.8},0).wait(1).to({x:308.8,y:60.6},0).wait(1).to({x:310.7},0).wait(1).to({x:312.4,y:60.7},0).wait(1).to({x:314},0).wait(1).to({x:315.4,y:60.8},0).wait(1).to({x:316.8},0).wait(1).to({x:318},0).wait(1).to({x:319.1,y:60.9},0).wait(1).to({x:320.1},0).wait(1).to({x:321},0).wait(1).to({x:321.8},0).wait(1).to({x:322.5},0).wait(1).to({x:323.1,y:61},0).wait(1).to({x:323.6},0).wait(1).to({x:324.1},0).wait(1).to({x:324.4},0).wait(1).to({x:324.7},0).wait(1).to({x:324.9},0).wait(1).to({x:325},0).wait(1).to({x:324.9},0).wait(25));

	// Layer 6 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	mask_1.graphics.p("AAAEJQgHgNgKgKQgMgMgMgFQgRgHgggCIg3AAIkAgBIgcAAQgRAAgJgCQgIgCgPABQgOAAgHgCIgfgJIAAgHIAhAJQAGACANAAQAQAAAIABQAJACAQAAIAcAAIEAABIA4AAQAhACASAHQANAGAMANIABAAIANARQAGgJAIgIQANgNANgGQASgIAhgBIA4AAIEBgBIAcAAQAPAAAJgCQAIgBARAAIAJAAIAAAHIgKAAQgOgBgJACQgJACgRAAIgbAAIkBABIg3AAQggACgRAHQgMAFgMAMQgKAKgIANgAIzC3QAfgOAZgRIAAAJQgZARgfAMgAqpBiQgcgrgOgyIgGgoQgCgJADgXQADgYADgCQAQAPAZACQAXABAXgMQAXgLAMgTQANgWgGgYQgDgNgIgLIgPgUICNAAIAAAHIh/AAIAGAIIABAAQAJANADAPQAHAagPAZQgNAVgZAMQgYAMgZgBQgWgBgPgMIgDAPQgCAWABAJIAAABIAGAnQAOAxAbApQAMARAPAQIAAAKQgSgSgPgVgAKPB7IAPgQQA/hMgMhxIgIAFIAAAAQgRAIgXgBQgXAAgPgIIgBgBQgKgGgKgJIAAAAQgLgKgGgKIAAgBQgPgXAJggQADgOAIgKIAEgGIjWAAIAAgHIDmAAIAAABQgIAFgGAKQgHAKgDANQgHAdAMAVQAGAJAKAJQAJAKAKAFQAOAIAWAAQAUAAAQgGIAIgFQAGgEAEgBQAQB7hEBRQgKAMgLAKgAE3jIIAAgHIAyAAIAAAHgADMjIIgBAAIAAgIIABABIBBAAIAAAHgAjUjIIAAgHIALAAQAMgMAegNIAAAIQgaALgLALQgCACgDAAgAmujIIAAgHIBbAAIAAAHgACUjlQhCgdhfACQgHACgaABQgeACgFACQgeAHgaAKIAAgIQAYgJAegHQAGgCAegBQAcgCAEgDQBigCBEAeIAIAEIAAAIIgLgFg");
	mask_1.setTransform(147.9,76.8);

	// Layer 7
	this.instance_2 = new lib.Symbol3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-19.2,61,1,1.061,0,19.6,0,94.2,81.5);
	this.instance_2.compositeOperation = "lighter";
	this.instance_2._off = true;

	this.instance_2.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(42).to({_off:false},0).wait(1).to({regX:94.3,x:-19},0).wait(1).to({x:-18.8},0).wait(1).to({x:-18.6},0).wait(1).to({x:-18.2},0).wait(1).to({x:-17.7},0).wait(1).to({x:-17.1},0).wait(1).to({x:-16.3},0).wait(1).to({x:-15.4},0).wait(1).to({x:-14.3},0).wait(1).to({x:-13.2},0).wait(1).to({x:-11.8},0).wait(1).to({x:-10.3},0).wait(1).to({x:-8.6},0).wait(1).to({x:-6.7},0).wait(1).to({x:-4.7},0).wait(1).to({x:-2.4},0).wait(1).to({x:0},0).wait(1).to({x:2.7},0).wait(1).to({x:5.6},0).wait(1).to({x:8.8},0).wait(1).to({x:12.2},0).wait(1).to({x:15.8},0).wait(1).to({x:19.8},0).wait(1).to({x:24},0).wait(1).to({x:28.5},0).wait(1).to({x:33.3},0).wait(1).to({x:38.5},0).wait(1).to({x:44},0).wait(1).to({x:49.8},0).wait(1).to({x:56},0).wait(1).to({x:62.5},0).wait(1).to({x:69.3},0).wait(1).to({x:76.5},0).wait(1).to({x:84},0).wait(1).to({x:91.9},0).wait(1).to({x:100},0).wait(1).to({x:108.3},0).wait(1).to({x:116.9},0).wait(1).to({x:125.6},0).wait(1).to({x:134.3},0).wait(1).to({x:143.2},0).wait(1).to({x:152},0).wait(1).to({x:160.8},0).wait(1).to({x:169.5},0).wait(1).to({x:178},0).wait(1).to({x:186.3},0).wait(1).to({x:194.3},0).wait(1).to({x:202.1},0).wait(1).to({x:209.7},0).wait(1).to({x:216.9},0).wait(1).to({x:223.8},0).wait(1).to({x:230.5},0).wait(1).to({x:236.8},0).wait(1).to({x:242.8},0).wait(1).to({x:248.5},0).wait(1).to({x:254},0).wait(1).to({x:259.1},0).wait(1).to({x:264},0).wait(1).to({x:268.6},0).wait(1).to({x:273},0).wait(1).to({x:277.1},0).wait(1).to({x:280.9},0).wait(1).to({x:284.6},0).wait(1).to({x:288},0).wait(1).to({x:291.3},0).wait(1).to({x:294.3},0).wait(1).to({x:297.2},0).wait(1).to({x:299.8},0).wait(1).to({x:302.3},0).wait(1).to({x:304.7},0).wait(1).to({x:306.8},0).wait(1).to({x:308.9},0).wait(1).to({x:310.7},0).wait(1).to({x:312.5},0).wait(1).to({x:314.1},0).wait(1).to({x:315.6},0).wait(1).to({x:316.9},0).wait(1).to({x:318.2},0).wait(1).to({x:319.3},0).wait(1).to({x:320.3},0).wait(1).to({x:321.2},0).wait(1).to({x:322},0).wait(1).to({x:322.7},0).wait(1).to({x:323.3},0).wait(1).to({x:323.9},0).wait(1).to({x:324.3},0).wait(1).to({x:324.6},0).wait(1).to({x:324.9},0).wait(1).to({x:325.1},0).wait(1).to({x:325.2},0).wait(1).to({regX:94.2},0).wait(6));

	// Layer 1
	this.instance_3 = new lib.plashka();
	this.instance_3.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(139));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,249);


(lib.Символ20копия = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFEC1").s().p("AgcAsIgGgDIAAgTQACAEAEACQADACAEAAQAFAAADgCIAFgHIABgBIgagxQgEgHgDgEIgFgDIAkAAIgCABIgCABIgCADIABAEIACADIAPAgIAQggIACgDIAAgDIgBgEIgCgBIgCgBIAeAAIgDABIgDAFIgGAJIgcAyQgFALgFAGQgHAFgKAAIgHAAg");
	this.shape.setTransform(135.7,22.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFEC1").s().p("AggArIACgBQABAAAAgBQAAAAABgBQAAAAAAgBQABAAAAgBQACgDAAgHIAAg3QAAgGgCgDQgBgEgCgBIgDgBIAmAAQAJAAAHAEQAGAEADAFQAEAGAAAIQAAAIgEAGQgEAEgHAEQgHAEgKAAIgEgBIgGgBIAAATQABAHABADIADAEIADABgAgIgBIAFABIADAAQAHAAAEgEQAEgEAAgHQAAgHgEgEQgEgEgHAAIgIAAg");
	this.shape_1.setTransform(125.9,22.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFEC1").s().p("AgbArIACgBQACgBACgEIACgJIAAg4QgBgGgCgDQgBgDgCgBIgDgBIA5AAIAAAXIgCgFIgFgEIgJgCIgOAAIAAA7IABAIIABAFIACABg");
	this.shape_2.setTransform(117.5,22.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFEC1").s().p("AAMArIACgBIADgFQACgDgBgGIAAgoIgjArIABAHIADAEIACABIggAAIADgBIADgFIACgJIAAg3IgCgJIgDgFIgDgBIAhAAIgDABQgCABgBAEQgBADAAAGIAAAoIAjgrQABgFgCgCIgDgEIgDgBIAhAAIgCABIgEAEQgBAEAAAGIAAA3QAAAGABADQACAEACABIACABg");
	this.shape_3.setTransform(108.1,22.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFEC1").s().p("AggArIACgCQACgBABgDIACgJIAAg4IgCgIQAAgBAAgBQgBAAAAgBQAAAAgBgBQAAAAgBAAIgCgCIAfAAIgCACQgBAAAAAAQgBABAAAAQAAABgBAAQAAABAAABQgCADAAAFIAAATIALAAQAKAAAHADQAHAEADAEQADAGAAAHQAAAIgEAGQgDAHgHADQgHAEgKAAgAgIAfIAIAAQAEAAAEgCQADgCACgDQABgEAAgEQAAgHgDgEQgEgEgHgBIgIAAg");
	this.shape_4.setTransform(94.1,22.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFEC1").s().p("AgPArIADgBQAAgBAAAAQABAAAAgBQABAAAAgBQAAAAAAgBQACgDAAgHIAAg6IgQAAQgEAAgCACQgDABgCADIgCAGIAAgMIABgMIBIAAIADAYIgDgGIgFgEQgDgCgFAAIgOAAIAAA6QAAAGABAEIAEAEIACABg");
	this.shape_5.setTransform(84.8,22.6);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFEC1").s().p("AANArIABgBIACgCIABgDIgBgEIgBgFIgCgGIggAAIgCAIIgBAEIAAACIABAEIACACIACABIgdAAIACgBQACgBADgEIAFgLIAbhEIAOAAIAcBFIAGAKIAEAFIADABgAAIALIgKgeIgMAeIAWAAg");
	this.shape_6.setTransform(74.5,22.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFEC1").s().p("AAGArIADgBQACgBABgEQACgDgBgFIAAgVIgJADIgHABQgPAAgGgHQgIgGABgOIAAgOIgBgIIgDgEIgDgBIAfAAIgDABIgCAEQgBADAAAFIAAANQAAAJAEAEQAEADAFAAIAHAAIAGgCIAAgWIAAgLIgDgFIgDgCIAgAAIgCACIgEAEIgBAJIAAA0IABALQABAEACABIADACg");
	this.shape_7.setTransform(64,22.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFEC1").s().p("AAMArIACgBIACgCIACgDIgCgEIgCgFIgCgGIgfAAIgDAIIAAAEIAAACIAAAEIADACIACABIgeAAIADgBQACgBADgEIAFgLIAbhEIANAAIAdBFIAFAKIAFAFIADABgAAIALIgKgeIgMAeIAWAAg");
	this.shape_8.setTransform(53.6,22.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFEC1").s().p("AAMArIACgBQACgBABgDIABgKIAAgXIgjAAIAAAXQAAAHABADIAEAEIABABIggAAIADgBIADgEQABgDAAgHIAAg3IgBgKQgCgDgBgBIgDgBIAgAAIgBABIgEAEQgBADAAAHIAAAWIAjAAIAAgWQAAgHgBgDIgDgEIgCgBIAfAAIgCABIgCAEQgCADAAAHIAAA3QAAAGACAEIACAEIACABg");
	this.shape_9.setTransform(42.6,22.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(3));

	// Слой 1
	this.instance = new lib.Символ21();
	this.instance.parent = this;
	this.instance.setTransform(89.7,21,0.926,1.093,0,0,0,87.2,17.5);
	this.instance.alpha = 0.27;
	this.instance.compositeOperation = "lighter";
	this.instance._off = true;
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1).to({alpha:0.672},0).wait(1));

	// Layer 3
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("rgba(255,255,255,0.008)").s().p("AshDLIAAmVIZDAAIAAGVg");
	this.shape_10.setTransform(89.6,21.2,1.003,0.959);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(9,1,161.1,40);


(lib.Символ20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFEC1").s().p("AgcAsIgGgDIAAgTQACAEAEACQADACAEAAQAFAAADgCIAFgHIABgBIgagxQgEgHgDgEIgFgDIAkAAIgCABIgCABIgCADIABAEIACADIAPAgIAQggIACgDIAAgDIgBgEIgCgBIgCgBIAeAAIgDABIgDAFIgGAJIgcAyQgFALgFAGQgHAFgKAAIgHAAg");
	this.shape.setTransform(135.7,22.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFEC1").s().p("AggArIACgBQABAAAAgBQAAAAABgBQAAAAAAgBQABAAAAgBQACgDAAgHIAAg3QAAgGgCgDQgBgEgCgBIgDgBIAmAAQAJAAAHAEQAGAEADAFQAEAGAAAIQAAAIgEAGQgEAEgHAEQgHAEgKAAIgEgBIgGgBIAAATQABAHABADIADAEIADABgAgIgBIAFABIADAAQAHAAAEgEQAEgEAAgHQAAgHgEgEQgEgEgHAAIgIAAg");
	this.shape_1.setTransform(125.9,22.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFEC1").s().p("AgbArIACgBQACgBACgEIACgJIAAg4QgBgGgCgDQgBgDgCgBIgDgBIA5AAIAAAXIgCgFIgFgEIgJgCIgOAAIAAA7IABAIIABAFIACABg");
	this.shape_2.setTransform(117.5,22.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFEC1").s().p("AAMArIACgBIADgFQACgDgBgGIAAgoIgjArIABAHIADAEIACABIggAAIADgBIADgFIACgJIAAg3IgCgJIgDgFIgDgBIAhAAIgDABQgCABgBAEQgBADAAAGIAAAoIAjgrQABgFgCgCIgDgEIgDgBIAhAAIgCABIgEAEQgBAEAAAGIAAA3QAAAGABADQACAEACABIACABg");
	this.shape_3.setTransform(108.1,22.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFEC1").s().p("AggArIACgCQACgBABgDIACgJIAAg4IgCgIQAAgBAAgBQgBAAAAgBQAAAAgBgBQAAAAgBAAIgCgCIAfAAIgCACQgBAAAAAAQgBABAAAAQAAABgBAAQAAABAAABQgCADAAAFIAAATIALAAQAKAAAHADQAHAEADAEQADAGAAAHQAAAIgEAGQgDAHgHADQgHAEgKAAgAgIAfIAIAAQAEAAAEgCQADgCACgDQABgEAAgEQAAgHgDgEQgEgEgHgBIgIAAg");
	this.shape_4.setTransform(94.1,22.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFEC1").s().p("AgPArIADgBQAAgBAAAAQABAAAAgBQABAAAAgBQAAAAAAgBQACgDAAgHIAAg6IgQAAQgEAAgCACQgDABgCADIgCAGIAAgMIABgMIBIAAIADAYIgDgGIgFgEQgDgCgFAAIgOAAIAAA6QAAAGABAEIAEAEIACABg");
	this.shape_5.setTransform(84.8,22.6);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFEC1").s().p("AANArIABgBIACgCIABgDIgBgEIgBgFIgCgGIggAAIgCAIIgBAEIAAACIABAEIACACIACABIgdAAIACgBQACgBADgEIAFgLIAbhEIAOAAIAcBFIAGAKIAEAFIADABgAAIALIgKgeIgMAeIAWAAg");
	this.shape_6.setTransform(74.5,22.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFEC1").s().p("AAGArIADgBQACgBABgEQACgDgBgFIAAgVIgJADIgHABQgPAAgGgHQgIgGABgOIAAgOIgBgIIgDgEIgDgBIAfAAIgDABIgCAEQgBADAAAFIAAANQAAAJAEAEQAEADAFAAIAHAAIAGgCIAAgWIAAgLIgDgFIgDgCIAgAAIgCACIgEAEIgBAJIAAA0IABALQABAEACABIADACg");
	this.shape_7.setTransform(64,22.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFEC1").s().p("AAMArIACgBIACgCIACgDIgCgEIgCgFIgCgGIgfAAIgDAIIAAAEIAAACIAAAEIADACIACABIgeAAIADgBQACgBADgEIAFgLIAbhEIANAAIAdBFIAFAKIAFAFIADABgAAIALIgKgeIgMAeIAWAAg");
	this.shape_8.setTransform(53.6,22.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFEC1").s().p("AAMArIACgBQACgBABgDIABgKIAAgXIgjAAIAAAXQAAAHABADIAEAEIABABIggAAIADgBIADgEQABgDAAgHIAAg3IgBgKQgCgDgBgBIgDgBIAgAAIgBABIgEAEQgBADAAAHIAAAWIAjAAIAAgWQAAgHgBgDIgDgEIgCgBIAfAAIgCABIgCAEQgCADAAAHIAAA3QAAAGACAEIACAEIACABg");
	this.shape_9.setTransform(42.6,22.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(3));

	// Слой 3
	this.instance = new lib.Symbol22123222();
	this.instance.parent = this;
	this.instance.setTransform(89.7,21.1,0.905,1,0,0,0,89.1,21);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3));

	// Слой 1
	this.instance_1 = new lib.Символ21();
	this.instance_1.parent = this;
	this.instance_1.setTransform(89.7,21,0.926,1.093,0,0,0,87.2,17.5);
	this.instance_1.alpha = 0.27;
	this.instance_1.compositeOperation = "lighter";
	this.instance_1._off = true;
	new cjs.ButtonHelper(this.instance_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(1).to({alpha:0.672},0).wait(1));

	// Layer 3
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("rgba(255,255,255,0.008)").s().p("AshDLIAAmVIZDAAIAAGVg");
	this.shape_10.setTransform(89.6,21.2,1.003,0.959);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(9,0.1,161.1,41);


(lib.Символ17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.Символ19();
	this.instance.parent = this;
	this.instance.setTransform(85,96.4,0.296,0.296,0,0,0,363.6,363.6);
	this.instance.alpha = 0;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.36,scaleY:1.36,x:84.9,alpha:1},6).to({alpha:0},6).to({_off:true},1).wait(4));

	// Слой 1
	this.instance_1 = new lib.v2pngкопия();
	this.instance_1.parent = this;
	this.instance_1.setTransform(61,40,0.325,0.325);

	this.instance_2 = new lib.v3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-27,-25);

	this.instance_3 = new lib.v5();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-88,-98,1.543,1.543);

	this.instance_4 = new lib.v6();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-86,-109,1.6,1.6);

	this.instance_5 = new lib.v7();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-60,-29,1.82,1.82);

	this.instance_6 = new lib.v8();
	this.instance_6.parent = this;
	this.instance_6.setTransform(-28,-72,1.81,1.81);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1,p:{scaleX:0.325,scaleY:0.325,x:61,y:40}}]}).to({state:[{t:this.instance_1,p:{scaleX:0.742,scaleY:0.742,x:11,y:-3}}]},2).to({state:[{t:this.instance_2,p:{scaleX:1,scaleY:1,x:-27,y:-25}}]},2).to({state:[{t:this.instance_2,p:{scaleX:1.26,scaleY:1.26,x:-58,y:-52}}]},2).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.instance_4}]},2).to({state:[{t:this.instance_5}]},2).to({state:[{t:this.instance_6}]},2).to({state:[]},2).wait(1));

	// Слой 2
	this.instance_7 = new lib.Символ18();
	this.instance_7.parent = this;
	this.instance_7.setTransform(83.2,85.8,0.236,0.236,0,0,0,261.1,261.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({scaleX:1,scaleY:1,x:83.3,y:85.9},7).to({alpha:0},5).to({_off:true},4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-22.6,-11.2,215.1,215.1);


(lib.Символ12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ13();
	this.instance.parent = this;
	this.instance.setTransform(68,68,1,1,0,0,0,68,68);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.219},4).to({alpha:1},4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,136,136);


(lib.Символ9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*15);
	}
	this.frame_15 = function() {
		this.gotoAndPlay(2);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(15).call(this.frame_15).wait(1));

	// Слой 1
	this.instance = new lib.Символ10();
	this.instance.parent = this;
	this.instance.setTransform(0.4,4.1,1,0.434,0,0,0,0.4,9.3);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regY:9.2,scaleY:0.97,y:-1.3,alpha:0.48},5).to({regY:9,scaleY:0.98,y:-19.6,alpha:0},9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0.8,8.1);


(lib.Символ6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ11();
	this.instance.parent = this;
	this.instance.setTransform(21.7,21.7,1,1,0,0,0,21.7,21.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.559},4).to({alpha:1},4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,43.4,43.4);


(lib.Символ5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ4();
	this.instance.parent = this;
	this.instance.setTransform(24.6,47.3,1,1,0,0,0,20,33.4);
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.73},4).to({alpha:1},4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,44.7,80.7);


(lib.Символ3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Анимация1();
	this.instance.parent = this;
	this.instance.setTransform(40,40.8);
	this.instance.alpha = 0.328;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.129},4).to({alpha:0.328},4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,80.1,81.5);


(lib.Символ1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ2();
	this.instance.parent = this;
	this.instance.setTransform(166.5,213,1,1,0,0,0,166.5,213);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.109},5).to({alpha:1},5).to({alpha:0.629},15).to({alpha:1},14).to({alpha:0.281},8).to({alpha:0.109},8).to({alpha:1},6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,333,426);


(lib.Symbol9123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.Символ5();
	this.instance.parent = this;
	this.instance.setTransform(82.5,56.8,1,1,0,0,0,22.3,40.3);
	this.instance.alpha = 0.719;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 1
	this.instance_1 = new lib.telo1();
	this.instance_1.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,114,110);


(lib.Symbol8123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Символ3();
	this.instance.parent = this;
	this.instance.setTransform(44.7,61.4,1,1,0,0,0,40,40.8);
	this.instance.alpha = 0.809;
	this.instance.compositeOperation = "lighter";

	this.instance_1 = new lib.bomb();
	this.instance_1.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,88,108);


(lib.Symbol7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*120);
	}
	this.frame_125 = function() {
		this.gotoAndPlay(2);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(125).call(this.frame_125).wait(1));

	// Layer 1
	this.instance = new lib.Symbol6();
	this.instance.parent = this;
	this.instance.setTransform(226.1,46,1,1,0,0,0,226.1,46);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regY:46.1,scaleX:1,scaleY:1,rotation:14.3,y:-16.5,alpha:1},18).to({regY:46,scaleX:1,scaleY:1,rotation:30,x:226.2,y:-83.9,alpha:0},21).wait(86));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2.3,-3.3,4,11.8);


(lib.Символ7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.Символ9();
	this.instance.parent = this;
	this.instance.setTransform(12.6,11.5,1,0.6,150,0,0,0.2,9.3);

	this.instance_1 = new lib.Символ9();
	this.instance_1.parent = this;
	this.instance_1.setTransform(12.5,11.7,1,0.489,90,0,0,0.4,9.3);

	this.instance_2 = new lib.Символ9();
	this.instance_2.parent = this;
	this.instance_2.setTransform(12.7,11.6,1,0.681,-75,0,0,0.4,9.5);

	this.instance_3 = new lib.Символ9();
	this.instance_3.parent = this;
	this.instance_3.setTransform(12.6,11.7,1,0.677,15,0,0,0.4,9.4);

	this.instance_4 = new lib.Символ9();
	this.instance_4.parent = this;
	this.instance_4.setTransform(12.6,11.7,1,1,-135,0,0,0.3,9.3);

	this.instance_5 = new lib.Символ9();
	this.instance_5.parent = this;
	this.instance_5.setTransform(12.5,11.7,1,1,180,0,0,0.4,9.3);

	this.instance_6 = new lib.Символ9();
	this.instance_6.parent = this;
	this.instance_6.setTransform(12.6,11.6,1,1,-99,0,0,0.4,9.3);

	this.instance_7 = new lib.Символ9();
	this.instance_7.parent = this;
	this.instance_7.setTransform(12.6,11.7,1,1,30,0,0,0.4,9.3);

	this.instance_8 = new lib.Символ9();
	this.instance_8.parent = this;
	this.instance_8.setTransform(12.5,11.7,1,1,120,0,0,0.4,9.3);

	this.instance_9 = new lib.Символ9();
	this.instance_9.parent = this;
	this.instance_9.setTransform(12.5,11.7,1,1,-45,0,0,0.3,9.3);

	this.instance_10 = new lib.Символ9();
	this.instance_10.parent = this;
	this.instance_10.setTransform(12.6,11.7,1,1,60,0,0,0.4,9.3);

	this.instance_11 = new lib.Символ9();
	this.instance_11.parent = this;
	this.instance_11.setTransform(12.6,11.7,1,1,0,0,0,0.4,9.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_12 = new lib.Символ6();
	this.instance_12.parent = this;
	this.instance_12.setTransform(12.3,12.3,0.565,0.565,0,0,0,21.7,21.7);
	this.instance_12.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,24.5,24.5);


(lib.Symbol32123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.Символ7();
	this.instance.parent = this;
	this.instance.setTransform(122.3,28.5,1.763,1.763,0,0,0,12.2,12.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:96.7},112).wait(129));

	// Слой 3
	this.instance_1 = new lib.Символ12();
	this.instance_1.parent = this;
	this.instance_1.setTransform(75.3,96.4,0.963,1,0,0,0,68,68);
	this.instance_1.alpha = 0.359;
	this.instance_1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(241));

	// Layer 1
	this.instance_2 = new lib.BOOM();
	this.instance_2.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(241));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,217,169);


(lib.Symbol5123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Символ7();
	this.instance.parent = this;
	this.instance.setTransform(27.4,6.4,1,1,0,0,0,12.3,12.3);

	this.instance_1 = new lib.hand1();
	this.instance_1.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-5.9,47,65);


(lib.Symbol4123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.Symbol1();
	this.instance.parent = this;
	this.instance.setTransform(12.3,87.9,0.22,0.22,0,0,0,125.1,61.6);
	this.instance.alpha = 0;
	this.instance.compositeOperation = "lighter";
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({_off:false},0).to({x:9.7,y:94.4,alpha:1},38).to({x:7.1,y:98.3,alpha:0},36).to({_off:true},1).wait(70));

	// Layer 1
	this.instance_1 = new lib.Symbol1();
	this.instance_1.parent = this;
	this.instance_1.setTransform(43.4,101,0.251,0.251,0,0,0,125,61.5);
	this.instance_1.alpha = 0;
	this.instance_1.compositeOperation = "lighter";
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(19).to({_off:false},0).to({regX:125.1,regY:61.6,scaleX:0.58,scaleY:0.58,x:48.7,y:99.3,alpha:1},38).to({regX:125,regY:61.5,scaleX:0.3,scaleY:0.3,x:52.9,y:103.1,alpha:0},36).to({_off:true},1).wait(70));

	// hand2.png
	this.instance_2 = new lib.Symbol7123();
	this.instance_2.parent = this;
	this.instance_2.setTransform(90.7,116.8,0.519,0.894,0,-99.8,-93.1,68.8,10.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:10.9,scaleX:0.82,scaleY:0.96,skewX:-36.8,skewY:-34.3,x:89.8,y:119.3},15,cjs.Ease.get(0.8)).to({regX:69,regY:10.5,scaleX:1,scaleY:1,skewX:0,skewY:0,x:89,y:120.5},106).wait(43));

	// head.png
	this.instance_3 = new lib.Symbol6123();
	this.instance_3.parent = this;
	this.instance_3.setTransform(79.6,121.3,1,1,19.5,0,0,80.5,90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(9).to({rotation:0,x:79.5,y:112.5},112).wait(43));

	// telo1.png
	this.instance_4 = new lib.Symbol9123();
	this.instance_4.parent = this;
	this.instance_4.setTransform(102,141,1,0.891,0,0,0,57,55);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(9).to({scaleY:1,y:147},112).wait(43));

	// noga.png
	this.instance_5 = new lib.Symbol1012322();
	this.instance_5.parent = this;
	this.instance_5.setTransform(95,148,1,1,0,0,0,27,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({x:85,y:153},112).wait(43));

	// hand1.png
	this.instance_6 = new lib.Symbol5123();
	this.instance_6.parent = this;
	this.instance_6.setTransform(54.6,75.7,1,1,-15,0,0,38.5,60.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({regY:60.5,rotation:0,x:64.5,y:60.5},112).wait(43));

	// bomb.png
	this.instance_7 = new lib.Symbol8123();
	this.instance_7.parent = this;
	this.instance_7.setTransform(83.1,98.6,0.948,0.948,0,0,0,10.6,83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({rotation:-7.7,x:86.5,y:101.9},9).to({regX:10.5,scaleX:1,scaleY:1,rotation:0,x:92.5,y:98.5},112).wait(43));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-8.2,9.2,167.2,180.9);


// stage content:



(lib._300x600_LoL_Ziggs_001 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.pl.gotoAndPlay("s");
	}
	this.frame_156 = function() {
		this.pl.gotoAndPlay("s");
	}
	this.frame_312 = function() {
		this.pl.gotoAndPlay("s");
	}
	this.frame_468 = function() {
		this.pl.gotoAndPlay("s");
	}
	this.frame_624 = function() {
		this.pl.gotoAndPlay("s");
	}
	this.frame_792 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(156).call(this.frame_156).wait(156).call(this.frame_312).wait(156).call(this.frame_468).wait(156).call(this.frame_624).wait(168).call(this.frame_792).wait(1));

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#93743D").ss(2,1,1).p("EgYIgvZMAwRAAAMAAABezMgwRAAAg");
	this.shape.setTransform(150,300,0.971,0.989);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(793));

	// Слой 5
	this.instance = new lib.Символ14();
	this.instance.parent = this;
	this.instance.setTransform(31,17.7,1.212,1.21,0,0,0,16.5,7.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(793));

	// Слой 8
	this.instance_1 = new lib.Символ17("synched",0,false);
	this.instance_1.parent = this;
	this.instance_1.setTransform(5.2,371.3,1.379,1.379,0,0,0,94.5,86);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(130).to({_off:false},0).to({_off:true},17).wait(139).to({_off:false},0).to({_off:true},17).wait(139).to({_off:false},0).to({_off:true},17).wait(139).to({_off:false},0).to({_off:true},17).wait(139).to({_off:false},0).to({_off:true},17).wait(22));

	// Symbol 3
	this.instance_2 = new lib.Symbol32123();
	this.instance_2.parent = this;
	this.instance_2.setTransform(390.5,389.5,0.206,0.206,0,0,0,110.1,85.5);
	this.instance_2._off = true;

	this.instance_3 = new lib.Анимация6("synched",0);
	this.instance_3.parent = this;
	this.instance_3.setTransform(30,360.5,1.12,1.12);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10).to({_off:false},0).to({regX:110,scaleX:0.42,scaleY:0.42,x:147.5,y:308.9},18,cjs.Ease.get(-0.5)).to({regX:108.7,regY:85,scaleX:0.78,scaleY:0.78,x:30.2,y:360.9},102,cjs.Ease.get(0.8)).to({_off:true},1).wait(35).to({_off:false,regX:110.1,regY:85.5,scaleX:0.21,scaleY:0.21,x:390.5,y:389.5},0).to({regX:110,scaleX:0.42,scaleY:0.42,x:147.5,y:308.9},18,cjs.Ease.get(-0.5)).to({regX:108.7,regY:85,scaleX:0.78,scaleY:0.78,x:30.2,y:360.9},102,cjs.Ease.get(0.8)).to({_off:true},1).wait(35).to({_off:false,regX:110.1,regY:85.5,scaleX:0.21,scaleY:0.21,x:390.5,y:389.5},0).to({regX:110,scaleX:0.42,scaleY:0.42,x:147.5,y:308.9},18,cjs.Ease.get(-0.5)).to({regX:108.7,regY:85,scaleX:0.78,scaleY:0.78,x:30.2,y:360.9},102,cjs.Ease.get(0.8)).to({_off:true},1).wait(35).to({_off:false,regX:110.1,regY:85.5,scaleX:0.21,scaleY:0.21,x:390.5,y:389.5},0).to({regX:110,scaleX:0.42,scaleY:0.42,x:147.5,y:308.9},18,cjs.Ease.get(-0.5)).to({regX:108.7,regY:85,scaleX:0.78,scaleY:0.78,x:30.2,y:360.9},102,cjs.Ease.get(0.8)).to({_off:true},1).wait(35).to({_off:false,regX:110.1,regY:85.5,scaleX:0.21,scaleY:0.21,x:390.5,y:389.5},0).to({regX:110,scaleX:0.42,scaleY:0.42,x:147.5,y:308.9},18,cjs.Ease.get(-0.5)).to({regX:108.7,regY:85,scaleX:0.78,scaleY:0.78,x:30.2,y:360.9},102,cjs.Ease.get(0.8)).to({_off:true},1).wait(38));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(779).to({_off:false},0).to({alpha:1},13).wait(1));

	// Символ 20
	this.instance_4 = new lib.Символ20();
	this.instance_4.parent = this;
	this.instance_4.setTransform(150.1,546.3,1.25,1.25,0,0,0,89.2,21);
	new cjs.ButtonHelper(this.instance_4, 0, 1, 2);

	this.instance_5 = new lib.Символ20копия();
	this.instance_5.parent = this;
	this.instance_5.setTransform(150.1,546.3,1.25,1.25,0,0,0,89.2,21);
	new cjs.ButtonHelper(this.instance_5, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_4}]},156).to({state:[{t:this.instance_4}]},156).to({state:[{t:this.instance_4}]},156).to({state:[{t:this.instance_4}]},156).to({state:[{t:this.instance_5}]},155).wait(14));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(624).to({_off:true},155).wait(14));

	// Layer 2
	this.pl = new lib.Symbol2();
	this.pl.parent = this;
	this.pl.setTransform(120,442.5,1,1,0,0,0,120,91.5);

	this.timeline.addTween(cjs.Tween.get(this.pl).wait(793));

	// Слой 7
	this.instance_6 = new lib.Символ15();
	this.instance_6.parent = this;
	this.instance_6.setTransform(120,147.5,1,1,0,0,0,120,147.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({alpha:0},16).wait(125).to({alpha:1},14).wait(1).to({alpha:0},16).wait(125).to({alpha:1},14).wait(1).to({alpha:0},16).wait(125).to({alpha:1},14).wait(1).to({alpha:0},16).wait(125).to({alpha:1},14).wait(1).to({alpha:0},16).wait(125).to({alpha:1},14).to({alpha:0},13).wait(1));

	// Symbol 4
	this.instance_7 = new lib.Symbol4123("synched",0,false);
	this.instance_7.parent = this;
	this.instance_7.setTransform(402.2,413.6,0.591,0.591,0,0,0,89,101.2);
	this.instance_7._off = true;

	this.instance_8 = new lib.Symbol4123копия("synched",40,false);
	this.instance_8.parent = this;
	this.instance_8.setTransform(165.2,215.9,1.328,1.328,0,0,0,89.1,101.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_7}]},10).to({state:[{t:this.instance_7}]},18).to({state:[{t:this.instance_7}]},102).to({state:[{t:this.instance_7}]},17).to({state:[]},9).to({state:[{t:this.instance_7}]},10).to({state:[{t:this.instance_7}]},18).to({state:[{t:this.instance_7}]},102).to({state:[{t:this.instance_7}]},17).to({state:[]},9).to({state:[{t:this.instance_7}]},10).to({state:[{t:this.instance_7}]},18).to({state:[{t:this.instance_7}]},102).to({state:[{t:this.instance_7}]},17).to({state:[]},9).to({state:[{t:this.instance_7}]},10).to({state:[{t:this.instance_7}]},18).to({state:[{t:this.instance_7}]},102).to({state:[{t:this.instance_7}]},17).to({state:[]},9).to({state:[{t:this.instance_7}]},10).to({state:[{t:this.instance_7}]},18).to({state:[{t:this.instance_7}]},102).to({state:[{t:this.instance_7}]},17).to({state:[{t:this.instance_8}]},8).wait(14));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10).to({_off:false},0).to({regX:89.2,scaleX:1.09,scaleY:1.09,x:190,y:234.2,startPosition:19},18,cjs.Ease.get(-0.5)).to({regX:89,regY:101.1,scaleX:1.12,scaleY:1.12,x:125.1,y:186,startPosition:121},102,cjs.Ease.get(0.5)).to({regX:88.9,regY:101,scaleX:1.49,scaleY:1.49,x:-116.2,y:48.2,startPosition:131},17,cjs.Ease.get(-0.8)).to({_off:true},9).wait(10).to({_off:false,regX:89,regY:101.2,scaleX:0.59,scaleY:0.59,x:402.2,y:413.6,startPosition:0},0).to({regX:89.2,scaleX:1.09,scaleY:1.09,x:190,y:234.2,startPosition:19},18,cjs.Ease.get(-0.5)).to({regX:89,regY:101.1,scaleX:1.12,scaleY:1.12,x:125.1,y:186,startPosition:121},102,cjs.Ease.get(0.5)).to({regX:88.9,regY:101,scaleX:1.49,scaleY:1.49,x:-116.2,y:48.2,startPosition:131},17,cjs.Ease.get(-0.8)).to({_off:true},9).wait(10).to({_off:false,regX:89,regY:101.2,scaleX:0.59,scaleY:0.59,x:402.2,y:413.6,startPosition:0},0).to({regX:89.2,scaleX:1.09,scaleY:1.09,x:190,y:234.2,startPosition:19},18,cjs.Ease.get(-0.5)).to({regX:89,regY:101.1,scaleX:1.12,scaleY:1.12,x:125.1,y:186,startPosition:121},102,cjs.Ease.get(0.5)).to({regX:88.9,regY:101,scaleX:1.49,scaleY:1.49,x:-116.2,y:48.2,startPosition:131},17,cjs.Ease.get(-0.8)).to({_off:true},9).wait(10).to({_off:false,regX:89,regY:101.2,scaleX:0.59,scaleY:0.59,x:402.2,y:413.6,startPosition:0},0).to({regX:89.2,scaleX:1.09,scaleY:1.09,x:190,y:234.2,startPosition:19},18,cjs.Ease.get(-0.5)).to({regX:89,regY:101.1,scaleX:1.12,scaleY:1.12,x:125.1,y:186,startPosition:121},102,cjs.Ease.get(0.5)).to({regX:88.9,regY:101,scaleX:1.49,scaleY:1.49,x:-116.2,y:48.2,startPosition:131},17,cjs.Ease.get(-0.8)).to({_off:true},9).wait(10).to({_off:false,regX:89,regY:101.2,scaleX:0.59,scaleY:0.59,x:402.2,y:413.6,startPosition:0},0).to({regX:89.2,scaleX:1.09,scaleY:1.09,x:190,y:234.2,startPosition:19},18,cjs.Ease.get(-0.5)).to({regX:89,regY:101.1,scaleX:1.12,scaleY:1.12,x:125.1,y:186,startPosition:121},102,cjs.Ease.get(0.5)).to({regX:88.9,regY:101,scaleX:1.49,scaleY:1.49,x:-116.2,y:48.2,startPosition:131},17,cjs.Ease.get(-0.8)).to({_off:true},8).wait(14));

	// Слой 2
	this.instance_9 = new lib.Symbol7();
	this.instance_9.parent = this;
	this.instance_9.setTransform(130.2,316.5,0.435,1,-30);

	this.instance_10 = new lib.Symbol7();
	this.instance_10.parent = this;
	this.instance_10.setTransform(102.2,332.5,0.435,1,-30);

	this.instance_11 = new lib.Symbol7();
	this.instance_11.parent = this;
	this.instance_11.setTransform(102.2,309.5,0.435,1,-30);

	this.instance_12 = new lib.Symbol7();
	this.instance_12.parent = this;
	this.instance_12.setTransform(147.2,309.5,0.435,1,-30);

	this.instance_13 = new lib.Symbol7();
	this.instance_13.parent = this;
	this.instance_13.setTransform(239.2,256.5,0.435,1,-30);

	this.instance_14 = new lib.Symbol7();
	this.instance_14.parent = this;
	this.instance_14.setTransform(220.2,272.5,0.435,1,-30);

	this.instance_15 = new lib.Symbol7();
	this.instance_15.parent = this;
	this.instance_15.setTransform(190.2,298.5,0.435,1,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]},10).to({state:[]},146).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]},10).to({state:[]},146).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]},10).to({state:[]},146).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]},10).to({state:[]},146).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]},10).to({state:[]},145).wait(14));

	// Слой 1
	this.instance_16 = new lib.Symbol4();
	this.instance_16.parent = this;
	this.instance_16.setTransform(213.5,187.4,0.612,0.621,-32.7,0,0,0,0.2);

	this.instance_17 = new lib.Symbol4();
	this.instance_17.parent = this;
	this.instance_17.setTransform(199,226.4,0.612,0.621,-47.7,0,0,0,0.1);

	this.instance_18 = new lib.Symbol4();
	this.instance_18.parent = this;
	this.instance_18.setTransform(166.8,203.1,0.612,0.621,-29.7,0,0,0,0.3);

	this.instance_19 = new lib.Symbol4();
	this.instance_19.parent = this;
	this.instance_19.setTransform(182.2,214.4,0.732,0.742,-39.5,0,0,0.1,0.1);

	this.instance_20 = new lib.Symbol4();
	this.instance_20.parent = this;
	this.instance_20.setTransform(94.1,242.9,0.612,0.621,-62.7,0,0,0,0.2);

	this.instance_21 = new lib.Symbol4();
	this.instance_21.parent = this;
	this.instance_21.setTransform(137.3,227.3,0.612,0.621,-47.7);

	this.instance_22 = new lib.Symbol4();
	this.instance_22.parent = this;
	this.instance_22.setTransform(120.6,233.9,0.612,0.621,-52.5,0,0,0,0.1);

	this.instance_23 = new lib.Symbol4();
	this.instance_23.parent = this;
	this.instance_23.setTransform(280.7,223.3,0.825,0.837,-32.7,0,0,0,0.1);

	this.instance_24 = new lib.Symbol4();
	this.instance_24.parent = this;
	this.instance_24.setTransform(287.4,275.9,0.825,0.837,-47.7);

	this.instance_25 = new lib.Symbol4();
	this.instance_25.parent = this;
	this.instance_25.setTransform(244.1,244.5,0.825,0.837,-29.7,0,0,0.1,0.3);

	this.instance_26 = new lib.Symbol4();
	this.instance_26.parent = this;
	this.instance_26.setTransform(234.2,281.1,0.986,1,-39.5,0,0,0.1,0.1);

	this.instance_27 = new lib.Symbol4();
	this.instance_27.parent = this;
	this.instance_27.setTransform(196.4,298.5,0.825,0.837,-62.7,0,0,0,0.1);

	this.instance_28 = new lib.Symbol4();
	this.instance_28.parent = this;
	this.instance_28.setTransform(204.5,277.2,0.825,0.837,-47.7,0,0,0.1,0.1);

	this.instance_29 = new lib.Symbol4();
	this.instance_29.parent = this;
	this.instance_29.setTransform(181.9,286.1,0.825,0.837,-52.5,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]},10).to({state:[]},146).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]},10).to({state:[]},146).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]},10).to({state:[]},146).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]},10).to({state:[]},146).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]},10).to({state:[]},145).wait(14));

	// Слой 3
	this.instance_30 = new lib.Symbol8123123();
	this.instance_30.parent = this;
	this.instance_30.setTransform(247.2,304.6,3.104,1.413,-37.3,0,0,-245.8,13.3);
	this.instance_30.alpha = 0.301;

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(624).to({_off:true},155).wait(14));

	// Слой 4
	this.instance_31 = new lib.Символ1();
	this.instance_31.parent = this;
	this.instance_31.setTransform(162.3,199.1,1.538,1.354,-125.5,0,0,166.3,213);
	this.instance_31.alpha = 0.391;
	this.instance_31.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(624).to({_off:true},155).wait(14));

	// Symbol 1
	this.instance_32 = new lib.Symbol112();
	this.instance_32.parent = this;
	this.instance_32.setTransform(168.9,221.9,1.566,1.566,0,0,0,129.8,150.3);

	this.instance_33 = new lib.Symbol11123();
	this.instance_33.parent = this;
	this.instance_33.setTransform(162.9,219.1,1.566,1.566,0,0,0,130,150.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_32}]}).to({state:[{t:this.instance_32}]},156).to({state:[{t:this.instance_32}]},156).to({state:[{t:this.instance_32}]},156).to({state:[{t:this.instance_32}]},156).to({state:[{t:this.instance_33}]},155).wait(14));
	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(624).to({_off:true},155).wait(14));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-71.4,122.8,767.1,778.2);

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;
