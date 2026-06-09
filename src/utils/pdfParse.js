const fs = require('fs');
const { PDFParse } = require('pdf-parse');

const extractPDFContext = async (filePath) => {
    try {
        if (!fs.existsSync(filePath)) {
            throw new Error(`File not found: ${filePath}`);
        }

        const buffer = fs.readFileSync(filePath);

        if (buffer.length === 0) {
            throw new Error("File is empty");
        }

        const parser = new PDFParse({ data: buffer }); 
        const result = await parser.getText();        

        if (!result.text || result.text.trim().length === 0) {
            console.warn("No text found in PDF. Pages:", result.numpages);
            return {
                text: "[No text content found in PDF]",
                metadata: {
                    pages: result.numpages,
                    title: result.info?.Title || "N/A",
                    author: result.info?.Author || "N/A"
                }
            };
        }

        return {
            text: result.text,
            metadata: {
                pages: result.numpages,
                title: result.info?.Title || "N/A",
                author: result.info?.Author || "N/A"
            }
        };

    } catch (error) {
        console.error("PDF Extraction Error:", error.message);
        throw error;
    }
};

module.exports = { extractPDFContext };