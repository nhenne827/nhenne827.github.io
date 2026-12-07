//Code by Nevan Hennessy for WCWP100 WP3
"use strict";
let initialYValue = 0;
let newYValue = 0;
let headerValue = document.querySelector('header');
function stickyHeader() {
    newYValue = window.pageYOffset;
    if (initialYValue < newYValue) {    //scroll down
        headerValue.style.transform = 'translateY(0px)';
        headerValue.style.transitionDuration = '0.18s';
        headerValue.style.transitionDelay = '0.1s'
        headerValue.style.transitionTimingFunction = 'ease-out';
    }   else {                          //scroll up
        headerValue.style.transform = 'translateY(22px)';
        headerValue.style.transitionDuration = '0.18s';
        headerValue.style.transitionDelay = '0.1s'
    }
    initialYValue = newYValue;
}
function moveHeader() {
    setTimeout(() => {
        headerValue.style.transform = 'translateY(0px)';
        headerValue.style.transitionDuration = '0.18s';
        headerValue.style.transitionTimingFunction = 'ease-out';
    }, 750);
}
function resizeContainer() {
    if (window.innerWidth == 900 || window.innerWidth < 900) {
        document.querySelector('main').style.width = '700px';
        document.querySelector('header').style.marginLeft = 'calc(100% / 2 - 349px - 1px)';
        document.querySelector('header').style.width = '698px';
    }   else {
        if ( window.innerWidth > 900 ){
            document.querySelector('main').style.width = '900px';
            document.querySelector('header').style.marginLeft = 'calc(100% / 2 - 449px - 1px)';
            document.querySelector('header').style.width = '898px';
        }   else {
            return;
        }
    }
}
do {
    resizeContainer();
    document.querySelector('header').style.transform = 'translateY(22px)';
    document.addEventListener('scroll', stickyHeader);
    window.addEventListener('resize', resizeContainer);
}
while (document.readyState === "complete");