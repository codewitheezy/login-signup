const form= document.querySelector('.js-form')

form.addEventListener('submit', function (e) {
    e.preventDefault();
    validateFormInputs()
})

function setSuccess(element) {
    const inputGroup= element.parentElement.parentElement
    const messageElement= inputGroup.querySelector('.errorMsg')
    messageElement.textContent= ''
    inputGroup.classList.remove('error')
}
function setError(element, message) {
    const inputGroup= element.parentElement.parentElement
    const messageElement= inputGroup.querySelector('.errorMsg')
    messageElement.textContent= message
    inputGroup.classList.add('error')
}

function validateFormInputs(){
    const firstNameInput = document.getElementById('firstname-input')
    const emailInput = document.getElementById('email-input')
    const passwordInput = document.getElementById('password-input')
    const confirmPasswordInput = document.getElementById('confirm-password-input')

    let isValid= true;

    //Validate name inputs
    if(firstNameInput) {
        if(firstNameInput.value.trim()==='') {
            setError(firstNameInput, 'Name is required')
            isValid= false;
        } else if (firstNameInput.value.length<3) {
            setError(firstNameInput,' Input a correct name')
        }else {
            setSuccess(firstNameInput)
        }
    }

    //Validate email inputs
    const emailRegex= /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(emailInput.value.trim()==='') {
        setError(emailInput, 'Email is required')
        isValid= false;
    } else if(!emailRegex.test(emailInput.value.trim())) {
        setError(emailInput, 'Enter a valid email address')
    } else {
        setSuccess(emailInput)   
    }

    //Validate Password Inputs
    if(passwordInput.value.trim()==='') {
        setError(passwordInput, 'Password is required')
        isValid= false
    } else if (passwordInput.value.length<8) {
        setError(passwordInput, 'Enter a strong password')
    } else {
        setSuccess(passwordInput)
    }

    //Validate Password Match
    if(confirmPasswordInput) {
        if(confirmPasswordInput.value.trim()==='') {
            setError(confirmPasswordInput, 'Enter the previous password')
            isValid= false
        } else if (confirmPasswordInput.value.trim()!==passwordInput.value) {
            setError(confirmPasswordInput, 'Passwords do not match, try again')
            isValid= false
        } else {
            setSuccess(confirmPasswordInput)
        }
    }

    if(isValid) {
            console.log('Your inputs are valid! Sending data to the backend')
    }
}