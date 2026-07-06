var imageArray = [
    { src: "https://static.vecteezy.com/system/resources/thumbnails/067/391/282/small/clear-vehicle-outline-in-naturegraphy-photo.jpg", name: "Sedan" },
    { src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200", name: "Porsche 911" },
    { src: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200", name: "BMW M4" },
    { src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200", name: "Ford Mustang" }
];

var i = 0;
var galleryImage = document.getElementById("Image");
var carNameDiv = document.getElementById("CarName");
var nextButton = document.getElementById("NextBtn");
var prevButton = document.getElementById("PreviousBtn");

carNameDiv.innerText = imageArray[i].name;

// Function to pick a random slide direction and animate
function triggerRandomAnimation() {
    const directions = ['slide-left', 'slide-right', 'slide-top', 'slide-bottom'];
    const randomClass = directions[Math.floor(Math.random() * directions.length)];
    
    // Remove old animation classes to reset it
    galleryImage.className = ''; 
    
    // Trigger reflow to restart CSS animation smoothly
    void galleryImage.offsetWidth; 
    
    // Add the new random animation class
    galleryImage.classList.add(randomClass);
}

function Nextbtn() {
    if (i < imageArray.length - 1) {
        i = i + 1;
        galleryImage.src = imageArray[i].src;
        carNameDiv.innerText = imageArray[i].name;
        triggerRandomAnimation(); // Run animation
    }
    if (i == imageArray.length - 1) { nextButton.style.display = "none"; }
    prevButton.style.display = "inline";
}

function Previousbtn() {
    if (i > 0) {
        i = i - 1;
        galleryImage.src = imageArray[i].src;
        carNameDiv.innerText = imageArray[i].name;
        triggerRandomAnimation(); // Run animation
    }
    if (i == 0) { prevButton.style.display = "none"; }
    nextButton.style.display = "inline";
}