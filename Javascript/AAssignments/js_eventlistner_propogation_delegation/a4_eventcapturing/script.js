const grandparent=document.getElementById("grandparent");
const parent=document.getElementById("parent");
const child=document.getElementById("child");

grandparent.addEventListener("click",()=>
{
    console.log("this is grand parent div");
},true);
parent.addEventListener("click",()=>
{
    console.log("this is parent div");
    
},true);
child.addEventListener("click" ,()=>
{
    console.log("this is child button");
    
},true);
// ------------------------
const grp=document.getElementById("grp");
const pp=document.getElementById("pp");
const bt=document.getElementById("bt");

grp.addEventListener("click",function()
{
    console.log("this is course dashboard");
    
},{capture:true});
pp.addEventListener("click",function()
{
    console.log("this is course section");
    
},{capture:true})
bt.addEventListener("click",function()
{
    console.log("this is course btn");
    
},{capture:true})