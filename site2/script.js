```javascript
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', mainNav.classList.contains('active'));
        });

        // Close menu when a nav link is clicked
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // Dynamic copyright year
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});
```

To place these files into a GitHub Pages repository:

1.  **Create a Repository:** Go to GitHub, create a new public repository (e.g., `lilly-library-site2`).
2.  **Create the Subfolder:** In your local project directory, create a folder named `site2`.
3.  **Add Files:** Place `index.html`, `styles.css`, and `script.js` inside the `site2` folder.
4.  **Commit and Push:** Add these files to your Git repository, commit them, and push them to the `main` branch of your GitHub repository.
5.  **Configure GitHub Pages:**
    *   Go to your repository on GitHub.
    *   Click on "Settings".
    *   In the left sidebar, click "Pages".
    *   Under "Build and deployment", select "Deploy from a branch".
    *   For "Branch", choose `main` (or your primary branch) and select `/site2` for the folder.
    *   Click "Save".
6.  GitHub Pages will then build and deploy your site. The URL will typically be `YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/site2/`.