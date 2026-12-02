/* Demo state machine. Client-side checks demonstrate a contract, not production security. */
function createReviewState() {
  return {
    schema:1, teamId:'ridgeline-u12', rosterVersion:1, policyAllowed:true, published:false, events:[], actions:[],
    roster:[
      {id:'p14',number:'14',name:'Avery A.',teamId:'ridgeline-u12'},
      {id:'p4',number:'4',name:'Morgan M.',teamId:'ridgeline-u12'},
      {id:'p1',number:'1',name:'Quinn Q.',teamId:'ridgeline-u12'},
      {id:'p11',number:'11',name:'Jordan J.',teamId:'ridgeline-u12'},
      {id:'p12',number:'12',name:'Casey C.',teamId:'ridgeline-u12'}
    ],
    clips:[
      {id:'clip-1',title:'A finish at the near post',time:'08:24',duration:'0:12',suggestedPlayerId:'p14',frameNumber:'4',note:'Compare the visible jersey with the suggested player.',status:'pending',playerId:null,verifiedVersion:null},
      {id:'clip-2',title:'A quick reaction save',time:'17:10',duration:'0:09',suggestedPlayerId:'p1',frameNumber:'11',note:'Check the full jersey number before confirming.',status:'pending',playerId:null,verifiedVersion:null},
      {id:'clip-3',title:'A crowded midfield recovery',time:'26:42',duration:'0:15',suggestedPlayerId:'p12',frameNumber:'?',note:'The jersey is obscured. Withhold if identity cannot be verified.',status:'pending',playerId:null,verifiedVersion:null}
    ]
  };
}
function requireCoach(state,actor){if(actor?.role!=='coach'||actor.teamId!==state.teamId)throw new Error('Not authorised to review this team.');}
function reviewClip(state,input){
  requireCoach(state,input.actor);
  if(!input.actionId)throw new Error('Action ID required.');
  if(state.actions.includes(input.actionId))return state;
  if(input.expectedRosterVersion!==state.rosterVersion)throw new Error('Roster changed. Reload and review the current roster.');
  const existing=state.clips.find(c=>c.id===input.clipId);if(!existing)throw new Error('Clip not found.');
  if(!['verified','withheld'].includes(input.decision))throw new Error('Invalid review decision.');
  if(!input.reason?.trim())throw new Error('A review reason is required.');
  let target=null;
  if(input.decision==='verified'){
    target=state.roster.find(p=>p.id===input.playerId&&p.teamId===state.teamId);
    if(!target)throw new Error('Select an eligible player from this roster.');
    if(state.roster.filter(p=>p.teamId===state.teamId&&p.number.trim()===target.number.trim()).length!==1)throw new Error('Ambiguous roster number. Resolve the roster or withhold the clip.');
  }
  const next=structuredClone(state);const clip=next.clips.find(c=>c.id===input.clipId);
  const before=clip.playerId;clip.status=input.decision;clip.playerId=target?.id||null;
  clip.verifiedVersion=state.rosterVersion;clip.reason=input.reason.trim();next.published=false;
  next.actions.push(input.actionId);
  next.events.push({id:input.actionId,type:input.decision==='withheld'?'clip_withheld':(before||existing.suggestedPlayerId)!==target.id?'identity_changed':'clip_reviewed',clipId:clip.id,before,after:clip.playerId,reason:clip.reason,rosterVersion:state.rosterVersion,at:new Date().toISOString()});
  return next;
}
function getReels(state){
  return state.roster.filter(p=>p.teamId===state.teamId).map(player=>({player,clips:state.clips.filter(c=>c.status==='verified'&&c.verifiedVersion===state.rosterVersion&&c.playerId===player.id)})).filter(r=>r.clips.length).map(r=>({...r,thumbnailClipId:r.clips[0].id}));
}
function getGate(state){
  const pending=state.clips.filter(c=>c.status==='pending'||c.status==='verified'&&c.verifiedVersion!==state.rosterVersion).length;
  const reasons=[];
  if(pending)reasons.push(`${pending} clip${pending===1?' is':'s are'} pending review.`);
  if(!state.policyAllowed)reasons.push('Sharing policy check has not passed.');
  if(!getReels(state).length)reasons.push('No verified clips are available.');
  return{ready:reasons.length===0,reasons,pending,verified:state.clips.filter(c=>c.status==='verified'&&c.verifiedVersion===state.rosterVersion).length,withheld:state.clips.filter(c=>c.status==='withheld').length};
}
function publish(state,{actor,actionId}){
  requireCoach(state,actor);if(!actionId)throw new Error('Action ID required.');
  if(state.actions.includes(actionId)||state.published)return state;
  const gate=getGate(state);if(!gate.ready)throw new Error(gate.reasons.join(' '));
  const next=structuredClone(state);next.published=true;next.actions.push(actionId);
  next.events.push({id:actionId,type:'reel_published',reelCount:getReels(state).length,rosterVersion:state.rosterVersion,at:new Date().toISOString()});
  return next;
}
const reviewCore={createReviewState,reviewClip,getGate,getReels,publish};
if(typeof module!=='undefined'&&module.exports)module.exports=reviewCore;
else window.SidelineReview=reviewCore;
