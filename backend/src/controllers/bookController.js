// src/controllers/bookController.js
const oracledb = require('oracledb');

const getCategories = async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        const result = await connection.execute(
            `SELECT category_id, name FROM categories`,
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

const getAuthors = async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        const result = await connection.execute(
            `SELECT author_id, first_name || ' ' || last_name AS name FROM authors`,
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

const getBooks = async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        const result = await connection.execute(
            `SELECT b.book_id, b.title, b.isbn, NVL(c.name, 'Uncategorized') as category, 
                    NVL(a.first_name || ' ' || a.last_name, 'Unknown Author') as author, 
                    b.publication_year, b.total_copies, b.available_copies
             FROM books b
             LEFT JOIN categories c ON b.category_id = c.category_id
             LEFT JOIN authors a ON b.author_id = a.author_id`,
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
    const { title, isbn, category_id, author_id, author_name, publication_year, total_copies } = req.body;
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        
        let final_author_id = author_id;

        // If author_name is provided, find or create the author
        if (!final_author_id && author_name) {
            const nameParts = author_name.trim().split(/\s+/);
            const firstName = nameParts[0];
            const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ' ';

            // Check if author already exists
            const existingAuthor = await connection.execute(
                `SELECT author_id FROM authors WHERE first_name = :firstName AND last_name = :lastName`,
                [firstName, lastName],
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            if (existingAuthor.rows.length > 0) {
                final_author_id = existingAuthor.rows[0].AUTHOR_ID;
            } else {
                // Insert new author
                const result = await connection.execute(
                    `INSERT INTO authors (first_name, last_name) VALUES (:firstName, :lastName) RETURNING author_id INTO :id`,
                    { firstName, lastName, id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT } },
                    { autoCommit: false }
                );
                final_author_id = result.outBinds.id[0];
            }
        }

        await connection.execute(
            `INSERT INTO books (title, isbn, category_id, author_id, publication_year, total_copies, available_copies) 
             VALUES (:title, :isbn, :category_id, :author_id, :publication_year, :total_copies, :total_copies)`,
            {
                title,
                isbn,
                category_id,
                author_id: final_author_id,
                publication_year,
                total_copies
            },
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

module.exports = { getBooks, addBook, getCategories, getAuthors };
