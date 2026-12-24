(() => {
'use strict';
const OWNER='niroouniverse-creator', BULLETIN='NU-PUBLIC-BULLETINS';
const $=s=>document.querySelector(s);
const state={bulletins:null,publicIndex:null,protocols:null,docs:new Map(),searchCorpus:[],current:null};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rawUrl=(repo,path)=>'https://raw.githubusercontent.com/'+OWNER+'/'+repo+'/main/'+path.split('/').map(encodeURIComponent).join('/');
const sourceUrl=(repo,path)=>'https://github.com/'+OWNER+'/'+repo+'/blob/main/'+path;
async function getText(url){const r=await fetch(url,{cache:'no-cache'});if(!r.ok)throw new Error('HTTP '+r.status);return r.text()}
async function getJson(url){return JSON.parse(await getText(url))}
async function doc(path){if(state.docs.has(path))return state.docs.get(path);const p=getText('./'+path).then(t=>{state.docs.set(path,t);return t});state.docs.set(path,p);return p}
function inline(s,path){
 let out=esc(s);
 out=out.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,href)=>{
  const dest=href.trim();
  if(dest.startsWith('#'))return '<a href="'+esc(dest)+'">'+label+'</a>';
  if(/^(javascript|data|vbscript):/i.test(dest))return label;
  if(dest.endsWith('.md')&&!/^https?:/i.test(dest)){
   try{const base='https://github.com/'+OWNER+'/'+BULLETIN+'/blob/main/'+path;const u=new URL(dest,base);const marker='/blob/main/';const at=u.pathname.indexOf(marker);
    if(u.hostname==='github.com'&&at>=0)return '<a href="#doc='+encodeURIComponent(u.pathname.slice(at+marker.length))+'">'+label+'</a>';
   }catch(e){}
  }
  if(/^https:\/\//i.test(dest))return '<a href="'+esc(dest)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
  return label;
 });
 out=out.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
 return out;
}
function markdown(md,path){
 const lines=md.replace(/\r/g,'').split('\n');let html='',para=[],list='',table=[];
 const flushPara=()=>{if(para.length){html+='<p>'+para.map(x=>inline(x,path)).join('<br>')+'</p>';para=[]}};
 const flushList=()=>{if(list){html+='</'+list+'>';list=''}};
 const flushTable=()=>{if(table.length){const rows=table.filter(x=>!/^\s*\|?\s*:?-{3,}/.test(x));if(rows.length){html+='<table>';rows.forEach((row,i)=>{const cells=row.trim().replace(/^\||\|$/g,'').split('|');html+='<tr>'+cells.map(c=>i===0?'<th>'+inline(c.trim(),path)+'</th>':'<td>'+inline(c.trim(),path)+'</td>').join('')+'</tr>'});html+='</table>'}table=[]}};
 for(const line of lines){const t=line.trim();if(!t){flushPara();flushList();flushTable();continue}
  if(t.startsWith('|')){flushPara();flushList();table.push(t);continue}else flushTable();
  const h=t.match(/^(#{1,4})\s+(.+)$/);if(h){flushPara();flushList();html+='<h'+h[1].length+'>'+inline(h[2],path)+'</h'+h[1].length+'>';continue}
  if(/^---+$/.test(t)||/^\*\*\*+$/.test(t)){flushPara();flushList();html+='<hr>';continue}
  if(/^>/.test(t)){flushPara();flushList();html+='<blockquote>'+inline(t.replace(/^>\s?/,''),path)+'</blockquote>';continue}
  const li=t.match(/^[-*+]\s+(.+)$/);if(li){flushPara();if(list!=='ul'){flushList();list='ul';html+='<ul>'}html+='<li>'+inline(li[1],path)+'</li>';continue}
  const ol=t.match(/^\d+\.\s+(.+)$/);if(ol){flushPara();if(list!=='ol'){flushList();list='ol';html+='<ol>'}html+='<li>'+inline(ol[1],path)+'</li>';continue}
  flushList();para.push(t);
 }
 flushPara();flushList();flushTable();return html;
}
function titleOf(md){const m=md.match(/^#\s+(.+)$/m);return m?m[1].replace(/\*\*/g,''):'N.U Public Document'}
function excerpt(md,max){return md.replace(/^#+\s*/gm,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*|#>]/g,'').replace(/\s+/g,' ').trim().slice(0,max)+'…'}
function statusLabel(s){return String(s||'').replace(/_/g,' ').replace(/\s+/g,' ').trim()}
function renderFeatured(){
 const paths=state.bulletins.featured_notices||[];
 $('#featured-grid').innerHTML=paths.map((p,i)=>{const md=state.docs.get(p)||'';return '<a class="feature-card" href="#doc='+encodeURIComponent(p)+'"><span class="num">N.U / 0'+(i+1)+'</span><div><h3>'+esc(titleOf(md))+'</h3><p>'+esc(excerpt(md,145))+'</p></div><span class="open">گشودن مسیر ↗</span></a>'}).join('');
}
function renderAnnouncements(){
 const md=state.docs.get('boards/announcements.md')||'';
 const section=md.split('## Current public notices')[1]?.split('\n## ')[0]||md;
 const entries=section.split('\n').filter(line=>/^- \*\*ANN-/.test(line)).slice(-6).reverse().map(line=>{const m=line.match(/^- \*\*(ANN-[^*]+)\*\*(.*)$/);return m?[m[1],m[2]]:null}).filter(Boolean);
 $('#announcement-list').innerHTML=entries.length?entries.map(m=>'<article class="notice-card"><small>'+esc(m[0])+'</small><h3>'+esc(m[1].replace(/^\s*[—-]\s*/,''))+'</h3></article>').join(''):'<p class="loading">اعلان تازه‌ای برای نمایش پیدا نشد.</p>';
}
function renderWorks(){
 const items=state.publicIndex?.public_sources||[];
 $('#works-grid').innerHTML=items.slice(-9).reverse().map(x=>'<article class="work-card"><h3>'+esc(x.title)+'</h3><span class="status">'+esc(statusLabel(x.review_status))+'</span><a href="'+esc(x.url)+'" target="_blank" rel="noopener">مشاهده منبع اصلی ↗</a></article>').join('')||'<p class="loading">نمایه عمومی در دسترس نیست.</p>';
}
function renderBoards(){
 const names={'discovery-atlas':'نقشه کشف N.U','announcements':'اعلان‌های عمومی','media-publications':'انتشارات رسانه‌ای','independent-stories':'داستان‌ها و آثار مستقل','future-development-proposals':'پیشنهادهای توسعه','creator-opportunities':'فرصت‌های سازندگان','nu-public-references':'مراجع عمومی N.U','independent-publications':'انتشارات مستقل','public-keyword-index':'نمایه کلیدواژه‌ها'};
 const boardLinks=(state.bulletins.boards||[]).map(b=>({id:b.id,path:b.path,title:names[b.id]||b.id}));
 const policyNames={'policies/listing-policy.md':'سیاست فهرست‌گذاری عمومی','policies/rights-and-attribution.md':'حقوق و انتساب','policies/link-availability-and-reappearance.md':'دسترس‌پذیری و بازگشت پیوندها'};
 (state.bulletins.policies||[]).forEach(path=>boardLinks.push({id:'POLICY',path,title:policyNames[path]||path}));
 (state.bulletins.public_guides||[]).forEach(path=>boardLinks.push({id:'GUIDE',path,title:'راهنمای سازندگان N.U'}));
 $('#boards-grid').innerHTML=boardLinks.map(b=>'<a class="board-link" href="#doc='+encodeURIComponent(b.path)+'"><div><strong>'+esc(b.title)+'</strong><small>'+esc(b.id.toUpperCase())+'</small></div><span>↗</span></a>').join('');
}
function renderProtocols(){
 const items=state.protocols?.protocols||[];
 $('#protocol-grid').innerHTML=items.map(p=>'<a class="protocol-card" href="'+esc(sourceUrl('N.U-Protocol-Registry',p.path))+'" target="_blank" rel="noopener"><div><strong>'+esc(p.id)+'</strong><small>'+esc(p.path.split('/').pop().replace('.md','').replace(/-/g,' '))+'</small></div><span>↗</span></a>').join('');
}
async function openDoc(path){
 if(!path||path.split('/').includes('..'))return;
 try{const md=await doc(path);state.current=path;$('#document-view').innerHTML=markdown(md,path);$('#source-link').href=sourceUrl(BULLETIN,path);$('#reader').hidden=false;
  ['featured','announcements','works','boards','protocols'].forEach(id=>document.getElementById(id).hidden=true);
  $('.search-band').hidden=true;$('.hero').hidden=true;window.scrollTo(0,0);history.replaceState(null,'','#doc='+encodeURIComponent(path));
 }catch(e){$('#document-view').innerHTML='<p>این سند اکنون بارگذاری نشد. لطفاً از لینک منبع استفاده کن.</p>'}
}
function home(){
 $('#reader').hidden=true;['featured','announcements','works','boards','protocols'].forEach(id=>document.getElementById(id).hidden=false);
 $('.search-band').hidden=false;$('.hero').hidden=false;state.current=null;history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);
}
function buildSearch(){const paths=(state.bulletins.boards||[]).map(x=>x.path).concat(state.bulletins.featured_notices||[],state.bulletins.policies||[],state.bulletins.public_guides||[]);const docs=paths.map(path=>({path,title:titleOf(state.docs.get(path)||''),body:state.docs.get(path)||''}));const works=(state.publicIndex?.public_sources||[]).map(x=>({title:x.title,body:x.review_status||'',url:x.url}));state.searchCorpus=docs.concat(works)}
function search(q){
 const box=$('#search-results');if(!q.trim()){box.hidden=true;return}
 const terms=q.toLowerCase().split(/\s+/).filter(Boolean);
 const hits=state.searchCorpus.map(d=>({...d,score:terms.reduce((n,t)=>n+(d.title.toLowerCase().includes(t)?3:0)+(d.body.toLowerCase().includes(t)?1:0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,12);
 box.hidden=false;box.innerHTML=hits.length?hits.map(x=>x.url?'<a class="search-result" href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(x.title)+'<small>PUBLIC SOURCE · '+esc(statusLabel(x.body))+'</small></a>':'<a class="search-result" href="#doc='+encodeURIComponent(x.path)+'">'+esc(x.title)+'<small>'+esc(x.path)+'</small></a>').join(''):'<p class="loading">نتیجه‌ای پیدا نشد.</p>';
}
async function init(){
 try{
  state.bulletins=await getJson('./index.json');
  const results=await Promise.all([getJson(rawUrl('N.U-Public-Index','index.json')),getJson(rawUrl('N.U-Protocol-Registry','index.json'))]);
  state.publicIndex=results[0];state.protocols=results[1];
  const paths=[...(state.bulletins.featured_notices||[]),...(state.bulletins.boards||[]).map(x=>x.path),...(state.bulletins.policies||[]),...(state.bulletins.public_guides||[])];
  await Promise.all(paths.map(p=>doc(p).catch(()=>'')));
  renderFeatured();renderAnnouncements();renderWorks();renderBoards();renderProtocols();buildSearch();
  $('#connection').textContent='PUBLIC INDEXES CONNECTED · '+new Date().toLocaleDateString('en-GB');
  const route=location.hash.match(/^#doc=(.+)$/);if(route)openDoc(decodeURIComponent(route[1]));
 }catch(e){console.error(e);$('#connection').textContent='اتصال به منابع عمومی کامل نشد';['featured-grid','announcement-list','works-grid','protocol-grid'].forEach(id=>$('#'+id).innerHTML='<p class="loading">بارگذاری ناموفق بود. پیوند مخازن در بالای صفحه موجود است.</p>')}
}
document.addEventListener('click',e=>{
 const d=e.target.closest('[data-doc]');if(d){openDoc(d.dataset.doc);return}
 if(e.target.closest('#back-home')){home();return}
 const a=e.target.closest('a[href^="#doc="]');if(a){e.preventDefault();openDoc(decodeURIComponent(a.getAttribute('href').slice(5)))}
});
$('#search').addEventListener('input',e=>search(e.target.value));
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('#search').focus()}if(e.key==='Escape'){home();$('#search').value='';$('#search-results').hidden=true}});
window.addEventListener('hashchange',()=>{const m=location.hash.match(/^#doc=(.+)$/);if(m&&decodeURIComponent(m[1])!==state.current)openDoc(decodeURIComponent(m[1]));else if(!location.hash&&state.current)home()});
init();
})();