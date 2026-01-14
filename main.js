/* Scroll reveal */
const reveals=document.querySelectorAll('.reveal');
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('active');
  });
},{threshold:.2});
reveals.forEach(r=>io.observe(r));

/* Back to top */
const btn=document.getElementById('topBtn');
window.addEventListener('scroll',()=>{
  btn.style.display=window.scrollY>400?'block':'none';
});
btn.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
// Counter ++
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const target = +counter.getAttribute('data-target');
  let count = 0;
  const speed = 60;

  const updateCounter = () => {
    const increment = Math.ceil(target / 200);

    if (count < target) {
      count += increment;
      counter.innerText = count;
      setTimeout(updateCounter, speed);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
});

const countersaboutus = document.querySelectorAll('.counter');
let started = false;

function startCounter(){
    countersaboutus.forEach(counter=>{
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = target / 200;

        const update = () => {
            count += speed;
            if(count < target){
                counter.innerText = Math.floor(count);
                requestAnimationFrame(update);
            } else {
                counter.innerText = target;
            }
        };
        update();
    });
}

window.addEventListener('scroll',()=>{
    const section = document.querySelector('.counter-section');
    const sectionTop = section.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if(sectionTop < screenHeight - 100 && !started){
        startCounter();
        started = true;
    }
});