import H from"./BteInOx6.js";import R from"./B0aXPMkt.js";import G from"./CfhZLr26.js";import P from"./Bb8PAmYp.js";import F from"./iBlqyj-e.js";import K from"./BCe4tBs5.js";import O from"./CJA7khob.js";import{d as _}from"./KQwPfV-1.js";import{s as E,a as V,b as C,u as M,i as B,c as W}from"./BcyGmu5v.js";import{i as T,p as z,a5 as D,D as c,f as j,w as I,S as L,h as b,a6 as x,T as U,q as S,U as h,d as f,a as Q,H as A}from"./ViMhFThd.js";import"./CwMyEhdP.js";import"./p2-M2djV.js";import"./vPNb0NF_.js";import"./kvw6nFID.js";import"./CD0JOJmI.js";const $=T({__name:"Chart",setup(k){const s=z("data"),o=[{name:"stars",color:"rgb(159 ,224 ,128"},{name:"forks",color:"rgb(249 ,200 ,88"},{name:"starup",color:"rgb(238 ,102 ,102"}].map(E),r=V("趋势仓库总指标排行榜",o);function i(u){const a=_(u);a.sort((t,e)=>{const w=t.starup+t.stars+t.forks,y=e.starup+e.stars+e.forks;return w-y});const[n,g,m,d]=a.reduce((t,e)=>(t[0].push(e.stars),t[1].push(e.forks),t[2].push(e.starup),t[3].push(`${e.owner}/${e.name}`),t),[[],[],[],[]]);r.value.yAxis.data=d,r.value.series[0].data=n,r.value.series[1].data=g,r.value.series[2].data=m}const{domRef:l}=C(r,M);D(s,()=>{i(s.value)},{deep:!0,immediate:!0});const v=`${100+s.value.length*40}px`;return(u,a)=>(c(),j("div",{ref_key:"chartRef",ref:l,style:I({height:v})},null,4))}}),q=Object.assign($,{__name:"TrendChart"}),Y=T({__name:"StarupChart",props:{data:{}},setup(k){const s=k,{data:o}=L(s),i=V("Star飙升榜",[{name:"starup",type:"bar",showBackground:!0,barWidth:20,label:{color:"#fff",show:!0},emphasis:{focus:"series"}}]),{domRef:l}=C(i,M);function v(a){const n=_(a);n.sort((t,e)=>t.starup-e.starup);const g=["rgb(159 ,224 ,128","rgb(249 ,200 ,88","rgb(238 ,102 ,102","rgb(129 ,140 ,248","rgba(156,107,211","rgba(248,195,248","rgba(100,255,249","rgba(244 ,114 ,182","rgba(255, 70 ,21","rgba(72 ,144 ,255"],m=[],d=n.map((t,e)=>(m.push(`${t.owner}/${t.name}`),{value:t.starup,name:`${t.owner}/${t.name}`,itemStyle:B(g[e%g.length])}));i.value.series[0].data=d,i.value.yAxis.data=m}D(o,()=>{v(o.value)},{deep:!0,immediate:!0});const u=`${100+o.value.length*40}px`;return(a,n)=>(c(),j("div",{ref_key:"chartRef",ref:l,style:I({height:u})},null,4))}}),X=Object.assign(Y,{__name:"TrendStarupChart"}),Z={"JavaScript-daily":[{title:`HeyPuter /

      everything`,owner:"HeyPuter",name:"everything",avatar:"https://avatars.githubusercontent.com/u/1715019?s=40&v=4",path:"/HeyPuter/everything",ourl:"https://github.com/HeyPuter",url:"https://github.com/HeyPuter/everything",description:"",language:"JavaScript",stars:16404,forks:1627,starup:2380},{title:`addyosmani /

      agent-skills`,owner:"addyosmani",name:"agent-skills",avatar:"https://avatars.githubusercontent.com/u/110953?s=40&v=4",path:"/addyosmani/agent-skills",ourl:"https://github.com/addyosmani",url:"https://github.com/addyosmani/agent-skills",description:"",language:"JavaScript",stars:127314,forks:13249,starup:235},{title:`kingcharleslzy-ai /

      dsh-purge`,owner:"kingcharleslzy-ai",name:"dsh-purge",avatar:"https://avatars.githubusercontent.com/u/260348840?s=40&v=4",path:"/kingcharleslzy-ai/dsh-purge",ourl:"https://github.com/kingcharleslzy-ai",url:"https://github.com/kingcharleslzy-ai/dsh-purge",description:"",language:"JavaScript",stars:22926,forks:6510,starup:309},{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:69261,forks:10398,starup:327},{title:`DaxPerera /

      after-effects-mcp`,owner:"DaxPerera",name:"after-effects-mcp",avatar:"https://avatars.githubusercontent.com/u/155803241?s=40&v=4",path:"/DaxPerera/after-effects-mcp",ourl:"https://github.com/DaxPerera",url:"https://github.com/DaxPerera/after-effects-mcp",description:"",language:"JavaScript",stars:1460,forks:209,starup:297},{title:`cloudflare /

      security-audit-skill`,owner:"cloudflare",name:"security-audit-skill",avatar:"https://avatars.githubusercontent.com/u/9935415?s=40&v=4",path:"/cloudflare/security-audit-skill",ourl:"https://github.com/cloudflare",url:"https://github.com/cloudflare/security-audit-skill",description:"",language:"JavaScript",stars:90972,forks:6289,starup:289},{title:`affaan-m /

      ECC`,owner:"affaan-m",name:"ECC",avatar:"https://avatars.githubusercontent.com/u/124439313?s=40&v=4",path:"/affaan-m/ECC",ourl:"https://github.com/affaan-m",url:"https://github.com/affaan-m/ECC",description:"",language:"JavaScript",stars:331391,forks:48220,starup:742},{title:`jgraph /

      drawio`,owner:"jgraph",name:"drawio",avatar:"https://avatars.githubusercontent.com/u/1761087?s=40&v=4",path:"/jgraph/drawio",ourl:"https://github.com/jgraph",url:"https://github.com/jgraph/drawio",description:"",language:"JavaScript",stars:10104,forks:1460,starup:20},{title:`liabru /

      matter-js`,owner:"liabru",name:"matter-js",avatar:"https://avatars.githubusercontent.com/u/654420?s=40&v=4",path:"/liabru/matter-js",ourl:"https://github.com/liabru",url:"https://github.com/liabru/matter-js",description:"",language:"JavaScript",stars:18892,forks:2042,starup:28}],"JavaScript-weekly":[{title:`google-gemini /

      demolab`,owner:"google-gemini",name:"demolab",avatar:"https://avatars.githubusercontent.com/u/32632186?s=40&v=4",path:"/google-gemini/demolab",ourl:"https://github.com/google-gemini",url:"https://github.com/google-gemini/demolab",description:"",language:"JavaScript",stars:11777,forks:732,starup:3496},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:123298,forks:37599,starup:1335},{title:`sveltejs /

      svelte`,owner:"sveltejs",name:"svelte",avatar:"https://avatars.githubusercontent.com/u/1162160?s=40&v=4",path:"/sveltejs/svelte",ourl:"https://github.com/sveltejs",url:"https://github.com/sveltejs/svelte",description:"",language:"JavaScript",stars:90539,forks:5475,starup:403},{title:`webpack /

      webpack`,owner:"webpack",name:"webpack",avatar:"https://avatars.githubusercontent.com/u/1365881?s=40&v=4",path:"/webpack/webpack",ourl:"https://github.com/webpack",url:"https://github.com/webpack/webpack",description:"",language:"JavaScript",stars:66028,forks:9517,starup:55},{title:`mui /

      material-ui`,owner:"mui",name:"material-ui",avatar:"https://avatars.githubusercontent.com/u/3165635?s=40&v=4",path:"/mui/material-ui",ourl:"https://github.com/mui",url:"https://github.com/mui/material-ui",description:"",language:"JavaScript",stars:99615,forks:32467,starup:108},{title:`HeyPuter /

      everything`,owner:"HeyPuter",name:"everything",avatar:"https://avatars.githubusercontent.com/u/1715019?s=40&v=4",path:"/HeyPuter/everything",ourl:"https://github.com/HeyPuter",url:"https://github.com/HeyPuter/everything",description:"",language:"JavaScript",stars:16404,forks:1627,starup:4821},{title:`chartjs /

      Chart.js`,owner:"chartjs",name:"Chart.js",avatar:"https://avatars.githubusercontent.com/u/6757853?s=40&v=4",path:"/chartjs/Chart.js",ourl:"https://github.com/chartjs",url:"https://github.com/chartjs/Chart.js",description:"",language:"JavaScript",stars:67933,forks:12088,starup:76},{title:`vercel /

      next.js`,owner:"vercel",name:"next.js",avatar:"https://avatars.githubusercontent.com/u/22380829?s=40&v=4",path:"/vercel/next.js",ourl:"https://github.com/vercel",url:"https://github.com/vercel/next.js",description:"",language:"JavaScript",stars:144181,forks:32191,starup:302},{title:`axios /

      axios`,owner:"axios",name:"axios",avatar:"https://avatars.githubusercontent.com/u/4814473?s=40&v=4",path:"/axios/axios",ourl:"https://github.com/axios",url:"https://github.com/axios/axios",description:"",language:"JavaScript",stars:109634,forks:12167,starup:195},{title:`open-gsd /

      gsd-core`,owner:"open-gsd",name:"gsd-core",avatar:"https://avatars.githubusercontent.com/u/4738965?s=40&v=4",path:"/open-gsd/gsd-core",ourl:"https://github.com/open-gsd",url:"https://github.com/open-gsd/gsd-core",description:"",language:"JavaScript",stars:12699,forks:950,starup:241},{title:`eslint /

      eslint`,owner:"eslint",name:"eslint",avatar:"https://avatars.githubusercontent.com/u/38546?s=40&v=4",path:"/eslint/eslint",ourl:"https://github.com/eslint",url:"https://github.com/eslint/eslint",description:"",language:"JavaScript",stars:27841,forks:5254,starup:135},{title:`playcanvas /

      engine`,owner:"playcanvas",name:"engine",avatar:"https://avatars.githubusercontent.com/u/697563?s=40&v=4",path:"/playcanvas/engine",ourl:"https://github.com/playcanvas",url:"https://github.com/playcanvas/engine",description:"",language:"JavaScript",stars:17643,forks:2126,starup:99},{title:`jaisurya-dev-art /

      rigby2d`,owner:"jaisurya-dev-art",name:"rigby2d",avatar:"https://avatars.githubusercontent.com/u/72857308?s=40&v=4",path:"/jaisurya-dev-art/rigby2d",ourl:"https://github.com/jaisurya-dev-art",url:"https://github.com/jaisurya-dev-art/rigby2d",description:"",language:"JavaScript",stars:808,forks:96,starup:148},{title:`greensock /

      GSAP`,owner:"greensock",name:"GSAP",avatar:"https://avatars.githubusercontent.com/u/2389714?s=40&v=4",path:"/greensock/GSAP",ourl:"https://github.com/greensock",url:"https://github.com/greensock/GSAP",description:"",language:"JavaScript",stars:33316,forks:2717,starup:565}],"JavaScript-monthly":[{title:`google-gemini /

      demolab`,owner:"google-gemini",name:"demolab",avatar:"https://avatars.githubusercontent.com/u/32632186?s=40&v=4",path:"/google-gemini/demolab",ourl:"https://github.com/google-gemini",url:"https://github.com/google-gemini/demolab",description:"",language:"JavaScript",stars:11777,forks:732,starup:9950},{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:13514,forks:1568,starup:5116},{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:45122,forks:2968,starup:10685},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:123298,forks:37599,starup:3767},{title:`lemomo-ai /

      lemo-opuscar`,owner:"lemomo-ai",name:"lemo-opuscar",avatar:"https://avatars.githubusercontent.com/u/97503247?s=40&v=4",path:"/lemomo-ai/lemo-opuscar",ourl:"https://github.com/lemomo-ai",url:"https://github.com/lemomo-ai/lemo-opuscar",description:"",language:"JavaScript",stars:34308,forks:4554,starup:11910},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:115214,forks:7926,starup:14214},{title:`jackwener /

      OpenCLI`,owner:"jackwener",name:"OpenCLI",avatar:"https://avatars.githubusercontent.com/u/30525741?s=40&v=4",path:"/jackwener/OpenCLI",ourl:"https://github.com/jackwener",url:"https://github.com/jackwener/OpenCLI",description:"",language:"JavaScript",stars:33929,forks:3314,starup:2661},{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:69261,forks:10398,starup:6112},{title:`affaan-m /

      ECC`,owner:"affaan-m",name:"ECC",avatar:"https://avatars.githubusercontent.com/u/124439313?s=40&v=4",path:"/affaan-m/ECC",ourl:"https://github.com/affaan-m",url:"https://github.com/affaan-m/ECC",description:"",language:"JavaScript",stars:331391,forks:48220,starup:19863},{title:`citrolabs /

      ego-lite`,owner:"citrolabs",name:"ego-lite",avatar:"https://avatars.githubusercontent.com/u/8353464?s=40&v=4",path:"/citrolabs/ego-lite",ourl:"https://github.com/citrolabs",url:"https://github.com/citrolabs/ego-lite",description:"",language:"JavaScript",stars:30352,forks:1714,starup:5476},{title:`prettier /

      prettier`,owner:"prettier",name:"prettier",avatar:"https://avatars.githubusercontent.com/u/172584?s=40&v=4",path:"/prettier/prettier",ourl:"https://github.com/prettier",url:"https://github.com/prettier/prettier",description:"",language:"JavaScript",stars:52880,forks:5114,starup:508},{title:`iart-ai /

      motion-skills`,owner:"iart-ai",name:"motion-skills",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/iart-ai/motion-skills",ourl:"https://github.com/iart-ai",url:"https://github.com/iart-ai/motion-skills",description:"",language:"JavaScript",stars:3879,forks:474,starup:1536},{title:`DietrichGebert /

      ponytail`,owner:"DietrichGebert",name:"ponytail",avatar:"https://avatars.githubusercontent.com/u/137048761?s=40&v=4",path:"/DietrichGebert/ponytail",ourl:"https://github.com/DietrichGebert",url:"https://github.com/DietrichGebert/ponytail",description:"",language:"JavaScript",stars:221536,forks:13190,starup:21220},{title:`eslint /

      eslint`,owner:"eslint",name:"eslint",avatar:"https://avatars.githubusercontent.com/u/38546?s=40&v=4",path:"/eslint/eslint",ourl:"https://github.com/eslint",url:"https://github.com/eslint/eslint",description:"",language:"JavaScript",stars:27841,forks:5254,starup:264},{title:`Anil-matcha /

      Open-Generative-AI`,owner:"Anil-matcha",name:"Open-Generative-AI",avatar:"https://avatars.githubusercontent.com/u/4326215?s=40&v=4",path:"/Anil-matcha/Open-Generative-AI",ourl:"https://github.com/Anil-matcha",url:"https://github.com/Anil-matcha/Open-Generative-AI",description:"",language:"JavaScript",stars:40579,forks:7782,starup:3969}],"TypeScript-daily":[{title:`shinyobjectz /

      raea`,owner:"shinyobjectz",name:"raea",avatar:"https://avatars.githubusercontent.com/u/198368214?s=40&v=4",path:"/shinyobjectz/raea",ourl:"https://github.com/shinyobjectz",url:"https://github.com/shinyobjectz/raea",description:"",language:"TypeScript",stars:7051,forks:565,starup:222},{title:`lusor-ai /

      lusor`,owner:"lusor-ai",name:"lusor",avatar:"https://avatars.githubusercontent.com/u/52013198?s=40&v=4",path:"/lusor-ai/lusor",ourl:"https://github.com/lusor-ai",url:"https://github.com/lusor-ai/lusor",description:"",language:"TypeScript",stars:2989,forks:425,starup:816},{title:`anhao /

      ai-pose-gallery-zh`,owner:"anhao",name:"ai-pose-gallery-zh",avatar:"https://avatars.githubusercontent.com/u/9844218?s=40&v=4",path:"/anhao/ai-pose-gallery-zh",ourl:"https://github.com/anhao",url:"https://github.com/anhao/ai-pose-gallery-zh",description:"",language:"TypeScript",stars:12938,forks:3303,starup:800},{title:`MiniMax-AI /

      minimax-code`,owner:"MiniMax-AI",name:"minimax-code",avatar:"https://avatars.githubusercontent.com/u/45447813?s=40&v=4",path:"/MiniMax-AI/minimax-code",ourl:"https://github.com/MiniMax-AI",url:"https://github.com/MiniMax-AI/minimax-code",description:"",language:"TypeScript",stars:4472,forks:487,starup:268},{title:`EthanYoQ /

      Pagekin`,owner:"EthanYoQ",name:"Pagekin",avatar:"https://avatars.githubusercontent.com/u/257484394?s=40&v=4",path:"/EthanYoQ/Pagekin",ourl:"https://github.com/EthanYoQ",url:"https://github.com/EthanYoQ/Pagekin",description:"",language:"TypeScript",stars:3903,forks:449,starup:122},{title:`Bennettxai /

      FounderOS`,owner:"Bennettxai",name:"FounderOS",avatar:"https://avatars.githubusercontent.com/u/203468938?s=40&v=4",path:"/Bennettxai/FounderOS",ourl:"https://github.com/Bennettxai",url:"https://github.com/Bennettxai/FounderOS",description:"",language:"TypeScript",stars:2800,forks:644,starup:128},{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:116006,forks:11208,starup:674},{title:`remotion-dev /

      remotion`,owner:"remotion-dev",name:"remotion",avatar:"https://avatars.githubusercontent.com/u/1629785?s=40&v=4",path:"/remotion-dev/remotion",ourl:"https://github.com/remotion-dev",url:"https://github.com/remotion-dev/remotion",description:"",language:"TypeScript",stars:82229,forks:7338,starup:214},{title:`BytePioneer-AI /

      codex-host`,owner:"BytePioneer-AI",name:"codex-host",avatar:"https://avatars.githubusercontent.com/u/61337845?s=40&v=4",path:"/BytePioneer-AI/codex-host",ourl:"https://github.com/BytePioneer-AI",url:"https://github.com/BytePioneer-AI/codex-host",description:"",language:"TypeScript",stars:4627,forks:496,starup:78},{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/55152006?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:28303,forks:1834,starup:713},{title:`tashfeenahmed /

      freellmapi`,owner:"tashfeenahmed",name:"freellmapi",avatar:"https://avatars.githubusercontent.com/u/9307356?s=40&v=4",path:"/tashfeenahmed/freellmapi",ourl:"https://github.com/tashfeenahmed",url:"https://github.com/tashfeenahmed/freellmapi",description:"",language:"TypeScript",stars:70270,forks:10895,starup:393},{title:`ruvnet /

      ruflo`,owner:"ruvnet",name:"ruflo",avatar:"https://avatars.githubusercontent.com/u/2934394?s=40&v=4",path:"/ruvnet/ruflo",ourl:"https://github.com/ruvnet",url:"https://github.com/ruvnet/ruflo",description:"",language:"TypeScript",stars:85588,forks:10061,starup:130},{title:`langfuse /

      langfuse`,owner:"langfuse",name:"langfuse",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/langfuse/langfuse",ourl:"https://github.com/langfuse",url:"https://github.com/langfuse/langfuse",description:"",language:"TypeScript",stars:39178,forks:4552,starup:46},{title:`tobi /

      qmd`,owner:"tobi",name:"qmd",avatar:"https://avatars.githubusercontent.com/u/347?s=40&v=4",path:"/tobi/qmd",ourl:"https://github.com/tobi",url:"https://github.com/tobi/qmd",description:"",language:"TypeScript",stars:32392,forks:2053,starup:48},{title:`agegr /

      pi-web`,owner:"agegr",name:"pi-web",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/agegr/pi-web",ourl:"https://github.com/agegr",url:"https://github.com/agegr/pi-web",description:"",language:"TypeScript",stars:9773,forks:1474,starup:254},{title:`codeforreal1 /

      compressO`,owner:"codeforreal1",name:"compressO",avatar:"https://avatars.githubusercontent.com/u/51436631?s=40&v=4",path:"/codeforreal1/compressO",ourl:"https://github.com/codeforreal1",url:"https://github.com/codeforreal1/compressO",description:"",language:"TypeScript",stars:5227,forks:412,starup:23},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:116267,forks:18994,starup:1412}],"TypeScript-weekly":[{title:`Leonxlnx /

      cinetic`,owner:"Leonxlnx",name:"cinetic",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/Leonxlnx/cinetic",ourl:"https://github.com/Leonxlnx",url:"https://github.com/Leonxlnx/cinetic",description:"",language:"TypeScript",stars:15531,forks:984,starup:6968},{title:`anthropics /

      sandbox-runtime`,owner:"anthropics",name:"sandbox-runtime",avatar:"https://avatars.githubusercontent.com/u/278458262?s=40&v=4",path:"/anthropics/sandbox-runtime",ourl:"https://github.com/anthropics",url:"https://github.com/anthropics/sandbox-runtime",description:"",language:"TypeScript",stars:8694,forks:778,starup:1054},{title:`openhackai /

      OpenHack`,owner:"openhackai",name:"OpenHack",avatar:"https://avatars.githubusercontent.com/u/5569219?s=40&v=4",path:"/openhackai/OpenHack",ourl:"https://github.com/openhackai",url:"https://github.com/openhackai/OpenHack",description:"",language:"TypeScript",stars:6584,forks:981,starup:2828},{title:`anhao /

      ai-pose-gallery-zh`,owner:"anhao",name:"ai-pose-gallery-zh",avatar:"https://avatars.githubusercontent.com/u/9844218?s=40&v=4",path:"/anhao/ai-pose-gallery-zh",ourl:"https://github.com/anhao",url:"https://github.com/anhao/ai-pose-gallery-zh",description:"",language:"TypeScript",stars:12938,forks:3303,starup:1791},{title:`immich-app /

      immich`,owner:"immich-app",name:"immich",avatar:"https://avatars.githubusercontent.com/u/27055614?s=40&v=4",path:"/immich-app/immich",ourl:"https://github.com/immich-app",url:"https://github.com/immich-app/immich",description:"",language:"TypeScript",stars:124706,forks:8136,starup:1305},{title:`earendil-works /

      pi`,owner:"earendil-works",name:"pi",avatar:"https://avatars.githubusercontent.com/u/514052?s=40&v=4",path:"/earendil-works/pi",ourl:"https://github.com/earendil-works",url:"https://github.com/earendil-works/pi",description:"",language:"TypeScript",stars:130406,forks:16989,starup:2323},{title:`anthropics /

      claude-code-action`,owner:"anthropics",name:"claude-code-action",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/anthropics/claude-code-action",ourl:"https://github.com/anthropics",url:"https://github.com/anthropics/claude-code-action",description:"",language:"TypeScript",stars:11306,forks:2445,starup:883},{title:`ant-design /

      ant-design`,owner:"ant-design",name:"ant-design",avatar:"https://avatars.githubusercontent.com/u/507615?s=40&v=4",path:"/ant-design/ant-design",ourl:"https://github.com/ant-design",url:"https://github.com/ant-design/ant-design",description:"",language:"TypeScript",stars:100829,forks:54654,starup:163},{title:`awslabs /

      aidlc-workflows`,owner:"awslabs",name:"aidlc-workflows",avatar:"https://avatars.githubusercontent.com/u/2102737?s=40&v=4",path:"/awslabs/aidlc-workflows",ourl:"https://github.com/awslabs",url:"https://github.com/awslabs/aidlc-workflows",description:"",language:"TypeScript",stars:7596,forks:1321,starup:931},{title:`pixijs /

      pixijs`,owner:"pixijs",name:"pixijs",avatar:"https://avatars.githubusercontent.com/u/3112434?s=40&v=4",path:"/pixijs/pixijs",ourl:"https://github.com/pixijs",url:"https://github.com/pixijs/pixijs",description:"",language:"TypeScript",stars:49399,forks:5293,starup:167},{title:`solidjs /

      solid`,owner:"solidjs",name:"solid",avatar:"https://avatars.githubusercontent.com/u/2768267?s=40&v=4",path:"/solidjs/solid",ourl:"https://github.com/solidjs",url:"https://github.com/solidjs/solid",description:"",language:"TypeScript",stars:37303,forks:1284,starup:173},{title:`pascalorg /

      editor`,owner:"pascalorg",name:"editor",avatar:"https://avatars.githubusercontent.com/u/6551176?s=40&v=4",path:"/pascalorg/editor",ourl:"https://github.com/pascalorg",url:"https://github.com/pascalorg/editor",description:"",language:"TypeScript",stars:27068,forks:3393,starup:450},{title:`nestjs /

      nest`,owner:"nestjs",name:"nest",avatar:"https://avatars.githubusercontent.com/u/23244943?s=40&v=4",path:"/nestjs/nest",ourl:"https://github.com/nestjs",url:"https://github.com/nestjs/nest",description:"",language:"TypeScript",stars:77528,forks:8620,starup:239},{title:`jitsi /

      jitsi-meet`,owner:"jitsi",name:"jitsi-meet",avatar:"https://avatars.githubusercontent.com/u/317464?s=40&v=4",path:"/jitsi/jitsi-meet",ourl:"https://github.com/jitsi",url:"https://github.com/jitsi/jitsi-meet",description:"",language:"TypeScript",stars:30527,forks:8254,starup:75},{title:`Ikaleio /

      dubias`,owner:"Ikaleio",name:"dubias",avatar:"https://avatars.githubusercontent.com/u/48874489?s=40&v=4",path:"/Ikaleio/dubias",ourl:"https://github.com/Ikaleio",url:"https://github.com/Ikaleio/dubias",description:"",language:"TypeScript",stars:8614,forks:240,starup:2263},{title:`ionic-team /

      ionic-framework`,owner:"ionic-team",name:"ionic-framework",avatar:"https://avatars.githubusercontent.com/u/6577830?s=40&v=4",path:"/ionic-team/ionic-framework",ourl:"https://github.com/ionic-team",url:"https://github.com/ionic-team/ionic-framework",description:"",language:"TypeScript",stars:52900,forks:13303,starup:49},{title:`agegr /

      pi-web`,owner:"agegr",name:"pi-web",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/agegr/pi-web",ourl:"https://github.com/agegr",url:"https://github.com/agegr/pi-web",description:"",language:"TypeScript",stars:9773,forks:1474,starup:950},{title:`chakra-ui /

      chakra-ui`,owner:"chakra-ui",name:"chakra-ui",avatar:"https://avatars.githubusercontent.com/u/6916170?s=40&v=4",path:"/chakra-ui/chakra-ui",ourl:"https://github.com/chakra-ui",url:"https://github.com/chakra-ui/chakra-ui",description:"",language:"TypeScript",stars:40846,forks:3686,starup:31},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:221834,forks:14469,starup:18464},{title:`honojs /

      hono`,owner:"honojs",name:"hono",avatar:"https://avatars.githubusercontent.com/u/10682?s=40&v=4",path:"/honojs/hono",ourl:"https://github.com/honojs",url:"https://github.com/honojs/hono",description:"",language:"TypeScript",stars:33715,forks:1673,starup:216},{title:`nocodb /

      nocodb`,owner:"nocodb",name:"nocodb",avatar:"https://avatars.githubusercontent.com/u/61551451?s=40&v=4",path:"/nocodb/nocodb",ourl:"https://github.com/nocodb",url:"https://github.com/nocodb/nocodb",description:"",language:"TypeScript",stars:65865,forks:5200,starup:114}],"TypeScript-monthly":[{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:221835,forks:14469,starup:76969},{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/55152006?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:28303,forks:1834,starup:12373},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:29048,forks:3164,starup:8325},{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:116006,forks:11208,starup:24140},{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:96410,forks:14771,starup:5379},{title:`arjun988 /

      blender-skills`,owner:"arjun988",name:"blender-skills",avatar:"https://avatars.githubusercontent.com/u/95240136?s=40&v=4",path:"/arjun988/blender-skills",ourl:"https://github.com/arjun988",url:"https://github.com/arjun988/blender-skills",description:"",language:"TypeScript",stars:10188,forks:838,starup:4881},{title:`immich-app /

      immich`,owner:"immich-app",name:"immich",avatar:"https://avatars.githubusercontent.com/u/27055614?s=40&v=4",path:"/immich-app/immich",ourl:"https://github.com/immich-app",url:"https://github.com/immich-app/immich",description:"",language:"TypeScript",stars:124706,forks:8136,starup:4659},{title:`THU-MAIC /

      OpenMAIC`,owner:"THU-MAIC",name:"OpenMAIC",avatar:"https://avatars.githubusercontent.com/u/18752201?s=40&v=4",path:"/THU-MAIC/OpenMAIC",ourl:"https://github.com/THU-MAIC",url:"https://github.com/THU-MAIC/OpenMAIC",description:"",language:"TypeScript",stars:49660,forks:7606,starup:4800},{title:`honojs /

      hono`,owner:"honojs",name:"hono",avatar:"https://avatars.githubusercontent.com/u/10682?s=40&v=4",path:"/honojs/hono",ourl:"https://github.com/honojs",url:"https://github.com/honojs/hono",description:"",language:"TypeScript",stars:33715,forks:1673,starup:854},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:116267,forks:18994,starup:33448},{title:`vercel-labs /

      skills`,owner:"vercel-labs",name:"skills",avatar:"https://avatars.githubusercontent.com/u/32676955?s=40&v=4",path:"/vercel-labs/skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/skills",description:"",language:"TypeScript",stars:45624,forks:4183,starup:4403},{title:`motiondivision /

      motion`,owner:"motiondivision",name:"motion",avatar:"https://avatars.githubusercontent.com/u/7850794?s=40&v=4",path:"/motiondivision/motion",ourl:"https://github.com/motiondivision",url:"https://github.com/motiondivision/motion",description:"",language:"TypeScript",stars:37685,forks:1842,starup:1957},{title:`trpc /

      trpc`,owner:"trpc",name:"trpc",avatar:"https://avatars.githubusercontent.com/u/459267?s=40&v=4",path:"/trpc/trpc",ourl:"https://github.com/trpc",url:"https://github.com/trpc/trpc",description:"",language:"TypeScript",stars:41148,forks:1837,starup:546},{title:`KeygraphHQ /

      shannon`,owner:"KeygraphHQ",name:"shannon",avatar:"https://avatars.githubusercontent.com/u/178829317?s=40&v=4",path:"/KeygraphHQ/shannon",ourl:"https://github.com/KeygraphHQ",url:"https://github.com/KeygraphHQ/shannon",description:"",language:"TypeScript",stars:55428,forks:6531,starup:3157},{title:`ant-design /

      ant-design`,owner:"ant-design",name:"ant-design",avatar:"https://avatars.githubusercontent.com/u/507615?s=40&v=4",path:"/ant-design/ant-design",ourl:"https://github.com/ant-design",url:"https://github.com/ant-design/ant-design",description:"",language:"TypeScript",stars:100829,forks:54654,starup:533},{title:`CherryHQ /

      cherry-studio`,owner:"CherryHQ",name:"cherry-studio",avatar:"https://avatars.githubusercontent.com/u/8253512?s=40&v=4",path:"/CherryHQ/cherry-studio",ourl:"https://github.com/CherryHQ",url:"https://github.com/CherryHQ/cherry-studio",description:"",language:"TypeScript",stars:54934,forks:5493,starup:1184},{title:`pascalorg /

      editor`,owner:"pascalorg",name:"editor",avatar:"https://avatars.githubusercontent.com/u/6551176?s=40&v=4",path:"/pascalorg/editor",ourl:"https://github.com/pascalorg",url:"https://github.com/pascalorg/editor",description:"",language:"TypeScript",stars:27068,forks:3393,starup:1240},{title:`google-labs-code /

      design.md`,owner:"google-labs-code",name:"design.md",avatar:"https://avatars.githubusercontent.com/u/4570265?s=40&v=4",path:"/google-labs-code/design.md",ourl:"https://github.com/google-labs-code",url:"https://github.com/google-labs-code/design.md",description:"",language:"TypeScript",stars:30334,forks:2380,starup:1227},{title:`Marker-Inc-Korea /

      AutoRAG`,owner:"Marker-Inc-Korea",name:"AutoRAG",avatar:"https://avatars.githubusercontent.com/u/28955029?s=40&v=4",path:"/Marker-Inc-Korea/AutoRAG",ourl:"https://github.com/Marker-Inc-Korea",url:"https://github.com/Marker-Inc-Korea/AutoRAG",description:"",language:"TypeScript",stars:6308,forks:584,starup:1811},{title:`TanStack /

      query`,owner:"TanStack",name:"query",avatar:"https://avatars.githubusercontent.com/u/66409882?s=40&v=4",path:"/TanStack/query",ourl:"https://github.com/TanStack",url:"https://github.com/TanStack/query",description:"",language:"TypeScript",stars:50918,forks:4235,starup:576},{title:`l0ng-ai /

      openidea`,owner:"l0ng-ai",name:"openidea",avatar:"https://avatars.githubusercontent.com/u/24760907?s=40&v=4",path:"/l0ng-ai/openidea",ourl:"https://github.com/l0ng-ai",url:"https://github.com/l0ng-ai/openidea",description:"",language:"TypeScript",stars:17831,forks:1789,starup:7168},{title:`anthropics /

      claude-code-action`,owner:"anthropics",name:"claude-code-action",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/anthropics/claude-code-action",ourl:"https://github.com/anthropics",url:"https://github.com/anthropics/claude-code-action",description:"",language:"TypeScript",stars:11306,forks:2445,starup:1216},{title:`awslabs /

      aidlc-workflows`,owner:"awslabs",name:"aidlc-workflows",avatar:"https://avatars.githubusercontent.com/u/2102737?s=40&v=4",path:"/awslabs/aidlc-workflows",ourl:"https://github.com/awslabs",url:"https://github.com/awslabs/aidlc-workflows",description:"",language:"TypeScript",stars:7596,forks:1321,starup:1310}],"Vue-daily":[{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2313,forks:559,starup:4},{title:`MoeKoeMusic /

      MoeKoeMusic`,owner:"MoeKoeMusic",name:"MoeKoeMusic",avatar:"https://avatars.githubusercontent.com/u/32321958?s=40&v=4",path:"/MoeKoeMusic/MoeKoeMusic",ourl:"https://github.com/MoeKoeMusic",url:"https://github.com/MoeKoeMusic/MoeKoeMusic",description:"",language:"Vue",stars:7498,forks:481,starup:10},{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:501,forks:84133,starup:4},{title:`fluidd-core /

      fluidd`,owner:"fluidd-core",name:"fluidd",avatar:"https://avatars.githubusercontent.com/u/85504?s=40&v=4",path:"/fluidd-core/fluidd",ourl:"https://github.com/fluidd-core",url:"https://github.com/fluidd-core/fluidd",description:"",language:"Vue",stars:1875,forks:640,starup:1},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25676,forks:3111,starup:21},{title:`wux1an /

      wxapkg`,owner:"wux1an",name:"wxapkg",avatar:"https://avatars.githubusercontent.com/u/87492350?s=40&v=4",path:"/wux1an/wxapkg",ourl:"https://github.com/wux1an",url:"https://github.com/wux1an/wxapkg",description:"",language:"Vue",stars:4530,forks:944,starup:3},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41625,forks:5674,starup:7},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:320,forks:373,starup:0},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22819,forks:1676,starup:12},{title:`vuejs /

      docs`,owner:"vuejs",name:"docs",avatar:"https://avatars.githubusercontent.com/u/499550?s=40&v=4",path:"/vuejs/docs",ourl:"https://github.com/vuejs",url:"https://github.com/vuejs/docs",description:"",language:"Vue",stars:3245,forks:5064,starup:0},{title:`hslr-s /

      sun-panel`,owner:"hslr-s",name:"sun-panel",avatar:"https://avatars.githubusercontent.com/u/38825747?s=40&v=4",path:"/hslr-s/sun-panel",ourl:"https://github.com/hslr-s",url:"https://github.com/hslr-s/sun-panel",description:"",language:"Vue",stars:5473,forks:635,starup:6},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3569,forks:1076,starup:2},{title:`tiny-craft /

      tiny-rdm`,owner:"tiny-craft",name:"tiny-rdm",avatar:"https://avatars.githubusercontent.com/u/137850705?s=40&v=4",path:"/tiny-craft/tiny-rdm",ourl:"https://github.com/tiny-craft",url:"https://github.com/tiny-craft/tiny-rdm",description:"",language:"Vue",stars:13198,forks:672,starup:0},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27317,forks:1999,starup:10},{title:`AutomaApp /

      automa`,owner:"AutomaApp",name:"automa",avatar:"https://avatars.githubusercontent.com/u/22908993?s=40&v=4",path:"/AutomaApp/automa",ourl:"https://github.com/AutomaApp",url:"https://github.com/AutomaApp/automa",description:"",language:"Vue",stars:21747,forks:2331,starup:4},{title:`DavidHDev /

      vue-bits`,owner:"DavidHDev",name:"vue-bits",avatar:"https://avatars.githubusercontent.com/u/48634587?s=40&v=4",path:"/DavidHDev/vue-bits",ourl:"https://github.com/DavidHDev",url:"https://github.com/DavidHDev/vue-bits",description:"",language:"Vue",stars:4749,forks:192,starup:3}],"Vue-weekly":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:501,forks:84133,starup:10},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27317,forks:1999,starup:71},{title:`fluidd-core /

      fluidd`,owner:"fluidd-core",name:"fluidd",avatar:"https://avatars.githubusercontent.com/u/85504?s=40&v=4",path:"/fluidd-core/fluidd",ourl:"https://github.com/fluidd-core",url:"https://github.com/fluidd-core/fluidd",description:"",language:"Vue",stars:1875,forks:640,starup:8},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41625,forks:5674,starup:105},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:320,forks:373,starup:3},{title:`mainsail-crew /

      mainsail`,owner:"mainsail-crew",name:"mainsail",avatar:"https://avatars.githubusercontent.com/u/8167632?s=40&v=4",path:"/mainsail-crew/mainsail",ourl:"https://github.com/mainsail-crew",url:"https://github.com/mainsail-crew/mainsail",description:"",language:"Vue",stars:2272,forks:643,starup:4},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3569,forks:1076,starup:12},{title:`ruxailab /

      RUXAILAB`,owner:"ruxailab",name:"RUXAILAB",avatar:"https://avatars.githubusercontent.com/u/43211581?s=40&v=4",path:"/ruxailab/RUXAILAB",ourl:"https://github.com/ruxailab",url:"https://github.com/ruxailab/RUXAILAB",description:"",language:"Vue",stars:205,forks:437,starup:3},{title:`iview /

      iview`,owner:"iview",name:"iview",avatar:"https://avatars.githubusercontent.com/u/5370542?s=40&v=4",path:"/iview/iview",ourl:"https://github.com/iview",url:"https://github.com/iview/iview",description:"",language:"Vue",stars:23727,forks:4027,starup:5},{title:`nextcloud-libraries /

      nextcloud-vue`,owner:"nextcloud-libraries",name:"nextcloud-vue",avatar:"https://avatars.githubusercontent.com/u/1855448?s=40&v=4",path:"/nextcloud-libraries/nextcloud-vue",ourl:"https://github.com/nextcloud-libraries",url:"https://github.com/nextcloud-libraries/nextcloud-vue",description:"",language:"Vue",stars:245,forks:117,starup:1},{title:`wux1an /

      wxapkg`,owner:"wux1an",name:"wxapkg",avatar:"https://avatars.githubusercontent.com/u/87492350?s=40&v=4",path:"/wux1an/wxapkg",ourl:"https://github.com/wux1an",url:"https://github.com/wux1an/wxapkg",description:"",language:"Vue",stars:4530,forks:944,starup:31},{title:`primefaces /

      primevue`,owner:"primefaces",name:"primevue",avatar:"https://avatars.githubusercontent.com/u/32294991?s=40&v=4",path:"/primefaces/primevue",ourl:"https://github.com/primefaces",url:"https://github.com/primefaces/primevue",description:"",language:"Vue",stars:14444,forks:1793,starup:5},{title:`MoeKoeMusic /

      MoeKoeMusic`,owner:"MoeKoeMusic",name:"MoeKoeMusic",avatar:"https://avatars.githubusercontent.com/u/32321958?s=40&v=4",path:"/MoeKoeMusic/MoeKoeMusic",ourl:"https://github.com/MoeKoeMusic",url:"https://github.com/MoeKoeMusic/MoeKoeMusic",description:"",language:"Vue",stars:7498,forks:481,starup:58},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2899,forks:545,starup:14},{title:`ElemeFE /

      element`,owner:"ElemeFE",name:"element",avatar:"https://avatars.githubusercontent.com/u/10095631?s=40&v=4",path:"/ElemeFE/element",ourl:"https://github.com/ElemeFE",url:"https://github.com/ElemeFE/element",description:"",language:"Vue",stars:53933,forks:14311,starup:4},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21761,forks:3880,starup:10},{title:`WGDashboard /

      WGDashboard`,owner:"WGDashboard",name:"WGDashboard",avatar:"https://avatars.githubusercontent.com/u/25237201?s=40&v=4",path:"/WGDashboard/WGDashboard",ourl:"https://github.com/WGDashboard",url:"https://github.com/WGDashboard/WGDashboard",description:"",language:"Vue",stars:3825,forks:495,starup:8},{title:`Tencent /

      tdesign-miniprogram`,owner:"Tencent",name:"tdesign-miniprogram",avatar:"https://avatars.githubusercontent.com/u/7017290?s=40&v=4",path:"/Tencent/tdesign-miniprogram",ourl:"https://github.com/Tencent",url:"https://github.com/Tencent/tdesign-miniprogram",description:"",language:"Vue",stars:1824,forks:352,starup:5},{title:`vuejs /

      docs`,owner:"vuejs",name:"docs",avatar:"https://avatars.githubusercontent.com/u/499550?s=40&v=4",path:"/vuejs/docs",ourl:"https://github.com/vuejs",url:"https://github.com/vuejs/docs",description:"",language:"Vue",stars:3245,forks:5064,starup:1},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4088,forks:630,starup:38},{title:`chaitin /

      xray`,owner:"chaitin",name:"xray",avatar:"https://avatars.githubusercontent.com/u/4939404?s=40&v=4",path:"/chaitin/xray",ourl:"https://github.com/chaitin",url:"https://github.com/chaitin/xray",description:"",language:"Vue",stars:11828,forks:1872,starup:20},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25676,forks:3111,starup:116},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3514,forks:141,starup:25}],"Vue-monthly":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:501,forks:84133,starup:18},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22819,forks:1676,starup:304},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25676,forks:3111,starup:498},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4088,forks:630,starup:126},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27317,forks:1999,starup:266},{title:`mainsail-crew /

      mainsail`,owner:"mainsail-crew",name:"mainsail",avatar:"https://avatars.githubusercontent.com/u/8167632?s=40&v=4",path:"/mainsail-crew/mainsail",ourl:"https://github.com/mainsail-crew",url:"https://github.com/mainsail-crew/mainsail",description:"",language:"Vue",stars:2272,forks:643,starup:21},{title:`ruxailab /

      RUXAILAB`,owner:"ruxailab",name:"RUXAILAB",avatar:"https://avatars.githubusercontent.com/u/43211581?s=40&v=4",path:"/ruxailab/RUXAILAB",ourl:"https://github.com/ruxailab",url:"https://github.com/ruxailab/RUXAILAB",description:"",language:"Vue",stars:205,forks:437,starup:12},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3514,forks:141,starup:129},{title:`leejet /

      sdcpp-webui`,owner:"leejet",name:"sdcpp-webui",avatar:"https://avatars.githubusercontent.com/u/31925346?s=40&v=4",path:"/leejet/sdcpp-webui",ourl:"https://github.com/leejet",url:"https://github.com/leejet/sdcpp-webui",description:"",language:"Vue",stars:26,forks:26,starup:5},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21761,forks:3880,starup:55},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:320,forks:373,starup:4},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2899,forks:545,starup:55},{title:`fluidd-core /

      fluidd`,owner:"fluidd-core",name:"fluidd",avatar:"https://avatars.githubusercontent.com/u/85504?s=40&v=4",path:"/fluidd-core/fluidd",ourl:"https://github.com/fluidd-core",url:"https://github.com/fluidd-core/fluidd",description:"",language:"Vue",stars:1875,forks:640,starup:25},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14501,forks:2214,starup:30},{title:`DependencyTrack /

      frontend`,owner:"DependencyTrack",name:"frontend",avatar:"https://avatars.githubusercontent.com/u/5693141?s=40&v=4",path:"/DependencyTrack/frontend",ourl:"https://github.com/DependencyTrack",url:"https://github.com/DependencyTrack/frontend",description:"",language:"Vue",stars:192,forks:291,starup:6},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3569,forks:1076,starup:56},{title:`Tencent /

      tdesign-miniprogram`,owner:"Tencent",name:"tdesign-miniprogram",avatar:"https://avatars.githubusercontent.com/u/7017290?s=40&v=4",path:"/Tencent/tdesign-miniprogram",ourl:"https://github.com/Tencent",url:"https://github.com/Tencent/tdesign-miniprogram",description:"",language:"Vue",stars:1824,forks:352,starup:20},{title:`AutomaApp /

      automa`,owner:"AutomaApp",name:"automa",avatar:"https://avatars.githubusercontent.com/u/22908993?s=40&v=4",path:"/AutomaApp/automa",ourl:"https://github.com/AutomaApp",url:"https://github.com/AutomaApp/automa",description:"",language:"Vue",stars:21747,forks:2331,starup:68},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2313,forks:559,starup:117},{title:`WGDashboard /

      WGDashboard`,owner:"WGDashboard",name:"WGDashboard",avatar:"https://avatars.githubusercontent.com/u/25237201?s=40&v=4",path:"/WGDashboard/WGDashboard",ourl:"https://github.com/WGDashboard",url:"https://github.com/WGDashboard/WGDashboard",description:"",language:"Vue",stars:3825,forks:495,starup:38},{title:`hslr-s /

      sun-panel`,owner:"hslr-s",name:"sun-panel",avatar:"https://avatars.githubusercontent.com/u/38825747?s=40&v=4",path:"/hslr-s/sun-panel",ourl:"https://github.com/hslr-s",url:"https://github.com/hslr-s/sun-panel",description:"",language:"Vue",stars:5473,forks:635,starup:87}]},mt=T({__name:"index",setup(k){const{view:s,dateRange:o,language:r,color:i}=W(),l=Q(()=>v(Z[`${r.value}-${o.value}`]));A("color",i),A("data",l);function v(u){return u.sort((a,n)=>n.starup-a.starup)}return(u,a)=>{const n=H,g=R,m=G,d=P,t=F,e=K,w=O,y=q,J=X;return c(),j("div",null,[b(d,null,{default:x(()=>[b(n,{modelValue:h(o),"onUpdate:modelValue":a[0]||(a[0]=p=>S(o)?o.value=p:null)},null,8,["modelValue"]),b(g,{modelValue:h(r),"onUpdate:modelValue":a[1]||(a[1]=p=>S(r)?r.value=p:null)},null,8,["modelValue"]),b(m,{modelValue:h(s),"onUpdate:modelValue":a[2]||(a[2]=p=>S(s)?s.value=p:null),"show-starup":!0},null,8,["modelValue"])]),_:1}),b(U,{name:"fade-top",mode:"out-in"},{default:x(()=>[h(s)==="list"?(c(),f(e,{key:0},{icons:x(({repo:p})=>[b(t,{title:"starup",icon:"i-ph:star-half-bold",text:p.starup,"text-red":""},null,8,["text"])]),_:1})):h(s)==="table"?(c(),f(w,{key:1,"has-starup":""})):h(s)==="chart"?(c(),f(y,{key:2})):(c(),f(J,{key:3,data:h(l)},null,8,["data"]))]),_:1})])}}});export{mt as default};
