import fs from 'node:fs';
const file=new URL('./index.html',import.meta.url);
const source=fs.readFileSync(new URL('./review-core.cjs',import.meta.url),'utf8');
const page=fs.readFileSync(file,'utf8');
fs.writeFileSync(file,page.replace(/\/\* REVIEW_CORE_START \*\/[\s\S]*?\/\* REVIEW_CORE_END \*\//,()=>`/* REVIEW_CORE_START */\n${source}\n/* REVIEW_CORE_END */`));
console.log('Built self-contained index.html; no external dependencies.');
