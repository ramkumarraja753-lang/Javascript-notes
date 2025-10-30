// function declaration

function name(){
    console.log("hello ram")
}
name()


function details(name,age,location){    //parameters
    console.log("my name is :",name)
    console.log("my age is :",age)
    console.log("my location is :",location)
}
details("shalini",23,"senchi")      //aruguments
details("ram",27,"poombuhar")


// function expression | anonymous function

// let appliances = function details(){
//     console.log("fridge:",40000)
// }
// appliances()

// let appliances = function(pname,pcost){
//     console.log("produletct name is:",pname)
//     console.log("product cost is:",pcost)
// }
// appliances("Television",40000)
// appliances("fan",4000)


// arrow function

let movie = (name,ticket,snacks,parking,petrol)=>{
    console.log("movie name:",name,"and expenses:",parking+petrol/4)
}
movie("idly kadai",150,500,50,100)
movie("kandara",5,5)


// imediate invoke function expression

(function details(name,event){
    console.log("details:",name,event)

})("ram","120-athletics")
