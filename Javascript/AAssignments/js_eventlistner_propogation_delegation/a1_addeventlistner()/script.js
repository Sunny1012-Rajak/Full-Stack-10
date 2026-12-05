const para1=document.getElementById("para1");
const para2=document.getElementById("para2");
const para3=document.getElementById("para3");
const btn1=document.getElementById("btn1");
const btn2=document.getElementById("btn2");
const btn3=document.getElementById("btn3");
btn1.addEventListener("click",function()
{
    para1.innerText="this is the para 1";
});
btn2.addEventListener("click",()=>
{
    para2.innerText="this is the para 2";
});
btn3.addEventListener("click",function()
{
    para3.innerText="this is the para 3";
});

// -----------------------------------
const para4=document.getElementById("para4");
const btn4=document.getElementById("btn4");
const para5=document.getElementById("para5");
const btn5=document.getElementById("btn5");

btn4.addEventListener("click",()=>
{
    para4.innerText="this is the para 4";
},{once:true});

btn5.addEventListener("click",()=>
{
    para5.innerText="Complete Course Tasks";
});

btn5.addEventListener("click",()=>
{
    para5.innerText="process updated succesfully";
});

