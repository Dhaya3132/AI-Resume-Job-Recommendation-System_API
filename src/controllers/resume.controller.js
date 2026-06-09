const resumeService = require("../services/resume.service.js");
const {extractPDFContext} = require("../utils/pdfParse.js");

class ResumeController {

    async uploadResume(req, res) {

        try {
            if (!req.file) {
                return res.status(400).json({
                    isSuccess: false,
                    message: "No file uploaded",
                    data: null
                })
            }

            const resumeID = await resumeService.saveResume(req.user.userId, req.file);

            const {analyseId, profile, candidateProfileID, jobPrompt, CandidateContextData, jobsList} = await resumeService.processResume(req.user.userId, resumeID, req.file.path);


            return res.status(201).json({
                isSuccess: true,
                message: "Resume uploaded and processed successfully",
                data: {
                    profile : profile, 
                    candidateProfileID: candidateProfileID,
                    analyseId: analyseId,
                    CandidateContextData: CandidateContextData,
                    jobPrompt: jobPrompt,
                    jobsList
                }
            });

        } catch (error) {
            console.error("Resume upload error:", error);
            return res.status(500).json({
                isSuccess: false,
                message: error.message || "Error processing resume file",
                error: process.env.NODE_ENV === 'development' ? error.message : undefined,
                data: null
            });
            
        }


    }

};

module.exports = new ResumeController();