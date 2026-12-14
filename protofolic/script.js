const themeToggle =
document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeToggle.innerHTML = "☀️";

localStorage.setItem("theme","dark");

}else{

themeToggle.innerHTML = "🌙";

localStorage.setItem("theme","light");

}

});


if(localStorage.getItem("theme") === "dark"){

document.body.classList.add("dark");

themeToggle.innerHTML = "☀️";

}


const observer =
new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

const hiddenElements =
document.querySelectorAll(".hidden");

hiddenElements.forEach((el)=>observer.observe(el));