/*
const lastname=document.querySelector('.js-lastname');
const Phonenumber=document.querySelector('.js-Phonenumber');
const Password1=document.querySelector('.js-password1');
const Password2=document.querySelector('.js-password2');
const submit=document.querySelector('.js-submit');
*/
function first_name(){
let firstname = document.querySelector('.js-firstname').value;
let content = document.querySelector('.for-f-n');
if(firstname.length<5){
    content.innerHTML='Your Name has pin kondy';
    content.style.opacity = 1;
    content.style.color='red';
    return false;
}else{
    content.innerHTML='Name Perfect;';
    content.style.opacity=1;
    content.style.color = 'green';
    return true;
}
}

function last_name(){
    let lastname = document.querySelector('.js-lastname').value;
    let content = document.querySelector('.for-l-n');
    if(lastname.length<5){
        content.innerHTML='Your Name has pin kondy';
        content.style.opacity = 1;
        content.style.color='red';
        return false;
    }else{
        content.innerHTML='Name Perfect;';
        content.style.opacity=1;
        content.style.color = 'green';
        return true;
    }
    }
    function Phone_number(){
        let Phonenumber = document.querySelector('.js-Phonenumber').value;
        let content = document.querySelector('.for-p-n');
        if(Phonenumber.length<9){
            content.innerHTML='Your Number has pin kondy';
            content.style.opacity = 1;
            content.style.color='red';
            return false;
        }else{
            content.innerHTML='Number Perfect;';
            content.style.opacity=1;
            content.style.color = 'green';
            return true;
        }
        }


        function pass_word1(){
            let password1 = document.querySelector('.js-password1').value;
            let content = document.querySelector('.for-p-1');
            if(password1.length < 6){
                content.innerHTML='Your Password has pin kondy';
                content.style.opacity = 1;
                content.style.color='red';
                return false;
            }else{
                content.innerHTML='Password  Perfect;';
                content.style.opacity=1;
                content.style.color = 'green';
                password1 = Password1; 
                return true;
            }

        }
        
        function pass_word2(){
                let password1 = document.querySelector('.js-password1').value;
                let password2= document.querySelector('.js-password2').value;
                let content = document.querySelector('.for-p-2');
                if(password2 === password1){
                    content.innerHTML=' Correct';
                    content.style.opacity=1;
                    content.style.color = 'green';
                    return true;
                }else{
                    content.innerHTML='Pasword Not Matching';
                    content.style.opacity = 1;
                    content.style.color='red';
                    return false;
                }
                }

       function validate(){
        let content = document.querySelector('.for-validate');
        if(first_name() && last_name() && Phone_number() && pass_word1() && pass_word2()){
            content.innerHTML='Sent Success';
            content.style.opacity = 1;
            content.style.color='green';
        }else{
           content.innerHTML='Error Go Back And Check Your Inputs';
           content.style.opacity = 1;
           content.style.color='red';
        }
       }
