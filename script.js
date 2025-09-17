document.addEventListener("DOMContentLoaded", () => {
  let storedUsers = JSON.parse(localStorage.getItem("users")) || [];
   let allUsers = [...criminals, ...storedUsers];
  
   function renderCards(filterCourse = null) {
       let cards = document.querySelector(".cards");
       cards.innerHTML = "";
  
       allUsers.forEach(criminal => {
           if (!filterCourse || criminal.category.toLowerCase() === filterCourse.toLowerCase()) {
               let div = document.createElement("div");
               div.classList.add("card");
               div.innerHTML = `
                   <div class="card-header">
                       <img src="${criminal.image}" alt="">
                   </div>
                   <div class="card-footer">
                       <h1>Name: ${criminal.fullname}</h1>
                       <br>
                       <h3>Category: ${criminal.category}</h3>
                       <br>
                       <a href="singlepage.html?id=${criminal.id}" class="btn">More!</a>
                   </div>
               `;
               cards.appendChild(div);
           }
       });
   }
   renderCards();
   document.getElementById("abusers").addEventListener("click", () => renderCards("abusers"));
   document.getElementById("drug").addEventListener("click", () => renderCards("drug dealers"));
   document.getElementById("killer").addEventListener("click", () => renderCards("killers"));
   document.getElementById("predator").addEventListener("click", () => renderCards("predators"));
   document.getElementById("racer").addEventListener("click", () => renderCards("racers"));




  let carousel = document.querySelector('.carousel');
    let track = document.querySelector('.carousel-track');
    let items = document.querySelectorAll('.carousel-item');
    let prevBtn = document.querySelector('.prev');
    let nextBtn = document.querySelector('.next');
  
    let index = 0;
  
    function updateCarousel() {
      track.style.transform = `translateX(-${index * 100}%)`;
    }
  
    if (nextBtn && prevBtn && items.length > 0) {
      nextBtn.addEventListener("click", () => {
        index = (index + 1) % items.length;
        updateCarousel();
      });
  
      prevBtn.addEventListener("click", () => {
        index = (index - 1 + items.length) % items.length;
        updateCarousel();
      });
  
      let autoId = setInterval(() => {
        index = (index + 1) % items.length;
        updateCarousel();
      }, 5000);
  
      carousel.addEventListener("mouseenter", () => clearInterval(autoId));
      carousel.addEventListener("mouseleave", () => {
        clearInterval(autoId);
        autoId = setInterval(() => {
          index = (index + 1) % items.length;
          updateCarousel();
        }, 5000);
      });
    }

  });
  