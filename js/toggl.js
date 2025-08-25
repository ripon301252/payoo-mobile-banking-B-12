// Add Money
document.getElementById('add-money').addEventListener('click', function () {
    handleToggle('add-money-container');
    handleClassList('add-money');
    classListHandle('text-add-money');

})



// Cash Out
document.getElementById('cash-out').addEventListener('click', function () {
    handleToggle('cash-out-container')
    handleClassList('cash-out');
    classListHandle('text-cash-out');
})



// Transfer Money 
document.getElementById('transfer-money').addEventListener('click', function () {
    handleToggle('Transfer-Money-container')
    handleClassList('transfer-money');
    classListHandle('text-transfer-money');

})



// Get bonus
document.getElementById('get-bonus').addEventListener('click', function () {
    handleToggle('get-Bonus-container');
    handleClassList('get-bonus');
    classListHandle('text-get-bonus');
})



// Pay bill
document.getElementById('pay-bill').addEventListener('click', function () {
    handleToggle('pay-bill-container');
    handleClassList('pay-bill');
    classListHandle('text-pay-bill');

})



// Transaction
document.getElementById('transaction').addEventListener('click', function () {
    handleToggle('transaction-history-container')
    handleClassList('transaction');
    classListHandle('text-transaction');

    const transactionHistoryContainer = document.getElementById('transaction-history');
    transactionHistoryContainer.innerText = '';
    for (const data of transactionData) {
        const div = document.createElement('div');
        div.innerHTML = `
            <div class="w-[428px] bg-white border-1 border-[#e6e6e6] rounded-lg -ml-5 mb-3 py-3">
            <div class="ml-4 flex justify-between items-center">
                <img class="bg-[#f2f2f2] p-3 rounded-full" src="./assets/wallet1.png" alt="">
                <div class="-ml-35">
                    <h1 class="font-bold text-[#838383]">${data.name}</h1>
                    <p class="text-[#838383]">${data.date}</p>
                </div>
                <div class="cursor-pointer text-[#838383]"><i class="fa-solid fa-ellipsis-vertical text-2xl mr-2"></i></div>
            </div>
        </div>
        `
        transactionHistoryContainer.appendChild(div);
    }
})