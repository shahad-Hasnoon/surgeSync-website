const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

// MySQL pool setup
const mysql = require("mysql2");
const pool = mysql.createPool({
    connectionLimit: 10,
    host: "localhost",
    user: "root",
    password: "root",
    database: "surgsSync",
    port: 3306,
});

// Serve static assets
app.use(
    "/css",
    express.static(path.join(__dirname, "public", "css"))
);
app.use(
    "/js",
    express.static(path.join(__dirname, "public", "js"))
);
app.use(
    "/media",
    express.static(path.join(__dirname, "public", "media"))
);
// Serve HTML pages
app.use(
    "/",
    express.static(path.join(__dirname, "public", "html"))
);

// Parse request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Insert surgery record
app.post("/insertSurge", (req, res) => {
    const data = {
        P_name: req.body.P_name,
        P_id: req.body.P_id,
        SurgeryDate: req.body.SurgeryDate,
        Surgery_Type: req.body.Surgery_Type,
        surgery_Duration: req.body.surgery_Duration,
        surgery_room: req.body.surgery_room,
        d_name: req.body.d_name,
        d_id: req.body.d_id,
        anesthesia: req.body.anesthesia,
        note: req.body.note,
    };

    const query = "INSERT INTO surgeries SET ?";
    pool.query(query, data, (error, result) => {
        if (error) throw error;
        res.send("Data inserted successfully!");
    });
});

// Fetch all surgery records
app.get("/getSurgeries", (req, res) => {
    const query = "SELECT *, DATE_FORMAT(SurgeryDate, '%Y-%m-%d') AS formatted_SurgeryDate FROM surgeries";  // Date formatting in SQL
    console.log("Executing query:", query);  // Debugging
    pool.query(query, (error, result) => {
        if (error) {
            console.error("Database error:", error);
            throw error;
        }
        console.log("Query result:", result);  // Debugging
        res.json(result);
    });
});

// Insert Contact Us submission
app.post("/insertContact", (req, res) => {
    const data = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        gender: req.body.gender,
        mobile: req.body.mobile,
        dob: req.body.dob,
        email: req.body.email,
        language: req.body.language,
        message: req.body.message,
    };

    const query = "INSERT INTO contacts SET ?";
    pool.query(query, data, (error, result) => {
        if (error) throw error;
        res.send("Data inserted successfully!");
    });
});

// Fetch all contact submissions
app.get("/getContacts", (req, res) => {
    const query = "SELECT *, DATE_FORMAT(dob, '%Y-%m-%d') AS dob FROM contacts"; 
    console.log("Executing query:", query); 

    pool.query(query, (error, result) => {
        if (error) {
            console.error("Database error:", error);
            throw error;
        }
        console.log("Query result:", result); 
        res.json(result); 
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});