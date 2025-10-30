function demo(){
    setTimeout(() => {
     console.log("hello")   
    }, 3000);
}
demo()

// asyn

function brush(){
    setTimeout(() => {
        console.log("time taken for brush 2500")
    },2500);
}

function bath(){
    setTimeout(() => {
        console.log("time taken for bath 3500")
    },3500);
}
function ready(){
    setTimeout(() => {
        console.log("time taken for ready5000")
    },5000);
}
function relax(){
    setTimeout(() => {
        console.log("time taken for relax 2000")
    },2000);
}
function eat(){
    setTimeout(() => {
        console.log("time taken for eat 5000")
    },5000);
}
brush()
bath()
ready()
relax()
eat()


// synch

function brush(){
    
    console.log("time taken for brush 2000")

}
function bath(){
    
    console.log("time taken for bath 2000")

}
function ready(){
    
    console.log("time taken for ready 2000")

}
brush()
ready()
bath()


