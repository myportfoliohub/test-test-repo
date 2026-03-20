```javascript
document.addEventListener('DOMContentLoaded', () => {
    // Dynamically update the copyright year in the footer
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = document.querySelector('.site-header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Basic form submission feedback (for static site, just prevents default and logs)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! This is a static demo, so your message has not been sent.');
            // In a real application, you would send this data to a backend server or a service like Formspree.
            console.log('Form Submitted (static demo):', {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                reason: document.getElementById('reason').value,
                message: document.getElementById('message').value
            });
            contactForm.reset();
        });
    }
});
```

To place these files into a GitHub Pages repository:

1.  **Create a Repository:** On GitHub, create a new public repository (e.g., `lilly-library-site1`).
2.  **Create a Subfolder:** Clone the repository to your local machine. Inside the root of this local repository, create a new folder named `site1`.
3.  **Add Files:** Place `index.html`, `styles.css`, and `script.js` directly into the `site1` folder.
4.  **Commit and Push:** Add these files to your Git repository, commit them, and push them to GitHub.
5.  **Configure GitHub Pages:**
    *   Go to your repository on GitHub.
    *   Click on "Settings" (usually near the top right).
    *   In the left sidebar, click "Pages."
    *   Under "Build and deployment," choose "Deploy from a branch."
    *   Select your main branch (e.g., `main` or `master`) and choose `/site1` as the folder.
    *   Click "Save."

GitHub Pages will then build and deploy your site. It might take a few minutes for the site to become live. Your website will be accessible at `https://[YOUR_USERNAME].github.io/lilly-library-site1/site1/`.