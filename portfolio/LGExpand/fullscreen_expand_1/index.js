var P1io = Power1.easeInOut,
    P1i = Power1.easeIn,
    P1o = Power1.easeOut,
    P3io = Power3.easeInOut,
    P3i = Power3.easeIn,
    P3o = Power3.easeOut,
    bo = Back.easeOut,
    bio = Back.easeInOut,
    no = Power0.easeNone;

var banWidth = exp_bnr_cont.clientWidth;
var banHeight = exp_bnr_cont.clientHeight;
var racio = banWidth/banHeight;

scaling_svg.style.overflow = "visible";

function resWin() {

banWidth = exp_bnr_cont.clientWidth;
banHeight = exp_bnr_cont.clientHeight;
racio = banWidth/banHeight;

if (racio > 0.3 && racio < 0.6) {
    vert.style.visibility = "visible";
    st.style.visibility = "hidden";
    gor.style.visibility = "hidden";
}

if (racio >= 0.6 && racio < 1) {
    vert.style.visibility = "hidden";
    st.style.visibility = "visible";
    gor.style.visibility = "hidden";
}

if (racio >= 1) {
    vert.style.visibility = "hidden";
    st.style.visibility = "hidden";
    gor.style.visibility = "visible";
}



rectSize = 5000;


}

resWin();

window.addEventListener('resize', resWin);

var cadrArr = [cadr_1,cadr_2,cadr_3,cadr_4];

var cadrNum = 0;

var i = 0;

function cadrMove() {

    var timerId = setInterval(function() {

        if (i < 3) {
           TweenMax.fromTo(cadrArr[i], 1, {x:0, ease:P1io}, {x:-rectSize, ease:P1io});
           TweenMax.fromTo(cadrArr[i+1], 1, {x:rectSize, ease:P1io}, {x:0, ease:P1io});
           i++;
           cadrNum++;
        }

        if (i === 3) {

            function func() {
                TweenMax.fromTo(cadrArr[3], 1, {x:0, ease:P1io}, {x:-rectSize, ease:P1io});
                TweenMax.fromTo(cadrArr[0], 1, {x:rectSize, ease:P1io}, {x:0, ease:P1io});
            i = 0;
            cadrNum = 0;
            }

            setTimeout(func, 5000);


        }

    }, 5000);

}

//cadrMove();

//TweenMax.set(btn_pl_lt, {autoAlpha:0});
TweenMax.set(gor, {y:-700});
TweenMax.set(vert, {scale:1.5, transformOrigin:"50% 0%"});
TweenMax.set([lft,rt], {scale:0.5, transformOrigin:"50% 50%"});

onMouseInLft = function() {
    TweenMax.to(lft, 0.5, {x:15, ease:P1io});
};

onMouseOutLft = function() {
   TweenMax.to(lft, 0.5, {x:0, ease:P1io});
};

onClickLft = function() {

   if (i > 0) {
           console.log(rectSize);
           TweenMax.fromTo(cadrArr[i], 1, {x:0, ease:P1io}, {x:rectSize, ease:P1io});
           TweenMax.fromTo(cadrArr[i-1], 1, {x:-rectSize, ease:P1io}, {x:0, ease:P1io});
           i--;
           cadrNum--;
        }
};

lft_btn_pol.addEventListener( "mouseover" , onMouseInLft);
lft_btn_pol.addEventListener( "mouseout" , onMouseOutLft);
lft_btn_pol.addEventListener( "click" , onClickLft);

onMouseInRt = function() {
    TweenMax.to(rt, 0.5, {x:-15, ease:P1io});
};

onMouseOutRt = function() {
   TweenMax.to(rt, 0.5, {x:0, ease:P1io});
};

onClickRt = function() {




    if (i < 3) {
           console.log(rectSize);
           TweenMax.fromTo(cadrArr[i], 1, {x:0, ease:P1io}, {x:-rectSize, ease:P1io});
           TweenMax.fromTo(cadrArr[i+1], 1, {x:rectSize, ease:P1io}, {x:0, ease:P1io});
           i++;
           cadrNum++;
        }

};

rt_btn_pol.addEventListener( "mouseover" , onMouseInRt);
rt_btn_pol.addEventListener( "mouseout" , onMouseOutRt);
rt_btn_pol.addEventListener( "click" , onClickRt);

onMouseInMain = function() {
    //TweenMax.to(lft, 0.5, {autoAlpha:1, ease:P1io});
};

onMouseOutMain = function() {
   //TweenMax.to(lft, 0.5, {autoAlpha:0, ease:P1io});
};

mainLink.addEventListener( "mouseover" , onMouseInMain);
mainLink.addEventListener( "mouseout" , onMouseOutMain);
