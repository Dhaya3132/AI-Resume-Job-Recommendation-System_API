const db = require("../config/db.js");

class CandidateProfileRepository{

    async createProfile(profileData){
        const [result] = await db.query(
            `INSERT INTO candidate_profiles
            (
                user_id,
                resume_id,
                full_name,
                current_role,
                experience_years,
                education,
                professional_summary
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
            `,
            [
                profileData.userId,
                profileData.resumeId,
                profileData.fullName,
                profileData.currentRole,
                profileData.experienceYears,
                profileData.education,
                profileData.professionalSummary
            ]
        );

        return result.insertId;
    };

    async findByResumeId(resumeId) {

        const [rows] = await db.query(
            `
            SELECT *
            FROM candidate_profiles
            WHERE resume_id = ?
            `,
            [resumeId]
        );

        return rows[0];
    }

    async findByUserId(userId){

        const [rows] = await db.query(`SELECT * FROM candidate_profiles
            WHERE user_id=? ORDER BY id DESC LIMIT 1`, [userId]);

        return rows[0];

    };

};

module.exports = new CandidateProfileRepository();