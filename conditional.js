// condi-if else

    let age = 19
    if(age>=18 && age<=100 && age >=1 ){

    console.log("navigate to the website")

    }
    else{
        console.log("Error message")

    }

    // if-else

        let age1 = 10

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


        //switch statement

        let pet="dog"
        switch (pet){
            case "cat":
                console.log("my pet is cat")
                break;
            case "parrot" : 
                console.log("my pet is parrot")
                break;
            case "dog":
                console.log("my pet is dog")
                break;
            default:
                console.log("i dont have pets")
                
   }
