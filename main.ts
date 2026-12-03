import * as fs from 'node:fs';
const E=c=>({E:c}),isE=v=>v&&v.E,IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output',I=Math.trunc,B0=Date.UTC(1899,11,30),V0='#VALUE!',N0='#NUM!';
const toN=v=>{if(v==null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))throw E(V0);let n=Number(s);return p?n/100:n};
const toT=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const toB=v=>{if(typeof v!='string')return typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:v;let s=v.trim().toLowerCase();return s=='true'?true:s=='false'?false:E(V0)};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=(x,y)=>x==null?(y==null?0:typeof y=='number'?0:typeof y=='string'?'':false):x;
const cmp=(a,b)=>{a=df(a,b);b=df(b,a);let x=R(a),y=R(b);if(x!=y)return x-y;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const arith=(o,a,b)=>{a=toN(a);b=toN(b);if(o=='/'&&b==0)throw E('#DIV/0!');let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:Math.pow(a,b);if(o=='^'){if(a==0&&b==0)throw E(N0);if(a==0&&b<0)throw E('#DIV/0!')}if(!isFinite(r))throw E(N0);return r==0?0:r};
const lk=(v,L,t)=>{let b=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||isE(c)||typeof c!=typeof v)continue;let d=cmp(c,v);if(t==0){if(d==0)return i}else{if(t==1?d>0:d<0)break;b=i}}return b};
const ra=(x,y)=>String.fromCharCode(65+x)+y,rc=r=>[r.charCodeAt(0)-65,+r.slice(1)];
const ac=(a,x,y)=>a.length<x||a.length>y;
function parse(f){let t=f.match(/"(""|[^"])*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|\d+(\.\d+)?|<=|>=|<>|\S/g)||[],p=0,refs=new Set();
const pk=()=>t[p];
const lv=(nx,ops)=>{let l=nx();while(ops.includes(pk())){let o=pk();p++;l=['o',o,l,nx()]}return l};
const cm=()=>lv(cc,['=','<>','<','>','<=','>=']),cc=()=>lv(ad,['&']),ad=()=>lv(ml,['+','-']),ml=()=>lv(pw,['*','/']);
function pw(){let l=un();while(pk()=='^'){p++;l=['o','^',l,un()]}return l}
function un(){let a;if(pk()=='-'||pk()=='+'){let o=pk();p++;a=['u',o,un()]}else a=at();while(pk()=='%'){p++;a=['p',a]}return a}
function rg(a,b){let A=rc(a),B=rc(b),x0=Math.min(A[0],B[0]),x1=Math.max(A[0],B[0]),y0=Math.min(A[1],B[1]),y1=Math.max(A[1],B[1]),o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)o.push(ra(x,y));return['R',o,x0,y0,x1-x0+1,y1-y0+1]}
const nr=s=>s.replace(/\$/g,'').toUpperCase();
function at(){let k=t[p];if(k==undefined)return['e','#NAME?'];
if(k[0]=='"'){p++;return['s',k.slice(1,-1).replace(/""/g,'"')]}
if(k[0]>='0'&&k[0]<='9'){p++;return['n',+k]}
if(/^\$?[A-Za-z]\$?\d+$/.test(k)){p++;let r=nr(k);refs.add(r);if(pk()==':'){p++;let q=nr(t[p]);p++;let g=rg(r,q);g[1].forEach(x=>refs.add(x));return g}let q=rc(r);return['r',r,q[0],q[1],1,1]}
if(/[A-Za-z]/.test(k[0])){p++;let w=k.toUpperCase();if(w=='TRUE')return['b',true];if(w=='FALSE')return['b',false];if(pk()=='('){p++;let a=[];if(pk()!=')'){a.push(cm());while(pk()==','){p++;a.push(cm())}}p++;return['c',w,a]}return['e','#NAME?']}
if(k=='('){p++;let e=cm();p++;return e}
return['e','#NAME?']}
return{n:cm(),refs}}
const rC=n=>n[0]=='r'?[n[1]]:n[0]=='R'?n[1]:null;
function ev(n,G){let t=n[0];if(t=='n'||t=='s'||t=='b')return n[1];if(t=='e')throw E(n[1]);if(t=='r'){let v=G(n[1]);if(isE(v))throw v;return v}if(t=='R')throw E(V0);
if(t=='p'||t=='u'){let v=toN(ev(n[t=='p'?1:2],G));if(t=='p'){let r=v/100;if(!isFinite(r))throw E(N0);return r==0?0:r}return n[1]=='-'?v==0?0:-v:v}
if(t=='o'){let a=ev(n[2],G),b=ev(n[3],G);if(n[1]=='&')return toT(a)+toT(b);if('+-*/^'.includes(n[1]))return arith(n[1],a,b);let c=cmp(a,b);return n[1]=='='?c==0:n[1]=='<>'?c!=0:n[1]=='<'?c<0:n[1]=='>'?c>0:n[1]=='<='?c<=0:c>=0}
return call(n,G)}
function call(n,G){let A=n[2],N=n[1];
if(N=='IF'){if(ac(A,2,3))throw E(V0);let c=toB(ev(A[0],G));return c?ev(A[1],G):A[2]?ev(A[2],G):false}
if('SUM AVERAGE MIN MAX COUNT CONCAT'.split(' ').includes(N)){if(!A.length)throw E(V0);let ns=[],k=0,x='',m=0;
for(let q of A){let cs=rC(q),rf=!!cs,vs=cs?cs.map(r=>G(r)):0;if(!vs){try{vs=[ev(q,G)]}catch(e){vs=[e]}}for(let v of vs){if(isE(v)){if(N=='COUNT')continue;throw v}if(N=='CONCAT'){x+=toT(v);continue}if(rf){if(typeof v=='number'){if(N=='COUNT')k++;else ns.push(v)}continue}if(N=='COUNT'){if(typeof v=='number'||typeof v=='boolean')k++;else if(typeof v=='string'){try{if(!isE(toN(v)))k++}catch(e){}}continue}ns.push(toN(v))}}
if(N=='CONCAT')return x;if(N=='COUNT')return k;m=ns.length;let s=0;for(let z of ns){s+=z;if(!isFinite(s))throw E(N0)}if(N=='SUM')return s==0?0:s;if(N=='AVERAGE'){if(!m)throw E('#DIV/0!');return s/m}if(N=='MIN')return m?Math.min(...ns):0;return m?Math.max(...ns):0}
if(N=='VLOOKUP'){if(ac(A,2,4))throw E(V0);let v=ev(A[0],G);if(v==null)throw E('#N/A');let q=A[1];if(!rC(q))throw E(V0);let c=I(toN(ev(A[2],G))),ap=A[3]?toB(ev(A[3],G)):true;if(c<1)throw E(V0);if(c>q[4])throw E('#REF!');let L=[];for(let y=0;y<q[5];y++)L.push(G(ra(q[2],q[3]+y)));let i=lk(v,L,ap?1:0);if(i<0)throw E('#N/A');return G(ra(q[2]+c-1,q[3]+i))}
if(N=='INDEX'){if(ac(A,2,3))throw E(V0);let q=A[0];if(!rC(q))throw E(V0);let r=I(toN(ev(A[1],G))),c=A[2]?I(toN(ev(A[2],G))):1;if(!A[2]&&q[5]==1&&q[4]>1){c=r;r=1}if(r<1||c<1)throw E(V0);if(r>q[5]||c>q[4])throw E('#REF!');return G(ra(q[2]+c-1,q[3]+r-1))}
if(N=='MATCH'){if(ac(A,2,3))throw E(V0);let v=ev(A[0],G);if(v==null)throw E('#N/A');let q=A[1];if(!rC(q))throw E(V0);let t=A[2]?I(toN(ev(A[2],G))):1;t=t>0?1:t<0?-1:0;if(q[5]>1&&q[4]>1)throw E('#N/A');let i=lk(v,rC(q).map(r=>G(r)),t);if(i<0)throw E('#N/A');return i+1}
if(N=='LEFT'||N=='RIGHT'||N=='LEN'){if(N=='LEN'?A.length!=1:ac(A,1,2))throw E(V0);let s=toT(ev(A[0],G));if(N=='LEN')return s.length;let k=A[1]?I(toN(ev(A[1],G))):1;if(k<0)throw E(V0);return N=='LEFT'?s.slice(0,k):s.slice(Math.max(0,s.length-k))}
if(N=='DATE'){if(A.length!=3)throw E(V0);let y=I(toN(ev(A[0],G))),m=I(toN(ev(A[1],G))),d=I(toN(ev(A[2],G)));if(y<1900||y>9999)throw E(N0);let s=Math.round((Date.UTC(y,m-1,d)-B0)/864e5);if(s<61||s>2958465)throw E(N0);return s}
if(N=='YEAR'||N=='MONTH'||N=='DAY'){if(A.length!=1)throw E(V0);let s=Math.floor(toN(ev(A[0],G)));if(s<61||s>2958465)throw E(N0);let z=new Date(B0+s*864e5);return N=='YEAR'?z.getUTCFullYear():N=='MONTH'?z.getUTCMonth()+1:z.getUTCDate()}
throw E('#NAME?')}
function pc(ct){let r;if(ct[0]=='='){r=parse(ct.slice(1));return{f:1,a:r.n,rf:r.refs}}return{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}}
let ids=fs.readdirSync(IN).filter(d=>fs.existsSync(IN+'/'+d+'/workbook.txt'));
for(let id of ids){let b=IN+(id?'/'+id:''),cl=new Map();
for(let ln of fs.readFileSync(b+'/workbook.txt','utf8').split('\n')){let i=ln.indexOf('\t');if(i<0)continue;cl.set(ln.slice(0,i),pc(ln.slice(i+1)))}
let F=new Set(),eg=new Map();for(let[r,c]of cl)if(c.f)F.add(r);
for(let r of F)eg.set(r,new Set([...cl.get(r).rf].filter(x=>F.has(x))));
let cy=new Set();for(let s of F){let vs=new Set([s]),st=[...eg.get(s)],x;while(x=st.pop()){if(x==s){cy.add(s);break}if(vs.has(x))continue;vs.add(x);st.push(...eg.get(x))}}
let V=new Map();for(let[r,c]of cl)if(!c.f)V.set(r,c.v);for(let r of cy)V.set(r,E('#CIRC!'));
function vl(r){if(V.has(r))return V.get(r);let c=cl.get(r),v;try{v=c&&c.f?ev(c.a,vl):null}catch(e){v=e}V.set(r,v);return v}
for(let r of F)if(!cy.has(r))vl(r);
let o=[];for(let[r,c]of cl){if(c.f){let v=V.get(r);o.push(r+'\t'+(v==null?'0':isE(v)?v.E:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v)))}}
let ob=OU+(id?'/'+id:'');fs.mkdirSync(ob,{recursive:true});fs.writeFileSync(ob+'/values.txt',o.length?o.join('\n')+'\n':'')}
