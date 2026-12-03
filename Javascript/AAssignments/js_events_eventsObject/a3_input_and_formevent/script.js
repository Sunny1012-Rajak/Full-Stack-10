const res1=document.getElementById("studentname");
const res2=document.getElementById("para");
const res4=document.getElementById("coursename");
const res3=document.getElementById("para1");

res1.addEventListener("input" ,()=>
{
    res2.innerText=res1.value;
})

res4.addEventListener("input",()=>
{
    res3.innerText=res4.value;
})

// ----------------------------
const form=document.getElementById("form1")
const input1=document.getElementById("stuname");
const input2=document.getElementById("cornme");
const para1=document.getElementById("p1");
const para2=document.getElementById("p2");
form.addEventListener("submit",(e)=>
{
    e.preventDefault();
    p1.innerText="student name:"+input1.value;
    p2.innerText="course name:"+input2.value;
})
