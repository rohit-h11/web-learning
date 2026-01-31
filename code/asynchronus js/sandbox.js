// // console.log(1);
// // console.log(2);

// // // this doesnt blovk the code
// // setTimeout(function(){
// //     console.log('CALL ack func')
// // },2000);

// // console.log(3);
// // console.log(4);

// const getToDos = (resource) => {
//   return new Promise((resolve,reject) => {
//     // http requests
//     const requests = new XMLHttpRequest(); //request object

//     // fires when theres state change in request
//     // mdn web docs for info
//     requests.addEventListener("readystatechange", function () {
//       // console.log(requests,requests.readyState);
//       if (requests.readyState === 4 && requests.status === 200) {
//         const data = JSON.parse(requests.responseText); //converts json string to java obj,now data is array of js obj

//         //only at 4 data is ready
//         //   console.log(requests.responseText); //giant data looks like js object but its a string
//         // callback(undefined, data); //for ex if callback is A err isnt defined and data is that txt
//         // now we will resolve instead
//         resolve(data);
//       } else if (requests.readyState === 4) {
//         //   console.log("problem fetching");
//         // callback("couldnt fetch", undefined);
//         reject("error getting ");
//       }

//       // diffrent properties
//   // (type of req,end pt)
//   //   requests.open("GET", "https://jsonplaceholder.typicode.com/todos/"); //req isnt actually made , but this gets fired even if url isnt correct or theres a error , and state does reach 4 but we get no respomse text and status 404
//   //  getting our json
//   //   requests.open("GET", "toDo.json");

//   requests.open("GET", resource);

//   //   changing it to resorce so we can get diff files

//   // so we should also check status,status 200 means everythibngs ok
//   requests.send();
//       // we are writing this code in a func to make it reuseable
//     });
//   });

  
// };

// // console.log(1);
// // console.log(2);

// // in below code we call one call back in  another to wait for one req and then move on

// // getToDos("toDo.json",function A(err,data ){
// //     if (err) {
// //         console.log(err); //undefined has a false value  above callback("cant fetch",false) should work but some api might givbe false as an entry breaks code

// //     }else{
// //         console.log(data);
// //         getToDos("toDo2.json",function A(err,data ){

// //         console.log(data);

// //     })
// //     }
// // });

// // using json data
// // JSON.parse()

// //  we mad eour json file,its aut json and every thing must go in double quotes , number and boolean without string ok

// // when we want to wait for api request before moving onn,so we call one another inside.  but it looks messy and is called callback hell

// // how to do seq without call back hell ---> promises
// // promise are resolved or rejected

// // const getSome = ()=>{
// //     return new Promise((resolve,reject)=>{
// //         // resolve(data);
// //         // bcause now we dont have any data
// //         resolve("some data");
// //         // reject(error);
// //     })
// // }

// // func b passes when getsome resolves,1st function on resoled 2nd on rejects
// // getSome().then(function resolved (data){
// //     console.log(data);
// // },function notresolev(){
// //     console.log(err);
// // })

// // getSome().then(function resolved (datan){
// //     console.log(datan);
// // }).catch(function errors(err){

// // })

// // getToDos("toDo.json").then((data)=>{
// //     console.log("promise resolved",data);
// // }).catch((err) =>{
// //     console.log("promise rejects")
// // })

// // promises for chaining 

// getToDos("toDo.json").then((data)=>{
//     console.log("promise resolved",data);
//     // can fire .then again but that defeats purpose
//     return getToDos("toDo2.json")
// }).then(()=>{
//     // this .then is trigerred by the return promise above
//     console.log("problem resolved",data);
// }).catch((err) =>{
//     console.log("promise rejects");
// })

// this catch catches any error


// working copies for chat

// const getToDos = (resource) => {
//   return new Promise((resolve, reject) => {
//     const requests = new XMLHttpRequest();

//     requests.addEventListener("readystatechange", function () {
//       if (requests.readyState === 4 && requests.status === 200) {
//         const data = JSON.parse(requests.responseText);
//         resolve(data);
//       } else if (requests.readyState === 4) {
//         reject("error getting");
//       }
//     });

//     requests.open("GET", resource);
//     requests.send();
//   });
// };

// getToDos("toDo.json")
//   .then((data) => {
//     console.log("first file:", data);
//     return getToDos("toDo2.json");
//   })
//   .then((data) => {
//     console.log("second file:", data);
//     // again return new promise if wanted
//   })
//   .catch((err) => {
//     console.log("error:", err);
//   });

// fetch api 

// fetch(resource) it returns a promise so we can use .then 

// fetch("toDo.json").then((response)=>{
//   if (response.status===200) {
//   console.log("resolved",response);
//   // response.json()returns a promise
//   return response.json();
    
//   }
// }).then((data)=>{
//   console.log(data);
// }).catch((err)=>{
//   console.log("rejected",err);
// })

// much easier than xtml 

// rejection only happens on network error,so we do always check status
// async and await promise chaining in easier way
// async always return a promise
const getToDos = async()=>{
  // fetch("toDo.json").then()  we dont have to do that now
  const response = await fetch("toDo.json");//await makes it asynchronous fetch still resolves if resource doesnt exist

  if (response.status != 200) {
    throw new Error("cant fetch data");  //it rejects promise sent by async
  }
  const data = await response.json();

  return data;

  // async is bloacking but async runs it outside js block
   
}

// const test = getToDos();

// rm test is a promise obj because async returns a promise
// getToDos().then(()=>{
//   console.log("resolved",data)
// })

// throwing custom errors
getToDos().then((data)=>{
  console.log("resolved",data);
}).catch((err)=>{
  console.log("rejected",err.message);
})