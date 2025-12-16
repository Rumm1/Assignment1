const express = require("express");
const router = express.Router();
const path = require("path");
const { calculateBMI, calculateFatIndex, getCategoryInfo } = require("../utils/calculations");

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "index.html"));
});

router.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

router.post("/calculate-bmi", (req, res) => {
  try {
    const { weight, height, waist } = req.body;
    
    const errors = [];
    
    if (!weight || isNaN(weight) || weight <= 0 || weight > 300) {
      errors.push("Weight must be between 1 and 300 kg");
    }
    
    if (!height || isNaN(height) || height <= 0.5 || height > 2.5) {
      errors.push("Height must be between 0.5 and 2.5 meters");
    }
    
    if (!waist || isNaN(waist) || waist <= 30 || waist > 200) {
      errors.push("Waist must be between 30 and 200 cm");
    }
    
    if (errors.length > 0) {
      return res.status(400).send(`
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <link rel="stylesheet" href="/style.css">
        </head>
        <body>
          <div class="container">
            <div class="card">
              <h2 style="color: var(--danger)">Validation Error</h2>
              <ul style="color: var(--danger); margin: 20px 0;">${errors.map(error => `<li>${error}</li>`).join("")}</ul>
              <a href="/" class="btn" style="margin-top: 20px">Try Again</a>
            </div>
          </div>
        </body>
        </html>
      `);
    }
    
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);
    const waistNum = parseFloat(waist);
    
    const bmi = calculateBMI(weightNum, heightNum);
    const fatIndex = calculateFatIndex(waistNum, heightNum);
    const categoryInfo = getCategoryInfo(bmi);
    const fatStatus = fatIndex < 0.5 ? "Healthy" : fatIndex < 0.6 ? "Moderate Risk" : "High Risk";
    const fatColor = fatIndex < 0.5 ? "#2ecc71" : fatIndex < 0.6 ? "#f1c40f" : "#e74c3c";
    
    const resultHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Your Health Results</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container">
        <div class="card result-card">
          <h1 style="background: linear-gradient(135deg, ${categoryInfo.color}, ${categoryInfo.color}99); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
            Health Report
          </h1>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 32px 0;">
            <div class="metric" style="background: linear-gradient(135deg, ${categoryInfo.color}15, ${categoryInfo.color}05);">
              <div class="metric-info">
                <div class="result-label">BMI Score</div>
                <div class="result-value" style="color: ${categoryInfo.color}">${bmi.toFixed(1)}</div>
                <strong style="color: ${categoryInfo.color}">${categoryInfo.category}</strong>
              </div>
            </div>
            
            <div class="metric" style="background: linear-gradient(135deg, ${fatColor}15, ${fatColor}05);">
              <div class="metric-info">
                <div class="result-label">Fat Index</div>
                <div class="result-value" style="color: ${fatColor}">${fatIndex.toFixed(2)}</div>
                <strong style="color: ${fatColor}">${fatStatus}</strong>
              </div>
            </div>
          </div>
          
          <div style="text-align: left; margin: 32px 0;">
            <h3>Health Recommendations</h3>
            <p style="margin: 16px 0; color: var(--gray);">${categoryInfo.description}</p>
            
            <ul class="tips-list">
              ${categoryInfo.tips.map(tip => `<li>${tip}</li>`).join("")}
            </ul>
          </div>
          
          <div style="margin-top: 32px; padding-top: 24px; border-top: 2px solid var(--light);">
            <p style="font-size: 0.9rem; color: var(--gray); margin-bottom: 16px;">
              <strong>Disclaimer:</strong> These results are estimates. Individual health varies based on age, gender, muscle mass, and other factors.
            </p>
            
            <div style="display: flex; gap: 16px; justify-content: center;">
              <a href="/" class="btn" style="flex: 1; text-align: center;">
                <span class="btn-text">Calculate Again</span>
              </a>
              
              <button onclick="window.print()" class="btn" style="flex: 1; background: var(--gray);">
                <span class="btn-text">Print Report</span>
              </button>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p>Regular health checkups are important. Consult a healthcare professional for personalized advice.</p>
        </div>
      </div>
      
      <script>
        document.addEventListener('DOMContentLoaded', function() {
          const values = document.querySelectorAll('.result-value');
          values.forEach(value => {
            value.style.animation = 'pulse 2s infinite';
          });
        });
      </script>
    </body>
    </html>
    `;
    
    res.send(resultHTML);
    
  } catch (error) {
    console.error("Calculation error:", error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <div class="container">
          <div class="card">
            <h2 style="color: var(--danger)">Server Error</h2>
            <p>Something went wrong. Please try again later.</p>
            <a href="/" class="btn" style="margin-top: 20px">Return Home</a>
          </div>
        </div>
      </body>
      </html>
    `);
  }
});

module.exports = router;