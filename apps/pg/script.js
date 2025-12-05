const numbersList = "0123456789";
const lowerCasechar ="abcdefghijklmnopqrstuvwxyz";
const upperCaseChar ="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const specialChars ="!@#$%^&*()_?";


const myPassword = document.getElementById("myPassword");
myPassword.textContent="************";

const passwordLength = document.getElementById("passwordLength");
const generateBtn = document.getElementById("generatePassword");


generateBtn.addEventListener("click", () =>{
    const myChecks = document.querySelectorAll(".myCheckBox");
    let newPassword="";
    let charSet = "";
    let ck=0;

    
    if((myChecks[0].checked) || (myChecks[1].checked) || (myChecks[2].checked) || (myChecks[3].checked)){
        myChecks.forEach(btn => {
                    if((btn.id==="numbersList") && (btn.checked)){
                        charSet +=numbersList;
                    }
                    else if((btn.id==="lowerCasechar") && (btn.checked)){
                        charSet +=lowerCasechar;
                    }
                    else if((btn.id==="upperCaseChar") && (btn.checked)){
                        charSet += upperCaseChar;
                    }
                    else if((btn.id==="specialChars") && (btn.checked)){
                        charSet += specialChars;
                    }
                
        });
        for(let i=0; i<=passwordLength.value;i++){
            newPassword+= charSet[Math.floor(Math.random()* charSet.length )]
        };displayPassword(newPassword)
    }
    else{
        myPassword.textContent = "please check the checkboxes"
    }
});
function displayPassword(word){
    myPassword.textContent = word;
}