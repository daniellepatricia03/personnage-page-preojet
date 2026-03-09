console.log("Hello, World!");


// this is for the counter and  message 
const buttonTest = document.getElementById("helloBtn");
const messageTest = document.getElementById("HelloBtnText");
const countTest = document.getElementById("count");

// this is to display the profile
const buttonProfile = document.getElementById("helloBtn2");
const profileDiv = document.getElementById("profile");
const heroImage = document.getElementById("heroImage");
const changeImageBtn = document.getElementById("changeImageBtn");
const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");


let currentIndex = 0;
let countValue = 0;

function sayHello(nbr) {
    countValue += nbr;
    countTest.textContent = countValue;
}

// this is for the counter and  message
 //buttonTest.addEventListener("click", function () {
    //console.log("you clicked me!");

    //messageTest.textContent = "Hello, this is a test!";
    //sayHello(1);



// action to display the profile
//buttonProfile.addEventListener("click", function () {
  //  profileDiv.innerHTML = `
    //    <img src="image/project/project3.jpeg" alt="Git project">
      //   <p>This is my profile!</p>
    //`});



// skill section action
const skillBadges = document.querySelectorAll(".bdg");
const selectedSkillTest = document.getElementById("selectedSkillTest");

skillBadges.forEach(function (badge) {
    badge.addEventListener("click", function () {
        const skill = badge.classList.contains("selected");
        skillBadges.forEach(function (banalisation) {
            banalisation.classList.remove("selected");
        });
        if (!skill) {
            badge.classList.add("selected");
            selectedSkillTest.textContent = `You selected: ${badge.textContent}`;
        } else {
            selectedSkillTest.textContent = "No skill selected";
        }
    });

    // action to change the profile image

    const profile = [

        {
            name: "Patricia Danielle",
            description: "mobile & web dvelopper, passionnate about building modern websides and learning about new technologies",
            image: "image/danielle.jpg"
        },
        {
            name: "John Doe",
            description: "Full Stack Developer with a passion for creating dynamic web applications.",
            image: "image/john.jpeg"
        },
        {
            name: "Jane Smith",
            description: "Front-end Developer specializing in responsive design and user experience.",
            image: "image/jane.jpeg"
        }
    ]

    changeImageBtn.addEventListener("click", function () {
        console.log("you clicked me!");
        currentIndex = currentIndex + 1;

        if (currentIndex >= profile.length) {
            currentIndex = 0;
          
         }


        heroTitle.textContent = profile[currentIndex].name;
         heroDescription.textContent = profile[currentIndex].description;
          heroImage.src = profile[currentIndex].image;

    });


});
// contact section action
const sendMessageBtn = document.getElementById("sendMessageBtn");
const subjectInput = document.getElementById("subjectInputId");
const messageInput = document.getElementById("messageInputId");

sendMessageBtn.addEventListener("click", function () {
    const subject = subjectInput.value;
    const message = messageInput.value;

    const myEmail = "manechedaniellepatricia03@gmail.com";
    const mailtoLink = "mailto:" + myEmail + "?subject=" + subject + "&body=" + message;
    


    
   
});

    
    