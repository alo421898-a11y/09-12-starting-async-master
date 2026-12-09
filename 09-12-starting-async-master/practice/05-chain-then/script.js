// Task 5: chainThen (Medium)
// Change a value step by step.
//
// - getNumber() returns a promise with the number 5.
// - Use a chain of then: multiply the number by 2, then add 1.
// - In the last then log "Result: " and the number.
//
// Expected result:
// Result: 11

function getNumber() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(5), 300);
  });
}

// your code
getNumber(5)
.then((v)=>v*2)
.then((v)=>v+1)
.then((v)=>console.log('Result: ' + v))
.catch((e)=>console.log(e.message))
.finally(()=>console.log('finally'));