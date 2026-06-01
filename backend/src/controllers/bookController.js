// src/controllers/bookController.js
const oracledb = require('oracledb');

const getBooks = async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        const result = await connection.execute(
            `SELECT b.book_id, b.title, b.isbn, c.name as category, a.first_name || ' ' || a.last_name as author, 
                    b.publication_year, b.total_copies, b.available_copies
             FROM books b
             JOIN categories c ON b.category_id = c.category_id
             JOIN authors a ON b.author_id = a.author_id`,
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

const addBook = async (req, res) => {
    const { title, isbn, category_id, author_id, publication_year, total_copies } = req.body;
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        await connection.execute(
            `INSERT INTO books (title, isbn, category_id, author_id, publication_year, total_copies, available_copies) 
             VALUES (:title, :isbn, :category_id, :author_id, :publication_year, :total_copies, :total_copies)`,
            [title, isbn, category_id, author_id, publication_year, total_copies],
            { autoCommit: true }
        );
        res.status(201).json({ message: 'Book added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    } finally {
        if (connection) await connection.close();
    }
};

module.exports = { getBooks, addBook };
