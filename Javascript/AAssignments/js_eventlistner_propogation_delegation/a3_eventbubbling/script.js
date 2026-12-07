const gdp=document.getElementById("gdp");
const pr=document.getElementById("pr");
const child=document.getElementById("btn");

gdp.addEventListener("click",function()
{
    console.log("grandparents class clicked");
})
pr.addEventListener("click",function()
{
    console.log("parents class clicked");
})

child.addEventListener("click",function()
{
    console.log("child clicked");
    
})
// -------------------------------------------

const dashboard = document.getElementById("dashboard");
const course = document.getElementById("course");
const btn1 = document.getElementById("btn1");

dashboard.addEventListener("click", function() {
    console.log("Grandparent: Student Dashboard clicked");
});

course.addEventListener("click", function() {
    console.log("Parent: Course Section clicked");
});

btn1.addEventListener("click", function() {
    console.log("Child: View Course Details clicked");

    event.stopPropagation();
});
