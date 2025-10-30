// t1

function calculate(a,b,operator){
    if(operator == "+") {
       console.log(a+b);
       
    }else if(operator=="-"){
        console.log(a-b)
    }else if(operator=="*"){
        console.log(a*b)
    }else if(operator=="/"){
        console.log(a/b)

    }else{
        console.log("enter the valid operator")
    }

}
calculate(78,74,"/")
calculate(78,74,"+")
calculate(78,74,"-")
calculate(78,74,"*")

// t2

for(let i;i<=20;i++){
    if(i%2!==0){
      console.log(i)
    }
}

// t3

let str=" Ram Kumar "
console.log(str.toLowerCase().trim().replace(/\s+/g,'').split('').reverse().join(""))


// t4

function vowels(){
    let str="a,e,i,o,u,A,E,I,O,U"
    for(let result of str){
        
        console.log(result)

    }  
}
vowels()


//t5 reverse a string

// using method

let str1="practice"
console.log(str1.split("").reverse().join(""))

// loop

let str2="practice"
let str3="";
for(let i=str2.length;i>=0;i--){
    str3=str3+str2.charAt(i);
//    console.log(str2.charAt(i)) 
      console.log(str3)
}

// reverse a array
//using method
let arr=[1,2,3,4,5,6]
console.log(arr.reverse())

//loop

let arr1=[1,2,3,4,5,6]
for(let i=arr1.length;i>=0;i--){
    console.log(arr1[i])
}

// palindrome
//loop
let str4="malayalam"
let str5="";
for(let i=str4.length;i>=0;i--){
    str5=str5+str4.charAt(i)
    // console.log(str5)
    
}
console.log(str5)
if(str4===str5){
    console.log("given string is palindrome")
}else{
    console.log("given string is not palindrome")
 
}

// vowels
let vow="aeiou"
let vowe="listen carefully"
let count=0;
for (let i=0;i<vow.length;i++){
    for(j=0;j<vowe.length;j++){
        if(vow[i]==vowe[j]){
           count++;
        
        }
        // else{
        //     console.log(vow[i])
        // }

}
}console.log(count)


// replace @

let str6="abinaya"
let result="@"
let char="a"
let emp=""
// console.log(str6.replaceAll("a","@"))
for(let i=0;i<str6.length;i++){
   if(str6[i]==char){
    emp=emp+result
//     console.log(result)
}else{
    emp=emp+str6[i]
}
}
console.log(emp)

let stri="abinaya"
let result2="@"
let emp1=""
for(demo of stri){
    if(demo=="a"){
        emp1=emp1+result2
    }else{
        emp1=emp1+demo

    }
    
}console.log(emp1)




// count a

let str7="abinaya"
let count1=0;
for(let i=0;i<str7.length;i++){
    if(str7[i]=="a"){
        count1++;
    }
    
   }console.log("a appear",count1)


// count each word

let str8="iam the tester"
console.log(str8.split(""))







// maximum

let array=[55,75,6666,485,5,55,6,7]
let max=array[0]
for(let i=1;i<array.length;i++){
    if(array[i]>max){
        max=array[i]
        
    }
}
console.log(max)

// minimum
 

let array1=[55,75,6666,485,5,55,6,7]
let min=array1[0]
for(let i=1;i<array1.length;i++){
    if(array1[i]<min){
        min=array1[i]
        
    }
}
console.log(min)

//  anagram

let a="listen"
let b="silent"

let c=a.split("").sort().join("")
console.log(c);
let d=b.split("").sort().join("")
console.log(d);

if(c==d){
    console.log("this is anagram")
}else{
    console.log("not a anagram")
}


// each word count

let js="hi ram this is ur time"
let rb=js.split(" ")
console.log(rb)
let count2=0;
for (demo of rb){
    count2++;
}console.log(count2)


//duplicate

let ab="abinaya"
let em=""
for(let i=0;i<ab.length;i++){
    if(!em.includes(ab[i])){
        em=em+ab[i]
    }

}console.log(em)





