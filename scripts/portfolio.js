// DOM content loaded
document.addEventListener("DOMContentLoaded", function() {  

// portfolio

let portfolioShapeArr = gsap.utils.toArray(".portfolio_shape");

function getRandomInt(max) {
return Math.floor(Math.random() * (max + 1));
}

var randomShape = 0;
var shape = portfolioShapeArr[0];

let shapeRotation = gsap.timeline();

var getRandom = function() {
randomShape = getRandomInt(11);
shape = portfolioShapeArr[randomShape];
shapeRotation.to(shape, {rotation: '+=90', duration: 1, ease: 'power1.inOut', onComplete: () => getRandom()});
}

getRandom();


});