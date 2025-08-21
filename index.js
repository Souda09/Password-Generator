var smallAlpah = "abcdefghijklmnopqrstuvwxyz";
var bigAlpah = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var number = "0123456789";
var symbol = "!@#$%^&*(){}|[]";


function myfunc(){
 var  password = "";
 var character = "";

  
if(document.getElementById("lowercase").checked){
character  += smallAlpah
    }
    
    if(document.getElementById("Number").checked){
   character += number
}

if(document.getElementById("uppercase").checked){
    character += bigAlpah
}
if(document.getElementById("symbol").checked){
   character  += symbol
}

if(character === ""){
   character = smallAlpah + bigAlpah + number + symbol;  
}

for(var i = 0 ; i <=7; i ++){
    password += character[Math.floor(Math.random() * character.length)];
}
document.getElementById("output").innerHTML=  + " " +password;
    
}