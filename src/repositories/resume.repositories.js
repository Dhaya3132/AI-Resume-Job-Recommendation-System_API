const db = require('../config/db');

class ResumeRepository {

    async insertResume(resumeData) {

        const [result] = await db.query(
            `
            INSERT INTO resumes
            (
                user_id,
                original_file_name,
                stored_file_name,
                file_path,
                file_size,
                upload_status,
                created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, NOW())
            `,
            [
                resumeData.userId,
                resumeData.originalFileName,
                resumeData.storedFileName,
                resumeData.filePath,
                resumeData.fileSize,
                resumeData.uploadStatus
            ]
        );

        return result.insertId;
    }
}

module.exports = new ResumeRepository();