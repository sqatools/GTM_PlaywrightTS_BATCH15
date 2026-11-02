var a =[20,12,13,14,15,30,45,2]

var duplicate =" "
var output= " "


    for (var val of a)
    {
        if (output.includes(val))
        {
            duplicate +=val+" "
            continue
        }
        else{
            output +=val+" "
        }
    }

    console .log("output :", output + " ")
    console.log("duplicate :",duplicate)