// let bookul = document.querySelector('ul');

// bookul.innerHTML += `
// <li>
//     <span>The Wise Man's Fear</span>
//     <button>delete</button>
// </li>
// `;

document.addEventListener('DOMContentLoaded',function(){})//all of ou code hear if the script is above body})

let bookul = document.querySelector('ul');

// for ref to parent node  bookul.parentNode    can do . again and again 

// .childNode for child also gives line breaks so .children for just tags

// .nextSibling for next same sibling, next nextElementSibling gives the tag
// .previousElementSibling for prev

// bookul.eventlistner(event, function)

// let buttons = document.querySelectorAll('.delete');

// function deletes(e){
//     const li = e.target.parentElement;
//      parentNode.removechild(child)
//     // li.parentNode.removeChild(li)
//     // modern method
//     li.remove()
// }

// // to turn into array Array.from(what u want to convert into array)

// buttons.forEach(function(button){
//     button.addEventListener('click',deletes)
// })

// for nely created button it does work bcause we assosiated event listners only for existing with for each

//when a event listener is triggered it also triggers its parents event listener and its parent and so on
// we use this and add event listner on ul so button will trigger that


const list = document.querySelector('ul');

list.addEventListener('click',function deletes(e){
    if (e.target.className=='delete') {
        const li =e.target.parentElement;
        li.remove()

    }
});

const addBook = document.querySelector('.add-book');

addBook.addEventListener('submit',function(e){//button of form is of submit type
    e.preventDefault();
    const value = addBook.querySelector('input[type="text"]').value;

    // console.log(value);

    // creating elements
    const li = document.createElement('li');
    const bookName = document.createElement('span');
    const deletebtn = document.createElement('button');

    // attach elements start from bottom first span in li then thw whole inside ul
    li.appendChild(bookName);
    li.appendChild(deletebtn);

    // order does matter for above
    list.appendChild(li);

    bookName.innerText = value;
    deletebtn.textContent="delete";  //innerText and Text content both work
    deletebtn.classList.add("delete");

})


// change event 

const checkBox =document.querySelector('#hide')

checkBox.addEventListener('change',function(e){
    if(checkBox.checked){
        list.style.display='none'
    }
    else{
        list.style.display='initial'

    }
})

// creating search filter

// its a keyup event every time search box change react

const searchBox =document.querySelector('.search');

searchBox.addEventListener('keyup',function(e){
    const searching = e.target.value.toLowerCase();

    const books = list.getElementsByTagName('li');

    Array.from(books).forEach(function(book){
        const title = book.firstElementChild.textContent.toLowerCase();
        // index of gives at what position it is on title is its just not there it gives -1
        if(title.includes(searching)){
            book.style.display='flex';
        }

        else{
            book.style.display='none';
        }

        // cant coment test becase when we backspace we again want it o be visible
    })




})

// dom content loaded event
// if posi of script is above body dom loads after script and website doesnt work as we want
// so we attach our script as an event that fires when dom is loaded

// for style
// element.style.property= "value"
// book.setattribute(what to change,what to change to)


// creating element 