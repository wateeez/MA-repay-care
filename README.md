A modern, responsive website for the caregiving organization 'MA Repay Care',
featuring public information pages and a secure admin dashboard
for content management."


Build a modern, responsive React website for a caregiving organization called “MA Repay Care”.

Use React Router, Tailwind CSS, shadcn/ui components, and Framer Motion for animations.
The design should feel warm, professional, and empathetic, with soft blue, beige, and white colors, rounded corners, and gentle shadows.

The website should have both public pages (for visitors) and a secure Admin page (for staff to manage content and images).

 Navigation

Sticky navbar with logo “MA Repay Care”

Menu links: Home | About Us | Services | Contact | Join Our Team

Login link for Admin access (only visible to authorized users)

Responsive design with mobile hamburger menu

 Home Page

Hero Section:

Headline: “Owned, Operated, and Managed by Caregivers.”

Subtext: “We look after your best interests, with a profound understanding of the challenges caregivers face firsthand.”

Buttons: “Join Our Team” and “Learn More.”

Background: caregiving or home setting image (editable from Admin panel)

MA Repay Program Section:

Title: “MA Repay: The Human Service and Home Health Workers Loan Repayment Program”

Text: “Our employees are eligible for $3,000–$30,000 in student loan debt repayment through the MA Repay Program.”

Benefits Section (cards with icons):

Certified Training and Education

Industry-Leading Wages

401(k) Plan

Flexible Hours

Employee Recognition Programs

Health Insurance

Life, Accidental & Long-Term Disability Insurance

Join Our Community Section:

Text: “By choosing us, you're not just selecting a home care provider; you're joining a community of caregivers dedicated to making your life easier.”

Button: “Apply Now.”

About Us Page

Title: “We Understand Caregiving — Because We’ve Lived It.”

Body text:
“As an organization founded and operated by individuals who have walked in your shoes, we intimately comprehend the intricate demands and emotional toll that caregiving can encompass. Our mission is to support, empower, and uplift caregivers with meaningful opportunities and compassionate understanding.”

Sections: Our Mission, Our Values, Our Story

Include team photos or organization images (editable in Admin)

 Services Page

Title: “Our Services”

Cards for:

Personal Care Assistance

Companionship & Emotional Support

Medication Reminders

Light Housekeeping

Respite Care for Family Caregivers

Transportation Assistance

Each service card includes title, short description, and image (editable in Admin)

📞 Contact Page

Title: “Get in Touch”

Contact Form (Name, Email, Phone, Message)

Send button

Display organization contact info: phone, email, and address

Optional: Embed Google Map

 Admin Page

Protected route (login required)

Simple login form (email + password)

After login, show Admin Dashboard with the ability to:

Edit text content of each page (Home, About, Services, Contact)

Upload or replace images (hero images, service images, etc.)

Save changes locally using localStorage or mock API (no backend needed now)

Use shadcn/ui components for clean forms, modals, and alerts

Organize Admin Dashboard into tabs:
Home | About | Services | Contact | Settings

Include “Logout” button

⚙️ Technical Requirements

Routing: React Router v6+

Styling: Tailwind CSS + shadcn/ui

Animation: Framer Motion (fade, slide, and hover effects)

State Management: React hooks + Context API (for shared site data)

Storage: LocalStorage (simulate CMS data persistence)

Project Structure:

src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Contact.jsx
│   ├── Admin.jsx
├── context/
│   ├── ContentContext.jsx
├── App.jsx
└── main.jsx


Code should be modular, commented, and production-ready.

Use accessible typography, responsive layout, and mobile optimization.

 Extra Features (optional but ideal)

Toast notifications for saving changes in Admin.

Dark/light mode toggle.

JSON export/import of all editable content (for easy backup).

Placeholder assets for all images.

Output should be the complete, functional React project with routing, Tailwind styling, Framer Motion animation, and a basic Admin content management system.

