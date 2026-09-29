import test from 'node:test'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url'; import path from 'node:path'; import { loadTypeScript } from './helpers/load-typescript.mjs';
const root=fileURLToPath(new URL('..',import.meta.url));
const seen={decision:[],approved:[],advanced:[],finalized:[],audit:[],notify:[]};
const request={id:'r1',requestNumber:7,title:'Purchase',status:'SUBMITTED',category:'PURCHASE',submitter:{name:'A'},stages:[{id:'stage-3',sequence:3,status:'PENDING',name:'Third',actorKind:'ROLE',requiredRole:'MANAGER',resolvedApproverId:null},{id:'stage-2',sequence:2,status:'PENDING',name:'Second',actorKind:'ROLE',requiredRole:'MANAGER',resolvedApproverId:null},{id:'stage-1',sequence:1,status:'PENDING',name:'First',actorKind:'ROLE',requiredRole:'MANAGER',resolvedApproverId:null}],createdAt:new Date()};
const m=await loadTypeScript('src/services/approvalService.ts',{root,stubs:{'next/navigation':{redirect:()=>{throw Error('unexpected redirect');}},'@/lib/auth/session':{getServerSession:async()=>null,requireServerSession:async()=>{throw Error('unexpected session lookup');}},'@/lib/db':{prisma:{$transaction:async fn=>fn({})}},'@/repositories/approvalRepository':{approvalRepository:{createDecision:async x=>{seen.decision.push(x)},markStageApproved:async x=>{seen.approved.push(x)},markStageRejected:async()=>{}}},'@/repositories/requestRepository':{requestRepository:{findById:async()=>request,advanceCurrentStage:async(...args)=>{seen.advanced.push(args)},finalizeRequest:async()=>{seen.finalized.push(1)}}},'@/services/auditLogService':{auditLogService:{record:async()=>{seen.audit.push(1)}}},'@/services/notificationService':{notificationService:{enqueueDecision:async()=>{seen.notify.push(1)}}},'@/types/api':{}},globals:{}});
test('unsorted pending stages choose the lowest sequence as current',async()=>{const out=await m.approvalService.decideRequest({userId:'u1',role:'MANAGER'},'r1',{action:'APPROVE'});assert.equal(out.action,'APPROVE');assert.equal(seen.decision[0].stageId,'stage-1');assert.equal(seen.approved[0],'stage-1');assert.equal(seen.advanced.length,1);assert.equal(seen.advanced[0][1],2);assert.equal(seen.audit.length,1);assert.equal(seen.notify.length,1)});
test('missing submitted stage still rejects before transaction',async()=>{const old=request.stages;request.stages=[];await assert.rejects(m.approvalService.decideRequest({userId:'u1',role:'MANAGER'},'r1',{action:'APPROVE'}));request.stages=old;});

test('real capability and assignment checks reject before another decision',async()=>{
 const before=seen.decision.length;
 await assert.rejects(m.approvalService.decideRequest({userId:'u1',role:'EMPLOYEE'},'r1',{action:'APPROVE'}));
 await assert.rejects(m.approvalService.decideRequest({userId:'u1',role:'SECURITY'},'r1',{action:'APPROVE'}),/not assigned/);
 assert.equal(seen.decision.length,before);
});
test('approved history is skipped and one remaining pending stage finalizes',async()=>{
 const saved=request.stages;request.stages=[{...saved[2],status:'APPROVED'},{...saved[1]}];const before=seen.finalized.length;
 await m.approvalService.decideRequest({userId:'u1',role:'MANAGER'},'r1',{action:'APPROVE'});
 assert.equal(seen.decision.at(-1).stageId,'stage-2');assert.equal(seen.finalized.length,before+1);request.stages=saved;
});
