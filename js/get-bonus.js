document.getElementById('get-bonus-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const discount = getInputValueNumber('get-bonus-amount');
    const newBalanceAll = getInnerText('balance');

    if (isNaN(discount) || discount <= 0) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful add bonus')

    const allNewBalance = newBalanceAll + discount;
    console.log(allNewBalance)
    setInnerText('balance', allNewBalance);

     const data ={
        name : 'Get Bonus',
        date : new Date().toLocaleString()
    }

    transactionData.push(data)


})