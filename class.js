class Details{
    name= "shalini"
    age="7"
    native="tiruppur"

    demo(){
        console.log("my name is",this.name,"my age is",this.age,"my native is",this.native)

    }
}
let one=new Details
console.log(one.name)
one.demo()


//constructor

class Details{
    constructor(name1,age,native){
        this.name1=name1
        this.age=age
        this.native=native
    }

    demo1(){
        console.log("my name is :",this.name1)
        console.log("my age is :",this.age)
        console.log("my native is :",this.native)


    }

}
let one1=new Details("charu",24,"chennai")
one1.demo1()

let two2=new Details("ram",27,"phr")
two2.demo1