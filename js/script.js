// ------------------------ SEARCH FUNCTION -----------------------------

const searchInput = document.getElementById("searchInput");

const challengeCards = document.querySelectorAll(".challenge-card");

       searchInput.addEventListener("keyup", function () {

       const searchText = searchInput.value.toLowerCase();

                  challengeCards.forEach(function (card) {

                          const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(searchText))
             {
            card.style.display = "block";
        } 
        else 
            {
            card.style.display = "none";
        }

    }
   );

}
);
//------------------------------search end----------------------------------

// ================= HERO BUTTONS =================

const startBtn = document.getElementById("startBtn");

   const exploreBtn = document.getElementById("exploreBtn");

startBtn.addEventListener("click", function () 
        {
            document.getElementById("featured").scrollIntoView
            (
                   {
               behavior: "smooth"
    });
});

exploreBtn.addEventListener("click", function ()
 {
    document.getElementById("search").scrollIntoView(
        {
        behavior: "smooth"
    });
});

//----------------------------end-------------------------------------

// ================= NEWSLETTER =================

const form = document.getElementById("newsletterForm");
const email = document.getElementById("email");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (email.value === "") {
        alert("Please enter your email.");
    }
    else {
        alert("Subscribed Successfully!");
        form.reset();
    }

});

//---------------------end-------------------------------------------

// ================= COUNTER =================

const counters = document.querySelectorAll(".counter");

counters.forEach(function(counter){

    let count = 0;

    let target = counter.getAttribute("data-target");

    let timer = setInterval(function(){

        count++;

        counter.innerText = count + "+";

        if(count == target){
            clearInterval(timer);
        }

    }, 5);

});

//---------------------------end-------------------------------------------

// ================= FAQ =================

const questions = document.querySelectorAll(".faq-item h3");

questions.forEach(function(question){

    question.addEventListener("click", function(){

        const answer = question.nextElementSibling;

        if(answer.style.display == "block"){
            answer.style.display = "none";
        }
        else{
            answer.style.display = "block";
        }

    });

});