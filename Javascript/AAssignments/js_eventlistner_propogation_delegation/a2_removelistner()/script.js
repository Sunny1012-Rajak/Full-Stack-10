const para1 = document.getElementById("para1");
const btn1 = document.getElementById("btn1");

function showNotification() {

    para1.innerText = "this is the paragraph after updation";
};

btn1.addEventListener("click", showNotification)


const btn2=document.getElementById("btn2");

function removeNotification() {

    btn1.removeEventListener("click",showNotification);
};

btn2.addEventListener("click",removeNotification)