const http =require('http');
const fs = require("fs");
const_ = require("lodash");

const server = http.createServer((req,resp)=>{
    // runs everytime a req comes
    // console.log(req); req.url,req.method is often usefull
    // console.log(resp);
    // set header content type
    resp.setHeader("Content-Type","text/html");//resp type
    // resp.write("<p> hey </P>");//value,brower write every tag till body,but if we write it replaces
    // sending html file

    // loadash  
    // npm install for package .json

    //sending diff html based on url
    let path = "./views/";

    switch (req.url) {
        case "/":
            path+="index.html"
            break;
        
        case "/about":
            path+="about.html"
            break;
        //redirect
        case "/about-me":
            resp.statusCode=404;
            resp.setHeader("Location","/about")
            resp.end()
            break;
        
        default:
            path+="err404.html";
            resp.statusCode=404;
            break;
    }

    fs.readFile(path,(err,data)=>{
        if(err){
            console.log(err);
            resp.end()//ending resp this should be insidereadfile as its asynchronous

        }
        else{
            resp.write(data);
            resp.end()//ending resp this should be insidereadfile as its asynchronous


        }

    })

});

server.listen(3000,"localhost",()=>{
    // when we start listening
    console.log("listening")
})


// this works but express is just better

// create server 
const server1= http.createServer((req,res)=>{
    res.writeHead(200,{"Content-Type":"text/plain"});
    // res.end();
    // handling urls 
    if(req.url==="/"){
        res.end("home");
    }


})

server1.listen(3000,()=>{
    console.log("server is running");
})


