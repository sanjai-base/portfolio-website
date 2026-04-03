# SANJAI B — PERSONAL PORTFOLIO WEBSITE GENERATION PROMPT
### Format: Task/Instruction | Context | Reasoning/Process | Constraints | Example/Limits | Output Format

---

## ✅ CONFIRMED SECTION ORDER (Top to Bottom)
1. HERO — Name + Title
2. ABOUT ME
3. EDUCATION
4. EXPERIENCE (Internships)
5. PROJECTS (Dynamic Hover Cards)
6. SKILLS
7. CERTIFICATIONS
8. ACADEMIC ACHIEVEMENTS
9. RESUME DOWNLOAD
10. CONTACT

---

---

# 📌 SECTION 1 — TASK / INSTRUCTION

Build a **complete, single-page personal portfolio website** for **Sanjai B**, a final-year B.Tech student in Artificial Intelligence and Data Science targeting fresher Java Full Stack Developer roles in Chennai and Bengaluru.

The website must:
- Be built in **pure HTML5, CSS3, and Vanilla JavaScript** (no frameworks needed — must be self-contained in one HTML file or max 3 files: index.html, style.css, script.js)
- Be **fully responsive** — desktop, tablet, and mobile
- **Exactly replicate** the dark luxury aesthetic of the "Gilber" reference portfolio
- Include **zero photos or avatars** of the person anywhere on the site
- Have **smooth scroll navigation**, animated section entrances, and dynamic hover interactions
- Be **recruiter-ready and ATS-impression optimized** for visual presentation

The website generator AI must treat this prompt as a **100x deep-dive instruction** — every section, every word, every color, every animation, every pixel must be crafted with maximum attention to detail. No generic filler content. No placeholder text. All real data is provided below.

---

---

# 📌 SECTION 2 — CONTEXT

## 2.1 — Personal Information
| Field | Value |
|---|---|
| Full Name | Sanjai B |
| Email | sanjaib0522@gmail.com |
| Phone | +91 7904074396 |
| LinkedIn | linkedin.com/in/sanjaib2207 |
| Location | Chennai, Tamil Nadu |
| GitHub | (add your GitHub URL here before giving to developer) |

---

## 2.2 — Design Reference (Gilber Portfolio — Exact Style Rules)

### Color Palette
| Element | Color Code |
|---|---|
| Background (ALL sections) | `#111111` (near-black) |
| Primary Text | `#FFFFFF` (white) |
| Section Subtitle / Small text | `#AAAAAA` (light grey) |
| Red Accent (dots, CTA, highlights) | `#E63221` |
| Card Background (Projects) | `rgba(255,255,255,0.04)` — semi-transparent glass |
| Card Border | `rgba(255,255,255,0.08)` |
| Card Hover Background | `rgba(255,255,255,0.09)` |
| Navbar Background | `rgba(17,17,17,0.95)` with `backdrop-filter: blur(10px)` |

### Typography
| Usage | Font | Size | Weight |
|---|---|---|---|
| Hero Name | Inter / Poppins Bold | 80px desktop / 42px mobile | 800 |
| Section Headings | Inter / Poppins | 48px desktop / 30px mobile | 700 |
| Body / Description | Inter | 16px | 400 |
| Nav Links | Inter | 13px | 500 |
| Card Title | Inter | 20px | 600 |
| Red Period Accent | Same as heading | Same size | 800 |

### Signature Design Elements
- **Red dot after every major heading:** e.g., `About Me<span style="color:#E63221">.</span>`
- **Fixed sticky navbar** — blurred dark background, name left, nav links center, active = red
- **Fixed left sidebar** — LinkedIn / GitHub / Email icons stacked vertically, small (20px), white, hover = red
- **Fixed right sidebar** — thin 3px red vertical line that grows from top to bottom as user scrolls (scroll progress indicator)
- **Section entrance animations** — elements fade up with `opacity: 0 → 1` + `translateY(30px → 0)` using `IntersectionObserver`
- **Full-viewport sections** — each section `min-height: 100vh`, centered content
- **Footer** — `© Sanjai B. 2026` centered, small grey text

---

## 2.3 — About Me Section Content

**Section Heading:** `About Me.`

**Body Text (use this exact upgraded professional paragraph):**

> "I am a passionate and performance-driven Software Developer with a strong foundation in Artificial Intelligence, Data Science, and Full Stack Java Development. Currently pursuing B.Tech in AI & Data Science at St. Joseph College of Engineering, Chennai (Batch 2026) with a CGPA of 8.49. I specialize in backend engineering — designing scalable REST APIs, microservices architectures, and AI-integrated backend systems using Java, Spring Boot, and Python. I thrive at the intersection of intelligent systems and enterprise software, writing clean, efficient, and production-ready code that solves real-world problems. Beyond technology, I am a proven communicator, a dynamic public speaker, and a natural leader — qualities that amplify my impact as an engineer and teammate. I am actively seeking high-impact fresher roles as a Java Developer or Full Stack Developer in Chennai and Bengaluru."

**Two highlight stat boxes (display side by side below paragraph):**
- Box 1: `5+` — *Internships & Training Programs*
- Box 2: `5+` — *Real-World Projects Built*

---

## 2.4 — Education Section Content

**Section Heading:** `Education.`

Display as a **vertical timeline** (line on left, dots at each entry, content on right).

| Institution | Qualification | Score | Year |
|---|---|---|---|
| St. Joseph College of Engineering, Chennai | B.Tech — Artificial Intelligence & Data Science | CGPA: 8.49 | 2022 – 2026 |
| Nirmala Metric Hr. Sec. School | HSC (Class XII) | 75% | 2021 – 2022 |
| Nirmala Metric Hr. Sec. School | SSLC (Class X) | 75% | 2019 – 2020 |

Each entry: Institution name in white bold, qualification in grey, score in red, year in small grey.

---

## 2.5 — Experience Section Content

**Section Heading:** `Experience.`

Display as **horizontal scrollable cards OR vertical stacked timeline** — each card has:
- Company name (white bold)
- Role (red, small caps)
- Duration + Location (grey)
- Bullet description (white, normal weight)

### Entry 1 — QSpiders (Current)
- **Company:** QSpiders
- **Role:** Java Full Stack Trainee
- **Duration:** January 2026 — Present | Chennai
- **Description:** Undergoing intensive Java Full Stack training covering Core Java, Advanced Java (JDBC, Servlets, JSP), Manual Testing, and Automation Testing with Selenium. Gained hands-on experience in test case design, bug reporting, SDLC management, and applying best practices across enterprise software development workflows.

### Entry 2 — Arttifai Tech
- **Company:** Arttifai Tech
- **Role:** Python Developer Intern
- **Duration:** June 2025 – July 2025 | Chennai
- **Description:** Developed Python applications and backend logic while strengthening problem-solving skills through real-world software development tasks. Executed debugging activities and contributed to live development workflows.

### Entry 3 — Centre for Apple Technologies, Rajalakshmi Institute of Technology
- **Company:** Centre for Apple Technologies, RIT
- **Role:** AI Intern
- **Duration:** July 2024 | Chennai
- **Description:** Developed Docsify — an NLP-based intelligent document summarization system with backend processing and REST API integration. Maintained technical documentation and communicated project status across all SDLC phases. Applied best practices in API testing, system validation, and SOPs for backend development.

### Entry 4 — CreatiVerse
- **Company:** CreatiVerse
- **Role:** Data Analytics Intern
- **Duration:** August 2024 – September 2024 | Chennai
- **Description:** Executed Python-based data processing and analytics projects using Pandas, NumPy, and Matplotlib. Applied mathematics and statistics to generate actionable insights from structured datasets and communicated findings to the team.

---

## 2.6 — Projects Section Content

**Section Heading:** `Projects.`

### ⚡ CRITICAL PROJECT SECTION INTERACTION DESIGN:
- Display all 5 projects as **transparent glass-morphism cards** in a grid (2 columns desktop, 1 column mobile)
- Each card default state: shows only the **Project Title** (large, white, bold) + a subtle **tech stack tag row** at the bottom
- On **hover / cursor approach**: card smoothly **scales up** (`transform: scale(1.04)`), background becomes slightly more opaque, and the full **project description slides up** from the bottom with a smooth `max-height` or `translateY` animation
- Card border: `1px solid rgba(255,255,255,0.08)` — glows to `rgba(226,50,33,0.4)` (red glow) on hover
- Each card has a small red number `01`, `02`, etc. in the top-right corner
- Tech tags are small pill-shaped badges in dark with white text

### Project 1 — AI-Powered Women Harassment Detection System
- **Display Title:** AI-Powered Harassment Detection System
- **Number:** 01
- **Tech Stack Tags:** Python | OpenCV | TensorFlow | CNN | YOLO | Deep Learning
- **Hover Description:** Built an AI-powered CCTV monitoring system using Python, OpenCV, TensorFlow, and deep learning models (CNN/YOLO) to detect harassment and violent behavior in real time. Implemented video frame processing, activity detection algorithms, and automated SOS alerts with GPS location sharing for faster emergency response. Applied mathematics and statistics for model tuning and coordinated real-time performance monitoring.

### Project 2 — Microservices-Based Online Learning Platform
- **Display Title:** Microservices Online Learning Platform
- **Number:** 02
- **Tech Stack Tags:** Java | Spring Boot | Spring Cloud | JWT | API Gateway | Eureka
- **Hover Description:** Developed a production-grade microservices-based online learning platform using Java Spring Boot and Spring Cloud. Architected services for authentication, user management, course management, and enrollment. Implemented JWT authentication, API Gateway routing, Eureka service discovery, software testing & validation, and full technical documentation across the entire SDLC.

### Project 3 — Full-Stack User Management System
- **Display Title:** Full-Stack User Management System
- **Number:** 03
- **Tech Stack Tags:** Spring Boot | Angular | PostgreSQL | REST API | Postman
- **Hover Description:** Developed, tested, and debugged a complete full-stack User Management System using Spring Boot (backend), Angular (frontend), and PostgreSQL (database). Executed RESTful API CRUD operations, performed Postman API testing, maintained technical documentation, and applied best practices and SOPs for backend business logic implementation.

### Project 4 — Docsify — AI Document Summarization Platform
- **Display Title:** Docsify — AI Document Summarizer
- **Number:** 04
- **Tech Stack Tags:** NLP | React | Flask | GPT Models | Python
- **Hover Description:** Built an AI-driven intelligent web platform for document summarization and visual explanation using Natural Language Processing, React (frontend), Flask APIs (backend), and GPT models. Designed to simplify complex technical and academic content into structured, easy-to-understand summaries with visual context — bridging the gap between raw documents and human comprehension.

### Project 5 — Jarvis AI Bot — Intelligent Voice Assistant
- **Display Title:** Jarvis AI Bot — Voice Assistant
- **Number:** 05
- **Tech Stack Tags:** Python | Speech Recognition | pyttsx3 | NLP | Automation
- **Hover Description:** Developed 'Jarvis AI Bot' — a Python-powered intelligent virtual voice assistant using Speech Recognition, pyttsx3 (text-to-speech), and NLP libraries. Engineered to automate desktop operations and web tasks through natural voice commands, demonstrating applied AI, automation capabilities, and human-computer interaction design.

---

## 2.7 — Skills Section Content

**Section Heading:** `Skills.`

Display as **grouped skill blocks** — each group has a label and skill pills/bars.

### Group 1 — Programming Languages
`Java` `Python` `SQL` `Prompt Engineering`

### Group 2 — Backend Development
`Spring Framework` `Spring Boot` `REST API Development` `Microservices Architecture` `JWT Authentication` `API Gateway`

### Group 3 — Database & API Tools
`PostgreSQL` `Oracle SQL` `Postman` `API Testing`

### Group 4 — Developer Tools
`Git` `GitHub` `VS Code` `Power BI`

### Group 5 — Testing & SDLC
`Manual Testing` `Automation Testing (Selenium)` `Software Testing & Validation` `Bug Fixing & Debugging` `SDLC Management` `Test Case Design` `Technical Documentation` `SOP Implementation`

### Group 6 — Core Strengths
`OOP` `Data Structures & Algorithms` `DBMS` `Problem Solving` `Public Speaking` `Team Collaboration` `Cross-functional Communication`

**Visual style:** Each skill pill is a small rounded rectangle — dark background `rgba(255,255,255,0.06)`, white text, `1px solid rgba(255,255,255,0.1)` border. On hover: border turns red `#E63221`, background lightens slightly.

---

## 2.8 — Certifications Section Content

**Section Heading:** `Certifications.`

Display as **3 horizontal cards** side by side (stack on mobile).

Each card: Issuing org name bold white, cert title in grey below, a small red badge icon top right.

| Issuing Organization | Certification Title |
|---|---|
| CreatiVerse | Data Analytics in Python |
| LinkedIn Learning | Master Class: Artificial Intelligence Tools |
| Arttifai Tech | Python Programming |

---

## 2.9 — Academic Achievements Section Content

**Section Heading:** `Achievements.`

Display as **2 large achievement cards** stacked vertically — each card has a large red quote mark or trophy icon, bold headline, and detail paragraph.

### Achievement 1 — Zephyr Symposium 2024
- **Headline:** 🏆 First Place — Zephyr Symposium 2024, Madha Engineering College
- **Detail:** Spearheaded an award-winning AI and ML research project at Zephyr Symposium 2024, engineering an innovative **voice and image recognition-powered intelligent calculator** that redefined human-computer interaction using cutting-edge artificial intelligence. Pioneered the design and development of a multimodal calculator integrating voice recognition and computer vision algorithms — demonstrating advanced applied machine learning capabilities. Presented to a panel of industry experts, showcasing deep technical expertise in ML model integration, NLP, and image recognition. Secured **First Place recognition and a cash prize of ₹2,000** in a competitive academic environment.
- **Tags:** `AI/ML` `Computer Vision` `NLP` `First Place` `₹2,000 Prize`

### Achievement 2 — Master of Ceremonies
- **Headline:** 🎤 Master of Ceremonies — 15+ Events | Best MC Award 2K25
- **Detail:** Commanded the stage as Master of Ceremonies for **15+ collegiate events** and served as the official MC for a **prestigious corporate IT company event** — consistently delivering high-energy, confident, and articulate performances that captivated large audiences. Demonstrated exceptional stage presence, spontaneous crowd engagement, and seamless event coordination across technical fests, cultural programs, and professional gatherings throughout 4 years of engineering. Received the **Best MC Award at the Cultural Event 2K25**, establishing a proven track record as a compelling and dynamic public speaker.
- **Tags:** `Public Speaking` `Leadership` `Best MC Award` `Corporate Event` `15+ Events`

---

## 2.10 — Resume Download Section Content

**Section Heading:** `Download Resume.`

**Layout:** Full-width centered section with the following:
- Subtext: *"Available for fresher roles in Java Development, Full Stack Development, and Software Engineering across Chennai and Bengaluru."*
- One large red CTA button: `⬇ Download My Resume` — clicking this downloads Sanjai's resume PDF
- Button style: `background: #E63221`, white bold text, padding `16px 48px`, `border-radius: 2px`, hover: slightly brighter red + subtle scale

---

## 2.11 — Contact Section Content

**Section Heading:** `Contact.`

**Layout:** Two-column split (like Gilber) — left side: contact details, right side: tagline + contact form

**Left Column:**
- Tagline: *"Let's connect — open to opportunities, collaborations, and conversations."*
- 📧 Email: `sanjaib0522@gmail.com`
- 📞 Phone: `+91 7904074396`
- 🔗 LinkedIn: `linkedin.com/in/sanjaib2207`
- 📍 Location: `Chennai, Tamil Nadu`

**Right Column — Contact Form:**
- Input: Name
- Input: Email
- Input: Subject
- Textarea: Message
- Red submit button: `SEND MESSAGE`

---

---

# 📌 SECTION 3 — REASONING / PROCESS

## 3.1 — Page Architecture
- Single HTML page with `id`-based anchor sections
- Navbar links use `scroll-behavior: smooth` and `href="#section-id"`
- JavaScript `IntersectionObserver` triggers `.visible` class on each section when it enters viewport
- CSS transitions: `opacity 0.7s ease, transform 0.7s ease` on `.visible`

## 3.2 — Navbar Logic
```
[Sanjai B]    [About] [Education] [Experience] [Projects] [Skills] [Certifications] [Achievements] [Contact]    [LinkedIn ↗]
```
- On scroll past 80px: navbar gets `box-shadow: 0 2px 20px rgba(0,0,0,0.5)`
- Active section link turns `color: #E63221`
- Mobile: hamburger icon collapses to dropdown menu
- Logo "Sanjai B" on left — clicking scrolls to top

## 3.3 — Hero Section Logic
```
[Full black screen]

        Sanjai B.        ← 80px, white bold, period in #E63221
   Java Full Stack Developer   ← 22px, grey, letter-spaced
"Building intelligent systems. Writing clean code. Solving real problems."  ← italic, grey
        [↓ scroll indicator arrow, bouncing]
```
- Entrance animation: name fades in from `translateY(-20px)`, subtitle follows 200ms later, tagline 400ms later
- Scroll arrow: bouncing CSS animation, clicking scrolls to About section

## 3.4 — Projects Card Hover Logic
```css
/* DEFAULT STATE */
.project-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 40px;
  border-radius: 4px;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  cursor: pointer;
}

.project-card .description {
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-height 0.5s ease, opacity 0.4s ease;
}

/* HOVER STATE */
.project-card:hover {
  transform: scale(1.04);
  background: rgba(255,255,255,0.09);
  border-color: rgba(226,50,33,0.5);
  box-shadow: 0 8px 40px rgba(226,50,33,0.15);
}

.project-card:hover .description {
  max-height: 300px;
  opacity: 1;
}
```

## 3.5 — Scroll Progress Bar
```javascript
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.getElementById('scroll-progress').style.height = progress + '%';
});
```
Right sidebar: `position: fixed; right: 0; top: 0; width: 3px; height: 100vh; background: #222;`
Inner fill div: `background: #E63221; height: 0%; transition: height 0.1s`

## 3.6 — Left Sidebar Social Icons
```
position: fixed; left: 20px; top: 50%; transform: translateY(-50%);
display: flex; flex-direction: column; gap: 20px;
Icons: LinkedIn, GitHub, Email — SVG 20px white, hover color: #E63221
```

---

---

# 📌 SECTION 4 — CONSTRAINTS

1. **NO photos, avatars, or illustrations of any person** anywhere on the site
2. **NO stock images** — the site is 100% typography, color, and CSS-based
3. **NO Bootstrap** — custom CSS only (Tailwind is acceptable if developer prefers)
4. **All content must be real** — use exactly the data provided. Zero placeholder/lorem ipsum text
5. **Font:** Import `Inter` from Google Fonts as primary font throughout
6. **Background must be `#111111` in every section** — no white or light sections anywhere
7. **Red accent `#E63221` must appear only on:** period dots, active nav link, CTA buttons, card hover borders, scroll bar, icon hover, section number labels
8. **Project cards must be semi-transparent glassmorphism** — not solid blocks
9. **Resume download must trigger actual file download** — use `<a href="resume.pdf" download>` tag
10. **Mobile responsive breakpoints:** 768px (tablet), 480px (mobile) — hamburger menu on mobile
11. **No external JavaScript libraries** (no jQuery, no GSAP) — pure vanilla JS only
12. **Footer must read:** `© Sanjai B. 2026 — Built with purpose.`
13. **Page title (browser tab):** `Sanjai B | Java Full Stack Developer`
14. **Meta description:** `Portfolio of Sanjai B — Java Full Stack Developer and AI Engineer. Fresher, Chennai.`

---

---

# 📌 SECTION 5 — EXAMPLE / LIMITS

## 5.1 — What the Hero Should Look Like
```
┌──────────────────────────────────────────────────────┐
│                                                      │
│                                                      │
│                    Sanjai B.                         │
│              Java Full Stack Developer               │
│   "Building intelligent systems. Writing clean       │
│         code. Solving real problems."                │
│                                                      │
│                        ↓                            │
└──────────────────────────────────────────────────────┘
```
Background: pure `#111111`. Name: 80px white bold. Period: `#E63221`.

## 5.2 — What a Project Card Should Look Like (Default)
```
┌─────────────────────────────────── 01 ┐
│                                       │
│  AI-Powered Harassment                │
│  Detection System                     │
│                                       │
│  [Python] [OpenCV] [TensorFlow]       │
└───────────────────────────────────────┘
```

## 5.3 — What a Project Card Should Look Like (On Hover)
```
┌─────────────────────────────────── 01 ┐ ← red border glow
│                                       │
│  AI-Powered Harassment                │ ← slightly larger
│  Detection System                     │
│                                       │
│  Built an AI-powered CCTV monitoring  │ ← description slides up
│  system using Python, OpenCV,         │
│  TensorFlow, and CNN/YOLO to detect   │
│  harassment in real time...           │
│                                       │
│  [Python] [OpenCV] [TensorFlow]       │
└───────────────────────────────────────┘
```

## 5.4 — What the Navbar Should Look Like
```
Sanjai B   About  Education  Experience  Projects  Skills  Certs  Achievements  Contact   [in]
```
Dark blurred background. Active section link = `#E63221`. All else white.

## 5.5 — What NOT to Do
- ❌ Do NOT add any light/white sections
- ❌ Do NOT add any illustrations or emojis in the main content (icons only in sidebar/contact)
- ❌ Do NOT add any Lorem Ipsum — all text is provided
- ❌ Do NOT add any animation libraries (AOS, GSAP, ScrollMagic)
- ❌ Do NOT use Bootstrap grid — use CSS Flexbox and Grid
- ❌ Do NOT add a "testimonials" section — not needed

---

---

# 📌 SECTION 6 — OUTPUT FORMAT

The final output must be delivered as:

## File Structure:
```
portfolio/
├── index.html        ← Main HTML file (all sections)
├── style.css         ← All styles (linked externally)
├── script.js         ← All JavaScript (scroll, nav, observer)
└── resume.pdf        ← Sanjai's resume (to be dropped in by developer)
```

## index.html Structure (in order):
```html
<!DOCTYPE html>
<html lang="en">
<head> ... meta, title, fonts, CSS link ... </head>
<body>
  <!-- FIXED ELEMENTS -->
  <nav id="navbar"> ... </nav>
  <div id="left-sidebar"> ... </div>
  <div id="scroll-progress-bar"> ... </div>

  <!-- SECTIONS -->
  <section id="hero"> ... </section>
  <section id="about"> ... </section>
  <section id="education"> ... </section>
  <section id="experience"> ... </section>
  <section id="projects"> ... </section>
  <section id="skills"> ... </section>
  <section id="certifications"> ... </section>
  <section id="achievements"> ... </section>
  <section id="resume"> ... </section>
  <section id="contact"> ... </section>

  <!-- FOOTER -->
  <footer> ... </footer>

  <script src="script.js"></script>
</body>
</html>
```

## Quality Checklist (developer must verify before delivery):
- [ ] All 10 sections present and populated with real data
- [ ] Navbar sticky, active link tracking works
- [ ] Left sidebar icons visible and link correctly
- [ ] Right scroll progress bar animates on scroll
- [ ] All project cards have working hover expand animation
- [ ] All section headings have red period accent
- [ ] Smooth scroll works on all nav links
- [ ] IntersectionObserver fade-in works on all sections
- [ ] Resume download button works
- [ ] Contact form is present and styled (no backend needed — static HTML)
- [ ] Mobile responsive tested at 768px and 480px
- [ ] No Lorem ipsum, no placeholder text anywhere
- [ ] Browser tab shows: "Sanjai B | Java Full Stack Developer"
- [ ] Footer reads: "© Sanjai B. 2026 — Built with purpose."
- [ ] Zero photos or person images anywhere

---

*Prompt authored for Sanjai B — B.Tech AI & DS, St. Joseph College of Engineering, Batch 2026*
*Target: Java Full Stack Developer | Chennai & Bengaluru*
