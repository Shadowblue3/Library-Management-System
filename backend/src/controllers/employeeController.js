const oracledb = require('oracledb');

const getEmployees = async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getPool().getConnection();
        const result = await connection.execute(
            `SELECT employee_id, first_name, last_name, hire_date, salary, department FROM employees`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while fetching employees' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
};

module.exports = { getEmployees };
