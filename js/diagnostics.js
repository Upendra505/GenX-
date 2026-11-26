const screeningOptions = ['Breast Cancer Screening', 'Pediatric & Children’s Health Packages'];

const diagnosticAliases = new Map([
  ['Digital X-Ray', 'xray radiology'],
  ['2D Echo', 'echocardiogram cardiac'],
  ['ECG', 'ekg electrocardiogram cardiac'],
  ['Ultrasound', 'usg sonography radiology'],
  ['USG Abdomen & Pelvis', 'abdominal and pelvic ultrasound'],
  ['USG Both Breast', 'bilateral breast ultrasound breast screening'],
  ['Chest X-Ray', 'chest xray radiology'],
  ['Breast Cancer Screening', 'breast ultrasound USG both breast'],
  ['Pediatric & Children’s Health Packages', 'paediatric kids child'],
  ['CBC', 'complete blood count'],
  ['CBP', 'complete blood picture'],
  ['FBS', 'fasting blood sugar fasting blood glucose'],
  ['PPBS', 'postprandial blood sugar post prandial blood glucose'],
  ['CUE', 'complete urine examination complete urine analysis'],
  ['LFT', 'liver function test'],
  ['RFT', 'renal function test kidney function test'],
  ['TFT', 'thyroid function test thyroid profile'],
  ['NCS', 'nerve conduction study'],
  ['EEG', 'electroencephalogram']
]);

const testNames = new Map([
  ['Fasting Blood Glucose', 'FBS'],
  ['Post Prandial Blood Glucose', 'PPBS'],
  ['Complete Urine Analysis', 'CUE'],
  ['Liver Function Test', 'LFT'],
  ['USG Abdomen & Pelvis Ultrasound Scan', 'USG Abdomen & Pelvis'],
  ['USG Scan', 'USG']
]);

const individualTests = [...new Set([
  ...PACKAGES.flatMap(pkg => pkg.tests).map(test => testNames.get(test) || test.split(' – ')[0]),
  'FNAC', 'Biopsy', 'EEG', 'NCS', 'Clotting Time', 'Bleeding Time', 'Urea', 'TSH', 'T3', 'T4'
])].filter(test => !GENX.services.some(([name]) => name === test)).sort((a, b) => a.localeCompare(b));

const imagingTests = individualTests.filter(test => /^(usg|ultrasound|chest x-ray|x ray)/i.test(test));
const appointmentGroups = [
  ['Screening & package enquiries', screeningOptions],
  ['Radiology & cardiac diagnostics', [...imagingServices, ...imagingTests]],
  ['Laboratory & other diagnostic services', GENX.services.map(([name]) => name).filter(name => !imagingServices.includes(name))],
  ['Individual tests', [...individualTests.filter(test => !imagingTests.includes(test)), 'Other laboratory test']]
];
