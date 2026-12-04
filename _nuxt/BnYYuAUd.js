import R from"./BdXwUlcx.js";import B from"./CuyKjPxt.js";import E from"./CAioMzRo.js";import I from"./BBb8v3cF.js";import z from"./BHUu0R1l.js";import H from"./BdAGnKjo.js";import W from"./0n050DwK.js";import{d as _}from"./KQwPfV-1.js";import{s as P,a as C,b as D,u as j,i as G,c as K}from"./_2h3Y3AV.js";import{i as x,p as O,a5 as J,D as c,f as A,w as L,S as q,h as b,a6 as T,T as M,q as S,U as h,d as f,a as $,H as V}from"./MhNrakR4.js";import"./TVlYK3Kp.js";import"./p2-M2djV.js";import"./DzqNRotf.js";import"./DVHbG6IF.js";import"./DXUxPusI.js";const N=x({__name:"Chart",setup(k){const r=O("data"),o=[{name:"stars",color:"rgb(159 ,224 ,128"},{name:"forks",color:"rgb(249 ,200 ,88"},{name:"starup",color:"rgb(238 ,102 ,102"}].map(P),s=C("趋势仓库总指标排行榜",o);function u(i){const a=_(i);a.sort((t,e)=>{const y=t.starup+t.stars+t.forks,w=e.starup+e.stars+e.forks;return y-w});const[n,g,m,d]=a.reduce((t,e)=>(t[0].push(e.stars),t[1].push(e.forks),t[2].push(e.starup),t[3].push(`${e.owner}/${e.name}`),t),[[],[],[],[]]);s.value.yAxis.data=d,s.value.series[0].data=n,s.value.series[1].data=g,s.value.series[2].data=m}const{domRef:l}=D(s,j);J(r,()=>{u(r.value)},{deep:!0,immediate:!0});const v=`${100+r.value.length*40}px`;return(i,a)=>(c(),A("div",{ref_key:"chartRef",ref:l,style:L({height:v})},null,4))}}),U=Object.assign(N,{__name:"TrendChart"}),Y=x({__name:"StarupChart",props:{data:{}},setup(k){const r=k,{data:o}=q(r),u=C("Star飙升榜",[{name:"starup",type:"bar",showBackground:!0,barWidth:20,label:{color:"#fff",show:!0},emphasis:{focus:"series"}}]),{domRef:l}=D(u,j);function v(a){const n=_(a);n.sort((t,e)=>t.starup-e.starup);const g=["rgb(159 ,224 ,128","rgb(249 ,200 ,88","rgb(238 ,102 ,102","rgb(129 ,140 ,248","rgba(156,107,211","rgba(248,195,248","rgba(100,255,249","rgba(244 ,114 ,182","rgba(255, 70 ,21","rgba(72 ,144 ,255"],m=[],d=n.map((t,e)=>(m.push(`${t.owner}/${t.name}`),{value:t.starup,name:`${t.owner}/${t.name}`,itemStyle:G(g[e%g.length])}));u.value.series[0].data=d,u.value.yAxis.data=m}J(o,()=>{v(o.value)},{deep:!0,immediate:!0});const i=`${100+o.value.length*40}px`;return(a,n)=>(c(),A("div",{ref_key:"chartRef",ref:l,style:L({height:i})},null,4))}}),Z=Object.assign(Y,{__name:"TrendStarupChart"}),Q={"JavaScript-daily":[{title:`addyosmani /

      agent-skills`,owner:"addyosmani",name:"agent-skills",avatar:"https://avatars.githubusercontent.com/u/110953?s=40&v=4",path:"/addyosmani/agent-skills",ourl:"https://github.com/addyosmani",url:"https://github.com/addyosmani/agent-skills",description:"",language:"JavaScript",stars:122563,forks:12750,starup:257},{title:`michael-denyer /

      pstack-claude`,owner:"michael-denyer",name:"pstack-claude",avatar:"https://avatars.githubusercontent.com/u/97485362?s=40&v=4",path:"/michael-denyer/pstack-claude",ourl:"https://github.com/michael-denyer",url:"https://github.com/michael-denyer/pstack-claude",description:"",language:"JavaScript",stars:5226,forks:505,starup:54},{title:`poteto /

      hiring-without-whiteboards`,owner:"poteto",name:"hiring-without-whiteboards",avatar:"https://avatars.githubusercontent.com/u/1390709?s=40&v=4",path:"/poteto/hiring-without-whiteboards",ourl:"https://github.com/poteto",url:"https://github.com/poteto/hiring-without-whiteboards",description:"",language:"JavaScript",stars:53868,forks:4010,starup:30},{title:`remoteintech /

      remote-jobs`,owner:"remoteintech",name:"remote-jobs",avatar:"https://avatars.githubusercontent.com/u/52214?s=40&v=4",path:"/remoteintech/remote-jobs",ourl:"https://github.com/remoteintech",url:"https://github.com/remoteintech/remote-jobs",description:"",language:"JavaScript",stars:41353,forks:3986,starup:30},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:103242,forks:7048,starup:441},{title:`affaan-m /

      ECC`,owner:"affaan-m",name:"ECC",avatar:"https://avatars.githubusercontent.com/u/124439313?s=40&v=4",path:"/affaan-m/ECC",ourl:"https://github.com/affaan-m",url:"https://github.com/affaan-m/ECC",description:"",language:"JavaScript",stars:316295,forks:46329,starup:659},{title:`phaserjs /

      phaser`,owner:"phaserjs",name:"phaser",avatar:"https://avatars.githubusercontent.com/u/164476?s=40&v=4",path:"/phaserjs/phaser",ourl:"https://github.com/phaserjs",url:"https://github.com/phaserjs/phaser",description:"",language:"JavaScript",stars:40946,forks:7215,starup:43},{title:`Parcha-ai /

      agentrun`,owner:"Parcha-ai",name:"agentrun",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/Parcha-ai/agentrun",ourl:"https://github.com/Parcha-ai",url:"https://github.com/Parcha-ai/agentrun",description:"",language:"JavaScript",stars:1359,forks:116,starup:27}],"JavaScript-weekly":[{title:`WhiskeySockets /

      Baileys`,owner:"WhiskeySockets",name:"Baileys",avatar:"https://avatars.githubusercontent.com/u/8328864?s=40&v=4",path:"/WhiskeySockets/Baileys",ourl:"https://github.com/WhiskeySockets",url:"https://github.com/WhiskeySockets/Baileys",description:"",language:"JavaScript",stars:11840,forks:3580,starup:96},{title:`chartjs /

      Chart.js`,owner:"chartjs",name:"Chart.js",avatar:"https://avatars.githubusercontent.com/u/6757853?s=40&v=4",path:"/chartjs/Chart.js",ourl:"https://github.com/chartjs",url:"https://github.com/chartjs/Chart.js",description:"",language:"JavaScript",stars:67859,forks:11977,starup:46},{title:`elviscjn-cjn /

      antigravity-context-viewer`,owner:"elviscjn-cjn",name:"antigravity-context-viewer",avatar:"https://avatars.githubusercontent.com/u/222974762?s=40&v=4",path:"/elviscjn-cjn/antigravity-context-viewer",ourl:"https://github.com/elviscjn-cjn",url:"https://github.com/elviscjn-cjn/antigravity-context-viewer",description:"",language:"JavaScript",stars:2509,forks:177,starup:980},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:120265,forks:37151,starup:793},{title:`greensock /

      GSAP`,owner:"greensock",name:"GSAP",avatar:"https://avatars.githubusercontent.com/u/2389714?s=40&v=4",path:"/greensock/GSAP",ourl:"https://github.com/greensock",url:"https://github.com/greensock/GSAP",description:"",language:"JavaScript",stars:31797,forks:2525,starup:456},{title:`DietrichGebert /

      ponytail`,owner:"DietrichGebert",name:"ponytail",avatar:"https://avatars.githubusercontent.com/u/137048761?s=40&v=4",path:"/DietrichGebert/ponytail",ourl:"https://github.com/DietrichGebert",url:"https://github.com/DietrichGebert/ponytail",description:"",language:"JavaScript",stars:204625,forks:11762,starup:5118},{title:`sandeco /

      reversa`,owner:"sandeco",name:"reversa",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/sandeco/reversa",ourl:"https://github.com/sandeco",url:"https://github.com/sandeco/reversa",description:"",language:"JavaScript",stars:2210,forks:527,starup:158},{title:`webpack /

      webpack`,owner:"webpack",name:"webpack",avatar:"https://avatars.githubusercontent.com/u/1365881?s=40&v=4",path:"/webpack/webpack",ourl:"https://github.com/webpack",url:"https://github.com/webpack/webpack",description:"",language:"JavaScript",stars:66032,forks:9672,starup:41},{title:`prettier /

      prettier`,owner:"prettier",name:"prettier",avatar:"https://avatars.githubusercontent.com/u/172584?s=40&v=4",path:"/prettier/prettier",ourl:"https://github.com/prettier",url:"https://github.com/prettier/prettier",description:"",language:"JavaScript",stars:52493,forks:5067,starup:52}],"JavaScript-monthly":[{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:64279,forks:9505,starup:6085},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:120265,forks:37151,starup:2829},{title:`Ebony-Vinyl /

      dsh-our-free-model`,owner:"Ebony-Vinyl",name:"dsh-our-free-model",avatar:"https://avatars.githubusercontent.com/u/318131693?s=40&v=4",path:"/Ebony-Vinyl/dsh-our-free-model",ourl:"https://github.com/Ebony-Vinyl",url:"https://github.com/Ebony-Vinyl/dsh-our-free-model",description:"",language:"JavaScript",stars:94068,forks:2676,starup:37714},{title:`vercel-labs /

      agent-skills`,owner:"vercel-labs",name:"agent-skills",avatar:"https://avatars.githubusercontent.com/u/66901228?s=40&v=4",path:"/vercel-labs/agent-skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/agent-skills",description:"",language:"JavaScript",stars:35442,forks:3096,starup:2036},{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:8552,forks:1151,starup:841},{title:`louislam /

      uptime-kuma`,owner:"louislam",name:"uptime-kuma",avatar:"https://avatars.githubusercontent.com/u/1336778?s=40&v=4",path:"/louislam/uptime-kuma",ourl:"https://github.com/louislam",url:"https://github.com/louislam/uptime-kuma",description:"",language:"JavaScript",stars:95196,forks:8909,starup:2160},{title:`cth9191 /

      animate`,owner:"cth9191",name:"animate",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/cth9191/animate",ourl:"https://github.com/cth9191",url:"https://github.com/cth9191/animate",description:"",language:"JavaScript",stars:2757,forks:332,starup:1267},{title:`zarazhangrui /

      frontend-slides`,owner:"zarazhangrui",name:"frontend-slides",avatar:"https://avatars.githubusercontent.com/u/153693696?s=40&v=4",path:"/zarazhangrui/frontend-slides",ourl:"https://github.com/zarazhangrui",url:"https://github.com/zarazhangrui/frontend-slides",description:"",language:"JavaScript",stars:33746,forks:2557,starup:1983},{title:`DeanChensj /

      jiangshan-map`,owner:"DeanChensj",name:"jiangshan-map",avatar:"https://avatars.githubusercontent.com/u/9414763?s=40&v=4",path:"/DeanChensj/jiangshan-map",ourl:"https://github.com/DeanChensj",url:"https://github.com/DeanChensj/jiangshan-map",description:"",language:"JavaScript",stars:9979,forks:1227,starup:6023},{title:`Leonxlnx /

      taste-skill`,owner:"Leonxlnx",name:"taste-skill",avatar:"https://avatars.githubusercontent.com/u/219127460?s=40&v=4",path:"/Leonxlnx/taste-skill",ourl:"https://github.com/Leonxlnx",url:"https://github.com/Leonxlnx/taste-skill",description:"",language:"JavaScript",stars:125474,forks:8494,starup:16271},{title:`Anil-matcha /

      Open-Generative-AI`,owner:"Anil-matcha",name:"Open-Generative-AI",avatar:"https://avatars.githubusercontent.com/u/4326215?s=40&v=4",path:"/Anil-matcha/Open-Generative-AI",ourl:"https://github.com/Anil-matcha",url:"https://github.com/Anil-matcha/Open-Generative-AI",description:"",language:"JavaScript",stars:37621,forks:7215,starup:5542},{title:`citrolabs /

      ego-lite`,owner:"citrolabs",name:"ego-lite",avatar:"https://avatars.githubusercontent.com/u/22140958?s=40&v=4",path:"/citrolabs/ego-lite",ourl:"https://github.com/citrolabs",url:"https://github.com/citrolabs/ego-lite",description:"",language:"JavaScript",stars:26251,forks:1478,starup:4749}],"TypeScript-daily":[{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/173032156?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:16799,forks:1155,starup:222},{title:`Infisical /

      infisical`,owner:"Infisical",name:"infisical",avatar:"https://avatars.githubusercontent.com/u/62331820?s=40&v=4",path:"/Infisical/infisical",ourl:"https://github.com/Infisical",url:"https://github.com/Infisical/infisical",description:"",language:"TypeScript",stars:31130,forks:2525,starup:102},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:21531,forks:2586,starup:279},{title:`ChromeDevTools /

      chrome-devtools-mcp`,owner:"ChromeDevTools",name:"chrome-devtools-mcp",avatar:"https://avatars.githubusercontent.com/u/399150?s=40&v=4",path:"/ChromeDevTools/chrome-devtools-mcp",ourl:"https://github.com/ChromeDevTools",url:"https://github.com/ChromeDevTools/chrome-devtools-mcp",description:"",language:"TypeScript",stars:60469,forks:4862,starup:156},{title:`TauricResearch /

      TradingAgents`,owner:"TauricResearch",name:"TradingAgents",avatar:"https://avatars.githubusercontent.com/u/48253104?s=40&v=4",path:"/TauricResearch/TradingAgents",ourl:"https://github.com/TauricResearch",url:"https://github.com/TauricResearch/TradingAgents",description:"",language:"TypeScript",stars:124788,forks:23853,starup:212},{title:`CopilotKit /

      CopilotKit`,owner:"CopilotKit",name:"CopilotKit",avatar:"https://avatars.githubusercontent.com/u/86957?s=40&v=4",path:"/CopilotKit/CopilotKit",ourl:"https://github.com/CopilotKit",url:"https://github.com/CopilotKit/CopilotKit",description:"",language:"TypeScript",stars:39133,forks:4883,starup:22},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:155756,forks:9999,starup:2417},{title:`meta /

      astryx`,owner:"meta",name:"astryx",avatar:"https://avatars.githubusercontent.com/u/2781099?s=40&v=4",path:"/meta/astryx",ourl:"https://github.com/meta",url:"https://github.com/meta/astryx",description:"",language:"TypeScript",stars:34872,forks:2716,starup:269},{title:`margelo /

      nitro-ui`,owner:"margelo",name:"nitro-ui",avatar:"https://avatars.githubusercontent.com/u/15199031?s=40&v=4",path:"/margelo/nitro-ui",ourl:"https://github.com/margelo",url:"https://github.com/margelo/nitro-ui",description:"",language:"TypeScript",stars:1574,forks:52,starup:120},{title:`e2e-inc /

      e2e`,owner:"e2e-inc",name:"e2e",avatar:"https://avatars.githubusercontent.com/u/52801365?s=40&v=4",path:"/e2e-inc/e2e",ourl:"https://github.com/e2e-inc",url:"https://github.com/e2e-inc/e2e",description:"",language:"TypeScript",stars:14749,forks:829,starup:96},{title:`likec4 /

      likec4`,owner:"likec4",name:"likec4",avatar:"https://avatars.githubusercontent.com/u/824903?s=40&v=4",path:"/likec4/likec4",ourl:"https://github.com/likec4",url:"https://github.com/likec4/likec4",description:"",language:"TypeScript",stars:6420,forks:463,starup:112},{title:`flyhero /

      antumi`,owner:"flyhero",name:"antumi",avatar:"https://avatars.githubusercontent.com/u/18030804?s=40&v=4",path:"/flyhero/antumi",ourl:"https://github.com/flyhero",url:"https://github.com/flyhero/antumi",description:"",language:"TypeScript",stars:879,forks:121,starup:190},{title:`hieunc229 /

      mailflare`,owner:"hieunc229",name:"mailflare",avatar:"https://avatars.githubusercontent.com/u/8464869?s=40&v=4",path:"/hieunc229/mailflare",ourl:"https://github.com/hieunc229",url:"https://github.com/hieunc229/mailflare",description:"",language:"TypeScript",stars:8650,forks:1566,starup:108},{title:`Hao0321 /

      Editkin`,owner:"Hao0321",name:"Editkin",avatar:"https://avatars.githubusercontent.com/u/126182090?s=40&v=4",path:"/Hao0321/Editkin",ourl:"https://github.com/Hao0321",url:"https://github.com/Hao0321/Editkin",description:"",language:"TypeScript",stars:661,forks:84,starup:116},{title:`pmndrs /

      react-three-rapier`,owner:"pmndrs",name:"react-three-rapier",avatar:"https://avatars.githubusercontent.com/u/1035169?s=40&v=4",path:"/pmndrs/react-three-rapier",ourl:"https://github.com/pmndrs",url:"https://github.com/pmndrs/react-three-rapier",description:"",language:"TypeScript",stars:1987,forks:156,starup:76},{title:`deepcoldy /

      botmux`,owner:"deepcoldy",name:"botmux",avatar:"https://avatars.githubusercontent.com/u/10922642?s=40&v=4",path:"/deepcoldy/botmux",ourl:"https://github.com/deepcoldy",url:"https://github.com/deepcoldy/botmux",description:"",language:"TypeScript",stars:2309,forks:518,starup:20},{title:`WhiteTowerAI /

      ohmygame`,owner:"WhiteTowerAI",name:"ohmygame",avatar:"https://avatars.githubusercontent.com/u/106546046?s=40&v=4",path:"/WhiteTowerAI/ohmygame",ourl:"https://github.com/WhiteTowerAI",url:"https://github.com/WhiteTowerAI/ohmygame",description:"",language:"TypeScript",stars:5274,forks:609,starup:282}],"TypeScript-weekly":[{title:`google-labs-code /

      stitch-skills`,owner:"google-labs-code",name:"stitch-skills",avatar:"https://avatars.githubusercontent.com/u/43076783?s=40&v=4",path:"/google-labs-code/stitch-skills",ourl:"https://github.com/google-labs-code",url:"https://github.com/google-labs-code/stitch-skills",description:"",language:"TypeScript",stars:16383,forks:1892,starup:2852},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:155756,forks:9999,starup:14192},{title:`toeverything /

      AFFiNE`,owner:"toeverything",name:"AFFiNE",avatar:"https://avatars.githubusercontent.com/u/25152247?s=40&v=4",path:"/toeverything/AFFiNE",ourl:"https://github.com/toeverything",url:"https://github.com/toeverything/AFFiNE",description:"",language:"TypeScript",stars:82328,forks:6221,starup:3284},{title:`yc-software /

      qm`,owner:"yc-software",name:"qm",avatar:"https://avatars.githubusercontent.com/u/5395217?s=40&v=4",path:"/yc-software/qm",ourl:"https://github.com/yc-software",url:"https://github.com/yc-software/qm",description:"",language:"TypeScript",stars:16227,forks:2018,starup:436},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:21531,forks:2586,starup:1666},{title:`n8n-io /

      nod`,owner:"n8n-io",name:"nod",avatar:"https://avatars.githubusercontent.com/u/11021461?s=40&v=4",path:"/n8n-io/nod",ourl:"https://github.com/n8n-io",url:"https://github.com/n8n-io/nod",description:"",language:"TypeScript",stars:6701,forks:959,starup:2652},{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/173032156?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:16799,forks:1155,starup:1168},{title:`hieunc229 /

      mailflare`,owner:"hieunc229",name:"mailflare",avatar:"https://avatars.githubusercontent.com/u/8464869?s=40&v=4",path:"/hieunc229/mailflare",ourl:"https://github.com/hieunc229",url:"https://github.com/hieunc229/mailflare",description:"",language:"TypeScript",stars:8650,forks:1566,starup:841},{title:`danielmiessler /

      LifeOS`,owner:"danielmiessler",name:"LifeOS",avatar:"https://avatars.githubusercontent.com/u/50654?s=40&v=4",path:"/danielmiessler/LifeOS",ourl:"https://github.com/danielmiessler",url:"https://github.com/danielmiessler/LifeOS",description:"",language:"TypeScript",stars:20739,forks:2595,starup:727},{title:`trpc /

      trpc`,owner:"trpc",name:"trpc",avatar:"https://avatars.githubusercontent.com/u/459267?s=40&v=4",path:"/trpc/trpc",ourl:"https://github.com/trpc",url:"https://github.com/trpc/trpc",description:"",language:"TypeScript",stars:41023,forks:1765,starup:171},{title:`WhiteTowerAI /

      ohmygame`,owner:"WhiteTowerAI",name:"ohmygame",avatar:"https://avatars.githubusercontent.com/u/106546046?s=40&v=4",path:"/WhiteTowerAI/ohmygame",ourl:"https://github.com/WhiteTowerAI",url:"https://github.com/WhiteTowerAI/ohmygame",description:"",language:"TypeScript",stars:5274,forks:609,starup:1446},{title:`Marker-Inc-Korea /

      AutoRAG`,owner:"Marker-Inc-Korea",name:"AutoRAG",avatar:"https://avatars.githubusercontent.com/u/28955029?s=40&v=4",path:"/Marker-Inc-Korea/AutoRAG",ourl:"https://github.com/Marker-Inc-Korea",url:"https://github.com/Marker-Inc-Korea/AutoRAG",description:"",language:"TypeScript",stars:6487,forks:563,starup:498},{title:`firecrawl /

      firecrawl`,owner:"firecrawl",name:"firecrawl",avatar:"https://avatars.githubusercontent.com/u/20311743?s=40&v=4",path:"/firecrawl/firecrawl",ourl:"https://github.com/firecrawl",url:"https://github.com/firecrawl/firecrawl",description:"",language:"TypeScript",stars:216697,forks:11609,starup:5624},{title:`fluxerapp /

      fluxer`,owner:"fluxerapp",name:"fluxer",avatar:"https://avatars.githubusercontent.com/u/241303489?s=40&v=4",path:"/fluxerapp/fluxer",ourl:"https://github.com/fluxerapp",url:"https://github.com/fluxerapp/fluxer",description:"",language:"TypeScript",stars:11266,forks:903,starup:259},{title:`opengeos /

      GeoLibre`,owner:"opengeos",name:"GeoLibre",avatar:"https://avatars.githubusercontent.com/u/5016453?s=40&v=4",path:"/opengeos/GeoLibre",ourl:"https://github.com/opengeos",url:"https://github.com/opengeos/GeoLibre",description:"",language:"TypeScript",stars:9214,forks:1054,starup:329},{title:`motiondivision /

      motion`,owner:"motiondivision",name:"motion",avatar:"https://avatars.githubusercontent.com/u/7850794?s=40&v=4",path:"/motiondivision/motion",ourl:"https://github.com/motiondivision",url:"https://github.com/motiondivision/motion",description:"",language:"TypeScript",stars:36074,forks:1675,starup:459},{title:`lucide-icons /

      lucide`,owner:"lucide-icons",name:"lucide",avatar:"https://avatars.githubusercontent.com/u/11825403?s=40&v=4",path:"/lucide-icons/lucide",ourl:"https://github.com/lucide-icons",url:"https://github.com/lucide-icons/lucide",description:"",language:"TypeScript",stars:26274,forks:1760,starup:259},{title:`alexgreensh /

      anidoodle`,owner:"alexgreensh",name:"anidoodle",avatar:"https://avatars.githubusercontent.com/u/210140430?s=40&v=4",path:"/alexgreensh/anidoodle",ourl:"https://github.com/alexgreensh",url:"https://github.com/alexgreensh/anidoodle",description:"",language:"TypeScript",stars:2682,forks:242,starup:590},{title:`TriliumNext /

      Trilium`,owner:"TriliumNext",name:"Trilium",avatar:"https://avatars.githubusercontent.com/u/21236836?s=40&v=4",path:"/TriliumNext/Trilium",ourl:"https://github.com/TriliumNext",url:"https://github.com/TriliumNext/Trilium",description:"",language:"TypeScript",stars:39270,forks:2663,starup:203},{title:`cypress-io /

      cypress`,owner:"cypress-io",name:"cypress",avatar:"https://avatars.githubusercontent.com/u/1268976?s=40&v=4",path:"/cypress-io/cypress",ourl:"https://github.com/cypress-io",url:"https://github.com/cypress-io/cypress",description:"",language:"TypeScript",stars:51073,forks:3597,starup:50}],"TypeScript-monthly":[{title:`backnotprop /

      plannotator`,owner:"backnotprop",name:"plannotator",avatar:"https://avatars.githubusercontent.com/u/7244317?s=40&v=4",path:"/backnotprop/plannotator",ourl:"https://github.com/backnotprop",url:"https://github.com/backnotprop/plannotator",description:"",language:"TypeScript",stars:16460,forks:1384,starup:6555},{title:`google-labs-code /

      stitch-skills`,owner:"google-labs-code",name:"stitch-skills",avatar:"https://avatars.githubusercontent.com/u/43076783?s=40&v=4",path:"/google-labs-code/stitch-skills",ourl:"https://github.com/google-labs-code",url:"https://github.com/google-labs-code/stitch-skills",description:"",language:"TypeScript",stars:16383,forks:1892,starup:7398},{title:`milind-soni /

      OpenMausBot`,owner:"milind-soni",name:"OpenMausBot",avatar:"https://avatars.githubusercontent.com/u/46266943?s=40&v=4",path:"/milind-soni/OpenMausBot",ourl:"https://github.com/milind-soni",url:"https://github.com/milind-soni/OpenMausBot",description:"",language:"TypeScript",stars:30485,forks:4347,starup:18938},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:89119,forks:15409,starup:45414},{title:`nightly-labs /

      openbot`,owner:"nightly-labs",name:"openbot",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/nightly-labs/openbot",ourl:"https://github.com/nightly-labs",url:"https://github.com/nightly-labs/openbot",description:"",language:"TypeScript",stars:14194,forks:1381,starup:8858},{title:`lobehub /

      lobehub`,owner:"lobehub",name:"lobehub",avatar:"https://avatars.githubusercontent.com/u/28616219?s=40&v=4",path:"/lobehub/lobehub",ourl:"https://github.com/lobehub",url:"https://github.com/lobehub/lobehub",description:"",language:"TypeScript",stars:86430,forks:16393,starup:2883},{title:`firecrawl /

      firecrawl`,owner:"firecrawl",name:"firecrawl",avatar:"https://avatars.githubusercontent.com/u/20311743?s=40&v=4",path:"/firecrawl/firecrawl",ourl:"https://github.com/firecrawl",url:"https://github.com/firecrawl/firecrawl",description:"",language:"TypeScript",stars:216697,forks:11609,starup:19025},{title:`vercel-labs /

      skills`,owner:"vercel-labs",name:"skills",avatar:"https://avatars.githubusercontent.com/u/32676955?s=40&v=4",path:"/vercel-labs/skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/skills",description:"",language:"TypeScript",stars:42312,forks:3771,starup:4388},{title:`tashfeenahmed /

      freellmapi`,owner:"tashfeenahmed",name:"freellmapi",avatar:"https://avatars.githubusercontent.com/u/9307356?s=40&v=4",path:"/tashfeenahmed/freellmapi",ourl:"https://github.com/tashfeenahmed",url:"https://github.com/tashfeenahmed/freellmapi",description:"",language:"TypeScript",stars:62107,forks:9087,starup:15343},{title:`ag-ui-protocol /

      ag-ui`,owner:"ag-ui-protocol",name:"ag-ui",avatar:"https://avatars.githubusercontent.com/u/11162004?s=40&v=4",path:"/ag-ui-protocol/ag-ui",ourl:"https://github.com/ag-ui-protocol",url:"https://github.com/ag-ui-protocol/ag-ui",description:"",language:"TypeScript",stars:22603,forks:2055,starup:5632},{title:`Vincentwei1021 /

      video-shotcraft`,owner:"Vincentwei1021",name:"video-shotcraft",avatar:"https://avatars.githubusercontent.com/u/18239147?s=40&v=4",path:"/Vincentwei1021/video-shotcraft",ourl:"https://github.com/Vincentwei1021",url:"https://github.com/Vincentwei1021/video-shotcraft",description:"",language:"TypeScript",stars:24795,forks:2229,starup:8238},{title:`microsoft /

      playwright`,owner:"microsoft",name:"playwright",avatar:"https://avatars.githubusercontent.com/u/883973?s=40&v=4",path:"/microsoft/playwright",ourl:"https://github.com/microsoft",url:"https://github.com/microsoft/playwright",description:"",language:"TypeScript",stars:101758,forks:7068,starup:2681},{title:`CopilotKit /

      OpenBot`,owner:"CopilotKit",name:"OpenBot",avatar:"https://avatars.githubusercontent.com/u/1574202?s=40&v=4",path:"/CopilotKit/OpenBot",ourl:"https://github.com/CopilotKit",url:"https://github.com/CopilotKit/OpenBot",description:"",language:"TypeScript",stars:14673,forks:1861,starup:4721},{title:`a2ui-project /

      a2ui`,owner:"a2ui-project",name:"a2ui",avatar:"https://avatars.githubusercontent.com/u/8867023?s=40&v=4",path:"/a2ui-project/a2ui",ourl:"https://github.com/a2ui-project",url:"https://github.com/a2ui-project/a2ui",description:"",language:"TypeScript",stars:19317,forks:1540,starup:2393},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:21531,forks:2586,starup:6333},{title:`QwenLM /

      qwen-code`,owner:"QwenLM",name:"qwen-code",avatar:"https://avatars.githubusercontent.com/u/1166785?s=40&v=4",path:"/QwenLM/qwen-code",ourl:"https://github.com/QwenLM",url:"https://github.com/QwenLM/qwen-code",description:"",language:"TypeScript",stars:31118,forks:3604,starup:2308},{title:`garrytan /

      gbrain`,owner:"garrytan",name:"gbrain",avatar:"https://avatars.githubusercontent.com/u/19957?s=40&v=4",path:"/garrytan/gbrain",ourl:"https://github.com/garrytan",url:"https://github.com/garrytan/gbrain",description:"",language:"TypeScript",stars:33883,forks:5075,starup:2472},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:155756,forks:9999,starup:41464},{title:`elie222 /

      rakazo`,owner:"elie222",name:"rakazo",avatar:"https://avatars.githubusercontent.com/u/3090527?s=40&v=4",path:"/elie222/rakazo",ourl:"https://github.com/elie222",url:"https://github.com/elie222/rakazo",description:"",language:"TypeScript",stars:10980,forks:1947,starup:4183},{title:`getpaseo /

      paseo`,owner:"getpaseo",name:"paseo",avatar:"https://avatars.githubusercontent.com/u/711886?s=40&v=4",path:"/getpaseo/paseo",ourl:"https://github.com/getpaseo",url:"https://github.com/getpaseo/paseo",description:"",language:"TypeScript",stars:27080,forks:3325,starup:4234}],"Vue-daily":[{title:`Jelosus2 /

      BD2-L2D-Viewer`,owner:"Jelosus2",name:"BD2-L2D-Viewer",avatar:"https://avatars.githubusercontent.com/u/75176441?s=40&v=4",path:"/Jelosus2/BD2-L2D-Viewer",ourl:"https://github.com/Jelosus2",url:"https://github.com/Jelosus2/BD2-L2D-Viewer",description:"",language:"Vue",stars:648,forks:110,starup:9},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22629,forks:1619,starup:8},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3530,forks:1048,starup:3},{title:`Smaug6739 /

      Alexandrie`,owner:"Smaug6739",name:"Alexandrie",avatar:"https://avatars.githubusercontent.com/u/59796136?s=40&v=4",path:"/Smaug6739/Alexandrie",ourl:"https://github.com/Smaug6739",url:"https://github.com/Smaug6739/Alexandrie",description:"",language:"Vue",stars:3995,forks:302,starup:10},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27143,forks:1979,starup:6},{title:`frappe /

      crm`,owner:"frappe",name:"crm",avatar:"https://avatars.githubusercontent.com/u/30859809?s=40&v=4",path:"/frappe/crm",ourl:"https://github.com/frappe",url:"https://github.com/frappe/crm",description:"",language:"Vue",stars:4075,forks:1658,starup:4},{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:485,forks:78761,starup:0},{title:`AutomaApp /

      automa`,owner:"AutomaApp",name:"automa",avatar:"https://avatars.githubusercontent.com/u/22908993?s=40&v=4",path:"/AutomaApp/automa",ourl:"https://github.com/AutomaApp",url:"https://github.com/AutomaApp/automa",description:"",language:"Vue",stars:21738,forks:2338,starup:3},{title:`Daymychen /

      art-design-pro`,owner:"Daymychen",name:"art-design-pro",avatar:"https://avatars.githubusercontent.com/u/29684587?s=40&v=4",path:"/Daymychen/art-design-pro",ourl:"https://github.com/Daymychen",url:"https://github.com/Daymychen/art-design-pro",description:"",language:"Vue",stars:6047,forks:1131,starup:2},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25326,forks:3069,starup:12},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3421,forks:131,starup:4},{title:`hslr-s /

      sun-panel`,owner:"hslr-s",name:"sun-panel",avatar:"https://avatars.githubusercontent.com/u/38825747?s=40&v=4",path:"/hslr-s/sun-panel",ourl:"https://github.com/hslr-s",url:"https://github.com/hslr-s/sun-panel",description:"",language:"Vue",stars:5429,forks:625,starup:1},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21740,forks:3883,starup:4}],"Vue-weekly":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:485,forks:78761,starup:2},{title:`Jelosus2 /

      BD2-L2D-Viewer`,owner:"Jelosus2",name:"BD2-L2D-Viewer",avatar:"https://avatars.githubusercontent.com/u/75176441?s=40&v=4",path:"/Jelosus2/BD2-L2D-Viewer",ourl:"https://github.com/Jelosus2",url:"https://github.com/Jelosus2/BD2-L2D-Viewer",description:"",language:"Vue",stars:648,forks:110,starup:30},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3530,forks:1048,starup:11},{title:`frappe /

      crm`,owner:"frappe",name:"crm",avatar:"https://avatars.githubusercontent.com/u/30859809?s=40&v=4",path:"/frappe/crm",ourl:"https://github.com/frappe",url:"https://github.com/frappe/crm",description:"",language:"Vue",stars:4075,forks:1658,starup:36},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27143,forks:1979,starup:68},{title:`1sdv /

      TripStar`,owner:"1sdv",name:"TripStar",avatar:"https://avatars.githubusercontent.com/u/89129330?s=40&v=4",path:"/1sdv/TripStar",ourl:"https://github.com/1sdv",url:"https://github.com/1sdv/TripStar",description:"",language:"Vue",stars:2618,forks:311,starup:34},{title:`kodadot /

      nft-gallery`,owner:"kodadot",name:"nft-gallery",avatar:"https://avatars.githubusercontent.com/u/22471030?s=40&v=4",path:"/kodadot/nft-gallery",ourl:"https://github.com/kodadot",url:"https://github.com/kodadot/nft-gallery",description:"",language:"Vue",stars:687,forks:357,starup:0},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25326,forks:3069,starup:123},{title:`hslr-s /

      sun-panel`,owner:"hslr-s",name:"sun-panel",avatar:"https://avatars.githubusercontent.com/u/38825747?s=40&v=4",path:"/hslr-s/sun-panel",ourl:"https://github.com/hslr-s",url:"https://github.com/hslr-s/sun-panel",description:"",language:"Vue",stars:5429,forks:625,starup:28},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14517,forks:2224,starup:14},{title:`cfw-guide /

      ios.cfw.guide`,owner:"cfw-guide",name:"ios.cfw.guide",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/cfw-guide/ios.cfw.guide",ourl:"https://github.com/cfw-guide",url:"https://github.com/cfw-guide/ios.cfw.guide",description:"",language:"Vue",stars:789,forks:270,starup:4},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3421,forks:131,starup:35},{title:`ElemeFE /

      element`,owner:"ElemeFE",name:"element",avatar:"https://avatars.githubusercontent.com/u/10095631?s=40&v=4",path:"/ElemeFE/element",ourl:"https://github.com/ElemeFE",url:"https://github.com/ElemeFE/element",description:"",language:"Vue",stars:53956,forks:14331,starup:4},{title:`zs1083339604 /

      FaceWinUnlock-Tauri`,owner:"zs1083339604",name:"FaceWinUnlock-Tauri",avatar:"https://avatars.githubusercontent.com/u/41194731?s=40&v=4",path:"/zs1083339604/FaceWinUnlock-Tauri",ourl:"https://github.com/zs1083339604",url:"https://github.com/zs1083339604/FaceWinUnlock-Tauri",description:"",language:"Vue",stars:2035,forks:117,starup:4},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2219,forks:547,starup:30},{title:`AutomaApp /

      automa`,owner:"AutomaApp",name:"automa",avatar:"https://avatars.githubusercontent.com/u/22908993?s=40&v=4",path:"/AutomaApp/automa",ourl:"https://github.com/AutomaApp",url:"https://github.com/AutomaApp/automa",description:"",language:"Vue",stars:21738,forks:2338,starup:22},{title:`wux1an /

      wxapkg`,owner:"wux1an",name:"wxapkg",avatar:"https://avatars.githubusercontent.com/u/87492350?s=40&v=4",path:"/wux1an/wxapkg",ourl:"https://github.com/wux1an",url:"https://github.com/wux1an/wxapkg",description:"",language:"Vue",stars:4453,forks:925,starup:23},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:316,forks:369,starup:0},{title:`PanJiaChen /

      vue-element-admin`,owner:"PanJiaChen",name:"vue-element-admin",avatar:"https://avatars.githubusercontent.com/u/8121621?s=40&v=4",path:"/PanJiaChen/vue-element-admin",ourl:"https://github.com/PanJiaChen",url:"https://github.com/PanJiaChen/vue-element-admin",description:"",language:"Vue",stars:90069,forks:30136,starup:11}],"Vue-monthly":[{title:`zyronon /

      TypeWords`,owner:"zyronon",name:"TypeWords",avatar:"https://avatars.githubusercontent.com/u/19986642?s=40&v=4",path:"/zyronon/TypeWords",ourl:"https://github.com/zyronon",url:"https://github.com/zyronon/TypeWords",description:"",language:"Vue",stars:12483,forks:1517,starup:1349},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22629,forks:1619,starup:368},{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:485,forks:78761,starup:10},{title:`hefengxian /

      my-ielts`,owner:"hefengxian",name:"my-ielts",avatar:"https://avatars.githubusercontent.com/u/4338497?s=40&v=4",path:"/hefengxian/my-ielts",ourl:"https://github.com/hefengxian",url:"https://github.com/hefengxian/my-ielts",description:"",language:"Vue",stars:4502,forks:496,starup:484},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41427,forks:5614,starup:375},{title:`Jelosus2 /

      BD2-L2D-Viewer`,owner:"Jelosus2",name:"BD2-L2D-Viewer",avatar:"https://avatars.githubusercontent.com/u/75176441?s=40&v=4",path:"/Jelosus2/BD2-L2D-Viewer",ourl:"https://github.com/Jelosus2",url:"https://github.com/Jelosus2/BD2-L2D-Viewer",description:"",language:"Vue",stars:648,forks:110,starup:85},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2219,forks:547,starup:137},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25326,forks:3069,starup:500},{title:`Daymychen /

      art-design-pro`,owner:"Daymychen",name:"art-design-pro",avatar:"https://avatars.githubusercontent.com/u/29684587?s=40&v=4",path:"/Daymychen/art-design-pro",ourl:"https://github.com/Daymychen",url:"https://github.com/Daymychen/art-design-pro",description:"",language:"Vue",stars:6047,forks:1131,starup:96},{title:`HuLaSpark /

      HuLa`,owner:"HuLaSpark",name:"HuLa",avatar:"https://avatars.githubusercontent.com/u/87641407?s=40&v=4",path:"/HuLaSpark/HuLa",ourl:"https://github.com/HuLaSpark",url:"https://github.com/HuLaSpark/HuLa",description:"",language:"Vue",stars:7894,forks:1080,starup:124},{title:`frappe /

      crm`,owner:"frappe",name:"crm",avatar:"https://avatars.githubusercontent.com/u/30859809?s=40&v=4",path:"/frappe/crm",ourl:"https://github.com/frappe",url:"https://github.com/frappe/crm",description:"",language:"Vue",stars:4075,forks:1658,starup:186},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14517,forks:2224,starup:47},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3530,forks:1048,starup:65},{title:`kodadot /

      nft-gallery`,owner:"kodadot",name:"nft-gallery",avatar:"https://avatars.githubusercontent.com/u/22471030?s=40&v=4",path:"/kodadot/nft-gallery",ourl:"https://github.com/kodadot",url:"https://github.com/kodadot/nft-gallery",description:"",language:"Vue",stars:687,forks:357,starup:2},{title:`wux1an /

      wxapkg`,owner:"wux1an",name:"wxapkg",avatar:"https://avatars.githubusercontent.com/u/87492350?s=40&v=4",path:"/wux1an/wxapkg",ourl:"https://github.com/wux1an",url:"https://github.com/wux1an/wxapkg",description:"",language:"Vue",stars:4453,forks:925,starup:113},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3421,forks:131,starup:108},{title:`freqtrade /

      frequi`,owner:"freqtrade",name:"frequi",avatar:"https://avatars.githubusercontent.com/u/5024695?s=40&v=4",path:"/freqtrade/frequi",ourl:"https://github.com/freqtrade",url:"https://github.com/freqtrade/frequi",description:"",language:"Vue",stars:1135,forks:498,starup:27}]},mt=x({__name:"index",setup(k){const{view:r,dateRange:o,language:s,color:u}=K(),l=$(()=>v(Q[`${s.value}-${o.value}`]));V("color",u),V("data",l);function v(i){return i.sort((a,n)=>n.starup-a.starup)}return(i,a)=>{const n=R,g=B,m=E,d=I,t=z,e=H,y=W,w=U,F=Z;return c(),A("div",null,[b(d,null,{default:T(()=>[b(n,{modelValue:h(o),"onUpdate:modelValue":a[0]||(a[0]=p=>S(o)?o.value=p:null)},null,8,["modelValue"]),b(g,{modelValue:h(s),"onUpdate:modelValue":a[1]||(a[1]=p=>S(s)?s.value=p:null)},null,8,["modelValue"]),b(m,{modelValue:h(r),"onUpdate:modelValue":a[2]||(a[2]=p=>S(r)?r.value=p:null),"show-starup":!0},null,8,["modelValue"])]),_:1}),b(M,{name:"fade-top",mode:"out-in"},{default:T(()=>[h(r)==="list"?(c(),f(e,{key:0},{icons:T(({repo:p})=>[b(t,{title:"starup",icon:"i-ph:star-half-bold",text:p.starup,"text-red":""},null,8,["text"])]),_:1})):h(r)==="table"?(c(),f(y,{key:1,"has-starup":""})):h(r)==="chart"?(c(),f(w,{key:2})):(c(),f(F,{key:3,data:h(l)},null,8,["data"]))]),_:1})])}}});export{mt as default};
