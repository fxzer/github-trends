import L from"./DeubQx70.js";import J from"./CgkMZaYQ.js";import O from"./C3zfBI_T.js";import z from"./CKSsdTj3.js";import P from"./DOQ_BzT9.js";import F from"./Cq8-6mcm.js";import R from"./ChLXNbIo.js";import{d as _}from"./KQwPfV-1.js";import{s as B,a as V,b as D,u as j,i as W,c as G}from"./n1zX3jYP.js";import{i as S,p as U,a5 as I,D as c,f as A,w as H,S as $,h as b,a6 as T,T as E,q as x,U as h,d as k,a as Y,H as C}from"./Bptt1Ko1.js";import"./DhT1m2Mf.js";import"./p2-M2djV.js";import"./YMcxtf9s.js";import"./JQz70vk0.js";import"./C3-xQYD1.js";const Z=S({__name:"Chart",setup(f){const e=U("data"),o=[{name:"stars",color:"rgb(159 ,224 ,128"},{name:"forks",color:"rgb(249 ,200 ,88"},{name:"starup",color:"rgb(238 ,102 ,102"}].map(B),s=V("趋势仓库总指标排行榜",o);function u(i){const a=_(i);a.sort((t,r)=>{const y=t.starup+t.stars+t.forks,w=r.starup+r.stars+r.forks;return y-w});const[n,g,m,d]=a.reduce((t,r)=>(t[0].push(r.stars),t[1].push(r.forks),t[2].push(r.starup),t[3].push(`${r.owner}/${r.name}`),t),[[],[],[],[]]);s.value.yAxis.data=d,s.value.series[0].data=n,s.value.series[1].data=g,s.value.series[2].data=m}const{domRef:l}=D(s,j);I(e,()=>{u(e.value)},{deep:!0,immediate:!0});const v=`${100+e.value.length*40}px`;return(i,a)=>(c(),A("div",{ref_key:"chartRef",ref:l,style:H({height:v})},null,4))}}),q=Object.assign(Z,{__name:"TrendChart"}),Q=S({__name:"StarupChart",props:{data:{}},setup(f){const e=f,{data:o}=$(e),u=V("Star飙升榜",[{name:"starup",type:"bar",showBackground:!0,barWidth:20,label:{color:"#fff",show:!0},emphasis:{focus:"series"}}]),{domRef:l}=D(u,j);function v(a){const n=_(a);n.sort((t,r)=>t.starup-r.starup);const g=["rgb(159 ,224 ,128","rgb(249 ,200 ,88","rgb(238 ,102 ,102","rgb(129 ,140 ,248","rgba(156,107,211","rgba(248,195,248","rgba(100,255,249","rgba(244 ,114 ,182","rgba(255, 70 ,21","rgba(72 ,144 ,255"],m=[],d=n.map((t,r)=>(m.push(`${t.owner}/${t.name}`),{value:t.starup,name:`${t.owner}/${t.name}`,itemStyle:W(g[r%g.length])}));u.value.series[0].data=d,u.value.yAxis.data=m}I(o,()=>{v(o.value)},{deep:!0,immediate:!0});const i=`${100+o.value.length*40}px`;return(a,n)=>(c(),A("div",{ref_key:"chartRef",ref:l,style:H({height:i})},null,4))}}),N=Object.assign(Q,{__name:"TrendStarupChart"}),K={"JavaScript-daily":[{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:36566,forks:2482,starup:469},{title:`cloudflare /

      security-audit-skill`,owner:"cloudflare",name:"security-audit-skill",avatar:"https://avatars.githubusercontent.com/u/9935415?s=40&v=4",path:"/cloudflare/security-audit-skill",ourl:"https://github.com/cloudflare",url:"https://github.com/cloudflare/security-audit-skill",description:"",language:"JavaScript",stars:84976,forks:5847,starup:453},{title:`DietrichGebert /

      ponytail`,owner:"DietrichGebert",name:"ponytail",avatar:"https://avatars.githubusercontent.com/u/137048761?s=40&v=4",path:"/DietrichGebert/ponytail",ourl:"https://github.com/DietrichGebert",url:"https://github.com/DietrichGebert/ponytail",description:"",language:"JavaScript",stars:209218,forks:12185,starup:645},{title:`serhii-londar /

      open-source-mac-os-apps`,owner:"serhii-londar",name:"open-source-mac-os-apps",avatar:"https://avatars.githubusercontent.com/u/15808174?s=40&v=4",path:"/serhii-londar/open-source-mac-os-apps",ourl:"https://github.com/serhii-londar",url:"https://github.com/serhii-londar/open-source-mac-os-apps",description:"",language:"JavaScript",stars:52252,forks:3705,starup:498},{title:`OpenWhispr /

      openwhispr`,owner:"OpenWhispr",name:"openwhispr",avatar:"https://avatars.githubusercontent.com/u/11309189?s=40&v=4",path:"/OpenWhispr/openwhispr",ourl:"https://github.com/OpenWhispr",url:"https://github.com/OpenWhispr/openwhispr",description:"",language:"JavaScript",stars:13103,forks:1746,starup:89},{title:`addyosmani /

      agent-skills`,owner:"addyosmani",name:"agent-skills",avatar:"https://avatars.githubusercontent.com/u/110953?s=40&v=4",path:"/addyosmani/agent-skills",ourl:"https://github.com/addyosmani",url:"https://github.com/addyosmani/agent-skills",description:"",language:"JavaScript",stars:124192,forks:12927,starup:248},{title:`tiagozip /

      cap`,owner:"tiagozip",name:"cap",avatar:"https://avatars.githubusercontent.com/u/70700766?s=40&v=4",path:"/tiagozip/cap",ourl:"https://github.com/tiagozip",url:"https://github.com/tiagozip/cap",description:"",language:"JavaScript",stars:8694,forks:709,starup:10},{title:`citrolabs /

      ego-lite`,owner:"citrolabs",name:"ego-lite",avatar:"https://avatars.githubusercontent.com/u/8353464?s=40&v=4",path:"/citrolabs/ego-lite",ourl:"https://github.com/citrolabs",url:"https://github.com/citrolabs/ego-lite",description:"",language:"JavaScript",stars:27466,forks:1544,starup:230},{title:`projectdiscovery /

      nuclei-templates`,owner:"projectdiscovery",name:"nuclei-templates",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/projectdiscovery/nuclei-templates",ourl:"https://github.com/projectdiscovery",url:"https://github.com/projectdiscovery/nuclei-templates",description:"",language:"JavaScript",stars:13535,forks:3831,starup:9}],"JavaScript-weekly":[{title:`jackwener /

      OpenCLI`,owner:"jackwener",name:"OpenCLI",avatar:"https://avatars.githubusercontent.com/u/30525741?s=40&v=4",path:"/jackwener/OpenCLI",ourl:"https://github.com/jackwener",url:"https://github.com/jackwener/OpenCLI",description:"",language:"JavaScript",stars:33152,forks:3330,starup:1540},{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:36566,forks:2482,starup:1091},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:107875,forks:7484,starup:4584},{title:`prettier /

      prettier`,owner:"prettier",name:"prettier",avatar:"https://avatars.githubusercontent.com/u/172584?s=40&v=4",path:"/prettier/prettier",ourl:"https://github.com/prettier",url:"https://github.com/prettier/prettier",description:"",language:"JavaScript",stars:52806,forks:5122,starup:351},{title:`affaan-m /

      ECC`,owner:"affaan-m",name:"ECC",avatar:"https://avatars.githubusercontent.com/u/124439313?s=40&v=4",path:"/affaan-m/ECC",ourl:"https://github.com/affaan-m",url:"https://github.com/affaan-m/ECC",description:"",language:"JavaScript",stars:321293,forks:47050,starup:5302},{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:65790,forks:9798,starup:1486},{title:`serhii-londar /

      open-source-mac-os-apps`,owner:"serhii-londar",name:"open-source-mac-os-apps",avatar:"https://avatars.githubusercontent.com/u/15808174?s=40&v=4",path:"/serhii-londar/open-source-mac-os-apps",ourl:"https://github.com/serhii-londar",url:"https://github.com/serhii-londar/open-source-mac-os-apps",description:"",language:"JavaScript",stars:52252,forks:3705,starup:602},{title:`eslint /

      eslint`,owner:"eslint",name:"eslint",avatar:"https://avatars.githubusercontent.com/u/38546?s=40&v=4",path:"/eslint/eslint",ourl:"https://github.com/eslint",url:"https://github.com/eslint/eslint",description:"",language:"JavaScript",stars:27717,forks:5231,starup:67},{title:`chartjs /

      Chart.js`,owner:"chartjs",name:"Chart.js",avatar:"https://avatars.githubusercontent.com/u/6757853?s=40&v=4",path:"/chartjs/Chart.js",ourl:"https://github.com/chartjs",url:"https://github.com/chartjs/Chart.js",description:"",language:"JavaScript",stars:67870,forks:11980,starup:37},{title:`projectdiscovery /

      nuclei-templates`,owner:"projectdiscovery",name:"nuclei-templates",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/projectdiscovery/nuclei-templates",ourl:"https://github.com/projectdiscovery",url:"https://github.com/projectdiscovery/nuclei-templates",description:"",language:"JavaScript",stars:13535,forks:3831,starup:60}],"JavaScript-monthly":[{title:`lemomo-ai /

      lemo-opuscar`,owner:"lemomo-ai",name:"lemo-opuscar",avatar:"https://avatars.githubusercontent.com/u/97503247?s=40&v=4",path:"/lemomo-ai/lemo-opuscar",ourl:"https://github.com/lemomo-ai",url:"https://github.com/lemomo-ai/lemo-opuscar",description:"",language:"JavaScript",stars:28404,forks:3779,starup:13554},{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:65790,forks:9798,starup:6235},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:120903,forks:37230,starup:2940},{title:`affaan-m /

      ECC`,owner:"affaan-m",name:"ECC",avatar:"https://avatars.githubusercontent.com/u/124439313?s=40&v=4",path:"/affaan-m/ECC",ourl:"https://github.com/affaan-m",url:"https://github.com/affaan-m/ECC",description:"",language:"JavaScript",stars:321293,forks:47050,starup:21342},{title:`vercel-labs /

      agent-skills`,owner:"vercel-labs",name:"agent-skills",avatar:"https://avatars.githubusercontent.com/u/66901228?s=40&v=4",path:"/vercel-labs/agent-skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/agent-skills",description:"",language:"JavaScript",stars:35820,forks:3135,starup:2037},{title:`zarazhangrui /

      frontend-slides`,owner:"zarazhangrui",name:"frontend-slides",avatar:"https://avatars.githubusercontent.com/u/153693696?s=40&v=4",path:"/zarazhangrui/frontend-slides",ourl:"https://github.com/zarazhangrui",url:"https://github.com/zarazhangrui/frontend-slides",description:"",language:"JavaScript",stars:34321,forks:2597,starup:2187},{title:`jackwener /

      OpenCLI`,owner:"jackwener",name:"OpenCLI",avatar:"https://avatars.githubusercontent.com/u/30525741?s=40&v=4",path:"/jackwener/OpenCLI",ourl:"https://github.com/jackwener",url:"https://github.com/jackwener/OpenCLI",description:"",language:"JavaScript",stars:33152,forks:3330,starup:2177},{title:`louislam /

      uptime-kuma`,owner:"louislam",name:"uptime-kuma",avatar:"https://avatars.githubusercontent.com/u/1336778?s=40&v=4",path:"/louislam/uptime-kuma",ourl:"https://github.com/louislam",url:"https://github.com/louislam/uptime-kuma",description:"",language:"JavaScript",stars:95433,forks:8941,starup:2154},{title:`DeanChensj /

      jiangshan-map`,owner:"DeanChensj",name:"jiangshan-map",avatar:"https://avatars.githubusercontent.com/u/9414763?s=40&v=4",path:"/DeanChensj/jiangshan-map",ourl:"https://github.com/DeanChensj",url:"https://github.com/DeanChensj/jiangshan-map",description:"",language:"JavaScript",stars:10410,forks:1251,starup:5149},{title:`Leonxlnx /

      taste-skill`,owner:"Leonxlnx",name:"taste-skill",avatar:"https://avatars.githubusercontent.com/u/219127460?s=40&v=4",path:"/Leonxlnx/taste-skill",ourl:"https://github.com/Leonxlnx",url:"https://github.com/Leonxlnx/taste-skill",description:"",language:"JavaScript",stars:128295,forks:8719,starup:15544},{title:`greensock /

      GSAP`,owner:"greensock",name:"GSAP",avatar:"https://avatars.githubusercontent.com/u/2389714?s=40&v=4",path:"/greensock/GSAP",ourl:"https://github.com/greensock",url:"https://github.com/greensock/GSAP",description:"",language:"JavaScript",stars:32136,forks:2561,starup:1765},{title:`Anil-matcha /

      Open-Generative-AI`,owner:"Anil-matcha",name:"Open-Generative-AI",avatar:"https://avatars.githubusercontent.com/u/4326215?s=40&v=4",path:"/Anil-matcha/Open-Generative-AI",ourl:"https://github.com/Anil-matcha",url:"https://github.com/Anil-matcha/Open-Generative-AI",description:"",language:"JavaScript",stars:38595,forks:7396,starup:4784},{title:`serhii-londar /

      open-source-mac-os-apps`,owner:"serhii-londar",name:"open-source-mac-os-apps",avatar:"https://avatars.githubusercontent.com/u/15808174?s=40&v=4",path:"/serhii-londar/open-source-mac-os-apps",ourl:"https://github.com/serhii-londar",url:"https://github.com/serhii-londar/open-source-mac-os-apps",description:"",language:"JavaScript",stars:52252,forks:3705,starup:1009},{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:8650,forks:1163,starup:794}],"TypeScript-daily":[{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:92848,forks:14565,starup:673},{title:`MiniMax-AI /

      minimax-code`,owner:"MiniMax-AI",name:"minimax-code",avatar:"https://avatars.githubusercontent.com/u/45447813?s=40&v=4",path:"/MiniMax-AI/minimax-code",ourl:"https://github.com/MiniMax-AI",url:"https://github.com/MiniMax-AI/minimax-code",description:"",language:"TypeScript",stars:3298,forks:474,starup:413},{title:`garrytan /

      gstack`,owner:"garrytan",name:"gstack",avatar:"https://avatars.githubusercontent.com/u/19957?s=40&v=4",path:"/garrytan/gstack",ourl:"https://github.com/garrytan",url:"https://github.com/garrytan/gstack",description:"",language:"TypeScript",stars:143594,forks:21334,starup:290},{title:`genspark-ai /

      genoffice`,owner:"genspark-ai",name:"genoffice",avatar:"https://avatars.githubusercontent.com/u/127435065?s=40&v=4",path:"/genspark-ai/genoffice",ourl:"https://github.com/genspark-ai",url:"https://github.com/genspark-ai/genoffice",description:"",language:"TypeScript",stars:14433,forks:1950,starup:377},{title:`ahmedkhaleel2004 /

      gitdiagram`,owner:"ahmedkhaleel2004",name:"gitdiagram",avatar:"https://avatars.githubusercontent.com/u/111161052?s=40&v=4",path:"/ahmedkhaleel2004/gitdiagram",ourl:"https://github.com/ahmedkhaleel2004",url:"https://github.com/ahmedkhaleel2004/gitdiagram",description:"",language:"TypeScript",stars:19814,forks:1500,starup:101},{title:`anthropics /

      claude-code`,owner:"anthropics",name:"claude-code",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/anthropics/claude-code",ourl:"https://github.com/anthropics",url:"https://github.com/anthropics/claude-code",description:"",language:"TypeScript",stars:158998,forks:25295,starup:186},{title:`ArnasDon /

      wacrm`,owner:"ArnasDon",name:"wacrm",avatar:"https://avatars.githubusercontent.com/u/61235555?s=40&v=4",path:"/ArnasDon/wacrm",ourl:"https://github.com/ArnasDon",url:"https://github.com/ArnasDon/wacrm",description:"",language:"TypeScript",stars:4388,forks:7892,starup:144},{title:`arduino /

      arduino-ide`,owner:"arduino",name:"arduino-ide",avatar:"https://avatars.githubusercontent.com/u/1405703?s=40&v=4",path:"/arduino/arduino-ide",ourl:"https://github.com/arduino",url:"https://github.com/arduino/arduino-ide",description:"",language:"TypeScript",stars:3508,forks:679,starup:20},{title:`vercel-labs /

      json-render`,owner:"vercel-labs",name:"json-render",avatar:"https://avatars.githubusercontent.com/u/366502?s=40&v=4",path:"/vercel-labs/json-render",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/json-render",description:"",language:"TypeScript",stars:20089,forks:1078,starup:54},{title:`AienTech /

      dossier`,owner:"AienTech",name:"dossier",avatar:"https://avatars.githubusercontent.com/u/2676700?s=40&v=4",path:"/AienTech/dossier",ourl:"https://github.com/AienTech",url:"https://github.com/AienTech/dossier",description:"",language:"TypeScript",stars:5876,forks:1190,starup:62},{title:`can1357 /

      oh-my-pi`,owner:"can1357",name:"oh-my-pi",avatar:"https://avatars.githubusercontent.com/u/11807264?s=40&v=4",path:"/can1357/oh-my-pi",ourl:"https://github.com/can1357",url:"https://github.com/can1357/oh-my-pi",description:"",language:"TypeScript",stars:40993,forks:4840,starup:88},{title:`THU-MAIC /

      OpenMAIC`,owner:"THU-MAIC",name:"OpenMAIC",avatar:"https://avatars.githubusercontent.com/u/18752201?s=40&v=4",path:"/THU-MAIC/OpenMAIC",ourl:"https://github.com/THU-MAIC",url:"https://github.com/THU-MAIC/OpenMAIC",description:"",language:"TypeScript",stars:46866,forks:7171,starup:173},{title:`tradingview /

      lightweight-charts`,owner:"tradingview",name:"lightweight-charts",avatar:"https://avatars.githubusercontent.com/u/3112183?s=40&v=4",path:"/tradingview/lightweight-charts",ourl:"https://github.com/tradingview",url:"https://github.com/tradingview/lightweight-charts",description:"",language:"TypeScript",stars:18256,forks:2794,starup:30},{title:`netease-youdao /

      LobsterAI`,owner:"netease-youdao",name:"LobsterAI",avatar:"https://avatars.githubusercontent.com/u/263803556?s=40&v=4",path:"/netease-youdao/LobsterAI",ourl:"https://github.com/netease-youdao",url:"https://github.com/netease-youdao/LobsterAI",description:"",language:"TypeScript",stars:6548,forks:1034,starup:124},{title:`PurpleDoubleD /

      locally-uncensored`,owner:"PurpleDoubleD",name:"locally-uncensored",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/PurpleDoubleD/locally-uncensored",ourl:"https://github.com/PurpleDoubleD",url:"https://github.com/PurpleDoubleD/locally-uncensored",description:"",language:"TypeScript",stars:7963,forks:1119,starup:1036},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:175561,forks:11309,starup:3200},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:96881,forks:16485,starup:1218}],"TypeScript-weekly":[{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/55152006?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:22737,forks:1764,starup:5893},{title:`Infisical /

      infisical`,owner:"Infisical",name:"infisical",avatar:"https://avatars.githubusercontent.com/u/62331820?s=40&v=4",path:"/Infisical/infisical",ourl:"https://github.com/Infisical",url:"https://github.com/Infisical/infisical",description:"",language:"TypeScript",stars:33755,forks:2937,starup:2610},{title:`ArnasDon /

      wacrm`,owner:"ArnasDon",name:"wacrm",avatar:"https://avatars.githubusercontent.com/u/61235555?s=40&v=4",path:"/ArnasDon/wacrm",ourl:"https://github.com/ArnasDon",url:"https://github.com/ArnasDon/wacrm",description:"",language:"TypeScript",stars:4388,forks:7892,starup:1372},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:175561,forks:11309,starup:18651},{title:`PurpleDoubleD /

      locally-uncensored`,owner:"PurpleDoubleD",name:"locally-uncensored",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/PurpleDoubleD/locally-uncensored",ourl:"https://github.com/PurpleDoubleD",url:"https://github.com/PurpleDoubleD/locally-uncensored",description:"",language:"TypeScript",stars:7963,forks:1119,starup:2244},{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:92848,forks:14565,starup:772},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:23309,forks:2753,starup:1756},{title:`laravel /

      rust`,owner:"laravel",name:"rust",avatar:"https://avatars.githubusercontent.com/u/463230?s=40&v=4",path:"/laravel/rust",ourl:"https://github.com/laravel",url:"https://github.com/laravel/rust",description:"",language:"TypeScript",stars:3206,forks:172,starup:945},{title:`ruvnet /

      ruflo`,owner:"ruvnet",name:"ruflo",avatar:"https://avatars.githubusercontent.com/u/2934394?s=40&v=4",path:"/ruvnet/ruflo",ourl:"https://github.com/ruvnet",url:"https://github.com/ruvnet/ruflo",description:"",language:"TypeScript",stars:84115,forks:9908,starup:1285},{title:`ahmedkhaleel2004 /

      gitdiagram`,owner:"ahmedkhaleel2004",name:"gitdiagram",avatar:"https://avatars.githubusercontent.com/u/111161052?s=40&v=4",path:"/ahmedkhaleel2004/gitdiagram",ourl:"https://github.com/ahmedkhaleel2004",url:"https://github.com/ahmedkhaleel2004/gitdiagram",description:"",language:"TypeScript",stars:19814,forks:1500,starup:503},{title:`BytePioneer-AI /

      codex-host`,owner:"BytePioneer-AI",name:"codex-host",avatar:"https://avatars.githubusercontent.com/u/61337845?s=40&v=4",path:"/BytePioneer-AI/codex-host",ourl:"https://github.com/BytePioneer-AI",url:"https://github.com/BytePioneer-AI/codex-host",description:"",language:"TypeScript",stars:4028,forks:409,starup:252},{title:`honojs /

      hono`,owner:"honojs",name:"hono",avatar:"https://avatars.githubusercontent.com/u/10682?s=40&v=4",path:"/honojs/hono",ourl:"https://github.com/honojs",url:"https://github.com/honojs/hono",description:"",language:"TypeScript",stars:33519,forks:1574,starup:261},{title:`fluxerapp /

      fluxer`,owner:"fluxerapp",name:"fluxer",avatar:"https://avatars.githubusercontent.com/u/241303489?s=40&v=4",path:"/fluxerapp/fluxer",ourl:"https://github.com/fluxerapp",url:"https://github.com/fluxerapp/fluxer",description:"",language:"TypeScript",stars:11589,forks:932,starup:323},{title:`twobirdsfly /

      Hentai-Park`,owner:"twobirdsfly",name:"Hentai-Park",avatar:"https://avatars.githubusercontent.com/u/96719161?s=40&v=4",path:"/twobirdsfly/Hentai-Park",ourl:"https://github.com/twobirdsfly",url:"https://github.com/twobirdsfly/Hentai-Park",description:"",language:"TypeScript",stars:8102,forks:826,starup:3968},{title:`THU-MAIC /

      OpenMAIC`,owner:"THU-MAIC",name:"OpenMAIC",avatar:"https://avatars.githubusercontent.com/u/18752201?s=40&v=4",path:"/THU-MAIC/OpenMAIC",ourl:"https://github.com/THU-MAIC",url:"https://github.com/THU-MAIC/OpenMAIC",description:"",language:"TypeScript",stars:46866,forks:7171,starup:1128},{title:`croffasia /

      itsaplan`,owner:"croffasia",name:"itsaplan",avatar:"https://avatars.githubusercontent.com/u/696180?s=40&v=4",path:"/croffasia/itsaplan",ourl:"https://github.com/croffasia",url:"https://github.com/croffasia/itsaplan",description:"",language:"TypeScript",stars:3331,forks:438,starup:457},{title:`tianma-if /

      edgeever`,owner:"tianma-if",name:"edgeever",avatar:"https://avatars.githubusercontent.com/u/5895871?s=40&v=4",path:"/tianma-if/edgeever",ourl:"https://github.com/tianma-if",url:"https://github.com/tianma-if/edgeever",description:"",language:"TypeScript",stars:4251,forks:2235,starup:290}],"TypeScript-monthly":[{title:`google-labs-code /

      stitch-skills`,owner:"google-labs-code",name:"stitch-skills",avatar:"https://avatars.githubusercontent.com/u/43076783?s=40&v=4",path:"/google-labs-code/stitch-skills",ourl:"https://github.com/google-labs-code",url:"https://github.com/google-labs-code/stitch-skills",description:"",language:"TypeScript",stars:17827,forks:1830,starup:9074},{title:`backnotprop /

      plannotator`,owner:"backnotprop",name:"plannotator",avatar:"https://avatars.githubusercontent.com/u/7244317?s=40&v=4",path:"/backnotprop/plannotator",ourl:"https://github.com/backnotprop",url:"https://github.com/backnotprop/plannotator",description:"",language:"TypeScript",stars:17203,forks:1402,starup:7241},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:96881,forks:16485,starup:41066},{title:`arjun988 /

      blender-skills`,owner:"arjun988",name:"blender-skills",avatar:"https://avatars.githubusercontent.com/u/95240136?s=40&v=4",path:"/arjun988/blender-skills",ourl:"https://github.com/arjun988",url:"https://github.com/arjun988/blender-skills",description:"",language:"TypeScript",stars:6850,forks:615,starup:4221},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:23309,forks:2753,starup:7199},{title:`nightly-labs /

      openbot`,owner:"nightly-labs",name:"openbot",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/nightly-labs/openbot",ourl:"https://github.com/nightly-labs",url:"https://github.com/nightly-labs/openbot",description:"",language:"TypeScript",stars:16264,forks:1592,starup:9251},{title:`firecrawl /

      firecrawl`,owner:"firecrawl",name:"firecrawl",avatar:"https://avatars.githubusercontent.com/u/20311743?s=40&v=4",path:"/firecrawl/firecrawl",ourl:"https://github.com/firecrawl",url:"https://github.com/firecrawl/firecrawl",description:"",language:"TypeScript",stars:219409,forks:11565,starup:19371},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:175561,forks:11309,starup:51812},{title:`ag-ui-protocol /

      ag-ui`,owner:"ag-ui-protocol",name:"ag-ui",avatar:"https://avatars.githubusercontent.com/u/11162004?s=40&v=4",path:"/ag-ui-protocol/ag-ui",ourl:"https://github.com/ag-ui-protocol",url:"https://github.com/ag-ui-protocol/ag-ui",description:"",language:"TypeScript",stars:22848,forks:2026,starup:5808},{title:`milind-soni /

      OpenMausBot`,owner:"milind-soni",name:"OpenMausBot",avatar:"https://avatars.githubusercontent.com/u/46266943?s=40&v=4",path:"/milind-soni/OpenMausBot",ourl:"https://github.com/milind-soni",url:"https://github.com/milind-soni/OpenMausBot",description:"",language:"TypeScript",stars:31905,forks:4568,starup:11559},{title:`meta /

      astryx`,owner:"meta",name:"astryx",avatar:"https://avatars.githubusercontent.com/u/2781099?s=40&v=4",path:"/meta/astryx",ourl:"https://github.com/meta",url:"https://github.com/meta/astryx",description:"",language:"TypeScript",stars:35989,forks:2815,starup:14231},{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/55152006?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:22737,forks:1764,starup:7404},{title:`a2ui-project /

      a2ui`,owner:"a2ui-project",name:"a2ui",avatar:"https://avatars.githubusercontent.com/u/8867023?s=40&v=4",path:"/a2ui-project/a2ui",ourl:"https://github.com/a2ui-project",url:"https://github.com/a2ui-project/a2ui",description:"",language:"TypeScript",stars:19684,forks:1571,starup:2655},{title:`microsoft /

      playwright`,owner:"microsoft",name:"playwright",avatar:"https://avatars.githubusercontent.com/u/883973?s=40&v=4",path:"/microsoft/playwright",ourl:"https://github.com/microsoft",url:"https://github.com/microsoft/playwright",description:"",language:"TypeScript",stars:102334,forks:7151,starup:2715},{title:`vercel-labs /

      skills`,owner:"vercel-labs",name:"skills",avatar:"https://avatars.githubusercontent.com/u/32676955?s=40&v=4",path:"/vercel-labs/skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/skills",description:"",language:"TypeScript",stars:43241,forks:3861,starup:4394},{title:`tashfeenahmed /

      freellmapi`,owner:"tashfeenahmed",name:"freellmapi",avatar:"https://avatars.githubusercontent.com/u/9307356?s=40&v=4",path:"/tashfeenahmed/freellmapi",ourl:"https://github.com/tashfeenahmed",url:"https://github.com/tashfeenahmed/freellmapi",description:"",language:"TypeScript",stars:64558,forks:9633,starup:14547},{title:`Vincentwei1021 /

      video-shotcraft`,owner:"Vincentwei1021",name:"video-shotcraft",avatar:"https://avatars.githubusercontent.com/u/18239147?s=40&v=4",path:"/Vincentwei1021/video-shotcraft",ourl:"https://github.com/Vincentwei1021",url:"https://github.com/Vincentwei1021/video-shotcraft",description:"",language:"TypeScript",stars:26525,forks:2381,starup:7991},{title:`THU-MAIC /

      OpenMAIC`,owner:"THU-MAIC",name:"OpenMAIC",avatar:"https://avatars.githubusercontent.com/u/18752201?s=40&v=4",path:"/THU-MAIC/OpenMAIC",ourl:"https://github.com/THU-MAIC",url:"https://github.com/THU-MAIC/OpenMAIC",description:"",language:"TypeScript",stars:46866,forks:7171,starup:3680},{title:`QwenLM /

      qwen-code`,owner:"QwenLM",name:"qwen-code",avatar:"https://avatars.githubusercontent.com/u/1166785?s=40&v=4",path:"/QwenLM/qwen-code",ourl:"https://github.com/QwenLM",url:"https://github.com/QwenLM/qwen-code",description:"",language:"TypeScript",stars:31306,forks:3626,starup:2243},{title:`elie222 /

      rakazo`,owner:"elie222",name:"rakazo",avatar:"https://avatars.githubusercontent.com/u/3090527?s=40&v=4",path:"/elie222/rakazo",ourl:"https://github.com/elie222",url:"https://github.com/elie222/rakazo",description:"",language:"TypeScript",stars:11666,forks:2115,starup:3862},{title:`lobehub /

      lobehub`,owner:"lobehub",name:"lobehub",avatar:"https://avatars.githubusercontent.com/u/28616219?s=40&v=4",path:"/lobehub/lobehub",ourl:"https://github.com/lobehub",url:"https://github.com/lobehub/lobehub",description:"",language:"TypeScript",stars:86605,forks:16421,starup:2e3}],"Vue-daily":[{title:`zyronon /

      TypeWords`,owner:"zyronon",name:"TypeWords",avatar:"https://avatars.githubusercontent.com/u/19986642?s=40&v=4",path:"/zyronon/TypeWords",ourl:"https://github.com/zyronon",url:"https://github.com/zyronon/TypeWords",description:"",language:"Vue",stars:12575,forks:1520,starup:8},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41481,forks:5636,starup:10},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25422,forks:3086,starup:22},{title:`HuLaSpark /

      HuLa`,owner:"HuLaSpark",name:"HuLa",avatar:"https://avatars.githubusercontent.com/u/87641407?s=40&v=4",path:"/HuLaSpark/HuLa",ourl:"https://github.com/HuLaSpark",url:"https://github.com/HuLaSpark/HuLa",description:"",language:"Vue",stars:7903,forks:1085,starup:2},{title:`frappe /

      crm`,owner:"frappe",name:"crm",avatar:"https://avatars.githubusercontent.com/u/30859809?s=40&v=4",path:"/frappe/crm",ourl:"https://github.com/frappe",url:"https://github.com/frappe/crm",description:"",language:"JavaScript",stars:4119,forks:1676,starup:7},{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:485,forks:80144,starup:0},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22681,forks:1631,starup:16},{title:`hslr-s /

      sun-panel`,owner:"hslr-s",name:"sun-panel",avatar:"https://avatars.githubusercontent.com/u/38825747?s=40&v=4",path:"/hslr-s/sun-panel",ourl:"https://github.com/hslr-s",url:"https://github.com/hslr-s/sun-panel",description:"",language:"Vue",stars:5447,forks:630,starup:3},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3541,forks:1057,starup:1},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27199,forks:1991,starup:12},{title:`geekgeekrun /

      geekgeekrun`,owner:"geekgeekrun",name:"geekgeekrun",avatar:"https://avatars.githubusercontent.com/u/166113191?s=40&v=4",path:"/geekgeekrun/geekgeekrun",ourl:"https://github.com/geekgeekrun",url:"https://github.com/geekgeekrun/geekgeekrun",description:"",language:"Vue",stars:3404,forks:242,starup:3},{title:`chaitin /

      xray`,owner:"chaitin",name:"xray",avatar:"https://avatars.githubusercontent.com/u/4939404?s=40&v=4",path:"/chaitin/xray",ourl:"https://github.com/chaitin",url:"https://github.com/chaitin/xray",description:"",language:"Vue",stars:11802,forks:1873,starup:2},{title:`Virtual-Browser /

      VirtualBrowser`,owner:"Virtual-Browser",name:"VirtualBrowser",avatar:"https://avatars.githubusercontent.com/u/129611409?s=40&v=4",path:"/Virtual-Browser/VirtualBrowser",ourl:"https://github.com/Virtual-Browser",url:"https://github.com/Virtual-Browser/VirtualBrowser",description:"",language:"Vue",stars:3331,forks:529,starup:4},{title:`wux1an /

      wxapkg`,owner:"wux1an",name:"wxapkg",avatar:"https://avatars.githubusercontent.com/u/87492350?s=40&v=4",path:"/wux1an/wxapkg",ourl:"https://github.com/wux1an",url:"https://github.com/wux1an/wxapkg",description:"",language:"Vue",stars:4472,forks:932,starup:2},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4007,forks:618,starup:3},{title:`hefengxian /

      my-ielts`,owner:"hefengxian",name:"my-ielts",avatar:"https://avatars.githubusercontent.com/u/4338497?s=40&v=4",path:"/hefengxian/my-ielts",ourl:"https://github.com/hefengxian",url:"https://github.com/hefengxian/my-ielts",description:"",language:"Vue",stars:4567,forks:503,starup:5}],"Vue-weekly":[{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27199,forks:1991,starup:67},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22681,forks:1631,starup:70},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4007,forks:618,starup:27},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25422,forks:3086,starup:103},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3541,forks:1057,starup:13},{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:485,forks:80144,starup:2},{title:`DependencyTrack /

      frontend`,owner:"DependencyTrack",name:"frontend",avatar:"https://avatars.githubusercontent.com/u/5693141?s=40&v=4",path:"/DependencyTrack/frontend",ourl:"https://github.com/DependencyTrack",url:"https://github.com/DependencyTrack/frontend",description:"",language:"Vue",stars:189,forks:306,starup:2},{title:`frappe /

      crm`,owner:"frappe",name:"crm",avatar:"https://avatars.githubusercontent.com/u/30859809?s=40&v=4",path:"/frappe/crm",ourl:"https://github.com/frappe",url:"https://github.com/frappe/crm",description:"",language:"JavaScript",stars:4119,forks:1676,starup:38},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2870,forks:523,starup:11},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14518,forks:2220,starup:8},{title:`hslr-s /

      sun-panel`,owner:"hslr-s",name:"sun-panel",avatar:"https://avatars.githubusercontent.com/u/38825747?s=40&v=4",path:"/hslr-s/sun-panel",ourl:"https://github.com/hslr-s",url:"https://github.com/hslr-s/sun-panel",description:"",language:"Vue",stars:5447,forks:630,starup:22},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3455,forks:133,starup:35},{title:`WGDashboard /

      WGDashboard`,owner:"WGDashboard",name:"WGDashboard",avatar:"https://avatars.githubusercontent.com/u/25237201?s=40&v=4",path:"/WGDashboard/WGDashboard",ourl:"https://github.com/WGDashboard",url:"https://github.com/WGDashboard/WGDashboard",description:"",language:"Vue",stars:3809,forks:494,starup:11},{title:`leejet /

      sdcpp-webui`,owner:"leejet",name:"sdcpp-webui",avatar:"https://avatars.githubusercontent.com/u/31925346?s=40&v=4",path:"/leejet/sdcpp-webui",ourl:"https://github.com/leejet",url:"https://github.com/leejet/sdcpp-webui",description:"",language:"Vue",stars:22,forks:26,starup:1},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41481,forks:5636,starup:77},{title:`Smaug6739 /

      Alexandrie`,owner:"Smaug6739",name:"Alexandrie",avatar:"https://avatars.githubusercontent.com/u/59796136?s=40&v=4",path:"/Smaug6739/Alexandrie",ourl:"https://github.com/Smaug6739",url:"https://github.com/Smaug6739/Alexandrie",description:"",language:"Vue",stars:4010,forks:306,starup:18},{title:`DavidHDev /

      vue-bits`,owner:"DavidHDev",name:"vue-bits",avatar:"https://avatars.githubusercontent.com/u/48634587?s=40&v=4",path:"/DavidHDev/vue-bits",ourl:"https://github.com/DavidHDev",url:"https://github.com/DavidHDev/vue-bits",description:"",language:"Vue",stars:4707,forks:187,starup:19}],"Vue-monthly":[{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22681,forks:1631,starup:327},{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:485,forks:80144,starup:10},{title:`hefengxian /

      my-ielts`,owner:"hefengxian",name:"my-ielts",avatar:"https://avatars.githubusercontent.com/u/4338497?s=40&v=4",path:"/hefengxian/my-ielts",ourl:"https://github.com/hefengxian",url:"https://github.com/hefengxian/my-ielts",description:"",language:"Vue",stars:4567,forks:503,starup:463},{title:`HuLaSpark /

      HuLa`,owner:"HuLaSpark",name:"HuLa",avatar:"https://avatars.githubusercontent.com/u/87641407?s=40&v=4",path:"/HuLaSpark/HuLa",ourl:"https://github.com/HuLaSpark",url:"https://github.com/HuLaSpark/HuLa",description:"",language:"Vue",stars:7903,forks:1085,starup:103},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25422,forks:3086,starup:468},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27199,forks:1991,starup:275},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2240,forks:549,starup:122},{title:`zyronon /

      TypeWords`,owner:"zyronon",name:"TypeWords",avatar:"https://avatars.githubusercontent.com/u/19986642?s=40&v=4",path:"/zyronon/TypeWords",ourl:"https://github.com/zyronon",url:"https://github.com/zyronon/TypeWords",description:"",language:"Vue",stars:12575,forks:1520,starup:876},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3455,forks:133,starup:125},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14518,forks:2220,starup:48},{title:`frappe /

      crm`,owner:"frappe",name:"crm",avatar:"https://avatars.githubusercontent.com/u/30859809?s=40&v=4",path:"/frappe/crm",ourl:"https://github.com/frappe",url:"https://github.com/frappe/crm",description:"",language:"JavaScript",stars:4119,forks:1676,starup:177},{title:`Daymychen /

      art-design-pro`,owner:"Daymychen",name:"art-design-pro",avatar:"https://avatars.githubusercontent.com/u/29684587?s=40&v=4",path:"/Daymychen/art-design-pro",ourl:"https://github.com/Daymychen",url:"https://github.com/Daymychen/art-design-pro",description:"",language:"Vue",stars:6056,forks:1132,starup:87},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3541,forks:1057,starup:57},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2870,forks:523,starup:47},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4007,forks:618,starup:89},{title:`wux1an /

      wxapkg`,owner:"wux1an",name:"wxapkg",avatar:"https://avatars.githubusercontent.com/u/87492350?s=40&v=4",path:"/wux1an/wxapkg",ourl:"https://github.com/wux1an",url:"https://github.com/wux1an/wxapkg",description:"",language:"Vue",stars:4472,forks:932,starup:106},{title:`wu529778790 /

      panhub.shenzjd.com`,owner:"wu529778790",name:"panhub.shenzjd.com",avatar:"https://avatars.githubusercontent.com/u/11481938?s=40&v=4",path:"/wu529778790/panhub.shenzjd.com",ourl:"https://github.com/wu529778790",url:"https://github.com/wu529778790/panhub.shenzjd.com",description:"",language:"Vue",stars:1922,forks:765,starup:100}]},mt=S({__name:"index",setup(f){const{view:e,dateRange:o,language:s,color:u}=G(),l=Y(()=>v(K[`${s.value}-${o.value}`]));C("color",u),C("data",l);function v(i){return i.sort((a,n)=>n.starup-a.starup)}return(i,a)=>{const n=L,g=J,m=O,d=z,t=P,r=F,y=R,w=q,M=N;return c(),A("div",null,[b(d,null,{default:T(()=>[b(n,{modelValue:h(o),"onUpdate:modelValue":a[0]||(a[0]=p=>x(o)?o.value=p:null)},null,8,["modelValue"]),b(g,{modelValue:h(s),"onUpdate:modelValue":a[1]||(a[1]=p=>x(s)?s.value=p:null)},null,8,["modelValue"]),b(m,{modelValue:h(e),"onUpdate:modelValue":a[2]||(a[2]=p=>x(e)?e.value=p:null),"show-starup":!0},null,8,["modelValue"])]),_:1}),b(E,{name:"fade-top",mode:"out-in"},{default:T(()=>[h(e)==="list"?(c(),k(r,{key:0},{icons:T(({repo:p})=>[b(t,{title:"starup",icon:"i-ph:star-half-bold",text:p.starup,"text-red":""},null,8,["text"])]),_:1})):h(e)==="table"?(c(),k(y,{key:1,"has-starup":""})):h(e)==="chart"?(c(),k(w,{key:2})):(c(),k(M,{key:3,data:h(l)},null,8,["data"]))]),_:1})])}}});export{mt as default};
