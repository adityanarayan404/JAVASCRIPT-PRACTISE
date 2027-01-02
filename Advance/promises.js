const promiseOne = new Promise(function(resolve, reject){
    //Do an async tast
    //DB calls, cryptograph, network
    setTimeout(function(){
        console.log('Async task is complete');
        resolve()
    }, 1000)
})

promiseOne.then(function(){
    console.log("Promise consumed");
})

new Promise(function(resolve, reject){
    setTimeout(() => {
        console.log("Async task 2");
        resolve()
    }, 1000);
}).then (() => {
    console.log("Async 2 resolved");
})

const promiseThree = new Promise ( function(resolve, reject) {
    setTimeout(() => {
        resolve({username: "Chai", email: "chai@example.com"})
    }, 1000);
})

promiseThree.then((user) => {
    console.log(user);
})

const promiseFour = new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = true;
        // let error = false;
        if (!error) {
            resolve({username: "aditya", password: 123})
        }else{
            reject('ERROR Something went wrong')
        }
    }, 2000);
})

promiseFour.then((user, ) => {
    console.log(user);
    return user.username
}).then((username) => {
    console.log(username);
}).catch((error) => {
    console.log(error);
}).finally(() => {
    console.log("The promise is either resolved or rejected")
})

const promiseFive = new Promise((resolve, reject) => {
     setTimeout(() => {
        let error = true;
        // let error = false;
        if (!error) {
            resolve({username: "javascript", password: 123})
        }else{
            reject('js Something went wrong')
        }
    }, 3000);
})

async function consumePromiseFive(){
    try{
        const respose = await promiseFive
        console.log(respose);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()