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