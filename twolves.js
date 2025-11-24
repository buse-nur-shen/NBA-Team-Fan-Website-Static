const carouselButtons = document.querySelectorAll("[data-carousel-button]");


carouselButtons.forEach(button => {
    button.addEventListener("click", () => {
        const offset = button.dataset.carouselButton === "next" ? 1 : -1;
        const slides = button.closest("[data-main-carousel]").querySelector("[data-slides]");
        
        const activeSlide = slides.querySelector("[data-active]");
        let newIndex = [...slides.children].indexOf(activeSlide) + offset;
        if (newIndex < 0) newIndex = slides.children.length - 1;
        if (newIndex >= slides.children.length) newIndex = 0;

        slides.children[newIndex].setAttribute("data-active", "true");
        activeSlide.removeAttribute("data-active");

        const track = slides.closest('.carousel-track-container').querySelector('.carousel-track');
        const slideWidth = slides.children[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${newIndex * slideWidth}px)`;
    });
});

const storeCarouselButtons = document.querySelectorAll("[data-store-button]");

storeCarouselButtons.forEach(button => {
    button.addEventListener("click", () => {
        const offset = button.dataset.storeButton === "next" ? 1 : -1;
        const slides = button.closest("[data-store-carousel]").querySelector("[data-slides]");
        
        const activeSlideStore = slides.querySelector("[store-active]");
        let newIndex = [...slides.children].indexOf(activeSlideStore) + offset;
        if (newIndex < 0) newIndex = slides.children.length - 1;
        if (newIndex >= slides.children.length) newIndex = 0;

        slides.children[newIndex].setAttribute("store-active", "true");
        activeSlideStore.removeAttribute("store-active");

        const track = slides.closest('.store-track-container').querySelector('.store-track');
        const slideWidth = slides.children[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${newIndex * slideWidth}px)`;
    });
});






function validateForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill out all fields");
        return false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return false;
    }


    document.getElementById("comment-form").reset();

    return false; 
}