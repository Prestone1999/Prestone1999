//Read more button
document.addEventListener("DOMContentLoaded",() => {
 const btn = document.getElementById("readMoreBtn");
 const content = document.getElementById("moreContent");

btn.addEventListener("click", () => {
   content.classList.toggle("show");
   btn.innerText = content.classList.contains("show")? "Read less" : "Read more";
});
});

// Search functionality
document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("search-input");
    const cards = document.querySelectorAll(".card");

    function filterCards(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        
        cards.forEach(card => {
            const title = card.querySelector(".card-title");
            if (title) {
                const titleText = title.textContent.toLowerCase();
                if (titleText.includes(term) || term === "") {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            }
        });
    }

    // Handle form submission
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        filterCards(searchInput.value);
    });

    // Handle live search as user types
    searchInput.addEventListener("input", () => {
        filterCards(searchInput.value);
    });
});

//aray of pages in order
document.addEventListener('DOMContentLoaded',()=>{
const pages = ['novel.html', 'business.html', 'health.html', 'education.html'];
const currentPage = window.location.pathname.split('/').pop();
const currentIndex = pages.indexOf(currentPage);

const prevItem = document.getElementById('prev-item');
const prevLink = document.getElementById('prev-link');
const nextLink = document.getElementById('next-link');
const pageNumbersContainer =document.getElementById('page-numbers');

if(prevLink){
if(currentIndex > 0){
   prevLink.href = pages[currentIndex - 1];
   prevItem.classList.remove('disabled');
}else{
   prevLink.removeAttribute('href');
   prevItem.classList.add('disabled');
}
}
if(nextLink){
if(currentIndex < pages.length - 1) {
   nextLink.href = pages [currentIndex + 1];
}else{
   nextLink.removeAttribute('href');
   nextLink.parentElement.classList.add('disabled');
}
}

});

