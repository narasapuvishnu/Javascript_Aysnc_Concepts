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

