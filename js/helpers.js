// Física Quest UNC · helpers compartidos por los generadores de todas las materias.
// Es la unión de los helpers que tenía cada juego. Cuando dos versiones diferían
// se dejó la más completa (sup con M, TRIG con 225°, TRI con todos los triángulos).
// Son declaraciones globales a propósito: los archivos de js/materias los usan por nombre.

// Registro de materias: cada archivo de js/materias llama a FQ.subject({...}),
// cada archivo de js/metodos llama a FQ.metodos(id, pasos) con los pasos para resolver cada generador,
// y cada archivo de js/lecciones llama a FQ.lecciones(id, lec) con la lección de cada región: [qué estamos viendo, analogía, [lo que tenés que saber]].
var FQ = globalThis.FQ || (globalThis.FQ = { subjects: [], how: {}, lec: {}, subject(m) { this.subjects.push(m) }, metodos(id, how) { this.how[id] = how }, lecciones(id, l) { this.lec[id] = l } });

// --- azar ---
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nz=(a,b)=>{let v;do{v=R(a,b)}while(v===0);return v};

// --- aritmética ---
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const mod=(a,n)=>((a%n)+n)%n;
const mpow=(b,e,m)=>{let r=1;b=mod(b,m);while(e>0){if(e&1)r=r*b%m;b=b*b%m;e>>=1}return r};
const fact=n=>n<2?1:n*fact(n-1);
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const eg=(a,b)=>{if(!b)return[a,1,0];const[g,x,y]=eg(b,a%b);return[g,y,x-Math.floor(a/b)*y]};
const isP=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};

// --- formato ---
const M=s=>String(s).replace(/-/g,'−');            // signo menos tipográfico
const sup=n=>`<sup>${/</.test(n)?n:M(n)}</sup>`;    // si ya trae etiquetas, no se tocan los guiones de las clases
const dec=x=>String(x).replace('.',',');           // decimales con coma
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?M(n):M(n)+'/'+d};
const term=(k,v,first)=>{if(k===0)return'';const a=Math.abs(k),body=((a===1&&v)?'':a)+v;return first?(k<0?'−':'')+body:` ${k<0?'−':'+'} ${body}`};
const poly=(cs,vs)=>{let o='';cs.forEach((k,i)=>{o+=term(k,vs[i],o==='')});return o||'0'};
const xm=a=>a===0?'x':`x ${a<0?'+ '+(-a):'− '+a}`;
const kx=k=>k===1?'x':k===-1?'−x':M(k)+'x';
const lineStr=(m,b)=>'y = '+poly([m,b],['x','']);
const pt=(x,y)=>M(`(${x}, ${y})`);
const vs=v=>M('('+v.join(', ')+')');
const fs=a=>a.length?'{'+[...a].sort((x,y)=>x-y).join(', ')+'}':'∅';
const sub=n=>sh([1,2,3,4,5,6,7,8]).slice(0,n).sort((a,b)=>a-b);
const sub10=n=>sh([1,2,3,4,5,6,7,8,9,10]).slice(0,n).sort((a,b)=>a-b);
const lim=a=>`lim<sub>${a}</sub>`;
const I=(a,b)=>`∫<sub>${/</.test(a)?a:M(a)}</sub>${sup(b)}`;
const cx=(re,im)=>{if(im===0)return M(re);const iv=im===1?'i':im===-1?'−i':M(im)+'i';if(re===0)return iv;return M(re)+(im>0?' + ':' − ')+(Math.abs(im)===1?'':Math.abs(im))+'i'};
const pr=(u,v)=>{const[x,y]=[u,v].sort((m,n)=>m-n);return x===y?`λ = ${x} (doble)`:`λ = ${x} y λ = ${y}`};

// --- trigonometría y geometría ---
const radStr=d=>{let n=d,den=180;const g=gcd(n,den);n/=g;den/=g;const num=n===1?'π':`${n}π`;return den===1?num:`${num}/${den}`};
const TRIG=[[30,'1/2','√3/2'],[45,'√2/2','√2/2'],[60,'√3/2','1/2'],[90,'1','0'],[120,'√3/2','−1/2'],[135,'√2/2','−√2/2'],[150,'1/2','−√3/2'],[180,'0','−1'],[210,'−1/2','−√3/2'],[225,'−√2/2','−√2/2'],[240,'−√3/2','−1/2'],[270,'−1','0'],[300,'−√3/2','1/2'],[315,'−√2/2','√2/2'],[330,'−1/2','√3/2']];
const TPOOL=['0','1','−1','1/2','−1/2','√2/2','−√2/2','√3/2','−√3/2'];
const TRI=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[4,3,5],[12,5,13],[8,6,10],[9,12,15]]; // ternas pitagóricas (cateto, cateto, hipotenusa)

// --- matrices y vectores ---
const mx=A=>`<span class="mx${A[0].length}">${A.flat().map(x=>`<span>${M(x)}</span>`).join('')}</span>`;
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const det2=A=>A[0][0]*A[1][1]-A[0][1]*A[1][0];
const det3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
const TR=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const rm=(n,m,a,b)=>Array.from({length:n},()=>Array.from({length:m},()=>R(a,b)));
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
const cross2=(u,v)=>u[0]*v[1]-u[1]*v[0];
const uni=(nzc)=>{const b=nz(-3,3);let c;do{c=R(-3,3)}while(nzc&&(c===0||c===b));return [[1,b],[c,1+b*c]]}; // matriz 2×2 de det 1

// --- anatomía del problema ---
// dato(x) y pide(x) marcan partes del enunciado: se ven normales y se pintan al abrir la anatomía.
const dato=s=>`<span class="ad">${s}</span>`;
const pide=s=>`<span class="au">${s}</span>`;
const par=x=>x<0?`(${M(x)})`:M(x);                 // negativo entre paréntesis: 3·(−2)
const suma=a=>a.map((x,i)=>i?(x<0?' − '+(-x):' + '+x):M(x)).join(''); // [5,−3,2] → "5 − 3 + 2"

// --- armado de preguntas ---
// Q(pregunta, correcta, incorrectas, explicación, anatomía, resolución) → {q, ok, opts (4, mezcladas), exp, an, r}
// resolución (opcional): [tipo, {números}], uno de los tipos de js/resolucion.js o js/resoluciones
// anatomía (opcional): {d: [datos], u: qué te piden, o: tipo de problema, t: la trampa, p: [pasos con los números]}
function Q(q,ok,wr,exp,an,r){ok=M(ok);const o=[ok];for(const w of wr){const s=M(w);if(!o.includes(s)&&o.length<4)o.push(s)}
  if(/^−?\d+$/.test(ok)){const v=+ok.replace('−','-');let d=1;while(o.length<4){for(const x of[v+d,v-d]){const s=M(x);if(o.length<4&&!o.includes(s))o.push(s)}d++}}
  return{q,ok,opts:sh(o),exp,an,r}}
// vis(pregunta, id, datos) → la misma pregunta, enganchada a una explicación visual (explicacion-visual/contenido) con sus números
const vis=(q,id,datos)=>{q.vis={id,datos};return q};
// CQ(lista) → generador que elige una pregunta conceptual fija al azar
const CQ=list=>()=>{const it=P(list);return Q(it.q,it.ok,it.wr,it.exp,it.an,it.r)};
