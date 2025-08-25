// Add Money
document.getElementById('add-money').addEventListener('click', function () {

    const forms = document.getElementsByClassName('form-title');
    for (const form of forms) {
        form.style.display = 'none'
    }

    document.getElementById('add-money-container').style.display = 'block'

    
    const formBtn = document.getElementsByClassName('form-btn');
    for(const form of formBtn){
        form.classList.remove('money')
    }
    document.getElementById('add-money').classList.add('money')
})



// Cash Out
document.getElementById('cash-out').addEventListener('click', function () {

    const forms = document.getElementsByClassName('form-title');
    for (const form of forms) {
        form.style.display = 'none'
    }

    document.getElementById('cash-out-container').style.display = 'block'
})



// Transfer Money 
document.getElementById('transfer-money').addEventListener('click', function () {

    const forms = document.getElementsByClassName('form-title');

    for (const form of forms) {
        form.style.display = 'none'
    }

    document.getElementById('Transfer-Money-container').style.display = 'block'

})



// Get bonus
document.getElementById('get-bonus').addEventListener('click', function () {
    const forms = document.getElementsByClassName('form-title');
    for (const form of forms) {
        form.style.display = 'none'
    }
    document.getElementById('get-Bonus-container').style.display = 'block'
})



// Pay bill
document.getElementById('pay-bill').addEventListener('click', function () {
    const forms = document.getElementsByClassName('form-title');
    for (const form of forms) {
        form.style.display = 'none'
    }
    document.getElementById('pay-bill-container').style.display = 'block'
})



// Transaction
document.getElementById('transaction').addEventListener('click', function () {
    const forms = document.getElementsByClassName('form-title');
    for (const form of forms) {
        form.style.display = 'none'
    }
    document.getElementById('transaction-history-container').style.display = 'block'
})