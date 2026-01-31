const mongoose = require('mongoose');

const Schema = mongoose.Schema;

// MONGOOSE  auto gives a id
const blogsSchema = new Schema({
    title:{
        type:String,
        required:true,

    },
    snippet:{
        type:String,
        required:true,
        
    },
    body:{
        type:String,
        required:true,
        
    }
},{timestamps:true});

// schema defines structure model on that

const Blog =mongoose.model('Blog',blogsSchema);
// names imp it adds pural and loks for that in db

module.exports =Blog;