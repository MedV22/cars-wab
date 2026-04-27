# 📄 PRD — Car Rental Agency Static Website

## 1. Overview
This project is a static car rental website built using HTML, CSS, and JavaScript only, without any backend.

The website allows users to:
- Browse available cars
- View car details and images
- Simulate booking (no real payment or backend)
- Load data dynamically from a JSON file

## 2. Objectives
- Build a simple, fast, and responsive website
- Display a catalog of rental cars
- Use a JSON file as a data source
- Provide a clean UI for browsing and selecting cars
- Keep the project beginner-friendly and maintainable

## 3. Target Users
- Individuals looking to rent cars
- Small local car rental agencies
- Demo/portfolio viewers

## 4. Features

### 4.1 Home Page
- Hero section with title, background image, and CTA button
- Short introduction about the agency

### 4.2 Car Catalog Page
- Display cars dynamically from cars.json
- Each car card includes image, name, price, description, and details button

### 4.3 Car Details
- Larger image gallery
- Full description and specifications
- Booking button

### 4.4 Booking Simulation
- Form with name, phone, and rental dates
- Confirmation message (no backend)
- Optional localStorage usage

### 4.5 Contact Section
- Phone, email, address
- Simple contact form

### 4.6 Navigation
- Responsive navbar (Home, Cars, Contact)

## 5. Data Source (cars.json)

Example:
[
  {
    "id": 1,
    "name": "Toyota Corolla",
    "price_per_day": 40,
    "image": "images/corolla.jpg",
    "images": ["images/corolla1.jpg"],
    "description": "Comfortable sedan",
    "specs": {
      "brand": "Toyota",
      "model": "Corolla",
      "year": 2022,
      "fuel": "Petrol",
      "transmission": "Automatic"
    }
  }
]

## 6. Technical Requirements
- HTML5, CSS3, Vanilla JS
- Fetch API for JSON loading
- Responsive design

## 7. Folder Structure
/project
│── index.html
│── cars.html
│── style.css
│── script.js
│── cars.json
│── /images

## 8. Non-Functional Requirements
- No backend
- Fast performance
- Cross-browser compatibility

## 9. Future Enhancements
- Backend integration
- Online booking system
- Payment support
- Admin dashboard

## 10. Success Criteria
- Cars load correctly
- Responsive UI works
- Booking simulation functions correctly
