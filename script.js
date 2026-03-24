(function(){
emailjs.init("wlpv5y7wTrJq14cSs");
})();
function sendMail(e){
    e,preventDefault();
    let name=document.getElementById("name").value;
     let email=document.getElementById("email").value;
     let message=document.getElementById("message").value;
     
     if(name==""){
        alert("please Enter Your Name..");
        return false;
     }

     if(email==""){
        alert("please Enter Your Email..");
        return false;
     }

     if(message==""){
        alert("please Enter Your message..");
        return false;
     }

     emailjs.send("service_u5vt3z5","template_qfzrrdj",{
        form_name: name,
        form_email: email,
        message:message
     })

     .then(function(response){
        alert("Message Sent Successfully!...");
     })

     .catch(function(response){
        alert("Failed to Send Message...");
     });

}

// ocument.getElementById("contact-form").addEventListener("submit", function(e){

// e.preventDefault();

// emailjs.sendForm("service_u5vt3z5","template_qfzrrdj", this)

// .then(function(){
// alert("Message Sent Successfully");
// }, function(error){
// alert("Failed to send message");
// });

// });d