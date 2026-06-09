const db = require('../config/db');

class ResumeAnalysisRespository {

    async creaseResumeAnalaysis(data) {

        const [result] = await db.query(
            `
            INSERT INTO resume_analysis
            (
                resume_id,
                raw_text,
                llm_response,
                analyzed_at
            )
            VALUES (?, ?, ?, NOW())
            `,
            [
                data.resumeId,
                data.text,
                JSON.stringify(data.llmResponse)
            ]
        );

        return result.insertId;
    };

}

module.exports = new ResumeAnalysisRespository();