function calculateBMI(weight, height) {
  if (height <= 0) throw new Error("Height must be greater than 0");
  return weight / (height * height);
}

function calculateFatIndex(waist, height) {
  if (height <= 0) throw new Error("Height must be greater than 0");
  return waist / height;
}

function getCategoryInfo(bmi) {
  if (bmi < 18.5) {
    return {
      category: "Underweight",
      color: "#3498db",
      description: "You may need to gain weight for optimal health",
      tips: [
        "Increase calorie intake with nutrient-dense foods",
        "Incorporate strength training to build muscle",
        "Eat regular meals and healthy snacks",
        "Consult a nutritionist for personalized advice"
      ]
    };
  } else if (bmi < 25) {
    return {
      category: "Normal Weight",
      color: "#2ecc71",
      description: "Great! Maintain your healthy lifestyle",
      tips: [
        "Continue balanced diet and regular exercise",
        "Stay hydrated with 2-3 liters of water daily",
        "Get 7-8 hours of quality sleep each night",
        "Manage stress through mindfulness or hobbies"
      ]
    };
  } else if (bmi < 30) {
    return {
      category: "Overweight",
      color: "#f1c40f",
      description: "Consider gradual weight loss for better health",
      tips: [
        "Reduce processed foods and sugary drinks",
        "Incorporate 30 minutes of daily activity",
        "Practice portion control at meals",
        "Track your food intake for awareness"
      ]
    };
  } else {
    return {
      category: "Obese",
      color: "#e74c3c",
      description: "Consult healthcare provider for guidance",
      tips: [
        "Schedule an appointment with your doctor",
        "Start with light exercise like walking",
        "Focus on sustainable lifestyle changes",
        "Consider working with a dietitian"
      ]
    };
  }
}

module.exports = {
  calculateBMI,
  calculateFatIndex,
  getCategoryInfo
};