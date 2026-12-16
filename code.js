// Tests de la logique pure. Usage : npm i playwright && node tests.js [chemin/vers/index.html]
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+require('path').resolve(process.argv[2]||'index.html'));await p.waitForTimeout(800);
  const R=await p.evaluate(()=>{
    const ok=[],ko=[],t=(n,c)=>(c?ok:ko).push(n);
    t('grade échec abyssal',grade(100,50)==='fumble');t('grade critique',grade(33,50)==='crit');t('grade réussite',grade(34,50)==='ok');t('grade échec',grade(51,50)==='fail');t('grade 00 > cible',grade(100,99)==='fumble');
    for(let i=0;i<300;i++){const r=computeRoll(50,1);if(r.roll<1||r.roll>100){t('plage',false);break}}
    t('avantage garde le meilleur',(()=>{const o=Math.random;let q=[.9,.1];Math.random=()=>q.shift()??.5;const r=computeRoll(50,1);Math.random=o;return r.roll===r.rs[r.idx].roll&&r.rs[r.idx].lvl!=='fail'})());
    t('bandes Corruption',corBand(0)===0&&corBand(24)===0&&corBand(25)===1&&corBand(50)===2&&corBand(75)===3);
    const c=normChar({base:{VIG:50,AGI:50,ACU:50,PRE:50,SPI:50,CTL:50},origin:'human',past:'mil',job:'crim',path:'voyant'});
    t('migration schema 2',c.schema===2);
    t('migration v1 ancienne fiche',(()=>{const o=normChar({base:{},schema:undefined,hp:5});return o.schema===2&&o.fate===0&&o.seq===9})());
    const d=derive(c);t('derive PV/Énergie positifs',d.hpMax>0&&d.spiMax>0);t('derive Séquence 9',d.sq===9);
    t('skillVal borné',skillVal('Athlétisme',c)<=99);
    t('esc injection',esc('<img onerror=x>')==='&lt;img onerror=x&gt;');
    // synchro : la fiche locale plus récente gagne
    chars=[{...c,id:'z1',name:'Local',updatedAt:200}];
    const cl={z1:{...c,id:'z1',name:'Cloud',updatedAt:100}};
    Object.keys(cl).forEach(id=>{const n=normChar(cl[id]);const i=chars.findIndex(x=>x.id===id);if(i>=0){if((chars[i].updatedAt||0)>(n.updatedAt||0))return;chars[i]=n}});
    t('synchro : local récent conservé',chars[0].name==='Local');
    // annuler
    chars=[normChar({id:'u1',base:{VIG:50},hp:10,spi:5})];curId='u1';undoReset();
    chars[0].hp=7;save();t('annuler : enregistre',UNDO.st.length===1);
    undoDo(-1);t('annuler : restaure PV',chars[0].hp===10);undoDo(1);t('rétablir',chars[0].hp===7);
    chars[0].updatedAt=0;chars[0].hp=3;save();t('updatedAt posé à la modification',chars[0].updatedAt>0);
    return{ok:ok.length,ko};
  });
  console.log(R.ok+' OK',R.ko.length?'ÉCHECS : '+R.ko.join(' | '):'aucun échec','| erreurs page :',errs.length?errs:'aucune');
  await b.close();process.exit(R.ko.length||errs.length?1:0);
})();
