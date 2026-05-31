import "./contact.css";
export default function loadContact() {
    const contentDiv = document.querySelector("#content");
    if (!contentDiv) return;

    // Clear previous page content
    contentDiv.innerHTML = "";

    // Insert clean, simple layout structure
    contentDiv.innerHTML = `
        <h1 class="main-title">Contact Us</h1>
        <p class="hero-subtitle">The Golden Fork Bistro</p>
        
        <div class="contact-box">
            <h3>Our Details</h3>
            <p><strong>Address:</strong> 123 Culinary Ave, NY 10001</p>
            <p><strong>Phone:</strong> (555) 867-5309</p>
            <p><strong>Hours:</strong> Tue - Sun | 10:00 AM - 10:00 PM</p>
        </div>

        <form class="simple-form">
            <h3>Send a Message</h3>
            <input type="text" placeholder="Your Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea placeholder="Your Message" rows="4" required></textarea>
            <button type="submit">Send</button>
        </form>
    `;
    contentDiv.querySelector("form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Message sent!");
        e.target.reset();
    });
};