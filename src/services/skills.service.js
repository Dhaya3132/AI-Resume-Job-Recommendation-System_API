const skillRepository = require("../repositories/skills.repository.js");
const candidateSkillRepository = require("../repositories/candidateSkills.repository.js");

class SkillService {

    async saveCandidateSkills(profileId,skills) {

        for (const skill of skills) {
            const skillId = await skillRepository.getOrCreateSkill(skill.trim());
            await candidateSkillRepository.createMapping(profileId,skillId);
        }
    }
}

module.exports = new SkillService();