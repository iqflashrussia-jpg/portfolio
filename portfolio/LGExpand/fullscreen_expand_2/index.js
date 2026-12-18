var P1io = Power1.easeInOut,
    P1i = Power1.easeIn,
    P1o = Power1.easeOut,
    P3io = Power3.easeInOut,
    P3i = Power3.easeIn,
    P3o = Power3.easeOut,
    bo = Back.easeOut,
    bio = Back.easeInOut,
    no = Power0.easeNone;

var cadrArr = [cadr_1,cadr_2,cadr_3,cadr_4];

var cadrNum = 0;

var i = 0;

function cadrMove() {

    var timerId = setInterval(function() {

        if (i < 3) {
           TweenMax.fromTo(cadrArr[i], 1, {x:0, ease:P1io}, {x:-1920, ease:P1io});
           TweenMax.fromTo(cadrArr[i+1], 1, {x:1920, ease:P1io}, {x:0, ease:P1io});
           console.log(i);
           console.log(cadrArr[i]);
           console.log(cadrArr[i+1]);
           i++;
           cadrNum++;
        }

        if (i === 3) {

            function func() {
                console.log(i);
                console.log(cadrArr[3]);
                console.log(cadrArr[0]);
                TweenMax.fromTo(cadrArr[3], 1, {x:0, ease:P1io}, {x:-1920, ease:P1io});
                TweenMax.fromTo(cadrArr[0], 1, {x:1920, ease:P1io}, {x:0, ease:P1io});
            i = 0;
            cadrNum = 0;
            }

            setTimeout(func, 5000);


        }

    }, 5000);

}

//cadrMove();

TweenMax.set(btn_pl_lt, {autoAlpha:0});

onMouseInLft = function() {
    TweenMax.to(lft_btn, 0.5, {x:15, ease:P1io});
};

onMouseOutLft = function() {
   TweenMax.to(lft_btn, 0.5, {x:0, ease:P1io});
};

onClickLft = function() {

    if (i > 0) {
           TweenMax.fromTo(cadrArr[i], 1, {x:0, ease:P1io}, {x:1920, ease:P1io});
           TweenMax.fromTo(cadrArr[i-1], 1, {x:-1920, ease:P1io}, {x:0, ease:P1io});
           console.log(i);
           console.log(cadrArr[i]);
           console.log(cadrArr[i+1]);
           i--;
           cadrNum--;
        }

};

lft_btn_pol.addEventListener( "mouseover" , onMouseInLft);
lft_btn_pol.addEventListener( "mouseout" , onMouseOutLft);
lft_btn_pol.addEventListener( "click" , onClickLft);

onMouseInRt = function() {
    TweenMax.to(rt_btn, 0.5, {x:-15, ease:P1io});
};

onMouseOutRt = function() {
   TweenMax.to(rt_btn, 0.5, {x:0, ease:P1io});
};

onClickRt = function() {

    if (i < 3) {
           TweenMax.fromTo(cadrArr[i], 1, {x:0, ease:P1io}, {x:-1920, ease:P1io});
           TweenMax.fromTo(cadrArr[i+1], 1, {x:1920, ease:P1io}, {x:0, ease:P1io});
           console.log(i);
           console.log(cadrArr[i]);
           console.log(cadrArr[i+1]);
           i++;
           cadrNum++;
        }
};

rt_btn_pol.addEventListener( "mouseover" , onMouseInRt);
rt_btn_pol.addEventListener( "mouseout" , onMouseOutRt);
rt_btn_pol.addEventListener( "click" , onClickRt);

onMouseInMain = function() {
    TweenMax.to(btn_pl_lt, 0.5, {autoAlpha:1, ease:P1io});
};

onMouseOutMain = function() {
   TweenMax.to(btn_pl_lt, 0.5, {autoAlpha:0, ease:P1io});
};

mainLink.addEventListener( "mouseover" , onMouseInMain);
mainLink.addEventListener( "mouseout" , onMouseOutMain);
