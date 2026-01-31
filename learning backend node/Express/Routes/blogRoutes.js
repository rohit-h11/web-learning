
const express = require("express");
const blogController = require("../controllers/blogcontroller");
const { blog_details } = require("../controllers/blogcontroller");
const router = express.Router()


router.get("/blogs/create",blogController.blog_create_get)

// router.get("/",(req,resp)=>{
//    // to get blogs and inject in index view
//     // we can access req,resp 
//      //mongooge handle created at -1 bcause we used timestamp on blog.js
//     Blog.find().sort({createdAt:-1})
//     .then(result=>{
//         resp.render("index",{blogs:result})
//     }).catch((err)=>{
//         console.log(err);
//     })
    

// })

// above thing will be replaced by 
router.get("/blogs",blogController.blog_index);

router.post("/blogs",blogController.blog_create_post);



//colon so it will look for id not liral word
router.get("/blogs/:id",blogController.blog_details)

router.delete("/blogs/:id",blogController.blog_delete)

module.exports = router; 

// exporting