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
		{src:"images/bg.jpg", id:"bg"},
		{src:"images/300x600_LoL_Quinn_001_atlas_P_.png", id:"300x600_LoL_Quinn_001_atlas_P_"}
	]
};



lib.ssMetadata = [
		{name:"300x600_LoL_Quinn_001_atlas_P_", frames: [[362,549,115,190],[0,313,285,264],[135,912,47,46],[213,846,17,29],[187,877,14,28],[135,846,50,64],[184,912,27,41],[135,963,101,46],[0,0,300,311],[0,579,233,265],[0,846,133,121],[235,579,125,382],[287,409,178,138],[302,0,200,407]]}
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



(lib.bg = function() {
	this.initialize(img.bg);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,434);


(lib.bird = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.h1 = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.p1 = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.p2 = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.p3 = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.p4 = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.p5 = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.plash = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.plashka = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.telo = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.w2_1 = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.w2_2_s = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.w_1_2 = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.w_1_s = function() {
	this.spriteSheet = ss["300x600_LoL_Quinn_001_atlas_P_"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.txt_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F9C7").s().p("AggAmIABgSQAEAIAIAAQAGAAAGgJIAAgBIgXgsQgGgMgGgCIAhAAQgFACAAAEQAAACADAEIANAcIAPgcIACgGQAAgDgEgDIAcAAQgFABgGANIgaAvQgJAUgQAAQgHAAgGgDg");
	this.shape.setTransform(105.6,0,3,3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F9C7").s().p("AgdAoQAGgBAAgNIAAgyQAAgIgDgEQgCgCgCAAIAjAAQAMAAAHAHQAHAHAAAKQAAALgIAGQgIAHgNAAQgFAAgEgCIAAASQAAAKAHAEgAgHgBIAHABQAOAAAAgNQAAgHgEgDQgEgFgGAAIgHAAg");
	this.shape_1.setTransform(81.9,-0.3,3,3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3F9C7").s().p("AgZAoQAHgCAAgMIAAg0QAAgKgIgCIA1AAIAAAUQgEgJgLgBIgNAAIAAA2QAAAMAEACg");
	this.shape_2.setTransform(62.3,-0.3,3,3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F9C7").s().p("AALAoQAGgCAAgMIAAglIghAoQAAAIAGADIgdAAQAGgDAAgLIAAgzQAAgMgGgBIAdAAQAAAAgBAAQAAAAAAAAQgBAAAAABQgBAAAAABQgDADAAAIIAAAlIAhgoQAAgIgGgCIAdAAQAAAAgBAAQAAAAAAAAQgBAAAAABQgBAAAAABQgDADAAAIIAAAzQAAAMAGACg");
	this.shape_3.setTransform(39.9,-0.3,3,3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F3F9C7").s().p("AgeAoQAHgCAAgNIAAgzQAAgKgGgCIAdAAQgHABAAALIAAARIAKAAQAOABAHAGQAHAFAAAKQAAAMgIAHQgIAHgNABgAgHAdIAHAAQANAAAAgPQAAgNgNAAIgHAAg");
	this.shape_4.setTransform(8.3,-0.3,3,3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F3F9C7").s().p("AgNAoQAGgDAAgLIAAg2IgPAAQgFAAgDAEIgEAHIABgVIBDAAIACAVQgFgLgKAAIgMAAIAAA2QAAALAFADg");
	this.shape_5.setTransform(-13.8,-0.3,3,3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F3F9C7").s().p("AALAoQAFgCAAgFIgEgMIgdAAIgDAHIgBAFQAAAEAFADIgbAAQAHgDAFgNIAZg+IAMAAIAaA+QAFAMAHAEgAgNAKIAUAAIgJgcg");
	this.shape_6.setTransform(-33.9,-0.3,3,3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F3F9C7").s().p("AAFAoQAIgCAAgMIAAgTQgJAEgHAAQgaAAAAgZIAAgNQAAgJgGgCIAdAAQgGACAAAJIAAANQAAAOAMAAQAFAAAIgCIAAgUQAAgPgHgBIAdAAQgFABAAAMIAAAwQAAAPAFACg");
	this.shape_7.setTransform(-59.3,-0.3,3,3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F9C7").s().p("AALAoQAFgCAAgFIgFgMIgcAAIgEAMQAAAEAFADIgbAAQAHgDAEgNIAZg+IANAAIAbA+QAEANAHADgAgNAKIAVAAIgKgcg");
	this.shape_8.setTransform(-79.4,-0.3,3,3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3F9C7").s().p("AAKAoQAHgDAAgLIAAgVIghAAIAAAVQAAALAGADIgdAAQAGgCAAgMIAAgzQAAgIgDgDQAAgBgBAAQAAgBgBAAQAAAAAAAAQgBAAAAAAIAdAAQAAAAgBAAQAAAAAAAAQgBAAAAABQAAAAgBABQgDADAAAIIAAAVIAhAAIAAgVQAAgNgGAAIAdAAQgGAAAAANIAAAzQAAALAGADg");
	this.shape_9.setTransform(-106.2,-0.3,3,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-118.4,-12.3,236.9,24.8);


(lib.txt_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F9C7").s().p("AALAzQAGgCAAgMIAAglIghAoQAAAJAHACIgeAAQAHgCgBgMIAAgyQABgKgHgEIAeAAQgHAAAAAOIAAAkIAhgnQAAgIgGgDIAdAAQAAAAgBAAQAAAAgBABQAAAAgBAAQAAABgBAAQgCAEAAAIIAAAyQAAALAGADgAgSgvIALgDQABALAGAAQAHAAABgLIALADQgCAOgRAAQgQAAgCgOg");
	this.shape.setTransform(139.8,-0.3,3,3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F9C7").s().p("AgcAdQgLgLAAgRQAAgQAMgNQAMgMAQAAQASAAAKAMQALALAAARQAAAQgLANQgMAMgRAAQgSAAgKgMgAgPgVQgGAIAAAMQAAANAGAIQAHAJAJAAQAJAAAGgHQAGgIAAgMQAAgMgGgJQgHgJgJAAQgKAAgFAHg");
	this.shape_1.setTransform(113,3,3,3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3F9C7").s().p("AgeAnQAGgBAAgMIAAg0QABgLgHgBIA4AAIAAAVQgDgLgLABIgUAAIAAAUIAMAAQAOAAAHAHQAHAEAAAKQAAAKgIAIQgIAIgNgBgAgIAcIAIAAQAOAAAAgNQAAgOgOAAIgIAAg");
	this.shape_2.setTransform(88.5,3.1,3,3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F9C7").s().p("AgfAnQAGgBAAgMIAAgzQAAgHgDgEQAAgBgBAAQAAgBgBAAQAAAAgBAAQAAAAgBAAIAnAAQALAAAGAFQAGAGgBAIQAAAGgDAFQgEAFgHADQAJAAAEAFQAFAGAAAHQAAAIgGAHQgHAGgLAAgAgIAcIAKAAQANABAAgMQAAgOgOAAIgJAAgAgIgFIAIAAQALAAAAgMQAAgKgLAAIgIAAg");
	this.shape_3.setTransform(58.5,3.1,3,3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F3F9C7").s().p("AgeAnQAGgBAAgMIAAg0QAAgLgGgBIAdAAQgGABAAALIAAASIAJAAQAOgBAIAIQAHAEAAALQAAALgIAHQgIAIgNgBgAgHAcIAHAAQANABAAgOQAAgOgNgBIgHAAg");
	this.shape_4.setTransform(29,3.1,3,3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F3F9C7").s().p("AgOAnQAHgDAAgKIAAg1IgPAAQgFAAgEACIgDAIIABgVIBDAAIACAVIgFgIQgEgCgHAAIgMAAIAAA1QAAAKAGADg");
	this.shape_5.setTransform(6.9,3.1,3,3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F3F9C7").s().p("AALAnQAGgCAAgLIAAglIghAnQAAAKAGABIgdAAQAGgDAAgKIAAgzQAAgLgGgCIAdAAQAAAAgBAAQAAAAAAAAQgBAAAAABQgBAAAAABQgDAEAAAHIAAAkIAhgmQAAgKgGgBIAdAAQgGAAAAANIAAAzQAAALAGACg");
	this.shape_6.setTransform(-18.3,3.1,3,3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F3F9C7").s().p("AAKAnQAFgCAAgLIAAg1IgdAAIAAA1QgBALAGACIgdAAQAGgCABgLIAAgzQAAgLgHgCIBNAAQgGADAAAKIAAAzQAAALAGACg");
	this.shape_7.setTransform(-44.6,3.1,3,3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F9C7").s().p("AgfAmIABgSQAEAIAHAAQAGAAAGgJIABgBIgYgsQgGgNgGgBIAhAAQgEACAAAEIACAGIAOAcIAPgcIABgGQABgDgFgDIAbAAQgDACgHAMIgaAvQgIAUgRAAQgHAAgFgDg");
	this.shape_8.setTransform(-70.5,3.5,3,3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3F9C7").s().p("AgNAnQAFgDABgKIAAg1IgPAAQgGAAgDACIgDAIIACgVIBBAAIADAVIgFgIQgEgCgGAAIgNAAIAAA1QAAALAGACg");
	this.shape_9.setTransform(-95.3,3.1,3,3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F3F9C7").s().p("AgWAdQgKgLAAgRQAAgQALgMQAMgNATAAQALAAAKAFIAAAXQgGgQgRAAQgIAAgHAIQgHAJAAALQAAAMAHAIQAHAJAJAAQAOAAAKgNIAAAOQgKALgQAAQgSAAgLgMg");
	this.shape_10.setTransform(-118.5,3,3,3);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F3F9C7").s().p("AgfAnQAGgCAAgLIAAgzQAAgHgDgEQAAgBgBAAQAAgBgBAAQAAAAgBAAQAAAAgBAAIAmAAQALAAAHAFQAGAGAAAIQAAAGgFAFQgEAFgGADQAIAAAGAFQAEAGAAAHQAAAIgGAHQgHAGgLAAgAgIAcIAKAAQANABAAgMQAAgOgOAAIgJAAgAgIgFIAIAAQAMAAAAgMQAAgKgMAAIgIAAg");
	this.shape_11.setTransform(-141.8,3.1,3,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-151.8,-15.8,303.8,31.7);


(lib.txt_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F9C7").s().p("AgNAnQAGgDAAgKIAAg1IgPAAQgFAAgDACIgEAIIABgVIBDAAIABAVQgEgKgKAAIgNAAIAAA1QAAAKAGADg");
	this.shape.setTransform(145.1,0.1,3,3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F9C7").s().p("AALAnQAGgBAAgMIAAgVIghAAIAAAVQAAAKAHADIgeAAQAGgDAAgKIAAgzQAAgHgDgEQAAgBgBAAQAAgBAAAAQgBAAAAAAQgBAAAAAAIAeAAQgHAAAAANIAAAUIAhAAIAAgUQAAgNgGAAIAdAAQgGAAAAANIAAAzQAAAKAGADg");
	this.shape_1.setTransform(120,0.1,3,3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3F9C7").s().p("AgbAnQAGgDAAgLIAAgyQAAgHgDgEQgCgCgCAAIA0AAIAAAVQgEgKgKAAIgOAAIAAAWIAMAAQAFAAAEgDIAAARQAAgEgJAAIgMAAIAAAXIAPAAQAHABAEgDQAEgCADgHIgDAWg");
	this.shape_2.setTransform(96.9,0.1,3,3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F9C7").s().p("AALAnQAGgCAAgLIAAglIggAnQAAAKAFABIgdAAQAGgCAAgLIAAgzQAAgKgGgDIAdAAQgFAAAAANIAAAkIAggmQAAgJgGgCIAdAAQAAAAgBAAQAAAAgBAAQAAAAgBABQAAAAAAABQgDAEAAAHIAAAzQAAAKAGADg");
	this.shape_3.setTransform(73.6,0.1,3,3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F3F9C7").s().p("AALAnIACgBQACgBAAgDIgCgHIgPgoIgPApIgCAGQAAADAFACIgbAAQAFgBAFgOIAag+IAKAAIAaA/QAFALAGADg");
	this.shape_4.setTransform(47.2,0.1,3,3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F3F9C7").s().p("AANAnIgcglIAAAYQABAKAFADIgdAAQAGgDAAgKIAAgzQAAgHgDgEQAAgBgBAAQAAgBgBAAQAAAAgBAAQAAAAAAAAIAdAAQgFAAgBANIAAAWIASgWQAGgGAAgEQAAgBAAgBQAAAAAAgBQgBAAAAAAQgBAAAAAAIAfAAQgIABgLAMIgTAWIAXAcQAIAKAJAEg");
	this.shape_5.setTransform(22.8,0.1,3,3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F3F9C7").s().p("AgeAnQAHgBAAgMIAAgzQAAgMgGgBIAdAAQgHABAAAMIAAARIAKAAQAOgBAHAIQAHAEAAALQAAALgIAHQgIAIgNgBgAgHAcIAHAAQANABAAgOQAAgOgNgBIgHAAg");
	this.shape_6.setTransform(-8.7,0.1,3,3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F3F9C7").s().p("AgNAnQAGgDAAgKIAAg1IgPAAQgFAAgDACIgEAIIACgVIBCAAIACAVQgFgKgKAAIgMAAIAAA1QAAAKAFADg");
	this.shape_7.setTransform(-30.8,0.1,3,3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F9C7").s().p("AALAnQAFgCAAgDIgEgOIgdAAIgDAIIgBAFQAAAEAFACIgbAAQAHgDAFgMIAZg+IAMAAIAaA/QAFALAHADgAgNAKIAUAAIgJgbg");
	this.shape_8.setTransform(-50.8,0.1,3,3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3F9C7").s().p("AAFAnQAIgBAAgMIAAgTQgJAEgHgBQgaABAAgZIAAgMQAAgLgGgBIAdAAQgGABAAALIAAALQAAAPAMAAQAFAAAIgBIAAgVQAAgPgHgBIAdAAQgFACAAALIAAAwQAAAPAFABg");
	this.shape_9.setTransform(-76.2,0.1,3,3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F3F9C7").s().p("AALAnQAFgCAAgDIgFgOIgcAAIgEANQAAAEAFACIgbAAQAHgDAEgMIAZg+IANAAIAbA/QAEAMAHACgAgNAKIAVAAIgKgbg");
	this.shape_10.setTransform(-96.3,0.1,3,3);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F3F9C7").s().p("AANAnIgcglIAAAYQAAAKAHADIgeAAQAGgDAAgKIAAgzQAAgHgDgEQAAgBgBAAQAAgBAAAAQgBAAAAAAQgBAAAAAAIAdAAQgGAAAAANIAAAWIASgWQAHgGAAgEQAAgBAAgBQgBAAAAgBQAAAAgBAAQAAAAgBAAIAfAAQgGAAgNANIgTAWIAXAcQAIAKAIAEg");
	this.shape_11.setTransform(-121.2,0.1,3,3);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F3F9C7").s().p("AgWAdQgKgLAAgRQAAgPALgNQAMgNATAAQANAAAIAFIAAAXQgGgQgQAAQgJAAgHAIQgHAJAAALQAAAMAHAIQAHAJAJAAQAOAAAKgNIAAAOQgKALgQAAQgSAAgLgMg");
	this.shape_12.setTransform(-145.8,0,3,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-155.7,-12.5,311.6,25.1);


(lib.txt_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3F9C7").s().p("AAFAnQAHgBAAgMIAAgSIgCAAQgHAAgDAIIgLAXIgXAAQAGgBAEgIIAJgQQADgGAFgDQgTgDAAgQQAAgLAGgGQAJgIAMAAIAjAAQgIADAAAMIAAAyQAAALAGACgAgGgXQgEADAAAGQAAAFAEAEQAEAEAFAAIAJAAIAAgbIgJAAQgFABgEAEg");
	this.shape.setTransform(192.6,0.1,3,3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3F9C7").s().p("AgWAdQgKgLAAgRQAAgQALgMQAMgNATAAQALAAAKAFIAAAXQgGgQgQAAQgJAAgHAIQgHAJAAALQAAAMAHAIQAHAJAJAAQAOAAAKgNIAAAOQgKALgQAAQgSAAgLgMg");
	this.shape_1.setTransform(170.2,0,3,3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F3F9C7").s().p("AgeAnQAGgCAAgLIAAgzQAAgMgGgCIAdAAQgGACAAAMIAAARIAJAAQAOAAAIAGQAHAFAAAKQAAAMgIAHQgIAHgNAAgAgHAdIAHAAQANgBAAgOQAAgOgNABIgHAAg");
	this.shape_2.setTransform(148.1,0.1,3,3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F9C7").s().p("AgOAnQAHgCAAgLIAAg2IgPAAQgGABgDADIgEAHIACgWIBDAAIACAWIgFgHQgEgDgHgBIgMAAIAAA2QAAALAGACg");
	this.shape_3.setTransform(126,0.1,3,3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F3F9C7").s().p("AAMAnQAEgBAAgFIgEgNIgdAAIgEANQAAAEAFACIgbAAQAGgBAGgOIAZg/IAMAAIAaA/QAFAMAHADgAgNAKIAVAAIgKgbg");
	this.shape_4.setTransform(105.8,0.1,3,3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F3F9C7").s().p("AgfAnQAGgDAAgKIAAgyQAAgOgHgBIAnAAQALAAAGAHQAFAFAAAIQAAAPgOADQAJABAFAFQAEAGAAAHQAAAJgGAFQgHAIgLgBgAgIAdIAKAAQANgBAAgLQAAgNgOgBIgJAAgAgIgFIAJAAQAKAAAAgMQAAgLgLAAIgIAAg");
	this.shape_5.setTransform(80.7,0.1,3,3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F3F9C7").s().p("AgcAdQgLgLAAgRQAAgRAMgMQAMgMAQAAQASAAALAMQAKALAAARQAAAQgLANQgMAMgRAAQgRAAgLgMgAgPgVQgGAIAAAMQAAANAGAIQAHAJAJAAQAJAAAGgHQAGgIAAgMQAAgMgGgJQgGgJgKAAQgJAAgGAHg");
	this.shape_6.setTransform(55.9,0,3,3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F3F9C7").s().p("AgdAnQAGAAAAgNIAAgyQAAgIgDgEQAAgBgBAAQAAgBgBAAQAAAAgBAAQAAAAgBgBIAiAAQANAAAHAIQAHAHAAAKQAAALgIAGQgHAHgOAAIgJgBIAAARQAAAKAHADgAgHgBIAHABQANAAAAgNQAAgPgNAAIgHAAg");
	this.shape_7.setTransform(32,0.1,3,3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F9C7").s().p("AALAnQAGgBAAgMIAAglIghAoQAAAJAGABIgdAAQAGgCAAgLIAAgzQAAgMgGgCIAdAAQAAABgBAAQAAAAAAAAQgBAAAAABQgBAAAAABQgDAEAAAHIAAAlIAhgoQAAgIgGgDIAdAAQgGABAAANIAAAzQAAAMAGABg");
	this.shape_8.setTransform(7.9,0.1,3,3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3F9C7").s().p("AgdAnQAGAAAAgNIAAgyQAAgIgDgEQgCgCgCgBIAjAAQAMAAAHAIQAHAHAAAKQAAALgIAGQgIAHgNAAQgFAAgEgBIAAARQAAAKAHADgAgHgBIAHABQAOAAAAgNQAAgGgEgEQgEgEgGgBIgHAAg");
	this.shape_9.setTransform(-15.8,0.1,3,3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F3F9C7").s().p("AgNAnQAGgCAAgLIAAg2IgPAAQgHAAgFALIACgWIBCAAIACAWQgFgLgKAAIgMAAIAAA2QAAALAFACg");
	this.shape_10.setTransform(-38.2,0.1,3,3);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F3F9C7").s().p("AgWAdQgKgLAAgRQAAgQALgMQAMgNATAAQALAAAKAFIAAAXQgGgQgQAAQgJAAgHAIQgHAJAAALQAAAMAHAIQAHAJAJAAQAOAAAKgNIAAAOQgKALgQAAQgSAAgLgMg");
	this.shape_11.setTransform(-61.4,0,3,3);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F3F9C7").s().p("AALAnQAGgCAAgLIAAglIghAoQABAIAFACIgdAAQAGgBAAgMIAAgzQAAgLgGgDIAeAAQgHABAAANIAAAlIAhgoQAAgIgGgDIAdAAQAAABgBAAQAAAAgBAAQAAAAgBABQAAAAAAABQgDAEAAAHIAAAzQAAALAGACg");
	this.shape_12.setTransform(-86.2,0.1,3,3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F3F9C7").s().p("AgZAnQAHgBAAgMIAAgzQAAgLgIgDIA1AAIAAAWQgEgLgLAAIgNAAIAAA3QAAAKAEACg");
	this.shape_13.setTransform(-108.5,0.1,3,3);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F3F9C7").s().p("AgbAnQAGgCAAgMIAAgyQAAgHgDgEQgCgCgCgBIA0AAIAAAWQgDgLgMAAIgMAAIAAAXIAKAAQAKAAAAgDIAAARQAAgFgKAAIgKAAIAAAZIANAAQAIgBAFgCQADgCAEgHIgFAWg");
	this.shape_14.setTransform(-127.2,0.1,3,3);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F3F9C7").s().p("AgdAnQAGAAAAgNIAAgyQAAgOgHgBIAjAAQAMAAAHAIQAHAHAAAKQAAALgIAGQgIAHgNAAQgFAAgEgBIAAARQAAALAHACgAgHgBIAHABQANAAAAgNQAAgPgNAAIgHAAg");
	this.shape_15.setTransform(-147.6,0.1,3,3);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F3F9C7").s().p("AALAnQAFgBAAgFIgFgNIgcAAIgDAIIgBAFQAAAEAFACIgbAAQAHgCAFgNIAZg/IAMAAIAaA/QAFAMAHADgAgNAKIAUAAIgJgbg");
	this.shape_16.setTransform(-171.7,0.1,3,3);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#F3F9C7").s().p("AgbAjIAAgVQAHAPASAAQANAAAAgLQAAgNgYAAIAAgJIAIAAQAOAAAAgNQAAgLgLAAQgQAAgGAQIAAgXQALgFANAAQALAAAHAFQAIAFAAAKQAAAQgRAEQATACAAAQQAAAKgJAHQgIAGgMAAQgRAAgJgGg");
	this.shape_17.setTransform(-194.9,0,3,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-203.4,-12.5,406.8,25.1);


(lib.Symbol333 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(153,102,0,0)","rgba(255,204,0,0.71)","rgba(255,255,255,0)"],[0,0.486,1],-94.2,0,94.3,0).s().p("AutMuIAA5cIdbAAIAAZcg");
	this.shape.setTransform(94.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,188.5,163);


(lib.Symbol26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FCC5C5").s().p("AgBACIgCgCQADgCACABIACABQAAAAAAAAQAAABgBAAQAAABgBAAQgBAAgBAAg");
	this.shape.setTransform(0.5,0.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0.9,0.6);


(lib.Symbol25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFB6B6").s().p("AgDAAIgBgDQAAgDAEABQACAAADACQgCADAAADQgBADgCAAQgCAAgBgGg");
	this.shape.setTransform(0.6,0.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1.2,1.4);


(lib.shape_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EAhDAMMQEbj5EMlOIAAGBQhiBnhkBfgAIdMMQD2h9D2jEQJmnoDOruIMtAAIAANxQkzGJlXEdgACfMMQD2j7CoksQA/hyAshqIAghRQBCi2AjlfIAMiuIIeAAQg3GiitEnQjJFTnNFSQiDBfh2BKgAuZMMQg6gcguggQA3grBAhBQCAiAAvhrIBHAPQBcAOBiABQE7AFENh7QEOh5CXhqIBhhRIgwBeQg+B4hJB1QizEdi7C3gEgnAAMMQg0gugvgrIhGhHQD4mhGHkqQB6hfB6hHIBig1ICjCnQgbEtBYDYQAcBECCDFQApA/CKBSg");

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFA528","#FFFB46","#FFFB46","#FC7413"],[0,0.282,0.663,1],-290.3,0,290.3,0).s().p("EgxQANEIH16HMBasAAAIn1aHg");
	this.shape.setTransform(9.8,5.7);

	this.shape.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-266.6,-78,533.3,156);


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


(lib.Символ14213123 = function(mode,startPosition,loop) {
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


(lib.Символ27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.p2();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,17,29);


(lib.Символ26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.p3();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,14,28);


(lib.Символ25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.p1();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,47,46);


(lib.Символ24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.p5();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,27,41);


(lib.Символ23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.p4();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,50,64);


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


(lib.Символ15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFEFE0","rgba(255,255,255,0)"],[0,1],0,0,0,0,0,10.5).s().p("AhIBJQgfgfAAgqQAAgqAfgeQAegfAqAAQAqAAAfAfQAeAeAAAqQAAAqgeAfQgfAegqAAQgqAAgegeg");
	this.shape.setTransform(10.4,10.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,20.8,20.8);


(lib.Символ13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.plash();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,101,46);


(lib.Символ11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,227,219,0)","rgba(255,227,219,0.259)","rgba(250,213,213,0)"],[0,0.122,1],0,-33,0,33).s().p("A8+FeIAAq7MA59AAAIAAK7g");
	this.shape.setTransform(185.6,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,371.1,70);


(lib.Символ7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.w_1_2();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,178,138);


(lib.Символ6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.w2_1();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,133,121);


(lib.Символ5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.w2_2_s();
	this.instance.parent = this;
	this.instance.setTransform(61,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,186,382);


(lib.Символ4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bird();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,115,190);


(lib.Символ2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.w_1_s();
	this.instance.parent = this;
	this.instance.setTransform(0,32.3,1.059,1.059,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,245,465);


(lib.Анимация2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFE0CD").s().p("AgDACIgBgCIAHgCIACACQAAADgFAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.5,-0.3,1.1,0.6);


(lib.Анимация1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFE0CD").s().p("AgDACIgBgCIAHgCIACACQAAADgFAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.5,-0.3,1.1,0.6);


(lib.Symbol34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*370);
	}
	this.frame_374 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(374).call(this.frame_374).wait(1));

	// Layer 1
	this.instance = new lib.Symbol25();
	this.instance.parent = this;
	this.instance.setTransform(0.7,0.9,1.204,1.204,0,0,0,0.6,0.7);
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:220.7,alpha:0},374).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2.9,-2.4,224.3,4.2);


(lib.Symbol33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*200);
	}
	this.frame_201 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(201).call(this.frame_201).wait(1));

	// Layer 1
	this.instance = new lib.Symbol26();
	this.instance.parent = this;
	this.instance.setTransform(0.6,0.4,1.204,1.204,0,0,0,0.5,0.3);
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360,x:240.6,alpha:0},201).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.4,-1.2,243,2);


(lib.masked_shapeкопия = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask_btn (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgnbgJ+MBO3AAAIAAT9MhO3AAAg");
	mask.setTransform(-0.8,-1);

	// shape_btn
	this.instance = new lib.shape_btn();
	this.instance.parent = this;

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-253.3,-64.9,505,128);


(lib.masked_shape = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask_btn (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgnbgJ+MBO3AAAIAAT9MhO3AAAg");
	mask.setTransform(-0.8,-1);

	// shape_btn
	this.instance = new lib.shape_btn();
	this.instance.parent = this;

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-253.3,-64.9,505,128);


(lib.btn_txt = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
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


(lib.Символ1123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.Символ22();
	this.instance.parent = this;
	this.instance.setTransform(150,192,1.279,1.279,0,0,0,106.5,11.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(139));

	// flash0.ai (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AqVDjIAAgFQAMgKAEgQQADgKAAgTIgBhKIABhJIgBggQgDgTgSgKIADgDIA9AAIAADnIBkAAQgJAVgNAJQgNAKgWAAgAHmDYQgEgBgFgEQgEgFgCgFIgLgpIAlAPQAWAJAQADQAaAGAdgKQAZgJABgRQACgUgVgNQgHgFgOgGIgWgKIgcgOQgRgHgLgHQgjgWAGgpQAFgiAngPQAxgSBEAQQADAAACADQADADAAADQABAFAAAhIgcgJQgQgHgLgCQgYgEgZAJQgRAFgCANQgCAPAOALQAIAGANAGIAWALIAeAPQATAHAKAGQAeASAEAcQAEAbgXAaQgdAhgpABIgDAAQgcAAg6gHgAkLC2QgigLgTgYQgSgZABgiQAAghAVgYQAVgZAlgJQAqgNA1ALQACAAADADQADACAAADQABADAAAVIgcgGQgQgEgMgBQgkgBgYASQgXATgCAfQgBAgAWAYQAXAXAjADQAeABAHgGQAHgFACgdQABgLgHgLIgOgSIA5AAIAABgQgoAIgbACIgJAAQgfAAgbgKgAgEC5Ig2gBIg2AAQAOgNACgTIAAgiIAAgjIAAgkQACgRgEgKQgFgOgOgIICOAAIAAAjQgPgMgYABQgkABgGgBIAAAsIAvAAIAAAdIgvAAIAAA8IBgAAQgKAQgIAGQgLAIgNAAIgCAAgAEOC4IgEgCQAPgKADgRQABgEAAgbIABhMQAAgUgCgIQgEgOgNgIQAXAAAqgCQAmgBAZAFQBBAUAEA+QACAegQAZQgQAZgdALQgMAEgfAHIgRAAgAFDAWIAACHQAiABASgGQAZgHAOgVQALgUgBgTQgBgVgOgSQgOgSgZgFQgJgCgPAAIgXABgAnrC4QATgOADgVQgCgaABgMQABgLgBgVIABgfQAAgTgCgJQgDgPgMgIICLAAIAAAkQgPgJgSgBQgSgCghACIAAArIAxAAIAAAdIgwAAIAAA8IBAAAQAOgBAIADQALADAGAKIAHAGIAIAIgAAoC3QASgLADgTQABgBAAggIAAhSIgEgVIgEgVIAkAAQAGABAHAFIBWBSIAOAMIAAhiIA8AAQgTAIgDARQgCAKACAVIAAB7IhGg+IhHhAIAACEgAAVgtQgxgVgDgyQgDg3AugaQAtgYBCALIAEAEIADAGIAAATIgcgEQgRgEgMAAQgcAAgTAQQgSAQgCAaQgDAZARAWQAQAUAcAFIADABIAvgGQACgTgBgKQAAgRgMgKIgEgHIAyAAIAABXQgmAHgaAAIgDAAQghAAgcgMgADdgjQgZAAgPgPQgPgPgBgZIAAhJIAAgWQgDgOgOgJIAzAAIAAA4QAAAuACAPQAEAjAngCQAjgCABglIAAhvIAzAAQgNAIgDANIAAAYIAABUQAAAJADALIAEAUQgLAEgPgCQgNgBgCgEIgfAFQgPADgKAAIgEgBgAG9glQgUgBgdAAIgwABQAQgdgBgsQgEgyACgYQAAgEgGgIIgKgMIB/AAIAAAhQgNgJgYABQggAAgGgBIAAAoIAsAAIAAAaIgsAAIAAA3IBZAAQgKAOgHAGQgIAGgLAAIgFAAgAmKglIgtgBIguAAIgDgCQANgIACgOIAAgaIAAhaIAAgYQgDgOgOgKIA0AAIAACiIBVAAQgKAPgGAGQgJAGgLAAIgFAAgAjOgnIAWgwQAihPAGgNQAFgJAAgFQgBgIgHgIIAWAAIAXABQADAAADADIAFAHIAxBsIANAaIAPAbIgmgBQgGAAgEgJQgNgegHgOQgCgDgFgEQgFgDgDAAQgmgCgJAGQgJAFgNAhQgIASgFADIgHABIgUgCgAiKh8IAqAAIgVgygAlfglQARgXAAgiQgEgoACgUQACgWgDgHIgNgZIB9AAIAAAjQgNgMgXABQghABgGgBIAAAoIArAAIAAAaIgrAAIAAA2IBVAAQgDATgEAEQgEAEgSAAgAIDiAIAXACIgCAFIgPACIAPAGIgVAYgAHVhuQgBgHAGgGQAHgGAIAAQATAAACARQABAIgHAFQgFAHgKAAQgSgBgCgRgAHih1QgDADAAACQABADADAFQADADAEABQABABAFgEIAKgHIgKgHQgEgEgDAAQgCAAgFAEg");
	mask.setTransform(147.8,127.2);

	// Layer 4
	this.instance_1 = new lib.Symbol333();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-15.7,104.5,1,1.061,0,19.6,0,94.2,81.5);
	this.instance_1.compositeOperation = "lighter";
	this.instance_1._off = true;

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(23).to({_off:false},0).wait(1).to({regX:94.3,x:-15.5},0).wait(1).to({x:-15.3},0).wait(1).to({x:-15.1},0).wait(1).to({x:-14.7},0).wait(1).to({x:-14.2},0).wait(1).to({x:-13.6},0).wait(1).to({x:-12.8},0).wait(1).to({x:-11.9},0).wait(1).to({x:-10.9,y:104.6},0).wait(1).to({x:-9.7},0).wait(1).to({x:-8.4},0).wait(1).to({x:-6.9,y:104.7},0).wait(1).to({x:-5.2},0).wait(1).to({x:-3.4,y:104.8},0).wait(1).to({x:-1.4},0).wait(1).to({x:0.9,y:104.9},0).wait(1).to({x:3.3},0).wait(1).to({x:6,y:105},0).wait(1).to({x:8.8,y:105.1},0).wait(1).to({x:11.9},0).wait(1).to({x:15.3,y:105.2},0).wait(1).to({x:18.9,y:105.3},0).wait(1).to({x:22.8,y:105.4},0).wait(1).to({x:27,y:105.5},0).wait(1).to({x:31.5,y:105.6},0).wait(1).to({x:36.3,y:105.7},0).wait(1).to({x:41.4,y:105.9},0).wait(1).to({x:46.8,y:106},0).wait(1).to({x:52.6,y:106.1},0).wait(1).to({x:58.7,y:106.3},0).wait(1).to({x:65.1,y:106.5},0).wait(1).to({x:71.9,y:106.6},0).wait(1).to({x:79,y:106.8},0).wait(1).to({x:86.4,y:107},0).wait(1).to({x:94.2,y:107.2},0).wait(1).to({x:102.2,y:107.4},0).wait(1).to({x:110.4,y:107.6},0).wait(1).to({x:118.9,y:107.8},0).wait(1).to({x:127.5,y:108},0).wait(1).to({x:136.2,y:108.2},0).wait(1).to({x:144.9,y:108.5},0).wait(1).to({x:153.7,y:108.7},0).wait(1).to({x:162.3,y:108.9},0).wait(1).to({x:170.9,y:109.1},0).wait(1).to({x:179.3,y:109.3},0).wait(1).to({x:187.5,y:109.5},0).wait(1).to({x:195.5,y:109.7},0).wait(1).to({x:203.2,y:109.9},0).wait(1).to({x:210.7,y:110.1},0).wait(1).to({x:217.8,y:110.3},0).wait(1).to({x:224.7,y:110.4},0).wait(1).to({x:231.3,y:110.6},0).wait(1).to({x:237.5,y:110.8},0).wait(1).to({x:243.5,y:110.9},0).wait(1).to({x:249.1,y:111.1},0).wait(1).to({x:254.5,y:111.2},0).wait(1).to({x:259.6,y:111.3},0).wait(1).to({x:264.4,y:111.4},0).wait(1).to({x:269,y:111.6},0).wait(1).to({x:273.3,y:111.7},0).wait(1).to({x:277.3,y:111.8},0).wait(1).to({x:281.2,y:111.9},0).wait(1).to({x:284.8},0).wait(1).to({x:288.2,y:112},0).wait(1).to({x:291.4,y:112.1},0).wait(1).to({x:294.4,y:112.2},0).wait(1).to({x:297.2,y:112.3},0).wait(1).to({x:299.9},0).wait(1).to({x:302.3,y:112.4},0).wait(1).to({x:304.6},0).wait(1).to({x:306.8,y:112.5},0).wait(1).to({x:308.8},0).wait(1).to({x:310.7,y:112.6},0).wait(1).to({x:312.4},0).wait(1).to({x:314,y:112.7},0).wait(1).to({x:315.4},0).wait(1).to({x:316.8},0).wait(1).to({x:318,y:112.8},0).wait(1).to({x:319.1},0).wait(1).to({x:320.1},0).wait(1).to({x:321},0).wait(1).to({x:321.8,y:112.9},0).wait(1).to({x:322.5},0).wait(1).to({x:323.1},0).wait(1).to({x:323.6},0).wait(1).to({x:324.1},0).wait(1).to({x:324.4},0).wait(1).to({x:324.7},0).wait(1).to({x:324.9},0).wait(1).to({x:325},0).wait(1).to({x:324.9,y:113},0).wait(25));

	// Layer 6 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	mask_1.graphics.p("AAAEJQgHgNgKgKQgMgMgMgFQgRgHgggCIg3AAIkAgBIgcAAQgRAAgJgCQgIgCgPABQgOAAgHgCIgfgJIAAgHIAhAJQAGACANAAQAQAAAIABQAJACAQAAIAcAAIEAABIA4AAQAhACASAHQANAGAMANIABAAIANARQAGgJAIgIQANgNANgGQASgIAhgBIA4AAIEBgBIAcAAQAPAAAJgCQAIgBARAAIAJAAIAAAHIgKAAQgOgBgJACQgJACgRAAIgbAAIkBABIg3AAQggACgRAHQgMAFgMAMQgKAKgIANgAIzC3QAfgOAZgRIAAAJQgZARgfAMgAqpBiQgcgrgOgyIgGgoQgCgJADgXQADgYADgCQAQAPAZACQAXABAXgMQAXgLAMgTQANgWgGgYQgDgNgIgLIgPgUICNAAIAAAHIh/AAIAGAIIABAAQAJANADAPQAHAagPAZQgNAVgZAMQgYAMgZgBQgWgBgPgMIgDAPQgCAWABAJIAAABIAGAnQAOAxAbApQAMARAPAQIAAAKQgSgSgPgVgAKPB7IAPgQQA/hMgMhxIgIAFIAAAAQgRAIgXgBQgXAAgPgIIgBgBQgKgGgKgJIAAAAQgLgKgGgKIAAgBQgPgXAJggQADgOAIgKIAEgGIjWAAIAAgHIDmAAIAAABQgIAFgGAKQgHAKgDANQgHAdAMAVQAGAJAKAJQAJAKAKAFQAOAIAWAAQAUAAAQgGIAIgFQAGgEAEgBQAQB7hEBRQgKAMgLAKgAE3jIIAAgHIAyAAIAAAHgADMjIIgBAAIAAgIIABABIBBAAIAAAHgAjUjIIAAgHIALAAQAMgMAegNIAAAIQgaALgLALQgCACgDAAgAmujIIAAgHIBbAAIAAAHgACUjlQhCgdhfACQgHACgaABQgeACgFACQgeAHgaAKIAAgIQAYgJAegHQAGgCAegBQAcgCAEgDQBigCBEAeIAIAEIAAAIIgLgFg");
	mask_1.setTransform(147.9,128.8);

	// Layer 7
	this.instance_2 = new lib.Symbol333();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-19.2,113,1,1.061,0,19.6,0,94.2,81.5);
	this.instance_2.compositeOperation = "lighter";
	this.instance_2._off = true;

	this.instance_2.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(42).to({_off:false},0).wait(1).to({regX:94.3,x:-19,y:112.9},0).wait(1).to({x:-18.8},0).wait(1).to({x:-18.6},0).wait(1).to({x:-18.2},0).wait(1).to({x:-17.7},0).wait(1).to({x:-17.1},0).wait(1).to({x:-16.3},0).wait(1).to({x:-15.4},0).wait(1).to({x:-14.3},0).wait(1).to({x:-13.2},0).wait(1).to({x:-11.8},0).wait(1).to({x:-10.3},0).wait(1).to({x:-8.6},0).wait(1).to({x:-6.7},0).wait(1).to({x:-4.7},0).wait(1).to({x:-2.4},0).wait(1).to({x:0},0).wait(1).to({x:2.7},0).wait(1).to({x:5.6},0).wait(1).to({x:8.8},0).wait(1).to({x:12.2},0).wait(1).to({x:15.8},0).wait(1).to({x:19.8},0).wait(1).to({x:24},0).wait(1).to({x:28.5},0).wait(1).to({x:33.3},0).wait(1).to({x:38.5},0).wait(1).to({x:44},0).wait(1).to({x:49.8},0).wait(1).to({x:56},0).wait(1).to({x:62.5},0).wait(1).to({x:69.3},0).wait(1).to({x:76.5},0).wait(1).to({x:84},0).wait(1).to({x:91.9},0).wait(1).to({x:100},0).wait(1).to({x:108.3},0).wait(1).to({x:116.9},0).wait(1).to({x:125.6},0).wait(1).to({x:134.3},0).wait(1).to({x:143.2},0).wait(1).to({x:152},0).wait(1).to({x:160.8},0).wait(1).to({x:169.5},0).wait(1).to({x:178},0).wait(1).to({x:186.3},0).wait(1).to({x:194.3},0).wait(1).to({x:202.1},0).wait(1).to({x:209.7},0).wait(1).to({x:216.9},0).wait(1).to({x:223.8},0).wait(1).to({x:230.5},0).wait(1).to({x:236.8},0).wait(1).to({x:242.8},0).wait(1).to({x:248.5},0).wait(1).to({x:254},0).wait(1).to({x:259.1},0).wait(1).to({x:264},0).wait(1).to({x:268.6},0).wait(1).to({x:273},0).wait(1).to({x:277.1},0).wait(1).to({x:280.9},0).wait(1).to({x:284.6},0).wait(1).to({x:288},0).wait(1).to({x:291.3},0).wait(1).to({x:294.3},0).wait(1).to({x:297.2},0).wait(1).to({x:299.8},0).wait(1).to({x:302.3},0).wait(1).to({x:304.7},0).wait(1).to({x:306.8},0).wait(1).to({x:308.9},0).wait(1).to({x:310.7},0).wait(1).to({x:312.5},0).wait(1).to({x:314.1},0).wait(1).to({x:315.6},0).wait(1).to({x:316.9},0).wait(1).to({x:318.2},0).wait(1).to({x:319.3},0).wait(1).to({x:320.3},0).wait(1).to({x:321.2},0).wait(1).to({x:322},0).wait(1).to({x:322.7},0).wait(1).to({x:323.3},0).wait(1).to({x:323.9},0).wait(1).to({x:324.3},0).wait(1).to({x:324.6},0).wait(1).to({x:324.9},0).wait(1).to({x:325.1},0).wait(1).to({x:325.2},0).wait(1).to({regX:94.2,y:113},0).wait(6));

	// Слой 1
	this.instance_3 = new lib.plashka();
	this.instance_3.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(139));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,311);


(lib.Символ29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.masked_shapeкопия();
	this.instance.parent = this;
	this.instance.setTransform(80.8,20.8,0.319,0.319,0,0,0,0.1,0.1);
	this.instance.alpha = 0.102;
	this.instance.compositeOperation = "lighter";

	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FF7000","#A13607"],[0,1],0,63,0,-62.9).s().dr(-252.5,-64,505,128);
	this.shape.setTransform(80.5,20.4,0.319,0.319);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-16.6,-4.1,201.1,53.4);


(lib.Символ20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*80);
	}
	this.frame_85 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(85).call(this.frame_85).wait(1));

	// Слой 1
	this.instance = new lib.Символ27();
	this.instance.parent = this;
	this.instance.setTransform(8.5,14.5,1,1,0,0,0,8.5,14.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-360},85).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,17,29);


(lib.Символ19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ24();
	this.instance.parent = this;
	this.instance.setTransform(-25.5,20.5,1,1,15,0,0,-25.5,20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:13.5,x:12.1,y:30.6},0).wait(1).to({rotation:14.8,x:12.2,y:30.5},0).wait(1).to({rotation:14.6,y:30.3},0).wait(1).to({rotation:14.2,x:12.3,y:30.1},0).wait(1).to({rotation:13.8,y:29.8},0).wait(1).to({rotation:13.2,x:12.5,y:29.4},0).wait(1).to({rotation:12.4,x:12.6,y:28.9},0).wait(1).to({rotation:11.5,x:12.7,y:28.3},0).wait(1).to({rotation:10.4,x:12.9,y:27.6},0).wait(1).to({rotation:9.2,x:13,y:26.7},0).wait(1).to({rotation:7.7,x:13.1,y:25.7},0).wait(1).to({rotation:6,x:13.2,y:24.6},0).wait(1).to({rotation:4.2,x:13.3,y:23.4},0).wait(1).to({rotation:2.1,x:13.4,y:21.9},0).wait(1).to({rotation:-0.1,x:13.5,y:20.4},0).wait(1).to({rotation:-2.5,y:18.8},0).wait(1).to({rotation:-5,x:13.4,y:17.1},0).wait(1).to({rotation:-7.5,x:13.2,y:15.5},0).wait(1).to({rotation:-9.9,x:12.9,y:13.8},0).wait(1).to({rotation:-12.3,x:12.6,y:12.3},0).wait(1).to({rotation:-14.5,x:12.3,y:10.8},0).wait(1).to({rotation:-16.6,x:11.9,y:9.4},0).wait(1).to({rotation:-18.5,x:11.5,y:8.2},0).wait(1).to({rotation:-20.2,x:11.1,y:7.1},0).wait(1).to({rotation:-21.7,x:10.8,y:6.1},0).wait(1).to({rotation:-23.1,x:10.4,y:5.3},0).wait(1).to({rotation:-24.3,x:10.1,y:4.5},0).wait(1).to({rotation:-25.3,x:9.7,y:3.9},0).wait(1).to({rotation:-26.3,x:9.5,y:3.3},0).wait(1).to({rotation:-27.1,x:9.2,y:2.8},0).wait(1).to({rotation:-27.7,x:9,y:2.4},0).wait(1).to({rotation:-28.3,x:8.8,y:2.1},0).wait(1).to({rotation:-28.8,x:8.7,y:1.8},0).wait(1).to({rotation:-29.2,x:8.6,y:1.5},0).wait(1).to({rotation:-29.5,x:8.5,y:1.4},0).wait(1).to({rotation:-29.7,x:8.3,y:1.2},0).wait(1).to({rotation:-29.9,y:1.1},0).wait(1).to({rotation:-30},0).wait(1).to({regX:-25.5,x:-25.5,y:20.5},0).wait(1).to({regX:13.5,x:8.3,y:1.1},0).wait(1).to({rotation:-29.9},0).wait(1).to({rotation:-29.8,x:8.4,y:1.2},0).wait(1).to({rotation:-29.6,y:1.3},0).wait(1).to({rotation:-29.3,x:8.5,y:1.5},0).wait(1).to({rotation:-29,x:8.6,y:1.7},0).wait(1).to({rotation:-28.6,x:8.8,y:1.9},0).wait(1).to({rotation:-28.1,x:8.9,y:2.2},0).wait(1).to({rotation:-27.5,x:9.1,y:2.5},0).wait(1).to({rotation:-26.9,x:9.3,y:2.9},0).wait(1).to({rotation:-26.1,x:9.5,y:3.4},0).wait(1).to({rotation:-25.2,x:9.8,y:3.9},0).wait(1).to({rotation:-24.3,x:10,y:4.5},0).wait(1).to({rotation:-23.2,x:10.3,y:5.2},0).wait(1).to({rotation:-22,x:10.7,y:6},0).wait(1).to({rotation:-20.6,x:11,y:6.8},0).wait(1).to({rotation:-19.2,x:11.4,y:7.7},0).wait(1).to({rotation:-17.6,x:11.7,y:8.8},0).wait(1).to({rotation:-15.9,x:12.1,y:9.8},0).wait(1).to({rotation:-14.2,x:12.3,y:11},0).wait(1).to({rotation:-12.3,x:12.7,y:12.2},0).wait(1).to({rotation:-10.4,x:12.9,y:13.5},0).wait(1).to({rotation:-8.5,x:13.1,y:14.7},0).wait(1).to({rotation:-6.6,x:13.2,y:16},0).wait(1).to({rotation:-4.8,x:13.4,y:17.3},0).wait(1).to({rotation:-3,x:13.5,y:18.5},0).wait(1).to({rotation:-1.3,y:19.7},0).wait(1).to({rotation:0.4,x:13.4,y:20.8},0).wait(1).to({rotation:1.9,y:21.8},0).wait(1).to({rotation:3.4,y:22.8},0).wait(1).to({rotation:4.7,y:23.7},0).wait(1).to({rotation:5.9,x:13.3,y:24.5},0).wait(1).to({rotation:7,x:13.2,y:25.3},0).wait(1).to({rotation:8.1,x:13,y:26},0).wait(1).to({rotation:9,y:26.6},0).wait(1).to({rotation:9.9,x:12.9,y:27.2},0).wait(1).to({rotation:10.6,x:12.8,y:27.7},0).wait(1).to({rotation:11.3,x:12.7,y:28.1},0).wait(1).to({rotation:11.9,x:12.6,y:28.6},0).wait(1).to({rotation:12.5,x:12.5,y:28.9},0).wait(1).to({rotation:13,y:29.3},0).wait(1).to({rotation:13.4,x:12.4,y:29.5},0).wait(1).to({rotation:13.7,y:29.7},0).wait(1).to({rotation:14.1,x:12.3,y:30},0).wait(1).to({rotation:14.3,y:30.1},0).wait(1).to({rotation:14.5,x:12.2,y:30.3},0).wait(1).to({rotation:14.7,y:30.4},0).wait(1).to({rotation:14.8,y:30.5},0).wait(1).to({rotation:14.9,x:12.1,y:30.6},0).wait(1).to({rotation:15},0).wait(1).to({regX:-25.5,x:-25.5,y:20.5},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.2,7.3,36.7,46.6);


(lib.Символ18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*150);
	}
	this.frame_159 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(159).call(this.frame_159).wait(1));

	// Слой 1
	this.instance = new lib.Символ25();
	this.instance.parent = this;
	this.instance.setTransform(37.5,-11,1,1,0,0,0,37.5,-11);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-360},159).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,47,46);


(lib.Символ17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*100);
	}
	this.frame_108 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(108).call(this.frame_108).wait(1));

	// Слой 1
	this.instance = new lib.Символ26();
	this.instance.parent = this;
	this.instance.setTransform(45,14,1,1,0,0,0,45,14);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},108).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,14,28);


(lib.Символ16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*70);
	}
	this.frame_99 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(99).call(this.frame_99).wait(1));

	// Слой 1
	this.instance = new lib.Символ23();
	this.instance.parent = this;
	this.instance.setTransform(-39,-16,1,1,0,0,0,-39,-16);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},99).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,50,64);


(lib.Символ14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ15();
	this.instance.parent = this;
	this.instance.setTransform(10.4,10.4,1,1,0,0,0,10.4,10.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.238},44).to({alpha:1},45).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,20.8,20.8);


(lib.Символ12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Анимация1("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(0.5,0.3);

	this.instance_1 = new lib.Анимация2("synched",0);
	this.instance_1.parent = this;
	this.instance_1.setTransform(0.5,0.3);
	this.instance_1.alpha = 0.379;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,alpha:0.379},24).to({_off:false,alpha:1},25).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},24).to({_off:true,alpha:1},25).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1.1,0.6);


(lib.Символ10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*180);
	}
	this.frame_178 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(178).call(this.frame_178).wait(1));

	// Слой 1
	this.instance = new lib.Символ11();
	this.instance.parent = this;
	this.instance.setTransform(185.6,35,1,1,0,0,0,185.6,35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({alpha:0.999},0).wait(1).to({alpha:0.997},0).wait(1).to({alpha:0.994},0).wait(1).to({alpha:0.988},0).wait(1).to({y:34.9,alpha:0.981},0).wait(1).to({y:34.8,alpha:0.973},0).wait(1).to({rotation:0.1,alpha:0.962},0).wait(1).to({y:34.7,alpha:0.95},0).wait(1).to({y:34.6,alpha:0.935},0).wait(1).to({y:34.5,alpha:0.918},0).wait(1).to({x:185.5,y:34.4,alpha:0.899},0).wait(1).to({rotation:0.2,y:34.3,alpha:0.878},0).wait(1).to({x:185.6,y:34.1,alpha:0.855},0).wait(1).to({x:185.5,y:33.9,alpha:0.829},0).wait(1).to({rotation:0.3,y:33.7,alpha:0.802},0).wait(1).to({y:33.5,alpha:0.773},0).wait(1).to({y:33.3,alpha:0.742},0).wait(1).to({rotation:0.4,y:33.1,alpha:0.71},0).wait(1).to({y:32.9,alpha:0.677},0).wait(1).to({rotation:0.5,x:185.4,y:32.7,alpha:0.644},0).wait(1).to({y:32.5,alpha:0.612},0).wait(1).to({rotation:0.6,y:32.2,alpha:0.579},0).wait(1).to({y:32,alpha:0.548},0).wait(1).to({y:31.8,alpha:0.517},0).wait(1).to({rotation:0.7,y:31.6,alpha:0.488},0).wait(1).to({y:31.5,alpha:0.461},0).wait(1).to({rotation:0.8,y:31.3,alpha:0.435},0).wait(1).to({x:185.3,y:31.1,alpha:0.411},0).wait(1).to({y:31,alpha:0.389},0).wait(1).to({y:30.8,alpha:0.369},0).wait(1).to({rotation:0.9,y:30.7,alpha:0.351},0).wait(1).to({y:30.6,alpha:0.334},0).wait(1).to({y:30.5,alpha:0.32},0).wait(1).to({y:30.4,alpha:0.306},0).wait(1).to({y:30.3,alpha:0.295},0).wait(1).to({rotation:1,x:185.2,alpha:0.285},0).wait(1).to({y:30.2,alpha:0.276},0).wait(1).to({alpha:0.269},0).wait(1).to({y:30.1,alpha:0.263},0).wait(1).to({alpha:0.258},0).wait(1).to({y:30,alpha:0.254},0).wait(1).to({y:30.1,alpha:0.252},0).wait(1).to({alpha:0.25},0).wait(1).to({x:185.3,y:30},0).wait(1).to({x:185.2,y:30.1},0).wait(1).to({alpha:0.251},0).wait(1).to({alpha:0.253},0).wait(1).to({alpha:0.255},0).wait(1).to({alpha:0.259},0).wait(1).to({y:30.2,alpha:0.263},0).wait(1).to({y:30.3,alpha:0.268},0).wait(1).to({rotation:0.9,x:185.3,y:30.4,alpha:0.274},0).wait(1).to({alpha:0.281},0).wait(1).to({y:30.6,alpha:0.289},0).wait(1).to({y:30.7,alpha:0.298},0).wait(1).to({rotation:0.8,y:30.8,alpha:0.307},0).wait(1).to({y:31,alpha:0.318},0).wait(1).to({y:31.1,alpha:0.331},0).wait(1).to({rotation:0.7,x:185.4,y:31.3,alpha:0.343},0).wait(1).to({y:31.5,alpha:0.357},0).wait(1).to({y:31.7,alpha:0.372},0).wait(1).to({rotation:0.6,y:31.9,alpha:0.387},0).wait(1).to({y:32.1,alpha:0.403},0).wait(1).to({rotation:0.5,y:32.3,alpha:0.419},0).wait(1).to({y:32.6,alpha:0.435},0).wait(1).to({y:32.8,alpha:0.45},0).wait(1).to({rotation:0.4,x:185.5,y:32.9,alpha:0.466},0).wait(1).to({y:33.1,alpha:0.481},0).wait(1).to({rotation:0.3,y:33.4,alpha:0.495},0).wait(1).to({y:33.6,alpha:0.509},0).wait(1).to({y:33.7,alpha:0.522},0).wait(1).to({rotation:0.2,y:33.9,alpha:0.534},0).wait(1).to({x:185.6,y:34,alpha:0.545},0).wait(1).to({x:185.5,y:34.1,alpha:0.556},0).wait(1).to({y:34.3,alpha:0.565},0).wait(1).to({rotation:0.1,y:34.4,alpha:0.574},0).wait(1).to({x:185.6,y:34.5,alpha:0.581},0).wait(1).to({y:34.6,alpha:0.588},0).wait(1).to({y:34.7,alpha:0.595},0).wait(1).to({y:34.8,alpha:0.6},0).wait(1).to({rotation:0,alpha:0.605},0).wait(1).to({y:34.9,alpha:0.609},0).wait(1).to({y:35,alpha:0.612},0).wait(1).to({alpha:0.615},0).wait(1).to({alpha:0.617},0).wait(1).to({alpha:0.619},0).wait(1).to({alpha:0.62},0).wait(1).to({alpha:0.621},0).wait(3).to({alpha:0.62},0).wait(1).to({alpha:0.618},0).wait(1).to({alpha:0.615},0).wait(1).to({y:34.9,alpha:0.612},0).wait(1).to({y:34.8,alpha:0.608},0).wait(1).to({rotation:0.1,alpha:0.602},0).wait(1).to({y:34.7,alpha:0.596},0).wait(1).to({y:34.6,alpha:0.589},0).wait(1).to({y:34.5,alpha:0.581},0).wait(1).to({x:185.5,y:34.4,alpha:0.571},0).wait(1).to({rotation:0.2,y:34.3,alpha:0.561},0).wait(1).to({x:185.6,y:34.1,alpha:0.549},0).wait(1).to({x:185.5,y:33.9,alpha:0.537},0).wait(1).to({rotation:0.3,y:33.7,alpha:0.523},0).wait(1).to({y:33.5,alpha:0.509},0).wait(1).to({y:33.3,alpha:0.493},0).wait(1).to({rotation:0.4,y:33.1,alpha:0.478},0).wait(1).to({y:32.9,alpha:0.461},0).wait(1).to({rotation:0.5,x:185.4,y:32.7,alpha:0.445},0).wait(1).to({y:32.5,alpha:0.429},0).wait(1).to({rotation:0.6,y:32.2,alpha:0.413},0).wait(1).to({y:32,alpha:0.397},0).wait(1).to({y:31.8,alpha:0.382},0).wait(1).to({rotation:0.7,y:31.6,alpha:0.368},0).wait(1).to({y:31.5,alpha:0.354},0).wait(1).to({rotation:0.8,y:31.3,alpha:0.342},0).wait(1).to({x:185.3,y:31.1,alpha:0.33},0).wait(1).to({y:31,alpha:0.319},0).wait(1).to({y:30.8,alpha:0.309},0).wait(1).to({rotation:0.9,y:30.7,alpha:0.3},0).wait(1).to({y:30.6,alpha:0.292},0).wait(1).to({y:30.5,alpha:0.284},0).wait(1).to({y:30.4,alpha:0.278},0).wait(1).to({y:30.3,alpha:0.272},0).wait(1).to({rotation:1,x:185.2,alpha:0.267},0).wait(1).to({y:30.2,alpha:0.263},0).wait(1).to({alpha:0.259},0).wait(1).to({y:30.1,alpha:0.256},0).wait(1).to({alpha:0.254},0).wait(1).to({y:30,alpha:0.252},0).wait(1).to({y:30.1,alpha:0.251},0).wait(1).to({alpha:0.25},0).wait(1).to({x:185.3,y:30},0).wait(1).to({x:185.2,y:30.1,alpha:0.251},0).wait(1).to({alpha:0.253},0).wait(1).to({alpha:0.256},0).wait(1).to({alpha:0.261},0).wait(1).to({alpha:0.268},0).wait(1).to({y:30.2,alpha:0.276},0).wait(1).to({y:30.3,alpha:0.286},0).wait(1).to({rotation:0.9,x:185.3,y:30.4,alpha:0.298},0).wait(1).to({alpha:0.312},0).wait(1).to({y:30.6,alpha:0.328},0).wait(1).to({y:30.7,alpha:0.346},0).wait(1).to({rotation:0.8,y:30.8,alpha:0.366},0).wait(1).to({y:31,alpha:0.388},0).wait(1).to({y:31.1,alpha:0.413},0).wait(1).to({rotation:0.7,x:185.4,y:31.3,alpha:0.439},0).wait(1).to({y:31.5,alpha:0.467},0).wait(1).to({y:31.7,alpha:0.496},0).wait(1).to({rotation:0.6,y:31.9,alpha:0.527},0).wait(1).to({y:32.1,alpha:0.559},0).wait(1).to({rotation:0.5,y:32.3,alpha:0.591},0).wait(1).to({y:32.6,alpha:0.623},0).wait(1).to({y:32.8,alpha:0.655},0).wait(1).to({rotation:0.4,x:185.5,y:32.9,alpha:0.686},0).wait(1).to({y:33.1,alpha:0.717},0).wait(1).to({rotation:0.3,y:33.4,alpha:0.746},0).wait(1).to({y:33.6,alpha:0.774},0).wait(1).to({y:33.7,alpha:0.8},0).wait(1).to({rotation:0.2,y:33.9,alpha:0.824},0).wait(1).to({x:185.6,y:34,alpha:0.847},0).wait(1).to({x:185.5,y:34.1,alpha:0.868},0).wait(1).to({y:34.3,alpha:0.887},0).wait(1).to({rotation:0.1,y:34.4,alpha:0.904},0).wait(1).to({x:185.6,y:34.5,alpha:0.92},0).wait(1).to({y:34.6,alpha:0.934},0).wait(1).to({y:34.7,alpha:0.946},0).wait(1).to({y:34.8,alpha:0.957},0).wait(1).to({rotation:0,alpha:0.967},0).wait(1).to({y:34.9,alpha:0.975},0).wait(1).to({y:35,alpha:0.982},0).wait(1).to({alpha:0.988},0).wait(1).to({alpha:0.992},0).wait(1).to({alpha:0.996},0).wait(1).to({alpha:0.998},0).wait(1).to({alpha:1},0).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,371.1,70);


(lib.Символ9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ13();
	this.instance.parent = this;
	this.instance.setTransform(50.5,23,1,1,0,0,0,50.5,23);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({rotation:0.1},0).wait(1).to({rotation:0,skewX:0.2,skewY:0.1,x:50.4,y:22.9},0).wait(1).to({skewX:0.4,skewY:0.2},0).wait(1).to({skewX:0.6,skewY:0.3,x:50.3,y:22.8},0).wait(1).to({skewX:0.9,skewY:0.4,x:50.2,y:22.7},0).wait(1).to({skewX:1.3,skewY:0.5,x:50,y:22.6},0).wait(1).to({scaleY:1,skewX:1.7,skewY:0.7,x:49.8,y:22.4},0).wait(1).to({skewX:2.2,skewY:1,x:49.6,y:22.1},0).wait(1).to({skewX:2.8,skewY:1.2,x:49.4,y:21.9},0).wait(1).to({skewX:3.5,skewY:1.5,x:49.2,y:21.7},0).wait(1).to({scaleY:1,skewX:4.1,skewY:1.8,x:48.9,y:21.4},0).wait(1).to({skewX:4.7,skewY:2,x:48.7,y:21.2},0).wait(1).to({skewX:5.3,skewY:2.3,x:48.5,y:20.9},0).wait(1).to({skewX:5.8,skewY:2.5,x:48.3,y:20.8},0).wait(1).to({skewX:6.2,skewY:2.7,x:48.1,y:20.5},0).wait(1).to({skewX:6.5,skewY:2.8,x:48,y:20.4},0).wait(1).to({scaleY:1,skewX:6.8,skewY:2.9,x:47.9,y:20.3},0).wait(1).to({skewX:7.1,skewY:3,x:47.8,y:20.2},0).wait(1).to({skewX:7.2,skewY:3.1,x:47.7},0).wait(1).to({skewX:7.4,skewY:3.2,y:20.1},0).wait(1).to({skewX:7.5,x:47.6,y:20},0).wait(2).to({regY:22.9,y:19.9},0).wait(1).to({regY:23,y:20.1},0).wait(2).to({skewX:7.3},0).wait(1).to({skewX:7.2,skewY:3.1,x:47.7,y:20.2},0).wait(1).to({skewX:7,skewY:3,x:47.8,y:20.3},0).wait(1).to({skewX:6.7,skewY:2.9,x:47.9,y:20.4},0).wait(1).to({scaleY:1,skewX:6.4,skewY:2.7,x:48.1,y:20.5},0).wait(1).to({skewX:6,skewY:2.6,x:48.2,y:20.7},0).wait(1).to({skewX:5.5,skewY:2.4,x:48.4,y:20.9},0).wait(1).to({skewX:4.9,skewY:2.1,x:48.6,y:21.1},0).wait(1).to({skewX:4.4,skewY:1.9,x:48.8,y:21.3},0).wait(1).to({scaleY:1,skewX:3.7,skewY:1.6,x:49.1,y:21.6},0).wait(1).to({skewX:3.1,skewY:1.4,x:49.3,y:21.9},0).wait(1).to({skewX:2.6,skewY:1.1,x:49.5,y:22.1},0).wait(1).to({skewX:2.1,skewY:0.9,x:49.7,y:22.3},0).wait(1).to({skewX:1.6,skewY:0.7,x:49.9,y:22.4},0).wait(1).to({scaleY:1,skewX:1.2,skewY:0.5,x:50,y:22.6},0).wait(1).to({skewX:0.9,skewY:0.4,x:50.2,y:22.7},0).wait(1).to({skewX:0.6,skewY:0.3,x:50.3,y:22.8},0).wait(1).to({skewX:0.4,skewY:0.2,x:50.4,y:22.9},0).wait(1).to({skewX:0.3,skewY:0.1,y:23},0).wait(1).to({skewX:0.1,x:50.5},0).wait(1).to({rotation:0.1,skewX:0,skewY:0},0).wait(1).to({rotation:0},0).wait(4).to({rotation:0.1},0).wait(1).to({rotation:0,skewX:0.2,skewY:0.1,y:22.9},0).wait(1).to({skewX:0.3,x:50.4},0).wait(1).to({skewX:0.4,skewY:0.2},0).wait(1).to({skewX:0.5,skewY:0.3,x:50.3,y:22.8},0).wait(1).to({skewX:0.7,skewY:0.4,x:50.2,y:22.7},0).wait(1).to({skewX:1,skewY:0.5,x:50.1,y:22.6},0).wait(1).to({skewX:1.2,skewY:0.6,y:22.4},0).wait(1).to({skewX:1.5,skewY:0.8,x:50,y:22.3},0).wait(1).to({skewX:1.8,skewY:0.9,x:49.9,y:22.1},0).wait(1).to({skewX:2,skewY:1.1,x:49.8,y:22},0).wait(1).to({skewX:2.3,skewY:1.2,x:49.7,y:21.9},0).wait(1).to({skewX:2.5,skewY:1.3,x:49.6,y:21.8},0).wait(1).to({skewX:2.7,skewY:1.4,y:21.7},0).wait(1).to({skewX:2.8,skewY:1.5,x:49.5,y:21.6},0).wait(1).to({skewX:3,x:49.4,y:21.5},0).wait(1).to({skewX:3.1,skewY:1.6},0).wait(1).to({y:21.4},0).wait(1).to({skewX:3.2,skewY:1.7},0).wait(2).to({skewX:3.3},0).wait(1).to({regX:50.6,regY:22.8,y:21.3},0).wait(1).to({regX:50.5,regY:23,x:49.3,y:21.6},0).wait(1).to({skewX:3.2},0).wait(2).to({skewX:3.1,skewY:1.6},0).wait(1).to({skewX:3,x:49.4,y:21.7},0).wait(1).to({skewX:2.9,skewY:1.5,y:21.8},0).wait(1).to({skewX:2.8,skewY:1.4,x:49.5},0).wait(1).to({skewX:2.6,y:21.9},0).wait(1).to({skewX:2.4,skewY:1.2,x:49.6,y:22},0).wait(1).to({skewX:2.1,skewY:1.1,x:49.7,y:22.2},0).wait(1).to({skewX:1.9,skewY:1,x:49.8,y:22.3},0).wait(1).to({skewX:1.6,skewY:0.8,x:49.9,y:22.4},0).wait(1).to({skewX:1.4,skewY:0.7,x:50,y:22.6},0).wait(1).to({skewX:1.1,skewY:0.6,x:50.1,y:22.7},0).wait(1).to({skewX:0.9,skewY:0.5,x:50.2,y:22.8},0).wait(1).to({skewX:0.7,skewY:0.4,y:22.9},0).wait(1).to({skewX:0.5,skewY:0.3,x:50.3,y:23},0).wait(1).to({skewX:0.4,skewY:0.2,x:50.4,y:23.1},0).wait(1).to({skewX:0.3,skewY:0.1},0).wait(1).to({skewX:0.2,x:50.5},0).wait(1).to({skewX:0.1},0).wait(1).to({rotation:0.1,skewX:0,skewY:0,y:23.2},0).wait(1).to({rotation:0},0).wait(2).to({y:23},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,101,46);


(lib.Символ8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.Символ14();
	this.instance.parent = this;
	this.instance.setTransform(82.6,29.9,0.832,1.381,-15,0,0,10.6,10.6);
	this.instance.alpha = 0.551;
	this.instance.compositeOperation = "lighter";

	this.instance_1 = new lib.Символ14();
	this.instance_1.parent = this;
	this.instance_1.setTransform(32.3,55,0.832,1,0,0,0,10.5,10.5);
	this.instance_1.alpha = 0.238;
	this.instance_1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_2 = new lib.telo();
	this.instance_2.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,233,265);


(lib.Символ3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.Символ14();
	this.instance.parent = this;
	this.instance.setTransform(234,60.1,0.607,1.001,-30,0,0,10.6,10.7);
	this.instance.alpha = 0.309;
	this.instance.compositeOperation = "lighter";

	this.instance_1 = new lib.Символ14();
	this.instance_1.parent = this;
	this.instance_1.setTransform(198.5,25.6,0.953,1.571,0,0,0,10.6,10.6);
	this.instance_1.alpha = 0.641;
	this.instance_1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_2 = new lib.h1();
	this.instance_2.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,285,264);


(lib.Symbol11123123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{over:1,out:9});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_8 = function() {
		this.stop();
	}
	this.frame_15 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(8).call(this.frame_8).wait(7).call(this.frame_15).wait(1));

	// Слой 6
	this.btn_txt = new lib.btn_txt();
	this.btn_txt.parent = this;
	this.btn_txt.setTransform(136.6,24.1,0.319,0.319,0,0,0,175.8,14.3);

	this.timeline.addTween(cjs.Tween.get(this.btn_txt).wait(16));

	// Слой 4 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AskDLIAAmVIZJAAIAAGVg");
	mask.setTransform(80.5,19.4);

	// Слой 5
	this.instance = new lib.Символ29();
	this.instance.parent = this;
	this.instance.setTransform(83.9,21.6,1,1,0,0,0,83.9,22.5);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({alpha:1},7).wait(1).to({alpha:0},6).wait(1));

	// Слой 2
	this.instance_1 = new lib.masked_shape();
	this.instance_1.parent = this;
	this.instance_1.setTransform(80.8,19.9,0.319,0.319,0,0,0,0.1,0.1);
	this.instance_1.alpha = 0.102;
	this.instance_1.compositeOperation = "lighter";

	this.btn_color = new lib.btn_color();
	this.btn_color.parent = this;
	this.btn_color.setTransform(-25.5,181.2,0.319,0.319,0,0,0,-332.5,507.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_color},{t:this.instance_1}]}).wait(16));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-16.6,-5,201.1,53.4);


(lib.Symbol10123123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.b2 = new lib.Symbol11123123();
	this.b2.parent = this;
	this.b2.setTransform(80.5,20.2,1,1,0,0,0,80.5,20.2);

	this.timeline.addTween(cjs.Tween.get(this.b2).to({scaleX:1.04,scaleY:1.04},11,cjs.Ease.get(-1)).to({scaleX:1.08,scaleY:1.08},11,cjs.Ease.get(1)).to({scaleX:1.04,scaleY:1.04,x:80.6,y:20.3},11,cjs.Ease.get(-1)).to({scaleX:1,scaleY:1,x:80.5,y:20.2},12,cjs.Ease.get(1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-16.6,-5,201.1,53.4);


(lib.Symbol27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Символ12();
	this.instance.parent = this;
	this.instance.setTransform(0.5,0.3,1,1,0,0,0,0.5,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1.1,0.6);


(lib.Символ33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*240);
	}
	this.frame_367 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(367).call(this.frame_367).wait(1));

	// Слой 1
	this.instance = new lib.Символ20();
	this.instance.parent = this;
	this.instance.setTransform(8.5,14.5,1,1,0,0,0,8.5,14.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-432.4,y:443.5},160).wait(208));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,17,29);


(lib.Символ32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*250);
	}
	this.frame_254 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(254).call(this.frame_254).wait(1));

	// Слой 1
	this.instance = new lib.Символ17();
	this.instance.parent = this;
	this.instance.setTransform(7,14,1,1,0,0,0,7,14);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-537.9,y:392.4},129).wait(126));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,14,28);


(lib.Символ31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*280);
	}
	this.frame_294 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(294).call(this.frame_294).wait(1));

	// Слой 1
	this.instance = new lib.Символ18();
	this.instance.parent = this;
	this.instance.setTransform(23.5,23,1,1,0,0,0,23.5,23);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-682.1,y:278},119).wait(176));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,47,46);


(lib.Символ30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*300);
	}
	this.frame_303 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(303).call(this.frame_303).wait(1));

	// Слой 1
	this.instance = new lib.Символ19();
	this.instance.parent = this;
	this.instance.setTransform(33.4,19.7,1,1,90,0,0,13.5,20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-297.6,y:391.7},152).wait(152));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,46.6,36.7);


(lib.Символ28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*340);
	}
	this.frame_340 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(340).call(this.frame_340).wait(1));

	// Слой 1
	this.instance = new lib.Символ16();
	this.instance.parent = this;
	this.instance.setTransform(25,32,1,1,0,0,0,25,32);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-319,y:595},160).wait(181));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,50,64);


(lib.Symbol13123123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"over":1,"out":9});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();

		stage.enableMouseOver();


		this.on("rollover", mouseover_event, this);
		function mouseover_event() {
			this.gotoAndPlay("over");
			this.b1.b2.gotoAndPlay("over");
		}

		this.on("rollout", mouseout_event, this);
		function mouseout_event() {
			this.gotoAndPlay("out");
			this.b1.b2.gotoAndPlay("out");
		}
	}
	this.frame_8 = function() {
		this.stop();
	}
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(8).call(this.frame_8).wait(6).call(this.frame_14).wait(1));

	// Layer 1
	this.b1 = new lib.Symbol10123123();
	this.b1.parent = this;
	this.b1.setTransform(80,20.1,1,1,0,0,0,80,20.1);

	this.timeline.addTween(cjs.Tween.get(this.b1).wait(1).to({regY:20,scaleX:1.12,scaleY:1.12,x:80.1,y:20},7,cjs.Ease.get(-1)).wait(1).to({regY:20.1,scaleX:1,scaleY:1,x:80,y:20.1},5,cjs.Ease.get(1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-16.6,-5,201.1,53.4);


(lib.Symbol32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*280);
	}
	this.frame_281 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(281).call(this.frame_281).wait(1));

	// Layer 1
	this.instance = new lib.Symbol27();
	this.instance.parent = this;
	this.instance.setTransform(0.6,0.5,1.204,1.204,0,0,0,0.5,0.4);
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:285.6,alpha:0},281).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.3,-1.1,288,2);


(lib.Символ1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.Symbol33();
	this.instance.parent = this;
	this.instance.setTransform(431.8,340.7,1.155,1.155,0,4.9,-175.1,0.6,0.4);

	this.instance_1 = new lib.Symbol32();
	this.instance_1.parent = this;
	this.instance_1.setTransform(423.4,346.7,1.155,1.155,0,4.9,-175.1,0.5,0.3);

	this.instance_2 = new lib.Symbol33();
	this.instance_2.parent = this;
	this.instance_2.setTransform(431.8,340,1.075,1.075,0,4.9,-175.1,0.6,0.5);

	this.instance_3 = new lib.Symbol32();
	this.instance_3.parent = this;
	this.instance_3.setTransform(424,345.6,1.075,1.075,0,4.9,-175.1,0.5,0.4);

	this.instance_4 = new lib.Symbol33();
	this.instance_4.parent = this;
	this.instance_4.setTransform(418.3,359.4,1,1,0,4.9,-175.1,0.6,0.4);

	this.instance_5 = new lib.Symbol32();
	this.instance_5.parent = this;
	this.instance_5.setTransform(410.9,364.6,1,1,0,4.9,-175.1,0.6,0.3);

	this.instance_6 = new lib.Symbol34();
	this.instance_6.parent = this;
	this.instance_6.setTransform(455.9,251.4,1.241,1.241,0,0,180,0.7,1);

	this.instance_7 = new lib.Symbol33();
	this.instance_7.parent = this;
	this.instance_7.setTransform(438.2,182.3,1.241,1.241,0,0,180,0.6,0.4);

	this.instance_8 = new lib.Symbol34();
	this.instance_8.parent = this;
	this.instance_8.setTransform(441.1,224.5,1.155,1.155,0,0,180,0.7,1);

	this.instance_9 = new lib.Symbol33();
	this.instance_9.parent = this;
	this.instance_9.setTransform(424.5,206.1,1.155,1.155,0,0,180,0.7,0.4);

	this.instance_10 = new lib.Symbol32();
	this.instance_10.parent = this;
	this.instance_10.setTransform(416.7,212.8,1.155,1.155,0,0,180,0.5,0.3);

	this.instance_11 = new lib.Symbol34();
	this.instance_11.parent = this;
	this.instance_11.setTransform(439.9,213.1,1.075,1.075,0,0,180,0.7,1);

	this.instance_12 = new lib.Symbol33();
	this.instance_12.parent = this;
	this.instance_12.setTransform(424.5,205.3,1.075,1.075,0,0,180,0.7,0.4);

	this.instance_13 = new lib.Symbol32();
	this.instance_13.parent = this;
	this.instance_13.setTransform(417.2,211.6,1.075,1.075,0,0,180,0.5,0.4);

	this.instance_14 = new lib.Symbol34();
	this.instance_14.parent = this;
	this.instance_14.setTransform(427,233.2,1,1,0,0,180,0.7,1);

	this.instance_15 = new lib.Symbol33();
	this.instance_15.parent = this;
	this.instance_15.setTransform(412.7,225.9,1,1,0,0,180,0.7,0.4);

	this.instance_16 = new lib.Symbol32();
	this.instance_16.parent = this;
	this.instance_16.setTransform(405.9,231.7,1,1,0,0,180,0.6,0.3);

	this.instance_17 = new lib.Symbol34();
	this.instance_17.parent = this;
	this.instance_17.setTransform(455.9,310.2,1.241,1.241,0,0,180,0.7,1);

	this.instance_18 = new lib.Symbol33();
	this.instance_18.parent = this;
	this.instance_18.setTransform(438.2,241.1,1.241,1.241,0,0,180,0.6,0.4);

	this.instance_19 = new lib.Symbol32();
	this.instance_19.parent = this;
	this.instance_19.setTransform(429.8,328.4,1.241,1.241,0,0,180,0.5,0.4);

	this.instance_20 = new lib.Symbol34();
	this.instance_20.parent = this;
	this.instance_20.setTransform(441.1,283.3,1.155,1.155,0,0,180,0.7,1);

	this.instance_21 = new lib.Symbol34();
	this.instance_21.parent = this;
	this.instance_21.setTransform(439.9,271.9,1.075,1.075,0,0,180,0.7,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(180));

	// w_1.png
	this.instance_22 = new lib.Символ2();
	this.instance_22.parent = this;
	this.instance_22.setTransform(372.6,226.6,0.959,0.959,-0.5,0,0,122.7,232.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(1).to({regX:106.1,regY:247.5,x:356.8,y:241},0).wait(1).to({x:356.7},0).wait(1).to({y:241.1},0).wait(1).to({rotation:-0.4,x:356.6,y:241.2},0).wait(1).to({x:356.5},0).wait(1).to({rotation:-0.3,x:356.4,y:241.4},0).wait(1).to({y:241.6},0).wait(1).to({rotation:-0.2,x:356.2,y:241.7},0).wait(1).to({rotation:-0.1,x:356,y:242},0).wait(1).to({x:355.8,y:242.2},0).wait(1).to({rotation:0.1,x:355.6,y:242.5},0).wait(1).to({rotation:0.2,x:355.4,y:242.8},0).wait(1).to({rotation:0.3,x:355.1,y:243.2},0).wait(1).to({rotation:0.4,x:354.8,y:243.6},0).wait(1).to({rotation:0.6,x:354.5,y:244},0).wait(1).to({rotation:0.8,x:354.1,y:244.5},0).wait(1).to({rotation:0.9,x:353.8,y:245},0).wait(1).to({rotation:1.1,x:353.3,y:245.5},0).wait(1).to({rotation:1.3,x:353,y:246.1},0).wait(1).to({rotation:1.5,x:352.6,y:246.6},0).wait(1).to({rotation:1.7,x:352.1,y:247.2},0).wait(1).to({rotation:1.9,x:351.7,y:247.8},0).wait(1).to({rotation:2.1,x:351.2,y:248.4},0).wait(1).to({rotation:2.3,x:350.9,y:249},0).wait(1).to({rotation:2.5,x:350.4,y:249.4},0).wait(1).to({rotation:2.7,x:350,y:250},0).wait(1).to({rotation:2.9,x:349.7,y:250.5},0).wait(1).to({rotation:3,x:349.4,y:250.9},0).wait(1).to({rotation:3.2,x:349,y:251.4},0).wait(1).to({rotation:3.3,x:348.8,y:251.7},0).wait(1).to({rotation:3.4,x:348.6,y:252},0).wait(1).to({rotation:3.5,x:348.3,y:252.4},0).wait(1).to({rotation:3.6,x:348.1,y:252.6},0).wait(1).to({rotation:3.7,x:347.9,y:252.9},0).wait(1).to({rotation:3.8,x:347.7,y:253.1},0).wait(1).to({rotation:3.9,x:347.6,y:253.3},0).wait(1).to({x:347.5,y:253.5},0).wait(1).to({rotation:4,x:347.3,y:253.6},0).wait(1).to({x:347.2,y:253.7},0).wait(1).to({rotation:4.1,x:347.1,y:253.9},0).wait(1).to({y:254},0).wait(1).to({x:347,y:254.1},0).wait(2).to({rotation:4.2,y:254},0).wait(1).to({regX:122.6,regY:232.5,x:363.9,y:240.9},0).wait(1).to({regX:106.1,regY:247.5,x:347,y:254.1},0).wait(1).to({rotation:4.1,x:347.1},0).wait(1).to({y:254},0).wait(1).to({x:347.2},0).wait(1).to({x:347.3,y:253.9},0).wait(1).to({rotation:4,x:347.4,y:253.7},0).wait(1).to({rotation:3.9,x:347.5,y:253.6},0).wait(1).to({x:347.6,y:253.3},0).wait(1).to({rotation:3.8,x:347.8,y:253.2},0).wait(1).to({rotation:3.7,x:348,y:252.8},0).wait(1).to({rotation:3.6,x:348.2,y:252.5},0).wait(1).to({rotation:3.5,x:348.5,y:252.2},0).wait(1).to({rotation:3.3,x:348.8,y:251.8},0).wait(1).to({rotation:3.2,x:349.1,y:251.4},0).wait(1).to({rotation:3,x:349.5,y:250.9},0).wait(1).to({rotation:2.8,x:349.8,y:250.4},0).wait(1).to({rotation:2.7,x:350.2,y:249.9},0).wait(1).to({rotation:2.5,x:350.6,y:249.4},0).wait(1).to({rotation:2.3,x:351,y:248.8},0).wait(1).to({rotation:2,x:351.5,y:248.2},0).wait(1).to({rotation:1.8,x:351.9,y:247.6},0).wait(1).to({rotation:1.6,x:352.4,y:247},0).wait(1).to({rotation:1.4,x:352.8,y:246.5},0).wait(1).to({rotation:1.2,x:353.2,y:245.9},0).wait(1).to({rotation:1,x:353.6,y:245.3},0).wait(1).to({rotation:0.9,x:353.9,y:244.8},0).wait(1).to({rotation:0.7,x:354.3,y:244.4},0).wait(1).to({rotation:0.5,x:354.6,y:243.9},0).wait(1).to({rotation:0.4,x:354.9,y:243.5},0).wait(1).to({rotation:0.3,x:355.2,y:243.2},0).wait(1).to({rotation:0.2,x:355.4,y:242.8},0).wait(1).to({rotation:0,x:355.7,y:242.6},0).wait(1).to({x:355.9,y:242.2},0).wait(1).to({rotation:-0.1,x:356.1,y:242},0).wait(1).to({rotation:-0.2,x:356.2,y:241.8},0).wait(1).to({rotation:-0.3,x:356.3,y:241.6},0).wait(1).to({x:356.5,y:241.5},0).wait(1).to({rotation:-0.4,x:356.6,y:241.4},0).wait(1).to({x:356.7,y:241.3},0).wait(1).to({y:241.1},0).wait(1).to({rotation:-0.5,x:356.8},0).wait(2).to({y:241},0).wait(1).to({regX:122.7,regY:232.6,x:372.6,y:226.6},0).wait(1).to({regX:106.1,regY:247.5,x:356.8,y:241},0).wait(1).to({x:356.7},0).wait(1).to({rotation:-0.4,x:356.6,y:241.1},0).wait(1).to({x:356.5,y:241.2},0).wait(1).to({rotation:-0.3,x:356.4,y:241.3},0).wait(1).to({x:356.2,y:241.5},0).wait(1).to({rotation:-0.2,x:356,y:241.7},0).wait(1).to({rotation:-0.1,x:355.7,y:241.9},0).wait(1).to({rotation:0,x:355.4,y:242.2},0).wait(1).to({rotation:0.1,x:355.1,y:242.5},0).wait(1).to({rotation:0.3,x:354.7,y:242.8},0).wait(1).to({rotation:0.4,x:354.2,y:243.2},0).wait(1).to({rotation:0.6,x:353.7,y:243.7},0).wait(1).to({rotation:0.8,x:353.1,y:244.2},0).wait(1).to({rotation:1.1,x:352.6,y:244.7},0).wait(1).to({rotation:1.3,x:351.9,y:245.3},0).wait(1).to({rotation:1.5,x:351.2,y:245.9},0).wait(1).to({rotation:1.8,x:350.4,y:246.6},0).wait(1).to({rotation:2.1,x:349.7,y:247.2},0).wait(1).to({rotation:2.4,x:348.9,y:247.9},0).wait(1).to({rotation:2.7,x:348.1,y:248.6},0).wait(1).to({rotation:3,x:347.3,y:249.3},0).wait(1).to({rotation:3.3,x:346.5,y:249.9},0).wait(1).to({rotation:3.5,x:345.8,y:250.6},0).wait(1).to({rotation:3.8,x:345,y:251.3},0).wait(1).to({rotation:4.1,x:344.3,y:251.9},0).wait(1).to({rotation:4.3,x:343.7,y:252.5},0).wait(1).to({rotation:4.5,x:343,y:253},0).wait(1).to({rotation:4.7,x:342.4,y:253.5},0).wait(1).to({rotation:4.9,x:341.9,y:254},0).wait(1).to({rotation:5.1,x:341.4,y:254.4},0).wait(1).to({rotation:5.3,x:341,y:254.8},0).wait(1).to({rotation:5.4,x:340.6,y:255.2},0).wait(1).to({rotation:5.5,x:340.3,y:255.4},0).wait(1).to({rotation:5.6,x:339.9,y:255.7},0).wait(1).to({rotation:5.7,x:339.7,y:256},0).wait(1).to({rotation:5.8,x:339.4,y:256.1},0).wait(1).to({rotation:5.9,x:339.3,y:256.3},0).wait(1).to({rotation:6,x:339,y:256.5},0).wait(1).to({x:338.9,y:256.6},0).wait(1).to({rotation:6.1,x:338.8,y:256.7},0).wait(1).to({x:338.7,y:256.8},0).wait(2).to({x:338.6,y:256.9},0).wait(1).to({regX:122.7,regY:232.5,x:356,y:244.3},0).wait(1).to({regX:106.1,regY:247.5,x:338.6,y:256.9},0).wait(1).to({x:338.7},0).wait(1).to({y:256.8},0).wait(1).to({rotation:6,x:338.8,y:256.7},0).wait(1).to({x:339,y:256.6},0).wait(1).to({rotation:5.9,x:339.1,y:256.4},0).wait(1).to({rotation:5.8,x:339.4,y:256.2},0).wait(1).to({rotation:5.7,x:339.6,y:256},0).wait(1).to({rotation:5.6,x:339.9,y:255.7},0).wait(1).to({rotation:5.5,x:340.3,y:255.4},0).wait(1).to({rotation:5.4,x:340.6,y:255.1},0).wait(1).to({rotation:5.2,x:341.1,y:254.6},0).wait(1).to({rotation:5,x:341.6,y:254.3},0).wait(1).to({rotation:4.8,x:342.2,y:253.8},0).wait(1).to({rotation:4.6,x:342.8,y:253.2},0).wait(1).to({rotation:4.3,x:343.4,y:252.6},0).wait(1).to({rotation:4.1,x:344.1,y:252},0).wait(1).to({rotation:3.8,x:344.9,y:251.4},0).wait(1).to({rotation:3.5,x:345.6,y:250.7},0).wait(1).to({rotation:3.3,x:346.4,y:250},0).wait(1).to({rotation:3,x:347.2,y:249.3},0).wait(1).to({rotation:2.7,x:348,y:248.6},0).wait(1).to({rotation:2.4,x:348.8,y:248},0).wait(1).to({rotation:2.1,x:349.6,y:247.3},0).wait(1).to({rotation:1.8,x:350.3,y:246.6},0).wait(1).to({rotation:1.6,x:351.1,y:246},0).wait(1).to({rotation:1.3,x:351.7,y:245.5},0).wait(1).to({rotation:1.1,x:352.3,y:244.9},0).wait(1).to({rotation:0.9,x:352.9,y:244.4},0).wait(1).to({rotation:0.7,x:353.4,y:243.9},0).wait(1).to({rotation:0.5,x:353.9,y:243.5},0).wait(1).to({rotation:0.4,x:354.4,y:243.1},0).wait(1).to({rotation:0.2,x:354.7,y:242.7},0).wait(1).to({rotation:0.1,x:355.1,y:242.5},0).wait(1).to({rotation:0,x:355.4,y:242.2},0).wait(1).to({rotation:-0.1,x:355.7,y:241.9},0).wait(1).to({rotation:-0.2,x:355.9,y:241.7},0).wait(1).to({rotation:-0.3,x:356.1,y:241.6},0).wait(1).to({x:356.3,y:241.4},0).wait(1).to({rotation:-0.4,x:356.4,y:241.3},0).wait(1).to({x:356.5,y:241.2},0).wait(1).to({x:356.6,y:241.1},0).wait(1).to({rotation:-0.5,x:356.7},0).wait(1).to({y:241},0).wait(1).to({regX:122.7,regY:232.6,x:372.6,y:226.6},0).wait(1));

	// Слой 5
	this.instance_23 = new lib.Symbol33();
	this.instance_23.parent = this;
	this.instance_23.setTransform(422.1,296.7,1,1,0,9.7,-170.3,0.6,0.4);

	this.instance_24 = new lib.Symbol32();
	this.instance_24.parent = this;
	this.instance_24.setTransform(414.4,301.3,1,1,0,9.7,-170.3,0.5,0.3);

	this.instance_25 = new lib.Symbol32();
	this.instance_25.parent = this;
	this.instance_25.setTransform(431,266.3,1.241,1.241,0,4.7,-175.3,0.5,0.5);

	this.instance_26 = new lib.Symbol33();
	this.instance_26.parent = this;
	this.instance_26.setTransform(426.2,261.1,1.155,1.155,0,4.7,-175.3,0.7,0.4);

	this.instance_27 = new lib.Symbol32();
	this.instance_27.parent = this;
	this.instance_27.setTransform(417.8,267.1,1.155,1.155,0,4.7,-175.3,0.5,0.3);

	this.instance_28 = new lib.Symbol33();
	this.instance_28.parent = this;
	this.instance_28.setTransform(426.3,260.2,1.075,1.075,0,4.7,-175.3,0.6,0.4);

	this.instance_29 = new lib.Symbol32();
	this.instance_29.parent = this;
	this.instance_29.setTransform(418.3,265.9,1.075,1.075,0,4.7,-175.3,0.6,0.4);

	this.instance_30 = new lib.Symbol34();
	this.instance_30.parent = this;
	this.instance_30.setTransform(426.4,288.2,1,1,0,4.7,-175.3,0.7,1);

	this.instance_31 = new lib.Symbol33();
	this.instance_31.parent = this;
	this.instance_31.setTransform(412.8,279.8,1,1,0,4.7,-175.3,0.6,0.4);

	this.instance_32 = new lib.Symbol32();
	this.instance_32.parent = this;
	this.instance_32.setTransform(405.5,285.1,1,1,0,4.7,-175.3,0.5,0.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23}]}).wait(180));

	// Слой 2
	this.instance_33 = new lib.Символ10();
	this.instance_33.parent = this;
	this.instance_33.setTransform(222.6,343.5,1.337,0.837,0,-172.9,7.1,185.5,35.1);
	this.instance_33.alpha = 0.16;
	this.instance_33.compositeOperation = "lighter";

	this.instance_34 = new lib.Символ10();
	this.instance_34.parent = this;
	this.instance_34.setTransform(217.1,324,1.337,1,10.5,0,0,185.5,35.1);
	this.instance_34.alpha = 0.34;
	this.instance_34.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33}]}).wait(180));

	// Символ 10
	this.instance_35 = new lib.Символ10();
	this.instance_35.parent = this;
	this.instance_35.setTransform(242.4,245.3,1.337,0.568,19.7,0,0,185.6,35.1);
	this.instance_35.alpha = 0.148;
	this.instance_35.compositeOperation = "lighter";

	this.instance_36 = new lib.Символ10();
	this.instance_36.parent = this;
	this.instance_36.setTransform(225.2,284.7,1.337,0.568,15.6,0,0,185.6,35.1);
	this.instance_36.alpha = 0.219;
	this.instance_36.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_36},{t:this.instance_35}]}).wait(180));

	// h1.png
	this.instance_37 = new lib.Символ3();
	this.instance_37.parent = this;
	this.instance_37.setTransform(305,219.1,1,1,0,0,0,206,47.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(1).to({regX:142.5,regY:132,x:241.5,y:304},0).wait(5).to({x:241.4},0).wait(1).to({rotation:0.1},0).wait(2).to({x:241.3},0).wait(2).to({rotation:0.2},0).wait(1).to({x:241.2},0).wait(2).to({rotation:0.3,x:241.1},0).wait(1).to({x:241},0).wait(1).to({rotation:0.4,y:303.9},0).wait(1).to({x:240.9,y:304},0).wait(1).to({rotation:0.5,x:240.8,y:303.9},0).wait(1).to({y:304},0).wait(1).to({rotation:0.6,x:240.7,y:303.9},0).wait(1).to({x:240.6},0).wait(1).to({rotation:0.7,x:240.5},0).wait(3).to({rotation:0.8,x:240.4},0).wait(1).to({x:240.3},0).wait(2).to({rotation:0.9},0).wait(2).to({x:240.2},0).wait(2).to({rotation:1},0).wait(1).to({x:240.1},0).wait(6).to({regX:206.1,regY:47,x:305.1,y:220.1},0).wait(1).to({regX:142.5,regY:132,x:240,y:304},0).wait(2).to({y:303.9},0).wait(1).to({x:240.1},0).wait(2).to({y:304},0).wait(1).to({rotation:0.9,y:303.9},0).wait(2).to({x:240.2,y:304},0).wait(2).to({rotation:0.8,x:240.3,y:303.9},0).wait(1).to({y:304},0).wait(2).to({rotation:0.7,x:240.4},0).wait(1).to({x:240.5},0).wait(2).to({rotation:0.6,x:240.6},0).wait(2).to({rotation:0.5,x:240.7},0).wait(1).to({x:240.8},0).wait(1).to({rotation:0.4,x:240.9},0).wait(2).to({rotation:0.3,x:241},0).wait(2).to({rotation:0.2,x:241.1},0).wait(1).to({x:241.2},0).wait(1).to({y:304.1},0).wait(1).to({rotation:0.1,y:304},0).wait(1).to({x:241.3},0).wait(1).to({y:304.1},0).wait(1).to({x:241.4},0).wait(1).to({y:304},0).wait(1).to({rotation:0},0).wait(1).to({y:304.1},0).wait(1).to({y:304},0).wait(1).to({y:304.1},0).wait(1).to({x:241.5,y:304},0).wait(3).to({regX:206,regY:47.1,x:305,y:219.1},0).wait(1).to({regX:142.5,regY:132,x:241.5,y:304},0).wait(5).to({x:241.4},0).wait(1).to({rotation:0.1},0).wait(2).to({x:241.3},0).wait(2).to({rotation:0.2},0).wait(1).to({x:241.2},0).wait(2).to({rotation:0.3,x:241.1},0).wait(1).to({x:241},0).wait(1).to({rotation:0.4,y:303.9},0).wait(1).to({x:240.9,y:304},0).wait(1).to({rotation:0.5,x:240.8,y:303.9},0).wait(1).to({y:304},0).wait(1).to({rotation:0.6,x:240.7,y:303.9},0).wait(1).to({x:240.6},0).wait(1).to({rotation:0.7,x:240.5},0).wait(3).to({rotation:0.8,x:240.4},0).wait(1).to({x:240.3},0).wait(2).to({rotation:0.9},0).wait(2).to({x:240.2},0).wait(2).to({rotation:1},0).wait(1).to({x:240.1},0).wait(6).to({regX:206.1,regY:47,x:305.1,y:220.1},0).wait(1).to({regX:142.5,regY:132,x:240,y:304},0).wait(3).to({y:303.9},0).wait(2).to({x:240.1},0).wait(1).to({y:304},0).wait(1).to({y:303.9},0).wait(1).to({y:304},0).wait(1).to({y:303.9},0).wait(1).to({rotation:0.9,y:304},0).wait(1).to({y:303.9},0).wait(1).to({x:240.2},0).wait(1).to({y:304},0).wait(3).to({rotation:0.8,x:240.3},0).wait(4).to({rotation:0.7,x:240.4},0).wait(2).to({x:240.5,y:303.9},0).wait(1).to({y:304},0).wait(1).to({rotation:0.6,x:240.6},0).wait(2).to({x:240.7},0).wait(1).to({rotation:0.5},0).wait(2).to({x:240.8},0).wait(1).to({rotation:0.4},0).wait(1).to({x:240.9},0).wait(2).to({rotation:0.3,x:241},0).wait(2).to({x:241.1},0).wait(2).to({rotation:0.2},0).wait(2).to({x:241.2},0).wait(3).to({rotation:0.1,x:241.3},0).wait(3).to({y:304.1},0).wait(1).to({y:304},0).wait(1).to({x:241.4},0).wait(1).to({x:241.3,y:304.1},0).wait(1).to({rotation:0,x:241.4,y:304},0).wait(1).to({y:304.1},0).wait(1).to({y:304},0).wait(2).to({y:304.1},0).wait(2).to({x:241.5,y:304},0).wait(5).to({regX:206,regY:47.1,x:305,y:219.1},0).wait(1));

	// telo.png
	this.instance_38 = new lib.Символ8();
	this.instance_38.parent = this;
	this.instance_38.setTransform(308.5,263.5,1,1,0,0,0,116.5,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(9).to({x:308.4},0).wait(3).to({skewX:-0.1},0).wait(2).to({x:308.3},0).wait(3).to({x:308.2},0).wait(3).to({skewX:-0.2},0).wait(2).to({x:308.1},0).wait(4).to({x:308},0).wait(4).to({x:307.9},0).wait(1).to({skewX:-0.3,x:308},0).wait(2).to({x:307.9},0).wait(13).to({x:308},0).wait(1).to({skewX:-0.2},0).wait(5).to({x:308.1},0).wait(4).to({x:308.2},0).wait(1).to({skewX:-0.1},0).wait(2).to({x:308.3},0).wait(5).to({x:308.4},0).wait(2).to({skewX:0},0).wait(4).to({x:308.5},0).wait(18).to({x:308.4},0).wait(3).to({skewX:-0.1},0).wait(2).to({x:308.3},0).wait(3).to({x:308.2},0).wait(3).to({skewX:-0.2},0).wait(2).to({x:308.1},0).wait(4).to({x:308},0).wait(4).to({x:307.9},0).wait(1).to({skewX:-0.3,x:308},0).wait(2).to({x:307.9},0).wait(16).to({x:308},0).wait(3).to({skewX:-0.2},0).wait(7).to({x:308.1},0).wait(7).to({x:308.2},0).wait(1).to({skewX:-0.1},0).wait(4).to({x:308.3},0).wait(6).to({x:308.4},0).wait(3).to({skewX:0},0).wait(6).to({x:308.5},0).wait(15));

	// plash.png
	this.instance_39 = new lib.Символ9();
	this.instance_39.parent = this;
	this.instance_39.setTransform(235.5,272,1,1,0,0,0,50.5,23);

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(1).to({regX:47.6,regY:20.2,x:232.6,y:269.2},0).wait(38).to({regX:50.5,regY:23,x:235.5,y:272},0).wait(1).to({regX:47.6,regY:20.2,x:232.6,y:269.2},0).wait(39).to({regX:50.5,regY:23,x:235.5,y:272},0).wait(1).to({regX:47.6,regY:20.2,x:232.6,y:269.2},0).wait(38).to({regX:50.5,regY:23,x:235.5,y:272},0).wait(1).to({regX:47.6,regY:20.2,x:232.6,y:269.2},0).wait(60).to({regX:50.5,regY:23,x:235.5,y:272},0).wait(1));

	// bird.png
	this.instance_40 = new lib.Символ4();
	this.instance_40.parent = this;
	this.instance_40.setTransform(212.7,161.7,1,1,1.7,0,0,57.6,95);

	this.timeline.addTween(cjs.Tween.get(this.instance_40).wait(1).to({regX:57.5,x:212.6},0).wait(5).to({rotation:1.6},0).wait(2).to({x:212.5},0).wait(1).to({y:161.8},0).wait(1).to({rotation:1.5,x:212.4},0).wait(2).to({x:212.3},0).wait(1).to({rotation:1.4,y:161.9},0).wait(1).to({rotation:1.3,x:212.2},0).wait(1).to({x:212.1,y:162},0).wait(1).to({rotation:1.2,x:212,y:162.1},0).wait(2).to({rotation:1.1,x:211.8,y:162.2},0).wait(1).to({rotation:1},0).wait(1).to({rotation:0.9,x:211.7,y:162.3},0).wait(1).to({x:211.6},0).wait(1).to({rotation:0.8,x:211.4,y:162.4},0).wait(1).to({rotation:0.7},0).wait(1).to({rotation:0.6,x:211.3,y:162.5},0).wait(1).to({x:211.2},0).wait(1).to({rotation:0.5,x:211.1,y:162.6},0).wait(1).to({rotation:0.4,x:211},0).wait(1).to({x:210.9,y:162.7},0).wait(1).to({rotation:0.3},0).wait(1).to({x:210.8,y:162.8},0).wait(1).to({rotation:0.2,x:210.7},0).wait(3).to({rotation:0.1,x:210.6,y:162.9},0).wait(2).to({x:210.5},0).wait(2).to({rotation:0},0).wait(6).to({y:163},0).wait(5).to({x:210.6},0).wait(1).to({rotation:0.1},0).wait(1).to({y:162.9},0).wait(2).to({x:210.7},0).wait(1).to({rotation:0.2},0).wait(2).to({x:210.8,y:162.8},0).wait(1).to({rotation:0.3,x:210.9},0).wait(1).to({x:211},0).wait(1).to({rotation:0.4,y:162.7},0).wait(1).to({rotation:0.5,x:211.1,y:162.6},0).wait(1).to({x:211.2},0).wait(1).to({rotation:0.6,x:211.3},0).wait(1).to({rotation:0.7,x:211.4,y:162.5},0).wait(1).to({x:211.5},0).wait(1).to({rotation:0.8,x:211.6,y:162.4},0).wait(1).to({rotation:0.9,x:211.7},0).wait(1).to({rotation:1,y:162.3},0).wait(1).to({x:211.9,y:162.2},0).wait(1).to({rotation:1.1},0).wait(1).to({rotation:1.2,x:212,y:162.1},0).wait(1).to({x:212.1},0).wait(1).to({rotation:1.3,x:212.2},0).wait(1).to({y:162},0).wait(1).to({rotation:1.4,x:212.3,y:161.9},0).wait(1).to({x:212.4},0).wait(1).to({rotation:1.5},0).wait(1).to({x:212.5,y:161.8},0).wait(1).to({rotation:1.6},0).wait(1).to({x:212.6},0).wait(3).to({y:161.7},0).wait(1).to({rotation:1.7,x:212.7},0).wait(1).to({x:212.6},0).wait(2).to({x:212.7},0).wait(3).to({regX:57.6},0).wait(1).to({regX:57.5,x:212.6},0).wait(6).to({rotation:1.6},0).wait(2).to({x:212.5,y:161.8},0).wait(1).to({rotation:1.5},0).wait(1).to({x:212.4},0).wait(1).to({x:212.3},0).wait(1).to({rotation:1.4},0).wait(1).to({x:212.2,y:161.9},0).wait(1).to({rotation:1.3},0).wait(1).to({rotation:1.2,x:212.1,y:162},0).wait(1).to({x:212,y:162.1},0).wait(1).to({rotation:1.1,x:211.9},0).wait(1).to({rotation:1,x:211.8,y:162.2},0).wait(1).to({x:211.7},0).wait(1).to({rotation:0.9,x:211.6,y:162.3},0).wait(1).to({rotation:0.8,x:211.5},0).wait(1).to({rotation:0.7,x:211.4,y:162.4},0).wait(1).to({x:211.3},0).wait(1).to({rotation:0.6,x:211.2,y:162.5},0).wait(1).to({rotation:0.5,x:211.1,y:162.6},0).wait(1).to({x:211},0).wait(1).to({rotation:0.4},0).wait(1).to({x:210.9,y:162.7},0).wait(1).to({rotation:0.3},0).wait(1).to({x:210.8},0).wait(1).to({rotation:0.2,y:162.8},0).wait(1).to({x:210.7},0).wait(2).to({rotation:0.1,x:210.6},0).wait(1).to({y:162.9},0).wait(1).to({x:210.5},0).wait(2).to({rotation:0},0).wait(1).to({y:163},0).wait(1).to({y:162.9},0).wait(4).to({y:163},0).wait(5).to({x:210.6},0).wait(1).to({rotation:0.1},0).wait(1).to({y:162.9},0).wait(2).to({x:210.7},0).wait(1).to({rotation:0.2},0).wait(2).to({x:210.8,y:162.8},0).wait(1).to({rotation:0.3,x:210.9},0).wait(1).to({x:211},0).wait(1).to({rotation:0.4,y:162.7},0).wait(1).to({rotation:0.5,x:211.1,y:162.6},0).wait(1).to({x:211.2},0).wait(1).to({rotation:0.6,x:211.3},0).wait(1).to({rotation:0.7,x:211.4,y:162.5},0).wait(1).to({x:211.5},0).wait(1).to({rotation:0.8,x:211.6,y:162.4},0).wait(1).to({rotation:0.9,x:211.7},0).wait(1).to({rotation:1,y:162.3},0).wait(1).to({x:211.9,y:162.2},0).wait(1).to({rotation:1.1},0).wait(1).to({rotation:1.2,x:212,y:162.1},0).wait(1).to({x:212.1},0).wait(1).to({rotation:1.3,x:212.2},0).wait(1).to({y:162},0).wait(1).to({rotation:1.4,x:212.3,y:161.9},0).wait(1).to({x:212.4},0).wait(1).to({rotation:1.5},0).wait(1).to({x:212.5,y:161.8},0).wait(1).to({rotation:1.6},0).wait(1).to({x:212.6},0).wait(3).to({y:161.7},0).wait(1).to({rotation:1.7,x:212.7},0).wait(1).to({x:212.6},0).wait(2).to({x:212.7},0).wait(3).to({regX:57.6},0).wait(1));

	// w2_2.png
	this.instance_41 = new lib.Символ5();
	this.instance_41.parent = this;
	this.instance_41.setTransform(86.6,248.8,1,1,2,0,0,93,191);

	this.timeline.addTween(cjs.Tween.get(this.instance_41).wait(1).to({regX:123.5,rotation:1.9,x:117.1,y:249.8},0).wait(3).to({x:117.2,y:249.9},0).wait(1).to({x:117.3},0).wait(1).to({x:117.4,y:250},0).wait(1).to({rotation:1.8,x:117.5,y:250.1},0).wait(1).to({x:117.7,y:250.2},0).wait(1).to({rotation:1.7,x:117.9,y:250.3},0).wait(1).to({rotation:1.6,x:118.1,y:250.4},0).wait(1).to({x:118.3,y:250.6},0).wait(1).to({rotation:1.5,x:118.6,y:250.8},0).wait(1).to({rotation:1.4,x:118.8,y:251},0).wait(1).to({rotation:1.3,x:119.2,y:251.2},0).wait(1).to({rotation:1.2,x:119.5,y:251.4},0).wait(1).to({rotation:1.1,x:119.9,y:251.6},0).wait(1).to({rotation:1,x:120.3,y:251.8},0).wait(1).to({rotation:0.9,x:120.6,y:252.1},0).wait(1).to({rotation:0.8,x:120.9,y:252.3},0).wait(1).to({rotation:0.7,x:121.2,y:252.6},0).wait(1).to({rotation:0.6,x:121.6,y:252.8},0).wait(1).to({rotation:0.5,x:121.8,y:252.9},0).wait(1).to({rotation:0.4,x:122.1,y:253.1},0).wait(1).to({x:122.3,y:253.2},0).wait(1).to({rotation:0.3,x:122.6,y:253.4},0).wait(1).to({rotation:0.2,x:122.7,y:253.5},0).wait(1).to({x:122.9,y:253.6},0).wait(1).to({rotation:0.1,x:123.1,y:253.7},0).wait(1).to({x:123.2,y:253.8},0).wait(1).to({x:123.3},0).wait(1).to({x:123.4,y:253.9},0).wait(1).to({rotation:0},0).wait(1).to({x:123.5,y:254},0).wait(3).to({regX:93,x:93},0).wait(1).to({regX:123.5,x:123.5},0).wait(3).to({y:253.9},0).wait(1).to({rotation:0.1,x:123.4},0).wait(1).to({y:253.8},0).wait(1).to({x:123.3},0).wait(1).to({rotation:0.2,y:253.7},0).wait(1).to({y:253.6},0).wait(1).to({rotation:0.3,x:123.2,y:253.5},0).wait(1).to({x:123.1,y:253.3},0).wait(1).to({rotation:0.4,y:253.2},0).wait(1).to({rotation:0.5,x:123,y:253},0).wait(1).to({x:122.8,y:252.8},0).wait(1).to({rotation:0.6,x:122.7,y:252.7},0).wait(1).to({rotation:0.7,x:122.6,y:252.5},0).wait(1).to({rotation:0.8,x:122.5,y:252.3},0).wait(1).to({rotation:0.9,x:122.4,y:252},0).wait(1).to({rotation:1,x:122.3,y:251.8},0).wait(1).to({rotation:1.1,x:122.1,y:251.6},0).wait(1).to({rotation:1.2,x:122,y:251.4},0).wait(1).to({rotation:1.3,x:121.9,y:251.2},0).wait(1).to({rotation:1.4,x:121.8,y:251},0).wait(1).to({rotation:1.5,x:121.7,y:250.9},0).wait(1).to({x:121.6,y:250.7},0).wait(1).to({rotation:1.6,x:121.5,y:250.6},0).wait(1).to({rotation:1.7,y:250.4},0).wait(1).to({x:121.4,y:250.3},0).wait(1).to({rotation:1.8,x:121.3,y:250.2},0).wait(1).to({y:250.1},0).wait(1).to({x:121.2,y:250},0).wait(1).to({rotation:1.9},0).wait(1).to({y:249.9},0).wait(2).to({x:121.1},0).wait(1).to({y:249.8},0).wait(3).to({regX:93,rotation:2,x:90.6,y:248.8},0).wait(1).to({regX:123.5,rotation:1.9,x:121.1,y:249.8},0).wait(2).to({y:249.9},0).wait(1).to({y:249.8},0).wait(1).to({y:249.9},0).wait(1).to({x:121.2},0).wait(1).to({y:250},0).wait(1).to({rotation:1.8},0).wait(1).to({x:121.3,y:250.1},0).wait(2).to({rotation:1.7,x:121.4,y:250.2},0).wait(1).to({y:250.3},0).wait(1).to({x:121.5,y:250.4},0).wait(1).to({rotation:1.6,y:250.6},0).wait(1).to({rotation:1.5,x:121.6,y:250.7},0).wait(1).to({x:121.7,y:250.9},0).wait(1).to({rotation:1.4,y:251},0).wait(1).to({rotation:1.3,x:121.8,y:251.1},0).wait(1).to({x:121.9,y:251.3},0).wait(1).to({rotation:1.2,x:122,y:251.5},0).wait(1).to({rotation:1.1,x:122.2,y:251.6},0).wait(1).to({rotation:1,x:122.3,y:251.8},0).wait(1).to({rotation:0.9,x:122.4,y:252},0).wait(1).to({y:252.2},0).wait(1).to({rotation:0.8,x:122.6,y:252.3},0).wait(1).to({rotation:0.7,x:122.7,y:252.5},0).wait(1).to({rotation:0.6,x:122.8,y:252.7},0).wait(1).to({y:252.8},0).wait(1).to({rotation:0.5,x:122.9,y:253},0).wait(1).to({rotation:0.4,x:123,y:253.1},0).wait(1).to({y:253.2},0).wait(1).to({rotation:0.3,x:123.1,y:253.3},0).wait(1).to({x:123.2,y:253.4},0).wait(1).to({rotation:0.2,y:253.5},0).wait(1).to({x:123.3,y:253.6},0).wait(1).to({y:253.7},0).wait(1).to({rotation:0.1},0).wait(1).to({x:123.4,y:253.8},0).wait(2).to({y:253.9},0).wait(1).to({rotation:0},0).wait(1).to({x:123.5},0).wait(1).to({y:254},0).wait(4).to({regX:93,x:93},0).wait(1).to({regX:123.5,x:123.5},0).wait(4).to({x:123.4,y:253.9},0).wait(2).to({rotation:0.1},0).wait(1).to({x:123.3},0).wait(1).to({x:123.2,y:253.8},0).wait(2).to({x:123.1,y:253.7},0).wait(1).to({rotation:0.2,x:123,y:253.6},0).wait(1).to({x:122.9},0).wait(1).to({x:122.8,y:253.5},0).wait(1).to({rotation:0.3,x:122.6,y:253.4},0).wait(1).to({x:122.5,y:253.3},0).wait(1).to({rotation:0.4,x:122.3,y:253.2},0).wait(1).to({x:122.2,y:253.1},0).wait(1).to({rotation:0.5,x:122,y:253},0).wait(1).to({x:121.8,y:252.9},0).wait(1).to({rotation:0.6,x:121.6,y:252.8},0).wait(1).to({x:121.4,y:252.6},0).wait(1).to({rotation:0.7,x:121.2,y:252.5},0).wait(1).to({rotation:0.8,x:121,y:252.4},0).wait(1).to({x:120.8,y:252.3},0).wait(1).to({rotation:0.9,x:120.6,y:252.1},0).wait(1).to({rotation:1,x:120.4,y:251.9},0).wait(1).to({x:120.2,y:251.8},0).wait(1).to({rotation:1.1,x:119.9,y:251.6},0).wait(1).to({rotation:1.2,x:119.7,y:251.5},0).wait(1).to({x:119.5,y:251.4},0).wait(1).to({rotation:1.3,x:119.2,y:251.2},0).wait(1).to({x:119,y:251.1},0).wait(1).to({rotation:1.4,x:118.9,y:251},0).wait(1).to({rotation:1.5,x:118.7,y:250.9},0).wait(1).to({x:118.6,y:250.8},0).wait(1).to({rotation:1.6,x:118.4,y:250.7},0).wait(1).to({x:118.3,y:250.6},0).wait(1).to({x:118.1,y:250.5},0).wait(1).to({rotation:1.7,x:118,y:250.4},0).wait(1).to({x:117.9,y:250.3},0).wait(1).to({x:117.8,y:250.2},0).wait(1).to({rotation:1.8,x:117.7,y:250.1},0).wait(1).to({x:117.6},0).wait(1).to({x:117.5},0).wait(1).to({x:117.4,y:250},0).wait(1).to({rotation:1.9},0).wait(1).to({x:117.3,y:249.9},0).wait(2).to({x:117.2},0).wait(2).to({x:117.1,y:249.8},0).wait(4).to({rotation:2},0).wait(1).to({regX:93,x:86.6,y:248.8},0).wait(1));

	// w2_1.png
	this.instance_42 = new lib.Символ6();
	this.instance_42.parent = this;
	this.instance_42.setTransform(112.1,160.1,1,1,2.2,0,0,66.5,60.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(1).to({regY:60.5,y:160},0).wait(2).to({x:112.2,y:160.1},0).wait(2).to({rotation:2.1},0).wait(1).to({x:112.3},0).wait(1).to({y:160.2},0).wait(1).to({rotation:2,x:112.4,y:160.3},0).wait(1).to({rotation:1.9,x:112.5},0).wait(1).to({y:160.4},0).wait(1).to({rotation:1.8,x:112.6,y:160.5},0).wait(1).to({rotation:1.7,x:112.8},0).wait(1).to({rotation:1.6,x:112.9,y:160.7},0).wait(1).to({rotation:1.5,x:113.1,y:160.9},0).wait(1).to({rotation:1.4,x:113.2,y:161},0).wait(1).to({rotation:1.3,x:113.4,y:161.1},0).wait(1).to({rotation:1.1,x:113.5,y:161.2},0).wait(1).to({rotation:1,x:113.7,y:161.3},0).wait(1).to({rotation:0.9,x:113.8,y:161.5},0).wait(1).to({rotation:0.8,x:114,y:161.6},0).wait(1).to({rotation:0.7,x:114.1,y:161.7},0).wait(1).to({rotation:0.6,x:114.3,y:161.8},0).wait(1).to({rotation:0.5,x:114.4,y:161.9},0).wait(1).to({rotation:0.4,x:114.5,y:162},0).wait(1).to({rotation:0.3,x:114.6,y:162.1},0).wait(1).to({y:162.2},0).wait(1).to({rotation:0.2,x:114.7},0).wait(1).to({x:114.8,y:162.3},0).wait(1).to({rotation:0.1},0).wait(1).to({x:114.9,y:162.4},0).wait(2).to({rotation:0},0).wait(1).to({x:115},0).wait(3).to({y:162.5},0).wait(5).to({rotation:0.1,y:162.4},0).wait(1).to({x:114.9},0).wait(2).to({rotation:0.2,y:162.3},0).wait(1).to({x:114.8,y:162.2},0).wait(1).to({rotation:0.3},0).wait(1).to({rotation:0.4,y:162.1},0).wait(1).to({x:114.7,y:162},0).wait(1).to({rotation:0.5,y:161.9},0).wait(1).to({rotation:0.6,x:114.6,y:161.8},0).wait(1).to({rotation:0.7,y:161.7},0).wait(1).to({rotation:0.8,x:114.5,y:161.6},0).wait(1).to({rotation:0.9,y:161.5},0).wait(1).to({rotation:1,x:114.4,y:161.4},0).wait(1).to({rotation:1.1,x:114.3,y:161.3},0).wait(1).to({rotation:1.3,x:114.2,y:161.1},0).wait(1).to({rotation:1.4,y:161},0).wait(1).to({rotation:1.5,x:114.1,y:160.9},0).wait(1).to({rotation:1.6,x:114,y:160.8},0).wait(1).to({rotation:1.7,x:113.9,y:160.7},0).wait(1).to({y:160.6},0).wait(1).to({rotation:1.8,y:160.5},0).wait(1).to({rotation:1.9,x:113.8,y:160.4},0).wait(2).to({rotation:2,x:113.7,y:160.3},0).wait(1).to({y:160.2},0).wait(1).to({rotation:2.1},0).wait(1).to({x:113.6},0).wait(1).to({x:113.7},0).wait(1).to({rotation:2.2,x:113.6,y:160.1},0).wait(5).to({regY:60.6},0).wait(1).to({regY:60.5,y:160},0).wait(3).to({y:160.1},0).wait(1).to({y:160},0).wait(1).to({x:113.7,y:160.1},0).wait(1).to({rotation:2.1,x:113.6},0).wait(1).to({x:113.7,y:160.2},0).wait(1).to({x:113.6},0).wait(1).to({rotation:2,x:113.7},0).wait(1).to({y:160.3},0).wait(1).to({rotation:1.9},0).wait(1).to({y:160.4},0).wait(1).to({rotation:1.8,x:113.8},0).wait(1).to({rotation:1.7,y:160.5},0).wait(1).to({y:160.6},0).wait(1).to({rotation:1.6,y:160.7},0).wait(1).to({rotation:1.5,x:113.9,y:160.8},0).wait(1).to({rotation:1.4,x:114,y:160.9},0).wait(1).to({rotation:1.3,y:161},0).wait(1).to({rotation:1.2,y:161.1},0).wait(1).to({x:114.1,y:161.2},0).wait(1).to({rotation:1.1,y:161.3},0).wait(1).to({rotation:1,y:161.4},0).wait(1).to({rotation:0.9,x:114.2,y:161.5},0).wait(1).to({rotation:0.8,y:161.6},0).wait(1).to({rotation:0.7,y:161.7},0).wait(1).to({rotation:0.6,x:114.3,y:161.8},0).wait(1).to({y:161.9},0).wait(1).to({rotation:0.5},0).wait(1).to({rotation:0.4,y:162},0).wait(2).to({rotation:0.3,x:114.4,y:162.1},0).wait(1).to({y:162.2},0).wait(1).to({rotation:0.2},0).wait(2).to({rotation:0.1,y:162.3},0).wait(1).to({x:114.5},0).wait(2).to({y:162.4},0).wait(1).to({rotation:0},0).wait(6).to({y:162.5},0).wait(5).to({x:114.4},0).wait(2).to({rotation:0.1,y:162.4},0).wait(3).to({x:114.3},0).wait(1).to({rotation:0.2},0).wait(1).to({y:162.3},0).wait(1).to({x:114.2},0).wait(1).to({rotation:0.3,y:162.2},0).wait(2).to({rotation:0.4,x:114.1,y:162.1},0).wait(1).to({y:162},0).wait(1).to({rotation:0.5,x:114},0).wait(1).to({x:113.9,y:161.9},0).wait(1).to({rotation:0.6,y:161.8},0).wait(1).to({x:113.8},0).wait(1).to({rotation:0.7,x:113.7,y:161.7},0).wait(1).to({rotation:0.8,x:113.6,y:161.6},0).wait(1).to({rotation:0.9},0).wait(1).to({x:113.5,y:161.5},0).wait(1).to({rotation:1,x:113.4,y:161.4},0).wait(1).to({rotation:1.1,x:113.3,y:161.3},0).wait(1).to({rotation:1.2,x:113.2,y:161.2},0).wait(2).to({rotation:1.3,x:113.1,y:161.1},0).wait(1).to({rotation:1.4,x:113,y:161},0).wait(1).to({rotation:1.5,x:112.9,y:160.9},0).wait(1).to({y:160.8},0).wait(1).to({rotation:1.6,x:112.7},0).wait(1).to({rotation:1.7,y:160.7},0).wait(1).to({x:112.6,y:160.6},0).wait(1).to({rotation:1.8},0).wait(1).to({x:112.5,y:160.5},0).wait(1).to({rotation:1.9,y:160.4},0).wait(1).to({x:112.4},0).wait(2).to({rotation:2,x:112.3,y:160.3},0).wait(2).to({y:160.2},0).wait(1).to({rotation:2.1,x:112.2},0).wait(4).to({rotation:2.2,y:160.1},0).wait(1).to({x:112.1},0).wait(7).to({regY:60.6},0).wait(1));

	// w_1_2.png
	this.instance_43 = new lib.Символ7();
	this.instance_43.parent = this;
	this.instance_43.setTransform(290.7,125.6,1,1,-2.2,0,0,89.1,69);

	this.timeline.addTween(cjs.Tween.get(this.instance_43).wait(1).to({regX:89,x:290.6,y:125.5},0).wait(1).to({y:125.6},0).wait(3).to({rotation:-2.1},0).wait(1).to({y:125.7},0).wait(2).to({y:125.8},0).wait(1).to({rotation:-2,y:125.9},0).wait(2).to({rotation:-1.9,y:126.1},0).wait(1).to({y:126.2},0).wait(1).to({rotation:-1.8,y:126.3},0).wait(1).to({y:126.4},0).wait(1).to({rotation:-1.7,y:126.6},0).wait(1).to({rotation:-1.6,x:290.7,y:126.7},0).wait(1).to({rotation:-1.5,y:126.9},0).wait(1).to({rotation:-1.4,x:290.6,y:127.1},0).wait(1).to({rotation:-1.3,x:290.7,y:127.3},0).wait(1).to({rotation:-1.2,y:127.5},0).wait(1).to({rotation:-1.1,x:290.8,y:127.7},0).wait(1).to({rotation:-1,x:290.7,y:127.9},0).wait(1).to({x:290.8,y:128.1},0).wait(1).to({rotation:-0.9,y:128.2},0).wait(1).to({rotation:-0.8,y:128.4},0).wait(1).to({rotation:-0.7,y:128.6},0).wait(1).to({rotation:-0.6,y:128.8},0).wait(1).to({rotation:-0.5,y:128.9},0).wait(1).to({y:129.1},0).wait(1).to({rotation:-0.4,x:290.9,y:129.2},0).wait(1).to({rotation:-0.3,x:290.8,y:129.3},0).wait(1).to({x:290.9,y:129.4},0).wait(1).to({rotation:-0.2,y:129.5},0).wait(1).to({y:129.6},0).wait(1).to({y:129.7},0).wait(1).to({rotation:-0.1},0).wait(1).to({y:129.8},0).wait(1).to({y:129.9},0).wait(2).to({rotation:0},0).wait(2).to({y:130},0).wait(3).to({x:291},0).wait(3).to({y:129.9},0).wait(3).to({rotation:-0.1},0).wait(1).to({y:129.8},0).wait(1).to({y:129.7},0).wait(1).to({rotation:-0.2},0).wait(1).to({y:129.5},0).wait(1).to({rotation:-0.3,x:290.9},0).wait(1).to({x:291,y:129.3},0).wait(1).to({rotation:-0.4,x:290.9,y:129.2},0).wait(1).to({rotation:-0.5,y:129.1},0).wait(1).to({y:128.9},0).wait(1).to({rotation:-0.6,y:128.8},0).wait(1).to({rotation:-0.7,y:128.6},0).wait(1).to({rotation:-0.8,y:128.4},0).wait(1).to({rotation:-0.9,y:128.2},0).wait(1).to({rotation:-1,y:128},0).wait(1).to({rotation:-1.1,x:290.8,y:127.8},0).wait(1).to({rotation:-1.2,x:290.9,y:127.6},0).wait(1).to({rotation:-1.3,x:290.8,y:127.4},0).wait(1).to({rotation:-1.4,y:127.2},0).wait(1).to({rotation:-1.5,x:290.7,y:127},0).wait(1).to({rotation:-1.6,y:126.8},0).wait(1).to({y:126.6},0).wait(1).to({rotation:-1.7,y:126.5},0).wait(1).to({rotation:-1.8,y:126.4},0).wait(1).to({y:126.3},0).wait(1).to({rotation:-1.9,y:126.1},0).wait(2).to({rotation:-2,y:125.9},0).wait(2).to({rotation:-2.1,y:125.8},0).wait(1).to({y:125.7},0).wait(3).to({rotation:-2.2,y:125.6},0).wait(3).to({y:125.5},0).wait(2).to({regX:89.1,y:125.6},0).wait(1).to({regX:89,x:290.6,y:125.5},0).wait(1).to({y:125.6},0).wait(3).to({rotation:-2.1},0).wait(1).to({y:125.7},0).wait(2).to({y:125.8},0).wait(1).to({rotation:-2,y:125.9},0).wait(2).to({rotation:-1.9,y:126.1},0).wait(1).to({y:126.2},0).wait(1).to({rotation:-1.8,y:126.3},0).wait(1).to({y:126.4},0).wait(1).to({rotation:-1.7,y:126.6},0).wait(1).to({rotation:-1.6,x:290.7,y:126.7},0).wait(1).to({rotation:-1.5,y:126.9},0).wait(1).to({rotation:-1.4,x:290.6,y:127.1},0).wait(1).to({rotation:-1.3,x:290.7,y:127.3},0).wait(1).to({rotation:-1.2,y:127.5},0).wait(1).to({rotation:-1.1,x:290.8,y:127.7},0).wait(1).to({rotation:-1,x:290.7,y:127.9},0).wait(1).to({x:290.8,y:128.1},0).wait(1).to({rotation:-0.9,y:128.2},0).wait(1).to({rotation:-0.8,y:128.4},0).wait(1).to({rotation:-0.7,y:128.6},0).wait(1).to({rotation:-0.6,y:128.8},0).wait(1).to({rotation:-0.5,y:128.9},0).wait(1).to({y:129.1},0).wait(1).to({rotation:-0.4,x:290.9,y:129.2},0).wait(1).to({rotation:-0.3,x:290.8,y:129.3},0).wait(1).to({x:290.9,y:129.4},0).wait(1).to({rotation:-0.2,y:129.5},0).wait(1).to({y:129.6},0).wait(1).to({y:129.7},0).wait(1).to({rotation:-0.1},0).wait(1).to({y:129.8},0).wait(1).to({y:129.9},0).wait(2).to({rotation:0},0).wait(2).to({y:130},0).wait(3).to({x:291},0).wait(4).to({y:129.9},0).wait(2).to({rotation:-0.1},0).wait(1).to({y:129.8},0).wait(1).to({y:129.7},0).wait(1).to({rotation:-0.2},0).wait(1).to({y:129.6},0).wait(1).to({rotation:-0.3,y:129.5},0).wait(1).to({x:290.9,y:129.4},0).wait(1).to({rotation:-0.4,y:129.2},0).wait(1).to({x:291,y:129.1},0).wait(1).to({rotation:-0.5,x:290.9,y:129},0).wait(1).to({rotation:-0.6,y:128.8},0).wait(1).to({rotation:-0.7,y:128.6},0).wait(1).to({rotation:-0.8,y:128.4},0).wait(1).to({rotation:-0.9,y:128.2},0).wait(1).to({rotation:-1,y:128.1},0).wait(1).to({x:290.8,y:127.9},0).wait(1).to({rotation:-1.1,x:290.9,y:127.7},0).wait(1).to({rotation:-1.2,x:290.8,y:127.5},0).wait(1).to({rotation:-1.3,y:127.3},0).wait(1).to({rotation:-1.4,y:127.1},0).wait(1).to({rotation:-1.5,x:290.7,y:126.9},0).wait(1).to({rotation:-1.6,y:126.8},0).wait(1).to({rotation:-1.7,y:126.6},0).wait(1).to({y:126.4},0).wait(1).to({rotation:-1.8,y:126.3},0).wait(1).to({rotation:-1.9,y:126.2},0).wait(1).to({y:126.1},0).wait(1).to({rotation:-2,y:126},0).wait(1).to({y:125.9},0).wait(2).to({rotation:-2.1,y:125.8},0).wait(1).to({y:125.7},0).wait(3).to({rotation:-2.2,y:125.6},0).wait(3).to({y:125.5},0).wait(2).to({regX:89.1,y:125.6},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-33,33.4,515.6,415.3);


// stage content:



(lib._300x600_LoL_Quinn_001 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#93743D").ss(2,1,1).p("EgYIgvZMAwRAAAMAAABezMgwRAAAg");
	this.shape.setTransform(150,300,0.971,0.989);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Слой 7
	this.instance = new lib.Символ14213123();
	this.instance.parent = this;
	this.instance.setTransform(269,19.7,1.212,1.21,0,0,0,16.5,7.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.btn = new lib.Symbol13123123();
	this.btn.parent = this;
	this.btn.setTransform(150.2,547.4,1.256,1.256,0,0,0,80.6,20.3);

	this.timeline.addTween(cjs.Tween.get(this.btn).wait(1));

	// Слой 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Am6cEIABguQg0ABghgCQAFACgCANQAOAIAIAgQhDgBg6ADQAiCKihggQACBdASA3QmdiClhk0MAAAg7PMAu2AAAMAAABDyQvem0u3A/g");
	mask.setTransform(150,217);

	// Layer 3
	this.instance_1 = new lib.Символ33();
	this.instance_1.parent = this;
	this.instance_1.setTransform(240.5,-68.3,1,1,0,0,0,8.5,14.5);

	this.instance_2 = new lib.Символ32();
	this.instance_2.parent = this;
	this.instance_2.setTransform(366.1,12,1,1,0,0,0,22.5,14);

	this.instance_3 = new lib.Символ31();
	this.instance_3.parent = this;
	this.instance_3.setTransform(360.1,174.6,0.702,0.702,0,0,0,23.6,17.5);

	this.instance_4 = new lib.Символ30();
	this.instance_4.parent = this;
	this.instance_4.setTransform(213.4,-59.6,1,1,0,0,0,23.3,8.7);

	this.instance_5 = new lib.Символ28();
	this.instance_5.parent = this;
	this.instance_5.setTransform(254.5,-71.6,1,1,0,0,0,5.5,24);

	this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 5
	this.instance_6 = new lib.Символ1();
	this.instance_6.parent = this;
	this.instance_6.setTransform(141.5,167.5,1,1,0,0,0,247.5,232.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Layer 2
	this.instance_7 = new lib.Символ1123();
	this.instance_7.parent = this;
	this.instance_7.setTransform(150,444.5,1,1,0,0,0,150,155.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 8
	this.instance_8 = new lib.Символ30();
	this.instance_8.parent = this;
	this.instance_8.setTransform(115.1,-27.4,0.651,0.651,15,0,0,23.4,8.7);

	this.instance_9 = new lib.Символ32();
	this.instance_9.parent = this;
	this.instance_9.setTransform(224,-21,0.651,0.651,-15,0,0,22.6,14.1);

	this.instance_10 = new lib.Символ33();
	this.instance_10.parent = this;
	this.instance_10.setTransform(261.6,-8.3,0.651,0.651,15,0,0,8.6,14.5);

	this.instance_11 = new lib.Символ32();
	this.instance_11.parent = this;
	this.instance_11.setTransform(88.7,-36.2,0.651,0.651,-30,0,0,22.5,14);

	this.instance_12 = new lib.Символ31();
	this.instance_12.parent = this;
	this.instance_12.setTransform(324.4,164.7,0.457,0.457,15,0,0,23.8,17.7);

	this.instance_13 = new lib.Символ30();
	this.instance_13.parent = this;
	this.instance_13.setTransform(243.1,-27.4,0.651,0.651,15,0,0,23.4,8.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// bg.jpg
	this.instance_14 = new lib.bg();
	this.instance_14.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(10.9,233,529.1,668);

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;
