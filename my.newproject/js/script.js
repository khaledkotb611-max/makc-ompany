// ==========================
// STICKY NAVBAR
// ==========================

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        nav.style.background = "#ffffff";
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";

    } else {

        nav.style.background = "#ffffff";
        nav.style.boxShadow = "none";

    }

});

// ==========================
// SCROLL ANIMATION
// ==========================

const hiddenElements = document.querySelectorAll(
".about,.products,.why,.projects,.contact,.card,.feature,.project"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

});

hiddenElements.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(60px)";
    el.style.transition=".8s";

    observer.observe(el);

});

// ==========================
// COUNTER
// ==========================

const counters = document.querySelectorAll(".stat h2");

counters.forEach(counter=>{

    const updateCounter=()=>{

        const target = +counter.innerText.replace("+","");

        const count = +counter.getAttribute("data-count") || 0;

        const increment = Math.ceil(target/100);

        if(count<target){

            const newCount = count + increment;

            counter.setAttribute("data-count",newCount);

            counter.innerText=newCount+"+";

            setTimeout(updateCounter,20);

        }else{

            counter.innerText=target+"+";

        }

    }

    updateCounter();

});

// ==========================
// SCROLL TO TOP
// ==========================

const topBtn = document.createElement("button");

topBtn.innerHTML="↑";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="20px";
topBtn.style.bottom="20px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#0A74DA";
topBtn.style.color="#fff";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.transition=".3s";

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ==========================
// SMOOTH LINKS
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});