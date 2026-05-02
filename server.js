const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123',
    database: 'hostel_db'
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected");
});

// ========== STUDENTS ==========
app.get('/students', (req, res) => {
    db.query("SELECT * FROM STUDENT", (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch students', details: err.message });
        res.json(result);
    });
});

app.post('/students', (req, res) => {
    const { Student_ID, Name, Email, Phone, Course } = req.body;
    db.query("INSERT INTO STUDENT (Student_ID, Name, Email, Phone, Course) VALUES (?, ?, ?, ?, ?)",
        [Student_ID, Name, Email, Phone, Course],
        (err) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: `Student ID '${Student_ID}' already exists` });
                return res.status(500).json({ error: 'Failed to add student', details: err.message });
            }
            res.json({ message: "Student Added" });
        }
    );
});

app.put('/students/:id', (req, res) => {
    const { Name, Email, Phone, Course } = req.body;
    db.query("UPDATE STUDENT SET Name=?, Email=?, Phone=?, Course=? WHERE Student_ID=?",
        [Name, Email, Phone, Course, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ error: 'Failed to update student', details: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ error: 'Student not found' });
            res.json({ message: "Student Updated" });
        }
    );
});

app.delete('/students/:id', (req, res) => {
    db.query("DELETE FROM STUDENT WHERE Student_ID=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to delete student', details: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Student not found' });
        res.json({ message: "Student Deleted" });
    });
});

// ========== HOSTELS ==========
app.get('/hostels', (req, res) => {
    db.query("SELECT * FROM HOSTEL", (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch hostels', details: err.message });
        res.json(result);
    });
});

app.post('/hostels', (req, res) => {
    const { Hostel_ID, Hostel_Name, Location, Capacity } = req.body;
    db.query("INSERT INTO HOSTEL (Hostel_ID, Hostel_Name, Location, Capacity) VALUES (?, ?, ?, ?)",
        [Hostel_ID, Hostel_Name, Location, Capacity],
        (err) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: `Hostel ID '${Hostel_ID}' already exists` });
                return res.status(500).json({ error: 'Failed to add hostel', details: err.message });
            }
            res.json({ message: "Hostel Added" });
        }
    );
});

app.put('/hostels/:id', (req, res) => {
    const { Hostel_Name, Location, Capacity } = req.body;
    db.query("UPDATE HOSTEL SET Hostel_Name=?, Location=?, Capacity=? WHERE Hostel_ID=?",
        [Hostel_Name, Location, Capacity, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ error: 'Failed to update hostel', details: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ error: 'Hostel not found' });
            res.json({ message: "Hostel Updated" });
        }
    );
});

app.delete('/hostels/:id', (req, res) => {
    db.query("DELETE FROM HOSTEL WHERE Hostel_ID=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to delete hostel', details: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Hostel not found' });
        res.json({ message: "Hostel Deleted" });
    });
});

// ========== ROOMS ==========
app.get('/rooms', (req, res) => {
    db.query(`
        SELECT R.*, H.Hostel_Name 
        FROM ROOM R 
        LEFT JOIN HOSTEL H ON R.Hostel_ID = H.Hostel_ID
    `, (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch rooms', details: err.message });
        res.json(result);
    });
});

app.post('/rooms', (req, res) => {
    const { Room_ID, Room_No, Hostel_ID, Type, Capacity, Status } = req.body;
    db.query("INSERT INTO ROOM (Room_ID, Room_No, Hostel_ID, Type, Capacity, Status) VALUES (?, ?, ?, ?, ?, ?)",
        [Room_ID, Room_No, Hostel_ID, Type, Capacity, Status],
        (err) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: `Room ID '${Room_ID}' already exists` });
                return res.status(500).json({ error: 'Failed to add room', details: err.message });
            }
            res.json({ message: "Room Added" });
        }
    );
});

app.put('/rooms/:id', (req, res) => {
    const { Room_No, Hostel_ID, Type, Capacity, Status } = req.body;
    db.query("UPDATE ROOM SET Room_No=?, Hostel_ID=?, Type=?, Capacity=?, Status=? WHERE Room_ID=?",
        [Room_No, Hostel_ID, Type, Capacity, Status, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ error: 'Failed to update room', details: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ error: 'Room not found' });
            res.json({ message: "Room Updated" });
        }
    );
});

app.delete('/rooms/:id', (req, res) => {
    db.query("DELETE FROM ROOM WHERE Room_ID=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to delete room', details: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Room not found' });
        res.json({ message: "Room Deleted" });
    });
});

// ========== ALLOTMENTS ==========
app.get('/allotments', (req, res) => {
    db.query(`
        SELECT A.Allotment_ID, A.Student_ID, A.Room_ID, S.Name AS student, R.Room_No AS room, H.Hostel_Name AS hostel, A.Date, 'Active' AS status
        FROM ALLOTMENT A
        LEFT JOIN STUDENT S ON A.Student_ID = S.Student_ID
        LEFT JOIN ROOM R ON A.Room_ID = R.Room_ID
        LEFT JOIN HOSTEL H ON R.Hostel_ID = H.Hostel_ID
    `, (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch allotments', details: err.message });
        res.json(result);
    });
});

app.post('/allotments', (req, res) => {
    const { Allotment_ID, Student_ID, Room_ID, Date } = req.body;
    db.query("INSERT INTO ALLOTMENT (Allotment_ID, Student_ID, Room_ID, Date) VALUES (?, ?, ?, ?)",
        [Allotment_ID, Student_ID, Room_ID, Date],
        (err) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: `Allotment ID '${Allotment_ID}' already exists` });
                return res.status(500).json({ error: 'Failed to add allotment', details: err.message });
            }
            // Mark the room as Occupied
            db.query("UPDATE ROOM SET Status='Occupied' WHERE Room_ID=?", [Room_ID], (err2) => {
                if (err2) console.error('Failed to update room status:', err2.message);
            });
            res.json({ message: "Allotment Added" });
        }
    );
});

app.delete('/allotments/:id', (req, res) => {
    // Fetch the Room_ID before deleting so we can free it
    db.query("SELECT Room_ID FROM ALLOTMENT WHERE Allotment_ID=?", [req.params.id], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch allotment', details: err.message });
        if (rows.length === 0) return res.status(404).json({ error: 'Allotment not found' });
        const roomId = rows[0].Room_ID;
        db.query("DELETE FROM ALLOTMENT WHERE Allotment_ID=?", [req.params.id], (err2, result) => {
            if (err2) return res.status(500).json({ error: 'Failed to delete allotment', details: err2.message });
            // Revert room to Available
            db.query("UPDATE ROOM SET Status='Available' WHERE Room_ID=?", [roomId], (err3) => {
                if (err3) console.error('Failed to revert room status:', err3.message);
            });
            res.json({ message: "Allotment Deleted" });
        });
    });
});

// ========== FEES ==========
app.get('/fees', (req, res) => {
    db.query(`
        SELECT F.Fee_ID AS id, F.Student_ID AS sId, COALESCE(S.Name, F.Student_ID) AS name, F.Amount AS amount, 'Room Rent' AS type, F.Date AS date, 'Online' AS mode, F.Status AS status
        FROM FEES F
        LEFT JOIN STUDENT S ON F.Student_ID = S.Student_ID
    `, (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to fetch fees', details: err.message });
        res.json(result);
    });
});

app.post('/fees', (req, res) => {
    const { Fee_ID, Student_ID, Amount, Status, Date } = req.body;
    db.query("INSERT INTO FEES (Fee_ID, Student_ID, Amount, Status, Date) VALUES (?, ?, ?, ?, ?)",
        [Fee_ID, Student_ID, Amount, Status, Date],
        (err) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: `Fee ID '${Fee_ID}' already exists` });
                return res.status(500).json({ error: 'Failed to add fee', details: err.message });
            }
            res.json({ message: "Fee Added" });
        }
    );
});

app.put('/fees/:id', (req, res) => {
    const fields = [];
    const values = [];
    if (req.body.Amount != null) { fields.push('Amount=?'); values.push(req.body.Amount); }
    if (req.body.Status != null) { fields.push('Status=?'); values.push(req.body.Status); }
    if (req.body.Date != null) { fields.push('Date=?'); values.push(req.body.Date); }
    if (fields.length === 0) return res.status(400).json({ error: 'No fields to update' });
    values.push(req.params.id);
    db.query(`UPDATE FEES SET ${fields.join(', ')} WHERE Fee_ID=?`, values,
        (err, result) => {
            if (err) return res.status(500).json({ error: 'Failed to update fee', details: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ error: 'Fee not found' });
            res.json({ message: "Fee Updated" });
        }
    );
});

app.delete('/fees/:id', (req, res) => {
    db.query("DELETE FROM FEES WHERE Fee_ID=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: 'Failed to delete fee', details: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Fee not found' });
        res.json({ message: "Fee Deleted" });
    });
});

// ========== HEALTH / STATIC ==========
app.get('/health/db', (req, res) => {
    db.query('SELECT 1 AS ok', (err) => {
        if (err) return res.status(500).json({ status: 'error', details: err.message });
        res.json({ status: 'ok' });
    });
});

// One-time repair: mark rooms that already have an allotment as Occupied
app.post('/admin/fix-room-statuses', (req, res) => {
    db.query(
        `UPDATE ROOM R
         JOIN ALLOTMENT A ON R.Room_ID = A.Room_ID
         SET R.Status = 'Occupied'`,
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: `Fixed ${result.affectedRows} room(s)` });
        }
    );
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
