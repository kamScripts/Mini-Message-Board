const pool = require("./pool");

async function getAllmessages() {
    const { rows } = await pool.query("SELECT * FROM messages");
    return rows;
}

module.exports = {
    getAllmessages
}
