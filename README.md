# 🏥 CarePulse - Modern Health & Diagnostics Clinic Web Application

> A high-performance, fully responsive medical clinic website crafted with standard **HTML5**, **CSS3 (Vanilla)**, and **JavaScript (ES6+)**. Designed with a deep obsidian black aesthetic, electric cyan-blue gradients, interactive health tools, and instant digital appointment ticketing.

---

## 🌟 Key Features

- **🎨 Modern Dark & Blue Aesthetic**: Built with a sleek dark slate background (`#070a14`), glowing electric cyan-to-blue gradients (`#00f2fe` to `#0066ff`), and glassmorphism UI cards.
- **📱 Smart Hybrid Responsive Layout**: 
  - **Desktop / Laptop (> 768px)**: Clean header navigation with a top-right *Book Appointment* CTA button.
  - **Mobile & Tablet ($\le$ 768px)**: Automatically hides header CTA and activates a **sticky floating bottom booking bar** for seamless thumb interaction.
- **📅 Instant Digital Appointment Pass**: Multi-step booking form generating a printable/viewable **CarePulse Digital Pass** with a unique reference code (`CP-XXXXXX`).
- **🩺 Specialist Doctor Filtering**: Filter doctors by clinical departments (*Cardiology*, *Neurology*, *Pediatrics*, *Orthopedics*).
- **🧮 Interactive Health Utilities**:
  - **BMI Calculator**: Calculates Body Mass Index score with real-time health indicator status.
  - **Daily Hydration Tracker**: Weight & activity-based daily water intake target.
- **🚑 24/7 Emergency Response Strip**: Top bar featuring emergency hotline (`+1 800-555-CARE`) and location directions.
- **💬 Testimonials & Interactive FAQ**: Expandable accordion FAQ items and patient star-rating reviews.

---

## 🛠️ Technology Stack

- **HTML5**: Semantic tags, accessible forms, meta SEO optimization.
- **CSS3**: Vanilla CSS with custom properties (CSS variables), CSS Grid & Flexbox, keyframe animations, glassmorphism `backdrop-filter`.
- **JavaScript**: Pure Vanilla ES6+ for modal handling, ticket generation, form validation, filter logic, and toast notifications.
- **FontAwesome 6**: Scalable vector icons for medical and UI elements.
- **Google Fonts**: *Outfit* & *Plus Jakarta Sans*.

---

## 📁 Repository Structure

```text
├── index.html         # Main web page layout and semantic structure
├── styles.css         # Complete CSS design system, gradients, and media queries
├── app.js             # Interactive JavaScript logic & calculators
├── images/            # Clinic logos, doctor portraits, and facility visuals
│   ├── logo.png
│   ├── hero.png
│   ├── doctor_cardiology.png
│   ├── doctor_neurology.png
│   ├── doctor_pediatrics.png
│   └── facility_lab.png
└── README.md          # Project documentation
```

---

## 🚀 Quick Start / How to Run

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-username/carepulse-clinic-website.git
   cd carepulse-clinic-website
   ```

2. **Run Locally**:
   - Simply double-click `index.html` to open it in any web browser.
   - Or serve with a local server (e.g. VS Code Live Server or Python):
     ```bash
     python -m http.server 8080
     ```
   - Open `http://localhost:8080/` in your browser.

---

## 📄 License

Distributed under the **MIT License**. Free to use for personal and commercial projects.
