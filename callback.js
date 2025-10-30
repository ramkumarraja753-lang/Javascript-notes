// callback

function orderfood(dummy){
    setTimeout(() => {
        console.log("iam going to order food") 
        dummy() 
    },6000);
}
function deliveryfood(){
    setTimeout(() => {
        console.log("order has been deliveried")  
    },3000);
}
orderfood(deliveryfood)

// callback hell

function brush(a){
    setTimeout(() => {
        console.log("time taken for brush 2500")
        a()
    },2500);
}

function bath(b){
    setTimeout(() => {
        console.log("time taken for bath 3500")
        b()
    },3500);
}
function ready(c){
    setTimeout(() => {
        console.log("time taken for ready5000")
        c()
    },5000);
}
function relax(d){
    setTimeout(() => {
        console.log("time taken for relax 2000")
        d()
    },2000);
}
function eat(){
    setTimeout(() => {
        console.log("time taken for eat 5000")
    },5000);
}

brush(()=>{
    bath(()=>{
        ready(()=>{
            relax(eat)

        })
    })
})
