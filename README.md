🎓 KU Smart Attendance ERP
Next-Gen Integrated Cloud Infrastructure for Student Management

📌 Project Overview
The KU Smart Campus Portal is a full-stack Enterprise Resource Planning (ERP) module developed for Karnavati University. This project digitizes the manual attendance process, shifting from paper-based logs to a Live Cloud Persistence model.

The system features a high-performance backend, a modern "Glassmorphism" UI, and real-time database synchronization to ensure student data is secure, verifiable, and instantly accessible.

🚀 Key Features
Digital Attendance Vault: Secure data entry for students with unique enrollment validation.

Live Cloud Synchronization: A real-time data table that fetches and displays records directly from MongoDB Compass.

Automated Document Generation: Integrated jsPDF library to generate and download official attendance acknowledgment slips instantly.

RESTful API Architecture: Seamless communication between the client-side interface and the Node.js backend.

Campus Modules: Dedicated sections for Admission updates (UID, UIT, UWSB) and Institutional Research logs.

🛠 Tech Stack
Layer	Technology
Frontend	HTML5, CSS3 (Custom Glassmorphism), JavaScript (ES6+)
Backend	Node.js, Express.js
Database	MongoDB Compass (NoSQL)
Libraries	mongoose, cors, jsPDF, FontAwesome
Dev Tools	VS Code, Live Server, GitHub
🏗 System Architecture
The portal operates on a Client-Server-Database model:

Frontend (Port 5500): Captures student input and handles UI transitions.

API Layer (Port 3000): Node.js/Express server processes incoming JSON payloads and handles CORS policies.

Data Layer: MongoDB stores records as JSON documents, ensuring scalability and high-speed retrieval.

📸 Project Showcases
1. User Interface & Success Confirmation

The portal provides immediate feedback upon successful data synchronization to the cloud.

[Insert your Output and Confirmation Screenshot here]

2. MongoDB Database (Backend)

Live data storage as seen in MongoDB Compass.

[Insert your MongoDB Compass Screenshot here]

3. Open Source Repository

This project is publicly hosted and version-controlled.

[Insert your GitHub Repository Screenshot here]

🔧 Installation & Setup
Clone the Repository:

Bash
git clone https://github.com/riyaa18singh/ku-attandeance-erp.git
Install Dependencies:

Bash
npm install express mongoose cors
Database Configuration:

Ensure MongoDB is running at mongodb://localhost:27017.

The server will automatically initialize the karnavati_university database.

Run the Server:

Bash
node server.js
Access the Portal:

Open index.html via VS Code Live Server.

👩‍💻 Developer
Lead Developer: Riya Singh

Institution: Karnavati University

Project: Capstone Project - Cloud Infrastructure & Web Persistence
