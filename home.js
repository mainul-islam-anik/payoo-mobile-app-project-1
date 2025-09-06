// log out feature
document.getElementById("logout-btn").addEventListener("click",function(e){
    e.preventDefault()
    window.location.href="./index.html"

})








const validPin = 1234;
const transactionData = []

// function to get input value
function getInputValueNumber(id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    const inputFieldValueNumber = parseInt(inputFieldValue)
    return inputFieldValueNumber
}

function getInputValue (id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    return inputFieldValue
}

// function to get innertext
function getInnerText(id){
    const element = document.getElementById(id)
    const elementValue = element.innerText
    const elementValueNUmber = parseInt(elementValue)

    return elementValueNUmber
}

// function to set innerText
function setInnerText(value){
    const availableBalanceElement = document.getElementById("available-balance")
    availableBalanceElement.innerText = value
}
// function to toggle
function handleToggle(id){
    const forms = document.getElementsByClassName("form")
   
   
   for(const form of forms){
        form.style.display = "none"
   }

   document.getElementById(id).style.display = "block"
}

// function to toggle buttons
function handleButtonToggle(id){
    const formBtns = document.getElementsByClassName("form-btn")

   for(const btn of formBtns){
    btn.classList.remove("border-[#0874f2]","bg-[#0874f20d")
    btn.classList.add("border-gray-300")
   }
   document.getElementById(id).classList.remove("border-gray-300")
   document.getElementById(id).classList.add("border-[#0874f2]","bg-[#0874f20d]")
}


// add money feature
document.getElementById("add-money-btn")
.addEventListener("click", function(e){
    e.preventDefault()
    const bank = getInputValue ("bank")
    const accountNumber = getInputValue("account-number")
    const amount = getInputValueNumber("add-amount")

    if(amount <= 0){
        alert("invalid amount")
        return;
    }

    const pin = getInputValueNumber("add-pin")
    const availableBalance = getInnerText("available-balance")
    
    if(accountNumber.length < 11){
        alert("please provide valid account number")
        return;
    }

    if(pin !== validPin){
        alert("Please provide valid pin number")
        return;
    }

    const totalNewAvailableBalance = amount + availableBalance

    setInnerText(totalNewAvailableBalance)

     const data = {
        name:"Add Money",
        date: new Date().toLocaleTimeString()
     }

     transactionData.push(data)
})

// cashout money feature
 
document.getElementById("withdraw-btn").addEventListener("click", function(e){
    e.preventDefault()
    const agentNumber = document.getElementById("agent-number").value
    const amount = getInputValueNumber("withdraw-amount")
    const pin = parseInt(document.getElementById("add-cashout-pin").value)
    const availableBalance = parseInt(document.getElementById("available-balance").innerText)

    if(amount<=0 || amount > availableBalance){
        alert("invalid amount")
        return;
    }

    if(agentNumber.length < 11){
        alert("please provide valid agent number")
        return;
    }
    if(pin !== validPin){
        alert("Please provide valid pin number")
        return;
    }

    const totalNewAvailableBalance = availableBalance - amount

    document.getElementById("available-balance").innerText = totalNewAvailableBalance;

    const data = {
        name:"Cash Out",
        date: new Date().toLocaleTimeString()
     }

     transactionData.push(data)
})

// transfer money feature
document.getElementById("transfer-btn")
.addEventListener("click", function(e){
    e.preventDefault()
    const accountNumber = getInputValue("user-account-number")
    const amount = getInputValueNumber("transfer-amount")
    const pin = getInputValueNumber("transfer-pin")
    const availableBalance = getInnerText("available-balance")
    
    if(accountNumber.length < 11){
        alert("please provide valid account number")
        return;
    }

    if(pin !== validPin){
        alert("Please provide valid pin number")
        return;
    }

    const totalNewAvailableBalance = availableBalance - amount

    setInnerText(totalNewAvailableBalance)


    const data = {
        name:"Transfer Money",
        date: new Date().toLocaleTimeString()
     }

     transactionData.push(data)
})


// get bonus feature
document.getElementById("coupon-btn").addEventListener("click",function(e){
    e.preventDefault()
    const code = document.getElementById("coupon").value
    if(code.length > 0){
        alert("there is no discount")
        return;
    }
})

// pay bill feature
document.getElementById("pay-btn")
.addEventListener("click", function(e){
    e.preventDefault()
    const bank = getInputValue ("bank")
    const accountNumber = getInputValue("biller-account-number")
    const amount = getInputValueNumber("pay-amount")
    const pin = getInputValueNumber("pay-pin")
    const availableBalance = getInnerText("available-balance")
    
    if(accountNumber.length < 11){
        alert("please provide valid account number")
        return;
    }

    if(pin !== validPin){
        alert("Please provide valid pin number")
        return;
    }

    const totalNewAvailableBalance = availableBalance -amount

    setInnerText(totalNewAvailableBalance)


    const data = {
        name:"Pay Bill",
        date: new Date().toLocaleTimeString()
     }

     transactionData.push(data)
})

// transaction feature
document.getElementById("transactions-button").addEventListener("click", function(){
    const transactionsContainer = document.getElementById("transactions-container")
    transactionsContainer.innerHTML = ""


    for(const data of transactionData){
        const div = document.createElement("div")
        div.innerHTML = `
        <div class="bg-white rounded-xl p-3 flex justify-between items-center mb-3">
            <div class="flex items-center">
                <div class="p-3 rounded-full bg-[#f4f5f7]">
                    <img class="mx-auto" src="./assets/wallet1.png" alt="">

                </div>
                <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
        `
        transactionsContainer.appendChild(div)
    }
})


// toggling feature

document.getElementById("add-button").addEventListener("click", function(){
   handleToggle("add-money-parent")
    handleButtonToggle("add-button")
   
})
document.getElementById("cash-out-button").addEventListener("click", function(){
   handleToggle("cash-out-parent")
    handleButtonToggle("cash-out-button")
})

document.getElementById("transfer-button").addEventListener("click", function(){
   handleToggle("transfer-money-parent")
    handleButtonToggle("transfer-button")
   
})


document.getElementById("bonus-button").addEventListener("click", function(){
   handleToggle("get-bonus-parent")
    handleButtonToggle("bonus-button")
})
document.getElementById("bill-button").addEventListener("click", function(){
   handleToggle("pay-bill-parent")
    handleButtonToggle("bill-button")
})
document.getElementById("transactions-button").addEventListener("click", function(){
   handleToggle("transactions-parent")
    handleButtonToggle("transactions-button")
})