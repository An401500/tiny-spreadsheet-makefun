import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const EP=Date.UTC(1899,11,30),DY=864e5;
const E=c=>({e:c}),e=v=>!!v&&typeof v=='object'&&'e'in v;
const B=v=>e(v)?v:Array.isArray(v)?E('#VALUE!'):0;
const K=(c,r)=>r*32+c;
let S='',p=0,G=new Map(),ED=[];
const PP='=1<1>1&2+3-3*4/4^5';
const AC={SUM:19,AVERAGE:19,MIN:19,MAX:19,COUNT:19,CONCAT:19,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function P(m){let l=U();for(;;){let o=S.slice(p,p+2),k;if(o[1]!=='='&&o[1]!=='>')o=S[p];if(!o||(k=PP.indexOf(o[0]))<0)break;const q=+PP[k+1];if(q<m)break;p+=o.length;l=[10,o,l,P(q+1)];}return l;}
function U(){if(S[p]==='-'){p++;return[10,'-',[0,0],U()];}let v=A();for(;S[p]==='%';p++)v=[10,'/',v,[0,100]];return v;}
function rd(){const m=/^\$?([A-Za-z]+)\$?(\d*)/.exec(S.slice(p))||['','',''];p+=m[0].length;return[m[1],m[2]];}
function A(){
const m=/^(\d*\.?\d+)|^"((?:""|[^"])*)"/.exec(S.slice(p));
if(m){p+=m[0].length;if(m[1])return[0,+m[1]];return[1,m[2].replaceAll('""','"')];}
const c=S[p];
if(c==='('){p++;const x=P(1);p++;return x;}
if(c==='$'||c>='A'&&c<='Z'||c>='a'&&c<='z'){
const[w,d]=rd();
if(!w[1]&&d){const col=w.charCodeAt(0)-64,row=+d;if(S[p]===':'){p++;const[w2,d2]=rd();if(!w2[1]&&d2){const c2=w2.charCodeAt(0)-64,r2=+d2;for(let r=row;r<=r2;r++)for(let cc=col;cc<=c2;cc++)ED.push(r*32+cc);return[4,col,row,c2,r2];}}ED.push(K(col,row));return[3,col,row,col,row];}
if(!d&&(w==='TRUE'||w==='FALSE'))return[2,w==='TRUE'];
if(S[p]==='('){p++;const a=[];for(;S[p]!==')';){a.push(P(1));if(S[p]!==',')break;p++;}p++;return[6,w,a];}
return[5,w];
}
return[5,''];
}
function V(k){const c=G.get(k);if(!c||!c.ast||c.v!==undefined)return c?c.v:null;if(c.circ??(c.circ=H(k)))return E('#CIRC!');const v=ev(c.ast);return c.v=Array.isArray(v)?E('#VALUE!'):v;}
function W(q){const v=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)v.push(V(K(c,r)));return v;}
function H(k){const s=new Set([k]),w=[k];while(w.length){const x=w.pop();for(const y of G.get(x).eg)if(y===k)return true;else if(G.get(y)?.ast&&!s.has(y)){s.add(y);w.push(y);}}return false;}
function N(v){
if(typeof v!=='string')return+v||0;
const m=/^\s*([+-]?(\d*\.?\d+)([eE][+-]?\d+)?)(%?)\s*$/.exec(v);
if(!m)return E('#VALUE!');
return m[4]?+m[1]/100:+m[1];
}
function X(v){return typeof v==='string'?v:v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);}
function Y(v){
if(typeof v!=='string')return!!v;
return{true:true,false:false}[v.toLowerCase()]??E('#VALUE!');
}
function C(a,b){
if(e(a)||e(b))return e(a)?a:b;
const t=v=>+v===v?0:typeof v==='string'?1:2;
a=a??[0,'',false][t(b)];
b=b??[0,'',false][t(a)];
if(t(a)!==t(b))return t(a)-t(b);
if(t(a)!==1)return a-b;
a=a.toLowerCase();b=b.toLowerCase();
return a<b?-1:a>b?1:0;
}
function ev(x){
const t=x[0];
if(t<3)return x[1];
if(t===3)return V(K(x[1],x[2]));
if(t===4)return W(x.slice(1));
if(t>4&&t<7)return t===5?E('#NAME?'):cl(x);
const o=x[1];
const a=ev(x[2]),b=ev(x[3]);if(B(a))return B(a);if(B(b))return B(b);
if(o==='&')return X(a)+X(b);
if('<=>'.includes(o[0])){const c=C(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}
const n1=N(a),n2=N(b);if(e(n1)||e(n2))return e(n1)?n1:n2;
let r=o==='+'?n1+n2:o==='-'?n1-n2:o==='*'?n1*n2:o==='/'?(!n2?E('#DIV/0!'):n1/n2):!n1?(!n2?E('#NUM!'):n2<0?E('#DIV/0!'):0):n1**n2;
return e(r)?r:!isFinite(r)?E('#NUM!'):r;
}
function Z(a,f){
const m=f[0]==='C'?(f[3]==='C'?2:1):0;
let o=m===2?'':m===1?0:[];
for(const g of a){
const rf=g[0]>2&&g[0]<5;
for(const v of rf?W(g.slice(1)):[ev(g)]){
if(e(v)||Array.isArray(v)){if(m===1)continue;return B(v);}
if(m===2)o+=X(v);
else if(rf){if(v===+v)m===0?o.push(v):o++;}
else if(m===0){const n=N(v);if(e(n))return n;o.push(n);}
else if(v!==null&&!e(N(v)))o++;
}
}
if(f[0]==='M')return o.length?Math[f[1]==='I'?'min':'max'](...o):0;
if(f[0]==='S'||f[0]==='A'){const s=o.reduce((x,y)=>x+y,0);if(!isFinite(s))return E('#NUM!');return f[0]==='S'?s:o.length?s/o.length:E('#DIV/0!');}
return o;
}
function L(v,cs,ty){
const vt=typeof v;let b=-1;
for(let k=0;k<cs.length;k++){
const c=cs[k];
if(typeof c!==vt)continue;
const d=C(v,c);
if(!ty){if(!d)return k;}
else{if(d*ty<0)break;b=k;}
}
return b;
}
const na=g=>{const v=ev(g);if(B(v))return B(v);const n=N(v);return e(n)?n:n-n%1;};
const ba=g=>{const v=ev(g);if(B(v))return B(v);return Y(v);};
const vl=g=>{const v=ev(g);if(B(v))return B(v);return v===null?E('#N/A'):v;};
const rg=g=>g[0]>2&&g[0]<5?g.slice(1):0;
function cl(x){
const f=x[1],a=x[2],c=AC[f];
if(!c)return E('#NAME?');
if(a.length<(c/10|0)||a.length>c%10)return E('#VALUE!');
if('SUM AVERAGE MIN MAX COUNT CONCAT'.includes(f))return Z(a,f);
switch(f){
case 'IF':{
const b=ba(a[0]);return e(b)?b:b?ev(a[1]):a.length===3?ev(a[2]):false;
}
case 'VLOOKUP':{
const vv=vl(a[0]);if(e(vv))return vv;
const q=rg(a[1]);if(!q)return E('#VALUE!');
const cn=na(a[2]);if(e(cn))return cn;
const ap=a.length===4?ba(a[3]):true;if(e(ap))return ap;
if(cn<1||cn>q[2]-q[0]+1)return E(cn<1?'#VALUE!':'#REF!');
const p=L(vv,W([q[0],q[1],q[0],q[3]]),ap?1:0);
return p<0?E('#N/A'):V(K(q[0]+cn-1,q[1]+p));
}
case 'INDEX':{
const q=rg(a[0]);if(!q)return E('#VALUE!');
const rn=na(a[1]);if(e(rn))return rn;
let cn=a.length===3?na(a[2]):1,rw=rn;
if(e(cn))return cn;
if(a.length<3&&q[3]===q[1]&&q[2]>q[0]){cn=rw;rw=1;}
if(rw<1||cn<1||rw>q[3]-q[1]+1||cn>q[2]-q[0]+1)return E(rw<1||cn<1?'#VALUE!':'#REF!');
return V(K(q[0]+cn-1,q[1]+rw-1));
}
case 'MATCH':{
const vv=vl(a[0]);if(e(vv))return vv;
const q=rg(a[1]);if(!q)return E('#VALUE!');
const tn=a.length===3?na(a[2]):1;if(e(tn))return tn;
const ty=tn>0?1:tn<0?-1:0;
if(q[3]>q[1]&&q[2]>q[0])return E('#N/A');
const p=L(vv,W(q),ty);
return p<0?E('#N/A'):p+1;
}
case 'LEFT':case 'RIGHT':case 'LEN':{
const v=ev(a[0]);if(B(v))return B(v);
const s=X(v);
if(f==='LEN')return s.length;
const n=a.length===2?na(a[1]):1;if(e(n))return n;
if(n<0)return E('#VALUE!');
return f==='LEFT'?s.slice(0,n):s.slice(-n||s.length);
}
case 'DATE':{
const vs=a.map(na),bd=vs.find(e);if(bd)return bd;
if(vs[0]<1900||vs[0]>9999)return E('#NUM!');
const s=(Date.UTC(vs[0],vs[1]-1,vs[2])-EP)/DY;
return s>=61&&s<=2958465?s:E('#NUM!');
}
case 'YEAR':case 'MONTH':case 'DAY':{
const s=na(a[0]);if(e(s))return s;
const d=new Date(EP+s*DY);
return s<61||s>2958465?E('#NUM!'):f==='YEAR'?d.getUTCFullYear():f==='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
}
}
}
function f(v){
return v==null?'0':v===true?'TRUE':v===false?'FALSE':v.e||JSON.stringify(v);
}
function sv(text){
G=new Map();
const o=[];
for(const line of text.trim().split('\n')){
const[ref,ct]=line.split('\t');
const k=K(ref.charCodeAt(0)-64,+ref.slice(1));
if(ct[0]==='='){S=ct.slice(1);p=0;G.set(k,{eg:ED=[],ast:P(1)});o.push([ref,k]);}
else G.set(k,{v:ct[0]==="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+\.?\d*$/.test(ct)?+ct:ct)});
}
let out='';
for(const[ref,k]of o)out+=ref+'\t'+f(V(k))+'\n';
return out;
}
for(const d of fs.readdirSync(I))fs.mkdirSync(O+'/'+d,{recursive:true}),fs.writeFileSync(O+'/'+d+'/values.txt',sv(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));
