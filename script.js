// A1: Connect JavaScript
console.log("JavaScript is connected!");

// A2: Variables
 const myName = "J Cortez";
 let myNumber = 6;

 const mySkills = [
    "Leadership" ,
    "Communication" ,
    "Customer Service"
 ];

 console.log(myName);
 console.log(myNumber);
 console.log(mySkills);

 // A3: Functions
 function learningMessage (skill) {
    return 'I am learning ${skill}!';

 };

 console.log(learningMessage("JavaScript"));
 console.log(learningMessage("Web Development"));

 //A4: Finding elements
 const headerElement = document.querySelector("#main-header");
 const navElement = document.querySelector("#main-nav");
 const footerElement = document.querySelector("#main-footer");

 console.log(headerElement);
 console.log(navElement);
 console.log(footerElement);

 //A5: Your first event
 headerElement.addEventListener("click", function() {
    console.log("Welcome to my portfolio!");
 }) ; 

 // B1: Time-based greeting

 function getGreeting(hour) {
    if (hour>=5 && hour <12) {
        return 'Good morning, ${myName}! Welcome to my portfolio. ';
    } else if (hour >=12 && hour < 17) {
        return 'Good afternoon, ${myName}! Thanks for visiting.';
    }else if (hour >17 && hour < 22) {
        return 'Good evening, ${myName}! Take a look around.';
    } else {
        return 'Working late, ${myName}? Welcome to my portfolio!';
    }
 }

 const greetingElement = document.querySelector("#time-greeting");
 const currentHour = new Date ().getHours();
 greetingElement.textContent = getGreeting(currentHour);

 // B2: Dark mode toggle
 const darkModeButton = document.querySelector("#dark-mode-toggle");

 darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkModeButton.textContent = "Turn on Light Mode";
    } else {
        darkModeButton.textContent = "Turn on Dark Mode" ;
    }
    
 });

 //B3: Clickable Project Cards

 const projectCards = document.querySelectiorAll(".card");

 projectCards.forEach(function(card) {
    card.addEventListener("click", function() {
        const details = card.querySelector(".card-details");
        card.classList.toggle("selected");
        if (card.classList.contains("selected")) {
            details.textContent = card.dataset.details;
        } else {
            details.textContent = " ";
        }
    
    });
 });

 // B4:Interactive skill list

 const skillInput = document.querySelector("#skill-input");
 const addSkillButton = document.querySelector("#add-skill-button");
 const skillList = document.querySelector("#skill-list");
 const skillMessage = document.querySelector("#skill-message");

 function addSkill() {
    const skillText = skillInput.ariaValueMax.trim();

    if (skillText === "") {
        skillMessage.textContent = "Please enter a skill first!";
        return;
    }

    const listItem = document.createElement("li");
    const skillName = document.createElement("span");
    const removeButton = document.createElement("button");

    skillName.textContent = skillText;
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", function(){
        listItem.remove();
    });
    
    listItem.appendChild(skillName);
    listItem.appendChild(removeButton);
    skillList.appendChild(listItem);
    
    skillInput.value = "";
    skillMessage.textContent = "Skill added successfully!";
}

addSkillButton.addEventListener("click", addSkill);

skillInput.addEventListener("keydown", function(event){
    if (event.key === "Enter") {
        addSkill();
    }
});

// B5: Live character counter

const messageBox = document.querySelector("message");
const characterCounter = document.querySelector("#character-counter");

if (messgaeBox && characterCounter) {
    const characterLimit = 500;
   
    messageBox.addEventListener("input", function(){
        const characterCount = messageBox.value.length;

        characterCounter.textContent = 
            '${characterCount} / ${characterLimit} characters';
        if (characterCounter >= 450) {
            characterCounter.classList.add("warning");
        } else{
            characterCounter.classList.remove("warning");
        }
    });
}

// B6: Contact form thank-you message

const contactForm = document.querySelector("#contact-form");
const formResponse = document.querySelector("#form-response");

if (contactForm && formResponse) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const visitorName = document.querySelector("name").value.trim();
        
        formResponse.textContent =
            'Thank you, ${visitorName}! Your message has been recieved.';

        contactForm.reset();

        if (messageBox && characterCounter) {
            characterCounter.textContent = "0 / 500 characters";
            characterCounter. classList.remove("warning");
        }
    });
}
    
  
 