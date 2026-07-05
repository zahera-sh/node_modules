const express = require("express");
const app = express();

app.use(express.static('public'));





app.get("/test", (request, response) => {
    response.send("<p>Success!</p>")
})

app.get("/", (request, response) => {
    response.sendFile(__dirname + "/views/index.html")
})

app.get("/about", (request, response) => {
    response.sendFile(__dirname + "/views/about.html")
})





app.listen(3000,()=>{
    console.log('App is Running')
})