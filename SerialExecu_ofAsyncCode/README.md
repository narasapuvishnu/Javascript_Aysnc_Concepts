Callback Queue takes callbacks from Node Api , where order is Random
First it takes like cb1,cb2,cb3
Second it takes like cb2,cb1,cb3
Third it takes like cb3,cb1,cb2
And Continues

To Avoid these or to make Serial Execution of Asynchronous Code , we can move these line into fs.readFile('f3.txt',cb3) into cb1 which will be after cb1 completion and order is maintained 

Example:

const fs = require('fs')

console.log("First line of code")

fs.readFile('f1.txt',cb1)

function cb1(err,data)
{
    if(err)
    {
        console.log(err)
    }
    else
    {
        console.log(`File1 data is: ${data}`)
    } 
    fs.readFile('f2.txt',cb2)
}


function cb2(err,data)
{
    if(err)
    {
        console.log(err)
    }
    else
    {
        console.log(`File2 data is: ${data}`)
    }
    fs.readFile('f3.txt',cb3)
}

function cb3(err,data)
{
    if(err)
    {
        console.log(err)
    }
    else
    {
        console.log(`File3 data is: ${data}`)
    }
}
console.log("Second line of code")

output:

First line of code
Second line of code
File1 data is: Hi Hello,How are you ?

File2 data is: Where are you from ?

File3 data is: Do you Know About Serial Execution of Asychronous Code Previously ?


