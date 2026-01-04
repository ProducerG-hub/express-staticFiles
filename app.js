/* The program file to handle the static files such as external CSS and images*/
const express = require('express');
const path = require('path');
const app = express();

// A middleware to handle the static files which are in a public folder
app.use(express.static(path.join(__dirname,'public')));

// creating a route to display the filesgit status
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','index.html'));
});

// Creating a port for the server communications
app.listen(3000,()=>{
    console.log("server is active and listening at localhost");
});