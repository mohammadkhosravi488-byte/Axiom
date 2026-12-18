export function numericValue(input){
 let s=String(input??'').trim().replace(/\s/g,'').replace(/\\left|\\right/g,'').replace(/−/g,'-');
 s=s.replace(/\\frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}/g,'$1/$2');
 if(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s))return Number(s);
 const m=s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\/([+-]?(?:\d+(?:\.\d*)?|\.\d+))$/);
 return m&&+m[2]!==0?+m[1]/+m[2]:null;
}
export function guidedFeedback(question,work,answer,hintsUsed=0){
 const v=numericValue(answer),match=typeof question.answer==='number'&&v!==null?Math.abs(v-question.answer)<=Math.max(0.0001,Math.abs(question.answer)*0.0001):null;
 return {mode:'guided',summary:match===true?'Your final numerical value matches the calculated answer. Review the reasoning against the criteria below.':match===false?'Your final numerical value needs another look. Use the next hint, then check each step.':'Use this question’s criteria to review your reasoning. A written response needs judgement; no automatic mark has been assigned.',estimatedMark:null,confidence:'No AI assessment',finalCheck:match,steps:question.rubric.map(criterion=>({criterion,judgement:'Self-review',evidence:'Find the line in your working that establishes this criterion.'})),nextStep:question.pitfall||'Explain why your method is valid, then try a fresh question without hints.',hintsUsed};
}
export function validState(s){
 return !!s&&typeof s==='object'&&!Array.isArray(s)&&Array.isArray(s.attempts)&&s.attempts.length<=500&&Array.isArray(s.textbooks)&&s.textbooks.length<=100&&Array.isArray(s.generated)&&s.generated.length<=100&&s.drafts&&typeof s.drafts==='object'&&JSON.stringify(s).length<2500000;
}
export function verifyPaid(membership){return !!membership&&membership.active===1&&['plus','support'].includes(membership.plan);}
export function userFromRequest(request){const id=request.headers.get('oai-authenticated-user-id'),email=request.headers.get('oai-authenticated-user-email');if(!id||!email)return null;let name=request.headers.get('oai-authenticated-user-full-name')||'';if(request.headers.get('oai-authenticated-user-full-name-encoding')==='percent-encoded-utf-8'){try{name=decodeURIComponent(name);}catch{name='';}}return{id,email,name};}
export function safeFilename(input){return String(input).replace(/[\x00-\x1f\x7f/\\]/g,'_').slice(0,160)||'document';}
