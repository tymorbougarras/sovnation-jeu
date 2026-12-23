import{t as e}from"./vendor-D71FA9ib.js";import{Js as t,Xo as n,cc as r,cs as i,ds as a,gs as o,ps as s,ss as c,ys as l}from"./index-CQNKHKci.js";import{Et as u}from"./gl-B7NIbP8V.js";import{n as d}from"./Sounds-pvMzq4t8.js";import{audioMixer as f}from"./AudioMixer-oTj4dlc0.js";import{n as p}from"./ReplayExport-CUYgmQtd.js";import{d as m,f as h,p as g,t as _,u as v}from"./FilmShow-DRKOZTSY.js";var y=e(),b=.4,ee=class{constructor(){this.player=new Audio,this.from=0,this.since=null,this.isOn=f()?.isAudible(`music`)??!1,this.player.preload=`auto`,this.player.src=i(d),this.forget=f()?.onChange(()=>this.level())??(()=>{}),this.level()}get on(){return this.isOn}set on(e){this.isOn=e,this.level()}level(){let e=f(),t=e?.isAudible(`music`)===!0;this.player.volume=Math.min(1,t?e.volumeFor(`music`)*y.Howler.volume():b),this.player.muted=!this.isOn}play(e){this.from=e,this.since=performance.now(),this.player.currentTime=e,this.player.play().catch(()=>{})}stop(){this.from=this.now(),this.since=null,this.player.pause()}now(){if(this.since===null)return this.from;let e=this.from+(performance.now()-this.since)/1e3,{player:t}=this;if(t.paused||t.ended||t.readyState<3)return e;let n=t.currentTime;return Math.abs(n-e)>.12?(this.from=n,this.since=performance.now(),n):e}dispose(){this.forget(),this.player.pause(),this.player.removeAttribute(`src`),this.player.load()}},x=1024,S=9e4,C=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3];function te(e,t){let n=[],r=0,i=0,a=new Uint8Array(2),o=0;for(;o+7<=e.length;){if(e[o]!==255||(e[o+1]&246)!=240)throw RangeError(`no AAC frame at ${o}`);let s=(e[o+1]&1)==1?7:9,c=(e[o+2]>>6)+1,l=e[o+2]>>2&15,u=(e[o+3]&3)<<11|e[o+4]<<3|e[o+5]>>5;if(u<=s||o+u>e.length||(n.length===0&&(r=C[l],i=(e[o+2]&1)<<2|e[o+3]>>6,a=new Uint8Array([c<<3|l>>1,(l&1)<<7|i<<3])),n.push(e.subarray(o+s,o+u)),o+=u,(n.length-1)*x/r>=t))break}if(n.length===0)throw RangeError(`no AAC in it`);return{rate:r,channels:i,setup:a,frames:n}}var w=e=>[e>>8&255,e&255],T=e=>[e>>>24&255,e>>>16&255,e>>>8&255,e&255],E=e=>[...e].map(e=>e.charCodeAt(0));function D(e){let t=new Uint8Array(e.reduce((e,t)=>e+t.length,0)),n=0;for(let r of e)t.set(r,n),n+=r.length;return t}function O(e,...t){return D([T(t.reduce((e,t)=>e+t.length,8)),E(e),...t])}var k=(e,t,n,...r)=>O(e,[t,...T(n).slice(1)],...r),A=[65536,0,0,0,65536,0,0,0,1073741824].flatMap(T),j=e=>Array(e).fill(0);function M(e){let t=[];for(let n of e){let e=t[t.length-1];e!==void 0&&e[1]===n?e[0]++:t.push([1,n])}return t}function N(e,t,n){let r=(e,t)=>k(e,0,0,T(t.length),t.flat().flatMap(T)),i=[];e.chunks.forEach((t,n)=>{(n===0||t!==e.chunks[n-1])&&i.push([n+1,t,1])});let a=[k(`stsd`,0,0,T(1),t),r(`stts`,[[e.sizes.length,e.step]])];return e.waits!==null&&a.push(r(`ctts`,M(e.waits))),e.keys!==null&&a.push(r(`stss`,e.keys.map(e=>[e+1]))),a.push(r(`stsc`,i),k(`stsz`,0,0,T(0),T(e.sizes.length),e.sizes.flatMap(T)),r(`stco`,n.map(e=>[e]))),O(`stbl`,...a)}var P=1e3;function F(e,t,n,r,i,a){let o=Math.round(i*P),s=a!==null,c=s?`vide`:`soun`;return O(`trak`,k(`tkhd`,0,3,j(8),T(e),j(4),T(o),j(12),w(s?0:256),j(2),A,T((a?.w??0)<<16),T((a?.h??0)<<16)),O(`edts`,k(`elst`,0,0,T(1),T(o),T(t.skips),T(65536))),O(`mdia`,k(`mdhd`,0,0,j(8),T(t.scale),T(t.sizes.length*t.step),w(21956),j(2)),k(`hdlr`,0,0,j(4),E(c),j(12),E(`SovNation\0`)),O(`minf`,s?k(`vmhd`,0,1,j(8)):k(`smhd`,0,0,j(4)),O(`dinf`,k(`dref`,0,0,T(1),k(`url `,0,1))),N(t,n,r))))}function ne({width:e,height:t,setup:n,color:r}){return O(`avc1`,j(6),w(1),j(16),w(e),w(t),T(4718592),T(4718592),j(4),w(1),j(32),w(24),w(65535),O(`avcC`,n),...r===void 0?[]:[O(`colr`,E(`nclx`),w(r.primaries),w(r.transfer),w(r.matrix),[r.full?128:0])])}function re({rate:e,channels:t,setup:n}){let r=(e,...t)=>{let n=D(t);return D([[e,n.length],n])};return O(`mp4a`,j(6),w(1),j(8),w(t),w(16),j(4),T(e<<16),k(`esds`,0,0,r(3,w(2),[0],r(4,[64,21],j(3),T(128e3),T(128e3),r(5,n)),r(6,[2]))))}function I(e,t,n){let r=S/e.fps,i=e.parts.map(e=>Math.round(e.at/1e6*S)).map((e,t)=>e-t*r),a=Math.max(0,...i.map(e=>-e)),o=i.map(e=>Math.round(e+a)),s=o.every(e=>e===0),c=(e,t)=>{let n=[];for(let r=e;r>0;r-=t)n.push(Math.min(r,t));return n},l={scale:S,skips:Math.round(a),step:r,sizes:e.parts.map(e=>e.data.length),chunks:c(e.parts.length,e.fps),keys:e.parts.flatMap((e,t)=>e.key?[t]:[]),waits:s?null:o},u=t===null?null:{scale:t.rate,skips:x,step:x,sizes:t.frames.map(e=>e.length),chunks:c(t.frames.length,Math.round(t.rate/x)),keys:null,waits:null},d=[],f={pictures:[],sound:[]},p=0,[m,h]=[0,0],g=e=>{d.push(e),p+=e.length},_=Math.max(l.chunks.length,u?.chunks.length??0);for(let n=0;n<_;n++){if(n<l.chunks.length){f.pictures.push(p);for(let t=0;t<l.chunks[n];t++)g(e.parts[m++].data)}if(u!==null&&t!==null&&n<u.chunks.length){f.sound.push(p);for(let e=0;e<u.chunks[n];e++)g(t.frames[h++])}}let v=O(`ftyp`,E(`isom`),T(512),E(`isom`),E(`iso2`),E(`avc1`),E(`mp41`)),y=r=>{let i=e=>e.map(e=>e+r),a=[F(1,l,ne(e),i(f.pictures),n,{w:e.width,h:e.height})];return u!==null&&t!==null&&a.push(F(2,u,re(t),i(f.sound),n,null)),O(`moov`,k(`mvhd`,0,0,j(8),T(P),T(Math.round(n*P)),T(65536),w(256),j(10),A,j(24),T(3)),...a)};return D([v,y(v.length+y(0).length+8),T(p+8),E(`mdat`),...d])}var L=d.replace(/mp3$/,`aac`),R=[`avc1.640028`,`avc1.4d0028`,`avc1.42e028`],z=21e5,B=60,V=6;async function H(e,t=`MediaRecorder`in globalThis&&`captureStream`in HTMLCanvasElement.prototype){return await U(e)===null?t?`record`:null:`encode`}async function U({width:e,height:t}){if(!(`VideoEncoder`in globalThis)||!(`VideoFrame`in globalThis))return null;for(let n of R){let r={codec:n,width:e,height:t,bitrate:z,framerate:v.fps,latencyMode:`quality`,avc:{format:`avc`}};try{let{supported:e}=await VideoEncoder.isConfigSupported(r);if(e===!0)return r}catch{}}return null}async function W(e){let t=await U(e.canvas);if(t!==null)try{return await J(e,t)}catch(t){e.signal.throwIfAborted(),console.warn(`film: no encoder after all`,t)}return ie(e)}function G(){return new Promise(e=>{let{port1:t,port2:n}=new MessageChannel;t.onmessage=()=>{t.close(),e()},n.postMessage(0)})}async function K(){try{let e=await fetch(i(L));if(!e.ok)throw Error(String(e.status));return te(new Uint8Array(await e.arrayBuffer()),v.length)}catch(e){return console.warn(`film: saved without its music`,e),null}}var q={bt709:1,"iec61966-2-1":13,smpte170m:6,bt470bg:5,rgb:0};async function J({canvas:e,draw:t,onProgress:n,signal:r},i){let a=await K(),o=[],s=null,c,l=null,u=new VideoEncoder({output:(e,t)=>{let n=new Uint8Array(e.byteLength);e.copyTo(n),o.push({data:n,at:e.timestamp,key:e.type===`key`});let r=t?.decoderConfig;if(r?.description===void 0)return;let i=r.description;s=ArrayBuffer.isView(i)?new Uint8Array(i.buffer,i.byteOffset,i.byteLength).slice():new Uint8Array(i).slice(),c=r.colorSpace},error:e=>l=e});try{u.configure(i);let a=v.length*v.fps;for(let i=0;i<a;i++){t(i/v.fps);let o=new VideoFrame(e,{timestamp:Math.round(i*1e6/v.fps),duration:Math.round(1e6/v.fps)});u.encode(o,{keyFrame:i%B===0}),o.close(),n((i+1)/a);do if(await G(),r.throwIfAborted(),l!==null)throw l;while(u.encodeQueueSize>V)}if(await u.flush(),l!==null)throw l}finally{u.state!==`closed`&&u.close()}if(s===null||o.length===0)throw Error(`no pictures`);let d=I({width:e.width,height:e.height,fps:v.fps,setup:s,parts:o,color:Y(c)},a,v.length);return{blob:new Blob([d],{type:`video/mp4`}),ext:`mp4`}}function Y(e){if(!(!e?.primaries||!e.transfer||!e.matrix))return{primaries:q[e.primaries]??2,transfer:q[e.transfer]??2,matrix:q[e.matrix]??2,full:e.fullRange===!0}}var X=[[`video/mp4;codecs=avc1.640028,mp4a.40.2`,`mp4`],[`video/mp4`,`mp4`],[`video/webm;codecs=vp9,opus`,`webm`],[`video/webm;codecs=vp8,opus`,`webm`],[`video/webm`,`webm`]];async function ie({canvas:e,draw:t,onProgress:n,signal:r}){if(!(`MediaRecorder`in globalThis)||!(`captureStream`in e))throw Error(`this browser records no video`);let a=X.find(([e])=>MediaRecorder.isTypeSupported(e));if(a===void 0)throw Error(`no video type`);let[o,s]=a,c=e.captureStream(v.fps),l=new AudioContext,u=null;try{let e=await fetch(i(d));u=l.createBufferSource(),u.buffer=await l.decodeAudioData(await e.arrayBuffer());let t=l.createMediaStreamDestination();u.connect(t);for(let e of t.stream.getAudioTracks())c.addTrack(e);await l.resume()}catch(e){u=null,console.warn(`film: recorded without its music`,e)}let f=[],p=new MediaRecorder(c,{mimeType:o,videoBitsPerSecond:z*1.6});p.ondataavailable=e=>{e.data.size>0&&f.push(e.data)};let m=new Promise((e,t)=>{p.onstop=()=>e(),p.onerror=()=>t(Error(`the recording stopped`))});try{t(0),p.start(1e3),u?.start();let e=performance.now();for(let i=0;i<v.length;)await new Promise(e=>setTimeout(e,1e3/v.fps)),r.throwIfAborted(),i=Math.min(v.length,(performance.now()-e)/1e3),t(i),n(i/v.length)}finally{p.state!==`inactive`&&p.stop();for(let e of c.getTracks())e.stop();u?.disconnect(),l.close()}return await m,{blob:new Blob(f,{type:o}),ext:s}}var Z=2.5,Q=1.6,$=class extends m{constructor(...e){super(...e),this.source=null,this.show=null,this.isMissing=!1,this.isPlaying=!1,this.second=0,this.isLoud=!1,this.way=void 0,this.saving=null,this.hasFailed=!1,this.file=null,this.music=null,this.raf=0,this.taken=null,this.drawn=-1,this.onHidden=()=>{document.hidden&&this.pause()}}heading(){return r(`film.title`)}connectedCallback(){super.connectedCallback(),document.addEventListener(`visibilitychange`,this.onHidden),this.prepare()}disconnectedCallback(){document.removeEventListener(`visibilitychange`,this.onHidden),this.taken?.abort(),this.pause(),this.music?.dispose(),this.music=null,super.disconnectedCallback()}async prepare(){let{source:e}=this;if(e!==null){await new Promise(e=>requestAnimationFrame(()=>setTimeout(e)));try{let{game:t,chronicler:n,view:r}=e;if(!n.isWorthTelling){this.isMissing=!0;return}let i=c(),a=await _.of(t,n,r,i);if(!this.isConnected)return;if(a===null){this.isMissing=!0;return}this.music=new ee,this.isLoud=this.music.on,this.show=a,this.go(i?Q:0),!i&&!document.hidden&&this.play(),this.way=await H(a.canvas)}catch(e){console.warn(`no film of this game`,e),this.isMissing=!0}}}go(e){this.second=Math.max(0,Math.min(v.length,e));let t=Math.floor(this.second*v.fps+1e-6);t!==this.drawn&&(this.drawn=t,this.show?.draw(t/v.fps))}play(){if(this.show===null||this.isPlaying||this.saving!==null)return;(this.second>=v.length||this.second===Q)&&this.go(0),this.isPlaying=!0,this.source?.eventBus.emit(new u(!0)),this.music?.play(this.second);let e=()=>{this.isPlaying&&(this.go(this.music?.now()??v.length),this.second>=v.length?this.pause():this.raf=requestAnimationFrame(e))};this.raf=requestAnimationFrame(e)}pause(){this.isPlaying&&(this.isPlaying=!1,cancelAnimationFrame(this.raf),this.music?.stop(),this.source?.eventBus.emit(new u(!1)))}toggle(){this.isPlaying?this.pause():this.play()}seek(e){this.show===null||this.saving!==null||(this.go(e),this.isPlaying&&this.music?.play(this.second))}onOwnKey(e){switch(e.key){case`ArrowLeft`:return this.seek(this.second-Z),!0;case`ArrowRight`:return this.seek(this.second+Z),!0;case`Home`:return this.seek(0),!0;case` `:return document.activeElement instanceof HTMLButtonElement?!1:(e.repeat||this.toggle(),!0);default:return!1}}setLoud(e){this.isLoud=e,this.music!==null&&(this.music.on=e)}async save(){let{show:e}=this;if(e===null||this.saving!==null)return;if(this.file!==null){p(this.file,this.file.name);return}this.pause();let t=this.second;this.taken=new AbortController;let{signal:n}=this.taken;this.hasFailed=!1,this.saving=0;try{let t=await W({canvas:e.canvas,draw:e.draw,onProgress:e=>{let t=Math.floor(e*100)/100;t!==this.saving&&(this.saving=t),this.second=e*v.length},signal:n});this.file=new File([t.blob],`sovnation-film-${e.minutes}min.${t.ext}`,{type:t.blob.type.split(`;`)[0]}),p(this.file,this.file.name)}catch(e){n.aborted||(console.warn(`the film could not be saved`,e),this.hasFailed=!0)}finally{this.saving=null,this.taken=null,this.drawn=-1,this.isConnected&&this.go(t)}}content(){let{show:e}=this;return this.isMissing?l`<p class="story-film-wait da-note" role="status">
        ${r(`film.none`)}
      </p>`:l`
      <style>
        ${ae}
      </style>
      <div
        class="story-film-frame"
        @click=${()=>this.toggle()}
        role="img"
        aria-label=${r(`film.title`)}
      >
        ${e===null?l`<p class="story-film-wait da-note" role="status">
                ${r(`film.making`)}
              </p>`:e.canvas}
      </div>
      <div class="story-film-bar">
        ${this.renderPlay()} ${this.renderLine()} ${this.renderSound()}
        ${this.renderSave()}
      </div>
      <p class="da-note story-film-says" role="status" aria-live="polite">
        ${this.says()}
      </p>
    `}renderPlay(){let e=this.second>=v.length,t=this.isPlaying?r(`film.pause`):r(e?`film.again`:`film.play`);return l`<button
      type="button"
      class="da-btn is-round"
      title=${t}
      aria-label=${t}
      ?disabled=${this.show===null||this.saving!==null}
      @click=${()=>this.toggle()}
    >
      <of-icon
        name=${this.isPlaying?`pause`:e?`replay`:`play`}
        size="20"
      ></of-icon>
    </button>`}renderLine(){let{second:e}=this;return l`<input
        type="range"
        class="story-film-line"
        min="0"
        max=${v.length}
        step="any"
        .value=${String(e)}
        style="--at: ${e/v.length*100}%"
        aria-label=${r(`film.at`)}
        aria-valuetext=${t(e)}
        ?disabled=${this.show===null||this.saving!==null}
        @input=${e=>this.seek(Number(e.target.value))}
      />
      <span class="da-num story-film-time"
        >${t(e)} / ${t(v.length)}</span
      >`}renderSound(){let e=this.isLoud?r(`film.sound_off`):r(`film.sound_on`);return l`<button
      type="button"
      class="da-btn is-round"
      title=${e}
      aria-label=${e}
      aria-pressed=${this.isLoud}
      ?disabled=${this.show===null}
      @click=${()=>this.setLoud(!this.isLoud)}
    >
      <of-icon name=${this.isLoud?`sound`:`sound-off`} size="20"></of-icon>
    </button>`}says(){if(this.saving!==null){let e=Math.round(this.saving*100);return this.way===`record`?r(`film.saving_live`,{percent:e}):r(`film.saving`,{percent:e})}return this.hasFailed?r(`film.failed`):this.file===null?this.way===null?r(`film.unable`):``:r(`film.saved`,{size:Math.max(1,Math.round(this.file.size/1e6))})}renderSave(){return this.saving===null?this.way===null?o:l`
      ${h(this.file)?l`<button
              type="button"
              class="da-btn"
              @click=${()=>void g(this.file,r(`film.title`))}
            >
              <of-icon name="share" size="18"></of-icon>
              ${r(`film.send`)}
            </button>`:o}
      <button
        type="button"
        class="da-btn is-pri"
        ?disabled=${this.show===null||this.way===void 0}
        @click=${()=>void this.save()}
      >
        <of-icon name="export" size="18"></of-icon>
        ${r(`film.save`)}
      </button>
    `:l`<button
        type="button"
        class="da-btn"
        @click=${()=>this.taken?.abort()}
      >
        ${r(`film.cancel`)}
      </button>`}};n([a()],$.prototype,`show`,void 0),n([a()],$.prototype,`isMissing`,void 0),n([a()],$.prototype,`isPlaying`,void 0),n([a()],$.prototype,`second`,void 0),n([a()],$.prototype,`isLoud`,void 0),n([a()],$.prototype,`way`,void 0),n([a()],$.prototype,`saving`,void 0),n([a()],$.prototype,`hasFailed`,void 0),n([a()],$.prototype,`file`,void 0),$=n([s(`story-film`)],$);var ae=`
.story-film-frame {
  position: relative;
  width: min(1280px, calc(100vw - 72px), calc((100dvh - 204px) * 16 / 9));
  min-width: 260px;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--da-radius-sm, 8px);
  background: #170f19;
  box-shadow: 0 0 0 1px var(--da-line), 0 8px 26px rgb(0 0 0 / 0.3);
  cursor: pointer;
}
.story-film-frame canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.story-film-wait {
  display: grid;
  place-items: center;
  margin: 0;
  min-height: 100%;
  padding: 24px;
  text-align: center;
}
.story-film-frame .story-film-wait { color: #f0ce80; }
.story-film-bar {
  display: flex;
  align-items: center;
  gap: 12px;
}
.story-film-bar .da-btn { flex: none; }
.story-film-line {
  flex: 1;
  min-width: 60px;
  margin: 0;
}
input.story-film-line[type="range"]::-webkit-slider-runnable-track {
  background: linear-gradient(
    90deg,
    var(--da-acc) var(--at, 0%),
    var(--da-track) var(--at, 0%)
  );
}
.story-film-time {
  flex: none;
  font-size: 15px;
}
.story-film-says {
  min-height: 1.4em;
  margin: -4px 0 -6px;
  font-size: 14px;
  text-align: end;
  color: var(--da-sub);
}
@media (max-width: 720px) {
  .story-film-bar { flex-wrap: wrap; justify-content: flex-end; }
}
`;export{$ as FilmScreen};