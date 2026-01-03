//  const splashScr= document.getElementById("splash");
//  const firstScr= document.getElementById("firstScreen");

//  splashScr.style.display="flex";

// setTimeout(()=>{
//      splashScr.style.display="none";
//      firstScr.style.display="flex";
//  },2000);



// const btnOne= document.getElementById("btnOne");
// const Signup= document.getElementById("Signup");

// btnOne.addEventListener("click",()=>{
//      btnOne.style.background="#1E40AF";
//      firstScr.style.display="none";
//      setTimeout(()=>{
//      Signup.style.display="flex";
//      Signup.style.opacity="1";
//      Signup.style.transform="scale(1)";
//      },1000);
// });

const eyeOpen= document.getElementById("eye-open");
const eyeClose= document.getElementById("eye-close");
const passwordInput= document.getElementByeId("password");

eyeClose.addEventListener("click",()=>{
     passwordInput.type="text";
     eyeClose.style.display="none";
     eyeOpen.style.display="block";
});

eyeOpen.addEventListener("click",()=>{
     passwordInput.type="password";
     eyeOpen.style.display="none";
     eyeClose.style.display="block";
});