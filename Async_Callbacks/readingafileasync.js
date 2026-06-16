const fs = require('fs')

console.log("First line of code")

const data1 = fs.readFile('f1.txt',cb1)

function cb1(err,data1)
{
    if(err)
    {
        console.log(err)
    }
    else
    {
        console.log(`File1 data is: ${data1}`)
    }
}

const data2 = fs.readFile('f2.txt',cb2)
function cb2(err,data2)
{
    if(err)
    {
        console.log(err)
    }
    else
    {
        console.log(`File2 data is: ${data2}`)
    }
}

console.log("Second line of code")

