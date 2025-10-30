console.log("javascript")


// variables
//  let |const | var

// accept smaller alphabets
// accept capital alphabets
// allow numbers not in first
// allow special character $ and _
// Name should be in unique
// Name should be in relatable

let fruit = "apple |"
let FRUIT = "BANANA |"
let f9 = "fruit no :9 |"
let $f = "fruit cost |"
let _f = "fruit pack |"
console.log(fruit,FRUIT,f9,$f,_f,"fruit details")

// declaration


// let car = "benz-m"
// let car = "lamborgh"      // can't accept re-declare


// const car = "benz-m"
// const car = "lamborgh"    // can't accept re-declare


var car = "benz-m"
var car = "lamborgh"
console.log(car)            //accept re-declare


//re assign

let car1 = "lamborgh"
car1 = "bmw"
console.log(car1)         //accept re assign


// const car2 ="bmw"
// car2 ="swift"
// console.log(cars)        //can't accept re assign


var car2 = "bmw"
car2 = "ferari"
console.log(car2)          // accept re assign


// scope

{

    let game1 ="football"     //block scoped
    // const game2 ="kabaddi"    //block scoped
    // var game3 ="rugby         //function scoped
    console.log(game1)
    console.log(game2)
    console.log(game3)


}
console.log(game3)
//
// console.log(game3)

//hoisting

// console.log(game4)
// let game4 = "cricket"   //not supported in hoisting

// console.log(game4)
// const game4= "cricket"     //not supported in hoisting


console.log(game4)
var game4= "cricket"         // supported in hoisting










