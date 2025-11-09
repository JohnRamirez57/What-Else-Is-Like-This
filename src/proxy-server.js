import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import axios from "axios";
//node proxy-server.js
const app = express();
app.use(cors());  

const API_KEY = //get your api key for free at the tasteDive website

app.get("/api/tastedive", async (req, res) => {
  const { q, type = "", info = 1, limit = 10 } = req.query;
  if (!q) return res.status(400).json({ error: "Missing query parameter 'q'" });

  console.log(`Received request: q=${q}, type=${type}, info=${info}, limit=${limit}`);
  const url = `https://tastedive.com/api/similar`;
  try {
    const params = {
      q,
      info,
      limit,
      k: API_KEY
    };
    
    if (type && type.trim() !== "" && type !== "undefined" && type !== "null") {
      params.type = type;
    }
    
    console.log("Sending params:", params);
    const response = await axios.get(url, { params });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch from TasteDive", details: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});