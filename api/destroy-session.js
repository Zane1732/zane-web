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

    const { sessionId } = req.body || {};
    
    if (!sessionId || typeof sessionId !== 'string') {
      return res.status(400).json({ 
        error: "Invalid request: sessionId is required" 
      });
    }

    const destroyUrl = `${HYPERBEAM_API_URL}/${sessionId}`;
    
    console.log(`Destroying session: ${sessionId}`);
    
    const response = await fetch(destroyUrl, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
      },
    });

    if (!response.ok && response.status !== 404) {
      const errorText = await response.text();
      console.error("Hyperbeam API error:", response.status, errorText);
    }

    console.log(`Session destroyed: ${sessionId}`);

    res.status(200).json({ 
      success: true,
      message: "Session destroyed successfully" 
    });
    
  } catch (error) {
    console.error("Error destroying session:", error);
    res.status(500).json({ 
      error: "Failed to destroy session",
      message: error.message 
    });
  }
}
