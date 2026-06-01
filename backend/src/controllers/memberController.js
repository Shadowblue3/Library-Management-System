// src/controllers/memberController.js
const oracledb = require('oracledb');

const getMembers = async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        const result = await connection.execute(
            `SELECT * FROM members`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    } finally {
        if (connection) await connection.close();
    }
};

const addMember = async (req, res) => {
    const { first_name, last_name, email, phone } = req.body;
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        await connection.execute(
            `INSERT INTO members (first_name, last_name, email, phone) 
             VALUES (:first_name, :last_name, :email, :phone)`,
            [first_name, last_name, email, phone],
            { autoCommit: true }
        );
        res.status(201).json({ message: 'Member registered successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    } finally {
        if (connection) await connection.close();
    }
};

module.exports = { getMembers, addMember };
