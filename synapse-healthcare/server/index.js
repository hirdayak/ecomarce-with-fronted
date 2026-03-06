const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (optional - uses in-memory data if not connected)
const connectDB = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('MongoDB connected');
    }
  } catch (err) {
    console.log('Using in-memory data store');
  }
};
connectDB();

// In-memory data store (works without MongoDB)
let patients = [
  {id:'PT001',name:'Riya Sen',age:34,gender:'F',dept:'Cardiology',diag:'Acute Chest Pain',doctor:'Dr. Priya Menon',blood:'B+',status:'Critical',admitted:'Feb 28',notes:'Allergic to penicillin'},
  {id:'PT002',name:'Mohan Das',age:58,gender:'M',dept:'Neurology',diag:'Ischemic Stroke',doctor:'Dr. Arjun Kapoor',blood:'O+',status:'Serious',admitted:'Feb 27',notes:'Hypertension, Diabetes'},
  {id:'PT003',name:'Sunita Roy',age:45,gender:'F',dept:'Orthopedics',diag:'Hip Fracture',doctor:'Dr. Sneha Iyer',blood:'A+',status:'Stable',admitted:'Feb 26',notes:'Post-op recovery'},
  {id:'PT004',name:'Vikash Jha',age:23,gender:'M',dept:'Emergency',diag:'Trauma - RTA',doctor:'Dr. Rahul Sharma',blood:'O-',status:'Stable',admitted:'Feb 28',notes:'Road accident victim'},
  {id:'PT005',name:'Kamala Singh',age:67,gender:'F',dept:'Oncology',diag:'Breast Cancer Stage II',doctor:'Dr. Anita Joshi',blood:'AB+',status:'Serious',admitted:'Feb 25',notes:'Chemotherapy cycle 3'},
  {id:'PT006',name:'Rajiv Nair',age:40,gender:'M',dept:'General Medicine',diag:'Typhoid Fever',doctor:'Dr. Priya Menon',blood:'B-',status:'Stable',admitted:'Feb 27',notes:'IV antibiotics'},
];

const doctors = [
  {name:'Dr. Priya Menon',dept:'Cardiology',exp:'14 yrs',rating:4.9,patients:18,emoji:'👩‍⚕️',color:'sg'},
  {name:'Dr. Arjun Kapoor',dept:'Neurology',exp:'11 yrs',rating:4.8,patients:12,emoji:'👨‍⚕️',color:'sb'},
  {name:'Dr. Sneha Iyer',dept:'Orthopedics',exp:'9 yrs',rating:4.7,patients:15,emoji:'👩‍⚕️',color:'so'},
  {name:'Dr. Rahul Sharma',dept:'Emergency',exp:'7 yrs',rating:4.9,patients:22,emoji:'👨‍⚕️',color:'sr'},
  {name:'Dr. Anita Joshi',dept:'Oncology',exp:'16 yrs',rating:4.8,patients:9,emoji:'👩‍⚕️',color:'sg'},
  {name:'Dr. Kiran Reddy',dept:'Pediatrics',exp:'12 yrs',rating:4.6,patients:20,emoji:'👨‍⚕️',color:'sb'},
];

const labReports = [
  {id:'LB0041',patient:'Riya Sen',test:'Cardiac Troponin I',date:'Feb 28',result:'ELEVATED — 2.8 ng/mL',status:'Critical'},
  {id:'LB0040',patient:'Mohan Das',test:'CT Brain (Contrast)',date:'Feb 28',result:'Left MCA infarct',status:'Completed'},
  {id:'LB0039',patient:'Vikash Jha',test:'CBC + Metabolic Panel',date:'Feb 28',result:'WBC 11.2k, Hb 9.8',status:'Completed'},
  {id:'LB0038',patient:'Kamala Singh',test:'PET Scan',date:'Feb 27',result:'Pending radiologist review',status:'Pending'},
  {id:'LB0037',patient:'Rajiv Nair',test:'Widal Test',date:'Feb 27',result:'Positive — 1:160',status:'Completed'},
  {id:'LB0036',patient:'Sunita Roy',test:'Post-op X-Ray',date:'Feb 26',result:'Hardware in situ, healing',status:'Completed'},
];

const drugs = [
  {name:'Aspirin 75mg',class:'Antiplatelet',icon:'💊',stock:85,unit:'tabs',low:false},
  {name:'Metformin 500mg',class:'Antidiabetic',icon:'🔵',stock:12,unit:'tabs',low:true},
  {name:'Lisinopril 10mg',class:'ACE Inhibitor',icon:'💊',stock:60,unit:'tabs',low:false},
  {name:'Atorvastatin 40mg',class:'Statin',icon:'🟡',stock:5,unit:'tabs',low:true},
  {name:'Heparin 5000IU',class:'Anticoagulant',icon:'💉',stock:44,unit:'vials',low:false},
  {name:'Amoxicillin 500mg',class:'Antibiotic',icon:'🟠',stock:78,unit:'caps',low:false},
  {name:'Paracetamol 500mg',class:'Analgesic',icon:'⬜',stock:120,unit:'tabs',low:false},
  {name:'Omeprazole 20mg',class:'PPI',icon:'🔴',stock:8,unit:'caps',low:true},
  {name:'Morphine 10mg/mL',class:'Opioid Analgesic',icon:'💉',stock:22,unit:'amp',low:false},
];

let appointments = [
  {id:1,date:'2025-03-03',time:'09:00',patient:'Riya Sen',doctor:'Dr. Priya Menon',type:'Follow-up'},
  {id:2,date:'2025-03-08',time:'10:30',patient:'Vikash Jha',doctor:'Dr. Rahul Sharma',type:'Check-up'},
  {id:3,date:'2025-03-15',time:'14:00',patient:'Kamala Singh',doctor:'Dr. Anita Joshi',type:'Chemo Cycle 4'},
  {id:4,date:'2025-03-22',time:'16:00',patient:'Rajiv Nair',doctor:'Dr. Priya Menon',type:'Discharge'},
  {id:5,date:'2025-03-28',time:'09:00',patient:'Sunita Roy',doctor:'Dr. Sneha Iyer',type:'Review'},
];

// AI Diagnosis fallback function
function getFallbackDiagnosis(text) {
  const t = text.toLowerCase();
  if (t.includes('chest') || t.includes('cardiac') || t.includes('heart') || t.includes('myocardial')) {
    return `🔬 <strong>SYNAPSE Differential Analysis — Chest Pain</strong><br><br>
<strong>Primary Differentials:</strong><br>
1. 🔴 <strong>Acute Coronary Syndrome (ACS)</strong> — 68% probability<br>
2. 🟡 <strong>GERD / Esophageal Spasm</strong> — 15% probability<br>
3. 🟡 <strong>Pulmonary Embolism</strong> — 12% probability<br><br>
<strong>🚨 Immediate Actions:</strong><br>
• 12-lead ECG within 10 minutes<br>
• Aspirin 325mg STAT (if no contraindication)<br>
• IV access, O₂ if SpO₂ <94%<br>
• Troponin I/T at 0h and 3h<br><br>
<strong>🧪 Investigations:</strong><br>
CBC, BMP, coagulation, CXR, Echo<br><br>
⚕ Confirm diagnosis with attending physician.`;
  }
  if (t.includes('fever') || t.includes('temperature') || t.includes('febrile')) {
    return `🔬 <strong>SYNAPSE Differential Analysis — Fever</strong><br><br>
<strong>Primary Differentials:</strong><br>
1. 🟡 <strong>Bacterial Infection (UTI/Pneumonia)</strong> — 45%<br>
2. 🟡 <strong>Viral Syndrome</strong> — 30% probability<br>
3. 🔴 <strong>Sepsis (if vitals unstable)</strong> — 20% probability<br><br>
<strong>🚨 Immediate Actions:</strong><br>
• Blood cultures × 2 before antibiotics<br>
• Assess for qSOFA score<br>
• CBC, CRP, Procalcitonin<br>
• IV fluids if hypotensive<br><br>
⚕ Confirm diagnosis with attending physician.`;
  }
  if (t.includes('stroke') || t.includes('cerebrovascular') || t.includes('numbness') || t.includes('slurred')) {
    return `🔬 <strong>SYNAPSE Differential Analysis — Stroke Signs</strong><br><br>
<strong>Primary Differentials:</strong><br>
1. 🔴 <strong>Acute Ischemic Stroke</strong> — 72% probability<br>
2. 🟡 <strong>Transient Ischemic Attack (TIA)</strong> — 18% probability<br>
3. 🟡 <strong>Hemorrhagic Stroke</strong> — 10% probability<br><br>
<strong>🚨 IMMEDIATE ACTIONS (Time-Sensitive):</strong><br>
• Activate stroke protocol<br>
• CT Brain immediately (within 25 mins)<br>
• Check last known well (LKW)<br>
• Assess eligibility for tPA/Thrombolysis<br>
• NPO, establish IV access<br><br>
<strong>🧪 Investigations:</strong><br>
CT Brain (non-contrast), CBC, BMP, PT/INR, Type & Screen<br><br>
⚕ Confirm diagnosis with attending physician.`;
  }
  if (t.includes('diabetic') || t.includes('blood sugar') || t.includes('glucose') || t.includes('hyperglycemia')) {
    return `🔬 <strong>SYNAPSE Differential Analysis — Diabetic Alert</strong><br><br>
<strong>Primary Differentials:</strong><br>
1. 🔴 <strong>Diabetic Ketoacidosis (DKA)</strong> — if ketones present<br>
2. 🟡 <strong>Hyperosmolar Hyperglycemic State (HHS)</strong> — 25%<br>
3. 🟡 <strong>Uncontrolled Type 2 Diabetes</strong> — 40%<br><br>
<strong>🚨 Immediate Actions:</strong><br>
• Check blood glucose & ketones<br>
• ABG for pH, bicarbonate<br>
• IV fluids (Normal Saline)<br>
• Insulin drip protocol if DKA<br>
• Monitor electrolytes (K+, Na+)<br><br>
<strong>🧪 Investigations:</strong><br>
CBC, BMP, venous blood gas, HbA1c, Urine ketones<br><br>
⚕ Confirm diagnosis with attending physician.`;
  }
  return `🔬 <strong>SYNAPSE Clinical Assessment</strong><br><br>
Based on the presented clinical picture, I recommend a systematic evaluation approach:<br><br>
<strong>🔍 Key Assessment Areas:</strong><br>
• Complete history & physical examination<br>
• Vital signs trending (last 6 hours)<br>
• Review of current medications<br><br>
<strong>🧪 Baseline Workup:</strong><br>
• CBC with differential<br>
• Complete Metabolic Panel<br>
• Urinalysis + culture if indicated<br>
• Imaging per clinical suspicion<br><br>
<strong>⚡ Consult Triggers:</strong><br>
Deteriorating vitals, altered mental status, or failure to improve within 6h.<br><br>
⚕ Confirm diagnosis with attending physician.`;
}

// Routes

// Auth - Verify Firebase token (simplified for demo)
app.post('/api/auth/verify', (req, res) => {
  const { token, role, email } = req.body;
  // In production, verify with Firebase Admin SDK
  res.json({
    success: true,
    user: {
      email: email || 'user@example.com',
      role: role || 'admin',
      name: email?.split('@')[0] || 'User'
    }
  });
});

// Patients
app.get('/api/patients', (req, res) => {
  res.json(patients);
});

app.get('/api/patients/:id', (req, res) => {
  const patient = patients.find(p => p.id === req.params.id);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
});

app.post('/api/patients', (req, res) => {
  const newId = 'PT' + String(patients.length + 1).padStart(3, '0');
  const newPatient = {
    id: newId,
    ...req.body,
    admitted: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  };
  patients.push(newPatient);
  res.json(newPatient);
});

app.put('/api/patients/:id', (req, res) => {
  const index = patients.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Patient not found' });
  patients[index] = { ...patients[index], ...req.body };
  res.json(patients[index]);
});

app.delete('/api/patients/:id', (req, res) => {
  const index = patients.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Patient not found' });
  patients.splice(index, 1);
  res.json({ success: true });
});

// Doctors
app.get('/api/doctors', (req, res) => {
  res.json(doctors);
});

// Lab Reports
app.get('/api/lab-reports', (req, res) => {
  res.json(labReports);
});

// Pharmacy
app.get('/api/pharmacy', (req, res) => {
  res.json(drugs);
});

// Appointments
app.get('/api/appointments', (req, res) => {
  res.json(appointments);
});

app.post('/api/appointments', (req, res) => {
  const newAppointment = {
    id: appointments.length + 1,
    ...req.body
  };
  appointments.push(newAppointment);
  res.json(newAppointment);
});

// AI Diagnosis
app.post('/api/ai/diagnosis', (req, res) => {
  const { symptoms } = req.body;
  const diagnosis = getFallbackDiagnosis(symptoms || '');
  res.json({ diagnosis });
});

// Dashboard Stats
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    totalPatients: patients.length,
    criticalCases: patients.filter(p => p.status === 'Critical').length,
    doctorsOnDuty: doctors.length,
    pendingReports: labReports.filter(r => r.status === 'Pending').length
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

