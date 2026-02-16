require('dotenv').config();

async function listModels() {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GOOGLE_API_KEY}`;
    
    const res = await fetch(url);
    const data = await res.json();

    if (data.error) {
      console.error("API Error:", data.error);
      return;
    }

    console.log("✅ Available Models for your API Key:");
    data.models.forEach(m => {
      if (m.supportedGenerationMethods.includes('generateContent')) {
        // Extract just the name (e.g., "gemini-pro")
        const name = m.name.replace('models/', ''); 
        console.log(`- ${name}`);
      }
    });

  } catch (err) {
    console.error("Error:", err.message);
  }
}

listModels();