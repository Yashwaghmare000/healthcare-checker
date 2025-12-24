export const diseaseDatabase = {
  cold: {
    name: 'Common Cold',
    symptoms: ['Sore throat', 'Runny nose', 'Sneezing', 'Cough', 'Mild fever', 'Headache'],
    description: 'The common cold is a viral infection that affects the upper respiratory tract. It is highly contagious and spreads through respiratory droplets.',
    riskFactors: [
      'Weak immune system',
      'Exposure to infected individuals',
      'Cold weather',
      'Stress and fatigue'
    ],
    recommendations: [
      'Get plenty of rest',
      'Stay hydrated with water, tea, or warm liquids',
      'Use over-the-counter pain relievers for discomfort',
      'Gargle with salt water for sore throat',
      'Use a humidifier to ease congestion'
    ],
    whenToSeekHelp: 'Consult a doctor if symptoms persist for more than 10 days or if you develop severe symptoms such as difficulty breathing or high fever.',
    urgency: 'mild'
  },

  flu: {
    name: 'Influenza (Flu)',
    symptoms: ['High fever', 'Body aches', 'Fatigue', 'Cough', 'Headache', 'Sore throat', 'Chills'],
    description: 'The flu is a contagious respiratory illness caused by influenza viruses. It typically appears suddenly and causes more severe symptoms than a cold.',
    riskFactors: [
      'Age (elderly or very young)',
      'Chronic medical conditions',
      'Pregnancy',
      'Compromised immune system',
      'Seasonal exposure'
    ],
    recommendations: [
      'Rest and stay home to prevent spreading',
      'Stay hydrated',
      'Take antiviral medications if prescribed early',
      'Use over-the-counter pain relievers',
      'Get vaccinated annually'
    ],
    whenToSeekHelp: 'Seek immediate medical help if you experience difficulty breathing, chest pain, severe weakness, or confusion.',
    urgency: 'moderate'
  },

  allergies: {
    name: 'Allergic Reactions',
    symptoms: ['Sneezing', 'Itchy eyes', 'Runny nose', 'Cough', 'Skin rash', 'Itching'],
    description: 'Allergies occur when the immune system reacts to a harmless substance as if it were a threat, causing various symptoms.',
    riskFactors: [
      'Family history of allergies',
      'Environmental factors (pollen, dust)',
      'Pet dander',
      'Certain foods',
      'Seasonal changes'
    ],
    recommendations: [
      'Identify and avoid allergen triggers',
      'Use antihistamine medications',
      'Keep your living space clean',
      'Consider allergy testing',
      'Use air purifiers'
    ],
    whenToSeekHelp: 'Seek emergency help if you have difficulty breathing, swelling of lips/throat (anaphylaxis), or severe allergic reactions.',
    urgency: 'mild'
  },

  asthma: {
    name: 'Asthma',
    symptoms: ['Shortness of breath', 'Chest tightness', 'Cough', 'Wheezing', 'Difficulty breathing'],
    description: 'Asthma is a chronic respiratory disease characterized by inflammation and narrowing of the airways, making it difficult to breathe.',
    riskFactors: [
      'Family history of asthma',
      'Environmental pollutants',
      'Exercise',
      'Stress',
      'Cold air exposure',
      'Allergies'
    ],
    recommendations: [
      'Use prescribed inhalers regularly',
      'Avoid known triggers',
      'Monitor peak flow rates',
      'Stay active but avoid triggers during exercise',
      'Keep medications nearby'
    ],
    whenToSeekHelp: 'Seek emergency care if you have severe shortness of breath, chest pain, or inability to speak in complete sentences.',
    urgency: 'severe'
  },

  bronchitis: {
    name: 'Acute Bronchitis',
    symptoms: ['Persistent cough', 'Mucus/Phlegm', 'Mild fever', 'Fatigue', 'Shortness of breath'],
    description: 'Bronchitis is inflammation of the tubes in the lungs that carry air. Acute bronchitis usually follows an upper respiratory infection.',
    riskFactors: [
      'Recent cold or flu',
      'Smoking',
      'Air pollution',
      'Weakened immune system',
      'Chronic lung disease'
    ],
    recommendations: [
      'Get adequate rest',
      'Stay hydrated',
      'Use a humidifier',
      'Avoid smoking and secondhand smoke',
      'Use cough medicine if needed',
      'Eat nutritious foods'
    ],
    whenToSeekHelp: 'Seek medical attention if cough lasts more than 3 weeks, you cough up blood, or have difficulty breathing.',
    urgency: 'moderate'
  },

  gastroenteritis: {
    name: 'Gastroenteritis (Food Poisoning/Stomach Flu)',
    symptoms: ['Nausea', 'Vomiting', 'Diarrhea', 'Stomach cramps', 'Mild fever', 'Loss of appetite'],
    description: 'Gastroenteritis is inflammation of the stomach and intestines, usually caused by viral or bacterial infection. It often causes sudden onset symptoms.',
    riskFactors: [
      'Contaminated food or water',
      'Poor hygiene',
      'Viral infection spread',
      'Traveling to high-risk areas',
      'Weak immune system'
    ],
    recommendations: [
      'Drink clear fluids to stay hydrated',
      'Eat bland foods (crackers, toast, rice)',
      'Avoid dairy and greasy foods',
      'Take oral rehydration solutions',
      'Rest until symptoms improve',
      'Wash hands frequently'
    ],
    whenToSeekHelp: 'Seek medical help if you have severe dehydration, bloody stools, severe abdominal pain, or symptoms lasting more than a week.',
    urgency: 'moderate'
  },

  diabetes: {
    name: 'Diabetes',
    symptoms: ['Excessive thirst', 'Frequent urination', 'Fatigue', 'Blurred vision', 'Weight loss', 'Slow healing'],
    description: 'Diabetes is a metabolic disorder where the body cannot properly regulate blood sugar levels. It can be Type 1 or Type 2.',
    riskFactors: [
      'Family history',
      'Obesity',
      'Sedentary lifestyle',
      'Poor diet',
      'Age',
      'Pregnancy complications'
    ],
    recommendations: [
      'Monitor blood sugar regularly',
      'Follow a balanced diet',
      'Exercise regularly',
      'Take prescribed medications',
      'Reduce sugar intake',
      'Have regular medical checkups'
    ],
    whenToSeekHelp: 'Seek emergency help if you experience confusion, severe weakness, difficulty breathing, or loss of consciousness (diabetic emergency).',
    urgency: 'severe'
  },

  migraine: {
    name: 'Migraine Headache',
    symptoms: ['Severe headache', 'Nausea', 'Vomiting', 'Sensitivity to light', 'Sensitivity to sound', 'Throbbing pain'],
    description: 'A migraine is a neurological condition characterized by intense, debilitating headaches often accompanied by sensitivity to light and sound.',
    riskFactors: [
      'Hormonal changes',
      'Stress',
      'Certain foods',
      'Sleep disturbances',
      'Environmental factors',
      'Family history'
    ],
    recommendations: [
      'Rest in a dark, quiet room',
      'Apply cold or warm compress',
      'Take over-the-counter pain relievers',
      'Stay hydrated',
      'Identify and avoid triggers',
      'Consider migraine-specific medications'
    ],
    whenToSeekHelp: 'Seek medical help if this is your worst headache ever, headache is accompanied by fever/stiff neck, or symptoms are new or unusual.',
    urgency: 'moderate'
  },

  anxiety: {
    name: 'Anxiety Disorder',
    symptoms: ['Excessive worry', 'Nervousness', 'Restlessness', 'Difficulty concentrating', 'Rapid heartbeat', 'Trembling', 'Sweating'],
    description: 'Anxiety disorders involve persistent, excessive worry about daily situations, affecting physical and mental health.',
    riskFactors: [
      'Stress',
      'Family history',
      'Trauma',
      'Physical health conditions',
      'Caffeine intake',
      'Sleep deprivation'
    ],
    recommendations: [
      'Practice relaxation techniques (deep breathing)',
      'Regular exercise',
      'Limit caffeine',
      'Maintain regular sleep schedule',
      'Seek professional counseling',
      'Avoid stress triggers'
    ],
    whenToSeekHelp: 'Consult a mental health professional if anxiety significantly impacts daily functioning or if you have thoughts of self-harm.',
    urgency: 'moderate'
  },

  depression: {
    name: 'Depression',
    symptoms: ['Persistent sadness', 'Loss of interest', 'Fatigue', 'Sleep problems', 'Difficulty concentrating', 'Feelings of worthlessness'],
    description: 'Depression is a mental health condition characterized by persistent sadness and loss of interest in activities, affecting overall quality of life.',
    riskFactors: [
      'Family history',
      'Life stress',
      'Major life changes',
      'Physical health issues',
      'Isolation',
      'Substance abuse'
    ],
    recommendations: [
      'Seek professional mental health treatment',
      'Stay physically active',
      'Maintain social connections',
      'Practice self-care',
      'Set realistic goals',
      'Avoid alcohol and drugs'
    ],
    whenToSeekHelp: 'Seek immediate help if you have thoughts of suicide, self-harm, or feel completely hopeless. Call emergency services or a suicide helpline.',
    urgency: 'severe'
  },

  arthritis: {
    name: 'Arthritis',
    symptoms: ['Joint pain', 'Joint stiffness', 'Swelling', 'Reduced range of motion', 'Warmth around joints', 'Redness'],
    description: 'Arthritis is inflammation of one or more joints, causing pain and stiffness. Common types include osteoarthritis and rheumatoid arthritis.',
    riskFactors: [
      'Age',
      'Family history',
      'Previous joint injury',
      'Obesity',
      'Lack of exercise',
      'Female gender (for rheumatoid arthritis)'
    ],
    recommendations: [
      'Apply ice or heat to joints',
      'Take over-the-counter pain relievers',
      'Do gentle exercises',
      'Maintain healthy weight',
      'Use assistive devices if needed',
      'Consider physical therapy'
    ],
    whenToSeekHelp: 'Consult a doctor if joint pain persists, worsens, or limits your activities. Seek urgent care if you have severe swelling or cannot move the joint.',
    urgency: 'mild'
  },

  hypertension: {
    name: 'High Blood Pressure (Hypertension)',
    symptoms: ['Often no symptoms', 'Headache', 'Shortness of breath', 'Nosebleeds', 'Chest discomfort'],
    description: 'Hypertension occurs when blood pressure is consistently elevated (above 130/80 mmHg), increasing the risk of heart disease and stroke.',
    riskFactors: [
      'Age',
      'Family history',
      'Obesity',
      'Sedentary lifestyle',
      'High salt intake',
      'Stress',
      'Alcohol use'
    ],
    recommendations: [
      'Monitor blood pressure regularly',
      'Reduce salt intake',
      'Exercise at least 30 minutes daily',
      'Maintain healthy weight',
      'Reduce stress',
      'Limit alcohol',
      'Take prescribed medications'
    ],
    whenToSeekHelp: 'Seek emergency care if you have severe headache, chest pain, shortness of breath, or vision changes.',
    urgency: 'severe'
  }
};

export const analyzeSyntoms = (selectedSymptoms) => {
  const results = [];

  Object.keys(diseaseDatabase).forEach(key => {
    const disease = diseaseDatabase[key];
    const matches = selectedSymptoms.filter(symptom => 
      disease.symptoms.includes(symptom)
    ).length;

    if (matches > 0) {
      const matchPercentage = Math.round((matches / disease.symptoms.length) * 100);
      results.push({
        ...disease,
        matchPercentage,
        matchCount: matches
      });
    }
  });

  // Sort by match percentage (highest first)
  results.sort((a, b) => b.matchPercentage - a.matchPercentage);

  return results;
};
