document.querySelector('.left_container').addEventListener('click',(e)=>{
  // let child=document.querySelector(".left_container").children  
  // for (const children of child){
  //   console.log(children.className)
  // }
  // alert(e.target.classList)
  if(String(e.target.classList).includes("addproduct")){
    document.querySelector(".addproduct").classList.add("myshadow");
    document.querySelector(".admin").classList.remove("myshadow");
    document.querySelector(".product-add").style.display="block"
    document.querySelector(".product-admin").style.display="none"

    
  }
  else if(String(e.target.classList).includes("admin")){
    document.querySelector(".admin").classList.add("myshadow");
    document.querySelector(".addproduct").classList.remove("myshadow");
    document.querySelector(".product-add").style.display="none"
    document.querySelector(".product-admin").style.display="block"

  }
})
