// Add Money
document.getElementById('add-money').addEventListener('click', function () {
    document.getElementById('add-money-container').style.display = 'block';
    document.getElementById('cash-out-container').style.display = 'none';
    document.getElementById('Transfer-Money-container').style.display = 'none';
    document.getElementById('get-Bonus-container').style.display = 'none';
    document.getElementById('pay-bill-container').style.display = 'none';
    document.getElementById('transaction-history-container').style.display = 'none';

    // add class
    document.getElementById('add-money').classList.add('money');
    document.getElementById('cash-out').classList.remove('money');
    document.getElementById('transfer-money').classList.remove('money');
    document.getElementById('get-bonus').classList.remove('money');
    document.getElementById('pay-bill').classList.remove('money');
    document.getElementById('transaction').classList.remove('money');

    // add class
    document.getElementById('text-add-money').classList.add('color');
    document.getElementById('text-cash-out').classList.remove('color');
    document.getElementById('text-transfer-money').classList.remove('color');
    document.getElementById('text-get-bonus').classList.remove('color');
    document.getElementById('text-pay-bill').classList.remove('color');
    document.getElementById('text-transaction').classList.remove('color');
})



// Cash Out
document.getElementById('cash-out').addEventListener('click', function () {
    document.getElementById('cash-out-container').style.display = 'block';
    document.getElementById('add-money-container').style.display = 'none';
    document.getElementById('Transfer-Money-container').style.display = 'none';
    document.getElementById('get-Bonus-container').style.display = 'none';
    document.getElementById('pay-bill-container').style.display = 'none';
    document.getElementById('transaction-history-container').style.display = 'none';

    // add class
    document.getElementById('cash-out').classList.add('money');
    document.getElementById('add-money').classList.remove('money');
    document.getElementById('transfer-money').classList.remove('money');
    document.getElementById('get-bonus').classList.remove('money');
    document.getElementById('pay-bill').classList.remove('money');
    document.getElementById('transaction').classList.remove('money');

    // add class
    document.getElementById('text-cash-out').classList.add('color');
    document.getElementById('text-add-money').classList.remove('color');
    document.getElementById('text-transfer-money').classList.remove('color');
    document.getElementById('text-get-bonus').classList.remove('color');
    document.getElementById('text-pay-bill').classList.remove('color');
    document.getElementById('text-transaction').classList.remove('color');
})



// Transfer Money 
document.getElementById('transfer-money').addEventListener('click', function () {
    document.getElementById('Transfer-Money-container').style.display = 'block';
    document.getElementById('add-money-container').style.display = 'none';
    document.getElementById('cash-out-container').style.display = 'none';
    document.getElementById('get-Bonus-container').style.display = 'none';
    document.getElementById('pay-bill-container').style.display = 'none';
    document.getElementById('transaction-history-container').style.display = 'none';

    // add class
    document.getElementById('transfer-money').classList.add('money');
    document.getElementById('add-money').classList.remove('money');
    document.getElementById('cash-out').classList.remove('money');
    document.getElementById('get-bonus').classList.remove('money');
    document.getElementById('pay-bill').classList.remove('money');
    document.getElementById('transaction').classList.remove('money');

    // add class
    document.getElementById('text-transfer-money').classList.add('color');
    document.getElementById('text-add-money').classList.remove('color');
    document.getElementById('text-cash-out').classList.remove('color');
    document.getElementById('text-get-bonus').classList.remove('color');
    document.getElementById('text-pay-bill').classList.remove('color');
    document.getElementById('text-transaction').classList.remove('color');
})



// Get bonus
document.getElementById('get-bonus').addEventListener('click', function () {
    document.getElementById('get-Bonus-container').style.display = 'block';
    document.getElementById('Transfer-Money-container').style.display = 'none';
    document.getElementById('add-money-container').style.display = 'none';
    document.getElementById('cash-out-container').style.display = 'none';
    document.getElementById('pay-bill-container').style.display = 'none';
    document.getElementById('transaction-history-container').style.display = 'none';

    // add class
    document.getElementById('get-bonus').classList.add('money');
    document.getElementById('transfer-money').classList.remove('money');
    document.getElementById('add-money').classList.remove('money');
    document.getElementById('cash-out').classList.remove('money');
    document.getElementById('pay-bill').classList.remove('money');
    document.getElementById('transaction').classList.remove('money');

    // add class
    document.getElementById('text-get-bonus').classList.add('color');
    document.getElementById('text-transfer-money').classList.remove('color');
    document.getElementById('text-add-money').classList.remove('color');
    document.getElementById('text-cash-out').classList.remove('color');
    document.getElementById('text-pay-bill').classList.remove('color');
    document.getElementById('text-transaction').classList.remove('color');
})



// Pay bill
document.getElementById('pay-bill').addEventListener('click', function () {
    document.getElementById('pay-bill-container').style.display = 'block';
    document.getElementById('get-Bonus-container').style.display = 'none';
    document.getElementById('Transfer-Money-container').style.display = 'none';
    document.getElementById('add-money-container').style.display = 'none';
    document.getElementById('cash-out-container').style.display = 'none';
    document.getElementById('transaction-history-container').style.display = 'none';

    // add class
    document.getElementById('pay-bill').classList.add('money');
    document.getElementById('get-bonus').classList.remove('money');
    document.getElementById('transfer-money').classList.remove('money');
    document.getElementById('add-money').classList.remove('money');
    document.getElementById('cash-out').classList.remove('money');
    document.getElementById('transaction').classList.remove('money');
    

    // add class
    document.getElementById('text-pay-bill').classList.add('color');
    document.getElementById('text-get-bonus').classList.remove('color');
    document.getElementById('text-transfer-money').classList.remove('color');
    document.getElementById('text-add-money').classList.remove('color');
    document.getElementById('text-cash-out').classList.remove('color');
    document.getElementById('text-transaction').classList.remove('color');
})



// Transaction
document.getElementById('transaction').addEventListener('click', function () {
    document.getElementById('transaction-history-container').style.display = 'block';
    document.getElementById('get-Bonus-container').style.display = 'none';
    document.getElementById('Transfer-Money-container').style.display = 'none';
    document.getElementById('add-money-container').style.display = 'none';
    document.getElementById('cash-out-container').style.display = 'none';
    document.getElementById('pay-bill-container').style.display = 'none';

    // add class
    document.getElementById('transaction').classList.add('money');
    document.getElementById('get-bonus').classList.remove('money');
    document.getElementById('transfer-money').classList.remove('money');
    document.getElementById('add-money').classList.remove('money');
    document.getElementById('cash-out').classList.remove('money');
    document.getElementById('pay-bill').classList.remove('money');

    // add class
    document.getElementById('text-transaction').classList.add('color');
    document.getElementById('text-get-bonus').classList.remove('color');
    document.getElementById('text-transfer-money').classList.remove('color');
    document.getElementById('text-add-money').classList.remove('color');
    document.getElementById('text-cash-out').classList.remove('color');
    document.getElementById('text-pay-bill').classList.remove('color');
})