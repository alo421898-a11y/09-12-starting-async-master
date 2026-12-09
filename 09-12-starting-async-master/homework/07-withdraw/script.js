// Task 7: withdraw (Medium)
// Write a function that can fulfill or reject a promise.
//
// - Write withdraw(balance, amount). It returns a new Promise.
// - After 100 ms: if amount is not bigger than balance, fulfill with "New balance: " and balance minus amount. Otherwise reject with new Error("Not enough money").
// - Call withdraw(100, 30) and withdraw(100, 150). Log the value in then and "Error: " and the message in catch.
//
// Expected result:
// New balance: 70
// Error: Not enough money

// your code
function withdraw(balance, amount) {
    return new Promise((resolve,reject) => {
        if(balance>amount){
            setTimeout( resolve("New balance"+`${balance-amount}` ), 100);
        }else{
            setTimeout(reject(new Error( "Not enough money")), 100);
        }
    })

    
}


withdraw(100, 150)
.then(console.log)
.catch((e)=>console.log(e.message))
.finally();

withdraw(100, 30)
.then(console.log)
.catch((e)=>console.log(e.message))
.finally();