const btnEl = document.querySelector(".submit-btn");
const ratedValue = document.querySelector("#rate")
const thankYou = document.querySelectorAll(".thank-you-state")
const ratingBtn = document.querySelectorAll(".rating-item")

ratingBtn.forEach((element, index) => {
    element.addEventListener("click", function(){
        // ratingBtn.forEach((btn) => {
        for(let i = 0; i < ratingBtn.length; i++){
            ratingBtn[i].classList.remove("active")
        }
        this.classList.add("active")
    })
});

btnEl.addEventListener("click", function(){
    if(document.querySelector(".active") === null){
        alert("Please select a rating before submitting.")
    }else{
        thankYou.forEach((element) => {
            element.style.display = "block";
            document.querySelector(".card").style.display = "none";
        })
        ratedValue.textContent = "You selected " + document.querySelector(".active").textContent + " out of 5"
    }
})
