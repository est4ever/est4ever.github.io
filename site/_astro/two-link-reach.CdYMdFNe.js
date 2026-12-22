var e={x:330,y:330},t=150,n=120,r={x:520,y:200};function i(e,r,i){let a=Math.hypot(e,r),o=Math.min(Math.max(a,30),270),s=Math.min(1,Math.max(-1,(o*o-22500-14400)/(300*n))),c=(i?-1:1)*Math.acos(s);return{q1:Math.atan2(r,e)-Math.atan2(n*Math.sin(c),t+n*Math.cos(c)),q2:c,reachable:Math.abs(a-o)<.5}}function a(a){let o=document.createElement(`div`);o.className=`demo-svg`,o.innerHTML=`
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A two-link arm reaching for a movable target">
      <g fill="none" stroke="#f4f3ef">
        <circle cx="${e.x}" cy="${e.y}" r="270" stroke-opacity="0.22" />
        <circle cx="${e.x}" cy="${e.y}" r="30" stroke-opacity="0.22" stroke-dasharray="3 6" />
        <path d="M${e.x-70} ${e.y+16}h140" stroke-width="1.5" />
        <path data-ghost stroke-opacity="0.2" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
        <path data-arm stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <g fill="#090909" stroke="#f4f3ef" stroke-width="1.5"><circle data-j0 r="12" /><circle data-j1 r="12" /></g>
      <g data-target tabindex="0" role="slider" aria-label="Target position. Use the arrow keys to move it." aria-valuetext="" style="cursor:grab;outline:none">
        <circle r="26" fill="transparent" />
        <circle r="15" fill="none" stroke="#bfff40" stroke-width="1.5" />
        <path d="M-24 0h48M0-24v48" stroke="#bfff40" />
        <circle data-ring r="21" fill="none" stroke="#bfff40" stroke-width="2" opacity="0" />
      </g>
    </svg>`;let s=document.createElement(`div`);s.className=`demo-panel`,s.innerHTML=`
    <dl class="demo-readout data">
      <div><dt>Shoulder</dt><dd data-q1></dd></div>
      <div><dt>Elbow</dt><dd data-q2></dd></div>
      <div><dt>Target</dt><dd data-state aria-live="polite"></dd></div>
    </dl>
    <p class="demo-actions">
      <button type="button" class="link" data-flip aria-pressed="false">Flip elbow</button>
      <button type="button" class="link" data-reset>Reset</button>
    </p>`,a.append(o,s);let c=o.querySelector(`svg`),l=(e,t=o)=>t.querySelector(e),u=l(`[data-target]`),d=l(`[data-ring]`),f=l(`[data-flip]`,s),p={...r},m=!1,h=(r,i)=>{let a=e.x+t*Math.cos(r),o=e.y-t*Math.sin(r);return{ex:a,ey:o,d:`M${e.x} ${e.y}L${a.toFixed(1)} ${o.toFixed(1)}L${(a+n*Math.cos(r+i)).toFixed(1)} ${(o-n*Math.sin(r+i)).toFixed(1)}`}};function g(){let t=p.x-e.x,n=e.y-p.y,r=i(t,n,m),a=i(t,n,!m),o=h(r.q1,r.q2);l(`[data-arm]`).setAttribute(`d`,o.d),l(`[data-ghost]`).setAttribute(`d`,h(a.q1,a.q2).d),l(`[data-j0]`).setAttribute(`transform`,`translate(${e.x} ${e.y})`),l(`[data-j1]`).setAttribute(`transform`,`translate(${o.ex.toFixed(1)} ${o.ey.toFixed(1)})`),u.setAttribute(`transform`,`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);let c=e=>`${(e*180/Math.PI).toFixed(1)}°`;l(`[data-q1]`,s).textContent=c(r.q1),l(`[data-q2]`,s).textContent=c(r.q2);let f=r.reachable?`in reach`:`out of reach`;l(`[data-state]`,s).textContent=f,u.setAttribute(`aria-valuetext`,`${Math.round(t)}, ${Math.round(n)}: ${f}`),d.setAttribute(`opacity`,r.reachable?`0`:`1`)}let _=(e,t)=>{p={x:Math.min(780,Math.max(20,e)),y:Math.min(430,Math.max(20,t))},g()},v=!1,y=e=>{let t=new DOMPoint(e.clientX,e.clientY).matrixTransform(c.getScreenCTM().inverse());_(t.x,t.y)};return c.addEventListener(`pointerdown`,e=>{v=!0,c.setPointerCapture(e.pointerId),y(e)}),c.addEventListener(`pointermove`,e=>v&&y(e)),c.addEventListener(`pointerup`,()=>v=!1),u.addEventListener(`keydown`,e=>{let t=e.shiftKey?30:10,n={ArrowLeft:[-t,0],ArrowRight:[t,0],ArrowUp:[0,-t],ArrowDown:[0,t]}[e.key];n&&(e.preventDefault(),_(p.x+n[0],p.y+n[1]))}),f.addEventListener(`click`,()=>{m=!m,f.setAttribute(`aria-pressed`,String(m)),g()}),l(`[data-reset]`,s).addEventListener(`click`,()=>{m=!1,f.setAttribute(`aria-pressed`,`false`),_(r.x,r.y)}),g(),()=>{o.remove(),s.remove()}}export{a as mount,i as solve};