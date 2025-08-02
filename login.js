const btn = document.getElementById('submit');

btn.addEventListener('click', () =>{
    let name =document.getElementById('name').value;
    let sname =document.getElementById('surname').value;
    alert(  'Save your detail'+'\n\n'+'your name is:- '+name+ ' '+sname +'\n\n'+'your E-mail:- '+ email );
    });

gsap.to("#nav",{
    color:"white",
    backgroundColor:"black",
    height:"120px",
    duration:"0.5",
    scrollTrigger:{
        Trigger:"#nav",
        scroll:"body",
        start:"top -10%",
        end:"top -11%",
        scrub:1,
    }})
    // gsap.to("#nav",{
    //     backgroundColor:"black",
    //     height:"120px",
    //     duration:0.5,
    //     scrollTrigger:{
    //      trigger:"#nav",
    //      scroller:"body",
    //      start:"top -10%",
    //      end:"top -11%",
    //       scrub:1,
    //  }})
     
     