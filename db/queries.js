const pool = require("./pool");

async function getAllmessages() {
    const { rows } = await pool.query("SELECT * FROM messages");
    return rows;
}
async function insertMsg(username, content) {
    await pool.query("INSERT INTO messages (content, username) VALUES ($1, $2)",[content,username]);
}
async function getMsgDetails(id) {
    const { rows } = await pool.query("SELECT * FROM messages WHERE id=$1", [id]);
    return rows[0];
}
async function deleteMsg(id) {
    await pool.query("DELETE FROM messages WHERE id=$1", [id]);
}

module.exports = {
    getAllmessages,
    insertMsg,
    getMsgDetails,
    deleteMsg
}
