// src/controllers/authController.js
const oracledb = require('oracledb');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    const { username, password } = req.body;
    let connection;

    try {
        connection = await oracledb.getPool().getConnection();
        const result = await connection.execute(
            `SELECT user_id, username, password_hash, role FROM users WHERE username = :username`,
            [username],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }

        const user = result.rows[0];
        const isMatch = await bcrypt.compare(password, user.PASSWORD_HASH);

        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }

        const token = jwt.sign(
            { id: user.USER_ID, username: user.USERNAME, role: user.ROLE },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '30d' }
        );

        res.json({
            user_id: user.USER_ID,
            username: user.USERNAME,
            role: user.ROLE,
            token
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error('Error closing connection', err);
            }
        }
    }
};

const signup = async (req, res) => {
    const { username, password, role } = req.body;
    let connection;

    try {
        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);

        connection = await oracledb.getPool().getConnection();
        await connection.execute(
            `INSERT INTO users (username, password_hash, role) VALUES (:username, :password_hash, :role)`,
            [username, password_hash, role || 'librarian'],
            { autoCommit: true }
        );

        res.status(201).json({ message: 'User registered successfully' });

    } catch (err) {
        console.error(err);
        if (err.errorNum === 1) { // Unique constraint violation
            res.status(400).json({ error: 'Username already exists' });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error('Error closing connection', err);
            }
        }
    }
};

module.exports = { login, signup };
