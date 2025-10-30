// task1

// let Name;
// let age;
// let native;
// Name = "shalini"
// age = 10
// native = "Tirupur"
// console.log("My Name is",(Name))
// console.log("My age is",(age))
// console.log("My native is",(native))


// Task 2


// function Area(length,width){
// console.log("AREA:",length*width)

// }
// Area(12,10)


// let totalmarks = function results(Tamil,English,Maths,Science,SS){
//     console.log("PERCENTAGE:",(Tamil+English+Maths+Science+SS)/500*100,"%")


// }
// totalmarks(98,96,99,97,100)




// let results =(Tamil,English,Maths,Science,SS)=>{
//     console.log("PERCENTAGE:",(Tamil+English+Maths+Science+SS)/500*100,"%")


// }
// results(98,96,99,97,100)


// task 3

// ternary

// let marks=97
// let result= marks>=35? "pass":"Fail"
// console.log(result)

// if-else

    // let marks=31
    // if(marks>=35){
    //     console.log("Pass")
    // }
    // else{
    //     console.log("Fail")
    // }

    // odd or even

    // let result = function calculate(num){
    //   if(num%2==0){
    //     console.log("even number")
    //   }
    //   else{
    //     console.log("odd number")
    //   }
    
    // }
    // result(7)

    // leap year

    // let result = function leap(num){
    //   if(num%4==0 && num %!100==0 || num%400==0){
    //     console.log("number is leap year")
    //   }
    //   else{
    //     console.log("number is not leap year")
    //   }
    //   }
    
    // result(1700)

    // task 4
    // switch calculator
    // let a=15
    // let b=7;
  
    // let operator="*"

    // switch(operator){
    //   case "+":
    //     console.log(a+b)
    //     break;
    //   case "-":
    //     console.log(a-b)
    //     break;

    //   case "*":
    //     console.log(a*b)
    //     break;

    //   case "/":
    //     console.log(a/b)
    //     break;
 
    //   case "%":
    //     console.log(a%b)  
    //     break;
    //   case "**":
    //     console.log(a**b)  
    //     break;
    //   default:
    //     console.log("wrong operator,please enter the valid operator ")  
        
    //  }


    // //  task 5

    // function details(name,age,tamil,english,maths,science,ss){
    //   // let txt = name.toUpperCase();
    //   console.log("Name:",name.toUpperCase())
    //   console.log("Age:",age)
    //   let total=(tamil+english+maths+science+ss)
    //   console.log("totalmarks:",total)
    //   let percent=total/500*100
    //   console.log("percentage:",percent,"%")
    //   let a=percent;
    //   if(a>=91 && a<=100){
        
    //     console.log("Remark:","Excellent")
    //   }
    //   else if(a>=71 && a<=90){
    //     console.log("Remarks:","Very good")

    //   }
    //   else if(a>=51 && a<=70){
    //     console.log("Remarks:","good")

    //   }
    //   else if(a>=35 && a<=50){
    //     console.log("Remarks:","Average")

    //   }
    //   else{
    //     console.log("Remarks:","Fail")

    //   }

    // }
    // details("shalini",15,81,81,100,96,98,)


    // // task 6

    // // let arr=[];
    // // arr.push(10,20,30)
    // // // console.log(arr)
    // // arr.pop()
    // // // console.log(arr)
    // // arr.unshift(5)
    // // // console.log(arr)
    // // arr.shift()
    // // console.log(arr)

    // reverse
    // let str2="Ram kumar"
    // // console.log(str2.split("").reverse().join(""))
    // console.log(str2.split("").reverse().join(""))

    // task 7

    //  reverse Array
    // let arr3=["australia","russia","america","india","france"]
    // // console.log(arr1.reverse())
    // for(let i=arr3.length-1;i>=0;i--){
    //    console.log(arr3[i])
    // }


// let arr3=["australia","russia","america","india","france"]
// let emp=[];
// for(let i=0;i<arr3.length;i++){
//     emp=emp+arr3[i]
//     // console.log(emp)
// }
// console.log(emp)

// string reverse

let str4="australia"
   for(let i=str4.length-1;i>=0;i--){
       console.log(str4.charAt(i))
    }


let str3="australia,russia,america,india,france"
let emp="";
   for(let i=str3.length-1;i>=0;i--){
    emp=emp+str3.charAt(i);
    //    console.log(emp)
    }
    console.log(emp)

//  multiplication 5
    let num=5;
    for(i=1;i<=10;i++){
        table=num*i;
      console.log(`${i}*${num}=${table}`)
    }
    // console.log(`${i}*${num}=${table}`)

    



    {
        let g1="dtyhfgjhg"
        const g2="hghjcj"
        var g3="jhdj"
        console.log(g3)
    }
    console.log(g2)


let arr3=["orange", "apple"]
// arr3.splice(1,0,"palestine")  //add
// arr3.splice(2,1)     //remove
// arr3.splice(2,2,"palestine","jbv")     //replace
console.log(arr3.join())


// let arr4=[!@%^&&&(***^&%*]
// arr4.split("")
// console.log(arr4)


// task 8

for(let i=1;i<=30;i++){
    if(i%3==0 && i%5!==0){
       console.log(i,"fizz") 
    }else if(i%5==0 && i%3!==0){
       console.log(i,"buzz")
    }else if(i%3==0 && i%5==0){
       console.log(i,"fizzbuzz")
    }
    else{
        console.log(i)
    }
}

// task 9

let arr =["raja","rajakumari","vel","gavi","bav"]
let name=arr.map((el)=>el.length>3)
console.log(name)

let arr1=["raja","rajakumari","vel","gavi","bav"]
let name1=arr1.map((el)=>el.toUpperCase())
console.log(name1)


// task 10
class Students{
    constructor(name,section,marks){
        this.name=name
        this.section=section
        this.marks=marks


    }
    calculate(){
        console.log("name:",this.name)

        console.log("section:",this.section)

        console.log("percentage:",this.marks/500*100,"%")


    }
}
let student1=new Students("ram","A",284)
student1.calculate()

let student2=new Students("kumar","B",476)
student2.calculate()

let student3=new Students("bavi","D",420)
student3.calculate()

let student4=new Students("ragavi","C",491)
student4.calculate()

let student5=new Students("raja","A",333)
student5.calculate()


// task 11

function demo(age1){
    setTimeout(() => {
        if(age1>=0 && age1<=2){
            console.log("infants")
        }
        else if(age1>2 && age1<18){
            console.log("child")
        }else if(age1>=18 && age1<60){
           console.log("adults")
        }else if(age1>=60 && age1<120){
           console.log("senior adults")

        }else{
         console.log("check the no")

        }


    }, 5000);
}
demo(77)

// task 12
// callback hell

function first(fname){
    setTimeout(() => {
        console.log("enter the first name")
        fname()
    }, 5000);
}
function last(lname){
    setTimeout(() => {
       console.log("enter the last name") 
       lname()
    }, 2000);
}
function newpass (pass){
    setTimeout(() => {
       console.log("enter the password") 
       pass()
    }, 4000);
}
function confirm(cpass){
    setTimeout(() => {
       console.log("confirm password") 
       cpass()
    }, 3000);
}
function submit(sub){
    setTimeout(() => {
       console.log("submit") 
       sub()
    }, 1000);
}
function sign(){
    setTimeout(() => {
       console.log("signup") 
    }, 500);
}
first(()=>{
    last(()=>{
        newpass(()=>{
            confirm(()=>{
                submit(sign)
            })
        })
    })
})



