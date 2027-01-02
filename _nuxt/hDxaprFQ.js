import I from"./DQJFyLVP.js";import O from"./BCAvVj8i.js";import M from"./DpQURKDk.js";import J from"./Bp5VXIlK.js";import F from"./NMaQp6F6.js";import G from"./Ct9pg0UH.js";import P from"./CqNW-5IB.js";import{d as _}from"./KQwPfV-1.js";import{s as K,a as V,b as j,u as L,i as B,c as Q}from"./ClloTmN7.js";import{i as S,p as z,a5 as R,D as c,f as A,w as H,S as U,h as v,a6 as T,T as X,q as x,U as h,d as f,a as W,H as D}from"./B_0OWL8f.js";import"./CC7hfvFg.js";import"./p2-M2djV.js";import"./C1OB-Idx.js";import"./D2G3dF6T.js";import"./arzsQwVb.js";const $=S({__name:"Chart",setup(y){const r=z("data"),o=[{name:"stars",color:"rgb(159 ,224 ,128"},{name:"forks",color:"rgb(249 ,200 ,88"},{name:"starup",color:"rgb(238 ,102 ,102"}].map(K),s=V("趋势仓库总指标排行榜",o);function i(u){const a=_(u);a.sort((t,e)=>{const k=t.starup+t.stars+t.forks,w=e.starup+e.stars+e.forks;return k-w});const[n,g,m,d]=a.reduce((t,e)=>(t[0].push(e.stars),t[1].push(e.forks),t[2].push(e.starup),t[3].push(`${e.owner}/${e.name}`),t),[[],[],[],[]]);s.value.yAxis.data=d,s.value.series[0].data=n,s.value.series[1].data=g,s.value.series[2].data=m}const{domRef:l}=j(s,L);R(r,()=>{i(r.value)},{deep:!0,immediate:!0});const b=`${100+r.value.length*40}px`;return(u,a)=>(c(),A("div",{ref_key:"chartRef",ref:l,style:H({height:b})},null,4))}}),q=Object.assign($,{__name:"TrendChart"}),Y=S({__name:"StarupChart",props:{data:{}},setup(y){const r=y,{data:o}=U(r),i=V("Star飙升榜",[{name:"starup",type:"bar",showBackground:!0,barWidth:20,label:{color:"#fff",show:!0},emphasis:{focus:"series"}}]),{domRef:l}=j(i,L);function b(a){const n=_(a);n.sort((t,e)=>t.starup-e.starup);const g=["rgb(159 ,224 ,128","rgb(249 ,200 ,88","rgb(238 ,102 ,102","rgb(129 ,140 ,248","rgba(156,107,211","rgba(248,195,248","rgba(100,255,249","rgba(244 ,114 ,182","rgba(255, 70 ,21","rgba(72 ,144 ,255"],m=[],d=n.map((t,e)=>(m.push(`${t.owner}/${t.name}`),{value:t.starup,name:`${t.owner}/${t.name}`,itemStyle:B(g[e%g.length])}));i.value.series[0].data=d,i.value.yAxis.data=m}R(o,()=>{b(o.value)},{deep:!0,immediate:!0});const u=`${100+o.value.length*40}px`;return(a,n)=>(c(),A("div",{ref_key:"chartRef",ref:l,style:H({height:u})},null,4))}}),E=Object.assign(Y,{__name:"TrendStarupChart"}),Z={"JavaScript-daily":[{title:`DuarteSantos8 /

      openGym`,owner:"DuarteSantos8",name:"openGym",avatar:"https://avatars.githubusercontent.com/u/171949022?s=40&v=4",path:"/DuarteSantos8/openGym",ourl:"https://github.com/DuarteSantos8",url:"https://github.com/DuarteSantos8/openGym",description:"",language:"JavaScript",stars:28564,forks:3966,starup:116},{title:`DavidHDev /

      react-bits`,owner:"DavidHDev",name:"react-bits",avatar:"https://avatars.githubusercontent.com/u/48634587?s=40&v=4",path:"/DavidHDev/react-bits",ourl:"https://github.com/DavidHDev",url:"https://github.com/DavidHDev/react-bits",description:"",language:"JavaScript",stars:57077,forks:2975,starup:397},{title:`poteto /

      hiring-without-whiteboards`,owner:"poteto",name:"hiring-without-whiteboards",avatar:"https://avatars.githubusercontent.com/u/1390709?s=40&v=4",path:"/poteto/hiring-without-whiteboards",ourl:"https://github.com/poteto",url:"https://github.com/poteto/hiring-without-whiteboards",description:"",language:"JavaScript",stars:55174,forks:4062,starup:94},{title:`pmndrs /

      postprocessing`,owner:"pmndrs",name:"postprocessing",avatar:"https://avatars.githubusercontent.com/u/9214917?s=40&v=4",path:"/pmndrs/postprocessing",ourl:"https://github.com/pmndrs",url:"https://github.com/pmndrs/postprocessing",description:"",language:"JavaScript",stars:3477,forks:338,starup:118},{title:`aston314 /

      hongguo-tv-releases`,owner:"aston314",name:"hongguo-tv-releases",avatar:"https://avatars.githubusercontent.com/u/2224932?s=40&v=4",path:"/aston314/hongguo-tv-releases",ourl:"https://github.com/aston314",url:"https://github.com/aston314/hongguo-tv-releases",description:"",language:"JavaScript",stars:2445,forks:167,starup:29},{title:`superdesigndev /

      superdesign-skill`,owner:"superdesigndev",name:"superdesign-skill",avatar:"https://avatars.githubusercontent.com/u/6255130?s=40&v=4",path:"/superdesigndev/superdesign-skill",ourl:"https://github.com/superdesigndev",url:"https://github.com/superdesigndev/superdesign-skill",description:"",language:"JavaScript",stars:1324,forks:106,starup:88},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:117022,forks:8034,starup:469},{title:`dgreenheck /

      ez-tree`,owner:"dgreenheck",name:"ez-tree",avatar:"https://avatars.githubusercontent.com/u/3814912?s=40&v=4",path:"/dgreenheck/ez-tree",ourl:"https://github.com/dgreenheck",url:"https://github.com/dgreenheck/ez-tree",description:"",language:"JavaScript",stars:2012,forks:268,starup:48},{title:`PavelDoGreat /

      WebGL-Fluid-Simulation`,owner:"PavelDoGreat",name:"WebGL-Fluid-Simulation",avatar:"https://avatars.githubusercontent.com/u/24439787?s=40&v=4",path:"/PavelDoGreat/WebGL-Fluid-Simulation",ourl:"https://github.com/PavelDoGreat",url:"https://github.com/PavelDoGreat/WebGL-Fluid-Simulation",description:"",language:"JavaScript",stars:17185,forks:1966,starup:34},{title:`bilawalsidhu /

      gods-eye-view`,owner:"bilawalsidhu",name:"gods-eye-view",avatar:"https://avatars.githubusercontent.com/u/845989?s=40&v=4",path:"/bilawalsidhu/gods-eye-view",ourl:"https://github.com/bilawalsidhu",url:"https://github.com/bilawalsidhu/gods-eye-view",description:"",language:"JavaScript",stars:71124,forks:14130,starup:169}],"JavaScript-weekly":[{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:70668,forks:10585,starup:2148},{title:`HeyPuter /

      everything`,owner:"HeyPuter",name:"everything",avatar:"https://avatars.githubusercontent.com/u/1715019?s=40&v=4",path:"/HeyPuter/everything",ourl:"https://github.com/HeyPuter",url:"https://github.com/HeyPuter/everything",description:"",language:"JavaScript",stars:19732,forks:1873,starup:8177},{title:`DavidHDev /

      react-bits`,owner:"DavidHDev",name:"react-bits",avatar:"https://avatars.githubusercontent.com/u/48634587?s=40&v=4",path:"/DavidHDev/react-bits",ourl:"https://github.com/DavidHDev",url:"https://github.com/DavidHDev/react-bits",description:"",language:"JavaScript",stars:57077,forks:2975,starup:1285},{title:`HKUDS /

      AI-Trader`,owner:"HKUDS",name:"AI-Trader",avatar:"https://avatars.githubusercontent.com/u/87062283?s=40&v=4",path:"/HKUDS/AI-Trader",ourl:"https://github.com/HKUDS",url:"https://github.com/HKUDS/AI-Trader",description:"",language:"JavaScript",stars:23915,forks:3583,starup:165},{title:`RxinnotRstar /

      Rxinns-video-museum`,owner:"RxinnotRstar",name:"Rxinns-video-museum",avatar:"https://avatars.githubusercontent.com/u/56676566?s=40&v=4",path:"/RxinnotRstar/Rxinns-video-museum",ourl:"https://github.com/RxinnotRstar",url:"https://github.com/RxinnotRstar/Rxinns-video-museum",description:"",language:"JavaScript",stars:8248,forks:470,starup:2975},{title:`MyLuxy /

      overdrive`,owner:"MyLuxy",name:"overdrive",avatar:"https://avatars.githubusercontent.com/u/240354279?s=40&v=4",path:"/MyLuxy/overdrive",ourl:"https://github.com/MyLuxy",url:"https://github.com/MyLuxy/overdrive",description:"",language:"JavaScript",stars:1948,forks:344,starup:272},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:123934,forks:37739,starup:1220},{title:`ulsklyc /

      yuvomi`,owner:"ulsklyc",name:"yuvomi",avatar:"https://avatars.githubusercontent.com/u/108589275?s=40&v=4",path:"/ulsklyc/yuvomi",ourl:"https://github.com/ulsklyc",url:"https://github.com/ulsklyc/yuvomi",description:"",language:"JavaScript",stars:2808,forks:307,starup:89},{title:`rorygallagher2024 /

      glasshouse`,owner:"rorygallagher2024",name:"glasshouse",avatar:"https://avatars.githubusercontent.com/u/167408991?s=40&v=4",path:"/rorygallagher2024/glasshouse",ourl:"https://github.com/rorygallagher2024",url:"https://github.com/rorygallagher2024/glasshouse",description:"",language:"JavaScript",stars:3196,forks:268,starup:324},{title:`InukaAsith /

      TwinDesk`,owner:"InukaAsith",name:"TwinDesk",avatar:"https://avatars.githubusercontent.com/u/70461117?s=40&v=4",path:"/InukaAsith/TwinDesk",ourl:"https://github.com/InukaAsith",url:"https://github.com/InukaAsith/TwinDesk",description:"",language:"C++",stars:8799,forks:747,starup:947},{title:`poteto /

      hiring-without-whiteboards`,owner:"poteto",name:"hiring-without-whiteboards",avatar:"https://avatars.githubusercontent.com/u/1390709?s=40&v=4",path:"/poteto/hiring-without-whiteboards",ourl:"https://github.com/poteto",url:"https://github.com/poteto/hiring-without-whiteboards",description:"",language:"JavaScript",stars:55174,forks:4062,starup:589},{title:`hexgrad /

      kokoro`,owner:"hexgrad",name:"kokoro",avatar:"https://avatars.githubusercontent.com/u/166769057?s=40&v=4",path:"/hexgrad/kokoro",ourl:"https://github.com/hexgrad",url:"https://github.com/hexgrad/kokoro",description:"",language:"JavaScript",stars:11325,forks:1342,starup:283}],"JavaScript-monthly":[{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:13855,forks:1598,starup:5453},{title:`google-gemini /

      demolab`,owner:"google-gemini",name:"demolab",avatar:"https://avatars.githubusercontent.com/u/32632186?s=40&v=4",path:"/google-gemini/demolab",ourl:"https://github.com/google-gemini",url:"https://github.com/google-gemini/demolab",description:"",language:"JavaScript",stars:12555,forks:771,starup:8586},{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:45709,forks:3009,starup:11168},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:123934,forks:37739,starup:4029},{title:`jackwener /

      OpenCLI`,owner:"jackwener",name:"OpenCLI",avatar:"https://avatars.githubusercontent.com/u/30525741?s=40&v=4",path:"/jackwener/OpenCLI",ourl:"https://github.com/jackwener",url:"https://github.com/jackwener/OpenCLI",description:"",language:"JavaScript",stars:34028,forks:3343,starup:2601},{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:70668,forks:10585,starup:6982},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:117022,forks:8034,starup:15015},{title:`iart-ai /

      motion-skills`,owner:"iart-ai",name:"motion-skills",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/iart-ai/motion-skills",ourl:"https://github.com/iart-ai",url:"https://github.com/iart-ai/motion-skills",description:"",language:"JavaScript",stars:4058,forks:504,starup:1550},{title:`greensock /

      GSAP`,owner:"greensock",name:"GSAP",avatar:"https://avatars.githubusercontent.com/u/2389714?s=40&v=4",path:"/greensock/GSAP",ourl:"https://github.com/greensock",url:"https://github.com/greensock/GSAP",description:"",language:"JavaScript",stars:33595,forks:2737,starup:2010},{title:`DietrichGebert /

      ponytail`,owner:"DietrichGebert",name:"ponytail",avatar:"https://avatars.githubusercontent.com/u/137048761?s=40&v=4",path:"/DietrichGebert/ponytail",ourl:"https://github.com/DietrichGebert",url:"https://github.com/DietrichGebert/ponytail",description:"",language:"JavaScript",stars:224158,forks:13424,starup:21805},{title:`DavidHDev /

      react-bits`,owner:"DavidHDev",name:"react-bits",avatar:"https://avatars.githubusercontent.com/u/48634587?s=40&v=4",path:"/DavidHDev/react-bits",ourl:"https://github.com/DavidHDev",url:"https://github.com/DavidHDev/react-bits",description:"",language:"JavaScript",stars:57077,forks:2975,starup:3281},{title:`HeyPuter /

      everything`,owner:"HeyPuter",name:"everything",avatar:"https://avatars.githubusercontent.com/u/1715019?s=40&v=4",path:"/HeyPuter/everything",ourl:"https://github.com/HeyPuter",url:"https://github.com/HeyPuter/everything",description:"",language:"JavaScript",stars:19732,forks:1873,starup:9452},{title:`prettier /

      prettier`,owner:"prettier",name:"prettier",avatar:"https://avatars.githubusercontent.com/u/172584?s=40&v=4",path:"/prettier/prettier",ourl:"https://github.com/prettier",url:"https://github.com/prettier/prettier",description:"",language:"JavaScript",stars:52875,forks:5136,starup:514},{title:`heydamir /

      unslop`,owner:"heydamir",name:"unslop",avatar:"https://avatars.githubusercontent.com/u/97800728?s=40&v=4",path:"/heydamir/unslop",ourl:"https://github.com/heydamir",url:"https://github.com/heydamir/unslop",description:"",language:"JavaScript",stars:36464,forks:2456,starup:11756},{title:`projectdiscovery /

      nuclei-templates`,owner:"projectdiscovery",name:"nuclei-templates",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/projectdiscovery/nuclei-templates",ourl:"https://github.com/projectdiscovery",url:"https://github.com/projectdiscovery/nuclei-templates",description:"",language:"JavaScript",stars:13655,forks:3916,starup:225},{title:`serhii-londar /

      open-source-mac-os-apps`,owner:"serhii-londar",name:"open-source-mac-os-apps",avatar:"https://avatars.githubusercontent.com/u/15808174?s=40&v=4",path:"/serhii-londar/open-source-mac-os-apps",ourl:"https://github.com/serhii-londar",url:"https://github.com/serhii-londar/open-source-mac-os-apps",description:"",language:"JavaScript",stars:52750,forks:4114,starup:1207},{title:`Anil-matcha /

      Open-Generative-AI`,owner:"Anil-matcha",name:"Open-Generative-AI",avatar:"https://avatars.githubusercontent.com/u/4326215?s=40&v=4",path:"/Anil-matcha/Open-Generative-AI",ourl:"https://github.com/Anil-matcha",url:"https://github.com/Anil-matcha/Open-Generative-AI",description:"",language:"JavaScript",stars:41291,forks:7909,starup:4102}],"TypeScript-daily":[{title:`firecrawl /

      firecrawl`,owner:"firecrawl",name:"firecrawl",avatar:"https://avatars.githubusercontent.com/u/66118807?s=40&v=4",path:"/firecrawl/firecrawl",ourl:"https://github.com/firecrawl",url:"https://github.com/firecrawl/firecrawl",description:"",language:"TypeScript",stars:228799,forks:11950,starup:909},{title:`shinyobjectz /

      raea`,owner:"shinyobjectz",name:"raea",avatar:"https://avatars.githubusercontent.com/u/198368214?s=40&v=4",path:"/shinyobjectz/raea",ourl:"https://github.com/shinyobjectz",url:"https://github.com/shinyobjectz/raea",description:"",language:"TypeScript",stars:10468,forks:743,starup:1014},{title:`cheaper-inference /

      OmniRoute`,owner:"cheaper-inference",name:"OmniRoute",avatar:"https://avatars.githubusercontent.com/u/8016841?s=40&v=4",path:"/cheaper-inference/OmniRoute",ourl:"https://github.com/cheaper-inference",url:"https://github.com/cheaper-inference/OmniRoute",description:"",language:"TypeScript",stars:99019,forks:15906,starup:481},{title:`KeygraphHQ /

      shannon`,owner:"KeygraphHQ",name:"shannon",avatar:"https://avatars.githubusercontent.com/u/178829317?s=40&v=4",path:"/KeygraphHQ/shannon",ourl:"https://github.com/KeygraphHQ",url:"https://github.com/KeygraphHQ/shannon",description:"",language:"TypeScript",stars:56627,forks:6666,starup:444},{title:`Bennettxai /

      FounderOS`,owner:"Bennettxai",name:"FounderOS",avatar:"https://avatars.githubusercontent.com/u/203468938?s=40&v=4",path:"/Bennettxai/FounderOS",ourl:"https://github.com/Bennettxai",url:"https://github.com/Bennettxai/FounderOS",description:"",language:"TypeScript",stars:3588,forks:804,starup:197},{title:`simstudioai /

      sim`,owner:"simstudioai",name:"sim",avatar:"https://avatars.githubusercontent.com/u/40672544?s=40&v=4",path:"/simstudioai/sim",ourl:"https://github.com/simstudioai",url:"https://github.com/simstudioai/sim",description:"",language:"TypeScript",stars:30428,forks:3973,starup:17},{title:`promptfoo /

      promptfoo`,owner:"promptfoo",name:"promptfoo",avatar:"https://avatars.githubusercontent.com/u/7235481?s=40&v=4",path:"/promptfoo/promptfoo",ourl:"https://github.com/promptfoo",url:"https://github.com/promptfoo/promptfoo",description:"",language:"TypeScript",stars:29180,forks:3267,starup:73},{title:`BlackHatDevX /

      openspot-music-app`,owner:"BlackHatDevX",name:"openspot-music-app",avatar:"https://avatars.githubusercontent.com/u/91268029?s=40&v=4",path:"/BlackHatDevX/openspot-music-app",ourl:"https://github.com/BlackHatDevX",url:"https://github.com/BlackHatDevX/openspot-music-app",description:"",language:"TypeScript",stars:3591,forks:262,starup:99},{title:`moeru-ai /

      airi`,owner:"moeru-ai",name:"airi",avatar:"https://avatars.githubusercontent.com/u/11081491?s=40&v=4",path:"/moeru-ai/airi",ourl:"https://github.com/moeru-ai",url:"https://github.com/moeru-ai/airi",description:"",language:"TypeScript",stars:52839,forks:5350,starup:99},{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:96782,forks:14834,starup:97},{title:`sansan0 /

      TrendRadar`,owner:"sansan0",name:"TrendRadar",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/sansan0/TrendRadar",ourl:"https://github.com/sansan0",url:"https://github.com/sansan0/TrendRadar",description:"",language:"TypeScript",stars:65373,forks:25092,starup:149},{title:`maplibre /

      maplibre-gl-js`,owner:"maplibre",name:"maplibre-gl-js",avatar:"https://avatars.githubusercontent.com/u/3269297?s=40&v=4",path:"/maplibre/maplibre-gl-js",ourl:"https://github.com/maplibre",url:"https://github.com/maplibre/maplibre-gl-js",description:"",language:"TypeScript",stars:12547,forks:1487,starup:75},{title:`KaTeX /

      KaTeX`,owner:"KaTeX",name:"KaTeX",avatar:"https://avatars.githubusercontent.com/u/25180681?s=40&v=4",path:"/KaTeX/KaTeX",ourl:"https://github.com/KaTeX",url:"https://github.com/KaTeX/KaTeX",description:"",language:"TypeScript",stars:20661,forks:1410,starup:5},{title:`any-listen /

      any-listen`,owner:"any-listen",name:"any-listen",avatar:"https://avatars.githubusercontent.com/u/20365169?s=40&v=4",path:"/any-listen/any-listen",ourl:"https://github.com/any-listen",url:"https://github.com/any-listen/any-listen",description:"",language:"TypeScript",stars:5813,forks:297,starup:57},{title:`openclaw /

      openclaw`,owner:"openclaw",name:"openclaw",avatar:"https://avatars.githubusercontent.com/u/58493?s=40&v=4",path:"/openclaw/openclaw",ourl:"https://github.com/openclaw",url:"https://github.com/openclaw/openclaw",description:"",language:"TypeScript",stars:397290,forks:83377,starup:125},{title:`coleam00 /

      Archon`,owner:"coleam00",name:"Archon",avatar:"https://avatars.githubusercontent.com/u/152263317?s=40&v=4",path:"/coleam00/Archon",ourl:"https://github.com/coleam00",url:"https://github.com/coleam00/Archon",description:"",language:"TypeScript",stars:24262,forks:3555,starup:10},{title:`lyswhut /

      lx-music-desktop`,owner:"lyswhut",name:"lx-music-desktop",avatar:"https://avatars.githubusercontent.com/u/20365169?s=40&v=4",path:"/lyswhut/lx-music-desktop",ourl:"https://github.com/lyswhut",url:"https://github.com/lyswhut/lx-music-desktop",description:"",language:"TypeScript",stars:57107,forks:7268,starup:69},{title:`streamyfin /

      streamyfin`,owner:"streamyfin",name:"streamyfin",avatar:"https://avatars.githubusercontent.com/u/26228321?s=40&v=4",path:"/streamyfin/streamyfin",ourl:"https://github.com/streamyfin",url:"https://github.com/streamyfin/streamyfin",description:"",language:"TypeScript",stars:5508,forks:351,starup:32},{title:`QwenLM /

      qwen-code`,owner:"QwenLM",name:"qwen-code",avatar:"https://avatars.githubusercontent.com/u/224605497?s=40&v=4",path:"/QwenLM/qwen-code",ourl:"https://github.com/QwenLM",url:"https://github.com/QwenLM/qwen-code",description:"",language:"TypeScript",stars:31772,forks:3709,starup:31},{title:`Viren070 /

      AIOStreams`,owner:"Viren070",name:"AIOStreams",avatar:"https://avatars.githubusercontent.com/u/71220264?s=40&v=4",path:"/Viren070/AIOStreams",ourl:"https://github.com/Viren070",url:"https://github.com/Viren070/AIOStreams",description:"",language:"TypeScript",stars:3625,forks:1076,starup:14},{title:`visgl /

      deck.gl`,owner:"visgl",name:"deck.gl",avatar:"https://avatars.githubusercontent.com/u/2059298?s=40&v=4",path:"/visgl/deck.gl",ourl:"https://github.com/visgl",url:"https://github.com/visgl/deck.gl",description:"",language:"TypeScript",stars:14997,forks:2352,starup:34}],"TypeScript-weekly":[{title:`shinyobjectz /

      raea`,owner:"shinyobjectz",name:"raea",avatar:"https://avatars.githubusercontent.com/u/198368214?s=40&v=4",path:"/shinyobjectz/raea",ourl:"https://github.com/shinyobjectz",url:"https://github.com/shinyobjectz/raea",description:"",language:"TypeScript",stars:10468,forks:743,starup:3557},{title:`anhao /

      ai-pose-gallery-zh`,owner:"anhao",name:"ai-pose-gallery-zh",avatar:"https://avatars.githubusercontent.com/u/9844218?s=40&v=4",path:"/anhao/ai-pose-gallery-zh",ourl:"https://github.com/anhao",url:"https://github.com/anhao/ai-pose-gallery-zh",description:"",language:"TypeScript",stars:14104,forks:3514,starup:2851},{title:`agegr /

      pi-web`,owner:"agegr",name:"pi-web",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/agegr/pi-web",ourl:"https://github.com/agegr",url:"https://github.com/agegr/pi-web",description:"",language:"TypeScript",stars:9996,forks:1502,starup:857},{title:`cheaper-inference /

      OmniRoute`,owner:"cheaper-inference",name:"OmniRoute",avatar:"https://avatars.githubusercontent.com/u/8016841?s=40&v=4",path:"/cheaper-inference/OmniRoute",ourl:"https://github.com/cheaper-inference",url:"https://github.com/cheaper-inference/OmniRoute",description:"",language:"TypeScript",stars:99019,forks:15906,starup:2527},{title:`Leonxlnx /

      cinetic`,owner:"Leonxlnx",name:"cinetic",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/Leonxlnx/cinetic",ourl:"https://github.com/Leonxlnx",url:"https://github.com/Leonxlnx/cinetic",description:"",language:"TypeScript",stars:17494,forks:1133,starup:4557},{title:`nab138 /

      iloader`,owner:"nab138",name:"iloader",avatar:"https://avatars.githubusercontent.com/u/56705177?s=40&v=4",path:"/nab138/iloader",ourl:"https://github.com/nab138",url:"https://github.com/nab138/iloader",description:"",language:"TypeScript",stars:6640,forks:520,starup:379},{title:`Bennettxai /

      FounderOS`,owner:"Bennettxai",name:"FounderOS",avatar:"https://avatars.githubusercontent.com/u/203468938?s=40&v=4",path:"/Bennettxai/FounderOS",ourl:"https://github.com/Bennettxai",url:"https://github.com/Bennettxai/FounderOS",description:"",language:"TypeScript",stars:3588,forks:804,starup:1145},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:34666,forks:3693,starup:6667},{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:118509,forks:11689,starup:4474},{title:`firecrawl /

      firecrawl`,owner:"firecrawl",name:"firecrawl",avatar:"https://avatars.githubusercontent.com/u/66118807?s=40&v=4",path:"/firecrawl/firecrawl",ourl:"https://github.com/firecrawl",url:"https://github.com/firecrawl/firecrawl",description:"",language:"TypeScript",stars:228799,forks:11950,starup:4902},{title:`EthanYoQ /

      Pagekin`,owner:"EthanYoQ",name:"Pagekin",avatar:"https://avatars.githubusercontent.com/u/257484394?s=40&v=4",path:"/EthanYoQ/Pagekin",ourl:"https://github.com/EthanYoQ",url:"https://github.com/EthanYoQ/Pagekin",description:"",language:"TypeScript",stars:4212,forks:469,starup:671},{title:`seerr-team /

      seerr`,owner:"seerr-team",name:"seerr",avatar:"https://avatars.githubusercontent.com/u/234213?s=40&v=4",path:"/seerr-team/seerr",ourl:"https://github.com/seerr-team",url:"https://github.com/seerr-team/seerr",description:"",language:"TypeScript",stars:13719,forks:1219,starup:95},{title:`anomalyco /

      models.dev`,owner:"anomalyco",name:"models.dev",avatar:"https://avatars.githubusercontent.com/u/63023139?s=40&v=4",path:"/anomalyco/models.dev",ourl:"https://github.com/anomalyco",url:"https://github.com/anomalyco/models.dev",description:"",language:"TypeScript",stars:8263,forks:2574,starup:154},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:120914,forks:19585,starup:8571},{title:`LodyAI /

      Lody`,owner:"LodyAI",name:"Lody",avatar:"https://avatars.githubusercontent.com/u/18425020?s=40&v=4",path:"/LodyAI/Lody",ourl:"https://github.com/LodyAI",url:"https://github.com/LodyAI/Lody",description:"",language:"TypeScript",stars:2360,forks:272,starup:176}],"TypeScript-monthly":[{title:`Leonxlnx /

      cinetic`,owner:"Leonxlnx",name:"cinetic",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/Leonxlnx/cinetic",ourl:"https://github.com/Leonxlnx",url:"https://github.com/Leonxlnx/cinetic",description:"",language:"TypeScript",stars:17494,forks:1133,starup:15627},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:230748,forks:15141,starup:81861},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:34666,forks:3693,starup:13642},{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/55152006?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:29534,forks:1904,starup:13793},{title:`ArnasDon /

      wacrm`,owner:"ArnasDon",name:"wacrm",avatar:"https://avatars.githubusercontent.com/u/61235555?s=40&v=4",path:"/ArnasDon/wacrm",ourl:"https://github.com/ArnasDon",url:"https://github.com/ArnasDon/wacrm",description:"",language:"TypeScript",stars:5350,forks:8506,starup:2507},{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:118509,forks:11689,starup:24688},{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:96782,forks:14834,starup:5687},{title:`Infisical /

      infisical`,owner:"Infisical",name:"infisical",avatar:"https://avatars.githubusercontent.com/u/62331820?s=40&v=4",path:"/Infisical/infisical",ourl:"https://github.com/Infisical",url:"https://github.com/Infisical/infisical",description:"",language:"TypeScript",stars:34651,forks:2803,starup:3806},{title:`arjun988 /

      blender-skills`,owner:"arjun988",name:"blender-skills",avatar:"https://avatars.githubusercontent.com/u/95240136?s=40&v=4",path:"/arjun988/blender-skills",ourl:"https://github.com/arjun988",url:"https://github.com/arjun988/blender-skills",description:"",language:"TypeScript",stars:10713,forks:884,starup:5114},{title:`immich-app /

      immich`,owner:"immich-app",name:"immich",avatar:"https://avatars.githubusercontent.com/u/27055614?s=40&v=4",path:"/immich-app/immich",ourl:"https://github.com/immich-app",url:"https://github.com/immich-app/immich",description:"",language:"TypeScript",stars:125075,forks:8186,starup:4775},{title:`KeygraphHQ /

      shannon`,owner:"KeygraphHQ",name:"shannon",avatar:"https://avatars.githubusercontent.com/u/178829317?s=40&v=4",path:"/KeygraphHQ/shannon",ourl:"https://github.com/KeygraphHQ",url:"https://github.com/KeygraphHQ/shannon",description:"",language:"TypeScript",stars:56627,forks:6666,starup:3975},{title:`motiondivision /

      motion`,owner:"motiondivision",name:"motion",avatar:"https://avatars.githubusercontent.com/u/7850794?s=40&v=4",path:"/motiondivision/motion",ourl:"https://github.com/motiondivision",url:"https://github.com/motiondivision/motion",description:"",language:"TypeScript",stars:38095,forks:1884,starup:2224},{title:`bookorbit /

      bookorbit`,owner:"bookorbit",name:"bookorbit",avatar:"https://avatars.githubusercontent.com/u/18559658?s=40&v=4",path:"/bookorbit/bookorbit",ourl:"https://github.com/bookorbit",url:"https://github.com/bookorbit/bookorbit",description:"",language:"TypeScript",stars:9356,forks:728,starup:2437},{title:`honojs /

      hono`,owner:"honojs",name:"hono",avatar:"https://avatars.githubusercontent.com/u/10682?s=40&v=4",path:"/honojs/hono",ourl:"https://github.com/honojs",url:"https://github.com/honojs/hono",description:"",language:"TypeScript",stars:33788,forks:1677,starup:876},{title:`shinyobjectz /

      raea`,owner:"shinyobjectz",name:"raea",avatar:"https://avatars.githubusercontent.com/u/198368214?s=40&v=4",path:"/shinyobjectz/raea",ourl:"https://github.com/shinyobjectz",url:"https://github.com/shinyobjectz/raea",description:"",language:"TypeScript",stars:10469,forks:743,starup:4944},{title:`THU-MAIC /

      OpenMAIC`,owner:"THU-MAIC",name:"OpenMAIC",avatar:"https://avatars.githubusercontent.com/u/18752201?s=40&v=4",path:"/THU-MAIC/OpenMAIC",ourl:"https://github.com/THU-MAIC",url:"https://github.com/THU-MAIC/OpenMAIC",description:"",language:"TypeScript",stars:49966,forks:7654,starup:4730},{title:`pascalorg /

      editor`,owner:"pascalorg",name:"editor",avatar:"https://avatars.githubusercontent.com/u/6551176?s=40&v=4",path:"/pascalorg/editor",ourl:"https://github.com/pascalorg",url:"https://github.com/pascalorg/editor",description:"",language:"TypeScript",stars:27181,forks:3410,starup:1326},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:120914,forks:19585,starup:35178},{title:`CodebuffAI /

      freebuff`,owner:"CodebuffAI",name:"freebuff",avatar:"https://avatars.githubusercontent.com/u/1593821?s=40&v=4",path:"/CodebuffAI/freebuff",ourl:"https://github.com/CodebuffAI",url:"https://github.com/CodebuffAI/freebuff",description:"",language:"TypeScript",stars:15336,forks:1694,starup:993},{title:`trpc /

      trpc`,owner:"trpc",name:"trpc",avatar:"https://avatars.githubusercontent.com/u/459267?s=40&v=4",path:"/trpc/trpc",ourl:"https://github.com/trpc",url:"https://github.com/trpc/trpc",description:"",language:"TypeScript",stars:41189,forks:1834,starup:565},{title:`CherryHQ /

      cherry-studio`,owner:"CherryHQ",name:"cherry-studio",avatar:"https://avatars.githubusercontent.com/u/8253512?s=40&v=4",path:"/CherryHQ/cherry-studio",ourl:"https://github.com/CherryHQ",url:"https://github.com/CherryHQ/cherry-studio",description:"",language:"TypeScript",stars:55072,forks:5539,starup:1268},{title:`ant-design /

      ant-design`,owner:"ant-design",name:"ant-design",avatar:"https://avatars.githubusercontent.com/u/507615?s=40&v=4",path:"/ant-design/ant-design",ourl:"https://github.com/ant-design",url:"https://github.com/ant-design/ant-design",description:"",language:"TypeScript",stars:100878,forks:54668,starup:554},{title:`sansan0 /

      TrendRadar`,owner:"sansan0",name:"TrendRadar",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/sansan0/TrendRadar",ourl:"https://github.com/sansan0",url:"https://github.com/sansan0/TrendRadar",description:"",language:"TypeScript",stars:65373,forks:25092,starup:1514}],"Vue-daily":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:512,forks:85186,starup:5},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22853,forks:1682,starup:12},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25733,forks:3112,starup:26},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27354,forks:1998,starup:13},{title:`meltano /

      hub`,owner:"meltano",name:"hub",avatar:"https://avatars.githubusercontent.com/u/27376735?s=40&v=4",path:"/meltano/hub",ourl:"https://github.com/meltano",url:"https://github.com/meltano/hub",description:"",language:"Vue",stars:66,forks:111,starup:0},{title:`vuejs /

      docs`,owner:"vuejs",name:"docs",avatar:"https://avatars.githubusercontent.com/u/499550?s=40&v=4",path:"/vuejs/docs",ourl:"https://github.com/vuejs",url:"https://github.com/vuejs/docs",description:"",language:"Vue",stars:3248,forks:5067,starup:2},{title:`OpenListTeam /

      OpenList-Desktop`,owner:"OpenListTeam",name:"OpenList-Desktop",avatar:"https://avatars.githubusercontent.com/u/96409857?s=40&v=4",path:"/OpenListTeam/OpenList-Desktop",ourl:"https://github.com/OpenListTeam",url:"https://github.com/OpenListTeam/OpenList-Desktop",description:"",language:"Vue",stars:1667,forks:86,starup:4},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3527,forks:141,starup:6},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21776,forks:3880,starup:0},{title:`aniyomiorg /

      aniyomi-website`,owner:"aniyomiorg",name:"aniyomi-website",avatar:"https://avatars.githubusercontent.com/u/10836780?s=40&v=4",path:"/aniyomiorg/aniyomi-website",ourl:"https://github.com/aniyomiorg",url:"https://github.com/aniyomiorg/aniyomi-website",description:"",language:"Vue",stars:243,forks:1310,starup:0},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2329,forks:567,starup:3},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4112,forks:629,starup:6},{title:`markterence /

      discord-quest-completer`,owner:"markterence",name:"discord-quest-completer",avatar:"https://avatars.githubusercontent.com/u/2003215?s=40&v=4",path:"/markterence/discord-quest-completer",ourl:"https://github.com/markterence",url:"https://github.com/markterence/discord-quest-completer",description:"",language:"Vue",stars:1074,forks:106,starup:2}],"Vue-weekly":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:512,forks:85186,starup:14},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27354,forks:1998,starup:79},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41660,forks:5684,starup:90},{title:`MoeKoeMusic /

      MoeKoeMusic`,owner:"MoeKoeMusic",name:"MoeKoeMusic",avatar:"https://avatars.githubusercontent.com/u/32321958?s=40&v=4",path:"/MoeKoeMusic/MoeKoeMusic",ourl:"https://github.com/MoeKoeMusic",url:"https://github.com/MoeKoeMusic/MoeKoeMusic",description:"",language:"Vue",stars:7524,forks:482,starup:65},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:327,forks:373,starup:8},{title:`wux1an /

      wxapkg`,owner:"wux1an",name:"wxapkg",avatar:"https://avatars.githubusercontent.com/u/87492350?s=40&v=4",path:"/wux1an/wxapkg",ourl:"https://github.com/wux1an",url:"https://github.com/wux1an/wxapkg",description:"",language:"Vue",stars:4539,forks:947,starup:26},{title:`Tokyo-Metro-Gov /

      covid19`,owner:"Tokyo-Metro-Gov",name:"covid19",avatar:"https://avatars.githubusercontent.com/u/16509?s=40&v=4",path:"/Tokyo-Metro-Gov/covid19",ourl:"https://github.com/Tokyo-Metro-Gov",url:"https://github.com/Tokyo-Metro-Gov/covid19",description:"",language:"Vue",stars:6155,forks:1849,starup:0},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22853,forks:1682,starup:80},{title:`ruxailab /

      RUXAILAB`,owner:"ruxailab",name:"RUXAILAB",avatar:"https://avatars.githubusercontent.com/u/43211581?s=40&v=4",path:"/ruxailab/RUXAILAB",ourl:"https://github.com/ruxailab",url:"https://github.com/ruxailab/RUXAILAB",description:"",language:"Vue",stars:212,forks:444,starup:7},{title:`WGDashboard /

      WGDashboard`,owner:"WGDashboard",name:"WGDashboard",avatar:"https://avatars.githubusercontent.com/u/25237201?s=40&v=4",path:"/WGDashboard/WGDashboard",ourl:"https://github.com/WGDashboard",url:"https://github.com/WGDashboard/WGDashboard",description:"",language:"Vue",stars:3831,forks:495,starup:8},{title:`vuejs /

      docs`,owner:"vuejs",name:"docs",avatar:"https://avatars.githubusercontent.com/u/499550?s=40&v=4",path:"/vuejs/docs",ourl:"https://github.com/vuejs",url:"https://github.com/vuejs/docs",description:"",language:"Vue",stars:3248,forks:5067,starup:3},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2906,forks:551,starup:14},{title:`mainsail-crew /

      mainsail`,owner:"mainsail-crew",name:"mainsail",avatar:"https://avatars.githubusercontent.com/u/8167632?s=40&v=4",path:"/mainsail-crew/mainsail",ourl:"https://github.com/mainsail-crew",url:"https://github.com/mainsail-crew/mainsail",description:"",language:"Vue",stars:2280,forks:646,starup:9},{title:`nextcloud-libraries /

      nextcloud-vue`,owner:"nextcloud-libraries",name:"nextcloud-vue",avatar:"https://avatars.githubusercontent.com/u/1855448?s=40&v=4",path:"/nextcloud-libraries/nextcloud-vue",ourl:"https://github.com/nextcloud-libraries",url:"https://github.com/nextcloud-libraries/nextcloud-vue",description:"",language:"Vue",stars:250,forks:119,starup:5},{title:`iview /

      iview`,owner:"iview",name:"iview",avatar:"https://avatars.githubusercontent.com/u/5370542?s=40&v=4",path:"/iview/iview",ourl:"https://github.com/iview",url:"https://github.com/iview/iview",description:"",language:"Vue",stars:23729,forks:4024,starup:7},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2329,forks:567,starup:30},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3527,forks:141,starup:24},{title:`cfw-guide /

      ios.cfw.guide`,owner:"cfw-guide",name:"ios.cfw.guide",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/cfw-guide/ios.cfw.guide",ourl:"https://github.com/cfw-guide",url:"https://github.com/cfw-guide/ios.cfw.guide",description:"",language:"Vue",stars:807,forks:285,starup:4},{title:`Tencent /

      tdesign-miniprogram`,owner:"Tencent",name:"tdesign-miniprogram",avatar:"https://avatars.githubusercontent.com/u/7017290?s=40&v=4",path:"/Tencent/tdesign-miniprogram",ourl:"https://github.com/Tencent",url:"https://github.com/Tencent/tdesign-miniprogram",description:"",language:"Vue",stars:1826,forks:354,starup:5},{title:`OpenListTeam /

      OpenList-Desktop`,owner:"OpenListTeam",name:"OpenList-Desktop",avatar:"https://avatars.githubusercontent.com/u/96409857?s=40&v=4",path:"/OpenListTeam/OpenList-Desktop",ourl:"https://github.com/OpenListTeam",url:"https://github.com/OpenListTeam/OpenList-Desktop",description:"",language:"Vue",stars:1667,forks:86,starup:24}],"Vue-monthly":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:512,forks:85186,starup:26},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22853,forks:1682,starup:317},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25733,forks:3112,starup:511},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4112,forks:629,starup:142},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2329,forks:567,starup:119},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2906,forks:551,starup:59},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27354,forks:1998,starup:283},{title:`ruxailab /

      RUXAILAB`,owner:"ruxailab",name:"RUXAILAB",avatar:"https://avatars.githubusercontent.com/u/43211581?s=40&v=4",path:"/ruxailab/RUXAILAB",ourl:"https://github.com/ruxailab",url:"https://github.com/ruxailab/RUXAILAB",description:"",language:"Vue",stars:212,forks:444,starup:18},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3574,forks:1081,starup:60},{title:`DependencyTrack /

      frontend`,owner:"DependencyTrack",name:"frontend",avatar:"https://avatars.githubusercontent.com/u/5693141?s=40&v=4",path:"/DependencyTrack/frontend",ourl:"https://github.com/DependencyTrack",url:"https://github.com/DependencyTrack/frontend",description:"",language:"Vue",stars:192,forks:294,starup:6},{title:`mainsail-crew /

      mainsail`,owner:"mainsail-crew",name:"mainsail",avatar:"https://avatars.githubusercontent.com/u/8167632?s=40&v=4",path:"/mainsail-crew/mainsail",ourl:"https://github.com/mainsail-crew",url:"https://github.com/mainsail-crew/mainsail",description:"",language:"Vue",stars:2280,forks:646,starup:27},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3527,forks:141,starup:135},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:327,forks:373,starup:11},{title:`leejet /

      sdcpp-webui`,owner:"leejet",name:"sdcpp-webui",avatar:"https://avatars.githubusercontent.com/u/31925346?s=40&v=4",path:"/leejet/sdcpp-webui",ourl:"https://github.com/leejet",url:"https://github.com/leejet/sdcpp-webui",description:"",language:"Vue",stars:27,forks:27,starup:6},{title:`hslr-s /

      sun-panel`,owner:"hslr-s",name:"sun-panel",avatar:"https://avatars.githubusercontent.com/u/38825747?s=40&v=4",path:"/hslr-s/sun-panel",ourl:"https://github.com/hslr-s",url:"https://github.com/hslr-s/sun-panel",description:"",language:"Vue",stars:5476,forks:638,starup:81},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21776,forks:3880,starup:65},{title:`fluidd-core /

      fluidd`,owner:"fluidd-core",name:"fluidd",avatar:"https://avatars.githubusercontent.com/u/85504?s=40&v=4",path:"/fluidd-core/fluidd",ourl:"https://github.com/fluidd-core",url:"https://github.com/fluidd-core/fluidd",description:"",language:"Vue",stars:1880,forks:640,starup:26},{title:`Tencent /

      tdesign-miniprogram`,owner:"Tencent",name:"tdesign-miniprogram",avatar:"https://avatars.githubusercontent.com/u/7017290?s=40&v=4",path:"/Tencent/tdesign-miniprogram",ourl:"https://github.com/Tencent",url:"https://github.com/Tencent/tdesign-miniprogram",description:"",language:"Vue",stars:1826,forks:354,starup:19},{title:`vuejs /

      docs`,owner:"vuejs",name:"docs",avatar:"https://avatars.githubusercontent.com/u/499550?s=40&v=4",path:"/vuejs/docs",ourl:"https://github.com/vuejs",url:"https://github.com/vuejs/docs",description:"",language:"Vue",stars:3248,forks:5067,starup:10},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41660,forks:5684,starup:341},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14498,forks:2213,starup:28},{title:`TeamPiped /

      Piped`,owner:"TeamPiped",name:"Piped",avatar:"https://avatars.githubusercontent.com/u/20838718?s=40&v=4",path:"/TeamPiped/Piped",ourl:"https://github.com/TeamPiped",url:"https://github.com/TeamPiped/Piped",description:"",language:"Vue",stars:10354,forks:907,starup:48}]},mt=S({__name:"index",setup(y){const{view:r,dateRange:o,language:s,color:i}=Q(),l=W(()=>b(Z[`${s.value}-${o.value}`]));D("color",i),D("data",l);function b(u){return u.sort((a,n)=>n.starup-a.starup)}return(u,a)=>{const n=I,g=O,m=M,d=J,t=F,e=G,k=P,w=q,C=E;return c(),A("div",null,[v(d,null,{default:T(()=>[v(n,{modelValue:h(o),"onUpdate:modelValue":a[0]||(a[0]=p=>x(o)?o.value=p:null)},null,8,["modelValue"]),v(g,{modelValue:h(s),"onUpdate:modelValue":a[1]||(a[1]=p=>x(s)?s.value=p:null)},null,8,["modelValue"]),v(m,{modelValue:h(r),"onUpdate:modelValue":a[2]||(a[2]=p=>x(r)?r.value=p:null),"show-starup":!0},null,8,["modelValue"])]),_:1}),v(X,{name:"fade-top",mode:"out-in"},{default:T(()=>[h(r)==="list"?(c(),f(e,{key:0},{icons:T(({repo:p})=>[v(t,{title:"starup",icon:"i-ph:star-half-bold",text:p.starup,"text-red":""},null,8,["text"])]),_:1})):h(r)==="table"?(c(),f(k,{key:1,"has-starup":""})):h(r)==="chart"?(c(),f(w,{key:2})):(c(),f(C,{key:3,data:h(l)},null,8,["data"]))]),_:1})])}}});export{mt as default};
