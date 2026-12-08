// Render smoke test using a minimal DOM shim; not a replacement for Chromium E2E.
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const code=html.split('<script>')[1].split('</script>')[0];
const elements={};
function el(id){return elements[id] ||= {id,innerHTML:'',textContent:'',value:'',dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},querySelectorAll(){return []}}}
const navPages=['home','academy','mission','exam','progress','library','profile','categorization','ctf','reasoning'];
const navNodes=navPages.map(page=>({dataset:{page},onclick:null})); const actionNodes=new Map();
const document={
 documentElement:{lang:''},
 querySelector(sel){if(sel.startsWith('#'))return el(sel.slice(1));return null},
 querySelectorAll(sel){
  if(sel==='[data-page]')return navNodes;
  if(sel==='[data-action]') {const markup=el('view').innerHTML;return [...markup.matchAll(/data-action="([^"]+)"/g)].map(m=>{const a=m[1];if(!actionNodes.has(a))actionNodes.set(a,{dataset:{action:a},onclick:null});return actionNodes.get(a)});}
  return [];
 },addEventListener(){},
};
const localStorage={getItem(){return null},setItem(){},removeItem(){}};
const window={addEventListener(){},scrollTo(){}};
const context={document,window,localStorage,console,structuredClone,Date,Math,JSON,Array,Object,String,Number,RegExp,Map,Set,Promise,Intl,crypto:{randomUUID:()=> 'test-id'},setInterval:()=>1,clearInterval(){},alert(){},confirm:()=>true,Blob:function(){},URL:{createObjectURL(){return ''},revokeObjectURL(){}},FileReader:function(){}};
vm.createContext(context);vm.runInContext(code,context,{timeout:5000});
const pages=['home','academy','mission','exam','progress','library','profile','categorization','ctf','reasoning'];
const results=[];
for(const page of pages){
 const node=document.querySelectorAll('[data-page]').find(x=>x.dataset.page===page);
 try{node.onclick();const rendered=el('view').innerHTML;results.push({page,ok:rendered.length>100,chars:rendered.length});}
 catch(e){results.push({page,ok:false,error:String(e)});}
}
// Open level-2 lesson through its generated action and render it.
try{
 navNodes.find(x=>x.dataset.page==='academy').onclick();
 const action=document.querySelectorAll('[data-action]').find(x=>x.dataset.action==='lesson:l11');
 if(!action)throw Error('No se encontró el acceso a l11');
 action.onclick();
 results.push({page:'lesson-l11',ok:el('view').innerHTML.includes('Gobierno del sistema y roles'),chars:el('view').innerHTML.length});
}catch(e){results.push({page:'lesson-l11',ok:false,error:String(e)});}
console.log(JSON.stringify(results,null,2));
if(results.some(x=>!x.ok))process.exit(1);
