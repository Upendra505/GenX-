const PACKAGES=[
{name:'Health Check Package',type:'ESSENTIAL CHECK',mrp:null,price:699,saving:null,tests:['CBP','Creatinine','Total Cholesterol','FBS','PPBS','Complete Urine Analysis','Bilirubin Total & Direct']},
{name:'Master Health Checkup – Male/Female',type:'PREVENTIVE HEALTH',mrp:10500,price:5499,saving:50,tests:['CBC','LFT','RFT','Lipid Profile','HbA1c','Thyroid Profile','CUE','FBS','Iron Studies','PPBS','Vitamin D','Vitamin B12','2D Echo','Chest X-Ray','USG Abdomen & Pelvis','ECG','Serum Calcium']},
{name:'Cardiac Advanced Profile',type:'HEART HEALTH',mrp:13000,price:6499,saving:50,tests:['Homocysteine','Lipoprotein(a)','APO-B','APO-A1','hsCRP','Lipase (Serum)','Lipid Profile','Amylase (Serum)','CBC','LFT','RFT','HbA1c','Chest X-Ray','FBS','PPBS','Thyroid Profile','Vitamin D','Vitamin B12','CUE','ECG','2D Echo','TMT','USG']},
{name:'Cancer Profile – Male',type:'MEN’S HEALTH',mrp:15000,price:6499,saving:57,tests:['AFP','CA 19.9','CEA','PSA Total','Stool Occult Blood','Peripheral Smear Examination','CBC','LFT','RFT','Lipid Profile','HbA1c','FBS','PPBS','Thyroid Profile','Vitamin D','Vitamin B12','CUE','ECG','USG','Chest X-Ray']},
{name:'Cancer Profile – Female',type:'WOMEN’S HEALTH',mrp:18000,price:8999,saving:50,tests:['AFP','CA 19.9','CEA','CA 125','Pap Smear Test','Stool Occult Blood','USG Both Breast','Peripheral Smear Examination','CBC','LFT','RFT','Thyroid Profile','Lipid Profile','HbA1c','Fasting Blood Glucose','Post Prandial Blood Glucose','Vitamin D','Vitamin B12','Complete Urine Analysis','ECG','USG','Chest X-Ray']},
{name:'Fever Profile',type:'COMMON CONCERNS',mrp:3500,price:1699,saving:51,tests:['CBC – Complete Blood Count','CRP – C-Reactive Protein','MP – Malarial Parasite','Widal Test','CUE – Complete Urine Examination','Creatinine – Serum Creatinine','Bilirubin Total','Bilirubin Direct']},
{name:'Infertility Panel (Male & Female)',type:'FERTILITY HEALTH',mrp:13000,price:6499,saving:50,tests:['CBP','Blood Group & Rh Type','TFT','HbA1c','AMH (Female)','Ultrasound (Pelvis) – Female Fertility Evaluation','Semen Analysis – Complete Semen Analysis for Male Fertility']},
{name:'PCOS Profile – Major',type:'WOMEN’S HEALTH',mrp:10000,price:4999,saving:50,tests:['FBS','PPBS','HOMA','FSH','Free Testosterone','Complete Urine Analysis','LH','Prolactin','17 OHP','CBC','LFT','Vitamin B12','USG Abdomen & Pelvis Ultrasound Scan','RFT','Lipid Profile','HbA1c','Thyroid Profile','Vitamin D']},
{name:'Minor Surgical Profile',type:'PRE-PROCEDURE',mrp:3000,price:1500,saving:50,tests:['CBP Complete Blood Picture','CT – Clotting Time','BT – Bleeding Time','HIV I & II Test','HCV','HBsAg – Hepatitis B Surface Antigen','VDRL – Venereal Disease','Creatinine (Kidney Function)','Blood Group – Blood Grouping & Rh Typing']},
{name:'Major Surgical Profile',type:'PRE-PROCEDURE',mrp:11000,price:5499,saving:50,tests:['CBP','ESR','Blood Group and RH Typing','BT and CT','RBS','Liver Function Test','Urea and Creatinine','Electrolytes','HIV-I and II Rapid','HBSAG','VDRL','PT with INR','APTT','CUE','X Ray Chest PA View','ECG','2D Echo','HCV SPOT']},
{name:'PCOS Profile – Minor',type:'WOMEN’S HEALTH',mrp:4500,price:1999,saving:55,tests:['FBS','PPBS','FSH','LH','Prolactin','Iron Profile','CBC','TFT','DHEAS']},
{name:'Antenatal Profile',type:'MATERNITY',mrp:5000,price:2999,saving:40,tests:['CBP','TSH, T3 & T4','Blood Group','HIV – HIV I & II Test','HBsAg','HCV','VDRL','Beta HCG','UPT','CUE','USG Scan']}
];
function packageCard(p,i){return `<article class="package-card package-scroll-card"><div class="package-top" data-package-details="${i}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="View full details for ${p.name}"><span class="package-type">${p.type}</span>${p.saving?`<span class="save-badge">SAVE ${p.saving}%</span>`:''}<h3>${p.name}</h3><span class="package-collection">Home sample collection available</span><div class="package-prices">${p.mrp?`<span class="mrp">MRP ₹${p.mrp.toLocaleString('en-IN')}</span>`:''}<span class="offer">₹${p.price.toLocaleString('en-IN')}</span></div></div><div class="package-body"><div class="package-test-count">${p.tests.length} tests included</div><div class="test-preview">${p.tests.slice(0,4).join(' · ')}${p.tests.length>4?' · …':''}</div><button class="test-toggle" type="button" aria-expanded="false">View all ${p.tests.length} tests +</button><ul class="test-list" hidden>${p.tests.map(t=>`<li>${t}</li>`).join('')}</ul><div class="package-actions"><button class="btn btn-outline package-details-trigger" type="button" data-package-details="${i}">View full details <i class="fas fa-arrow-right" aria-hidden="true"></i></button><a class="btn btn-primary" href="?package=${encodeURIComponent(p.name)}#appointment">Book package</a></div><a class="package-whatsapp" target="_blank" rel="noopener" href="https://wa.me/919701055516?text=${encodeURIComponent('Hello GENX, I would like to enquire about the '+p.name+' package.')}">WhatsApp enquiry ↗</a></div></article>`}function renderPackages(selector,items=PACKAGES){const el=document.querySelector(selector);if(el)el.innerHTML=items.map(packageCard).join('')}
function renderHeroOffers(){const el=document.querySelector('#hero-offers');if(!el)return;el.innerHTML=PACKAGES.slice(0,6).map(p=>`<article class="hero-offer"><span class="offer-label">${p.type}</span>${p.saving?`<span class="offer-save">SAVE ${p.saving}%</span>`:''}<h3>${p.name}</h3><span class="offer-price">₹${p.price.toLocaleString('en-IN')}</span>${p.mrp?`<span class="offer-mrp">₹${p.mrp.toLocaleString('en-IN')}</span>`:''}</article>`).join('')}
renderHeroOffers();
renderPackages('#featured-packages',PACKAGES);

function catalogPackageCard(pkg, index) {
  const groups = new Map([
    ['Imaging tests', []],
    ['Cardiac tests', []],
    ['Laboratory tests', []]
  ]);
  for (const test of pkg.tests) {
    const group = /^(?:usg|ultrasound|chest x-ray|x ray)\b/i.test(test) ? 'Imaging tests'
      : /^(?:ecg|2d echo|tmt)$/i.test(test) ? 'Cardiac tests' : 'Laboratory tests';
    groups.get(group).push(test);
  }
  const disclosures = [...groups].filter(([, tests]) => tests.length).map(([label, tests]) => `
    <details class="catalog-test-group">
      <summary>${label} <span>${tests.length}</span></summary>
      <ul>${tests.map(test => `<li>${test}</li>`).join('')}</ul>
    </details>`).join('');
  return `<article class="package-card catalog-package-card">
    <header class="catalog-package-header">
      <h3>${pkg.name}</h3>
      <p>${pkg.tests.length} tests included</p>
    </header>
    <div class="catalog-test-groups">${disclosures}</div>
    <div class="catalog-package-offer">
      <div class="catalog-package-price">
        ${pkg.mrp ? `<s>MRP ₹${pkg.mrp.toLocaleString('en-IN')}</s>` : ''}
        <strong>₹${pkg.price.toLocaleString('en-IN')}</strong>
        ${pkg.saving ? `<small>Save ${pkg.saving}%</small>` : ''}
      </div>
    </div>
    <div class="catalog-package-actions">
      <a class="btn btn-primary" href="?package=${encodeURIComponent(pkg.name)}#appointment" aria-label="Book ${pkg.name}">Book package</a>
      <button class="catalog-detail-link package-details-trigger" type="button" data-package-details="${index}" aria-haspopup="dialog">Full details</button>
    </div>
  </article>`;
}

const packageCatalog = document.querySelector('#all-packages');
if (packageCatalog) packageCatalog.innerHTML = PACKAGES.map(catalogPackageCard).join('');
function renderHomeTopTests(){const track=document.querySelector('#home-top-tests');if(!track)return;const tests=[...new Set(PACKAGES.flatMap(p=>p.tests))];const items=tests.map(t=>`<a href="packages.html?search=${encodeURIComponent(t)}">${t}</a>`).join('<span aria-hidden="true">/</span>');track.innerHTML=items+items}
renderHomeTopTests();
document.querySelectorAll('[data-package-scroll]').forEach(btn=>btn.addEventListener('click',()=>document.querySelector('#featured-packages')?.scrollBy({left:Number(btn.dataset.packageScroll)*Math.max(320,document.querySelector('#featured-packages').clientWidth*.82),behavior:'smooth'})));
const blogTrack=document.querySelector('#blog-track');
document.querySelectorAll('[data-blog-scroll]').forEach(button=>button.addEventListener('click',()=>{
    if(!blogTrack)return;
    const card=blogTrack.querySelector('.blog-card');
    if(!card)return;
    const gap=parseFloat(getComputedStyle(blogTrack).gap)||0;
    blogTrack.scrollBy({left:Number(button.dataset.blogScroll)*(card.getBoundingClientRect().width+gap),behavior:'smooth'});
}));
document.addEventListener('click',e=>{const btn=e.target.closest('.test-toggle');if(!btn)return;const list=btn.nextElementSibling;const show=list.hidden;list.hidden=!show;btn.setAttribute('aria-expanded',String(show));btn.textContent=show?'Hide tests −':`View all ${list.children.length} tests +`});
document.querySelectorAll('select[name="package"]').forEach(select=>{PACKAGES.forEach(p=>select.add(new Option(`${p.name} — ₹${p.price.toLocaleString('en-IN')}`,p.name)));const chosen=new URLSearchParams(location.search).get('package');if(chosen&&PACKAGES.some(p=>p.name===chosen))select.value=chosen});

function packageDialog(){
  let dialog=document.querySelector('#package-details-dialog');
  if(dialog)return dialog;
  dialog=document.createElement('dialog');
  dialog.id='package-details-dialog';
  dialog.className='package-dialog';
  dialog.setAttribute('aria-labelledby','package-dialog-title');
  dialog.innerHTML='<div class="package-dialog-panel"><button class="package-dialog-close" type="button" aria-label="Close package details"><i class="fas fa-times" aria-hidden="true"></i></button><div class="package-dialog-content"></div></div>';
  document.body.append(dialog);
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.querySelector('.package-dialog-close').addEventListener('click',()=>dialog.close());
  return dialog;
}
document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-package-details]');
  if(!trigger)return;
  const p=PACKAGES[Number(trigger.dataset.packageDetails)];
  if(!p)return;
  const dialog=packageDialog();
  const mrp=p.mrp?'<span class="mrp">MRP ₹'+p.mrp.toLocaleString('en-IN')+'</span>':'';
  const saving=p.saving?'<span class="package-dialog-saving">Save '+p.saving+'%</span>':'';
  const tests=p.tests.map(t=>'<li><i class="fas fa-check-circle" aria-hidden="true"></i>'+t+'</li>').join('');
  const message=encodeURIComponent('Hello GENX, I would like to enquire about the '+p.name+' package.');
  dialog.querySelector('.package-dialog-content').innerHTML=
    '<div class="package-dialog-copy"><span class="package-type">'+p.type+'</span><h2 id="package-dialog-title">'+p.name+'</h2>'+
    '<p class="package-dialog-intro">A '+p.type.toLowerCase()+' package with '+p.tests.length+' included diagnostic tests. Home sample collection is available; contact GENX to confirm availability and appointment details.</p>'+
    '<div class="package-dialog-prices">'+mrp+'<strong>₹'+p.price.toLocaleString('en-IN')+'</strong>'+saving+'</div>'+
    '<div class="package-dialog-tests-head"><h3>Included tests</h3><span>'+p.tests.length+' tests</span></div><ul class="package-dialog-tests">'+tests+'</ul>'+
    '<div class="package-dialog-actions"><a class="btn btn-primary" href="?package='+encodeURIComponent(p.name)+'#appointment">Book this package <i class="fas fa-arrow-right" aria-hidden="true"></i></a>'+
    '<a class="btn btn-outline" target="_blank" rel="noopener" href="https://wa.me/919701055516?text='+message+'"><i class="fab fa-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a></div>'+
    '<p class="package-dialog-note">Please contact GENX to confirm current pricing, package availability, and any preparation instructions.</p></div>';
  dialog.showModal();
});
document.addEventListener('keydown',e=>{const card=e.target.closest('.package-top[role=button]');if(!card||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();card.click()});
