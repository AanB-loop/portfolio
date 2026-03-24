function sendmail(){
    var params={
        name:document.getElementById("namee").value,
        message:document.getElementById("message").value ,
        email:document.getElementById("mail").value
    };
const serviceID = "service_djn8oot";
const templateID="template_z97ev4j"

emailjs
.send(serviceID,templateID,params)
.then((res)=>{
        document.getElementById("namee").value="";
        document.getElementById("mail").value="";
        document.getElementById("message").value="";
        console.log(res);
        alert("Your message send successfully")
    })
.catch(err=>console.log(err));
}

function navOpen () {
    const list = document.getElementById("sul");
    if(list.style.display === "none")
    list.style.display = "flex";
else
    list.style.display = "none";
}
