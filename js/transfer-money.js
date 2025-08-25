
const pinCheck = 1234;
document.getElementById('transfer-money-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const accountNum = getInputValue('User-Account-Number');

    const moneyAmount = getInputValueNumber('cash-send');

    const pinNum = getInputValueNumber('num-pin');
    
    const balanceAvailable = getInnerText('balance');




    if (accountNum.length < 11) {
        alert('Please provide valid account number')
        return;
    }

    if (pinNum !== pinCheck) {
        alert('please provide valid 4 digit number')
        return;
    }

    if (isNaN(moneyAmount) || moneyAmount <= 0 || moneyAmount > balanceAvailable) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful Send your Money')

    const balanceNew = balanceAvailable - moneyAmount;

   setInnerText('balance', balanceNew);



    const data = {
        name: 'Transfer Money',
        date: new Date().toLocaleString()
    }

    transactionData.push(data)

})