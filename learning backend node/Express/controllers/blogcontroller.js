// blog_index, blog_details, blog_create_get, blog_create_post, blog_delete
const Blog=require('../models/blog');

const blog_index = (req,resp)=>{
    // to get blogs and inject in index view
    // we can access req,resp 
     //mongooge handle created at -1 bcause we used timestamp on blog.js
    Blog.find().sort({createdAt:-1})
    .then(result=>{
        resp.render("index",{blogs:result})
    }).catch((err)=>{
        console.log(err);
    })
}

const blog_details= (req,resp)=>{
    let id = req.params.id ; //if in get we daid nuts .id will be .nuts
    Blog.findById(id)//its async
    .then((result)=>{
        resp.render("details",{blog:result,title:"blog details"});
        console.log("get error");
    })
    .catch((err)=>{
        console.log(err);
    })
}

const blog_create_get=(req,resp)=>{
    // const filePath = path.join(__dirname, './views/about.html');
    // resp.sendFile(filePath);
    resp.render('create');
}

const blog_create_post=(req,resp)=>{
    // only possible because of above url encoded
        console.log(req.body);
        const blog = new Blog(req.body); //creating a new instance
        blog.save().then((result)=>{
            resp.redirect("/blogs")
        })
        .catch((err)=>{
            console.log(err)
        })
}
const blog_delete=(req,resp)=>{
    const id = req.params.id;
    console.log("delete det by")
    Blog.findByIdAndDelete(id)
    .then(result=>{
        resp.json({redirect : "/blogs"});
    }).catch((err)=>{
        console.log(err);
    })
}

module.exports={
    blog_index,blog_details,blog_create_get,blog_create_post,blog_delete
}