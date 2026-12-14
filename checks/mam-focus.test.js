import test from 'node:test';
import assert from 'node:assert/strict';
import {beginFocus,advanceFocus,releaseCamera,restoreFocus} from '../dist/mam-focus.js';

const fixture=()=>({v:{planet:'earth',terrain:'valley',seed:82},world:{},height:844,
 cx:9.5,cy:-8.3,yaw:Math.PI/2,zoom:.52,selected:{x:1,y:2},
 visit:{walker:{id:4},follow:true},residentId:4,hover:null,mamFocus:null});
const target={x:1,y:2};

test('the original plot, walker and camera survive double activation and interrupted motion',()=>{
 const s=fixture(),original={...s};
 beginFocus(s,target,'goal',20);
 assert.equal(s.visit,null);
 assert.equal(s.selected,null);
 advanceFocus(s,160);
 assert(s.zoom>.52&&s.zoom<2.7);
 beginFocus(s,target,'canvas',160);
 releaseCamera(s);
 s.cx=2;s.zoom=1.7;
 advanceFocus(s,900);
 assert.equal(s.cx,2);assert.equal(s.zoom,1.7);
 assert.equal(restoreFocus(s),'goal');
 advanceFocus(s,1200);
 assert.deepEqual(s,original);
});

test('reduced motion arrives immediately and another village cannot inherit the snapshot',()=>{
 const s={...fixture(),reduce:true};
 beginFocus(s,target,'goal',0);
 assert.deepEqual([s.cx,s.cy,s.zoom,s.yaw,s.mamFocus.start],[1.15,2.15,2.7,0,null]);
 s.v.planet='moon';s.cx=0;s.zoom=1;
 assert.equal(restoreFocus(s),undefined);
 assert.equal(s.cx,0);assert.equal(s.zoom,1);assert.equal(s.visit,null);
});

test('closing the view before the next frame prevents a late pan, even after context loss',()=>{
 const s=fixture();
 beginFocus(s,target,'map',0);s.world=null;
 restoreFocus(s);advanceFocus(s,400);
 assert.deepEqual([s.cx,s.cy,s.zoom,s.yaw],[9.5,-8.3,.52,0]);
});
