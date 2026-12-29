import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,access} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {assemble,themes} from '../skills/fungi-ui/scripts/assemble.mjs';
test('grill-form retains input and resolves its schema against the shared kit',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ui-assembly-test-')),input=path.join(dir,'input.json');
 await writeFile(input,JSON.stringify({title:'Original'}));
 const bundle=await assemble({assets:new URL('../skills/grill-form/assets/',import.meta.url),entry:'form.html',input});
 const page=await readFile(bundle.html,'utf8');
 for(const [,file] of page.matchAll(/(?:href|src)="([^":]+)"/g))await access(path.join(bundle.directory,file));
 const model=await import(pathToFileURL(path.join(bundle.directory,'workflow/assets/model.mjs')));
 assert.equal(typeof model.normalizeSpec,'function');
 await assert.rejects(access(path.join(bundle.directory,'workflow/assets/vendor')));
 await assert.rejects(access(path.join(bundle.directory,'workflow/assets/workflow')));
 await assert.rejects(access(path.join(bundle.directory,'workflow/assets/fungi-ui')));
 await writeFile(input,JSON.stringify({title:'Edited'}));
 assert.equal(JSON.parse(await readFile(bundle.input,'utf8')).title,'Original');
 await access(path.join(bundle.directory,'fungi-ui/assets/vendor/pele-LICENSE'));
});
test('a theme comes from the explicit option, then the personal setting, then the template default',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ui-theme-test-')),settings=path.join(dir,'settings.json');
 const options={assets:new URL('../skills/grill-form/assets/',import.meta.url),entry:'form.html',settings};
 const tag=async bundle=>(await readFile(bundle.html,'utf8')).match(/<html\b[^>]*>/)[0];
 const fallback=await assemble(options);assert.equal(fallback.theme,'classic');assert.equal(await tag(fallback),'<html lang="en" data-theme="classic">');
 await writeFile(settings,JSON.stringify({theme:'paper'}));
 const personal=await assemble(options);assert.equal(personal.theme,'paper');assert.equal(await tag(personal),'<html lang="en" data-theme="paper">');
 assert.equal((await assemble({...options,theme:'paper-dark'})).theme,'paper-dark');
 await writeFile(settings,JSON.stringify({theme:'papyrus'}));
 await assert.rejects(assemble(options),/Unknown theme "papyrus"\. Available: classic, paper, paper-dark\./);
});
test('every theme is imported into the theme layer and every bundled font exists',async()=>{
 const assets=new URL('../skills/fungi-ui/assets/',import.meta.url),css=await readFile(new URL('ui.css',assets),'utf8');
 for(const name of (await themes()).slice(1))assert.ok(css.includes(`@import url(themes/${name}.css) layer(fungi-theme);`),name);
 for(const [,file] of (await readFile(new URL('fonts.css',assets),'utf8')).matchAll(/url\(([^)]+)\)/g))await access(new URL(file,assets));
});
test('grill-form rejects invalid input before producing a bundle',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ui-validate-test-')),input=path.join(dir,'input.json');
 const run=()=>spawnSync(process.execPath,[fileURLToPath(new URL('../skills/grill-form/scripts/assemble.mjs',import.meta.url)),'--input',input],{encoding:'utf8'});
 await writeFile(input,JSON.stringify({title:'T',questions:[{prompt:'P',options:[{id:'other',label:'Different'}]}]}));
 let result=run();
 assert.equal(result.status,1);assert.equal(result.stdout,'');assert.match(result.stderr,/Invalid option id: "other" is reserved/);
 await writeFile(input,JSON.stringify({title:'T',questions:[{prompt:'P',options:[{id:'different',label:'Different'}]}]}));
 result=run();
 assert.equal(result.status,0,result.stderr);await access(JSON.parse(result.stdout).html);
});
