const symptoms = [
  {id:'weight', label:'Ungewollter Gewichtsverlust', weight:3, cancers:['Darmkrebs','Bauchspeicheldrüsenkrebs','Lymphom/Leukämie','Lungenkrebs']},
  {id:'bloodStool', label:'Blut im Stuhl oder schwarzer Stuhl', weight:4, cancers:['Darmkrebs']},
  {id:'bloodUrine', label:'Blut im Urin', weight:4, cancers:['Blasenkrebs','Nierenkrebs','Prostatakrebs']},
  {id:'cough', label:'Husten länger als 3 Wochen / Bluthusten / Heiserkeit', weight:3, cancers:['Lungenkrebs','Kehlkopfkrebs']},
  {id:'lump', label:'Neuer Knoten oder tastbare Schwellung', weight:3, cancers:['Brustkrebs','Lymphom','Weichteiltumor']},
  {id:'mole', label:'Muttermal verändert Größe, Farbe, Form oder blutet', weight:4, cancers:['Hautkrebs/Melanom']},
  {id:'bowel', label:'Anhaltende Veränderung von Stuhlgewohnheiten', weight:3, cancers:['Darmkrebs']},
  {id:'urine', label:'Anhaltende Probleme beim Wasserlassen', weight:2, cancers:['Prostatakrebs','Blasenkrebs']},
  {id:'swallow', label:'Schluckbeschwerden länger als 2–3 Wochen', weight:3, cancers:['Speiseröhrenkrebs','Magenkrebs']},
  {id:'night', label:'Nachtschweiß, Fieber, starke Müdigkeit ohne Ursache', weight:2, cancers:['Lymphom/Leukämie']},
  {id:'pain', label:'Unklare Schmerzen länger als 4 Wochen', weight:2, cancers:['verschiedene Krebsarten']},
  {id:'bleeding', label:'Ungewöhnliche Blutungen', weight:3, cancers:['Gebärmutterhals-/Gebärmutterkrebs','Darmkrebs','Blasenkrebs']}
];

const cancers = [
  ['Darmkrebs','Blut im Stuhl, veränderte Stuhlgewohnheiten, Eisenmangel, Gewichtsverlust','Hausarzt/Gastroenterologie, Stuhltest, Koloskopie'],
  ['Lungenkrebs','Anhaltender Husten, Bluthusten, Atemnot, Brustschmerz, Gewichtsverlust','Hausarzt/Pneumologie, Röntgen/CT, weitere Abklärung'],
  ['Brustkrebs','Knoten, Einziehung, Hautveränderung, Sekretion, Lymphknoten','Gynäkologie, Mammographie/Ultraschall, Biopsie'],
  ['Prostatakrebs','Oft symptomarm; Wasserlassen, Blut im Urin/Sperma, Knochenschmerz','Urologie, PSA nach Beratung, Tastbefund, MRT/Biopsie'],
  ['Hautkrebs/Melanom','ABCDE-Regel: Asymmetrie, Begrenzung, Color, Durchmesser, Evolution','Dermatologie, Dermatoskopie, Entfernung/Biopsie'],
  ['Lymphom/Leukämie','Fieber, Nachtschweiß, Gewichtsverlust, Lymphknoten, Müdigkeit','Hausarzt/Hämatologie, Blutbild, Bildgebung, Knochenmark je nach Befund']
];

const therapies = [
  ['Operation','Entfernung des Tumors, oft bei lokal begrenzter Erkrankung.'],
  ['Strahlentherapie','Gezielte Bestrahlung zur Tumorkontrolle oder Symptomlinderung.'],
  ['Chemotherapie','Systemische Medikamente gegen schnell teilende Zellen.'],
  ['Immuntherapie','Aktiviert oder unterstützt das Immunsystem gegen Krebszellen.'],
  ['Zielgerichtete Therapie','Greift spezifische Treiber wie EGFR, HER2, BRAF, ALK oder PARP an.'],
  ['Hormontherapie','Bei hormonabhängigen Tumoren, z. B. Brust- oder Prostatakrebs.'],
  ['CAR-T / Stammzelltransplantation','Spezialisierte Verfahren, vor allem bei bestimmten Blutkrebserkrankungen.']
];

const drugs = [
  ['Pembrolizumab / Nivolumab','Immuncheckpoint-Hemmer','u. a. bestimmte Lungen-, Haut-, Nieren-, Kopf-Hals-, Darmkrebsarten je nach Biomarkern'],
  ['Trastuzumab / Pertuzumab','HER2-zielgerichtet','HER2-positiver Brust- oder Magenkrebs'],
  ['Osimertinib','EGFR-Tyrosinkinasehemmer','EGFR-mutierter nicht-kleinzelliger Lungenkrebs'],
  ['Alectinib / Lorlatinib','ALK-Inhibitoren','ALK-positiver Lungenkrebs'],
  ['Olaparib / Niraparib','PARP-Inhibitoren','BRCA/HRD-assoziierte Brust-, Eierstock-, Prostata- oder Pankreastumoren'],
  ['Rituximab','CD20-Antikörper','Bestimmte B-Zell-Lymphome und Leukämien'],
  ['Tamoxifen / Aromatasehemmer','Antihormonell','Hormonrezeptor-positiver Brustkrebs'],
  ['Abirateron / Enzalutamid','Androgenrezeptor-Signalweg','Fortgeschrittener Prostatakrebs']
];

function init(){
  symptomList.innerHTML = symptoms.map(s => `<label><input type="checkbox" value="${s.id}"> ${s.label}</label>`).join('');
  cancerCards.innerHTML = cancers.map(c => `<div class="smallcard"><h3>${c[0]}</h3><p>${c[1]}</p><p class="muted"><strong>Abklärung:</strong> ${c[2]}</p></div>`).join('');
  therapyCards.innerHTML = therapies.map(t => `<div class="smallcard"><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('');
  drugTable.innerHTML = `<table><thead><tr><th>Beispiel</th><th>Typ</th><th>Möglicher Kontext</th></tr></thead><tbody>${drugs.map(d=>`<tr><td>${d[0]}</td><td>${d[1]}</td><td>${d[2]}</td></tr>`).join('')}</tbody></table>`;
  renderHistory();
}

function evaluate(){
  const ageVal = Number(age.value || 0);
  let score = ageVal >= 50 ? 2 : ageVal >= 40 ? 1 : 0;
  score += Number(smoking.value) + Number(family.value);
  const checked = [...document.querySelectorAll('#symptomList input:checked')].map(x=>x.value);
  const matched = symptoms.filter(s => checked.includes(s.id));
  matched.forEach(s => score += s.weight);
  const cancerScores = {};
  matched.forEach(s => s.cancers.forEach(c => cancerScores[c]=(cancerScores[c]||0)+s.weight));
  const likely = Object.entries(cancerScores).sort((a,b)=>b[1]-a[1]).slice(0,5);

  let level='Niedrig', cls='low', advice='Weiter beobachten und reguläre Vorsorge wahrnehmen.';
  if(score >= 9){ level='Erhöht'; cls='high'; advice='Bitte zeitnah ärztlich abklären lassen. Bei starken oder akuten Symptomen sofort Notfall/ärztlichen Bereitschaftsdienst kontaktieren.'; }
  else if(score >= 5){ level='Mittel'; cls='medium'; advice='Hausarzttermin vereinbaren und Verlauf, Dauer und Begleitsymptome besprechen.'; }

  result.className='card result';
  result.innerHTML = `<h2>Ergebnis</h2><div class="risk ${cls}">${level}</div><p>${advice}</p>
    <h3>Mögliche betroffene Bereiche zur ärztlichen Abklärung</h3>
    <p>${likely.length ? likely.map(x=>`<span class="badge">${x[0]}</span>`).join('') : 'Keine spezifischen Warnmuster ausgewählt.'}</p>
    <h3>Gesprächsvorbereitung</h3>
    <ul><li>Seit wann bestehen die Symptome?</li><li>Werden sie schlimmer?</li><li>Gibt es Gewichtsverlust, Fieber, Blutungen oder Schmerzen?</li><li>Welche Medikamente/Vorerkrankungen bestehen?</li></ul>`;
  return {date:new Date().toLocaleString('de-CH'), score, level, symptoms:matched.map(s=>s.label), likely:likely.map(x=>x[0])};
}

function save(){
  const entry = evaluate();
  const data = JSON.parse(localStorage.getItem('onkocheckHistory')||'[]');
  data.unshift(entry);
  localStorage.setItem('onkocheckHistory', JSON.stringify(data.slice(0,20)));
  renderHistory();
}

function renderHistory(){
  const data = JSON.parse(localStorage.getItem('onkocheckHistory')||'[]');
  history.innerHTML = data.length ? data.map(e=>`<div class="smallcard"><strong>${e.date}</strong> · Risiko: ${e.level} · Score: ${e.score}<br><span class="muted">${e.symptoms.join(', ') || 'keine Symptome'}</span></div>`).join('') : '<p class="muted">Noch kein Verlauf gespeichert.</p>';
}

evaluate.onclick=evaluate; save.onclick=save; reset.onclick=()=>{document.querySelectorAll('input[type=checkbox]').forEach(x=>x.checked=false); result.className='card result hidden'};
init();
