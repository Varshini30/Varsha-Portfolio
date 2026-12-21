
(function(){
const {h,render,Component}=preact;
function look(v,p){p=p.trim();if(p==='true')return true;if(p==='false')return false;if(/^-?\d+(\.\d+)?$/.test(p))return +p;let o=v;for(const k of p.split('.')){if(o==null)return undefined;o=o[k];}return o;}
const RX=/\{\{\s*([^}]+?)\s*\}\}/g, WHOLE=/^\{\{\s*([^}]+?)\s*\}\}$/;
function interp(s,v){return s.replace(RX,(_,p)=>{const x=look(v,p);return x==null?'':String(x)});}
function conv(n,v){
  if(n.nodeType===3){const t=n.nodeValue;return t.indexOf('{{')<0?t:interp(t,v);}
  if(n.nodeType!==1)return null;
  const props={};
  for(const a of n.attributes){let name=a.name,val=a.value;const m=val.match(WHOLE);
    let x=m?look(v,m[1]):(val.indexOf('{{')>=0?interp(val,v):val);
    if(name==='classname')name='class';
    props[name]=x;}
  const kids=[];for(const c of n.childNodes){const k=conv(c,v);if(k!==null&&k!=='')kids.push(k);}
  return h(n.localName,props,...kids);
}
class DCLogic extends Component{
  render(){const v=this.renderVals();return conv(window.__TPL,v);}
}
window.DCLogic=DCLogic;
window.__mount=function(){const t=document.getElementById('tpl').content;const els=[...t.childNodes].filter(c=>c.nodeType===1);
  const wrap=document.createElement('div');els.forEach(e=>wrap.appendChild(e.cloneNode(true)));window.__TPL=wrap;
  const root=document.getElementById('root');render(h(Component2,{...window.__PROPS}),root);
  function Component2(p){return h(window.Component,p)}
  if(location.hash){setTimeout(()=>{const e=document.getElementById(location.hash.slice(1));if(e)e.scrollIntoView();},300);}
};
})();
