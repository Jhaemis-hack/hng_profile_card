# Profile Card — HNG13 Frontend Task

A **responsive profile card** built with **HTML, CSS, and JavaScript**, designed following modern UI standards and accessibility best practices.  
The card displays a developer’s basic information, hobbies, dislikes, social media links, and a live date-time section that updates every second (showing both readable time and milliseconds).

![Screenshot](./Screenshot%202025-10-19%20144330.png)

---

## Features
- **Profile Display** — shows avatar, name, and professional role.  
- **Modern Glassmorphism Design** — smooth gradients, rounded corners, and soft shadows.  
- **Hobbies & Dislikes Section** — neatly arranged in responsive columns.  
- **Social Links Row** — includes GitHub, LinkedIn, Figma, Telegram, and Dribbble icons.  
-  **Live Time Section** — dynamically updates every second, showing both formatted time and milliseconds.  
- **Fully Responsive** — adapts gracefully to mobile and desktop screens.  
- **Accessible Markup** — includes ARIA labels and semantic tags for screen readers.

---

## Folder Structure

```
profile-card/
│
├── index.html          # Main HTML file
├── main.css            # Styling (layout, colors, responsiveness)
├── index.js            # JavaScript logic (real-time clock)
├── Screenshot 2025-10-19 144330.png  # UI reference image
└── README.md           # Documentation
```

---

## Technologies Used

- **HTML5** — semantic structure  
- **CSS3** — gradient background, flexbox/grid responsiveness, animations  
- **JavaScript (ES6)** — real-time clock update logic  
- **Simple Icons CDN** — lightweight vector social icons  

---

## Getting Started Locally

Follow these steps to run the project locally on your system:

### 1. Clone the Repository
If this project is hosted on GitHub:
```bash
git clone https://github.com/<your-username>/profile-card.git
cd profile-card
```
If not, simply download the folder and extract it.

### 2. Open in Your Code Editor
Use **VS Code** or any preferred editor.

### 3. Run Locally
No build process required — it’s a pure HTML/CSS/JS project.

**Option 1 — Open Directly**
- Double-click `index.html`  
  or  
- Right-click → “Open with Live Server” (if using VS Code extension)

**Option 2 — Run Simple Local Server (optional)**
If you want to use a lightweight local server:
```bash
# Python 3
python -m http.server 8080
```
Then open your browser and visit:
```
http://localhost:8080
```

---

## Code Overview

### **HTML**
Defines the structure of the card:
- `<header>` for profile info  
- `<section>` for bio, hobbies, dislikes, and socials  
- `<footer>` for live time display  

### **CSS**
Implements:
- Gradient background matching the provided mock  
- Glass-style card with rounded corners  
- Flexbox and CSS Grid for layout control  
- Hover effects for interactivity  
- Responsive media queries

### **JavaScript**
- Function updates the current time every second  
- Displays both human-readable and millisecond timestamps  
- Uses `setInterval()` and `Date()` for real-time refresh  

---

## Testing & Verification
Each major section has `data-testid` attributes to support automated testing and DOM verification (useful for HNG test scripts):
- `test-user-avatar`  
- `test-user-name`  
- `test-user-stack`  
- `test-user-bio`  
- `test-user-hobbies`  
- `test-user-dislikes`  
- `test-user-social-links`

---

## Deployment

This app can be easily hosted on:
- **GitHub Pages**
  - Push your code to a public repo  
  - Go to *Settings → Pages → Deploy from branch → main*  
  - Your project will be live in seconds  
- **Netlify / Vercel**
  - Drag and drop the folder into their dashboard

---

##  Author

**James Kehinde**  
Frontend Developer — passionate about clean design, reusable components, and performance-first user interfaces.  

> Built for **HNG13 Frontend Internship**  
> Task: _Profile Card Design Implementation_

---

## License

This project is open-sourced under the **MIT License**.  
You are free to use, modify, and distribute with attribution.

---

## Future Improvements (Optional)
- Add **Dark/Light mode toggle**  
- Include **animation transitions** for hobbies/dislikes  
- Integrate with an API for live user data  
- Add **downloadable vCard** option  
