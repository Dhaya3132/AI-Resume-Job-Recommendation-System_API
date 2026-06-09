const db = require('../config/db.js');

class UserRespositories{

    // findUserByMailMethod
    async findUserByMail(email){
        const [result] = await db.query(
            `SELECT * FROM users WHERE EMAIL= ?`, [email]
        );
        return result[0];
    };

    // createUserMethod
    async createNewUser(userData){
        const [result] = await db.query(
            `INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)`, [userData.name, userData.email, userData.password_hash]
        );

        console.log("Inserted User ID:", result.insertId);
        
        return result.insertId;
    };

    // findUserByIDMethod
    async findUserByID(id){
        const [result] = await db.query(`SELECT id, name, email, created_at FROM users WHERE id = ?`, [id]);
        return result[0];
    };

}

module.exports = new UserRespositories();