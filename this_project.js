let form = document.querySelector("form");
let username = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");

const userManager = {
    users : [],
    init: function (){
        form.addEventListener("submit", this.submitForm.bind(this));
    },
    submitForm: function(e){
        e.preventDefault();
        this.addUser();
        
       
    },
    addUser: function(){ 
        console.log("submitted form.");
        this.users.push({
            username: username.value , 
            role : role.value , 
            bio: bio.value ,
            photo: photo.value,

        });
        form.reset();
        this.renderUI();
    },
    renderUI : function(){

        let container = document.querySelector(".user-container");
        container.innerHTML = "";
        this.users.forEach(function(user){
            // create card div
const card = document.createElement("div");
card.className = "card";


// create image
const img = document.createElement("img");

img.src = user.photo;
img.alt = "user photo";
img.width = 100;
img.height = 100;


// create name heading
const username = document.createElement("h3");
username.textContent = user.username;


// create role paragraph
const role = document.createElement("p");
role.textContent = user.role;

// create bio paragraph
const bio =document.createElement("p");
bio.textContent = user.bio ;

// add elements inside card
card.appendChild(img);
card.appendChild(username);
card.appendChild(role);
card.appendChild(bio);


// add card to page
container.appendChild(card);
        })
        },
    removeUsers :function(){},
    
};
userManager.init();