(function(root){
'use strict';
const model=typeof module==='object' ? require('./model.js') : MODEL;
const fields=Object.keys(model.fields);
function predict(input){
 const values={}; for(const key of fields){ const v=input[key]; if((typeof v!=='number'&&typeof v!=='string')||String(v).trim()===''||!Number.isFinite(Number(v)))throw Error('مقدار نامعتبر: '+key); values[key]=Number(v); }
 let node=model.tree; const path=[];
 while(node.children.length){ const matches=node.children.filter(c=>{const [f,op,t]=c.rule; if(op==='lessOrEqual')return values[f]<=t;if(op==='greaterThan')return values[f]>t;throw Error('Unsupported predicate');}); if(matches.length!==1)throw Error('Invalid tree branch');node=matches[0];path.push({id:node.id,field:node.rule[0],operator:node.rule[1],threshold:node.rule[2],value:values[node.rule[0]]}); }
 return {values,score:node.score,confidence:node.distribution[String(node.score)],distribution:node.distribution,leaf:node.id,count:node.count,path};
}
function parseCSV(text){
 const rows=[];let row=[],v='',quoted=false,closed=false;
 text=text.replace(/^\uFEFF/,'');
 for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){v+='"';i++;}else{quoted=false;closed=true;}}else v+=c;continue;}if(c==='"'){if(v||closed)throw Error('Invalid CSV quote');quoted=true;}else if(c===','||c==='\n'||c==='\r'){row.push(v);v='';closed=false;if(c!==','){if(c==='\r'&&text[i+1]==='\n')i++;if(row.some(x=>x.trim()!==''))rows.push(row);row=[];}}else{if(closed)throw Error('Invalid CSV');v+=c;}}
 if(quoted)throw Error('Unclosed CSV quote');row.push(v);if(row.some(x=>x.trim()!==''))rows.push(row);return rows;
}
function batch(text){const [header,...rows]=parseCSV(text);if(!header)throw Error('فایل خالی است');const keys=header.map(x=>x.trim().toLowerCase());if(new Set(keys).size!==keys.length)throw Error('ستون تکراری');for(const f of fields)if(!keys.includes(f))throw Error('ستون وجود ندارد: '+f);if(!rows.length)throw Error('رکوردی وجود ندارد');if(rows.length>20000)throw Error('حداکثر 20,000 رکورد');return rows.map((row,i)=>{try{if(row.length!==keys.length)throw Error('تعداد ستون نامعتبر');return {index:i+1,...predict(Object.fromEntries(keys.map((k,j)=>[k,row[j]])))};}catch(e){return {index:i+1,error:e.message};}});}
const api={predict,batch,parseCSV,fields};if(typeof module==='object')module.exports=api;else root.Engine=api;
})(typeof window==='undefined'?globalThis:window);
