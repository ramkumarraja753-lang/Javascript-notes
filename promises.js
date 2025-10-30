function roomclean(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let room=true;
        if(room){
          resolve("room cleaned")

        }else{
            reject("room not cleaned")
        }
            
        }, 3000);
        
        
    })
}
function vesselwash(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let vessel=true
            if(vessel){
          resolve("dishes washed")

        }else{
            reject("dishes not washed")
        } 
            
        }, 4000);
       
    })
}
function cooking(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let cook=true;
            if(cook){
          resolve("prepared")

        }else{
            reject("not prepared")
        }       
        }, 6000);
       
    })
}
// roomclean().then((el)=> {console.log(el);return vesselwash()})
//            .then((el)=> {console.log(el);return cooking()})
//            .then((el)=> {console.log(el);console.log("all works are done")})
//            .catch((abc)=>{console.log("ERROR",abc)})


//  asyn await

async function work() {
    try{
    const a=await roomclean()
    console.log(a)
    const b=await vesselwash()
    console.log(b)
    const c=await cooking()
    console.log(c)
    }
    catch(abc){
        console.log("ERROR",abc)

    }
    
}work()