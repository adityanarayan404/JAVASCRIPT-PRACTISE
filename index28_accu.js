const myNums = [1,2,3]

// const myTotal = myNums.reduce(function (acc, currval) {
//     console.log(`acc: ${acc} and currcal: ${currval}`)
//     return acc + currval
// }, 0)

const myTotal = myNums.reduce ((acc, currval) => acc+currval, 0 )

console.log(myTotal);

const ShoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName:"java course",
        price: 4000
    },
    {
        itemName:"data science course",
        price: 5999
    },
    {
        itemName:"py course",
        price: 900
    },
]

const pricetopay = ShoppingCart.reduce ((acc, item) => acc + item.price, 0);

console.log(pricetopay);