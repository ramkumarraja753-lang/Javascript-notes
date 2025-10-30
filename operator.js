function arithmetic(){
    let a=10
    let b=5
    console.log(a+b)
    console.log(a-b)
    console.log(a*b)
    console.log(a/b)
    console.log(a%b)
    console.log(a**b)
    a++   // increment
    console.log(a)

    b--    //decrement
    console.log(b)
}
arithmetic()

// assignment

function assignment(){
    let a=10
    let b=5
    console.log(a+=b)        //a=a+b    (10+5)=15,a=15
    console.log(a-=b)        //a=a+b    (10-5)=5,a=10
    console.log(a*=b)  
    console.log(a/=b)
    console.log(a%=b)
    console.log(a**=b)

} 
assignment()

// equality operator 

function equality(){
    let a=10
    let b=7
    let c="10"
    console.log(a==b)
    console.log(a=c)
    console.log(a==c)
    console.log(a===b)
    console.log(a===c)

   
}
equality()


// comparison

function comparison(){
    let a=10
    let b=5
    let c="10"
    console.log(a>b)
    console.log(a<b)
    console.log(a>=c)
    console.log(a<=c)
    console.log(a!=c)
    console.log(a!==c)
    // console.log(a>b)






      
}comparison()

//logical

function logical(){
    let a=10
    let b=5
    let c="10"
    console.log(a==c && a!=b)
    console.log(a==c || a==b)
    console.log(a==c || a!=b)
    
}logical()

// ternary


let age=19
let result = age>=18 ?"adult": "minor"
console.log(result)
