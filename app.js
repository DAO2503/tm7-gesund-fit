const STORE='tm7gesundfit-v2';
const defaultProfiles=[
 {name:'Person 1',sex:'weiblich',age:40,height:165,weight:75,target:68},
 {name:'Person 2',sex:'männlich',age:40,height:180,weight:90,target:82}
];
const mealNames=['Frühstück','Mittagessen','Abendessen'];
// Zutatenmengen je Rezept sind für eine Basisportion (eine Person) hinterlegt.
const weeks=[
[
['Hafer-Porridge mit Beeren','Frühstück','Haferflocken',60,'g','Beeren',100,'g','Milch oder Pflanzendrink',180,'ml','Chiasamen',8,'g','Zimt',1,'Prise'],
['Mediterrane Linsen-Bowl','Mittagessen','rote Linsen',70,'g','Gurke',80,'g','Tomaten',100,'g','Feta',35,'g','Zitrone',0.25,'Stück','Olivenöl',5,'ml'],
['Zitronen-Hähnchen mit Gemüse','Abendessen','Hähnchenbrust',140,'g','Zucchini',120,'g','Paprika',100,'g','Couscous',60,'g','Zitrone',0.25,'Stück','Olivenöl',5,'ml'],
['Apfel-Zimt-Quark','Frühstück','Magerquark',180,'g','Apfel',120,'g','Haferflocken',20,'g','Zimt',1,'Prise'],
['Tomaten-Kichererbsen-Suppe','Mittagessen','Kichererbsen',100,'g','Tomaten',150,'g','Karotte',60,'g','Gemüsebrühe',200,'ml','Vollkornbrot',50,'g'],
['Lachs mit Brokkoli und Kartoffeln','Abendessen','Lachsfilet',140,'g','Brokkoli',150,'g','Kartoffeln',180,'g','Zitrone',0.25,'Stück','Olivenöl',5,'ml'],
['Joghurt-Bircher-Müsli','Frühstück','Naturjoghurt',170,'g','Haferflocken',35,'g','Apfel',80,'g','Walnüsse',10,'g'],
['Vollkorn-Wrap mit Hummus','Mittagessen','Vollkornwrap',1,'Stück','Hummus',40,'g','Karotte',50,'g','Gurke',60,'g','Blattsalat',20,'g'],
['Puten-Gemüse-Reis','Abendessen','Putenbrust',130,'g','Naturreis',60,'g','Zucchini',80,'g','Paprika',80,'g','Tomaten',80,'g'],
['Rührei mit Spinat','Frühstück','Ei',2,'Stück','Babyspinat',40,'g','Vollkornbrot',50,'g','Tomaten',60,'g'],
['Bulgur-Salat mit Kräutern','Mittagessen','Bulgur',65,'g','Gurke',80,'g','Tomaten',100,'g','Petersilie',8,'g','Feta',30,'g'],
['Gemüse-Curry mit Reis','Abendessen','Kichererbsen',90,'g','Kokosmilch light',80,'ml','Blumenkohl',100,'g','Karotte',60,'g','Naturreis',55,'g','Currypulver',2,'g'],
['Bananen-Hafer-Pancakes','Frühstück','Banane',100,'g','Ei',1,'Stück','Haferflocken',35,'g','Naturjoghurt',50,'g'],
['Minestrone','Mittagessen','weiße Bohnen',90,'g','Suppengemüse',180,'g','Tomaten',100,'g','kleine Nudeln',35,'g','Gemüsebrühe',250,'ml'],
['Ofengemüse mit Kräuterquark','Abendessen','Kartoffeln',150,'g','Karotte',80,'g','Zucchini',100,'g','Magerquark',100,'g','Olivenöl',5,'ml'],
['Chia-Joghurt mit Kiwi','Frühstück','Naturjoghurt',160,'g','Chiasamen',12,'g','Kiwi',90,'g','Haferflocken',20,'g'],
['Thunfisch-Bohnensalat','Mittagessen','Thunfisch',90,'g','weiße Bohnen',80,'g','Tomaten',100,'g','Rucola',20,'g','Zitrone',0.25,'Stück'],
['Tomaten-Linsen-Pasta','Abendessen','Vollkornnudeln',70,'g','rote Linsen',35,'g','passierte Tomaten',150,'g','Zwiebel',40,'g','Olivenöl',5,'ml'],
['Vollkornbrot mit Avocado','Frühstück','Vollkornbrot',70,'g','Avocado',60,'g','Ei',1,'Stück','Tomaten',50,'g'],
['Süßkartoffel-Kichererbsen-Bowl','Mittagessen','Süßkartoffel',150,'g','Kichererbsen',90,'g','Babyspinat',30,'g','Naturjoghurt',40,'g'],
['Kabeljau mit Kräuter-Gemüse','Abendessen','Kabeljau',140,'g','grüne Bohnen',120,'g','Kartoffeln',160,'g','Olivenöl',5,'ml','Zitrone',0.25,'Stück']
],
[
['Beeren-Skyr mit Nüssen','Frühstück','Skyr',180,'g','Beeren',100,'g','Haferflocken',25,'g','Mandeln',10,'g'],
['Griechischer Bauernsalat mit Bohnen','Mittagessen','weiße Bohnen',100,'g','Gurke',80,'g','Tomaten',100,'g','Feta',35,'g','Oliven',15,'g'],
['Hähnchen-Tomaten-Orzo','Abendessen','Hähnchenbrust',130,'g','Orzo',65,'g','passierte Tomaten',130,'g','Spinat',40,'g','Zwiebel',30,'g'],
['Overnight Oats mit Birne','Frühstück','Haferflocken',45,'g','Milch oder Pflanzendrink',150,'ml','Birne',100,'g','Leinsamen',8,'g'],
['Karotten-Ingwer-Suppe','Mittagessen','Karotte',180,'g','Kartoffeln',60,'g','Ingwer',5,'g','Gemüsebrühe',250,'ml','Naturjoghurt',30,'g'],
['Forelle mit Fenchel','Abendessen','Forellenfilet',140,'g','Fenchel',120,'g','Kartoffeln',160,'g','Zitrone',0.25,'Stück'],
['Hüttenkäse mit Pfirsich','Frühstück','Hüttenkäse',160,'g','Pfirsich',120,'g','Walnüsse',8,'g'],
['Falafel-Bowl mit Bulgur','Mittagessen','Falafel',100,'g','Bulgur',55,'g','Gurke',60,'g','Tomaten',80,'g','Naturjoghurt',40,'g'],
['Ratatouille mit weißen Bohnen','Abendessen','Aubergine',100,'g','Zucchini',100,'g','Paprika',80,'g','Tomaten',120,'g','weiße Bohnen',90,'g'],
['Ei-Muffins mit Gemüse','Frühstück','Ei',2,'Stück','Paprika',40,'g','Babyspinat',30,'g','Vollkornbrot',40,'g'],
['Rote-Bete-Apfel-Salat mit Feta','Mittagessen','Rote Bete',120,'g','Apfel',80,'g','Feta',35,'g','Walnüsse',8,'g','Blattsalat',25,'g'],
['Putenbällchen mit Tomatensauce','Abendessen','Putenhack',140,'g','passierte Tomaten',150,'g','Vollkornnudeln',60,'g','Zwiebel',30,'g'],
['Mango-Lassi-Bowl','Frühstück','Naturjoghurt',170,'g','Mango',100,'g','Haferflocken',25,'g','Chiasamen',8,'g'],
['Mediterrane Gemüse-Frittata','Mittagessen','Ei',2,'Stück','Zucchini',80,'g','Tomaten',80,'g','Feta',25,'g'],
['Linsen-Dal mit Spinat','Abendessen','rote Linsen',70,'g','Babyspinat',50,'g','Kokosmilch light',70,'ml','Naturreis',55,'g'],
['Roggenbrot mit Frischkäse und Radieschen','Frühstück','Roggenbrot',70,'g','Frischkäse',35,'g','Radieschen',50,'g','Gurke',40,'g'],
['Quinoa-Salat mit Ofenkürbis','Mittagessen','Quinoa',60,'g','Hokkaidokürbis',120,'g','Rucola',20,'g','Feta',25,'g'],
['Seelachs mit Erbsenpüree','Abendessen','Seelachs',140,'g','Erbsen',120,'g','Kartoffeln',100,'g','Naturjoghurt',25,'g'],
['Bircher-Joghurt mit Pflaume','Frühstück','Naturjoghurt',160,'g','Haferflocken',35,'g','Pflaumen',90,'g','Leinsamen',8,'g'],
['Couscous-Gemüse-Pfanne','Mittagessen','Couscous',65,'g','Kichererbsen',70,'g','Zucchini',80,'g','Paprika',80,'g'],
['Gefüllte Paprika mit Linsen','Abendessen','Paprika',180,'g','rote Linsen',55,'g','passierte Tomaten',100,'g','Naturreis',35,'g']
],
[
['Protein-Porridge mit Banane','Frühstück','Haferflocken',45,'g','Milch oder Pflanzendrink',170,'ml','Banane',80,'g','Skyr',70,'g'],
['Zucchini-Feta-Puffer mit Salat','Mittagessen','Zucchini',150,'g','Ei',1,'Stück','Feta',30,'g','Haferflocken',20,'g','Blattsalat',40,'g'],
['Mediterraner Kabeljau-Eintopf','Abendessen','Kabeljau',130,'g','Kartoffeln',130,'g','Tomaten',100,'g','Fenchel',70,'g','Gemüsebrühe',150,'ml'],
['Quark mit Beeren und Leinsamen','Frühstück','Magerquark',170,'g','Beeren',90,'g','Leinsamen',10,'g','Honig',5,'g'],
['Rote-Linsen-Aufstrich-Brot','Mittagessen','rote Linsen',55,'g','Vollkornbrot',70,'g','Karotte',50,'g','Gurke',50,'g'],
['Hähnchen mit Kräuter-Couscous','Abendessen','Hähnchenbrust',140,'g','Couscous',60,'g','Zucchini',100,'g','Zitrone',0.25,'Stück'],
['Kiwi-Hafer-Joghurt','Frühstück','Naturjoghurt',170,'g','Kiwi',90,'g','Haferflocken',30,'g','Mandeln',8,'g'],
['Tomaten-Mozzarella-Bohnensalat','Mittagessen','Tomaten',140,'g','Mozzarella light',60,'g','weiße Bohnen',80,'g','Basilikum',5,'g'],
['Gemüse-Lasagne leicht','Abendessen','Lasagneblätter',60,'g','Zucchini',70,'g','Aubergine',70,'g','passierte Tomaten',130,'g','Ricotta',40,'g'],
['Avocado-Ei-Toast','Frühstück','Vollkorntoast',70,'g','Avocado',50,'g','Ei',1,'Stück','Tomaten',40,'g'],
['Kichererbsen-Taboulé','Mittagessen','Kichererbsen',100,'g','Bulgur',45,'g','Gurke',70,'g','Tomaten',80,'g','Petersilie',8,'g'],
['Puten-Gemüse-Bällchen mit Reis','Abendessen','Putenhack',130,'g','Naturreis',55,'g','Karotte',60,'g','Zucchini',70,'g'],
['Apfel-Walnuss-Skyr','Frühstück','Skyr',180,'g','Apfel',100,'g','Walnüsse',10,'g','Zimt',1,'Prise'],
['Brokkoli-Kartoffel-Suppe','Mittagessen','Brokkoli',140,'g','Kartoffeln',100,'g','Gemüsebrühe',220,'ml','Frischkäse',25,'g'],
['Ofenlachs mit Zitronen-Spinat','Abendessen','Lachsfilet',130,'g','Babyspinat',80,'g','Kartoffeln',140,'g','Zitrone',0.25,'Stück'],
['Chia-Pudding mit Beeren','Frühstück','Chiasamen',18,'g','Milch oder Pflanzendrink',160,'ml','Beeren',90,'g','Naturjoghurt',60,'g'],
['Bunter Linsensalat','Mittagessen','Belugalinsen',65,'g','Paprika',60,'g','Gurke',60,'g','Rucola',20,'g','Feta',25,'g'],
['Auberginen-Kichererbsen-Tajine','Abendessen','Aubergine',120,'g','Kichererbsen',90,'g','Tomaten',100,'g','Couscous',55,'g'],
['Bananen-Quark-Creme','Frühstück','Magerquark',160,'g','Banane',90,'g','Kakao',5,'g','Haferflocken',15,'g'],
['Vollkorn-Pita mit Falafel','Mittagessen','Vollkorn-Pita',1,'Stück','Falafel',90,'g','Gurke',50,'g','Tomaten',50,'g','Naturjoghurt',30,'g'],
['Gemüse-Risotto mit Erbsen','Abendessen','Risottoreis',65,'g','Erbsen',70,'g','Champignons',70,'g','Gemüsebrühe',200,'ml','Parmesan',15,'g']
],
[
['Warmer Apfel-Hafer-Brei','Frühstück','Haferflocken',50,'g','Apfel',100,'g','Milch oder Pflanzendrink',170,'ml','Zimt',1,'Prise','Haselnüsse',8,'g'],
['Mediterrane Quinoa-Bowl','Mittagessen','Quinoa',60,'g','Kichererbsen',80,'g','Gurke',60,'g','Tomaten',80,'g','Feta',25,'g'],
['Hähnchen-Gemüse-Pfanne mit Hirse','Abendessen','Hähnchenbrust',130,'g','Hirse',55,'g','Brokkoli',80,'g','Karotte',60,'g'],
['Skyr mit Birne und Kürbiskernen','Frühstück','Skyr',180,'g','Birne',100,'g','Kürbiskerne',10,'g','Haferflocken',20,'g'],
['Cremige Erbsensuppe','Mittagessen','Erbsen',150,'g','Kartoffeln',70,'g','Gemüsebrühe',220,'ml','Naturjoghurt',25,'g'],
['Tomaten-Oliven-Hähnchen mit Vollkornreis','Abendessen','Hähnchenbrust',140,'g','Naturreis',55,'g','Tomaten',100,'g','Oliven',15,'g','Zucchini',70,'g'],
['Müsli mit Orange und Mandeln','Frühstück','Haferflocken',40,'g','Naturjoghurt',150,'g','Orange',100,'g','Mandeln',8,'g'],
['Rote-Bete-Hummus-Wrap','Mittagessen','Vollkornwrap',1,'Stück','Hummus',35,'g','Rote Bete',60,'g','Rucola',20,'g','Gurke',40,'g'],
['Linsen-Bolognese mit Pasta','Abendessen','rote Linsen',55,'g','Vollkornnudeln',65,'g','passierte Tomaten',150,'g','Karotte',40,'g','Zwiebel',30,'g'],
['Kräuter-Rührei mit Tomaten','Frühstück','Ei',2,'Stück','Tomaten',80,'g','Vollkornbrot',50,'g','Petersilie',5,'g'],
['Bunter Couscous-Salat','Mittagessen','Couscous',60,'g','Paprika',70,'g','Gurke',70,'g','Kichererbsen',70,'g','Zitrone',0.25,'Stück'],
['Ofengemüse mit Halloumi','Abendessen','Halloumi light',90,'g','Zucchini',100,'g','Paprika',80,'g','Aubergine',80,'g'],
['Joghurt mit Pfirsich und Hafer','Frühstück','Naturjoghurt',170,'g','Pfirsich',100,'g','Haferflocken',25,'g','Leinsamen',8,'g'],
['Kartoffel-Bohnen-Salat','Mittagessen','Kartoffeln',160,'g','grüne Bohnen',100,'g','weiße Bohnen',60,'g','Senf',5,'g','Naturjoghurt',25,'g'],
['Kabeljau auf mediterranem Gemüse','Abendessen','Kabeljau',140,'g','Zucchini',80,'g','Tomaten',100,'g','Paprika',60,'g','Kartoffeln',120,'g'],
['Beeren-Bananen-Smoothie-Bowl','Frühstück','Beeren',100,'g','Banane',70,'g','Skyr',150,'g','Haferflocken',20,'g'],
['Griechischer Linsensalat','Mittagessen','Belugalinsen',65,'g','Tomaten',80,'g','Gurke',60,'g','Feta',30,'g','Oliven',10,'g'],
['Putenstreifen mit Ratatouille','Abendessen','Putenbrust',130,'g','Aubergine',80,'g','Zucchini',80,'g','Tomaten',100,'g','Naturreis',50,'g'],
['Vollkornknäcke mit Hüttenkäse','Frühstück','Knäckebrot',3,'Stück','Hüttenkäse',120,'g','Radieschen',50,'g','Gurke',40,'g'],
['Süßkartoffel-Linsen-Salat','Mittagessen','Süßkartoffel',130,'g','rote Linsen',55,'g','Babyspinat',30,'g','Naturjoghurt',30,'g'],
['Gemüse-Omelett mit Salat','Abendessen','Ei',2,'Stück','Champignons',60,'g','Babyspinat',40,'g','Tomaten',60,'g','Blattsalat',30,'g']
]
];
const instructions=[
 'Zutaten vorbereiten. Gemüse bei Bedarf im Mixtopf zerkleinern (5 Sek./Stufe 5). Je nach Rezept im Mixtopf oder Varoma garen; zwischendurch Gargrad prüfen.',
 'Flüssigkeit und Gewürze zugeben und im Mixtopf garen (ca. 10–20 Min./100 °C/Linkslauf/Sanftrührstufe, abhängig von Zutaten und gewünschter Konsistenz).',
 'Bei empfindlichen Zutaten Varoma oder Gareinsatz verwenden. Vor dem Servieren abschmecken und Kerntemperaturen bzw. sichere Durchgarung beachten.'
];
let saved={}; try{saved=JSON.parse(localStorage.getItem(STORE)||'{}')}catch(e){}
let profiles=saved.profiles||defaultProfiles;
let weekIndex=Number.isInteger(saved.weekIndex)?saved.weekIndex:0;
let checked=saved.checked||{};
function save(){localStorage.setItem(STORE,JSON.stringify({profiles,weekIndex,checked}))}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function portionFactor(p){
 const sex=p.sex==='männlich'?1.08:0.94;
 const weight=Math.max(0.82,Math.min(1.18,(Number(p.weight)||70)/70));
 return Math.max(.78,Math.min(1.22,sex*weight));
}
function totalFactor(){return profiles.reduce((s,p)=>s+portionFactor(p),0)}
function showTab(id){document.querySelectorAll('.panel').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.tab===id));if(id==='shopping')renderShopping()}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
function recipeFrom(row){let ingredients=[];for(let i=2;i<row.length;i+=3)ingredients.push({name:row[i],qty:Number(row[i+1]),unit:row[i+2]});return {name:row[0],meal:row[1],ingredients}}
function renderPlan(){
 const w=weeks[((weekIndex%weeks.length)+weeks.length)%weeks.length];
 document.getElementById('weekTitle').textContent=`Woche ${weekIndex+1}`;
 document.getElementById('weekSubtitle').textContent=`Speiseplan für ${profiles.map(p=>p.name||'Person').join(' und ')}`;
 document.getElementById('mealPlan').innerHTML=Array.from({length:7},(_,d)=>{
  let day=w.slice(d*3,d*3+3).map(recipeFrom);
  return `<div class="card"><h2>Tag ${d+1}</h2>${day.map(r=>`<div class="meal"><span class="tag">${r.meal}</span><h3>${esc(r.name)}</h3><div class="muted">Zutaten für beide Personen zusammen (Portionsfaktor ${totalFactor().toFixed(2)}): ${r.ingredients.map(x=>`${fmt(x.qty*totalFactor())} ${x.unit} ${esc(x.name)}`).join(' · ')}</div><details><summary>TM7-Zubereitung anzeigen</summary><ol><li>Zutaten abwiegen und vorbereiten. Gemüse bei Bedarf im Mixtopf 5 Sek./Stufe 5 zerkleinern.</li><li>${esc(instructions[1])}</li><li>${esc(instructions[2])}</li></ol><p class="muted">Redaktioneller TM7-Zubereitungsvorschlag, keine offizielle Vorwerk Guided-Cooking-Anleitung. Zeiten und Temperaturen an Menge und Gerät anpassen; insbesondere Fleisch und Fisch sicher durchgaren.</p></details></div>`).join('')}</div>`;
 }).join('');
}
function fmt(n){return Number(n.toFixed(1)).toString().replace('.',',')}
function renderProfiles(){
 document.getElementById('profileForms').innerHTML=profiles.map((p,i)=>`<div class="card"><div class="person-title"><h2>${esc(p.name||`Person ${i+1}`)}</h2><span class="tag">Person ${i+1}</span></div>
 <label>Name</label><input data-i="${i}" data-k="name" value="${esc(p.name||'')}" />
 <label>Geschlecht</label><select data-i="${i}" data-k="sex"><option value="weiblich" ${p.sex==='weiblich'?'selected':''}>Weiblich</option><option value="männlich" ${p.sex==='männlich'?'selected':''}>Männlich</option><option value="divers" ${p.sex==='divers'?'selected':''}>Keine Angabe / divers</option></select>
 <label>Alter (Jahre)</label><input type="number" min="14" max="110" data-i="${i}" data-k="age" value="${p.age||''}">
 <label>Größe (cm)</label><input type="number" min="120" max="230" data-i="${i}" data-k="height" value="${p.height||''}">
 <label>Aktuelles Gewicht (kg)</label><input type="number" min="30" max="300" step=".1" data-i="${i}" data-k="weight" value="${p.weight||''}">
 <label>Zielgewicht (kg)</label><input type="number" min="30" max="300" step=".1" data-i="${i}" data-k="target" value="${p.target||''}">
 <p class="muted">Portionsrichtwert: ${portionFactor(p).toFixed(2)} Basisportionen</p></div>`).join('');
 document.querySelectorAll('#profileForms input,#profileForms select').forEach(el=>el.addEventListener('change',()=>{
  let i=Number(el.dataset.i),k=el.dataset.k;profiles[i][k]=['age','height','weight','target'].includes(k)?Number(el.value):el.value;save();renderProfiles();renderPlan();renderShopping();
 }));
}
function renderShopping(){
 const w=weeks[((weekIndex%weeks.length)+weeks.length)%weeks.length], total=totalFactor(), sums=new Map();
 w.map(recipeFrom).forEach(r=>r.ingredients.forEach(x=>{let key=x.name+'|'+x.unit;sums.set(key,(sums.get(key)||0)+x.qty*total)}));
 document.getElementById('shoppingWeek').textContent=`Woche ${weekIndex+1} · für zwei Personen`;
 document.getElementById('shoppingItems').innerHTML='<ul>'+Array.from(sums.entries()).sort((a,b)=>a[0].localeCompare(b[0],'de')).map(([key,q])=>{
  let [name,unit]=key, id='i'+btoa(unescape(encodeURIComponent(key))).replace(/[^a-z0-9]/gi,'').slice(0,20), done=!!checked[key];
  return `<li><label style="font-weight:400"><input type="checkbox" data-key="${esc(key)}" ${done?'checked':''} style="width:auto;margin-right:8px">${esc(name)} – ${fmt(q)} ${esc(unit)}</label></li>`;
 }).join('')+'</ul>';
 document.querySelectorAll('#shoppingItems input').forEach(el=>el.addEventListener('change',()=>{checked[el.dataset.key]=el.checked;save()}));
}
document.getElementById('prevWeek').onclick=()=>{weekIndex=Math.max(0,weekIndex-1);save();renderPlan();renderShopping()};
document.getElementById('nextWeek').onclick=()=>{weekIndex++;save();renderPlan();renderShopping()};
document.getElementById('printList').onclick=()=>window.print();
document.getElementById('clearChecks').onclick=()=>{checked={};save();renderShopping()};
renderProfiles();renderPlan();renderShopping();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
