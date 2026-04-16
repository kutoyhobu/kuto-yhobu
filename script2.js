document.addEventListener("click", function(e){
 let ripple = document.createElement("span");
 ripple.style.position = "fixed";
 ripple.style.left = e.clientX + "px";
 ripple.style.top = e.clientY + "px";
 ripple.style.width = "10px";
 ripple.style.height = "10px";
 ripple.style.background = "#00ffff";
 ripple.style.borderRadius = "50%";
 ripple.style.transform = "translate(-50%,-50%)";
 ripple.style.animation = "ripple 0.6s linear";
 document.body.appendChild(ripple);

 setTimeout(()=>ripple.remove(),600);
});