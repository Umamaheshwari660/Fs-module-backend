const fs=require("fs")
const fileName="hello.text"

fs.writeFileSync(fileName,"hello uma iam fronted developer.\n")
fs.appendFileSync(fileName,"uma maheshwari from mahabubnagar.\n")

const data=fs.readFileSync(fileName,"utf-8")
console.log("file content.\n"+data)


