import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('document structure and JavaScript syntax',()=>{
 assert.ok(html.startsWith('<!doctype html>'));
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const m of html.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g))for(const id of m[1].split(' '))assert.ok(ids.includes(id),'Missing ID: '+id);
 assert.doesNotThrow(()=>new Function(script));
});
const make=(dataset={})=>({dataset,attrs:{},hidden:false,tabIndex:0,textContent:'',style:{setProperty(k,v){this[k]=v}},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,v){this[k]=v},focus(){this.focused=true}});
test('density, action counter and tab navigation using a minimal DOM mock',()=>{
 let density=make(),root=make(),status=make(),primary=make(),reset=make(),action=make(),tabs=[make(),make()],panels=[make(),make()];
 tabs.forEach((t,i)=>t.setAttribute('aria-controls','p'+i));density.value='.8rem';density.selectedOptions=[{text:'Compact'}];
 const map={'#density':density,'#density-status':status,'#primary':primary,'#reset':reset,'#action-status':action};
 new Function('document',script)({documentElement:root,querySelector:q=>map[q],querySelectorAll:()=>tabs,getElementById:id=>panels[Number(id.slice(1))]});
 density.change();primary.onclick();assert.equal(root.style['--pad'],'.8rem');assert.equal(status.textContent,'Compact layout');assert.equal(action.textContent,'Action executed 1 time(s)');
 reset.onclick();assert.equal(action.textContent,'Ready');tabs[0].onkeydown({key:'ArrowRight',preventDefault(){}});
 assert.equal(tabs[1].focused,true);assert.equal(tabs[1].attrs['aria-selected'],'true');assert.equal(panels[0].hidden,true);assert.equal(panels[1].hidden,false);
});
