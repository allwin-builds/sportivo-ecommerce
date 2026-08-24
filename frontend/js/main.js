document.addEventListener("DOMContentLoaded",()=>{
 updateCartCount();
 const header=document.getElementById("siteHeader"),toggle=document.getElementById("mobileToggle"),links=document.getElementById("navLinks");
 if(toggle)toggle.addEventListener("click",()=>links.classList.toggle("open"));
 window.addEventListener("scroll",()=>header?.classList.toggle("scrolled",scrollY>20));
 const st=document.getElementById("searchToggle"),sb=document.getElementById("searchBarWrap");
 st?.addEventListener("click",()=>{sb.classList.toggle("open");document.getElementById("globalSearch")?.focus()});
 document.getElementById("globalSearchBtn")?.addEventListener("click",()=>{const q=document.getElementById("globalSearch").value.trim();if(q)location.href=`shop.html?q=${encodeURIComponent(q)}`});
 document.querySelectorAll(".product-card,.feature,.category-card").forEach(x=>x.classList.add("reveal"));
 const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.08});
 document.querySelectorAll(".reveal").forEach(x=>observer.observe(x));
 const featured=document.getElementById("featuredProducts");if(featured)featured.innerHTML=PRODUCTS.slice(0,8).map(productCard).join("");
 initSlider();
});
function initSlider(){const track=document.getElementById("heroTrack");if(!track)return;const slides=track.children.length;let index=0;const dots=document.getElementById("slideDots");dots.innerHTML=Array.from({length:slides},(_,i)=>`<button class="dot ${i===0?"active":""}" aria-label="Slide ${i+1}"></button>`).join("");const go=n=>{index=(n+slides)%slides;track.style.transform=`translateX(-${index*100}%)`;dots.querySelectorAll(".dot").forEach((d,i)=>d.classList.toggle("active",i===index))};document.getElementById("nextSlide").onclick=()=>go(index+1);document.getElementById("prevSlide").onclick=()=>go(index-1);dots.querySelectorAll(".dot").forEach((d,i)=>d.onclick=()=>go(i));setInterval(()=>go(index+1),5500)}