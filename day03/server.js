const express = require('express');
const app = express();
const http = require('http');
const _ = require('lodash')

const PORT = 3500

//create http server
const httpServer = http.createServer(app);

//routes
app.get('/', (req, res)=>{
    res.json({success: true, mess: "hello world"})
})

//start server
httpServer.listen(PORT, ()=>{
    console.log(`App is running on: http://localhost:${PORT} `)
})