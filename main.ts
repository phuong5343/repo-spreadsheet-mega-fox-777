import fs from'node:fs';
const E=c=>({E:c}),$=v=>v&&v.E,P=process.env,IN=P.MAKEFUN_INPUT_DIR||'/input',OU=P.MAKEFUN_OUTPUT_DIR||'/output',B0=Date.UTC(1899,11,30),V0='#VALUE!',N0='#NUM!',D0='#DIV/0!',A0='#N/A',Q='#NAME?',M=2958465;
const X=e=>{throw E(e)};
const K=v=>{if(v==null)return 0;if(typeof v!='string')return+v;let s=v.trim(),p=s.at(-1)=='%';if(p)s=s.slice(0,-1);if(!/^[-+.\de]+$/i.test(s)||isNaN(+s))X(V0);return p?+s/100:+s};
const T=v=>v==null?'':typeof v=='string'?v:v===true?'TRUE':v===false?'FALSE':''+ +v.toPrecision(15);
const B=v=>{if(typeof v!='string')return!!v;let s=v.trim().toLowerCase();return{true:!0,false:!1}[s]??E(V0)};
const w=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const d=(x,y)=>x==null?(typeof y=='string'?'':typeof y=='boolean'?!1:0):x;
const C=(a,b)=>{a=d(a,b);b=d(b,a);if(w(a)!=w(b))return w(a)-w(b);if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const j=(v,L,t)=>{let b=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||$(c)||typeof c!=typeof v)continue;let q=C(c,v);if(!t){if(!q)return i}else if(t==1?q>0:q<0)break;else b=i}return b};
const R=(x,y)=>String.fromCharCode(65+x)+y;
const c=r=>[r.charCodeAt(0)-65,+r.slice(1)];
const a=(A,x,y)=>A.length<x||A.length>y;
const g=n=>n[0]=='r'?[n[1]]:n[0]=='R'&&n[1];
function f(n,G){const h=v=>f(v,G);let t=n[0];if('nsb'.includes(t))return n[1];if(t=='e')X(n[1]);if(t=='r'){let v=G(n[1]);if($(v))throw v;return v}if(t=='R')X(V0);
if(t=='p'||t=='u'){let v=K(h(n[1+(t=='u')]));if(t=='p'){if(!isFinite(v/=100))X(N0);return v||0}return n[1]=='-'&&v?-v:v}
if(t=='o'){let a=h(n[2]),b=h(n[3]);if(n[1]=='&')return T(a)+T(b);if('+-*/^'.includes(n[1])){let o=n[1];a=K(a);b=K(b);if(o=='/'&&b==0)X(D0);let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:a**b;if(o=='^'&&a==0&&(b==0||b<0))X(b==0?N0:D0);if(!isFinite(r))X(N0);return r||0}let c=C(a,b);return n[1]=='='?c==0:n[1]=='<>'?c!=0:c<0?n[1][0]=='<':c>0?n[1][0]=='>':n[1].length>1}
let A=n[2],N=n[1];
const u=v=>Math.trunc(K(h(v)));
if(N=='IF'){if(a(A,2,3))X(V0);let c=B(h(A[0]));return c?h(A[1]):A[2]?h(A[2]):!1}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(N)){if(!A.length)X(V0);let ns=[],k=0,x='',m=0;
for(let q of A){let cs=g(q),vs=cs?cs.map(G):0;if(!vs)try{vs=[h(q)]}catch(e){vs=[e]}for(let v of vs){if($(v)){if(N=='COUNT')continue;throw v}if(N=='CONCAT'){x+=T(v);continue}if(cs){if(typeof v=='number')N=='COUNT'?k++:ns.push(v);continue}if(N=='COUNT'){if(v!=null&&typeof v!='string')k++;else if(typeof v=='string')try{K(v);k++}catch{}}else ns.push(K(v))}}
if(N=='CONCAT')return x;if(N=='COUNT')return k;m=ns.length;let s=0;for(let z of ns)if(!isFinite(s+=z))X(N0);if(N=='SUM')return s||0;if(N=='AVERAGE'){if(!m)X(D0);return s/m}return m?Math[N=='MIN'?'min':'max'](...ns):0}
if(N=='VLOOKUP'){if(a(A,2,4))X(V0);let v=h(A[0]);if(v==null)X(A0);let q=A[1];if(!g(q))X(V0);let c=u(A[2]),ap=!A[3]||B(h(A[3]));if(c<1)X(V0);if(c>q[4])X('#REF!');let L=[],y=0;for(;y<q[5];)L[y]=G(R(q[2],q[3]+y++));let i=j(v,L,ap?1:0);if(i<0)X(A0);return G(R(q[2]+c-1,q[3]+i))}
if(N=='INDEX'){if(a(A,2,3))X(V0);let q=A[0];if(!g(q))X(V0);let r=u(A[1]),c=A[2]?u(A[2]):1;if(!A[2]&&q[5]==1&&q[4]>1){c=r;r=1}if(r<1||c<1||r>q[5]||c>q[4])X(r<1||c<1?V0:'#REF!');return G(R(q[2]+c-1,q[3]+r-1))}
if(N=='MATCH'){if(a(A,2,3))X(V0);let v=h(A[0]);if(v==null)X(A0);let q=A[1];if(!g(q))X(V0);let t=A[2]?u(A[2]):1;t=Math.sign(t);if(q[5]>1&&q[4]>1)X(A0);let i=j(v,g(q).map(G),t);if(i<0)X(A0);return i+1}
if(N=='LEFT'||N=='RIGHT'||N=='LEN'){if(N=='LEN'?A.length!=1:a(A,1,2))X(V0);let s=T(h(A[0]));if(N=='LEN')return s.length;let k=A[1]?u(A[1]):1;if(k<0)X(V0);return N=='LEFT'?s.slice(0,k):k?s.slice(-k):''}
if(N=='DATE'){if(A.length!=3)X(V0);let y=u(A[0]),m=u(A[1]),d=u(A[2]);if(y<1900||y>9999)X(N0);let s=Math.round((Date.UTC(y,m-1,d)-B0)/864e5);if(s<61||s>M)X(N0);return s}
if(N=='YEAR'||N=='MONTH'||N=='DAY'){if(A.length!=1)X(V0);let s=Math.floor(K(h(A[0])));if(s<61||s>M)X(N0);let z=new Date(B0+s*864e5);return N=='YEAR'?z.getUTCFullYear():N=='MONTH'?z.getUTCMonth()+1:z.getUTCDate()}
X(Q)}
function p(ct){if(ct[0]=='='){let T=ct.slice(1).match(/"(""|[^"])*"|\$?[a-z]\$?\d+|[a-z]+|\d+(\.\d+)?|<=|>=|<>|\S/gi)||[],p=0,S=new Set();
const e=()=>T[p];
const l=(n,o)=>{let x=n();while(o.includes(e()))x=['o',e(),x,(p++,n())];return x};
const m=()=>l(h,'<>=<='),h=()=>l(i,'&'),i=()=>l(o,'+-'),o=()=>l(s,'*/');
function s(){let x=n();while(e()=='^')x=['o','^',x,(p++,n())];return x}
function n(){let a;if('-+'.includes(e()))a=['u',e(),(p++,n())];else a=t();while(e()=='%')p++,a=['p',a];return a}
function Z(a,b){let A=c(a),B=c(b),w=Math.min(A[0],B[0]),x=Math.max(A[0],B[0]),y=Math.min(A[1],B[1]),z=Math.max(A[1],B[1]),o=[];for(let q=y;q<=z;q++)for(let s=w;s<=x;s++)o.push(R(s,q));return['R',o,w,y,x-w+1,z-y+1]}
const x=s=>s.replace(/\$/g,'').toUpperCase();
function t(){let k=T[p];if(!k)return['e',Q];
if(k[0]=='"'){p++;return['s',k.slice(1,-1).replace(/""/g,'"')]}
if(/\d/.test(k[0])){p++;return['n',+k]}
if(/^\$?[a-z]\$?\d+$/i.test(k)){p++;let r=x(k);S.add(r);if(e()==':'){let q=x(T[++p]);p++;let g=Z(r,q);g[1].forEach(S.add,S);return g}let q=c(r);return['r',r,q[0],q[1],1,1]}
if(/[a-z]/i.test(k[0])){p++;let w=k.toUpperCase();if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];if(e()=='('){p++;let a=[];if(e()!=')')do a.push(m());while(e()==','&&p++);p++;return['c',w,a]}return['e',Q]}
if(k=='('){p++;let v=m();return p++,v}
return['e',Q]}
return{f:1,a:m(),refs:S}}return{v:ct[0]=="'"?ct.slice(1):({TRUE:!0,FALSE:!1}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct))}}
for(let id of fs.readdirSync(IN)){let b=IN+'/'+id,cl=new Map(),s;try{s=''+fs.readFileSync(b+'/workbook.txt')}catch{continue}
for(let ln of s.split('\n')){let i=ln.indexOf('\t');if(~i)cl.set(ln.slice(0,i),p(ln.slice(i+1)))}
let F=new Set();for(let[r,c]of cl)if(c.f)F.add(r);
let cy=new Set(),h=r=>[...cl.get(r).refs].filter(y=>F.has(y));for(let s of F){let vs=new Set([s]),st=h(s),x;while(x=st.pop()){if(x==s){cy.add(s);break}if(!vs.has(x)){vs.add(x);st.push(...h(x))}}}
let V=new Map();for(let r of cy)V.set(r,E('#CIRC!'));
function u(r){let v=V.get(r);if(v!==undefined)return v;let c=cl.get(r);if(!c||!c.f)return c?c.v:null;try{v=f(c.a,u)}catch(e){v=e}V.set(r,v);return v}
for(let r of F)if(!cy.has(r))u(r);
let o=[];for(let[r,c]of cl)if(c.f){let v=V.get(r);o.push(r+'\t'+(v==null?'0':$(v)?v.E:typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'))}
let ob=OU+'/'+id;fs.mkdirSync(ob,{recursive:true});fs.writeFileSync(ob+'/values.txt',o.length?o.join('\n')+'\n':'')}
