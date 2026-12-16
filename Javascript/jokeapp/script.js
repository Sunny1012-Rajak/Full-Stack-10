async function getnamejokes()
{
    try{
        const response=await fetch("");
        const data=await response.json();
        document.getElementById("setup").innerText=data.setup;
        document.getElementById("delivery").innerText=data.delivery;
    }
    catch(e)
    {
        console.log(e.message);  
    }
    finally
    {
        console.log("api calling succesfully");
        
    }
};