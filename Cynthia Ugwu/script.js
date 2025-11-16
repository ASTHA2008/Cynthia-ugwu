
import LocomotiveScroll from 'https://cdn.jsdelivr.net/npm/locomotive-scroll@latest/dist/locomotive-scroll.esm.js';

const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});


function skewcircle() {
    // define default scale value
    let xscale = 1;
    let yscale = 1;
    var xprev = 0;
    var yprev = 0;
    window.addEventListener("mousemove", function (dets) {
        // clearTimeout(timeout);

        console.log(gsap.utils.clamp(0.8, 1.2, dets.clientX - xprev));
        console.log(gsap.utils.clamp(0.8, 1.2, dets.clientY - yprev));

        xprev = dets.clientX;
        yprev = dets.clientY
        //clamp--<gsap 
        circleFollower(xscale, yscale);
        //  setTimeout(function(){
        //  var timeout=document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px,${dets.clientY}px) scale(1,1)`;
        //  },100);
    })
};
skewcircle();
function circleFollower(xscale, yscale) {
    window.addEventListener("mousemove", function (dets) {
        document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px,${dets.clientY}px) scale(${xscale},${yscale})`;

    })

}
function firstpageanimation() {
    let tl = gsap.timeline();
    tl.from(".nav", {
        y: '-10',
        duration: 1.5,
        opacity: 0,
        ease: Expo.easeInOut
    })
        .to(".boundingelem", {
            y: '0',
            duration: 2,
            ease: Expo.easeInOut,
            stagger: 0.3,
            delay: -1,
        })
        .from("#landing-page-footer", {
            y: '-10',
            duration: 1.5,
            delay: -1,
            opacity: 0,
            ease: Expo.easeInOut
        })
}

let elem = document.querySelectorAll("#elem").forEach(function (elem) {
    let rotate=0;
    let diffrot=0;
    elem.addEventListener("mousemove", function (dets) {
      let diff=dets.clientY-elem.getBoundingClientRect().top;
      diffrot = dets.clientX-rotate;
      rotate = dets.clientX;
    
        gsap.to(elem.querySelector("img"), {
            rotate:gsap.utils.clamp(-10,20,diffrot),
            opacity: 1,
            ease: Power3,
            top:diff,
            left:dets.clientX

        })
       
    })

   
     elem.addEventListener("mouseleave", function (dets) {
          gsap.to(elem.querySelector("img"), {
            opacity: 0,
            ease: Power3,
            duration:0.5,

        })
    });
});


let tl=gsap.timeline();
tl.to("#fs",{
    height:0,
    duaration:4,
    delay:1,
    ease:Expo.easeInOut,
    
})
let main1=document.querySelector("#loading");
let percent=document.querySelector("#percentText");
let interval = setInterval(function(){
  let count = parseInt(percent.textContent);
if( count<=99){
    count++;
    main1.style.width=`${count}%`;
    percent.textContent=`${count}%`;
      
}else {
    main1.style.width="100%";
    clearInterval(interval);
}
})
gsap.to("#series-element",{
    
})



circleFollower();
firstpageanimation();
