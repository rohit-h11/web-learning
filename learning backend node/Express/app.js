const express= require('express');
const morgan=require('morgan');
const mongoose =require('mongoose');

const app = express();
// ejs for injecting dynamic html

app.set("view engine","ejs");
// by default it looks into views folder ,to change
// app.set("views","myviews")


const path = require('path');
const { render } = require('ejs');
const { title } = require('process');
// // listen for req

// app.listen(3000);
//we only want to listen when db is loaded so we ppaste it in .then

// connect to mongo db
const dbURI ="mongodb+srv://shaun:test1234@nodetuts.8dieymb.mongodb.net/node-tuts?appName=nodetuts";
// after ? is database name
//connect is async and return a promise
mongoose.connect(dbURI).then((result)=>{
    console.log("coonected to database")
    app.listen(3000);
}).catch((err)=>{
    console.log(err);

})
// we dont want to listend next req till database is loaded

// app.use(morgan('dev'));//logs



// app.use((req,resp,next)=>{
//     console.log('new request made: ');
//     console.log('host: ',req.hostname);

//     console.log('path:' , req.path);
//     console.log('method: ', req.method);
//     next();
// })//doesnt auto know where to go next so we use next in parametre

// 3rd party middleware : morgan its a logger

// static files(css,img that should be public) middleware 

app.use(express.static('public'));//public is folder name
app.use(express.urlencoded({extended:true}));//data fr4om forms

// routes
app.get("/",(req,resp)=>{
    // resp.send("<p>home page</p>"); //auto inferes what we send and sets header
    // resp.sendFile("../L2 client and servers/views/index.html",{root:__dirname}); isnt allowed going two folder upp so we use path join

    // const filePath = path.join(__dirname, './views/index.html');
    // resp.sendFile(filePath);

    // adding ejs
    // const blogs = [
    // {title: 'Yoshi finds eggs', snippet: 'Lorem ipsum dolor sit amet consectetur'},
    // {title: 'Mario finds stars', snippet: 'Lorem ipsum dolor sit amet consectetur'},
    // {title: 'How to defeat bowser', snippet: 'Lorem ipsum dolor sit amet consectetur'},
    // ];
    // resp.render('index',{title:"home",blogs});//obj gets sent to ejs

    resp.redirect("/blogs")

})

app.get("/about",(req,resp)=>{
    // const filePath = path.join(__dirname, './views/about.html');
    // resp.sendFile(filePath);
    resp.render('about');
    

})


// blog routes
const blogRoutes= require("./Routes/blogRoutes")

app.use(blogRoutes);
// scope to specific url app.use("/blogs",blogRoutes); if it begins with blog then use this route,then in blogroutes file only addurl after this /blogs



// redirect , 404
app.get("/about-us",(req,resp)=>{
    resp.redirect("/about");
    //auto sets status code
})


// 404 page 
app.use((req,resp)=>{
    // const filePath = path.join(__dirname, './views/404.ejs');
    // resp.status(404).resp.sendFile(filePath);
    resp.status(404).resp.render('index');

})
// use fires for every req if response hasnt been sent
// using express route we can manage route more efficiently,single file for a;ll /blogs req

