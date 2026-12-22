import{Da as e,Es as t,Mo as n,No as r,ko as i,zo as a}from"./index-Bu1ed0zT.js";import{n as o,r as s}from"./ModalHeader-CiG9nMCT.js";import{renderMarkdown as c}from"./Markdown-BFeUIGuS.js";var l=/(?<!\()\bhttps:\/\/github\.com\/openfrontio\/OpenFrontIO\/pull\/(\d+)\b/g,u=/(?<!\()\bhttps:\/\/github\.com\/openfrontio\/OpenFrontIO\/compare\/([\w.-]+)\b/g,d=/(^|[^\w/[`])@([a-z\d](?:[a-z\d-]{0,37}[a-z\d])?)(?![\w-])/gim;function f(e){return e.replace(/^([^\-*\s].*?) \*\*(.+?)\*\*$/gm,`## $1 $2`).replace(l,(e,t)=>`[#${t}](https://github.com/openfrontio/OpenFrontIO/pull/${t})`).replace(u,(e,t)=>`[${t}](https://github.com/openfrontio/OpenFrontIO/compare/${t})`).replace(d,(e,t,n)=>`${t}[@${n}](https://github.com/${n})`)}var p=class extends s{constructor(...e){super(...e),this.routerName=`news`,this.markdown=`Loading...`,this.initialized=!1}modalConfig(){return{maxWidth:`800px`}}renderHeaderSlot(){return o({title:t(`news.title`),onBack:()=>this.close(),ariaLabel:t(`common.back`)})}renderBody(){return a`
      <div
        class="prose prose-invert prose-sm max-w-none px-6 py-3
          [&_a]:text-blue-400 [&_a:hover]:text-blue-300 transition-colors
          [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-4 [&_h1]:text-white [&_h1]:border-b [&_h1]:border-white/10 [&_h1]:pb-2
          [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-blue-200
          [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:text-blue-100
          [&_ul]:pl-5 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-1
          [&_li]:text-gray-300 [&_li]:leading-relaxed
          [&_p]:text-gray-300 [&_p]:mb-3 [&_strong]:text-white [&_strong]:font-bold"
      >
        ${c(this.markdown,{includeImages:!0})}
      </div>
    `}onOpen(){this.initialized||(this.initialized=!0,fetch(e(`changelog.md`)).then(e=>e.ok?e.text():`Failed to load`).then(e=>f(e)).then(e=>this.markdown=e).catch(()=>this.markdown=`Failed to load`))}};i([n({type:String})],p.prototype,`markdown`,void 0),p=i([r(`news-modal`)],p);export{p as NewsModal};