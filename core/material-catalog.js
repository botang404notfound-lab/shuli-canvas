(function(){"use strict";const GW=window.GW,e="gewu.materialCatalog.v1",t="gewu.palette.recent",i=30;let r=[],n={rows:[],byId:new Map,index:new Map},s=0;const normalize=e=>String(e??"").normalize("NFKC").trim().toLowerCase();function snapshotNow(){const e=[GW.materialRegistry.revision(),GW.physicsModels?.revision(),GW.AUTHOR_WORKS,GW.simDemos,GW.settings?.customShapes===!1,JSON.stringify(GW.settings?.toolCustom?.hidden||{})];if(e.every((e,t)=>Object.is(e,r[t])))return n;const t=GW.materialAdapters.collect().map(e=>{for(const t of Object.values(e))Array.isArray(t)&&Object.freeze(t);return Object.freeze(e)});t.sort((e,t)=>e.id<t.id?-1:e.id>t.id?1:0);const i=new Map(t.map(e=>[e.id,e]));return n={rows:t,byId:i,index:new Map},r=e,s++,n}function history(){try{const r=localStorage.getItem(e),n=r?null:JSON.parse(localStorage.getItem(t)||"[]"),s=r?JSON.parse(r):{recent:n},strings=e=>Array.isArray(e)?[...new Set(e.filter(e=>typeof e==="string"))]:[];return{favorites:strings(s?.favorites),recent:strings(s?.recent).slice(0,i)}}catch(r){return{favorites:[],recent:[]}}}function writeHistory(t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch(i){return!1}}function get(e){return snapshotNow().byId.get(e)||null}function search(e,t={}){const i=snapshotNow(),r=normalize(e),n=r.split(/\s+/).filter(Boolean),s=t.category||[],o=t.favorite||t.recent?history():null,a=[];for(const c of i.rows){if(!t.includeHidden&&c.visibility!=="visible")continue;if(t.kind&&c.kind!==t.kind)continue;if(t.subject&&c.subject!==t.subject)continue;if(t.stage&&c.stage!==t.stage)continue;if(t.familyId&&c.familyId!==t.familyId)continue;if(t.capability&&!c.capabilities.includes(t.capability))continue;if(!s.every((e,t)=>c.category[t]===e))continue;if(t.favorite&&!o.favorites.includes(c.id))continue;if(t.recent&&!o.recent.includes(c.id))continue;if(!n.length){a.push([c,0]);continue}let e=i.index.get(c.id);if(e===void 0&&(e=normalize([c.id,c.name,c.legacyId,c.stage,...c.category,...c.aliases,...c.keywords,c.description].join(" ")),i.index.set(c.id,e)),!n.every(t=>e.includes(t)))continue;const l=normalize(c.name),u=normalize(c.id)===r||normalize(c.legacyId)===r,f=u?200:n.reduce((e,t)=>e+(l===t?100:l.startsWith(t)?60:l.includes(t)?40:5),0);a.push([c,f])}return a.sort((e,t)=>t[1]-e[1]).map(([e])=>e)}function resolve(e){if(!e||typeof e!=="object")return null;const{type:t,key:i,data:r}=e;if((t==="formula"||t==="text")&&r?.solution?.source)return get("solution:"+r.solution.source);if(t==="pb"||t==="ms")return get(t+":"+i);if(t==="stk")return get("sticker:"+i);if(t==="sim")return get("sim:"+r?.sim);if(t==="web"){if(r?.work)return get("work:"+r.work);const e=String(r?.url||"").replace(/\\/g,"/").split(/[?#]/,1)[0],t=/^(?:simhtml\/|\.\/simhtml\/|file:|app:|\/|[A-Z]:\/)/i.test(e)&&/(?:^|\/)(simhtml\/[^?#]+\.html)$/i.exec(e);return t?get("web:"+t[1]):null}if(e.paper)return get("paper:"+e.paper);return e.kind==="shape"?get("shape:"+t)||get("stencil:"+t):null}function byUsage(e,t={}){return history()[e].map(get).filter(e=>e&&(t.includeHidden||e.visibility==="visible"))}function setFavorite(e,t=!0){if(!get(e))return!1;const i=history();return i.favorites=i.favorites.filter(t=>t!==e),t&&i.favorites.push(e),writeHistory(i)}function remember(e){if(get(e)?.visibility!=="visible")return!1;const t=history();return t.recent=[e,...t.recent.filter(t=>t!==e)].slice(0,i),writeHistory(t)}function activate(e){if(!GW.publicSubjects.check(e))return false;const t=get(e);if(!t||t.visibility!=="visible")return!1;const i=GW.materialAdapters.activate(t);return i!==!1&&i!==null&&remember(t.id),i}function simThumbnail(e){const t=get(e);if(t?.kind==="sim")return"assets/sim-thumbs/native-"+t.legacyId+".webp";if(t?.kind==="web")return"assets/sim-thumbs/web-"+t.legacyId.slice("simhtml/".length,-".html".length).replaceAll("/","-")+".webp";return""}GW.materialCatalog=Object.freeze({list:e=>search("",e),search,get,resolve,activate,simThumbnail,icon:e=>{const t=get(e);return t?GW.materialAdapters.icon(t):""},revision:()=>(snapshotNow(),s),invalidate(){GW.materialRegistry.touch()},setFavorite,remember,favorites:e=>byUsage("favorites",e),recent:e=>byUsage("recent",e)})})();
// GitHub 公开版仅展示数理素材目录。课堂使用请在官网登录。
(() => {
  const G = window.GW;
  const url = 'https://slwxhb.com/#workbench';
  function blocked(id) {
    if (!id || !/^(pb|ms|stencil|web|sim):/.test(id)) return false;
    const row = G.materialCatalog.get(id);
    return row && row.kind !== 'custom' && ['数学','物理'].includes(row.subject);
  }
  const free=new Set(["aw-spring-pq", "aw-ringball", "aw-incline-3d", "aw-bounce2", "aw-utrack-3d", "aw-ring3ball-3d", "aw-hall-thruster-3d", "aw-conveyor-collide-3d", "aw-cyclotron-boundary-3d", "aw-rod-split-3d", "aw-sphere-bounce-3d", "aw-two-nail-3d", "aw-tokamak-3d", "aw-wind-turbine-3d", "aw-solar-farm-3d", "aw-emf-3d", "aw-sun-east-3d", "aw-magnetic-lab", "aw-conic-section", "aw-efield-projectile", "aw-arc-groove", "aw-ring-halfpipe-spring-3d", "aw-frog-fly-3d", "aw-coil-flux-3d", "aw-cylinder-flux-3d", "aw-earth-field-3d", "aw-bar-magnet-3d", "aw-ampere-loop-3d", "aw-ring-current-3d", "aw-horseshoe-magnet-3d", "aw-straight-wire-3d", "aw-helmholtz-coil-3d", "aw-solenoid-3d", "aw-water-jet-3d", "aw-spring-vt-3d", "aw-arc-collide-3d", "aw-momentum-track-3d", "aw-parallel-wires-3d"]);
  const label=id=>free.has(id)?'注册即用':'需购买';
  function work(id) {
    const w=G.authorWorks.get(id);
    if(w) show({name:w.title,subject:w.group},!free.has(id));
  }
  function link() {
    return G.h('a', {href:url, target:'_blank', rel:'noopener noreferrer',
      style:{display:'inline-block',borderRadius:'10px',padding:'10px 20px',background:'#106a61',color:'white',textDecoration:'none'}},'官网注册 / 登录');
  }
  function check(id) {
    if (!blocked(id)) return true;
    return show(G.materialCatalog.get(id),false);
  }
  function show(row,paid) {
    if (document.getElementById('subject-continue')) return false;
    const h=G.h;
    const panel=document.querySelector('.shape-panel') || document.fullscreenElement || document.body;
    const d=h('dialog',{id:'subject-continue','aria-labelledby':'subject-continue-title',
        style:{colorScheme:'light dark',background:'Canvas',color:'CanvasText',border:'1px solid #8898a455',borderRadius:'17px',padding:'24px',width:'min(370px,78vw)',boxShadow:'0 16px 64px #0b213c42',lineHeight:'1.6'},
        onkeydown:e=>e.stopPropagation(),onclose:()=>d.remove()},
      h('div',{style:{fontSize:'14px',opacity:'.8'}},row.subject+' · '+row.name),
      h('h1',{id:'subject-continue-title',style:{fontSize:'21px',margin:'9px 0'}},paid?'这件作品需购买':'官网注册即用'),
      h('p',{style:{fontSize:'15px',margin:'0 0 20px'}},(paid?'已购买请直接登录，未购买可前往积分商城。':'免费使用，无需积分。已有账号可直接登录。')+'在官网画布中搜索「'+row.name+'」。'),
      h('div',{style:{marginBottom:'18px'}},
        h('a',{href:'https://slwxhb.com/help.html#invite',target:'_blank',rel:'noopener noreferrer',style:{color:'LinkText'}},'如何获取邀请码'),
        ...(paid?[h('a',{href:'https://slwxhb.com/#vip',target:'_blank',rel:'noopener noreferrer',style:{marginLeft:'16px',color:'LinkText'}},'前往积分商城')]:[])),
      h('div',{style:{display:'flex',flexWrap:'wrap',gap:'12px',alignItems:'center',justifyContent:'flex-end'}},
        h('button',{type:'button',class:'gw-btn',onclick:()=>d.close()},'返回画布'),link()));
    panel.append(d);d.showModal();return false;
  }
  function uid(type,data) { return G.materialCatalog.resolve({type,data})?.id; }
  G.publicSubjects={blocked, check, uid, link, label, work};
})();
