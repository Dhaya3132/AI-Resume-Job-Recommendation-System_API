const CandidateProfileRepository = require("../repositories/candidateProfile.repository.js");
const CandidateSkillRepository = require("../repositories/candidateSkills.repository.js");

class CandidateProfileService {

    async createProfile(userId, resumeId, llmResponse) {

        const profileId =
            await CandidateProfileRepository.createProfile({
                userId,
                resumeId,
                fullName: llmResponse.name,
                currentRole: llmResponse.currentRole,
                experienceYears: llmResponse.experienceYears,
                education: llmResponse.education,
                professionalSummary: llmResponse.summary
            });
        return profileId;
    }

    async createCandidateContext(userId) {

        const profile = await CandidateProfileRepository.findByUserId(userId);

        if (!profile) { throw new Error("Candidate profile not found"); }

        const skills = await CandidateSkillRepository.getSkillsByProfileId(profile.id);


        return {
            profileId: profile.id,
            currentRole: profile.current_role,
            experienceYears: profile.experience_years,
            education: profile.education,
            skills: skills.map(skill => skill.skill_name)
        };

    }
}

module.exports = new CandidateProfileService();