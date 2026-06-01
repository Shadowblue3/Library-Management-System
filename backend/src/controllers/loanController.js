// src/controllers/loanController.js
const oracledb = require('oracledb');

const issueBook = async (req, res) => {
    const { book_id, member_id, due_date } = req.body;
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        
        // Check if book is available
        const bookResult = await connection.execute(
            `SELECT available_copies FROM books WHERE book_id = :book_id`,
            [book_id],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        if (bookResult.rows.length === 0 || bookResult.rows[0].AVAILABLE_COPIES <= 0) {
            return res.status(400).json({ error: 'Book not available for loan' });
        }

        // Create loan record and update book availability
        await connection.execute(
            `INSERT INTO loans (book_id, member_id, due_date) VALUES (:book_id, :member_id, TO_DATE(:due_date, 'YYYY-MM-DD'))`,
            [book_id, member_id, due_date]
        );

        await connection.execute(
            `UPDATE books SET available_copies = available_copies - 1 WHERE book_id = :book_id`,
            [book_id]
        );

        await connection.commit();
        res.status(201).json({ message: 'Book issued successfully' });

    } catch (err) {
        console.error(err);
        if (connection) await connection.rollback();
        res.status(500).json({ error: 'Server error' });
    } finally {
        if (connection) await connection.close();
    }
};

const returnBook = async (req, res) => {
    const { loan_id } = req.body;
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();

        // Get loan details
        const loanResult = await connection.execute(
            `SELECT book_id, due_date FROM loans WHERE loan_id = :loan_id AND return_date IS NULL`,
            [loan_id],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        if (loanResult.rows.length === 0) {
            return res.status(404).json({ error: 'Active loan record not found' });
        }

        const loan = loanResult.rows[0];
        const dueDate = new Date(loan.DUE_DATE);
        const returnDate = new Date();
        let fine = 0;

        if (returnDate > dueDate) {
            const diffTime = Math.abs(returnDate - dueDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            fine = diffDays * 1; // $1 per day late
        }

        // Update loan record and book availability
        await connection.execute(
            `UPDATE loans SET return_date = SYSDATE, fine_amount = :fine WHERE loan_id = :loan_id`,
            [fine, loan_id]
        );

        await connection.execute(
            `UPDATE books SET available_copies = available_copies + 1 WHERE book_id = :book_id`,
            [loan.BOOK_ID]
        );

        await connection.commit();
        res.json({ message: 'Book returned successfully', fine_amount: fine });

    } catch (err) {
        console.error(err);
        if (connection) await connection.rollback();
        res.status(500).json({ error: 'Server error' });
    } finally {
        if (connection) await connection.close();
    }
};

module.exports = { issueBook, returnBook };
