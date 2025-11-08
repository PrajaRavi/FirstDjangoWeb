let bar=document.querySelector(".right1");
let cross=document.querySelector("#cross");
let menu=document.querySelector("#menu");
let logout=document.querySelector('#logout')
let left_container=document.querySelector('.left_container')


bar.addEventListener('click',(e)=>{
  bar.style.display='none';
  cross.style.display="block";
  menu.style.transform='rotateY(0deg)'
  
})
cross.addEventListener('click',(e)=>{
  bar.style.display='block';
  cross.style.display="none";
  menu.style.transform='rotateY(90deg)'

  
})

let circle=document.querySelector('#circle');
window.addEventListener('mousemove',(e)=>{
  
  circle.style.left=e.clientX+100+"px";
  circle.style.top=e.clientY+100+"px";
  })
document.querySelector("#alerthata").addEventListener('click',(e)=>{
  document.querySelector("#alert").style.transform='rotateX(90deg)'
  setTimeout(()=>{
  document.querySelector("#alert").style.display='none'

  },500)
  })
  
