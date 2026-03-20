```javascript
document.addEventListener('DOMContentLoaded', () => {
    // Dynamic copyright year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Mobile navigation toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.getElementById('primary-navigation');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.querySelector('.hamburger').classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', navLinks.classList.contains('active'));
        });

        // Close nav when a link is clicked (for smoother mobile UX)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.querySelector('.hamburger').classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Basic smooth scrolling for anchor links (if browser doesn't support scroll-behavior)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
```

To place these files into a GitHub Pages repository:

1.  Create a new folder named `site3` in the root of your GitHub repository.
2.  Inside the `site3` folder, create three files: `index.html`, `styles.css`, and `script.js`.
3.  Copy the content provided above for `site3/index.html` into your `site3/index.html` file.
4.  Copy the content provided above for `site3/styles.css` into your `site3/styles.css` file.
5.  Copy the content provided above for `site3/script.js` into your `site3/script.js` file.
6.  Commit these files to your repository.
7.  Configure your GitHub Pages settings to serve from the `main` (or `master`) branch, specifying the `/site3` folder as the source.

Once deployed, your website will be accessible at `yourusername.github.io/yourrepositoryname/site3/`.