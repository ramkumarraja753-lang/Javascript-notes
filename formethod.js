// for in
let obj={
    name : "ram",
    native : "chennai"
}
// console.log(obj.name)
for(demo in obj){
    // console.log(demo)
    // console.log(obj[demo])
       console.log(demo + ":"+obj[demo])

}

// for of

let arr=["Pink","black","Rose","violet"]
for(let demo of arr){
    console.log(demo)

}

let str="ramkumar"
for(let demo2 of str){
    console.log(demo2)
} 

// Object

let company=[
    "trendnologies",
    "anna nagar branch",
    548654,
    2025,
    ["chennai","bangalore","madurai"],
    "smart city",
    [609105,609106,609107,609108,609109],
    [1,2,3,4,5,6,7,8,9],
    {
        dep: "qc",
        emp: [
            {name:"abi",role: "software tester",skills: ["playwright","selenium","api"]},
            {name:"gaja",role: "developer",skills:["java","springboot","c"]}
        ]
    },
    [
        {project:"abi",status: "software tester"},
        {project:"abi",status: "software tester"}

    ] 

]
console.log(company[9][1].status[7])


// for each

let ar =["one","two","three","four"]
ar.forEach((a,b,c) => {
    console.log(a,b,c)
});
 


let arr1 =[1,2,3,4,5,6,7,8,9]

// Map

let mul =arr1.map((el)=>el*3)
console.log(mul)

// filter

let even =arr1.filter((abc)=>abc%2==0)
console.log(even)

// reduce

let sum =arr1.reduce((el,acc)=>acc+el,1000)
console.log(sum)


