# Muhammed Rinshad P | Portfolio

A personal portfolio showcasing my skills, experience, and projects in machine learning, data analytics, mobile development, and full-stack web development.

Built with HTML, CSS, and vanilla JavaScript, with a orange, peach, and cream design and responsive layouts for desktop, tablet, and mobile.

## Features

- Orange, peach, and cream theme with responsive navigation.
- Filterable project cards with detailed project popups.
- Transparent, horizontally scrolling tool logos.
- Resume preview that closes with an outside tap, Escape, or the close button.
- Resume PDF download in the contact section.
- Standalone resume page as a fallback.
- Keyboard-friendly controls and reduced-motion support.
- Email, phone, GitHub, and LinkedIn links.

## Featured projects

| Project | Overview | Technologies |
| --- | --- | --- |
| Retail Inventory Demand Prediction | Retail data analysis and demand prediction using Random Forest regression, with an R² score of 0.71. | Python, Pandas, NumPy, Scikit-learn |
| Roads To Go | Mobile application developed during a Flutter internship. | Flutter, Dart, Firebase |
| E-Commerce Web Application | Full-stack e-commerce project. | MongoDB, Express.js, React, Node.js |

Project cards feature screenshots of StockWise, the e-commerce website, and Roads To Go.

## Run locally

1. Clone this repository or download and extract the ZIP.
2. Open `index.html` in a modern browser.
3. Keep the files and the `assets` folder together.

No package installation or build step is required.

```bash
git clone https://github.com/Rinshad007/Rinshad-portfolio.git
cd Rinshad-portfolio
```

## Deploy to Vercel

Import this GitHub repository into Vercel and use these settings:

| Setting | Value |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Repository root |
| Build Command | Override enabled, left empty |
| Output Directory | `.` |
| Environment Variables | None required |

Click **Deploy**. Keep `index.html` at the repository root and include the `assets` folder.

## Project structure

```text
Rinshad-portfolio/
├── index.html
├── styles.css
├── app.js
├── resume.html
├── resume.css
├── Muhammed_Rinshad_P_Resume.pdf
├── assets/
│   └── tool-logos/
└── README.md
```

## Customize

- **Content:** edit `index.html` for the introduction, skills, experience, and contact details.
- **Appearance:** edit `styles.css` for colors, spacing, and responsive layouts.
- **Interactions:** edit `app.js` for project details, filters, dialogs, and logo scrolling.
- **Resume:** update the popup content in `index.html` and the standalone `resume.html`; use `resume.css` for the standalone page styling.
- **PDF download:** replace the PDF and update the download links in both HTML files if they contain an embedded PDF data URL.

The website is static. Contact links open the visitor's email or phone app; no contact-form backend is included.

## Connect

- [GitHub](https://github.com/Rinshad007)
- [LinkedIn](https://www.linkedin.com/in/muhammad-rinshad-p-a08498351)
- [Email](mailto:rinshadmuhammed044@gmail.com)

## Credits

Tool logos are provided by [Devicon](https://github.com/devicons/devicon). Logo license and source details are included in `assets/tool-logos/`.
