const people =['rohit','soham','radha'];
const peopleA =['Arohit','soham','radha'];

console.log(people)


// module.exports = people;

// module.exports can be any value,lets make it object

module.exports ={
    // people:people //added property people and setted it equal to people variable
    // so in shortcut we can use
    people,peopleA
}