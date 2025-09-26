const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const app = express();
const PORT = 5002;
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5500'],  // Allow your frontend
    methods: ['GET', 'POST'],
    credentials: true
}));

app.use(express.json()); // Parses incoming JSON requests
// ✅ Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234", // Add your MySQL password
    database: "herhealth"
});
app.get("/", (req, res) => {
    res.send("HerHealth backend is live!");
});

db.connect((err) => {
    if (err) {
        console.error("❌ Database connection failed:", err);
    } else {
        console.log("✅ Database connected successfully!");
    }
});

// ✅ Hash Password Function
const hashPassword = async (password) => {
    try {
        const salt = await bcrypt.genSalt(10);
        return await bcrypt.hash(password, salt);
    } catch (error) 
    {
        console.error("❌ Error hashing password:", error);
        throw error;
    }
};


app.post("/book-appointment", (req, res) => {
    const { doctor_id, patient_name, appointment_date, appointment_time, status } = req.body;

    const sql = `
        INSERT INTO appointments (doctor_id, patient_name, appointment_date, appointment_time, status) 
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [doctor_id, patient_name, appointment_date, appointment_time, status], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Appointment booked successfully!" });
    });
});
app.post("/doctor-login", (req, res) => {
    const { email, password } = req.body;

    // Check if the doctor exists with the given email & password
    const sql = "SELECT doctor_id FROM doctor WHERE email = ? AND password = ?";
    
    db.query(sql, [email, password], (err, results) => {
        if (err) return res.status(500).json({ success: false, message: "Database error." });

        if (results.length > 0) {
            res.json({ success: true, message: "Login successful!", doctor_id: results[0].doctor_id });
        } else {
            res.json({ success: false, message: "Invalid Email or Password." });
        }
    });
});

app.post('/api/patient/signup', (req, res) => {
    const { name, email, contact_no, dob, password } = req.body;

    if (!name || !email || !contact_no || !dob || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const sql = `INSERT INTO patient (name, email, contact_no, dob, password) VALUES (?, ?, ?, ?, ?)`;
    const values = [name, email, contact_no, dob, password];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Error inserting into patient table:', err);
            return res.status(500).json({ message: 'Internal Server Error' });
        }
        res.status(201).json({ message: 'Patient signed up successfully', patientId: result.insertId });
    });
});

app.post("/patient/login", (req, res) => {
    const { email, password } = req.body;

    // Check if the doctor exists with the given email & password
    const sql = "SELECT id FROM patient WHERE email = ? AND password = ?";
    
    db.query(sql, [email, password], (err, results) => {
        if (err) return res.status(500).json({ success: false, message: "Database error." });

        if (results.length > 0) {
            res.json({ success: true, message: "Login successful!", doctor_id: results[0].doctor_id });
        } else {
            res.json({ success: false, message: "Invalid Email or Password." });
        }
    });
});

// API to Fetch Doctor’s Appointments
app.get("/doctor-appointments/:doctor_id", (req, res) => {
    const doctor_id = req.params.doctor_id;

    const sql = `
        SELECT id, patient_name, appointment_date, appointment_time, status 
        FROM appointments 
        WHERE doctor_id = ? 
        ORDER BY appointment_date, appointment_time
    `;
    
    db.query(sql, [doctor_id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});


app.put('/update-appointment/:appointmentId', (req, res) => {
    const appointmentId = req.params.appointmentId;
    const { status, new_date, new_time } = req.body;
    
    // Check current appointment status
    const checkStatusQuery = 'SELECT status, appointment_date, appointment_time FROM appointments WHERE id = ?';
    
    db.query(checkStatusQuery, [appointmentId], (checkErr, checkResults) => {
        if (checkErr) {
            return res.status(500).json({ error: 'Database error' });
        }
        
        if (checkResults.length === 0) {
            return res.status(404).json({ error: 'Appointment not found' });
        }
        
        const currentStatus = checkResults[0].status;
        
        // Validate status can only be changed if currently Pending
        if (currentStatus !== 'Pending') {
            return res.status(400).json({
                error: `Cannot modify appointment. Current status is ${currentStatus}.`
            });
        }
        
        // Only update date and time if they are provided in the request
        let updateQuery = 'UPDATE appointments SET status = ? ';
        let queryParams = [status];
        
        // Only apply date/time updates if explicitly provided and relevant
        if (status === 'Rescheduled' && new_date && new_time) {
            // Validate date is not in the past
            const currentDate = new Date().toISOString().split('T')[0];
            if (new_date < currentDate) {
                return res.status(400).json({ error: 'Cannot reschedule to a past date' });
            }
            
            updateQuery += ', appointment_date = ?, appointment_time = ? ';
            queryParams.push(new_date, new_time);
        }
        
        updateQuery += 'WHERE id = ?';
        queryParams.push(appointmentId);
        
        db.query(updateQuery, queryParams, (err, result) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }
            
            if (result.affectedRows > 0) {
                res.json({ message: 'Appointment updated successfully' });
            } else {
                res.status(404).json({ error: 'Appointment not found' });
            }
        });
    });
});



// POST route to submit feedback
app.post('/submit-feedback', (req, res) => {
    console.log("Received feedback request:", req.body);  // Log the incoming request

    const { rating, feedback } = req.body;

    if (!rating || !feedback) {
        console.log("Invalid data received");
        return res.status(400).json({ error: 'Invalid feedback data' });
    }

    const sql = 'INSERT INTO feedback (rating, feedback) VALUES (?, ?)';
    
    db.query(sql, [rating, feedback], (err, result) => {
        if (err) {
            console.error('❌ Error inserting feedback:', err);
            res.status(500).json({ error: 'Failed to save feedback', details: err.message });
        } else {
            console.log("Feedback saved successfully!");
            res.status(200).json({ message: 'Feedback saved successfully' });
        }
    });
});


// ✅ Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
