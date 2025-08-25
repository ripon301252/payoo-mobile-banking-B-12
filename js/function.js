// function to get input value number
function getInputValueNumber(id) {
    const inputField = document.getElementById(id);
    const inputFieldValue = inputField.value;
    const inputFieldValueNumber = parseInt(inputFieldValue);
    return inputFieldValueNumber;
}


// function to get input value
function getInputValue(id) {
    const inputField = document.getElementById(id);
    const inputFieldValue = inputField.value;
    return inputFieldValue;
}


// function to get innerText
function getInnerText(id) {
    const element = document.getElementById(id);
    const elementInnerText = element.innerText;
    const elementInnerTextParseInt = parseInt(elementInnerText)
    return elementInnerTextParseInt;
}


// // function to set innerText
// function setInnerText(value) {
//     const availableBalanceElement = document.getElementById('balance').innerText = value;
//     return availableBalanceElement;
// }


// function to set innerText
function setInnerText(id, value) {
    const availableBalanceElement = document.getElementById(id).innerText = value;
    return availableBalanceElement;
}


// function to get set innerText
    // function getSetInnerText(id, value) {
    //     let element = document.getElementById(id);
    //     element.innerText = value;
    // }




// function to toggle
function handleToggle(id) {
    const forms = document.getElementsByClassName('form-title');
    for (const form of forms) {
        form.style.display = 'none'
    }

    document.getElementById(id).style.display = 'block'
}


function handleClassList(id) {
    const formBtn = document.getElementsByClassName('form-btn');
   
    for (const form of formBtn) {
        form.classList.remove('money')
    }
    document.getElementById(id).classList.add('money');

   
}


function classListHandle(id){
     const textBtn = document.getElementsByClassName('text-btn');
      for(const btn of textBtn){
        btn.classList.remove('color');
    }

    document.getElementById(id).classList.add('color')
}