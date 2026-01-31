// const name = "marioa";

// console.log(name);

// global object 
// similar to window obj of browser

// console.log(global);

// sharing data in files

const xyz= require('./people.js');  //it finds and runs that file,we cant access vars from that files, to do we export
// module.exports value goes to xyz

const {people} = require('./people.js'); //to import single 

console.log(xyz); //its a object that exports is returning

console.log(xyz.people)

console.log(people)



