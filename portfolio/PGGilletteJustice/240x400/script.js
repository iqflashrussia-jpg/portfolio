! function (e, a) {
    "use strict";
    var t, o, r = e.document
        , l = new TimelineLite
        , s = r.getElementById("container_dc");
    t = function () {
        l.set(".copy1", {
            autoAlpha: 0
            , transformOrigin: "50% 0"
        }).set([".copy2", "#bg", "#flare-blue", "#flare-white"], {
            autoAlpha: 0
        }).set("#razor", {
            scale: 2.25
            , autoAlpha: 0
            , transformOrigin: "50% 20%"
        }).addLabel("frame1").to("#copy1", 1.5, {
            autoAlpha: 1
            , rotation: .01
        }, "frame1+=0.3").addLabel("frame2", "frame1+=3").to("#bg", .5, {
            autoAlpha: 1
            , ease: Power2.easeOut
        }, "frame2").to(["#justice-league", ".copy1"], .5, {
            autoAlpha: 0
            , ease: Power2.easeOut
        }, "frame2").to("#razor", .4, {
            scale: 1.175
            , x: 80
            , y: 8
            , autoAlpha: 1
            , rotation: .01
            , ease: Elastic.easeOut.config(.5, 1)
        }, "frame2+=0.35").to(["#flare-blue", "#flare-white"], 1.5, {
            autoAlpha: .9
        }, "frame2+=0.75").staggerTo(".copy2", 1, {
            autoAlpha: 1
        }, 1, "frame2+=1").addLabel("flare", "frame2+=0.35").to(["#flare-blue", "#flare-white"], .25, {
            x: 30
            , ease: Power3.easeOut
        }, "flare").set("#flare-white", {
            scale: .5
            , rotation: -90
        }, "flare").to("#flare-white", .2, {
            autoAlpha: .9
        }, "flare").to("#flare-white", .2, {
            scale: 2
            , ease: Power4.easeOut
        }, "flare+=0.1").to("#flare-blue", .2, {
            scaleX: 1.3
            , scaleY: 1.15
            , ease: Power4.easeOut
        }, "flare").to("#flare-white", .6, {
            rotation: 0
            , ease: Power4.easeOut
        }, "flare+=0.1").to(["#flare-blue", "#flare-white"], .6, {
            autoAlpha: .8
            , scale: 1
            , ease: Power4.easeOut
        }, "flare+=0.4")
    }, o = function () {
        s.style.opacity = 1, t(), e.callPhantom && (l.progress(1), e.callPhantom("takeShot"))
    }, e.init = o, e.tl = l
}(this);
