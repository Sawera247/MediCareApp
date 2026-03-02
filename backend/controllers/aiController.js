const buildConsultResponse = (message = '') => {
  const text = message.toLowerCase();

  if (text.includes('appointment')) {
    return '📅 **Booking an Appointment:**\n1. Go to the "Home" tab.\n2. Tap "Book Appointment".\n3. Select a doctor (e.g., General Physician, Cardiologist).\n4. Pick a date and time slot.\n5. Confirm your booking.\n*Note: Please arrive 15 minutes early and bring your identity card and any recent medical records.*';
  }

  if (text.includes('headache')) {
    return '💆 **Headache Guidance:**\n- **Tension Headache:** Rest in a quiet, dark room and stay hydrated. Stress management and regular sleep can help.\n- **Migraine:** If you experience light sensitivity or nausea, consult a specialist.\n- **⚠️ Seek Urgent Help if:** The headache is sudden and "the worst ever," or accompanied by a stiff neck, fever, or confusion.';
  }

  if (text.includes('stomach')) {
    return '🤢 **Stomach Pain Advice:**\n- **Mild Pain:** Sip water, avoid solid food for a few hours, and try ginger tea. Avoid spicy or greasy foods.\n- **Bloating/Gas:** Light walking can help release trapped gas.\n- **⚠️ Consult a Doctor if:** Pain is sharp, localized (e.g., lower right), or accompanied by persistent vomiting or blood in stool.';
  }

  if (text.includes('body pain')) {
    return '🦴 **Body Pain & Aches:**\n- **Muscle Strain:** Follow the R.I.C.E method (Rest, Ice, Compression, Elevation).\n- **General Aches:** Often caused by fatigue or viral infections. Gentle stretching and warm baths can provide relief.\n- **⚠️ See a Professional if:** Pain follows a serious injury, is accompanied by swelling, or makes it impossible to move.';
  }

  if (text.includes('fever') || text.includes('cold')) {
    return '🤒 **Fever & Cold Support:**\n- **Hydration:** Drink plenty of water, broth, or electrolyte drinks.\n- **Rest:** Allow your body to recover.\n- **Tracking:** Monitor your temperature every 4-6 hours.\n- **⚠️ Contact Care if:** Fever exceeds 103°F (39.4°C), lasts more than 3 days, or you have severe difficulty breathing.';
  }

  if (text.includes('eye irritation')) {
    return '👁️ **Eye Irritation Tips:**\n- **Dry Eyes:** Use artificial tears and follow the 20-20-20 rule (every 20 mins, look 20 feet away for 20 secs).\n- **Allergies:** Avoid rubbing your eyes; use a cool compress.\n- **⚠️ Warning:** If you experience sudden vision loss, intense pain, or heavy discharge, see an ophthalmologist immediately.';
  }

  if (text.includes('dizziness')) {
    return '😵 **Dizziness & Vertigo:**\n- **Immediate Action:** Sit or lie down immediately to avoid falling. Drink water in case of dehydration.\n- **Causes:** Can range from low blood sugar to ear issues or blood pressure changes.\n- **⚠️ Consult a Doctor if:** Dizziness is frequent, accompanied by hearing loss, or happens when you change positions.';
  }

  if (text.includes('sugar intake')) {
    return '🍬 **Managing Sugar Intake:**\n- **Limits:** The WHO recommends less than 25g (6 teaspoons) of added sugar per day.\n- **Hidden Sugars:** Check labels on sauces, juices, and "low-fat" snacks.\n- **Alternatives:** Use whole fruits to satisfy cravings for sweetness while getting fiber.';
  }

  if (text.includes('healthy diet')) {
    return '🥗 **Healthy Diet Foundations:**\n- **Portion Control:** Use the "Plate Method" (1/2 veggies, 1/4 lean protein, 1/4 whole grains).\n- **Variety:** Eat "the rainbow" of fruits and vegetables for a full range of vitamins.\n- **Consistency:** Eat regular meals to keep your metabolism and energy stable.';
  }

  if (text.includes('better sleep')) {
    return '😴 **Sleep Hygiene Tips:**\n- **Schedule:** Go to bed and wake up at the same time every day, even on weekends.\n- **Environment:** Keep your bedroom cool, dark, and quiet.\n- **Routine:** Avoid screens 1 hour before bed; try reading or a warm bath instead.';
  }

  if (text.includes('flu symptoms')) {
    return '🤧 **Flu Symptoms Alert:**\n- Common signs include high fever, body aches, chills, and extreme fatigue. Unlike a cold, the flu usually hits suddenly.\n- **Treatment:** Antivirals work best if started within 48 hours. Rest and hydration are essential.\n- **⚠️ Prevention:** Get an annual flu vaccine to reduce risk and severity.';
  }

  if (text.includes('blood pressure')) {
    return '💓 **Blood Pressure Facts:**\n- **Normal:** Generally around 120/80 mmHg.\n- **Management:** Reduce sodium (salt) intake, exercise 30 mins daily, and manage stress.\n- **Monitoring:** Track your levels at the same time daily for consistency. Report high readings to your doctor.';
  }

  if (text.includes('heart health')) {
    return '❤️ **Heart Health Essentials:**\n- **Activity:** Aim for 150 minutes of moderate aerobic activity weekly.\n- **Nutrition:** Eat heart-healthy fats (omega-3s found in fish/nuts) and limit trans fats.\n- **Signs:** If you feel chest tightness, unexplained shortness of breath, or palpitations, book a cardiology checkup.';
  }

  if (text.includes('skin allergy')) {
    return '🧴 **Skin Allergy & Rash:**\n- **Relief:** Apply a cool, damp cloth or calamine lotion to itchy areas.\n- **Triggers:** Identify new soaps, detergents, or foods that might have caused the reaction.\n- **⚠️ Seek Help if:** The rash spreads rapidly, causes blistering, or is accompanied by difficulty breathing (anaphylaxis).';
  }

  if (text.includes('mental stress')) {
    return '🧠 **Managing Mental Stress:**\n- **Breathing:** Practice 4-7-8 breathing (inhale 4s, hold 7s, exhale 8s) to calm the nervous system.\n- **Exercise:** Physical activity releases endorphins that act as natural stress relievers.\n- **Talk:** Sharing your feelings with a trusted friend or professional can significantly reduce the mental burden.';
  }

  return 'I can provide general guidance on health topics. For personalized advice or specific symptoms, please tap one of the suggested topics or book an appointment with our specialists.';
};

const consultAI = async (req, res) => {
  const { message } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({ message: 'Consult message is required.' });
  }

  const answer = buildConsultResponse(message);

  return res.status(200).json({
    answer,
  });
};

module.exports = {
  consultAI,
};
