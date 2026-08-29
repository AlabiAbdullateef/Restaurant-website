const menuBtn=document.getElementById("menu-btn");
const navMenu=document.getElementById("nav-menu");

menuBtn.addEventListener("click",function(){
  navMenu.classList.toggle("active");
  if(navMenu.classList.contains("active")){
    menuBtn.innerHTML="&times;";
  } else {
    menuBtn.innerHTML="&#9776;";
  }
});
 