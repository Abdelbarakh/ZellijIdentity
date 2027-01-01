import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
test('all editions share version and Apache license',()=>{
  const root=JSON.parse(readFileSync('package.json','utf8'));
  const desktop=JSON.parse(readFileSync('desktop/package.json','utf8'));
  assert.equal(root.version,'0.2.0');assert.equal(root.version,desktop.version);
  assert.equal(root.license,'Apache-2.0');assert.equal(root.license,desktop.license);
  assert.match(readFileSync('LICENSE','utf8'),/Apache License\s+Version 2.0/);
  assert.match(readFileSync('android/app/build.gradle','utf8'),/versionName '0.2.0'/);
});
test('GitHub README is linked to ten translated documents',()=>{
  const docs=readdirSync('docs/locales').filter(x=>x.startsWith('README.'));
  assert.equal(docs.length,10);
  const readme=readFileSync('README.md','utf8');
  for(const name of docs){assert.ok(readme.includes('docs/locales/'+name));assert.match(readFileSync('docs/locales/'+name,'utf8'),/Apache License 2.0/);}
});
