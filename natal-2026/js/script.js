// Membuat efek salju ringan di halaman.
const snowLayer=document.querySelector(".snow");
const snowCount=window.innerWidth<600?28:55;
for(let i=0;i<snowCount;i++){
 const flake=document.createElement("span");
 flake.className="snowflake";
 flake.textContent="•";
 flake.style.left=`${Math.random()*100}%`;
 flake.style.opacity=`${.25+Math.random()*.65}`;
 flake.style.fontSize=`${4+Math.random()*7}px`;
 flake.style.animationDuration=`${8+Math.random()*13}s`;
 flake.style.animationDelay=`${Math.random()*-18}s`;
 snowLayer.appendChild(flake);
}