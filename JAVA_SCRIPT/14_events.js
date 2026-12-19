// The change in the state of an object is known as an EVENT
// The event handled in the js code will be given more priority than the inline way of handling direct in HTML
// The same event if handled multiple times the end one will be given priority


let btn1 = document.querySelector("#btn1");

btn1.onclick = () => { // and event which reacts on a click to the button
    let a = 25;
    a++;
    console.log(a);
};

let box = document.querySelector("div");
div.onmouseover = () => {
    console.log("You are inside div");
};

// Event Object - Its a special object that has details about the event 
// All event handlers have access to the event object properties and methods
/*
node.event = (e) => {
    // handle event
};
*/


btn1.onclick = (e) => {
    console.log(e); //info about the event
    console.log(e.type); // type of event eg- click, hover etc
    console.log(e.clienX, e.clientY); // the position where the mouse was when clicked
};

// Event Listeners  (a better approach than the above way to events)
// They actively listen for events

btn1.addEventListener("click" , () =>{
    console.log("Button was clicked"); 
})

btn1.addEventListener("click" , () =>{
    console.log("Button was clicked - 2");  // this will still work unlike normal even calling, this is the advantage of listeners that they provide multiple handling on same events
})

btn1.addEventListener("click" , (e) =>{ // can access event objects
    console.log("Button was clicked - 2");  // this will still work unlike normal even calling, this is the advantage of listeners that they provide multiple handling on same events
    console.log(e.type);
});


// removing an event listener
// if we know an event can be removed we write those type of event functions and store in a varible so that the reference will be the same while removing the event

const handler = () => {
    console.log("Button was clicked");
}
btn2.addEventListener("click",handler);
btn2.removeEventListener("click", handler); // the reference should be the same