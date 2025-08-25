const checkPin = 1234;

document.getElementById('pay-bill-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const payName = getInputValue('pay-name');

    const accountNum = document.getElementById('biller-account-number').value;

    const amountNum = getInputValueNumber('bill-amount');

    const pinNum = getInputValueNumber('bill-pin-number');

    const allBalance = getInnerText('balance');

   

    if (accountNum.length < 11) {
        alert('Please provide valid account number')
        return;
    }

    if (pinNum !== checkPin) {
        alert('please provide valid 4 digit number')
        return;
    }

    if (isNaN(amountNum) || amountNum <= 0 || amountNum > allBalance) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful Pay Bill')

    const newTotalBalance = allBalance - amountNum;;
    setInnerText('balance', newTotalBalance);



     const data ={
        name : 'Pay Bill',
        date : new Date().toLocaleString()
    }

    transactionData.push(data)

    // console.log(bank, accountNumber, amount, pinNumber, totalNewBalance)
})