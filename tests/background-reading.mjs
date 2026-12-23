import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source = fs.readFileSync(new URL('../uaa-full-book-titles.user.js', import.meta.url), 'utf8');
const start = source.indexOf('const watchChapterEnd =');
const end = source.indexOf('const findChapter =', start);
const listeners = {};
let timeout, polls = 0, commits = 0;
const document = {hidden: false, body: {}, documentElement: {},
  scrollingElement: {scrollHeight:100, scrollTop:0, clientHeight:100},
  getElementById:()=>null, querySelector:()=>null,
  addEventListener:(name,fn)=>{listeners[name]=fn;},
  removeEventListener:(name)=>{delete listeners[name];}};
const context = vm.createContext({document,window:{addEventListener(){},removeEventListener(){}},CHAPTER_TAIL_GAP:32,
 setTimeout:(fn)=>{timeout=fn;return 1;},clearTimeout:()=>{timeout=null;},
 setInterval:()=>{polls++;return 1;},clearInterval:()=>{polls=0;}});
vm.runInContext(source.slice(start,end)+';watchChapterEnd(()=>commit());', Object.assign(context,{commit:()=>commits++}));
assert.equal(polls,1);
document.hidden=true;listeners.visibilitychange();
assert.equal(polls,0);assert.equal(timeout,null);assert.equal(commits,0);
document.hidden=false;listeners.visibilitychange();
assert.equal(polls,1);timeout();
assert.equal(commits,1);assert.equal(polls,0);assert.equal(listeners.visibilitychange,undefined);
console.log('background reading pause/resume and cleanup passed');
