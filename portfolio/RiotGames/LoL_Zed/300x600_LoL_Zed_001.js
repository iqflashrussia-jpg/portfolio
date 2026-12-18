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
		{src:"images/bg_600.jpg", id:"bg_600"},
		{src:"images/300x600_LoL_Zed_001_atlas_P_.png", id:"300x600_LoL_Zed_001_atlas_P_"}
	]
};



lib.ssMetadata = [
		{name:"300x600_LoL_Zed_001_atlas_P_", frames: [[469,0,23,208],[147,598,50,106],[427,519,50,154],[0,598,145,60],[0,660,85,56],[302,0,165,286],[276,313,226,204],[276,519,149,150],[0,0,300,311],[0,313,274,283]]}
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
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bg_600 = function() {
	this.initialize(img.bg_600);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,492);


(lib.dim1 = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.dim2 = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.fog = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.h1_2 = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.h2 = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.nogi = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.par2 = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.plashka = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.telo = function() {
	this.spriteSheet = ss["300x600_LoL_Zed_001_atlas_P_"];
	this.gotoAndStop(9);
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


(lib.Symbol9123123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dim1();
	this.instance.parent = this;
	this.instance.setTransform(-62,-132,2.48,2.48);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-62,-132,124,263.5);


(lib.Symbol10123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dim2();
	this.instance.parent = this;
	this.instance.setTransform(-69,-212,2.75,2.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-69,-212,137.5,423.5);


(lib.Symbol7123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.fog();
	this.instance.parent = this;
	this.instance.setTransform(380,0);

	this.instance_1 = new lib.fog();
	this.instance_1.parent = this;
	this.instance_1.setTransform(253,0);

	this.instance_2 = new lib.fog();
	this.instance_2.parent = this;
	this.instance_2.setTransform(127,0);

	this.instance_3 = new lib.fog();
	this.instance_3.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,525,60);


(lib.Symbol4123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.h1_2();
	this.instance.parent = this;
	this.instance.setTransform(4,2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,89,58);


(lib.Symbol2123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.nogi();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,226,204);


(lib.Symbol333 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(153,102,0,0)","rgba(255,204,0,0.71)","rgba(255,255,255,0)"],[0,0.486,1],-94.2,0,94.3,0).s().p("AutMuIAA5cIdbAAIAAZcg");
	this.shape.setTransform(94.3,81.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,188.5,163);


(lib.Symbol28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F6F6B6").s().p("AgFAJIAEgOIACgOIADADQACACAAADQAAAGgDAGIgDARQAAAAAAABQAAAAAAAAQAAABAAAAQAAAAgBAAQgEAAAAgLg");
	this.shape.setTransform(5.4,4.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.8,2.4,1.2,4.1);


(lib.Symbol25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#BEF6B6").s().p("AAAACIgIgHQgGgGAEAAQADAAAEACIAMAOQAFAGgBABIgBAAQgBAAgLgKg");
	this.shape.setTransform(0.5,0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.7,-0.3,2.6,2.5);


(lib.Symbol11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,254,183,0.502)").s().p("AAEAFQgBgBAAgBQAAAAgBgBQAAAAgBAAQAAgBgBAAQgBAAgJAFQgEgBAAgEQAAgFAOgDQAQgDgBAKQABABgDAEQgDADgDAAQAAAAgBAAQAAAAgBAAQAAgBgBgBQAAAAAAgBg");
	this.shape.setTransform(1.8,0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.2,-0.8,3.2,1.8);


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

	// Layer 2
	this.instance = new lib.par2();
	this.instance.parent = this;
	this.instance.setTransform(-11,-9,0.45,0.45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-11,-9,67,67.5);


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


(lib.Символ16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(98,255,181,0)","rgba(92,252,230,0.988)","rgba(255,255,255,0)"],[0,0.486,1],-43.3,9.1,43.2,-9).s().p("AqIriIO2jGIFbaLIu2DGg");
	this.shape.setTransform(64.9,93.7,0.325,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(43.8,0,42.2,187.5);


(lib.Символ15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["rgba(255,255,255,0.2)","rgba(255,255,255,0)"],[0,0.918],0,0,0,0,0,28.3).s().p("AjDDEQhRhSgBhyQABhyBRhRQBRhRBygBQByABBSBRQBRBRABByQgBByhRBSQhSBRhyABQhygBhRhRg");
	this.shape.setTransform(27.8,27.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,55.6,55.6);


(lib.Символ12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FF0000","rgba(255,115,98,0)"],[0,0.918],0,0,0,0,0,10.8).s().p("AhKBLQgfgfAAgsQAAgqAfggQAggfAqAAQAsAAAfAfQAfAgAAAqQAAAsgfAfQgfAfgsAAQgqAAgggfg");
	this.shape.setTransform(10.7,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,21.3,21.3);


(lib.Символ11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,254,183,0.502)").s().p("AgSgBQAQAFAHgIIANAAQABAEgVAEg");
	this.shape.setTransform(1.9,0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,3.8,1);


(lib.Символ9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#BEF6B6").s().p("AAAADIgLgKQgGgGAFAAQADgBAFADIAOARQAGAHgBABIAAAAQgCAAgNgLg");
	this.shape.setTransform(1.6,1.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,3.2,3);


(lib.Символ5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#85EAFF","rgba(124,235,255,0.725)","rgba(119,236,255,0.58)","rgba(109,239,255,0.294)","rgba(98,242,255,0)"],[0,0.192,0.29,0.553,0.918],0,0,0,0,0,27.3).s().p("Ai9C+QhQhPAAhvQAAhuBQhPQBPhQBuAAQBvAABPBQQBQBPAABuQAABvhQBPQhPBQhvAAQhuAAhPhQg");
	this.shape.setTransform(27,27);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,54,54);


(lib.Символ3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Растровоеизображение1();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,23,208);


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

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleY:1.32,y:-80.4,alpha:0.512},69).to({scaleY:1.62,y:-121,alpha:0},67).wait(1));

	// Symbol 10
	this.instance_1 = new lib.Symbol10123();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-246.1,-36.5,1,0.719);
	this.instance_1.alpha = 0.449;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleY:1,y:-96,alpha:0},68).wait(1).to({scaleY:0.48,y:13},0).to({scaleY:0.72,y:-36.5,alpha:0.449},67).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-315.1,-188.9,137.5,304.4);


(lib.Symbol6123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol7123();
	this.instance.parent = this;
	this.instance.setTransform(262.5,30,1,1,0,0,0,262.5,30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:135.5},415).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,525,60);


(lib.Symbol5123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AA3EyQg0h6g1ibQg2iZgwhuQgvhugShBIAfhKIDGJaQBpEKAcBjQgmg4g0h6gAgrmVQA/BHgDAEQgEAFBVD0QBUDzAaCrIAKBBQhAjQjFpTg");
	mask.setTransform(136.1,205.3);

	// Layer 2
	this.instance = new lib.Символ16();
	this.instance.parent = this;
	this.instance.setTransform(159.5,275.1,1,1,47.5,0,0,65,93.8);
	this.instance.alpha = 0.25;
	this.instance.compositeOperation = "lighter";

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:64.9,regY:93.7,rotation:47.6,y:274.9},0).wait(1).to({rotation:47.7,x:159.4,y:274.6},0).wait(1).to({rotation:47.8,x:159.3,y:274.2},0).wait(1).to({rotation:48,x:159.1,y:273.4},0).wait(1).to({rotation:48.3,x:158.9,y:272.4},0).wait(1).to({rotation:48.7,x:158.6,y:271.3},0).wait(1).to({rotation:49.1,x:158.3,y:269.8},0).wait(1).to({rotation:49.6,x:157.8,y:268.1},0).wait(1).to({rotation:50.3,x:157.4,y:266.1},0).wait(1).to({rotation:51,x:156.8,y:263.7},0).wait(1).to({rotation:51.8,x:156.2,y:261.1},0).wait(1).to({rotation:52.7,x:155.5,y:258.1},0).wait(1).to({rotation:53.7,x:154.7,y:254.8},0).wait(1).to({rotation:54.9,x:153.8,y:251},0).wait(1).to({rotation:56.1,x:152.9,y:247},0).wait(1).to({rotation:57.4,x:151.9,y:242.7},0).wait(1).to({rotation:58.8,x:150.8,y:238.1},0).wait(1).to({rotation:60.3,x:149.6,y:233.2},0).wait(1).to({rotation:61.9,x:148.5,y:228},0).wait(1).to({rotation:63.5,x:147.3,y:222.8},0).wait(1).to({rotation:65.1,x:146,y:217.5},0).wait(1).to({rotation:66.8,x:144.8,y:212.2},0).wait(1).to({rotation:68.4,x:143.5,y:206.9},0).wait(1).to({rotation:70,x:142.3,y:201.8},0).wait(1).to({rotation:71.5,x:141.1,y:196.8},0).wait(1).to({rotation:73,x:140,y:192},0).wait(1).to({rotation:74.4,x:139,y:187.5},0).wait(1).to({rotation:75.7,x:137.9,y:183.2},0).wait(1).to({rotation:76.9,x:137,y:179.2},0).wait(1).to({rotation:78,x:136.2,y:175.5},0).wait(1).to({rotation:79.1,x:135.3,y:172},0).wait(1).to({rotation:80,x:134.6,y:168.9},0).wait(1).to({rotation:80.9,x:133.9,y:166},0).wait(1).to({rotation:81.7,x:133.3,y:163.3},0).wait(1).to({rotation:82.5,x:132.7,y:161},0).wait(1).to({rotation:83.1,x:132.2,y:158.8},0).wait(1).to({rotation:83.7,x:131.7,y:156.9},0).wait(1).to({rotation:84.3,x:131.3,y:155.1},0).wait(1).to({rotation:84.7,x:131,y:153.5},0).wait(1).to({rotation:85.1,x:130.7,y:152.2},0).wait(1).to({rotation:85.5,x:130.4,y:151.1},0).wait(1).to({rotation:85.8,x:130.2,y:150},0).wait(1).to({rotation:86.1,x:129.9,y:149.2},0).wait(1).to({rotation:86.3,x:129.8,y:148.5},0).wait(1).to({rotation:86.5,x:129.7,y:147.9},0).wait(1).to({rotation:86.6,x:129.5,y:147.6},0).wait(1).to({rotation:86.7,y:147.3},0).wait(1).to({x:129.4,y:147.1},0).wait(1).to({regX:65},0).wait(1).to({regX:64.9,x:129.3},0).wait(1).to({rotation:86.6,x:129.4,y:147.4},0).wait(1).to({rotation:86.5,x:129.5,y:147.9},0).wait(1).to({rotation:86.3,x:129.7,y:148.5},0).wait(1).to({rotation:86,x:129.9,y:149.4},0).wait(1).to({rotation:85.7,x:130.1,y:150.5},0).wait(1).to({rotation:85.2,x:130.5,y:151.9},0).wait(1).to({rotation:84.7,x:130.9,y:153.6},0).wait(1).to({rotation:84.1,x:131.4,y:155.5},0).wait(1).to({rotation:83.5,x:131.9,y:157.8},0).wait(1).to({rotation:82.7,x:132.4,y:160.3},0).wait(1).to({rotation:81.8,x:133.1,y:163.2},0).wait(1).to({rotation:80.8,x:133.9,y:166.3},0).wait(1).to({rotation:79.7,x:134.7,y:169.9},0).wait(1).to({rotation:78.6,x:135.6,y:173.7},0).wait(1).to({rotation:77.3,x:136.6,y:177.9},0).wait(1).to({rotation:75.9,x:137.6,y:182.3},0).wait(1).to({rotation:74.5,x:138.7,y:187},0).wait(1).to({rotation:73,x:139.9,y:192},0).wait(1).to({rotation:71.4,x:141.1,y:197},0).wait(1).to({rotation:69.8,x:142.3,y:202.2},0).wait(1).to({rotation:68.2,x:143.6,y:207.5},0).wait(1).to({rotation:66.6,x:144.8,y:212.7},0).wait(1).to({rotation:65.1,x:146,y:217.8},0).wait(1).to({rotation:63.5,x:147.1,y:222.8},0).wait(1).to({rotation:62.1,x:148.3,y:227.6},0).wait(1).to({rotation:60.7,x:149.3,y:232.2},0).wait(1).to({rotation:59.4,x:150.4,y:236.5},0).wait(1).to({rotation:58.1,x:151.3,y:240.5},0).wait(1).to({rotation:56.9,x:152.2,y:244.3},0).wait(1).to({rotation:55.9,x:153,y:247.9},0).wait(1).to({rotation:54.9,x:153.8,y:251.1},0).wait(1).to({rotation:53.9,x:154.5,y:254.1},0).wait(1).to({rotation:53.1,x:155.2,y:256.9},0).wait(1).to({rotation:52.3,x:155.7,y:259.4},0).wait(1).to({rotation:51.6,x:156.3,y:261.7},0).wait(1).to({rotation:51,x:156.8,y:263.8},0).wait(1).to({rotation:50.4,x:157.2,y:265.6},0).wait(1).to({rotation:49.9,x:157.6,y:267.3},0).wait(1).to({rotation:49.5,x:158,y:268.8},0).wait(1).to({rotation:49.1,x:158.2,y:270.1},0).wait(1).to({rotation:48.7,x:158.5,y:271.2},0).wait(1).to({rotation:48.4,x:158.7,y:272.1},0).wait(1).to({rotation:48.2,x:158.9,y:272.9},0).wait(1).to({rotation:48,x:159.1,y:273.6},0).wait(1).to({rotation:47.8,x:159.2,y:274.1},0).wait(1).to({rotation:47.7,x:159.3,y:274.5},0).wait(1).to({rotation:47.6,x:159.4,y:274.8},0).wait(1).to({y:275},0).wait(1).to({regX:65,regY:93.8,rotation:47.5,x:159.5,y:275.1},0).wait(1));

	// Слой 4 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	mask_1.graphics.p("ADuH2QABgClcvpQAEAEAMARIApBBQA3BqgDAFQgFAFBODdQBRDbApCuQAsC7gBAAIAAAAgABGFgQheiagvhnQgwhqhAisQg0iMgDgNQADgDAdhFIDKIcQBXDgBJCBQgmg4gwhNg");
	mask_1.setTransform(135,205.2);

	// Слой 3
	this.instance_1 = new lib.Символ16();
	this.instance_1.parent = this;
	this.instance_1.setTransform(159.5,275.1,1,1,47.5,0,0,65,93.8);
	this.instance_1.compositeOperation = "lighter";

	this.instance_1.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:64.9,regY:93.7,rotation:47.6,y:274.9},0).wait(1).to({rotation:47.7,x:159.4,y:274.6},0).wait(1).to({rotation:47.8,x:159.3,y:274.2},0).wait(1).to({rotation:48,x:159.1,y:273.4},0).wait(1).to({rotation:48.3,x:158.9,y:272.4},0).wait(1).to({rotation:48.7,x:158.6,y:271.3},0).wait(1).to({rotation:49.1,x:158.3,y:269.8},0).wait(1).to({rotation:49.6,x:157.8,y:268.1},0).wait(1).to({rotation:50.3,x:157.4,y:266.1},0).wait(1).to({rotation:51,x:156.8,y:263.7},0).wait(1).to({rotation:51.8,x:156.2,y:261.1},0).wait(1).to({rotation:52.7,x:155.5,y:258.1},0).wait(1).to({rotation:53.7,x:154.7,y:254.8},0).wait(1).to({rotation:54.9,x:153.8,y:251},0).wait(1).to({rotation:56.1,x:152.9,y:247},0).wait(1).to({rotation:57.4,x:151.9,y:242.7},0).wait(1).to({rotation:58.8,x:150.8,y:238.1},0).wait(1).to({rotation:60.3,x:149.6,y:233.2},0).wait(1).to({rotation:61.9,x:148.5,y:228},0).wait(1).to({rotation:63.5,x:147.3,y:222.8},0).wait(1).to({rotation:65.1,x:146,y:217.5},0).wait(1).to({rotation:66.8,x:144.8,y:212.2},0).wait(1).to({rotation:68.4,x:143.5,y:206.9},0).wait(1).to({rotation:70,x:142.3,y:201.8},0).wait(1).to({rotation:71.5,x:141.1,y:196.8},0).wait(1).to({rotation:73,x:140,y:192},0).wait(1).to({rotation:74.4,x:139,y:187.5},0).wait(1).to({rotation:75.7,x:137.9,y:183.2},0).wait(1).to({rotation:76.9,x:137,y:179.2},0).wait(1).to({rotation:78,x:136.2,y:175.5},0).wait(1).to({rotation:79.1,x:135.3,y:172},0).wait(1).to({rotation:80,x:134.6,y:168.9},0).wait(1).to({rotation:80.9,x:133.9,y:166},0).wait(1).to({rotation:81.7,x:133.3,y:163.3},0).wait(1).to({rotation:82.5,x:132.7,y:161},0).wait(1).to({rotation:83.1,x:132.2,y:158.8},0).wait(1).to({rotation:83.7,x:131.7,y:156.9},0).wait(1).to({rotation:84.3,x:131.3,y:155.1},0).wait(1).to({rotation:84.7,x:131,y:153.5},0).wait(1).to({rotation:85.1,x:130.7,y:152.2},0).wait(1).to({rotation:85.5,x:130.4,y:151.1},0).wait(1).to({rotation:85.8,x:130.2,y:150},0).wait(1).to({rotation:86.1,x:129.9,y:149.2},0).wait(1).to({rotation:86.3,x:129.8,y:148.5},0).wait(1).to({rotation:86.5,x:129.7,y:147.9},0).wait(1).to({rotation:86.6,x:129.5,y:147.6},0).wait(1).to({rotation:86.7,y:147.3},0).wait(1).to({x:129.4,y:147.1},0).wait(1).to({regX:65},0).wait(1).to({regX:64.9,x:129.3},0).wait(1).to({rotation:86.6,x:129.4,y:147.4},0).wait(1).to({rotation:86.5,x:129.5,y:147.9},0).wait(1).to({rotation:86.3,x:129.7,y:148.5},0).wait(1).to({rotation:86,x:129.9,y:149.4},0).wait(1).to({rotation:85.7,x:130.1,y:150.5},0).wait(1).to({rotation:85.2,x:130.5,y:151.9},0).wait(1).to({rotation:84.7,x:130.9,y:153.6},0).wait(1).to({rotation:84.1,x:131.4,y:155.5},0).wait(1).to({rotation:83.5,x:131.9,y:157.8},0).wait(1).to({rotation:82.7,x:132.4,y:160.3},0).wait(1).to({rotation:81.8,x:133.1,y:163.2},0).wait(1).to({rotation:80.8,x:133.9,y:166.3},0).wait(1).to({rotation:79.7,x:134.7,y:169.9},0).wait(1).to({rotation:78.6,x:135.6,y:173.7},0).wait(1).to({rotation:77.3,x:136.6,y:177.9},0).wait(1).to({rotation:75.9,x:137.6,y:182.3},0).wait(1).to({rotation:74.5,x:138.7,y:187},0).wait(1).to({rotation:73,x:139.9,y:192},0).wait(1).to({rotation:71.4,x:141.1,y:197},0).wait(1).to({rotation:69.8,x:142.3,y:202.2},0).wait(1).to({rotation:68.2,x:143.6,y:207.5},0).wait(1).to({rotation:66.6,x:144.8,y:212.7},0).wait(1).to({rotation:65.1,x:146,y:217.8},0).wait(1).to({rotation:63.5,x:147.1,y:222.8},0).wait(1).to({rotation:62.1,x:148.3,y:227.6},0).wait(1).to({rotation:60.7,x:149.3,y:232.2},0).wait(1).to({rotation:59.4,x:150.4,y:236.5},0).wait(1).to({rotation:58.1,x:151.3,y:240.5},0).wait(1).to({rotation:56.9,x:152.2,y:244.3},0).wait(1).to({rotation:55.9,x:153,y:247.9},0).wait(1).to({rotation:54.9,x:153.8,y:251.1},0).wait(1).to({rotation:53.9,x:154.5,y:254.1},0).wait(1).to({rotation:53.1,x:155.2,y:256.9},0).wait(1).to({rotation:52.3,x:155.7,y:259.4},0).wait(1).to({rotation:51.6,x:156.3,y:261.7},0).wait(1).to({rotation:51,x:156.8,y:263.8},0).wait(1).to({rotation:50.4,x:157.2,y:265.6},0).wait(1).to({rotation:49.9,x:157.6,y:267.3},0).wait(1).to({rotation:49.5,x:158,y:268.8},0).wait(1).to({rotation:49.1,x:158.2,y:270.1},0).wait(1).to({rotation:48.7,x:158.5,y:271.2},0).wait(1).to({rotation:48.4,x:158.7,y:272.1},0).wait(1).to({rotation:48.2,x:158.9,y:272.9},0).wait(1).to({rotation:48,x:159.1,y:273.6},0).wait(1).to({rotation:47.8,x:159.2,y:274.1},0).wait(1).to({rotation:47.7,x:159.3,y:274.5},0).wait(1).to({rotation:47.6,x:159.4,y:274.8},0).wait(1).to({y:275},0).wait(1).to({regX:65,regY:93.8,rotation:47.5,x:159.5,y:275.1},0).wait(1));

	// Слой 5 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	mask_2.graphics.p("AgmAcQgVgXgPgiQgPgggFgeQgEgXgCgmIgBgiIAwCEQAIAcBKBsQAlA3AkAyQhwh9gcgig");
	mask_2.setTransform(71.5,86);

	// Слой 6
	this.instance_2 = new lib.Символ16();
	this.instance_2.parent = this;
	this.instance_2.setTransform(90.2,136.3,0.529,1,60,0,0,65,93.8);
	this.instance_2.compositeOperation = "lighter";

	this.instance_2.mask = mask_2;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:64.9,regY:93.7,x:90.3,y:136.1},0).wait(1).to({rotation:60.1,y:135.9},0).wait(1).to({rotation:60.3,x:90.4,y:135.6},0).wait(1).to({rotation:60.6,x:90.5,y:135.1},0).wait(1).to({rotation:61,x:90.7,y:134.6},0).wait(1).to({rotation:61.4,x:90.9,y:133.8},0).wait(1).to({rotation:62,x:91.1,y:132.9},0).wait(1).to({rotation:62.7,x:91.4,y:131.8},0).wait(1).to({rotation:63.4,x:91.7,y:130.5},0).wait(1).to({rotation:64.3,x:92.1,y:129},0).wait(1).to({rotation:65.4,x:92.6,y:127.4},0).wait(1).to({rotation:66.5,x:93.1,y:125.5},0).wait(1).to({rotation:67.8,x:93.6,y:123.4},0).wait(1).to({rotation:69.2,x:94.3,y:121},0).wait(1).to({rotation:70.8,x:94.9,y:118.5},0).wait(1).to({rotation:72.5,x:95.7,y:115.8},0).wait(1).to({rotation:74.3,x:96.4,y:112.8},0).wait(1).to({rotation:76.2,x:97.3,y:109.8},0).wait(1).to({rotation:78.1,x:98.1,y:106.5},0).wait(1).to({rotation:80.2,x:99,y:103.2},0).wait(1).to({rotation:82.2,x:99.9,y:99.9},0).wait(1).to({rotation:84.3,x:100.8,y:96.5},0).wait(1).to({rotation:86.3,x:101.7,y:93.2},0).wait(1).to({rotation:88.3,x:102.6,y:90},0).wait(1).to({rotation:90.3,x:103.4,y:86.8},0).wait(1).to({rotation:92.1,x:104.2,y:83.7},0).wait(1).to({rotation:93.8,x:105,y:80.9},0).wait(1).to({rotation:95.5,x:105.7,y:78.2},0).wait(1).to({rotation:97,x:106.4,y:75.7},0).wait(1).to({rotation:98.5,x:107,y:73.4},0).wait(1).to({rotation:99.8,x:107.6,y:71.2},0).wait(1).to({rotation:101,x:108.2,y:69.2},0).wait(1).to({rotation:102.1,x:108.6,y:67.4},0).wait(1).to({rotation:103.2,x:109.1,y:65.7},0).wait(1).to({rotation:104.1,x:109.4,y:64.2},0).wait(1).to({rotation:104.9,x:109.8,y:62.8},0).wait(1).to({rotation:105.7,x:110.1,y:61.6},0).wait(1).to({rotation:106.4,x:110.5,y:60.5},0).wait(1).to({rotation:107,x:110.7,y:59.5},0).wait(1).to({rotation:107.5,x:111,y:58.7},0).wait(1).to({rotation:107.9,x:111.1,y:58},0).wait(1).to({rotation:108.3,x:111.3,y:57.3},0).wait(1).to({rotation:108.6,x:111.4,y:56.8},0).wait(1).to({rotation:108.9,x:111.5,y:56.3},0).wait(1).to({rotation:109.1,x:111.7,y:56},0).wait(1).to({rotation:109.3,y:55.7},0).wait(1).to({rotation:109.4,x:111.8,y:55.5},0).wait(1).to({rotation:109.5,y:55.4},0).wait(1).to({regX:65.1,regY:93.8,x:111.7,y:55.5},0).wait(1).to({regX:64.9,regY:93.7,y:55.4},0).wait(1).to({rotation:109.4,y:55.6},0).wait(1).to({rotation:109.2,x:111.6,y:55.9},0).wait(1).to({rotation:108.9,x:111.5,y:56.3},0).wait(1).to({rotation:108.6,x:111.4,y:56.8},0).wait(1).to({rotation:108.1,x:111.2,y:57.6},0).wait(1).to({rotation:107.6,x:110.9,y:58.5},0).wait(1).to({rotation:107,x:110.6,y:59.5},0).wait(1).to({rotation:106.2,x:110.3,y:60.7},0).wait(1).to({rotation:105.3,x:110,y:62.1},0).wait(1).to({rotation:104.4,x:109.6,y:63.7},0).wait(1).to({rotation:103.3,x:109,y:65.5},0).wait(1).to({rotation:102,x:108.5,y:67.6},0).wait(1).to({rotation:100.7,x:107.9,y:69.8},0).wait(1).to({rotation:99.2,x:107.2,y:72.2},0).wait(1).to({rotation:97.6,x:106.6,y:74.8},0).wait(1).to({rotation:95.8,x:105.8,y:77.6},0).wait(1).to({rotation:94,x:105,y:80.6},0).wait(1).to({rotation:92.1,x:104.2,y:83.7},0).wait(1).to({rotation:90.1,x:103.3,y:86.9},0).wait(1).to({rotation:88.1,x:102.4,y:90.2},0).wait(1).to({rotation:86.1,x:101.6,y:93.5},0).wait(1).to({rotation:84.1,x:100.7,y:96.8},0).wait(1).to({rotation:82.1,x:99.8,y:100},0).wait(1).to({rotation:80.2,x:99,y:103.2},0).wait(1).to({rotation:78.3,x:98.2,y:106.2},0).wait(1).to({rotation:76.6,x:97.4,y:109.1},0).wait(1).to({rotation:74.9,x:96.7,y:111.8},0).wait(1).to({rotation:73.3,x:96,y:114.3},0).wait(1).to({rotation:71.9,x:95.4,y:116.8},0).wait(1).to({rotation:70.5,x:94.8,y:119},0).wait(1).to({rotation:69.2,x:94.2,y:121},0).wait(1).to({rotation:68.1,x:93.7,y:123},0).wait(1).to({rotation:67,x:93.2,y:124.7},0).wait(1).to({rotation:66,x:92.8,y:126.3},0).wait(1).to({rotation:65.2,x:92.4,y:127.7},0).wait(1).to({rotation:64.4,x:92.1,y:129},0).wait(1).to({rotation:63.6,x:91.8,y:130.2},0).wait(1).to({rotation:63,x:91.5,y:131.3},0).wait(1).to({rotation:62.4,x:91.2,y:132.2},0).wait(1).to({rotation:61.9,x:91,y:133},0).wait(1).to({rotation:61.5,x:90.8,y:133.7},0).wait(1).to({rotation:61.1,x:90.7,y:134.3},0).wait(1).to({rotation:60.8,x:90.5,y:134.8},0).wait(1).to({rotation:60.6,x:90.4,y:135.2},0).wait(1).to({rotation:60.3,x:90.3,y:135.6},0).wait(1).to({rotation:60.2,x:90.2,y:135.9},0).wait(1).to({rotation:60.1,y:136},0).wait(1).to({rotation:60,y:136.1},0).wait(1).to({regX:65,regY:93.8,y:136.3},0).wait(1));

	// Слой 2 (mask)
	var mask_3 = new cjs.Shape();
	mask_3._off = true;
	mask_3.graphics.p("AgqCDQgYgngYgxQgXgugJgjQgIghABgmQABgZAPgxQANgugBgTIgGhEIAWAxQAUA4gFAeQgFAnAKBBQALBEAVAsIABABQAgBECCDVQiHiGglg0g");
	mask_3.setTransform(47.7,50.5);

	// Слой 7
	this.instance_3 = new lib.Символ16();
	this.instance_3.parent = this;
	this.instance_3.setTransform(66.6,89.8,0.529,1,60,0,0,65,93.8);
	this.instance_3.compositeOperation = "lighter";

	this.instance_3.mask = mask_3;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({regX:64.9,regY:93.7,y:89.6},0).wait(1).to({rotation:60.1,y:89.5},0).wait(1).to({rotation:60.3,y:89.3},0).wait(1).to({rotation:60.6,y:88.9},0).wait(1).to({rotation:61,y:88.5},0).wait(1).to({rotation:61.4,x:66.5,y:87.9},0).wait(1).to({rotation:62,y:87.3},0).wait(1).to({rotation:62.7,x:66.4,y:86.5},0).wait(1).to({rotation:63.4,y:85.5},0).wait(1).to({rotation:64.3,x:66.3,y:84.4},0).wait(1).to({rotation:65.4,x:66.2,y:83.2},0).wait(1).to({rotation:66.5,y:81.8},0).wait(1).to({rotation:67.8,x:66.1,y:80.2},0).wait(1).to({rotation:69.2,x:66,y:78.5},0).wait(1).to({rotation:70.8,x:65.8,y:76.6},0).wait(1).to({rotation:72.5,x:65.7,y:74.6},0).wait(1).to({rotation:74.3,x:65.6,y:72.4},0).wait(1).to({rotation:76.2,x:65.4,y:70.1},0).wait(1).to({rotation:78.1,x:65.3,y:67.7},0).wait(1).to({rotation:80.2,x:65.2,y:65.2},0).wait(1).to({rotation:82.2,x:65,y:62.7},0).wait(1).to({rotation:84.3,x:64.8,y:60.2},0).wait(1).to({rotation:86.3,x:64.7,y:57.8},0).wait(1).to({rotation:88.3,x:64.6,y:55.4},0).wait(1).to({rotation:90.3,x:64.4,y:53},0).wait(1).to({rotation:92.1,x:64.3,y:50.7},0).wait(1).to({rotation:93.8,x:64.1,y:48.6},0).wait(1).to({rotation:95.5,x:64,y:46.6},0).wait(1).to({rotation:97,x:63.9,y:44.8},0).wait(1).to({rotation:98.5,y:43},0).wait(1).to({rotation:99.8,x:63.7,y:41.5},0).wait(1).to({rotation:101,y:40},0).wait(1).to({rotation:102.1,x:63.5,y:38.6},0).wait(1).to({rotation:103.2,y:37.4},0).wait(1).to({rotation:104.1,x:63.4,y:36.2},0).wait(1).to({rotation:104.9,x:63.3,y:35.2},0).wait(1).to({rotation:105.7,y:34.3},0).wait(1).to({rotation:106.4,y:33.5},0).wait(1).to({rotation:107,x:63.2,y:32.7},0).wait(1).to({rotation:107.5,y:32.1},0).wait(1).to({rotation:107.9,x:63.1,y:31.6},0).wait(1).to({rotation:108.3,y:31.1},0).wait(1).to({rotation:108.6,x:63,y:30.7},0).wait(1).to({rotation:108.9,y:30.4},0).wait(1).to({rotation:109.1,x:63.1,y:30.1},0).wait(1).to({rotation:109.3,x:63,y:29.9},0).wait(1).to({rotation:109.4,y:29.8},0).wait(1).to({rotation:109.5,y:29.7},0).wait(1).to({regX:65.1,regY:93.8,x:62.9,y:29.8},0).wait(1).to({regX:64.9,regY:93.7,x:63,y:29.7},0).wait(1).to({rotation:109.4,y:29.8},0).wait(1).to({rotation:109.2,y:30},0).wait(1).to({rotation:108.9,y:30.3},0).wait(1).to({rotation:108.6,y:30.8},0).wait(1).to({rotation:108.1,y:31.3},0).wait(1).to({rotation:107.6,x:63.1,y:32},0).wait(1).to({rotation:107,y:32.7},0).wait(1).to({rotation:106.2,x:63.2,y:33.7},0).wait(1).to({rotation:105.3,x:63.3,y:34.7},0).wait(1).to({rotation:104.4,x:63.4,y:35.8},0).wait(1).to({rotation:103.3,y:37.2},0).wait(1).to({rotation:102,x:63.5,y:38.7},0).wait(1).to({rotation:100.7,x:63.6,y:40.3},0).wait(1).to({rotation:99.2,x:63.7,y:42.2},0).wait(1).to({rotation:97.6,x:63.8,y:44.1},0).wait(1).to({rotation:95.8,x:64,y:46.2},0).wait(1).to({rotation:94,x:64.1,y:48.4},0).wait(1).to({rotation:92.1,x:64.2,y:50.7},0).wait(1).to({rotation:90.1,x:64.4,y:53.1},0).wait(1).to({rotation:88.1,x:64.5,y:55.6},0).wait(1).to({rotation:86.1,x:64.7,y:58},0).wait(1).to({rotation:84.1,x:64.8,y:60.5},0).wait(1).to({rotation:82.1,x:65,y:62.8},0).wait(1).to({rotation:80.2,x:65.1,y:65.2},0).wait(1).to({rotation:78.3,x:65.3,y:67.5},0).wait(1).to({rotation:76.6,y:69.6},0).wait(1).to({rotation:74.9,x:65.5,y:71.6},0).wait(1).to({rotation:73.3,x:65.6,y:73.5},0).wait(1).to({rotation:71.9,x:65.7,y:75.3},0).wait(1).to({rotation:70.5,x:65.8,y:76.9},0).wait(1).to({rotation:69.2,x:65.9,y:78.5},0).wait(1).to({rotation:68.1,x:66,y:79.9},0).wait(1).to({rotation:67,x:66.1,y:81.2},0).wait(1).to({rotation:66,x:66.2,y:82.4},0).wait(1).to({rotation:65.2,y:83.4},0).wait(1).to({rotation:64.4,x:66.3,y:84.4},0).wait(1).to({rotation:63.6,y:85.3},0).wait(1).to({rotation:63,y:86.1},0).wait(1).to({rotation:62.4,x:66.4,y:86.7},0).wait(1).to({rotation:61.9,y:87.4},0).wait(1).to({rotation:61.5,x:66.5,y:87.9},0).wait(1).to({rotation:61.1,y:88.4},0).wait(1).to({rotation:60.8,y:88.7},0).wait(1).to({rotation:60.6,y:89},0).wait(1).to({rotation:60.3,y:89.3},0).wait(1).to({rotation:60.2,y:89.5},0).wait(1).to({rotation:60.1,x:66.6,y:89.6},0).wait(1).to({rotation:60,y:89.7},0).wait(1).to({regX:65,regY:93.8,y:89.8},0).wait(1));

	// Layer 1
	this.instance_4 = new lib.h2();
	this.instance_4.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,165,286);


(lib.Symbol31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*280);
	}
	this.frame_284 = function() {
		this.gotoAndPlay(2);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(284).call(this.frame_284).wait(1));

	// Layer 1
	this.instance = new lib.Symbol28();
	this.instance.parent = this;
	this.instance.setTransform(0.7,1.5,1.204,1.204,0,0,0,0.6,1.2);
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:720,x:290.7,alpha:0},284).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(5.8,2.9,1.4,4.9);


(lib.Symbol29copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*300);
	}
	this.frame_301 = function() {
		this.gotoAndPlay(2);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(301).call(this.frame_301).wait(1));

	// Layer 1
	this.instance = new lib.Symbol11();
	this.instance.parent = this;
	this.instance.setTransform(3.4,2.8,1.204,1.204,0,0,0,2.8,2.3);
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-1080,x:415.3,y:2.9,alpha:0},301).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.2,-1,3.9,2.2);


(lib.Symbol6copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol7123();
	this.instance.parent = this;
	this.instance.setTransform(262.5,30,1,1,0,0,0,262.5,30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:135.5},643).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,525,60);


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


(lib.Символ25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*200);
	}
	this.frame_216 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(216).call(this.frame_216).wait(1));

	// Слой 1
	this.instance = new lib.Символ27();
	this.instance.parent = this;
	this.instance.setTransform(25,25,1,1,0,0,0,25,25);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},216).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-11,-9,67,67.5);


(lib.Символ14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ12();
	this.instance.parent = this;
	this.instance.setTransform(13.4,16.1,1.215,0.319,12.5,0,0,10.7,11.1);

	this.instance_1 = new lib.Символ12();
	this.instance_1.parent = this;
	this.instance_1.setTransform(30.6,11.9,1.215,0.319,-47.5,0,0,10.7,11.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,41.7,23.7);


(lib.Символ13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ12();
	this.instance.parent = this;
	this.instance.setTransform(72.4,12.7,3.263,0.216,-17.5,0,0,10.8,11.3);
	this.instance.alpha = 0.289;
	this.instance.compositeOperation = "lighter";

	this.instance_1 = new lib.Символ12();
	this.instance_1.parent = this;
	this.instance_1.setTransform(34.4,24.7,3.263,0.216,-17.5,0,0,10.8,11.3);
	this.instance_1.alpha = 0.289;
	this.instance_1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,105.7,37.4);


(lib.Символ10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ11();
	this.instance.parent = this;
	this.instance.setTransform(-5.9,11.4,1,1,51.2,0,0,-5.9,11.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-54.7,x:-5.8,y:11.5},62).to({rotation:51.2,x:-5.9,y:11.4},62).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(5.9,8.9,3.2,3.6);


(lib.Символ8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ9();
	this.instance.parent = this;
	this.instance.setTransform(-7,8.8,1,1,0,0,0,-7,8.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:1.6,regY:1.5,x:1.6,y:1.5},0).wait(1).to({rotation:0.1},0).wait(1).to({rotation:0.3},0).wait(1).to({rotation:0.6,x:1.7,y:1.6},0).wait(1).to({rotation:0.9,y:1.7},0).wait(1).to({rotation:1.3,x:1.8},0).wait(1).to({rotation:1.9,y:1.8},0).wait(1).to({rotation:2.5,x:1.9,y:1.9},0).wait(1).to({rotation:3.2,x:2,y:2},0).wait(1).to({rotation:4.1,x:2.1,y:2.1},0).wait(1).to({rotation:5,x:2.2,y:2.3},0).wait(1).to({rotation:6.1,x:2.3,y:2.4},0).wait(1).to({rotation:7.4,x:2.5,y:2.7},0).wait(1).to({rotation:8.7,x:2.6,y:2.9},0).wait(1).to({rotation:10.3,x:2.7,y:3.2},0).wait(1).to({rotation:12,x:2.9,y:3.4},0).wait(1).to({rotation:13.8,x:3.1,y:3.8},0).wait(1).to({rotation:15.8,x:3.3,y:4.1},0).wait(1).to({rotation:18,x:3.4,y:4.5},0).wait(1).to({rotation:20.3,x:3.6,y:4.9},0).wait(1).to({rotation:22.7,x:3.7,y:5.4},0).wait(1).to({rotation:25.3,x:3.9,y:5.9},0).wait(1).to({rotation:27.9,x:4,y:6.4},0).wait(1).to({rotation:30.6,x:4.1,y:6.9},0).wait(1).to({rotation:33.3,x:4.2,y:7.4},0).wait(1).to({rotation:36.1,y:7.9},0).wait(1).to({rotation:38.7,y:8.4},0).wait(1).to({rotation:41.3,y:9},0).wait(1).to({rotation:43.8,y:9.5},0).wait(1).to({rotation:46.1,y:9.9},0).wait(1).to({rotation:48.4,x:4.1,y:10.4},0).wait(1).to({rotation:50.5,y:10.8},0).wait(1).to({rotation:52.4,x:4,y:11.1},0).wait(1).to({rotation:54.2,y:11.5},0).wait(1).to({rotation:55.9,x:3.8,y:11.8},0).wait(1).to({rotation:57.4,y:12.1},0).wait(1).to({rotation:58.9,x:3.7,y:12.4},0).wait(1).to({rotation:60.1,x:3.6,y:12.6},0).wait(1).to({rotation:61.3,x:3.5,y:12.8},0).wait(1).to({rotation:62.4,x:3.4,y:13},0).wait(1).to({rotation:63.3,x:3.3,y:13.2},0).wait(1).to({rotation:64.2,y:13.3},0).wait(1).to({rotation:64.9,y:13.5},0).wait(1).to({rotation:65.6,x:3.2,y:13.6},0).wait(1).to({rotation:66.2,x:3.1,y:13.7},0).wait(1).to({rotation:66.7,y:13.8},0).wait(1).to({rotation:67.2,x:3,y:13.9},0).wait(1).to({rotation:67.5},0).wait(1).to({rotation:67.8,y:14},0).wait(1).to({rotation:68.1,x:2.9},0).wait(1).to({rotation:68.3,y:14.1},0).wait(1).to({rotation:68.4},0).wait(1).to({rotation:68.5},0).wait(1).to({regX:-6.9,regY:8.8,x:-7,y:8.9},0).wait(1).to({regX:1.6,regY:1.5,x:3,y:14},0).wait(1).to({rotation:68.4},0).wait(1).to({rotation:68.3},0).wait(1).to({rotation:68.2},0).wait(1).to({rotation:68},0).wait(1).to({rotation:67.8,y:13.9},0).wait(1).to({rotation:67.5},0).wait(1).to({rotation:67.2,y:13.8},0).wait(1).to({rotation:66.8,x:3.1,y:13.7},0).wait(1).to({rotation:66.3,x:3.2,y:13.6},0).wait(1).to({rotation:65.8,y:13.5},0).wait(1).to({rotation:65.3},0).wait(1).to({rotation:64.7,x:3.3,y:13.4},0).wait(1).to({rotation:64,y:13.2},0).wait(1).to({rotation:63.2,x:3.4,y:13.1},0).wait(1).to({rotation:62.4,y:12.9},0).wait(1).to({rotation:61.5,x:3.5,y:12.8},0).wait(1).to({rotation:60.5,x:3.6,y:12.6},0).wait(1).to({rotation:59.4,y:12.4},0).wait(1).to({rotation:58.2,x:3.7,y:12.2},0).wait(1).to({rotation:57,x:3.8,y:11.9},0).wait(1).to({rotation:55.6,y:11.7},0).wait(1).to({rotation:54.2,x:4,y:11.4},0).wait(1).to({rotation:52.7,y:11.1},0).wait(1).to({rotation:51.1,x:4.1,y:10.8},0).wait(1).to({rotation:49.4,y:10.5},0).wait(1).to({rotation:47.6,x:4.2,y:10.1},0).wait(1).to({rotation:45.7,y:9.8},0).wait(1).to({rotation:43.8,y:9.4},0).wait(1).to({rotation:41.9,x:4.3,y:9},0).wait(1).to({rotation:39.9,y:8.6},0).wait(1).to({rotation:37.9,x:4.2,y:8.3},0).wait(1).to({rotation:35.8,y:7.8},0).wait(1).to({rotation:33.8,y:7.4},0).wait(1).to({rotation:31.8,x:4.1,y:7.1},0).wait(1).to({rotation:29.8,y:6.7},0).wait(1).to({rotation:27.8,x:4,y:6.3},0).wait(1).to({rotation:25.9,x:3.9,y:5.9},0).wait(1).to({rotation:24.1,x:3.8,y:5.6},0).wait(1).to({rotation:22.3,x:3.7,y:5.2},0).wait(1).to({rotation:20.7,x:3.6,y:4.9},0).wait(1).to({rotation:19.1,x:3.4,y:4.6},0).wait(1).to({rotation:17.5,y:4.4},0).wait(1).to({rotation:16.1,x:3.3,y:4.1},0).wait(1).to({rotation:14.7,x:3.1,y:3.8},0).wait(1).to({rotation:13.4,x:3,y:3.6},0).wait(1).to({rotation:12.2,x:2.9,y:3.4},0).wait(1).to({rotation:11,x:2.8,y:3.2},0).wait(1).to({rotation:10,x:2.7,y:3.1},0).wait(1).to({rotation:9,x:2.6,y:2.9},0).wait(1).to({rotation:8,x:2.5,y:2.7},0).wait(1).to({rotation:7.2,x:2.4,y:2.6},0).wait(1).to({rotation:6.4,x:2.3,y:2.5},0).wait(1).to({rotation:5.6,x:2.2,y:2.3},0).wait(1).to({rotation:4.9,x:2.1,y:2.2},0).wait(1).to({rotation:4.3,y:2.1},0).wait(1).to({rotation:3.7,x:2,y:2},0).wait(1).to({rotation:3.2,x:1.9,y:1.9},0).wait(1).to({rotation:2.7},0).wait(1).to({rotation:2.3,x:1.8,y:1.8},0).wait(1).to({rotation:1.9,y:1.7},0).wait(1).to({rotation:1.5,x:1.7},0).wait(1).to({rotation:1.2},0).wait(1).to({rotation:1,y:1.6},0).wait(1).to({rotation:0.7,y:1.5},0).wait(1).to({rotation:0.5,x:1.6},0).wait(1).to({rotation:0.4},0).wait(1).to({rotation:0.2},0).wait(1).to({rotation:0.1},0).wait(2).to({rotation:0},0).wait(1).to({regX:-7,regY:8.8,x:-7,y:8.8},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,3.2,3);


(lib.Символ7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ5();
	this.instance.parent = this;
	this.instance.setTransform(102.3,31.8,1.755,0.7,0,2.7,15.5,27.2,27.3);
	this.instance.compositeOperation = "lighter";

	this.instance_1 = new lib.Символ5();
	this.instance_1.parent = this;
	this.instance_1.setTransform(55.7,34,2.086,0.7,0,2.7,-15,27.2,27.2);
	this.instance_1.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.5,67.4);


(lib.Символ6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ7();
	this.instance.parent = this;
	this.instance.setTransform(74.3,33.7,1,1,0,0,0,74.3,33.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.238},49).to({alpha:1},50).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.5,67.4);


(lib.Символ2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*74);
	}
	this.frame_69 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(69).call(this.frame_69).wait(1));

	// Слой 1
	this.instance = new lib.Символ3();
	this.instance.parent = this;
	this.instance.setTransform(11.5,104,1,1,0,0,0,11.5,104);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.32},34).to({alpha:1},35).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,23,208);


(lib.Symbol812312333 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.Symbol6123();
	this.instance.parent = this;
	this.instance.setTransform(141.5,414,2.486,3.072,-6.1,0,0,135.9,30.3);
	this.instance.alpha = 0.309;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.Символ6();
	this.instance_1.parent = this;
	this.instance_1.setTransform(202.6,351.5,1,1,0,0,0,74.3,33.7);
	this.instance_1.alpha = 0.711;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer 6 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AyYQ6MAAAghzMAkxAAAIAABJIgmgLIARAeIgZBEIhrBQItuGIQgNgDgNgFQgbgMgBgMQAAgMAMgVIALgTIAAgQIhGANIgUAoIACBIIAtBLIAPDJIAyACIBsAZIAHBaIoBH/IWeDBIAAGZg");
	mask.setTransform(88.3,383.7);

	// Layer 5
	this.instance_2 = new lib.Symbol6copy();
	this.instance_2.parent = this;
	this.instance_2.setTransform(93.1,400.4,2.21,1.442,-2,0,0,136,30.2);
	this.instance_2.alpha = 0.609;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Layer 4 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	mask_1.graphics.p("AoEW3IAAmZIHJA+IhnqXIAogyIAAhSIBkgoIAFjhIBEgjIAAjuIAohLIglgmIAAAXIgtAlImWjIQgjgXAAgOQABgJgLgwIgKguIAAAAIAAAAIhAgRIAAtDIQJBLMgAjAsig");
	mask_1.setTransform(257.8,345.6);

	// Layer 2
	this.instance_3 = new lib.Symbol6123();
	this.instance_3.parent = this;
	this.instance_3.setTransform(365.2,254.2,1.442,1.442,-25.9,0,0,136.1,30.1);
	this.instance_3.alpha = 0.93;

	this.instance_3.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Layer 1
	this.instance_4 = new lib.bg_600();
	this.instance_4.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-204.2,0,1317.2,540.4);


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


(lib.Symbol34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*374);
	}
	this.frame_433 = function() {
		this.gotoAndPlay(1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(433).call(this.frame_433).wait(1));

	// Layer 1
	this.instance = new lib.Символ8();
	this.instance.parent = this;
	this.instance.setTransform(0.7,1.1,1,1,0,0,0,1.6,1.5);

	this.instance_1 = new lib.Symbol25();
	this.instance_1.parent = this;
	this.instance_1.setTransform(220.7,0.9,1.204,1.204,0,0,0,0.6,0.7);
	this.instance_1.alpha = 0;
	new cjs.ButtonHelper(this.instance_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},433).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,regX:0.6,regY:0.7,scaleX:1.2,scaleY:1.2,x:220.7,y:0.9,alpha:0},433).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.9,-0.4,3.2,3);


(lib.Symbol33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.gotoAndPlay(Math.random()*280);
	}
	this.frame_281 = function() {
		this.gotoAndPlay(2);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(281).call(this.frame_281).wait(1));

	// Layer 1
	this.instance = new lib.Символ10();
	this.instance.parent = this;
	this.instance.setTransform(1,0.8,1,1,0,0,0,1.9,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:0.5,regY:0.3,scaleX:1.2,scaleY:1.2,x:240.6,y:0.4,alpha:0},281).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(5,9.2,3.2,3.6);


(lib.Символ26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.Символ25();
	this.instance.parent = this;
	this.instance.setTransform(-5.3,-2.9,0.195,0.195,0,0,0,19.3,-1.3);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:-1.5,scaleX:0.68,scaleY:0.68,x:11,y:-16.5,alpha:0.879},50).to({regY:-1.2,scaleX:1.25,scaleY:1.25,x:40.2,y:-33.1,alpha:0},63).wait(48));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-11.2,-4.4,13.1,13.2);


(lib.Символ24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("At2grILlkUQAwB6AzBaQDuJeijoIQgViEgtijIKlkpID3KRI32I6g");
	mask.setTransform(36.5,24.7);

	// Слой 4
	this.instance = new lib.Символ26("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(21.3,30.3,1,1,0,-30,150,8.7,8.8);

	this.instance_1 = new lib.Символ26("synched",0);
	this.instance_1.parent = this;
	this.instance_1.setTransform(58.7,20.3,1,1,0,0,0,8.7,8.7);

	this.instance.mask = this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_1},{t:this.instance}]},30).to({state:[]},125).wait(12));

	// Слой 1
	this.instance_2 = new lib.Symbol8123123();
	this.instance_2.parent = this;
	this.instance_2.setTransform(32.4,17.9,0.17,0.166,-127.3,0,0,-246.1,13.4);
	this.instance_2.alpha = 0;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:-245.7,scaleY:0.08,x:39.3,y:12.5},41).to({regX:-246.1,scaleY:0.17,x:32.4,y:17.9,alpha:0.672},28,cjs.Ease.get(1)).to({regX:-246.2,regY:13.7,scaleY:0.21,x:28.7,y:20.7},57).to({alpha:0},29).wait(12));

	// Symbol 8123123
	this.instance_3 = new lib.Symbol8123123();
	this.instance_3.parent = this;
	this.instance_3.setTransform(37.2,13.5,0.178,0.166,97.7,0,0,-245.7,13.1);
	this.instance_3.alpha = 0;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:-245.8,regY:12.9,scaleY:0.07,x:27.9,y:12.1},41).to({regX:-245.7,regY:13.1,scaleY:0.17,x:37.2,y:13.5,alpha:0.672},28,cjs.Ease.get(1)).to({regX:-245.6,regY:12.9,scaleY:0.24,x:44.7,y:14.5},57).to({alpha:0},29).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.4,-1.6,73.4,49.1);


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


(lib.Symbol3123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 5
	this.instance = new lib.Символ24();
	this.instance.parent = this;
	this.instance.setTransform(120,76.9,1,1,0,0,0,35.9,22.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(154));

	// Слой 4
	this.instance_1 = new lib.Символ15();
	this.instance_1.parent = this;
	this.instance_1.setTransform(116.9,58.3,1,0.459,-15,0,0,27.9,27.8);
	this.instance_1.alpha = 0;
	this.instance_1.compositeOperation = "lighter";
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(11).to({_off:false},0).to({alpha:1},7).to({alpha:0},6).to({_off:true},1).wait(129));

	// Слой 3
	this.instance_2 = new lib.Символ13();
	this.instance_2.parent = this;
	this.instance_2.setTransform(115.9,58.6,1,1,0,0,0,52.9,18.7);
	this.instance_2.alpha = 0.391;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(11).to({alpha:1},7).to({alpha:0.391},16).wait(120));

	// Слой 2
	this.instance_3 = new lib.Символ14();
	this.instance_3.parent = this;
	this.instance_3.setTransform(114.2,56.5,1,1,0,0,0,20.8,11.9);
	this.instance_3.alpha = 0.391;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(11).to({alpha:1},7).to({alpha:0.391},16).wait(120));

	// Layer 1
	this.instance_4 = new lib.telo();
	this.instance_4.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(154));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,274,283);


(lib.Symbol1123 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// h2.png
	this.instance = new lib.Symbol5123();
	this.instance.parent = this;
	this.instance.setTransform(287.5,218,1,1,0,0,0,82.5,143);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({rotation:0.1,x:287.4},0).wait(1).to({x:287.2},0).wait(1).to({rotation:0.2,x:287.1},0).wait(1).to({rotation:0.3,x:286.9},0).wait(1).to({rotation:0.4,x:286.7,y:218.1},0).wait(1).to({rotation:0.5,x:286.4},0).wait(1).to({rotation:0.7,x:286.1},0).wait(1).to({rotation:0.8,x:285.8},0).wait(1).to({rotation:1,x:285.3,y:218.2},0).wait(1).to({rotation:1.3,x:284.9},0).wait(1).to({rotation:1.5,x:284.3},0).wait(1).to({rotation:1.8,x:283.7,y:218.3},0).wait(1).to({rotation:2.1,x:283.1},0).wait(1).to({rotation:2.5,x:282.4,y:218.4},0).wait(1).to({rotation:2.8,x:281.6},0).wait(1).to({rotation:3.2,x:280.7,y:218.5},0).wait(1).to({rotation:3.7,x:279.9,y:218.6},0).wait(1).to({rotation:4.1,x:278.9,y:218.7},0).wait(1).to({rotation:4.6,x:278},0).wait(1).to({rotation:5.1,x:276.9,y:218.8},0).wait(1).to({rotation:5.6,x:275.9},0).wait(1).to({rotation:6.1,x:274.9,y:218.9},0).wait(1).to({rotation:6.6,x:273.8,y:219},0).wait(1).to({rotation:7,x:272.9,y:219.1},0).wait(1).to({rotation:7.5,x:271.9,y:219.2},0).wait(1).to({rotation:7.9,x:271,y:219.3},0).wait(1).to({rotation:8.3,x:270.2},0).wait(1).to({rotation:8.7,x:269.3},0).wait(1).to({rotation:9.1,x:268.6,y:219.4},0).wait(1).to({rotation:9.4,x:267.9},0).wait(1).to({rotation:9.7,x:267.3,y:219.5},0).wait(1).to({rotation:10,x:266.7},0).wait(1).to({rotation:10.3,x:266.2,y:219.6},0).wait(1).to({rotation:10.5,x:265.7},0).wait(1).to({rotation:10.7,x:265.3},0).wait(1).to({rotation:10.9,x:264.9,y:219.7},0).wait(1).to({rotation:11,x:264.5},0).wait(1).to({rotation:11.2,x:264.3,y:219.8},0).wait(1).to({rotation:11.3,x:264},0).wait(1).to({rotation:11.4,x:263.8},0).wait(1).to({rotation:11.5,x:263.6},0).wait(1).to({rotation:11.6,x:263.5},0).wait(1).to({x:263.3},0).wait(1).to({rotation:11.7,x:263.2},0).wait(3).to({regY:143.1,x:263.1},0).wait(1).to({regY:143,y:219.7},0).wait(1).to({x:263.2},0).wait(1).to({rotation:11.6,x:263.3},0).wait(2).to({rotation:11.5,x:263.5},0).wait(1).to({rotation:11.4,x:263.7,y:219.6},0).wait(1).to({rotation:11.3,x:263.9},0).wait(1).to({rotation:11.2,x:264.1},0).wait(1).to({rotation:11.1,x:264.4},0).wait(1).to({rotation:10.9,x:264.8},0).wait(1).to({rotation:10.7,x:265.2},0).wait(1).to({rotation:10.5,x:265.6,y:219.5},0).wait(1).to({rotation:10.3,x:266.2},0).wait(1).to({rotation:10,x:266.7},0).wait(1).to({rotation:9.7,x:267.3,y:219.4},0).wait(1).to({rotation:9.4,x:268,y:219.3},0).wait(1).to({rotation:9,x:268.8},0).wait(1).to({rotation:8.6,x:269.5,y:219.2},0).wait(1).to({rotation:8.2,x:270.4},0).wait(1).to({rotation:7.8,x:271.3,y:219.1},0).wait(1).to({rotation:7.3,x:272.3,y:219},0).wait(1).to({rotation:6.8,x:273.2},0).wait(1).to({rotation:6.4,x:274.2,y:218.9},0).wait(1).to({rotation:5.9,x:275.2,y:218.8},0).wait(1).to({rotation:5.4,x:276.2,y:218.7},0).wait(1).to({rotation:4.9,x:277.2},0).wait(1).to({rotation:4.5,x:278.2,y:218.6},0).wait(1).to({rotation:4,x:279.1,y:218.5},0).wait(1).to({rotation:3.6,x:280},0).wait(1).to({rotation:3.2,x:280.8,y:218.4},0).wait(1).to({rotation:2.8,x:281.5,y:218.3},0).wait(1).to({rotation:2.5,x:282.2},0).wait(1).to({rotation:2.2,x:282.9},0).wait(1).to({rotation:1.9,x:283.5,y:218.1},0).wait(1).to({rotation:1.6,x:284.1,y:218.2},0).wait(1).to({rotation:1.4,x:284.6,y:218.1},0).wait(1).to({rotation:1.2,x:285.1},0).wait(1).to({rotation:1,x:285.4},0).wait(1).to({rotation:0.8,x:285.8,y:218},0).wait(1).to({rotation:0.6,x:286.1},0).wait(1).to({rotation:0.5,x:286.4},0).wait(1).to({rotation:0.4,x:286.6,y:217.9},0).wait(1).to({rotation:0.3,x:286.8,y:218},0).wait(1).to({rotation:0.2,x:287,y:217.9},0).wait(1).to({rotation:0.1,x:287.2},0).wait(2).to({x:287.3},0).wait(1).to({rotation:0,x:287.4},0).wait(1).to({x:287.5},0).wait(1).to({y:218},0).wait(1));

	// h1.png
	this.instance_1 = new lib.Symbol4123();
	this.instance_1.parent = this;
	this.instance_1.setTransform(226.5,97,1,1,0,0,0,44.5,29);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:46.5,regY:30,x:228.5,y:98},0).wait(3).to({rotation:0.1},0).wait(1).to({x:228.6},0).wait(2).to({rotation:0.2},0).wait(1).to({rotation:0.3},0).wait(1).to({x:228.7},0).wait(1).to({rotation:0.4,x:228.8},0).wait(1).to({rotation:0.5},0).wait(1).to({rotation:0.6,x:228.9},0).wait(1).to({rotation:0.7,x:229},0).wait(1).to({rotation:0.9,x:229.1,y:97.9},0).wait(1).to({rotation:1,x:229.2},0).wait(1).to({rotation:1.2,x:229.3},0).wait(1).to({rotation:1.4,x:229.4},0).wait(1).to({rotation:1.6,x:229.5},0).wait(1).to({rotation:1.8,x:229.7},0).wait(1).to({rotation:2,x:229.8},0).wait(1).to({rotation:2.2,x:229.9},0).wait(1).to({rotation:2.5,x:230.1,y:97.8},0).wait(1).to({rotation:2.7,x:230.3},0).wait(1).to({rotation:3,x:230.4},0).wait(1).to({rotation:3.2,x:230.6},0).wait(1).to({rotation:3.4,x:230.7},0).wait(1).to({rotation:3.6,x:230.8},0).wait(1).to({rotation:3.9,x:231},0).wait(1).to({rotation:4.1,x:231.1,y:97.7},0).wait(1).to({rotation:4.2,x:231.2},0).wait(1).to({rotation:4.4,x:231.3},0).wait(1).to({rotation:4.6,x:231.4},0).wait(1).to({rotation:4.7,x:231.6},0).wait(1).to({rotation:4.9},0).wait(1).to({rotation:5,x:231.7},0).wait(1).to({rotation:5.1,x:231.8},0).wait(1).to({rotation:5.2},0).wait(1).to({rotation:5.3,x:231.9,y:97.6},0).wait(1).to({rotation:5.4},0).wait(1).to({x:232},0).wait(1).to({rotation:5.5},0).wait(1).to({x:232.1},0).wait(1).to({rotation:5.6},0).wait(3).to({rotation:5.7},0).wait(3).to({regX:44.6,regY:29.1,x:230.3,y:96.4},0).wait(1).to({regX:46.5,regY:30,x:232.1,y:97.5},0).wait(3).to({rotation:5.6},0).wait(1).to({x:232},0).wait(2).to({rotation:5.5},0).wait(2).to({rotation:5.4,x:231.9},0).wait(1).to({rotation:5.3},0).wait(1).to({rotation:5.2,x:231.8,y:97.6},0).wait(1).to({rotation:5.1,x:231.7},0).wait(1).to({rotation:5,x:231.6},0).wait(1).to({rotation:4.9},0).wait(1).to({rotation:4.7,x:231.5},0).wait(1).to({rotation:4.5,x:231.3},0).wait(1).to({rotation:4.4,x:231.2},0).wait(1).to({rotation:4.2,x:231.1},0).wait(1).to({rotation:4,x:231,y:97.7},0).wait(1).to({rotation:3.8,x:230.9,y:97.6},0).wait(1).to({rotation:3.6,x:230.7,y:97.7},0).wait(1).to({rotation:3.3,x:230.5},0).wait(1).to({rotation:3.1},0).wait(1).to({rotation:2.9,x:230.3},0).wait(1).to({rotation:2.6,x:230.2},0).wait(1).to({rotation:2.4,x:230},0).wait(1).to({rotation:2.2,x:229.8,y:97.8},0).wait(1).to({rotation:2,x:229.7},0).wait(1).to({rotation:1.8,x:229.6},0).wait(1).to({rotation:1.6,x:229.5},0).wait(1).to({rotation:1.4,x:229.4},0).wait(1).to({rotation:1.2,x:229.2},0).wait(1).to({rotation:1.1,x:229.1},0).wait(1).to({rotation:0.9,x:229},0).wait(1).to({rotation:0.8,y:97.9},0).wait(1).to({rotation:0.7,x:228.9},0).wait(1).to({rotation:0.6,x:228.8},0).wait(1).to({rotation:0.5},0).wait(1).to({rotation:0.4,x:228.7},0).wait(1).to({rotation:0.3},0).wait(1).to({x:228.6},0).wait(1).to({rotation:0.2},0).wait(1).to({rotation:0.1,x:228.5},0).wait(3).to({rotation:0},0).wait(4).to({regX:44.5,regY:29,x:226.5,y:97},0).wait(1));

	// nogi.png
	this.instance_2 = new lib.Symbol2123();
	this.instance_2.parent = this;
	this.instance_2.setTransform(155,211,1,1,0,0,0,113,102);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(6).to({x:155.1},0).wait(1).to({skewX:0.1},0).wait(2).to({x:155.2},0).wait(3).to({skewX:0.2,x:155.3},0).wait(1).to({x:155.4},0).wait(1).to({x:155.5},0).wait(1).to({skewX:0.3},0).wait(1).to({x:155.6},0).wait(1).to({skewX:0.4,x:155.7},0).wait(1).to({x:155.8},0).wait(1).to({skewX:0.5,x:155.9},0).wait(1).to({x:156},0).wait(1).to({skewX:0.6,x:156.1},0).wait(1).to({skewX:0.7,x:156.2},0).wait(1).to({x:156.4},0).wait(1).to({skewX:0.8,x:156.5},0).wait(1).to({skewX:0.9,x:156.6},0).wait(1).to({x:156.7},0).wait(1).to({skewX:1,x:156.8},0).wait(1).to({x:156.9},0).wait(1).to({skewX:1.1,x:157},0).wait(1).to({skewX:1.2,x:157.1},0).wait(1).to({x:157.2},0).wait(1).to({x:157.3},0).wait(1).to({skewX:1.3,x:157.4},0).wait(2).to({skewX:1.4,x:157.5},0).wait(1).to({x:157.6},0).wait(3).to({skewX:1.5,x:157.7},0).wait(2).to({x:157.8},0).wait(8).to({regX:113.1,x:157.9},0).wait(1).to({regX:113,x:157.8},0).wait(5).to({x:157.7},0).wait(3).to({x:157.6},0).wait(1).to({skewX:1.4},0).wait(2).to({x:157.5},0).wait(2).to({skewX:1.3,x:157.4},0).wait(1).to({x:157.3},0).wait(1).to({skewX:1.2,x:157.2},0).wait(2).to({skewX:1.1,x:157.1},0).wait(1).to({x:156.9},0).wait(1).to({skewX:1},0).wait(1).to({x:156.7},0).wait(1).to({skewX:0.9,x:156.6},0).wait(1).to({skewX:0.8,x:156.5},0).wait(1).to({x:156.4},0).wait(1).to({skewX:0.7,x:156.3},0).wait(1).to({skewX:0.6,x:156.2},0).wait(1).to({x:156},0).wait(1).to({skewX:0.5,x:155.9},0).wait(1).to({x:155.8},0).wait(1).to({skewX:0.4,x:155.7},0).wait(2).to({skewX:0.3,x:155.5},0).wait(2).to({skewX:0.2,x:155.4},0).wait(1).to({x:155.3},0).wait(3).to({skewX:0.1,x:155.2},0).wait(1).to({x:155.1},0).wait(3).to({x:155},0).wait(1).to({skewX:0},0).wait(8));

	// telo.png
	this.instance_3 = new lib.Symbol3123();
	this.instance_3.parent = this;
	this.instance_3.setTransform(137,141.5,1,1,0,0,0,137,141.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(3).to({x:137.1},0).wait(3).to({rotation:-0.1,x:137.2},0).wait(2).to({x:137.3,y:141.6},0).wait(2).to({rotation:-0.2,x:137.4},0).wait(1).to({x:137.5},0).wait(1).to({rotation:-0.3,x:137.6,y:141.7},0).wait(1).to({x:137.7},0).wait(1).to({rotation:-0.4,x:137.8},0).wait(1).to({rotation:-0.5,x:138,y:141.8},0).wait(1).to({x:138.1},0).wait(1).to({rotation:-0.6,x:138.3,y:141.9},0).wait(1).to({rotation:-0.7,x:138.4},0).wait(1).to({rotation:-0.8,x:138.7,y:142},0).wait(1).to({rotation:-0.9,x:138.9,y:142.1},0).wait(1).to({rotation:-1,x:139.1},0).wait(1).to({rotation:-1.1,x:139.2},0).wait(1).to({rotation:-1.2,x:139.4,y:142.2},0).wait(1).to({rotation:-1.3,x:139.6,y:142.3},0).wait(1).to({rotation:-1.4,x:139.9},0).wait(1).to({rotation:-1.5,x:140.1,y:142.4},0).wait(1).to({rotation:-1.6,x:140.3,y:142.5},0).wait(1).to({rotation:-1.7,x:140.5},0).wait(1).to({rotation:-1.8,x:140.7,y:142.6},0).wait(1).to({rotation:-1.9,x:140.8},0).wait(1).to({rotation:-2,x:140.9,y:142.7},0).wait(1).to({x:141.1},0).wait(1).to({rotation:-2.1,x:141.2},0).wait(1).to({x:141.4,y:142.8},0).wait(1).to({rotation:-2.2,x:141.5},0).wait(1).to({rotation:-2.3,x:141.6},0).wait(1).to({x:141.7,y:142.9},0).wait(1).to({x:141.8},0).wait(1).to({rotation:-2.4},0).wait(1).to({x:141.9},0).wait(1).to({x:142},0).wait(2).to({rotation:-2.5},0).wait(2).to({x:142.1,y:143},0).wait(4).to({regX:137.1,y:143.1},0).wait(1).to({regX:137,x:142,y:143},0).wait(1).to({x:142.1},0).wait(1).to({x:142,y:143.1},0).wait(1).to({y:143},0).wait(2).to({x:141.9},0).wait(1).to({rotation:-2.4},0).wait(2).to({x:141.8},0).wait(1).to({rotation:-2.3},0).wait(1).to({x:141.7,y:142.9},0).wait(1).to({x:141.5},0).wait(1).to({rotation:-2.2},0).wait(1).to({rotation:-2.1,x:141.3},0).wait(1).to({x:141.2,y:142.8},0).wait(1).to({rotation:-2,x:141,y:142.7},0).wait(1).to({rotation:-1.9,x:140.9},0).wait(1).to({rotation:-1.8,x:140.7,y:142.6},0).wait(1).to({x:140.6},0).wait(1).to({rotation:-1.7,x:140.4,y:142.5},0).wait(1).to({rotation:-1.6,x:140.1},0).wait(1).to({rotation:-1.5,x:140,y:142.4},0).wait(1).to({rotation:-1.4,x:139.7},0).wait(1).to({rotation:-1.3,x:139.5,y:142.3},0).wait(1).to({rotation:-1.2,x:139.3,y:142.2},0).wait(1).to({rotation:-1.1,x:139.1,y:142.1},0).wait(1).to({rotation:-1,x:138.9},0).wait(1).to({rotation:-0.9,x:138.8},0).wait(1).to({rotation:-0.8,x:138.6,y:142},0).wait(1).to({rotation:-0.7,x:138.4},0).wait(1).to({rotation:-0.6,x:138.2,y:141.9},0).wait(1).to({rotation:-0.5,x:138.1},0).wait(1).to({x:137.9},0).wait(1).to({rotation:-0.4,x:137.8,y:141.8},0).wait(1).to({rotation:-0.3,x:137.7,y:141.7},0).wait(1).to({x:137.6},0).wait(1).to({x:137.5},0).wait(1).to({rotation:-0.2,x:137.4},0).wait(1).to({x:137.3},0).wait(1).to({rotation:-0.1,y:141.6},0).wait(1).to({x:137.2},0).wait(2).to({x:137.1},0).wait(1).to({rotation:0},0).wait(2).to({x:137},0).wait(1).to({y:141.5},0).wait(1).to({y:141.6},0).wait(2).to({y:141.5},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,447.9,428.9);


// stage content:



(lib._300x600_LoL_Zed_001 = function(mode,startPosition,loop) {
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

	// Слой 2
	this.instance_1 = new lib.Символ2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-180.2,-128.8,1,1.523,-54.1,0,0,14.7,-1.3);
	this.instance_1.compositeOperation = "lighter";

	this.instance_2 = new lib.Символ2();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-180.3,-128.7,1,1.796,-42.4,0,0,14.7,-1.2);
	this.instance_2.compositeOperation = "lighter";

	this.instance_3 = new lib.Символ2();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-180.2,-128.7,1.494,2.175,-46.9,0,0,14.7,-1.2);
	this.instance_3.alpha = 0.801;
	this.instance_3.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 3
	this.instance_4 = new lib.Symbol33();
	this.instance_4.parent = this;
	this.instance_4.setTransform(367.7,127.4,4.123,4.123,149.7,0,0,0.6,0.1);

	this.instance_5 = new lib.Symbol34();
	this.instance_5.parent = this;
	this.instance_5.setTransform(324.9,38.4,2.637,2.637,57,0,0,0.7,0.8);

	this.instance_6 = new lib.Symbol31();
	this.instance_6.parent = this;
	this.instance_6.setTransform(402.1,58.4,2.887,2.887,150,0,0,0.7,1.4);

	this.instance_7 = new lib.Symbol34();
	this.instance_7.parent = this;
	this.instance_7.setTransform(325.3,-7.1,4.994,2.321,140.7,0,0,0.7,0.9);

	this.instance_8 = new lib.Symbol29copy();
	this.instance_8.parent = this;
	this.instance_8.setTransform(249.7,-50.8,3.079,3.079,140.5,0,0,3.3,2.8);

	this.instance_9 = new lib.Symbol33();
	this.instance_9.parent = this;
	this.instance_9.setTransform(228.6,12.8,4.123,4.123,149.7,0,0,0.6,0.1);

	this.instance_10 = new lib.Symbol34();
	this.instance_10.parent = this;
	this.instance_10.setTransform(298.7,-44.2,3.956,3.956,132,0,0,0.7,0.8);

	this.instance_11 = new lib.Symbol31();
	this.instance_11.parent = this;
	this.instance_11.setTransform(419.7,-12.6,2.887,2.887,150,0,0,0.7,1.5);

	this.instance_12 = new lib.Symbol34();
	this.instance_12.parent = this;
	this.instance_12.setTransform(221,-27.4,2.321,2.321,155.7,0,0,0.8,0.9);

	this.instance_13 = new lib.Symbol29copy();
	this.instance_13.parent = this;
	this.instance_13.setTransform(352.8,125.6,3.079,3.079,170.5,0,0,3.3,2.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Layer 3
	this.instance_14 = new lib.Symbol1123();
	this.instance_14.parent = this;
	this.instance_14.setTransform(121,170.5,1,1,0,0,0,137,156.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Layer 2
	this.instance_15 = new lib.Символ1123();
	this.instance_15.parent = this;
	this.instance_15.setTransform(150,444.5,1,1,0,0,0,150,155.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

	// Слой 5
	this.instance_16 = new lib.Symbol33();
	this.instance_16.parent = this;
	this.instance_16.setTransform(-27.2,61.6,1.91,1.91,0,-149.7,30.3,0.6,0.1);

	this.instance_17 = new lib.Symbol34();
	this.instance_17.parent = this;
	this.instance_17.setTransform(-7.3,20.3,1.222,1.222,0,-57,123,0.7,0.9);

	this.instance_18 = new lib.Symbol31();
	this.instance_18.parent = this;
	this.instance_18.setTransform(-43.1,29.6,1.338,1.338,0,180,0,0.7,1.4);

	this.instance_19 = new lib.Symbol34();
	this.instance_19.parent = this;
	this.instance_19.setTransform(-7.5,-0.8,2.314,1.075,0,-140.7,39.3,0.7,0.9);

	this.instance_20 = new lib.Symbol29copy();
	this.instance_20.parent = this;
	this.instance_20.setTransform(27.6,-21,1.426,1.426,0,-140.5,39.5,3.4,2.8);

	this.instance_21 = new lib.Symbol33();
	this.instance_21.parent = this;
	this.instance_21.setTransform(37.3,8.5,1.91,1.91,0,-149.7,30.3,0.6,0.1);

	this.instance_22 = new lib.Symbol34();
	this.instance_22.parent = this;
	this.instance_22.setTransform(4.8,-18,1.833,1.833,0,-117,63,0.7,0.8);

	this.instance_23 = new lib.Symbol31();
	this.instance_23.parent = this;
	this.instance_23.setTransform(-51.2,-3.1,1.338,1.338,0,-150,30,0.8,1.4);

	this.instance_24 = new lib.Symbol34();
	this.instance_24.parent = this;
	this.instance_24.setTransform(40.8,-10.2,1.075,1.075,0,-155.7,24.3,0.8,0.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(1));

	// Layer 1
	this.instance_25 = new lib.Symbol812312333();
	this.instance_25.parent = this;
	this.instance_25.setTransform(150,246,1,1,0,0,0,150,246);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1214,164,2477,780);

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;
