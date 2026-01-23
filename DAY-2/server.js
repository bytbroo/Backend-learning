const express = require("express"); // "require" is essentially the CommonJS equivalent of ES6 "import". It is widely used in Node.js environments, especially in older or legacy backend codebases that predate ES module support.
const app = express(); // server instance create kar raha hai

app.get("/", (req, res) => {
  res.send("Hello World!"); // jab "/" route pe request aayegi to "Hello World!" response bhejega
});

app.get("/about", (req, res) => {
  res.send("About Page"); // jab "/about" route pe request aayegi to "About Page" response bhejega
});
app.get("/bytbroo",(req,res) =>{
    res.send("Welcome Bytbroo")
});

app.listen(3000, () => console.log("Server is running on port 3000")); // server ko 3000 port pe listen karwa raha hai