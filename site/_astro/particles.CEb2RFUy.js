import{B as e,H as t,V as n,c as r,ft as i,g as a,j as o,o as s,rt as c,s as l,v as u,xt as d}from"./three.module.D2zLDC2C.js";import{a as f,i as p,r as m,t as h}from"./blueprint.O0R1cUAK.js";import{n as g,t as _}from"./stage.Cllg3xuK.js";var v=14,y=1,b=.39,x=.07;function S(){let e=(e,t,n,r,i,a,o=0)=>{let c=new s(e,t,n);return o&&c.rotateY(o),c.translate(r,i,a)},t=(t,n,r,i)=>e(Math.hypot(r-t,i-n),.008,.012,(t+r)/2,.07400000000000001,(n+i)/2,-Math.atan2(i-n,r-t)),n=[],r=[],i=[],a=[],o=[];for(let s=0;s<4;s++){let c=e=>e.rotateY(s*Math.PI/2);for(let a=0;a<v;a++){let o=(a-13/2)*.125,s=o*.42,l=.56+Math.abs(o-s)+.02;r.push(c(e(.028,.012,.04,s,.07600000000000001,.5))),n.push(c(t(s,.52,s,.56)),c(t(s,.56,o,l)),c(t(o,l,o,y))),i.push(c(e(.06,.03,.12,o,.03,1.06)),c(e(.06,.13,.03,o,-.03,1.12)),c(e(.06,.03,.17,o,-.1,1.2)))}a.push(c(e(.1,.045,.05,.9,.092,.9)),c(e(.05,.045,.1,.9,.092,.76))),o.push(c(e(.9400000000000001,.03,.035,0,.085,.452)))}let c=[[-.2,-.2,.3,.3],[.17,-.2,.3,.3],[-.2,.12,.3,.2],[.17,.12,.3,.2],[-.02,.31,.66,.07]].map(([t,n,r,i])=>e(r,.006,i,t,.14300000000000002,n));return[{name:`package`,weight:.14,geometries:[e(2,x*2,2,0,0,0)]},{name:`frame`,weight:2,geometries:o},{name:`die`,weight:6,geometries:[e(b*2,.07,b*2,0,.10500000000000001,0)]},{name:`floorplan`,weight:3,accent:!0,geometries:c},{name:`pads`,weight:2,geometries:r},{name:`traces`,weight:7,geometries:n},{name:`pins`,weight:2,geometries:i},{name:`capacitors`,weight:3,geometries:a}]}var C=8,w=[6,9,9,6],ee=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function te(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function T(e,t){let n=e.index?e.toNonIndexed():e.clone();t&&n.applyMatrix4(t);let r=new Float32Array(n.getAttribute(`position`).array);return n.dispose(),r}function E(e,t,n){let r=e.reduce((e,t)=>e+t.tris.length/9,0),i=new Float64Array(r),a=new Uint16Array(r),o=new Uint32Array(r),s=new d,c=new d,l=new d,u=0,f=0;e.forEach((e,t)=>{for(let n=0;n<e.tris.length;n+=9,f++)s.fromArray(e.tris,n),c.fromArray(e.tris,n+3).sub(s),l.fromArray(e.tris,n+6).sub(s),u+=c.cross(l).length()*.5*e.weight,i[f]=u,a[f]=t,o[f]=n});let p=new Float32Array(t*3),m=new Float32Array(t*3),h=new Float32Array(t);for(let d=0;d<t;d++){let t=n()*u,f=0,g=r-1;for(;f<g;){let e=f+g>>1;i[e]<t?f=e+1:g=e}let _=e[a[f]],v=o[f],y=n(),b=n();y+b>1&&(y=1-y,b=1-b),s.fromArray(_.tris,v),c.fromArray(_.tris,v+3).sub(s),l.fromArray(_.tris,v+6).sub(s),p[d*3]=s.x+c.x*y+l.x*b,p[d*3+1]=s.y+c.y*y+l.y*b,p[d*3+2]=s.z+c.z*y+l.z*b,c.cross(l).normalize(),m[d*3]=c.x,m[d*3+1]=c.y,m[d*3+2]=c.z,h[d]=_.id}return{pos:p,nrm:m,id:h}}function D(e,t){let r=new n().makeRotationFromEuler(new a(.18,-.5,0)),i=w.length-1,o=w.map((e,t)=>Array.from({length:e},(n,a)=>{let o=a/e*Math.PI*2+t*.35;return new d((t-i/2)*1.05,Math.cos(o)*1.05,Math.sin(o)*1.05).applyMatrix4(r)})),s=[];for(let e=0;e<i;e++){let n=w[e+1];for(let r=0;r<w[e];r++)for(let i=-1;i<=2;i++)s.push({from:o[e][r],to:o[e+1][(Math.round(r*n/w[e])+i+n)%n],layer:e,strength:t()})}let c=new Float32Array(e*3),l=new Float32Array(e),u=new d;for(let n=0;n<e;n++){let e=s[Math.floor(t()*s.length)];if(t()<.42){let r=t()<.5?0:1;u.set(t()-.5,t()-.5,t()-.5).normalize().multiplyScalar(.07).add(r?e.to:e.from),l[n]=(e.layer+r)/i}else{let r=t();u.lerpVectors(e.from,e.to,r),l[n]=(e.layer+r)/i}u.toArray(c,n*3)}let f=new Float32Array(s.length*6),p=new Float32Array(s.length*4);return s.forEach((e,t)=>{e.from.toArray(f,t*6),e.to.toArray(f,t*6+3),p.set([e.layer/i,e.strength,(e.layer+1)/i,e.strength],t*4)}),{pos:c,phase:l,linePos:f,lineMeta:p}}async function O(s,v){let y=te(101),b=await m(v),x=new u,w=_().applyMatrix4(g()),O=E([{tris:T(w),weight:1,id:0}],s,y);w.dispose();let k=D(s,y),A=b.links.slice(0,C),j=[],M=h();A.forEach((e,t)=>{for(let n of e.children){let e=n;if(!e.isMesh)continue;e.updateMatrix();let r=e.name.startsWith(`sts3215`);j.push({tris:T(e.geometry,e.matrix),weight:1,id:t+(r?.25:0)}),M.add(e,r)}});let N=E(j,s,y),P=new u;P.add(b.root),x.add(P);let F=S(),I=new n().makeRotationFromEuler(new a(.98,.6,0,`XYZ`)).scale(new d(1.1,1.1,1.1)),L=h(20),R=new u;R.applyMatrix4(I);let z=F.map((e,n)=>{let r=f(e.geometries.map(e=>e.toNonIndexed())),i=new t(r);return i.name=e.name,L.add(i,e.accent),R.add(i),e.geometries.forEach(e=>e.dispose()),{tris:T(r),weight:e.weight,id:n}});x.add(R);let B=E(z,s,y),V=F.findIndex(e=>e.name===`die`),H=new Float32Array(s),U=new d,ne=new e().setFromMatrix4(I);for(let e=0;e<s;e++)U.fromArray(B.pos,e*3),B.id[e]===V&&y()<.6&&(y()<.5?U.x=Math.round(U.x/.065)*.065:U.z=Math.round(U.z/.065)*.065),H[e]=Math.hypot(U.x,U.z)/1.5,U.applyMatrix4(I).toArray(B.pos,e*3),U.fromArray(B.nrm,e*3).applyMatrix3(ne).normalize().toArray(B.nrm,e*3);let W=new Float32Array(s*4),G=new Float32Array(s*3);for(let e=0;e<s;e++){let t=Math.floor(N.id[e]);W[e*4]=t,W[e*4+1]=k.phase[e],W[e*4+2]=N.id[e]>t?(t+.5)/A.length:-1,W[e*4+3]=H[e],G[e*3]=y(),G[e*3+1]=y(),G[e*3+2]=y()}let K=new r;K.setAttribute(`position`,new l(O.pos,3)),K.setAttribute(`aNet`,new l(k.pos,3)),K.setAttribute(`aArm`,new l(N.pos,3)),K.setAttribute(`aArmN`,new l(N.nrm,3)),K.setAttribute(`aChip`,new l(B.pos,3)),K.setAttribute(`aChipN`,new l(B.nrm,3)),K.setAttribute(`aMeta`,new l(W,4)),K.setAttribute(`aRnd`,new l(G,3));let q={uState:{value:0},uTime:{value:0},uSize:{value:30},uFade:{value:1},uWave:{value:new d},uLink:{value:Array.from({length:C},()=>new n)}},re=new i({uniforms:q,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,toneMapped:!1,vertexShader:`
      uniform float uState;
      uniform float uTime;
      uniform float uSize;
      uniform float uFade;
      uniform vec3 uWave;
      uniform mat4 uLink[${C}];
      attribute vec3 aNet;
      attribute vec3 aArm;
      attribute vec3 aArmN;
      attribute vec3 aChip;
      attribute vec3 aChipN;
      attribute vec4 aMeta;
      attribute vec3 aRnd;
      varying float vAlpha;
      varying float vPulse;
      // Progress of the morph from stop i to i+1, staggered per point.
      float leg(float i) {
        float t = clamp(uState - i, 0.0, 1.0);
        t = clamp((t - aRnd.x * 0.32) / 0.68, 0.0, 1.0);
        return t * t * (3.0 - 2.0 * t);
      }
      float band(float phase, float wave) {
        return smoothstep(0.06, 0.0, abs(phase - wave)) * step(0.0, phase);
      }
      void main() {
        mat4 link = uLink[int(aMeta.x + 0.5)];
        vec3 arm = (link * vec4(aArm, 1.0)).xyz;
        vec3 armN = normalize(mat3(link) * aArmN);
        float t01 = leg(0.0);
        float t12 = leg(1.0);
        float t23 = leg(2.0);
        float t34 = leg(3.0);
        vec3 p = mix(mix(mix(mix(position, aNet, t01), arm, t12), aChip, t23), position, t34);

        // Points scatter while travelling and settle exactly on arrival.
        float travel = sin(t01 * 3.14159) + sin(t12 * 3.14159) + sin(t23 * 3.14159) + sin(t34 * 3.14159);
        vec3 drift = vec3(sin(aRnd.y * 40.0 + uTime * 0.9), cos(aRnd.x * 37.0 - uTime * 0.7), sin(aRnd.z * 31.0 + uTime * 0.8));
        p += drift * (0.24 * travel + 0.0015);

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;

        float wNet = t01 * (1.0 - t12);
        float wArm = t12 * (1.0 - t23);
        float wChip = t23 * (1.0 - t34);
        // Solid shapes hide their far side so they read as objects, not see-through clouds.
        vec3 n = normalize(normalMatrix * mix(armN, aChipN, t23));
        float facing = smoothstep(-0.25, 0.3, dot(n, normalize(-mv.xyz)));
        float solid = (wArm + wChip) * (1.0 - min(travel, 1.0));
        vPulse = wNet * band(aMeta.y, uWave.x) + wArm * band(aMeta.z, uWave.y) + wChip * band(aMeta.w, uWave.z);
        // Once the structure lines are in, the points step back and let them carry the form.
        vAlpha = mix(1.0, 0.06 + 0.94 * facing, solid) * (0.55 + 0.45 * aRnd.z) * (1.0 - 0.45 * solid) * uFade;
        gl_PointSize = uSize * (0.6 + 0.6 * aRnd.y) * (1.0 + vPulse) / -mv.z;
      }`,fragmentShader:`
      varying float vAlpha;
      varying float vPulse;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.3, d) * vAlpha;
        vec3 color = mix(vec3(0.957, 0.953, 0.937), vec3(0.749, 1.0, 0.251), clamp(vPulse, 0.0, 1.0));
        gl_FragColor = vec4(color * a, a);
      }`}),J=new c(K,re);J.frustumCulled=!1,J.renderOrder=10,x.add(J);let Y=new r;Y.setAttribute(`position`,new l(k.linePos,3)),Y.setAttribute(`aEdge`,new l(k.lineMeta,2));let X={uOpacity:{value:0},uWave:{value:0}},Z=new o(Y,new i({uniforms:X,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,toneMapped:!1,vertexShader:`
        attribute vec2 aEdge;
        varying vec2 vEdge;
        void main() { vEdge = aEdge; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uOpacity;
        uniform float uWave;
        varying vec2 vEdge;
        void main() {
          // Strong connections carry the signal; weak ones stay as faint structure.
          float carry = smoothstep(0.45, 0.8, vEdge.y);
          float head = smoothstep(0.1, 0.0, abs(vEdge.x - uWave)) * carry;
          float trail = smoothstep(0.0, 0.3, uWave - vEdge.x) * carry * 0.22;
          float a = (0.1 + 0.16 * carry + trail + head) * uOpacity;
          vec3 color = mix(vec3(0.957, 0.953, 0.937), vec3(0.749, 1.0, 0.251), clamp(head + trail * 2.0, 0.0, 1.0));
          gl_FragColor = vec4(color * a, a);
        }`}));Z.frustumCulled=!1,x.add(Z);let ie=[0,0,0,0,0,0],Q=new n,$=(e,t)=>ee(.3,.03,Math.abs(e-t));return{root:x,count:s,armRig:P,update(e,t,n,r=1){q.uState.value=t,q.uTime.value=e,q.uFade.value=r;let i=e%3.4/2.4;q.uWave.value.set(i>1.25?-1:i,e*.22%1.3-.15,e*.3%1.4-.2),X.uWave.value=q.uWave.value.x,X.uOpacity.value=$(t,1),Z.visible=X.uOpacity.value>.01,M.setOpacity($(t,2)),L.setOpacity($(t,3)),t>1.02&&t<2.98&&(b.setPose(n??p(e,ie)),x.updateMatrixWorld(!0),Q.copy(x.matrixWorld).invert(),A.forEach((e,t)=>q.uLink.value[t].multiplyMatrices(Q,e.matrixWorld)))},setPixelSize(e){q.uSize.value=e}}}export{O as createParticles};