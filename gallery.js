'use strict';
const gallery=document.querySelector('#project-gallery');
function element(tag,txt,cls){const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e;}
(window.PORTFOLIO_PROJECTS||[]).filter(p=>p.published!==false).forEach((p,i)=>{const card=element('article');if(p.images.length){const link=element('a');link.href=p.images[0];link.target='_blank';link.rel='noopener';const img=element('img');img.src=p.images[0];img.alt=p.title;img.loading='lazy';link.append(img);card.append(link);}card.append(element('p',`${p.category} / ${String(i+1).padStart(2,'0')}`,'eyebrow category'),element('h3',p.title),element('p',p.tools,'tools'),element('p',p.description));if(p.images.length>1){const extras=element('div',null,'extra-images');p.images.slice(1).forEach((src,j)=>{const a=element('a',`View image ${j+2} ↗`);a.href=src;a.target='_blank';a.rel='noopener';extras.append(a);});card.append(extras);}gallery.append(card);});
if(!gallery.children.length)gallery.append(element('p','New work coming soon.'));
if(['localhost','127.0.0.1','[::1]'].includes(location.hostname)||location.protocol==='file:')document.querySelector('#editor-link').hidden=false;
