const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const session = require('express-session');

const app = express();
const PORT = process.env.PORT || 5000;

// MIDDLEWARE
app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// SESSION
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false
    }
}));

// DATABASE
const dbconn = mysql.createPool({
    connectionLimit: 10,
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: 'hrms'
});

// CHECK DATABASE
dbconn.getConnection((err, connection) => {

    if (err) {

        console.log('DATABASE ERROR');
        console.log('Please start MySQL in XAMPP and make sure the hrms database exists.');
        console.log(err.message);
        return;
    }

    connection.release();
    console.log('Database connected successfully');
});

// HOME
app.get('/', (req, res) => {

    res.send('Welcome to HRMS Backend');
});

// REGISTER USER
app.post('/register', (req, res) => {

    const { user_name, user_password } = req.body;

    if (!user_name || !user_password) {

        return res.json({
            success: false,
            message: 'Username and password are required'
        });
    }

    const checkSql = 'SELECT * FROM users WHERE user_name = ?';

    dbconn.query(checkSql, [user_name], (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database query error'
            });
        }

        if (results.length > 0) {

            return res.json({
                success: false,
                message: 'User already exists'
            });
        }

        const insertSql = 'INSERT INTO users(user_name, user_password) VALUES(?, ?)';

        dbconn.query(insertSql, [user_name, user_password], (err) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: 'Insert error'
                });
            }

            return res.json({
                success: true,
                message: 'User registered successfully'
            });
        });
    });
});

// LOGIN
app.post('/login', (req, res) => {

    const { user_name, user_password, username, password } = req.body || {};
    const loginName = user_name || username;
    const loginPassword = user_password || password;

    if (!loginName || !loginPassword) {

        return res.json({
            success: false,
            message: 'Username and password are required'
        });
    }

    const sql = 'SELECT * FROM users WHERE user_name = ?';

    dbconn.query(sql, [loginName], (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database query error'
            });
        }

        if (results.length === 0) {

            return res.json({
                success: false,
                message: 'User not found'
            });
        }

        const user = results[0];

        if (user.user_password === loginPassword) {

            req.session.user_name = user.user_name;
            req.session.user_id = user.user_id;

            return res.json({
                success: true,
                message: 'Login successful',
                user: user
            });
        }

        else {

            return res.json({
                success: false,
                message: 'Wrong password'
            });
        }
    });
});

// CURRENT USER
app.get('/current_user', (req, res) => {

    if (req.session.user_name) {

        return res.json({
            success: true,
            user_id: req.session.user_id,
            user_name: req.session.user_name
        });
    }

    else {

        return res.json({
            success: false,
            message: 'No user logged in'
        });
    }
});

// LOGOUT
app.get('/logout', (req, res) => {

    req.session.destroy((err) => {

        if (err) {

            return res.json({
                success: false,
                message: 'Logout failed'
            });
        }

        return res.json({
            success: true,
            message: 'Logout successful'
        });
    });
});

app.post('/logout', (req, res) => {

    req.session.destroy((err) => {

        if (err) {

            return res.json({
                success: false,
                message: 'Logout failed'
            });
        }

        return res.json({
            success: true,
            message: 'Logout successful'
        });
    });
});

// DASHBOARD
app.get('/dashboard', (req, res) => {

    return res.json({
        success: true,
        message: 'Welcome to HRMS dashboard',
        user_name: req.session.user_name
    });
});

// GET USERS
app.get('/users', (req, res) => {

    const sql = 'SELECT user_id, user_name FROM users';

    dbconn.query(sql, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database query error'
            });
        }

        return res.json({
            success: true,
            users: results
        });
    });
});

// ADD USER
app.post('/users', (req, res) => {

    const { user_name, user_password } = req.body;
    const sql = 'INSERT INTO users(user_name, user_password) VALUES(?, ?)';

    dbconn.query(sql, [user_name, user_password], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Insert error'
            });
        }

        return res.json({
            success: true,
            message: 'User added successfully'
        });
    });
});

// GET DEPARTMENTS
app.get('/departments', (req, res) => {

    const sql = 'SELECT * FROM Departmant';

    dbconn.query(sql, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database query error'
            });
        }

        return res.json({
            success: true,
            departments: results
        });
    });
});

// ADD DEPARTMENT
app.post('/departments', (req, res) => {

    const { DepartmentName } = req.body;
    const sql = 'INSERT INTO Departmant(DepartmentName) VALUES(?)';

    dbconn.query(sql, [DepartmentName], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Insert error'
            });
        }

        return res.json({
            success: true,
            message: 'Department added successfully'
        });
    });
});

// UPDATE DEPARTMENT
app.put('/departments/:id', (req, res) => {

    const { DepartmentName } = req.body;
    const id = req.params.id;
    const sql = 'UPDATE Departmant SET DepartmentName = ? WHERE DepartmentID = ?';

    dbconn.query(sql, [DepartmentName, id], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Update error'
            });
        }

        return res.json({
            success: true,
            message: 'Department updated successfully'
        });
    });
});

// DELETE DEPARTMENT
app.delete('/departments/:id', (req, res) => {

    const id = req.params.id;
    const sql = 'DELETE FROM Departmant WHERE DepartmentID = ?';

    dbconn.query(sql, [id], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Delete error'
            });
        }

        return res.json({
            success: true,
            message: 'Department deleted successfully'
        });
    });
});

// GET POSITIONS
app.get('/positions', (req, res) => {

    const sql = `
        SELECT p.*, d.DepartmentName
        FROM \`position\` p
        INNER JOIN Departmant d ON p.DepartmentID = d.DepartmentID
    `;

    dbconn.query(sql, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database query error'
            });
        }

        return res.json({
            success: true,
            positions: results
        });
    });
});

// ADD POSITION
app.post('/positions', (req, res) => {

    const { PostName, RequiredQualification, DepartmentID } = req.body;
    const sql = 'INSERT INTO `position`(PostName, RequiredQualification, DepartmentID) VALUES(?, ?, ?)';

    dbconn.query(sql, [PostName, RequiredQualification, DepartmentID], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Insert error'
            });
        }

        return res.json({
            success: true,
            message: 'Position added successfully'
        });
    });
});

// UPDATE POSITION
app.put('/positions/:id', (req, res) => {

    const { PostName, RequiredQualification, DepartmentID } = req.body;
    const id = req.params.id;
    const sql = 'UPDATE `position` SET PostName = ?, RequiredQualification = ?, DepartmentID = ? WHERE PositionID = ?';

    dbconn.query(sql, [PostName, RequiredQualification, DepartmentID, id], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Update error'
            });
        }

        return res.json({
            success: true,
            message: 'Position updated successfully'
        });
    });
});

// DELETE POSITION
app.delete('/positions/:id', (req, res) => {

    const id = req.params.id;
    const sql = 'DELETE FROM `position` WHERE PositionID = ?';

    dbconn.query(sql, [id], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Delete error'
            });
        }

        return res.json({
            success: true,
            message: 'Position deleted successfully'
        });
    });
});

// GET EMPLOYEES
app.get('/employees', (req, res) => {

    const sql = `
        SELECT e.*, d.DepartmentName, p.PostName
        FROM Employee e
        INNER JOIN Departmant d ON e.DepartmentID = d.DepartmentID
        INNER JOIN \`position\` p ON e.PositionID = p.PositionID
    `;

    dbconn.query(sql, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database query error'
            });
        }

        return res.json({
            success: true,
            employees: results
        });
    });
});

// ADD EMPLOYEE
app.post('/employees', (req, res) => {

    const {
        EmpFirstName,
        EmpLastName,
        EmpGender,
        EmpDateOfBirth,
        EmpEmail,
        EmpTelephone,
        EmpAddress,
        EmpHireDate,
        EmpStatus,
        DepartmentID,
        PositionID
    } = req.body;

    const sql = `
        INSERT INTO Employee(
            EmpFirstName, EmpLastName, EmpGender, EmpDateOfBirth,
            EmpEmail, EmpTelephone, EmpAddress, EmpHireDate,
            EmpStatus, DepartmentID, PositionID
        )
        VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    dbconn.query(sql, [
        EmpFirstName,
        EmpLastName,
        EmpGender,
        EmpDateOfBirth,
        EmpEmail,
        EmpTelephone,
        EmpAddress,
        EmpHireDate,
        EmpStatus,
        DepartmentID,
        PositionID
    ], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Insert error'
            });
        }

        return res.json({
            success: true,
            message: 'Employee added successfully'
        });
    });
});

// UPDATE EMPLOYEE
app.put('/employees/:id', (req, res) => {

    const id = req.params.id;

    const {
        EmpFirstName,
        EmpLastName,
        EmpGender,
        EmpDateOfBirth,
        EmpEmail,
        EmpTelephone,
        EmpAddress,
        EmpHireDate,
        EmpStatus,
        DepartmentID,
        PositionID
    } = req.body;

    const sql = `
        UPDATE Employee SET
            EmpFirstName = ?,
            EmpLastName = ?,
            EmpGender = ?,
            EmpDateOfBirth = ?,
            EmpEmail = ?,
            EmpTelephone = ?,
            EmpAddress = ?,
            EmpHireDate = ?,
            EmpStatus = ?,
            DepartmentID = ?,
            PositionID = ?
        WHERE EmployeeID = ?
    `;

    dbconn.query(sql, [
        EmpFirstName,
        EmpLastName,
        EmpGender,
        EmpDateOfBirth,
        EmpEmail,
        EmpTelephone,
        EmpAddress,
        EmpHireDate,
        EmpStatus,
        DepartmentID,
        PositionID,
        id
    ], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Update error'
            });
        }

        return res.json({
            success: true,
            message: 'Employee updated successfully'
        });
    });
});

// DELETE EMPLOYEE
app.delete('/employees/:id', (req, res) => {

    const id = req.params.id;
    const sql = 'DELETE FROM Employee WHERE EmployeeID = ?';

    dbconn.query(sql, [id], (err) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Delete error'
            });
        }

        return res.json({
            success: true,
            message: 'Employee deleted successfully'
        });
    });
});

// REPORT
app.get('/report', (req, res) => {

    const sql = `
        SELECT e.*, d.DepartmentName, p.PostName
        FROM Employee e
        INNER JOIN Departmant d ON e.DepartmentID = d.DepartmentID
        INNER JOIN \`position\` p ON e.PositionID = p.PositionID
    `;

    dbconn.query(sql, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database query error'
            });
        }

        return res.json({
            success: true,
            report: results
        });
    });
});

// 404
app.use((req, res) => {

    res.status(404).json({
        error: 'ROUTE NOT FOUND',
        method: req.method,
        url: req.originalUrl
    });
});

// SERVER
app.listen(port, () => {

    console.log(`Server is running on port ${port}`);
});
