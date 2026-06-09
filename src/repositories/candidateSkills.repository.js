const db = require("../config/db");

class CandidateSkillRepository {

    async createMapping(profileId,skillId) {

        const [result] = await db.query(
            `
                INSERT INTO candidate_skills
                (profile_id,skill_id)
                VALUES (?, ?)
            `,
            [profileId,skillId]
        );

        return result.insertId;
    }


    async getSkillsByProfileId(profilId){

        const [rows] = await db.query(`SELECT
            s.id,
            s.skill_name
            FROM candidate_skills cs
            INNER JOIN skills s ON cs.skill_id = s.id
            WHERE cs.profile_id = ?`, [profilId]);

        return rows;

    }
}

module.exports = new CandidateSkillRepository(); 