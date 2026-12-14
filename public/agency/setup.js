(()=>{
if (!document.querySelector('#rf') || document.querySelector('#rf').dataset.ready) return
document.querySelector('#rf').dataset.ready='true'
const $=s=>document.querySelector('#rf '+s), all=s=>[...document.querySelectorAll('#rf '+s)]
const menu=$('.menu'),nav=$('nav'),film=$('dialog'),video=$('video')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)})
$('.watch').onclick=()=>{film.showModal();video.currentTime=0;video.play().catch(()=>{})}
$('.close').onclick=()=>film.close()
film.onclick=e=>{if(e.target===film)film.close()}
film.onclose=()=>video.pause()
const samples=[
['Does the PO match the quote?','RepFlow reads the emailed order and compares it with the quote. Your team sees the quantity change before approving the entry.','PO 4471  /  Circulator pumps',['Quoted quantity','Unit price ($)','PO quantity'],[18,600,20]],
['Did the factory pay enough?','Compare the eligible invoice amount with the commission statement. Change the rate or payment to see what your team would flag.','Statement check  /  PO 4471',['Eligible sales ($)','Rate (%)','Paid ($)'],[12000,5,480]],
['The order skipped your inbox.','When distributors buy direct, we can group manufacturer reports by account. Here’s what one distributor bought across three lines this month.','North Supply  /  November',['Pumps ($)','Valves ($)','Controls ($)'],[7200,4800,3200]]]
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2})
const vals=s=>all(s+' input').map(el=>el.value===''?NaN:Number(el.value))
const valid=a=>a.every(x=>Number.isFinite(x)&&x>=0&&x<1e12)
function show(i){
const [title,copy,heading,fields,v]=samples[i]
$('#sampleTitle').textContent=$('#topic').textContent=title
$('#sampleCopy').textContent=$('#detail').textContent=copy
all('[data-i]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===i)))
const sheet=$('#sheet')
sheet.innerHTML='<h3>'+heading+'</h3>'+fields.map((f,j)=>'<label>'+f+'<input type="number" min="0" step="any" value="'+v[j]+'"></label>').join('')+'<output></output><small></small>'
sheet.oninput=()=>{
const a=vals('#sheet'),[x,y,z]=a,d=Math.round(x*y-z*100)/100
let result='',note=''
if(!valid(a)||(i===1&&y>100)||(!i&&(!Number.isInteger(x)||!Number.isInteger(z))))result='Check the amounts entered.'
else if(i===0){result=x===z?'Quantities match':'Review · '+Math.abs(z-x)+(z>x?' more':' fewer')+' on the PO';note='Draft order total '+money(z*y)+' at the quoted price.'}
else if(i===1){result=d===0?'Paid in full':money(Math.abs(d))+(d>0?' short':' above expected');note='Expected commission '+money(x*y/100)+' before any adjustments.'}
else {result=money(x+y+z)+' across three lines';note='Based on reports received to date.'}
$('#sheet output').textContent=result;$('#sheet small').textContent=note
$('#detail').textContent=copy+' Sample: '+fields.map((f,j)=>f+' '+a[j]).join(', ')+'. '+result+'. '+note
}
sheet.oninput()
}
show(0)
all('[data-i]').forEach(b=>b.onclick=()=>{show(+b.dataset.i);if(b.closest('.choices'))$('#examples').scrollIntoView()})
function calc(){
const a=vals('#pricing'),[x,y,z]=a,h=x*y/3
$('#cost').textContent=valid(a)?Number(h.toFixed(2))+' hours · '+money(h*z)+' a month':'Enter nonnegative amounts.'
$('#estimate').textContent=x+' POs per day × '+y+' minutes × 20 days at '+money(z)+' per hour. '+$('#cost').textContent+'. This is current labor cost. Allow for review time.'
}
$('#pricing').oninput=calc;calc()
$('.brief').onclick=()=>window.print()
$('form').onsubmit=async e=>{
 e.preventDefault()
 const form=e.currentTarget,data=Object.fromEntries(new FormData(form)),status=$('#status'),btn=$('form button')
 if(Object.values(data).some(v=>!v.trim())){status.textContent='Please complete each field.';return}
 if(!form.hasAttribute('data-live')){
 location.href='mailto:matt@repflow.com?subject='+encodeURIComponent('First build for '+data.agency)+'&body='+encodeURIComponent(data.message+'\n\n'+data.name+'\n'+data.agency+'\n'+data.email)
 status.textContent='Send the draft in your email app, or contact matt@repflow.com directly.';return
 }
 btn.disabled=true;status.textContent='Sending…'
 try{const r=await fetch('/api/assess',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 if(!r.ok)throw Error()
 form.reset();status.textContent='Thanks. Your request was submitted.'}
 catch{status.textContent='Unable to submit. Please email matt@repflow.com.'}
 finally{btn.disabled=false}
}
})()
