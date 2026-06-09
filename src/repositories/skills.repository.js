const db = require("../config/db");

class SkillRepository {

    async findByName(skillName) {

        const [rows] = await db.query(
            `
            SELECT *
            FROM skills
            WHERE skill_name = ?
            `,
            [skillName]
        );

        return rows[0];
    }

    async createSkill(skillName) {

        const [result] = await db.query(
            `
            INSERT INTO skills
            (skill_name)
            VALUES (?)
            `,
            [skillName]
        );

        return result.insertId;
    }

    async getOrCreateSkill(skillName) {

        const existingSkill =
            await this.findByName(
                skillName
            );

        if (existingSkill) {
            return existingSkill.id;
        }

        return await this.createSkill(
            skillName
        );
    }
}

module.exports = new SkillRepository();