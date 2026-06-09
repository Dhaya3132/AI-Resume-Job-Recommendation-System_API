const ai = require("../config/gemini");

class JobSearchService {

    async searchJobs(searchTerm) {

        const prompt = `
You are a recruitment assistant.

Generate 10 example job opportunities in India
for the following role.

Role:
${searchTerm}

Return ONLY valid JSON.

{
  "jobs": [
    {
  "companyName": "",
      "jobTitle": "",
      "jobDescription": "",
      "experienceYears": 0,
      "jobLocation": ""
    }
  ]
}
`;

        const response = await ai.models.generateContent({ model: "gemini-3.5-flash", contents: prompt });

       const text =
    response.candidates[0]
        .content.parts[0]
        .text;

return JSON.parse(
    text.replace(/```json|```/g, "")
);
    }

}

module.exports = new JobSearchService();