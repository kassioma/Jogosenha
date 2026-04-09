const ROMAN={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
function romanToInt(s){let r=0;for(let i=0;i<s.length;i++){let a=ROMAN[s[i]],b=ROMAN[s[i+1]];r+=b&&b>a?-a:a}return r}
function sumDigits(s){return s.replace(/[^0-9]/g,'').split('').reduce((a,d)=>a+parseInt(d),0)}
function getCurrentMonth(){const m=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];return m[new Date().getMonth()]}
function getTodayDay(){return new Date().getDate()}
function isPrime(n){if(n<2)return false;for(let i=2;i<=Math.sqrt(n);i++)if(n%i===0)return false;return true}
function countEmoji(s){return[...s].filter(c=>c.codePointAt(0)>0x1F000).length}
function hasBrState(s){return['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].some(st=>s.includes(st))}
function hasFormulaQuimica(s){return/H2O|CO2|O2|NaCl|CH4|H2SO4|C6H12O6/i.test(s)}
function countConsoantes(s){return(s.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g)||[]).length}
function countVogais(s){return(s.match(/[aeiouáéíóúâêîôûãõàèìòùAEIOUÁÉÍÓÚÂÊÎÔÛÃÕÀÈÌÒÙ]/g)||[]).length}

const ALUNOS=['ARTUR','FELIPE','GUILHERME','GUSTAVO','ISABELLE','JOÃO','JOSÉ','KARINA','LARISSA','LUIS','WERDELES'];

function hasNomeAluno(s){return ALUNOS.some(n=>s.includes(n))}
function getNomeEncontrado(s){return ALUNOS.find(n=>s.includes(n))||null}

function getRomanGroups(s){
  // remove known chemical formulas and common words before checking romans
  let cleaned=s.replace(/H2O|CO|CO2|NaCl|CH4|H2SO4|C6H12O6/gi,'');
  // remove lowercase letters adjacent context — only uppercase sequences
  let groups=cleaned.match(/[IVXLCDM]{2,}/g)||[];
  return groups;
}
function romanSum(s){
  let groups=getRomanGroups(s);
  return groups.reduce((t,g)=>t+romanToInt(g),0);
}

const ALL_RULES=[
  {id:'r1',label:'Sua senha deve ter pelo menos 5 caracteres.',check:s=>s.length>=5},
  {id:'r2',label:'Sua senha deve conter um número.',check:s=>/\d/.test(s)},
  {id:'r3',label:'Sua senha deve conter uma letra maiúscula.',check:s=>/[A-ZÁÉÍÓÚÂÊÔÃÕÀÈÌÙÇ]/.test(s)},
  {id:'r4',label:'Sua senha deve conter um símbolo especial (!@#$%&*).',check:s=>/[!@#$%&*]/.test(s)},
  {id:'r5',label:()=>`Sua senha deve incluir o mês atual .`,check:s=>s.toLowerCase().includes(getCurrentMonth())},
  {id:'r6',label:()=>`A soma dos dígitos da senha deve ser ${getTodayDay()} (dia de hoje).`,check:s=>sumDigits(s)===getTodayDay()},
  {id:'r7',label:'Sua senha deve conter um número primo.',check:s=>{const nums=s.match(/\d+/g)||[];return nums.some(n=>isPrime(parseInt(n)))}},
  {id:'r8',label:'Sua senha deve ter pelo menos 12 caracteres.',check:s=>s.length>=12},
  {id:'r9',label:'Sua senha deve conter um estado brasileiro (sigla em maiúsculas, ex: SP, RJ).',check:s=>hasBrState(s)},
  {id:'r10',label:'Sua senha deve conter uma fórmula química (ex: H2O, CO2, NaCl).',check:s=>hasFormulaQuimica(s)},
  {id:'r11',label:'Sua senha deve conter o nome de um aluno da turma em maiúsculas.',check:s=>hasNomeAluno(s)},
  {id:'r12',label:'Sua senha deve conter pelo menos um emoji.',check:s=>countEmoji(s)>=1},
  {id:'r13',label:()=>{return'Sua senha deve conter numerais romanos cuja soma seja 35 (dica: use sequências maiúsculas separadas de palavras).'},check:s=>romanSum(s)===35},
  {id:'r14',label:'Sua senha deve ter pelo menos 20 caracteres.',check:s=>s.length>=20},
  {id:'r15',label:'O número de consoantes deve ser maior que o número de vogais.',check:s=>countConsoantes(s)>countVogais(s)},
  {id:'r16',label:'Sua senha deve conter a palavra "caipirinha" (bebida nacional 🍹).',check:s=>s.toLowerCase().includes('caipirinha')},
  {id:'r17',label:'Sua senha não pode conter dois dígitos iguais consecutivos (ex: 11, 22).',check:s=>!/(\d)\1/.test(s)},
  {id:'r18',label:'Sua senha deve conter pelo menos 3 emojis.',check:s=>countEmoji(s)>=3},
  {id:'r19',label:'Sua senha deve ter um número que seja múltiplo de 7.',check:s=>{const nums=s.match(/\d+/g)||[];return nums.some(n=>parseInt(n)%7===0&&parseInt(n)>0)}},
  {id:'r20',label:'Sua senha deve ter pelo menos 30 caracteres.',check:s=>s.length>=30},
  {id:'r21',label:'Sua senha deve conter o nome do melhor professor (Kássio).',check:s=>/k[aá]ssio/i.test(s)},
];

let visibleCount=1;
let solved=false;

function getLabel(rule){return typeof rule.label==='function'?rule.label():rule.label}

function render(s){
  const container=document.getElementById('rules-container');
  const bar=document.getElementById('strength-fill');
  if(solved)return;
  let allOk=true;
  let newUnlock=false;
  for(let i=0;i<ALL_RULES.length;i++){
    const rule=ALL_RULES[i];
    let div=document.getElementById('rule-'+rule.id);
    if(!div){
      div=document.createElement('div');
      div.id='rule-'+rule.id;
      div.className='rule hidden';
      div.innerHTML='<span class="icon"></span><span class="text"></span>';
      container.appendChild(div);
    }
    const ok=rule.check(s);
    const visible=i<visibleCount;
    if(visible){
      div.classList.remove('hidden');
      div.querySelector('.icon').textContent=ok?'✓':'✗';
      div.querySelector('.text').textContent=getLabel(rule);
      div.className='rule '+(ok?'ok':'fail');
      if(!ok)allOk=false;
    } else {
      div.classList.add('hidden');
    }
    if(i===visibleCount-1&&ok&&visibleCount<ALL_RULES.length){
      visibleCount++;newUnlock=true;
    }
  }
  const pct=Math.round((visibleCount-1)/ALL_RULES.length*100);
  bar.style.width=pct+'%';
  bar.style.background=pct<40?'linear-gradient(90deg, #ff4b4b, #ff7676)':pct<75?'linear-gradient(90deg, #f5a623, #f5c823)':'linear-gradient(90deg, #4bcf5a, #83e85a)';
  if(allOk&&visibleCount>=ALL_RULES.length&&s.length>0){
    document.getElementById('congrats').style.display='block';
    document.getElementById('rule-count').textContent=ALL_RULES.length;
    document.getElementById('pwd').disabled=true;
    solved=true;
  }
  if(newUnlock)render(s);
}

document.getElementById('pwd').addEventListener('input',e=>{if(!solved)render(e.target.value)});
document.getElementById('restart').addEventListener('click',()=>{
  solved=false;visibleCount=1;
  document.getElementById('pwd').value='';
  document.getElementById('pwd').disabled=false;
  document.getElementById('congrats').style.display='none';
  document.getElementById('rules-container').innerHTML='';
  document.getElementById('strength-fill').style.width='0%';
  render('');
});
render('');
