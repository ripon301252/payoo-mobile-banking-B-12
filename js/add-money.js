const validPin = 1234;


document.getElementById('add-money-btn').addEventListener('click', function (e) {
    e.preventDefault()

    const bankName = getInputValue('bank');

    const accountNumber = getInputValue('account-number');

    const amount = getInputValueNumber('amount');

    const pinNumber = getInputValueNumber('pin-number');
    
    const balance = getInnerText('balance');

   

    if (accountNumber.length < 11) {
        alert('Please provide valid account number')
        return;
    }

    if (pinNumber !== validPin) {
        alert('please provide valid 4 digit number')
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful Add your Money')

    const totalNewBalance = balance + amount;
   
    setInnerText('balance', totalNewBalance);

    const data ={
        name : 'Add Money',
        date : new Date().toLocaleString()
    }

    transactionData.push(data)
    // console.log(transactionData);
})