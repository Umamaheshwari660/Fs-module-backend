const fs=require("fs")
const fileName="read.test"

fs.writeFileSync(fileName,"i created fs modules.\n")
fs.appendFileSync(fileName,"i learned the some modules create,read,update,delete")

const data=fs.readFileSync(fileName,"utf-8")
console.log("file content.\n"+data)