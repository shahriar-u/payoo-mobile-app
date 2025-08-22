// login button functionality 
document.getElementById("login-button") .addEventListener("click", function(e){
    e.preventDefault()
    const mobileNumber = 1610203065
    const pinCode = 5703
    const mobileNumberValue = document.getElementById("mobile-number").value
    const mobileNumberValueConverted = parseInt(mobileNumberValue)

    const pinCodeValue = document.getElementById("pin-code").value
    const pinCodeValueConverted = parseInt(pinCodeValue)
    
    // console.log(mobileNumberValueConverted, pinCodeValueConverted);
    
    if(mobileNumberValueConverted === mobileNumber && pinCodeValueConverted === pinCode){
        console.log("all value matched");
    }
    else{
        console.log("invalid")
    }
})