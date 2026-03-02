const tipsData = [
  {
    id: 'tip-1',
    category: 'General Wellness',
    title: 'Hydration First',
    description: 'Drink at least 7-8 glasses of water daily to support energy, digestion, and temperature balance.',
  },
  {
    id: 'tip-2',
    category: 'Heart Care',
    title: 'Daily 30-Minute Walk',
    description: 'A brisk walk can improve heart health, reduce stress, and support better blood pressure.',
  },
  {
    id: 'tip-3',
    category: 'Diabetes Care',
    title: 'Balanced Plate',
    description: 'Use a balanced plate: half vegetables, a quarter protein, and a quarter whole grains.',
  },
  {
    id: 'tip-4',
    category: 'Mental Health',
    title: 'Sleep Routine',
    description: 'Aim for 7-9 hours of consistent sleep and avoid screens right before bedtime.',
  },
  {
    id: 'tip-5',
    category: 'Prevention',
    title: 'Regular Checkups',
    description: 'Book routine checkups every 6-12 months even when you feel healthy.',
  },
  {
    id: 'tip-6',
    category: 'Nutrition',
    title: 'Fiber Rich Food',
    description: 'Incorporate beans, lentils, and oats into your diet for better digestion and stable blood sugar.',
  },
  {
    id: 'tip-7',
    category: 'Mental Health',
    title: 'Mindful Breathing',
    description: 'Take 5 minutes each day to practice deep, mindful breathing to reduce cortisol and stress.',
  },
  {
    id: 'tip-8',
    category: 'Bones & Joints',
    title: 'Calcium & Vitamin D',
    description: 'Ensure adequate intake of dairy or fortified alternatives and brief sun exposure for bone strength.',
  },
  {
    id: 'tip-9',
    category: 'Skin Care',
    title: 'Daily Sunscreen',
    description: 'Apply SPF daily to protect your skin from harmful UV rays and prevent premature aging.',
  },
  {
    id: 'tip-10',
    category: 'General Wellness',
    title: 'Limit Processed Sugar',
    description: 'Reducing sugar intake can lower inflammation and improve your long-term metabolic health.',
  },
];

const getHealthTips = async (req, res) => {
  const { category } = req.query;

  const filteredTips = category
    ? tipsData.filter((item) => item.category.toLowerCase() === String(category).toLowerCase())
    : tipsData;

  return res.status(200).json({ tips: filteredTips });
};

module.exports = {
  getHealthTips,
};
