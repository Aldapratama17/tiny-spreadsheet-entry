import{readdirSync as R,readFileSync as F,mkdirSync as M,writeFileSync as W}from'node:fs';import{join as J}from'node:path';

const i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const [d,e,f,h,j,k,q]=E;
const H=x=>E.includes(x),K=(c,r)=>r*32+c;
const fl=Math.floor,tr=Math.trunc,sg=Math.sign,mi=Math.min,ma=Math.max,pw=Math.pow;
const n=x=>typeof x=='number',s=x=>typeof x=='string',b=x=>typeof x=='boolean',t=x=>typeof x;

const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function p(s){
 const t=[];let j=0;
 while(j<s.length){X.lastIndex=j;const m=X.exec(s);if(!m)break;j=X.lastIndex;
  if(m[1])t.push(['l',+m[1]]);else if(m[2])t.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);
  else if(m[3])t.push(['r',m[3].replaceAll('$','')]);else if(m[4])t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]]);
 }
 let i=0,op=x=>t[i]?.[0]==='o'&&t[i][1]===x;
 const prim=()=>{
  const x=t[i++];if(!x)return['l',null];
  if(x[0]=='l')return x;
  if(x[0]==='r'){const q=x[1].split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),a=q[0],b=q[1]||a;
   return['g',[mi(a[0],b[0]),mi(a[1],b[1]),ma(a[0],b[0]),ma(a[1],b[1])],!q[1]]}
  if(x[0]=='w'){
   if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(',')){i++;a.push(cmp())}}if(op(')'))i++;return['f',x[1],a]}
   return x[1]=='TRUE'?['l',true]:x[1]=='FALSE'?['l',false]:['l',null];
  }
  if(x[1]=='('){const a=cmp();if(op(')'))i++;return a}return['l',null];
 };
 const un=()=>op('-')||op('+')?['u',t[i++][1],un()]:prim();
 const pct=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
 const bin=(next,ops)=>()=>{let a=next();while(ops.includes(t[i]?.[1]))a=['b',t[i++][1],a,next()];return a;};
 const powr=bin(pct,'^'),prod=bin(powr,'*/'),add=bin(prod,'+-');
 const cat=bin(add,'&'),cmp=bin(cat,'=<> <=>=');return cmp();
}

const N=x=>{if(n(x))return x;if(b(x))return+x;if(x==null)return 0;if(!s(x))return NaN;const m=/^([+-]?)(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?(%?)$/.exec(x.trim());return m?+x.replace('%','')*(m[2]?1e-2:1):NaN};
const T=x=>s(x)?x:n(x)?String(+x.toPrecision(15)):b(x)?(x?'TRUE':'FALSE'):'';
const bool=x=>b(x)?x:n(x)?x!==0:x==null?false:s(x)?(x.toUpperCase()==='TRUE'?true:x.toUpperCase()==='FALSE'?false:e):e;
const I=x=>tr(N(x));
const Q=(x,p)=>{const d=new Date(Date.UTC(1899,11,30)+x*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][p]};

function run(w){
 const A=new Map,fs=[];let o='';
 for(const l of w.split('\n')){if(!l)continue;const[a,b]=l.split('\t'),[c,r]=[a.charCodeAt(0)-64,+a.slice(1)],x={c,r,i:a};
  if(b[0]=='='){x.a=p(b.slice(1));fs.push(x)}else x.v=b[0]=="'"?b.slice(1):b=='TRUE'?true:b=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(b)?+b:b;A.set(K(c,r),x)}
 const g=(c,r)=>{const x=A.get(K(c,r));if(!x)return null;if(!x.a)return x.v;if(x.b)return q;if(!('z'in x)){x.b=true;x.z=v(x.a);x.b=false}return x.z};
 const C=q=>{const a=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)a.push(g(c,r));return a},r=a=>a[2]?g(a[1][0],a[1][1]):C(a[1]);
 const G=a=>a?.[0]=='g'&&a[1];
 const vs=aa=>{const z=[];for(const a of aa)if(a[0]=='g')for(const x of C(a[1])){if(H(x))return[x];if(n(x))z.push(x)}else{const x=v(a);if(H(x))return[x];z.push(N(x))}return z};
 const l=x=>x.toLowerCase(),eq=(a,b)=>{if(H(a)||H(b))return false;if(a==null&&b==null)return true;if(a==null)return(n(b)?0:s(b)?'':false)==b;if(b==null)return(n(a)?0:s(a)?'':false)==a;return t(a)==t(b)&&(s(a)?l(a)==l(b):a==b)};
 const rk=x=>n(x)?0:s(x)?1:2,cmp=(a,b)=>{if(H(a))return-1;if(H(b))return 1;if(a==null)return cmp(0,b);if(b==null)return cmp(a,0);if(t(a)==t(b))return s(a)?l(a).localeCompare(l(b)):a==b?0:a<b?-1:1;return rk(a)-rk(b)};
 const L=(x,xs,type)=>{let at=-1;for(let i=0;i<xs.length;i++){const y=xs[i];if(y==null||H(y)||t(y)!=t(x))continue;if(!type&&eq(y,x))return i;if(type&&(type>0?y<=x:y>=x))at=i;else if(type)break}return at};
 const P=(a,r,c)=>r<1||c<1||r>a[3]-a[1]+1||c>a[2]-a[0]+1?f:g(a[0]+c-1,a[1]+r-1);
 function dt(a,n){const x=fl(N(v(a[0])));return x<61||x>2958465?k:Q(x,n)}
 const sd=(a,k)=>{const n=a[1]?I(v(a[1])):1;return n<0?e:k>0?T(v(a[0])).slice(0,n):n?T(v(a[0])).slice(-n):''};
 const ag=(a,t)=>{const z=vs(a);if(H(z[0]))return z[0];if(t==0)return z.some(x=>!Number.isFinite(x))?k:z.reduce((p,x)=>p+x,0);if(t==1)return z.length?z.reduce((p,x)=>p+x,0)/z.length:d;return z.length?(t==2?mi(...z):ma(...z)):0};
 const fn={
  SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
  COUNT:a=>a.reduce((sum,x)=>{if(x[0]=='g')return sum+C(x[1]).filter(n).length;const y=v(x);return sum+(n(y)||b(y)||s(y)&&!isNaN(N(y)))},0),
  IF:a=>{const b=bool(v(a[0]));return H(b)?b:v(b?a[1]:a[2]||['l',false])},
  VLOOKUP:a=>{const g=G(a[1]);if(!g)return e;const x=v(a[0]);if(H(x))return x;if(x==null||x==='')return j;const i=L(x,C([g[0],g[1],g[0],g[3]]),a[3]&&!bool(v(a[3]))?0:1);if(i<0)return j;const c=I(v(a[2]));return c<1?e:c>g[2]-g[0]+1?f:P(g,i+1,c)},
  INDEX:a=>{const g=G(a[0]);if(!g)return e;const r=I(v(a[1])),c=a[2]?I(v(a[2])):g[1]==g[3]&&g[2]>g[0]?r:1;return P(g,c?r:1,c||r)},
  MATCH:a=>{const g=G(a[1]);if(!g)return e;if(g[1]!=g[3]&&g[0]!=g[2])return j;const x=v(a[0]);if(H(x))return x;if(x==null||x==='')return j;const i=L(x,C(g),a[2]?sg(N(v(a[2]))):1);return i<0?j:i+1},
  CONCAT:a=>{let s='';for(const q of a)if(q[0]=='g')for(const x of C(q[1])){if(H(x))return x;s+=T(x)}else{const x=v(q);if(H(x))return x;s+=T(x)}return s},
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,-1),LEN:a=>T(v(a[0])).length,
  DATE:a=>{const y=I(v(a[0])),m=I(v(a[1])),d=I(v(a[2]));if(y<1900||y>9999)return k;const q=12*y+m-1,yy=fl(q/12),mm=q-yy*12+1,z=(Date.UTC(yy,mm-1,1)-Date.UTC(1899,11,30))/864e5+d-1;return z<61||z>2958465?k:z},YEAR:a=>dt(a,0),MONTH:a=>dt(a,1),DAY:a=>dt(a,2)
 };
 const ops={'+':(a,b)=>N(a)+N(b),'-':(a,b)=>N(a)-N(b),'*':(a,b)=>N(a)*N(b),'/':(a,b)=>N(b)==0?d:N(a)/N(b),'^':(a,b)=>N(a)==0&&N(b)==0?k:N(a)==0&&N(b)<0?d:pw(N(a),N(b)),'&':(a,b)=>T(a)+T(b),'=':eq,'<>':(a,b)=>!eq(a,b),'<':(a,b)=>cmp(a,b)<0,'>':(a,b)=>cmp(a,b)>0,'<=':(a,b)=>cmp(a,b)<=0,'>=':(a,b)=>cmp(a,b)>=0};
 function v(a){
  if(a[0]=='l')return a[1];if(a[0]=='g')return r(a);if(a[0]=='u'){const x=v(a[2]);return H(x)?x:a[1]=='+'?N(x):-N(x)}if(a[0]=='p'){const x=v(a[1]);return H(x)?x:N(x)/100}
  if(a[0]=='f'){const f=fn[a[1]];if(!f)return h;if(a[1]=='IF')return f(a[2]);for(const q of a[2]){const x=v(q);if(H(x))return x}return f(a[2])}
  const x=v(a[2]);if(H(x))return x;const y=v(a[3]);return H(y)?y:ops[a[1]](x,y);
 }
 for(const x of fs){const v=g(x.c,x.r);o+=`${x.i}\t${H(v)?v:s(v)?JSON.stringify(v):b(v)?(v?'TRUE':'FALSE'):String(v||0)}\n`}return o;
}
for(const id of R(i)){const dir=J(o,id);M(dir,{recursive:true});W(J(dir,'values.txt'),run(F(J(i,id,'workbook.txt'),'utf8')))}
