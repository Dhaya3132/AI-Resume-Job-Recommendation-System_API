const {extractPDFContext} = require("../utils/pdfParse.js");
const geminiService = require("../services/gemini.service.js");
const { extractJson } = require("../utils/jsonExtractor");
const resumeRepository = require("../repositories/resume.repositories.js");
const resumeAnalayseRepository = require("../repositories/resumeAnalysis.respositories.js");
const skillService = require("../services/skills.service.js");
const CandidateProfileService = require("./canditateContext.service.js");
const JobSearchService = require("./jobSearch.service.js");

class ResumService{

    async saveResume(userId, file) {

        const resumeId =
            await resumeRepository.insertResume({
                userId,
                originalFileName: file.originalname,
                storedFileName: file.filename,
                filePath: file.path,
                fileSize: file.size,
                uploadStatus: 'UPLOADED'
            });

        return resumeId;
    };

    async processResume(userId, resumeId, filePath){

        const text = await extractPDFContext(filePath);
        const llmResponse = await geminiService.extractResumeData(text);
        const profile = extractJson(llmResponse);
        const analyseId = await resumeAnalayseRepository.creaseResumeAnalaysis({resumeId, text, llmResponse: profile})
        const candidateProfileID = await CandidateProfileService.createProfile(userId, resumeId, profile);
        await skillService.saveCandidateSkills(candidateProfileID ,profile.skills);
        const contextData = await CandidateProfileService.createCandidateContext(userId);

        const jobPrompt = await geminiService.buildPrompt(contextData);

        console.log('JOB Prompt', jobPrompt);

        const jobsList = await JobSearchService.searchJobs("Full Stack Developer");

        console.log('JOB LIST ', jobsList);



        return {
            analyseId,
            profile,
            candidateProfileID,
            skillsFound: profile.skills.length,
            CandidateContextData: contextData,
            jobPrompt: jobPrompt,
            jobsList: jobsList
        };
    };

}

module.exports = new ResumService();