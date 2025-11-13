const HYPERBEAM_API_URL = "https://engine.hyperbeam.com/v0/vm";

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const apiKey = process.env.HYPERBEAM_API_KEY;
    
    if (!apiKey) {
      console.error("HYPERBEAM_API_KEY not configured");
      return res.status(500).json({ 
        error: "Server configuration error: API key not set" 
      });
    }

    const { url } = req.body || {};
    
    const requestBody = {};
    if (url) {
      if (typeof url !== 'string' || !url.startsWith('http')) {
        return res.status(400).json({ 
          error: "Invalid URL format" 
        });
      }
      requestBody.startUrl = url;
    }

    console.log("Creating Hyperbeam session...");
    
    const response = await fetch(HYPERBEAM_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Hyperbeam API error:", response.status, errorText);
      return res.status(response.status).json({ 
        error: `Failed to create session: ${response.statusText}` 
      });
    }

    const data = await response.json();
    
    console.log(`Session created: ${data.session_id}`);

    res.status(200).json({
      sessionId: data.session_id,
      embedUrl: data.embed_url,
      adminToken: data.admin_token,
    });
    
  } catch (error) {
    console.error("Error creating session:", error);
    res.status(500).json({ 
      error: "Failed to create session",
      message: error.message 
    });
  }
}
