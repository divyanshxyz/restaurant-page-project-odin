import restaurantImg from './restaurantHero.png';
import "./home.css";
export default function loadHome() {
    // 1. Target the main content wrapper
    const contentDiv = document.querySelector("#content");
    if (!contentDiv) return;
    
    // Clear any previous page elements safely
    contentDiv.innerHTML = "";

    // 2. Create and configure Headline
    const headLine = document.createElement('h1');
    headLine.textContent = "Welcome to The Golden Fork Bistro";
    headLine.classList.add("main-title");

    // 3. Create and configure Subtitle (matching the menu theme)
    const subTitle = document.createElement('p');
    subTitle.textContent = "Fresh. Local. Exceptional.";
    subTitle.classList.add("hero-subtitle");

    // 4. Create and configure Hero Image
    const heroImage = document.createElement('img');
    heroImage.src = restaurantImg;
    heroImage.alt = "A view of the elegant Golden Fork Bistro dining room";
    heroImage.classList.add("hero-image");

    // 5. Create and configure Description
    const description = document.createElement('p');
    description.classList.add("hero-description");
    description.textContent = "At The Golden Fork Bistro, we fuse contemporary culinary artistry with fresh, locally sourced ingredients to create an exceptional dining experience. Every dish—from our signature hand-battered crispy calamari to our prime, perfectly grilled ribeye steak—is meticulously crafted to highlight vibrant, clean flavors. We believe in honest cooking, skipping shortcuts to focus on house-made sauces, artisanal ingredients, and perfect flavor balance. Whether you are here for a casual harvest grain bowl or a celebratory multi-course dinner, we welcome you to pull up a chair and savor an unforgettable meal.";

    // 6. Append all elements to the DOM in order
    contentDiv.appendChild(headLine);
    contentDiv.appendChild(subTitle);
    contentDiv.appendChild(heroImage);
    contentDiv.appendChild(description);
}
