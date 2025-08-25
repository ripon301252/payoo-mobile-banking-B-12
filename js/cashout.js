
const pinValid = 1234;
document.getElementById('cash-out-btn').addEventListener('click', function (e) {
    e.preventDefault();

    const numberAccount = getInputValue('agent-number');

    const amountMoney = getInputValueNumber('cash-withdraw');

    const numberPin = getInputValueNumber('number-pin');

    
    const availableBalance = getInnerText('balance');




    if (numberAccount.length < 11) {
        alert('Please provide valid account number')
        return;
    }

    if (numberPin !== pinValid) {
        alert('please provide valid 4 digit number')
        return;
    }

    if (isNaN(amountMoney) || amountMoney <= 0 || amountMoney > availableBalance) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful withdraw your Money')

    const newBalance = availableBalance - amountMoney;

    setInnerText('balance', newBalance);

    const data ={
        name : 'Cash Out',
        date : new Date().toLocaleString()
    }

    transactionData.push(data)
    // console.log(transactionData);
})