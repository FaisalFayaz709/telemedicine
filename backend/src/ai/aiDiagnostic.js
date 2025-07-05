const natural = require('natural');

const tokenizer = new natural.WordTokenizer();
const classifier = new natural.BayesClassifier();

const trainingData = [
  { symptoms: 'fever headache fatigue', diagnosis: 'flu' },
  { symptoms: 'cough sore throat runny nose', diagnosis: 'cold' },
  { symptoms: 'chest pain shortness of breath', diagnosis: 'heart condition' },
  { symptoms: 'nausea vomiting diarrhea', diagnosis: 'gastroenteritis' },
  { symptoms: 'joint pain swelling stiffness', diagnosis: 'arthritis' },
  { symptoms: 'dizziness vertigo balance problems', diagnosis: 'vertigo' },
  { symptoms: 'rash itching redness', diagnosis: 'skin condition' },
  { symptoms: 'anxiety depression mood changes', diagnosis: 'mental health' },
  { symptoms: 'high fever chills body aches', diagnosis: 'flu' },
  { symptoms: 'congestion sneezing watery eyes', diagnosis: 'cold' },
  { symptoms: 'irregular heartbeat chest tightness', diagnosis: 'heart condition' },
  { symptoms: 'abdominal pain bloating gas', diagnosis: 'gastroenteritis' },
  { symptoms: 'morning stiffness joint tenderness', diagnosis: 'arthritis' },
  { symptoms: 'spinning sensation nausea', diagnosis: 'vertigo' },
  { symptoms: 'dry skin flaking patches', diagnosis: 'skin condition' },
  { symptoms: 'panic attacks insomnia', diagnosis: 'mental health' },
  { symptoms: 'weight loss night sweats cough', diagnosis: 'tuberculosis' },
  { symptoms: 'frequent urination excessive thirst', diagnosis: 'diabetes' },
  { symptoms: 'blurred vision eye pain', diagnosis: 'eye infection' },
  { symptoms: 'ear pain hearing loss', diagnosis: 'ear infection' },
  { symptoms: 'runny nose sneezing', diagnosis: 'allergy' },
  { symptoms: 'itchy eyes watery eyes', diagnosis: 'allergy' },
  { symptoms: 'back pain muscle spasms', diagnosis: 'muscle strain' },
  { symptoms: 'burning urination pelvic pain', diagnosis: 'urinary tract infection' },
  { symptoms: 'swollen glands sore throat', diagnosis: 'tonsillitis' },
  { symptoms: 'yellow skin yellow eyes', diagnosis: 'jaundice' },
  { symptoms: 'persistent cough blood in sputum', diagnosis: 'lung cancer' },
  { symptoms: 'memory loss confusion', diagnosis: 'dementia' },
  { symptoms: 'tremor slow movement', diagnosis: 'parkinson disease' },
  { symptoms: 'severe headache vision changes', diagnosis: 'migraine' },
  { symptoms: 'sensitivity to light sound', diagnosis: 'migraine' },
  { symptoms: 'chest pain radiating to arm', diagnosis: 'heart attack' },
  { symptoms: 'palpitations sweating', diagnosis: 'panic attack' },
  { symptoms: 'difficulty breathing wheezing', diagnosis: 'asthma' },
  { symptoms: 'persistent sadness hopelessness', diagnosis: 'depression' },
  { symptoms: 'loss of interest fatigue', diagnosis: 'depression' },
  { symptoms: 'irritability mood swings', diagnosis: 'bipolar disorder' },
  { symptoms: 'weight gain fatigue', diagnosis: 'hypothyroidism' },
  { symptoms: 'weight loss rapid heartbeat', diagnosis: 'hyperthyroidism' },
  { symptoms: 'abdominal cramps diarrhea', diagnosis: 'food poisoning' },
  { symptoms: 'vomiting after eating', diagnosis: 'food poisoning' },
  { symptoms: 'painful urination blood in urine', diagnosis: 'kidney stones' },
  { symptoms: 'lower back pain fever', diagnosis: 'kidney infection' },
  { symptoms: 'swollen ankles shortness of breath', diagnosis: 'heart failure' },
  { symptoms: 'persistent cough chest pain', diagnosis: 'bronchitis' },
  { symptoms: 'wheezing shortness of breath', diagnosis: 'bronchitis' },
  { symptoms: 'itchy scalp dandruff', diagnosis: 'seborrheic dermatitis' },
  { symptoms: 'hair loss patchy bald spots', diagnosis: 'alopecia' },
  { symptoms: 'painful blisters mouth', diagnosis: 'herpes simplex' },
  { symptoms: 'painful urination genital sores', diagnosis: 'herpes simplex' },
  { symptoms: 'muscle pain fever', diagnosis: 'dengue' },
  { symptoms: 'joint pain rash', diagnosis: 'dengue' },
  { symptoms: 'high fever severe headache', diagnosis: 'malaria' },
  { symptoms: 'chills sweating', diagnosis: 'malaria' },
  { symptoms: 'persistent cough fever', diagnosis: 'pneumonia' },
  { symptoms: 'chest pain difficulty breathing', diagnosis: 'pneumonia' },
  { symptoms: 'abdominal pain jaundice', diagnosis: 'hepatitis' },
  { symptoms: 'dark urine fatigue', diagnosis: 'hepatitis' },
  { symptoms: 'painful periods heavy bleeding', diagnosis: 'endometriosis' },
  { symptoms: 'pelvic pain infertility', diagnosis: 'endometriosis' },
  { symptoms: 'frequent headaches vision problems', diagnosis: 'brain tumor' },
  { symptoms: 'seizures personality changes', diagnosis: 'brain tumor' },
  { symptoms: 'numbness tingling hands', diagnosis: 'carpal tunnel syndrome' },
  { symptoms: 'wrist pain hand weakness', diagnosis: 'carpal tunnel syndrome' },
  { symptoms: 'swollen joints morning stiffness', diagnosis: 'rheumatoid arthritis' },
  { symptoms: 'joint deformity fatigue', diagnosis: 'rheumatoid arthritis' },
  { symptoms: 'shortness of breath cough', diagnosis: 'covid-19' },
  { symptoms: 'loss of taste smell', diagnosis: 'covid-19' },
  { symptoms: 'sore throat fever', diagnosis: 'strep throat' },
  { symptoms: 'swollen tonsils white patches', diagnosis: 'strep throat' },
  { symptoms: 'itchy skin hives', diagnosis: 'allergic reaction' },
  { symptoms: 'swelling difficulty breathing', diagnosis: 'allergic reaction' },
  { symptoms: 'painful red eye', diagnosis: 'conjunctivitis' },
  { symptoms: 'watery eyes discharge', diagnosis: 'conjunctivitis' },
  { symptoms: 'frequent urination burning', diagnosis: 'bladder infection' },
  { symptoms: 'lower abdominal pain', diagnosis: 'bladder infection' },
  { symptoms: 'muscle weakness fatigue', diagnosis: 'multiple sclerosis' },
  { symptoms: 'vision loss numbness', diagnosis: 'multiple sclerosis' },
  { symptoms: 'persistent cough night sweats', diagnosis: 'tuberculosis' },
  { symptoms: 'weight loss fever', diagnosis: 'tuberculosis' },
  { symptoms: 'difficulty swallowing heartburn', diagnosis: 'acid reflux' },
  { symptoms: 'chest pain after eating', diagnosis: 'acid reflux' },
  { symptoms: 'abdominal pain constipation', diagnosis: 'irritable bowel syndrome' },
  { symptoms: 'bloating diarrhea', diagnosis: 'irritable bowel syndrome' },
  { symptoms: 'painful urination fever', diagnosis: 'prostatitis' },
  { symptoms: 'pelvic pain lower back pain', diagnosis: 'prostatitis' },
  { symptoms: 'persistent sadness fatigue', diagnosis: 'chronic fatigue syndrome' },
  { symptoms: 'muscle pain sleep problems', diagnosis: 'chronic fatigue syndrome' },
  { symptoms: 'swollen lymph nodes fever', diagnosis: 'mononucleosis' },
  { symptoms: 'sore throat fatigue', diagnosis: 'mononucleosis' },
  { symptoms: 'abdominal pain vomiting', diagnosis: 'appendicitis' },
  { symptoms: 'loss of appetite fever', diagnosis: 'appendicitis' },
  { symptoms: 'painful urination cloudy urine', diagnosis: 'urinary tract infection' },
  { symptoms: 'frequent urge to urinate', diagnosis: 'urinary tract infection' },
  { symptoms: 'muscle cramps weakness', diagnosis: 'electrolyte imbalance' },
  { symptoms: 'irregular heartbeat confusion', diagnosis: 'electrolyte imbalance' },
  { symptoms: 'persistent cough wheezing', diagnosis: 'asthma' },
  { symptoms: 'shortness of breath chest tightness', diagnosis: 'asthma' },
  { symptoms: 'painful swallowing sore throat', diagnosis: 'pharyngitis' },
  { symptoms: 'red swollen throat', diagnosis: 'pharyngitis' },
  { symptoms: 'painful urination lower back pain', diagnosis: 'kidney infection' },
  { symptoms: 'fever chills nausea', diagnosis: 'kidney infection' },
  { symptoms: 'persistent diarrhea weight loss', diagnosis: 'celiac disease' },
  { symptoms: 'abdominal pain bloating', diagnosis: 'celiac disease' },
  { symptoms: 'muscle pain joint pain', diagnosis: 'lupus' },
  { symptoms: 'fatigue skin rash', diagnosis: 'lupus' },
  { symptoms: 'persistent cough blood in sputum', diagnosis: 'lung cancer' },
  { symptoms: 'chest pain weight loss', diagnosis: 'lung cancer' },
  { symptoms: 'abdominal pain jaundice', diagnosis: 'pancreatitis' },
  { symptoms: 'nausea vomiting', diagnosis: 'pancreatitis' },
  { symptoms: 'persistent cough fever', diagnosis: 'bronchitis' },
  { symptoms: 'chest pain shortness of breath', diagnosis: 'bronchitis' },
  { symptoms: 'muscle pain fever', diagnosis: 'influenza' },
  { symptoms: 'chills headache', diagnosis: 'influenza' },
  { symptoms: 'persistent cough sore throat', diagnosis: 'laryngitis' },
  { symptoms: 'hoarseness loss of voice', diagnosis: 'laryngitis' },
  { symptoms: 'painful urination fever', diagnosis: 'pyelonephritis' },
  { symptoms: 'flank pain nausea', diagnosis: 'pyelonephritis' },
  { symptoms: 'persistent cough chest pain', diagnosis: 'pleurisy' },
  { symptoms: 'shortness of breath fever', diagnosis: 'pleurisy' },
  { symptoms: 'muscle pain fatigue', diagnosis: 'fibromyalgia' },
  { symptoms: 'sleep problems memory issues', diagnosis: 'fibromyalgia' },
  { symptoms: 'persistent cough fever', diagnosis: 'whooping cough' },
  { symptoms: 'vomiting exhaustion', diagnosis: 'whooping cough' },
  { symptoms: 'abdominal pain diarrhea', diagnosis: 'gastroenteritis' },
  { symptoms: 'nausea vomiting', diagnosis: 'gastroenteritis' },
  { symptoms: 'joint pain swelling', diagnosis: 'arthritis' },
  { symptoms: 'stiffness fatigue', diagnosis: 'arthritis' }
];

trainingData.forEach(item => {
  classifier.addDocument(item.symptoms, item.diagnosis);
});
classifier.train();

function analyzeSymptoms(symptoms) {
  const tokens = tokenizer.tokenize(symptoms.toLowerCase());
  const diagnosis = classifier.classify(tokens);
  const classifications = classifier.getClassifications(tokens);
  const confidence = classifications[0].value;

  let suggestions = [];
  switch (diagnosis) {
    case 'flu':
      suggestions = [
        'Rest well and stay hydrated',
        'Take over-the-counter pain relievers',
        'Monitor your temperature',
        'Seek medical attention if symptoms worsen'
      ];
      break;
    case 'cold':
      suggestions = [
        'Rest well and stay hydrated',
        'Take over-the-counter cold medicine',
        'Use a humidifier',
        'Get plenty of sleep'
      ];
      break;
    case 'heart condition':
      suggestions = [
        'Seek immediate medical attention',
        'Call emergency services if severe',
        'Avoid strenuous activity',
        'Stay calm and rest'
      ];
      break;
    case 'gastroenteritis':
      suggestions = [
        'Stay hydrated with clear fluids',
        'Rest your stomach',
        'Avoid dairy and spicy foods',
        'Seek medical attention if symptoms persist'
      ];
      break;
    case 'arthritis':
      suggestions = [
        'Apply ice or heat to affected joints',
        'Take prescribed pain medication',
        'Gentle exercise and stretching',
        'Consult a rheumatologist'
      ];
      break;
    case 'vertigo':
      suggestions = [
        'Move slowly and carefully',
        'Avoid sudden head movements',
        'Stay hydrated',
        'Consult a doctor if symptoms persist'
      ];
      break;
    case 'skin condition':
      suggestions = [
        'Keep the area clean and dry',
        'Avoid scratching',
        'Use prescribed topical treatments',
        'Consult a dermatologist if severe'
      ];
      break;
    case 'mental health':
      suggestions = [
        'Practice stress-reduction techniques',
        'Maintain a regular sleep schedule',
        'Consider speaking with a mental health professional',
        'Stay connected with friends and family'
      ];
      break;
    default:
      suggestions = ['Consult a doctor for further evaluation'];
  }

  return {
    diagnosis,
    confidence: confidence.toFixed(2),
    suggestions,
    severity: confidence > 0.7 ? 'high' : confidence > 0.4 ? 'medium' : 'low'
  };
}

module.exports = { analyzeSymptoms }; 