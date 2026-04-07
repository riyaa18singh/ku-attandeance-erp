const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Allows Port 5500 to communicate with Port 3000
app.use(express.json());

// 1. MongoDB Connection String
const mongoURI = "mongodb://localhost:27017/karnavati_university";

// Connect to MongoDB Compass
mongoose.connect(mongoURI)
    .then(() => {
        console.log("-------------------------------------------");
        console.log("✅ SUCCESS: Connected to MongoDB Compass");
        console.log("-------------------------------------------");
    })
    .catch(err => {
        console.error("❌ ERROR: Could not connect to MongoDB", err);
    });

// 2. Define the Schema (The structure for your data)
const attendanceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    sid: { type: String, required: true },
    status: { type: String, default: "VERIFIED" },
    timestamp: { type: String, default: () => new Date().toLocaleString() }
});

// Create the Model
const Attendance = mongoose.model('Attendance', attendanceSchema);

// 3. GET Route: Fetch all records from MongoDB to show in the Live Log
app.get('/api/attendance', async (req, res) => {
    try {
        const records = await Attendance.find().sort({ _id: -1 }); // Get newest first
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch records" });
    }
});

// 4. POST Route: Save a new student record to MongoDB
app.post('/api/attendance', async (req, res) => {
    try {
        const newRecord = new Attendance({
            name: req.body.name,
            sid: req.body.sid
        });

        const savedRecord = await newRecord.save();
        console.log("📥 Record Saved to MongoDB:", savedRecord);
        res.status(201).json(savedRecord);
    } catch (err) {
        console.error("❌ Save Error:", err);
        res.status(500).json({ error: "Failed to save record" });
    }
});

// Start the Server
app.listen(PORT, () => {
    console.log(`🚀 KU Server active at http://localhost:${PORT}`);
    console.log(`📡 Listening for submissions from the Smart Portal...`);
});