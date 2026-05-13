const lenis = new Lenis();

function raf(time){
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);

gsap.from('.hero h1',{
  y:100,
  opacity:0,
  duration:1.2
});

gsap.from('.hero p',{
  y:50,
  opacity:0,
  duration:1,
  delay:.3
});

gsap.from('.hero-buttons',{
  y:30,
  opacity:0,
  duration:1,
  delay:.5
});

gsap.utils.toArray('.reveal').forEach(section=>{

  gsap.from(section,{
    scrollTrigger:{
      trigger:section,
      start:'top 80%'
    },

    y:80,
    opacity:0,
    duration:1.2
  });

});

const cursor = document.querySelector('.cursor');

window.addEventListener('mousemove',e=>{

  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';

});