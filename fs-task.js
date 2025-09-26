const fs = require("fs");
const fileName = "note.txt";

// Step 1: Create a file and write initial content
fs.writeFileSync(fileName, "Hello Uma! This is your first FS task.\n");

// Step 2: Append more content
fs.appendFileSync(fileName, "This line is added using appendFileSync.\n");

// Step 3: Append more text (instead of overwriting)
fs.appendFileSync(fileName, "Uma Maheshwari.\n");
fs.appendFileSync(fileName, "Swapna.\n");
fs.appendFileSync(fileName, "I am Uma Maheshwari from frontend and backend developer.\n");
fs.appendFileSync(fileName, "daughter of chandra shekhar.\n");

// Step 4: Read the file
const data = fs.readFileSync(fileName, "utf-8");
console.log("File content:\n" + data);





// const fs=require("fs")
// const fileName="note.text"

// fs.writeFileSync(fileName,"hello.\n")
// fs.appendFileSync(fileName,"heloo this is uma.\n")

// const data=fs.readFileSync(fileName,"utf-8")
// console.log("file content:.\n"+data)


