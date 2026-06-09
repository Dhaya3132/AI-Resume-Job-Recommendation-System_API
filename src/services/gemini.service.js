const ai = require("../config/gemini");

class GeminiService {

    async extractResumeData(resumeText) {

        console.log('resumeText', resumeText.text)

        const prompt = `You are an expert resume parser.
                        Analyze the resume and return ONLY valid JSON.

                        Required JSON format:

                        {
                        "name": "",
                        "currentRole": "",
                        "experienceYears": 0,
                        "education": "",
                        "summary": "",
                        "skills": []
                        }

                        Resume:

                        ${resumeText?.text}`;

        const response = await ai.models.generateContent({ model: "gemini-3.5-flash", contents: prompt });

        console.log(
            JSON.stringify(
                response.candidates[0],
                null,
                2
            )
        );

        return response.text;
    };


    async buildPrompt(profileContext) {

        const prompt = `You are an expert.
                        Give me prompt to list out the job that are available in india according to profile

                        Required in text format:                        

                        profileContext:

                        ${profileContext}
                        
                        Generate 5 job search titles.
                        Return JSON array only.`;

        const response = await ai.models.generateContent({ model: "gemini-3.5-flash", contents: prompt });

        console.log(
            JSON.stringify(
                response
            )
        );

        return response;
    }


}

module.exports = new GeminiService();