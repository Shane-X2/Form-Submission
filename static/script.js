let form = document.getElementById("form")

form.addEventListener("Submit", function(){
   let name  = document.getElementById("name").value
   let email= document.getElementById("email").value
   let message = document.getElementById("message").value
   if(name&&email&&message){
    alert("Successful log in")

    
   }
   else{
    alert("One of them isn't filled")

   }

})