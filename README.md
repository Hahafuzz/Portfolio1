# Adil Shukoor — BCA Student Portfolio

A responsive personal portfolio built with **HTML5, CSS3 and vanilla JavaScript**. No frontend framework or JavaScript library is required.

## Folder structure

```text
adil_bca_portfolio/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

The project has exactly three website source files. Google Fonts are loaded from the web; the site still works without them by falling back to system fonts.

## Run in VS Code

1. Download and extract `adil_bca_portfolio.zip`.
2. Open Visual Studio Code.
3. Choose **File → Open Folder** and select the extracted `adil_bca_portfolio` folder.
4. Open `index.html`.
5. Right-click the editor and choose **Open with Live Server** if you have the Live Server extension, or open `index.html` directly in your browser.
6. Edit the files, save, and refresh the browser.

No build step, package installation, or terminal command is needed.

## Personalise the website

### 1. Personal information
- In `index.html`, update the hero introduction, college, education timeline, location and email.
- Replace `YOUR-USERNAME`, `YOUR-PROFILE` and `YOUR.EMAIL@example.com` with your real GitHub, LinkedIn and email details.
- The hero photo is currently an initials placeholder. To use your own photo, replace the `.avatar-placeholder` element in `index.html` with an image, for example:
  `<img src="images/adil.jpg" alt="Portrait of Adil Shukoor">`
  Then add the image file and style it in `css/style.css`.

### 2. Resume
The resume button currently explains what to do. Add your own PDF (for example `resume.pdf`) in the project folder, then change the button in `index.html` to:
`<a class="btn btn-outline" href="resume.pdf" download>Download resume <span>↓</span></a>`
Remove the `resumeButton` alert handler from `js/script.js` after doing this.

### 3. Skills
Edit the tags inside each `.skill-card` in `index.html`. Delete any technology you have not started learning. Keep the wording honest: use labels such as “learning” or “exploring” where appropriate.

### 4. Achievements
The six achievement cards are **category examples only**, not claims that you earned awards or completed activities. Replace their titles, descriptions, date text and proof placeholders with real achievements. Add a certificate or evidence image and a working verification link where available. Do not present a planned activity as completed.

### 5. Projects
Each project card is a starter idea. Change the project title, description and technology tags to match what you actually built. Replace each `href="#"` in `.project-links` with the real GitHub repository and deployed demo URL. Remove project ideas you have not built, or label them clearly as planned/in progress.

### 6. Certificates and activities
Replace the sample certificate titles and issuing organisations with genuine information. Update the `data-title`, `data-issuer` and `data-date` attributes on each certificate preview button. Add real certificate images or verification links if you have them. Update the activities timeline with event names, dates and your actual role.

### 7. Theme
The main colours are CSS variables at the top of `css/style.css`:
- Navy: `--navy: #222D52`
- Warm sand: `--sand: #D2B68A`
- Orange accent: `--orange: #FF7A30`
- Secondary accent: `--orange-soft: #F4A261`

## Contact form limitation

The form checks required fields and email format in the browser. It does **not** send, store or email messages. To receive submissions, connect a backend or a trusted form-handling service and update the form code accordingly.

## GitHub publishing

After creating a GitHub repository, open the VS Code terminal in this folder and run:

```bash
git init
git add .
git commit -m "Add personal portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. The repository URL must point to a repository you have created.

## Included interactions

- Responsive hamburger navigation
- Smooth section navigation and active section highlighting
- Scroll reveal animations
- Hero typing animation
- Dark/light theme toggle
- Back-to-top button
- Certificate detail modal
- Project placeholder link messages
- Contact form validation (front-end only)
