import R from"./CHyIOTnW.js";import L from"./CVbc_MGt.js";import M from"./DejmNHao.js";import P from"./B78cJLwb.js";import F from"./CLWJ2jqG.js";import z from"./QNj3iXDy.js";import O from"./BOpa-PIG.js";import{d as j}from"./KQwPfV-1.js";import{s as U,a as V,b as C,u as D,i as E,c as G}from"./D5AekMi6.js";import{i as S,p as Y,a5 as I,D as c,f as A,w as H,S as $,h as b,a6 as T,T as q,q as x,U as h,d as f,a as B,H as _}from"./B_4UwRqs.js";import"./D01tANBg.js";import"./p2-M2djV.js";import"./CqC-g8pF.js";import"./B0FwLhFN.js";import"./CSf81y84.js";const K=S({__name:"Chart",setup(k){const r=Y("data"),o=[{name:"stars",color:"rgb(159 ,224 ,128"},{name:"forks",color:"rgb(249 ,200 ,88"},{name:"starup",color:"rgb(238 ,102 ,102"}].map(U),s=V("趋势仓库总指标排行榜",o);function i(u){const a=j(u);a.sort((t,e)=>{const y=t.starup+t.stars+t.forks,w=e.starup+e.stars+e.forks;return y-w});const[n,g,m,d]=a.reduce((t,e)=>(t[0].push(e.stars),t[1].push(e.forks),t[2].push(e.starup),t[3].push(`${e.owner}/${e.name}`),t),[[],[],[],[]]);s.value.yAxis.data=d,s.value.series[0].data=n,s.value.series[1].data=g,s.value.series[2].data=m}const{domRef:l}=C(s,D);I(r,()=>{i(r.value)},{deep:!0,immediate:!0});const v=`${100+r.value.length*40}px`;return(u,a)=>(c(),A("div",{ref_key:"chartRef",ref:l,style:H({height:v})},null,4))}}),Z=Object.assign(K,{__name:"TrendChart"}),Q=S({__name:"StarupChart",props:{data:{}},setup(k){const r=k,{data:o}=$(r),i=V("Star飙升榜",[{name:"starup",type:"bar",showBackground:!0,barWidth:20,label:{color:"#fff",show:!0},emphasis:{focus:"series"}}]),{domRef:l}=C(i,D);function v(a){const n=j(a);n.sort((t,e)=>t.starup-e.starup);const g=["rgb(159 ,224 ,128","rgb(249 ,200 ,88","rgb(238 ,102 ,102","rgb(129 ,140 ,248","rgba(156,107,211","rgba(248,195,248","rgba(100,255,249","rgba(244 ,114 ,182","rgba(255, 70 ,21","rgba(72 ,144 ,255"],m=[],d=n.map((t,e)=>(m.push(`${t.owner}/${t.name}`),{value:t.starup,name:`${t.owner}/${t.name}`,itemStyle:E(g[e%g.length])}));i.value.series[0].data=d,i.value.yAxis.data=m}I(o,()=>{v(o.value)},{deep:!0,immediate:!0});const u=`${100+o.value.length*40}px`;return(a,n)=>(c(),A("div",{ref_key:"chartRef",ref:l,style:H({height:u})},null,4))}}),X=Object.assign(Q,{__name:"TrendStarupChart"}),W={"JavaScript-daily":[{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:9647,forks:1236,starup:621},{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:41642,forks:2766,starup:794},{title:`addyosmani /

      agent-skills`,owner:"addyosmani",name:"agent-skills",avatar:"https://avatars.githubusercontent.com/u/110953?s=40&v=4",path:"/addyosmani/agent-skills",ourl:"https://github.com/addyosmani",url:"https://github.com/addyosmani/agent-skills",description:"",language:"JavaScript",stars:125221,forks:13056,starup:348},{title:`maboloshi /

      github-chinese`,owner:"maboloshi",name:"github-chinese",avatar:"https://avatars.githubusercontent.com/u/7850715?s=40&v=4",path:"/maboloshi/github-chinese",ourl:"https://github.com/maboloshi",url:"https://github.com/maboloshi/github-chinese",description:"",language:"JavaScript",stars:41039,forks:2245,starup:136},{title:`jonobr1 /

      two.js`,owner:"jonobr1",name:"two.js",avatar:"https://avatars.githubusercontent.com/u/220033?s=40&v=4",path:"/jonobr1/two.js",ourl:"https://github.com/jonobr1",url:"https://github.com/jonobr1/two.js",description:"",language:"JavaScript",stars:8996,forks:508,starup:54},{title:`mattdesl /

      gifenc`,owner:"mattdesl",name:"gifenc",avatar:"https://avatars.githubusercontent.com/u/1383811?s=40&v=4",path:"/mattdesl/gifenc",ourl:"https://github.com/mattdesl",url:"https://github.com/mattdesl/gifenc",description:"",language:"JavaScript",stars:571,forks:53,starup:47},{title:`DefiLlama /

      DefiLlama-Adapters`,owner:"DefiLlama",name:"DefiLlama-Adapters",avatar:"https://avatars.githubusercontent.com/u/99907941?s=40&v=4",path:"/DefiLlama/DefiLlama-Adapters",ourl:"https://github.com/DefiLlama",url:"https://github.com/DefiLlama/DefiLlama-Adapters",description:"",language:"JavaScript",stars:1283,forks:8138,starup:0}],"JavaScript-weekly":[{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:41642,forks:2766,starup:5826},{title:`DietrichGebert /

      ponytail`,owner:"DietrichGebert",name:"ponytail",avatar:"https://avatars.githubusercontent.com/u/137048761?s=40&v=4",path:"/DietrichGebert/ponytail",ourl:"https://github.com/DietrichGebert",url:"https://github.com/DietrichGebert/ponytail",description:"",language:"JavaScript",stars:214432,forks:12739,starup:6805},{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:9647,forks:1236,starup:876},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:111315,forks:7646,starup:4680},{title:`cloudflare /

      security-audit-skill`,owner:"cloudflare",name:"security-audit-skill",avatar:"https://avatars.githubusercontent.com/u/9935415?s=40&v=4",path:"/cloudflare/security-audit-skill",ourl:"https://github.com/cloudflare",url:"https://github.com/cloudflare/security-audit-skill",description:"",language:"JavaScript",stars:88205,forks:6261,starup:4728},{title:`serhii-londar /

      open-source-mac-os-apps`,owner:"serhii-londar",name:"open-source-mac-os-apps",avatar:"https://avatars.githubusercontent.com/u/15808174?s=40&v=4",path:"/serhii-londar/open-source-mac-os-apps",ourl:"https://github.com/serhii-londar",url:"https://github.com/serhii-londar/open-source-mac-os-apps",description:"",language:"JavaScript",stars:52371,forks:3783,starup:660},{title:`is-a-dev /

      register`,owner:"is-a-dev",name:"register",avatar:"https://avatars.githubusercontent.com/u/76603072?s=40&v=4",path:"/is-a-dev/register",ourl:"https://github.com/is-a-dev",url:"https://github.com/is-a-dev/register",description:"",language:"JavaScript",stars:12161,forks:38682,starup:151},{title:`jackwener /

      OpenCLI`,owner:"jackwener",name:"OpenCLI",avatar:"https://avatars.githubusercontent.com/u/30525741?s=40&v=4",path:"/jackwener/OpenCLI",ourl:"https://github.com/jackwener",url:"https://github.com/jackwener/OpenCLI",description:"",language:"JavaScript",stars:33534,forks:3273,starup:803},{title:`projectdiscovery /

      nuclei-templates`,owner:"projectdiscovery",name:"nuclei-templates",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/projectdiscovery/nuclei-templates",ourl:"https://github.com/projectdiscovery",url:"https://github.com/projectdiscovery/nuclei-templates",description:"",language:"JavaScript",stars:13574,forks:3851,starup:79},{title:`InukaAsith /

      TwinDesk`,owner:"InukaAsith",name:"TwinDesk",avatar:"https://avatars.githubusercontent.com/u/70461117?s=40&v=4",path:"/InukaAsith/TwinDesk",ourl:"https://github.com/InukaAsith",url:"https://github.com/InukaAsith/TwinDesk",description:"",language:"JavaScript",stars:6589,forks:579,starup:527},{title:`citrolabs /

      ego-lite`,owner:"citrolabs",name:"ego-lite",avatar:"https://avatars.githubusercontent.com/u/8353464?s=40&v=4",path:"/citrolabs/ego-lite",ourl:"https://github.com/citrolabs",url:"https://github.com/citrolabs/ego-lite",description:"",language:"JavaScript",stars:28212,forks:1588,starup:1273}],"JavaScript-monthly":[{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:41642,forks:2766,starup:7104},{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:9647,forks:1236,starup:1138},{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:66680,forks:9966,starup:6184},{title:`DietrichGebert /

      ponytail`,owner:"DietrichGebert",name:"ponytail",avatar:"https://avatars.githubusercontent.com/u/137048761?s=40&v=4",path:"/DietrichGebert/ponytail",ourl:"https://github.com/DietrichGebert",url:"https://github.com/DietrichGebert/ponytail",description:"",language:"JavaScript",stars:214432,forks:12739,starup:23289},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:121372,forks:37314,starup:2953},{title:`affaan-m /

      ECC`,owner:"affaan-m",name:"ECC",avatar:"https://avatars.githubusercontent.com/u/124439313?s=40&v=4",path:"/affaan-m/ECC",ourl:"https://github.com/affaan-m",url:"https://github.com/affaan-m/ECC",description:"",language:"JavaScript",stars:323789,forks:47362,starup:20889},{title:`vercel-labs /

      agent-skills`,owner:"vercel-labs",name:"agent-skills",avatar:"https://avatars.githubusercontent.com/u/66901228?s=40&v=4",path:"/vercel-labs/agent-skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/agent-skills",description:"",language:"JavaScript",stars:35998,forks:3160,starup:1970},{title:`zarazhangrui /

      frontend-slides`,owner:"zarazhangrui",name:"frontend-slides",avatar:"https://avatars.githubusercontent.com/u/153693696?s=40&v=4",path:"/zarazhangrui/frontend-slides",ourl:"https://github.com/zarazhangrui",url:"https://github.com/zarazhangrui/frontend-slides",description:"",language:"JavaScript",stars:34598,forks:2615,starup:2287},{title:`citrolabs /

      ego-lite`,owner:"citrolabs",name:"ego-lite",avatar:"https://avatars.githubusercontent.com/u/8353464?s=40&v=4",path:"/citrolabs/ego-lite",ourl:"https://github.com/citrolabs",url:"https://github.com/citrolabs/ego-lite",description:"",language:"JavaScript",stars:28212,forks:1588,starup:5235},{title:`asgeirtj /

      system_prompts_leaks`,owner:"asgeirtj",name:"system_prompts_leaks",avatar:"https://avatars.githubusercontent.com/u/27446620?s=40&v=4",path:"/asgeirtj/system_prompts_leaks",ourl:"https://github.com/asgeirtj",url:"https://github.com/asgeirtj/system_prompts_leaks",description:"",language:"JavaScript",stars:74753,forks:12198,starup:3423},{title:`jackwener /

      OpenCLI`,owner:"jackwener",name:"OpenCLI",avatar:"https://avatars.githubusercontent.com/u/30525741?s=40&v=4",path:"/jackwener/OpenCLI",ourl:"https://github.com/jackwener",url:"https://github.com/jackwener/OpenCLI",description:"",language:"JavaScript",stars:33534,forks:3273,starup:2516},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:111315,forks:7646,starup:14683}],"TypeScript-daily":[{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:108019,forks:10175,starup:2126},{title:`twobirdsfly /

      Hentai-Park`,owner:"twobirdsfly",name:"Hentai-Park",avatar:"https://avatars.githubusercontent.com/u/96719161?s=40&v=4",path:"/twobirdsfly/Hentai-Park",ourl:"https://github.com/twobirdsfly",url:"https://github.com/twobirdsfly/Hentai-Park",description:"",language:"TypeScript",stars:18440,forks:2162,starup:1859},{title:`motiondivision /

      motion`,owner:"motiondivision",name:"motion",avatar:"https://avatars.githubusercontent.com/u/7850794?s=40&v=4",path:"/motiondivision/motion",ourl:"https://github.com/motiondivision",url:"https://github.com/motiondivision/motion",description:"",language:"TypeScript",stars:36740,forks:1748,starup:128},{title:`jitsi /

      jitsi-meet`,owner:"jitsi",name:"jitsi-meet",avatar:"https://avatars.githubusercontent.com/u/317464?s=40&v=4",path:"/jitsi/jitsi-meet",ourl:"https://github.com/jitsi",url:"https://github.com/jitsi/jitsi-meet",description:"",language:"TypeScript",stars:30435,forks:8200,starup:16},{title:`ionic-team /

      ionic-framework`,owner:"ionic-team",name:"ionic-framework",avatar:"https://avatars.githubusercontent.com/u/6577830?s=40&v=4",path:"/ionic-team/ionic-framework",ourl:"https://github.com/ionic-team",url:"https://github.com/ionic-team/ionic-framework",description:"",language:"TypeScript",stars:52814,forks:13296,starup:6},{title:`sqfcyily /

      deva`,owner:"sqfcyily",name:"deva",avatar:"https://avatars.githubusercontent.com/u/38500955?s=40&v=4",path:"/sqfcyily/deva",ourl:"https://github.com/sqfcyily",url:"https://github.com/sqfcyily/deva",description:"",language:"TypeScript",stars:2329,forks:549,starup:84},{title:`elastic /

      kibana`,owner:"elastic",name:"kibana",avatar:"https://avatars.githubusercontent.com/u/42973632?s=40&v=4",path:"/elastic/kibana",ourl:"https://github.com/elastic",url:"https://github.com/elastic/kibana",description:"",language:"TypeScript",stars:21428,forks:8673,starup:4},{title:`konvajs /

      konva`,owner:"konvajs",name:"konva",avatar:"https://avatars.githubusercontent.com/u/1443320?s=40&v=4",path:"/konvajs/konva",ourl:"https://github.com/konvajs",url:"https://github.com/konvajs/konva",description:"",language:"TypeScript",stars:15285,forks:1120,starup:43},{title:`koush /

      scrypted`,owner:"koush",name:"scrypted",avatar:"https://avatars.githubusercontent.com/u/73924?s=40&v=4",path:"/koush/scrypted",ourl:"https://github.com/koush",url:"https://github.com/koush/scrypted",description:"",language:"TypeScript",stars:6299,forks:473,starup:50},{title:`promptfoo /

      promptfoo`,owner:"promptfoo",name:"promptfoo",avatar:"https://avatars.githubusercontent.com/u/7235481?s=40&v=4",path:"/promptfoo/promptfoo",ourl:"https://github.com/promptfoo",url:"https://github.com/promptfoo/promptfoo",description:"",language:"TypeScript",stars:28498,forks:3053,starup:52},{title:`ant-design /

      ant-design`,owner:"ant-design",name:"ant-design",avatar:"https://avatars.githubusercontent.com/u/507615?s=40&v=4",path:"/ant-design/ant-design",ourl:"https://github.com/ant-design",url:"https://github.com/ant-design/ant-design",description:"",language:"TypeScript",stars:100615,forks:54598,starup:16},{title:`motion-canvas /

      motion-canvas`,owner:"motion-canvas",name:"motion-canvas",avatar:"https://avatars.githubusercontent.com/u/64662184?s=40&v=4",path:"/motion-canvas/motion-canvas",ourl:"https://github.com/motion-canvas",url:"https://github.com/motion-canvas/motion-canvas",description:"",language:"TypeScript",stars:21197,forks:1067,starup:77},{title:`nuxt /

      nuxt`,owner:"nuxt",name:"nuxt",avatar:"https://avatars.githubusercontent.com/u/28706372?s=40&v=4",path:"/nuxt/nuxt",ourl:"https://github.com/nuxt",url:"https://github.com/nuxt/nuxt",description:"",language:"TypeScript",stars:61134,forks:5854,starup:4}],"TypeScript-weekly":[{title:`twobirdsfly /

      Hentai-Park`,owner:"twobirdsfly",name:"Hentai-Park",avatar:"https://avatars.githubusercontent.com/u/96719161?s=40&v=4",path:"/twobirdsfly/Hentai-Park",ourl:"https://github.com/twobirdsfly",url:"https://github.com/twobirdsfly/Hentai-Park",description:"",language:"TypeScript",stars:18440,forks:2162,starup:11968},{title:`MiniMax-AI /

      minimax-code`,owner:"MiniMax-AI",name:"minimax-code",avatar:"https://avatars.githubusercontent.com/u/45447813?s=40&v=4",path:"/MiniMax-AI/minimax-code",ourl:"https://github.com/MiniMax-AI",url:"https://github.com/MiniMax-AI/minimax-code",description:"",language:"TypeScript",stars:3663,forks:441,starup:1218},{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:95148,forks:14789,starup:3337},{title:`PurpleDoubleD /

      locally-uncensored`,owner:"PurpleDoubleD",name:"locally-uncensored",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/PurpleDoubleD/locally-uncensored",ourl:"https://github.com/PurpleDoubleD",url:"https://github.com/PurpleDoubleD/locally-uncensored",description:"",language:"TypeScript",stars:9544,forks:1225,starup:3996},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:188102,forks:12129,starup:19879},{title:`ArnasDon /

      wacrm`,owner:"ArnasDon",name:"wacrm",avatar:"https://avatars.githubusercontent.com/u/61235555?s=40&v=4",path:"/ArnasDon/wacrm",ourl:"https://github.com/ArnasDon",url:"https://github.com/ArnasDon/wacrm",description:"",language:"TypeScript",stars:4884,forks:8055,starup:923},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:25552,forks:2963,starup:2753},{title:`bookorbit /

      bookorbit`,owner:"bookorbit",name:"bookorbit",avatar:"https://avatars.githubusercontent.com/u/18559658?s=40&v=4",path:"/bookorbit/bookorbit",ourl:"https://github.com/bookorbit",url:"https://github.com/bookorbit/bookorbit",description:"",language:"TypeScript",stars:8122,forks:613,starup:934},{title:`genspark-ai /

      genoffice`,owner:"genspark-ai",name:"genoffice",avatar:"https://avatars.githubusercontent.com/u/127435065?s=40&v=4",path:"/genspark-ai/genoffice",ourl:"https://github.com/genspark-ai",url:"https://github.com/genspark-ai/genoffice",description:"",language:"TypeScript",stars:15093,forks:2019,starup:1475},{title:`KeygraphHQ /

      shannon`,owner:"KeygraphHQ",name:"shannon",avatar:"https://avatars.githubusercontent.com/u/178829317?s=40&v=4",path:"/KeygraphHQ/shannon",ourl:"https://github.com/KeygraphHQ",url:"https://github.com/KeygraphHQ/shannon",description:"",language:"TypeScript",stars:54572,forks:6673,starup:1664},{title:`garrytan /

      gstack`,owner:"garrytan",name:"gstack",avatar:"https://avatars.githubusercontent.com/u/19957?s=40&v=4",path:"/garrytan/gstack",ourl:"https://github.com/garrytan",url:"https://github.com/garrytan/gstack",description:"",language:"TypeScript",stars:144310,forks:21428,starup:1378},{title:`THU-MAIC /

      OpenMAIC`,owner:"THU-MAIC",name:"OpenMAIC",avatar:"https://avatars.githubusercontent.com/u/18752201?s=40&v=4",path:"/THU-MAIC/OpenMAIC",ourl:"https://github.com/THU-MAIC",url:"https://github.com/THU-MAIC/OpenMAIC",description:"",language:"TypeScript",stars:47580,forks:7303,starup:1287},{title:`Marker-Inc-Korea /

      AutoRAG`,owner:"Marker-Inc-Korea",name:"AutoRAG",avatar:"https://avatars.githubusercontent.com/u/28955029?s=40&v=4",path:"/Marker-Inc-Korea/AutoRAG",ourl:"https://github.com/Marker-Inc-Korea",url:"https://github.com/Marker-Inc-Korea/AutoRAG",description:"",language:"TypeScript",stars:7024,forks:608,starup:561},{title:`arjun988 /

      blender-skills`,owner:"arjun988",name:"blender-skills",avatar:"https://avatars.githubusercontent.com/u/95240136?s=40&v=4",path:"/arjun988/blender-skills",ourl:"https://github.com/arjun988",url:"https://github.com/arjun988/blender-skills",description:"",language:"TypeScript",stars:8273,forks:692,starup:1688},{title:`openclaw /

      openclaw`,owner:"openclaw",name:"openclaw",avatar:"https://avatars.githubusercontent.com/u/58493?s=40&v=4",path:"/openclaw/openclaw",ourl:"https://github.com/openclaw",url:"https://github.com/openclaw/openclaw",description:"",language:"TypeScript",stars:396298,forks:83222,starup:801},{title:`honojs /

      hono`,owner:"honojs",name:"hono",avatar:"https://avatars.githubusercontent.com/u/10682?s=40&v=4",path:"/honojs/hono",ourl:"https://github.com/honojs",url:"https://github.com/honojs/hono",description:"",language:"TypeScript",stars:33393,forks:1596,starup:135},{title:`fluxerapp /

      fluxer`,owner:"fluxerapp",name:"fluxer",avatar:"https://avatars.githubusercontent.com/u/241303489?s=40&v=4",path:"/fluxerapp/fluxer",ourl:"https://github.com/fluxerapp",url:"https://github.com/fluxerapp/fluxer",description:"",language:"TypeScript",stars:11715,forks:940,starup:272},{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:108019,forks:10175,starup:9046},{title:`ahmedkhaleel2004 /

      gitdiagram`,owner:"ahmedkhaleel2004",name:"gitdiagram",avatar:"https://avatars.githubusercontent.com/u/111161052?s=40&v=4",path:"/ahmedkhaleel2004/gitdiagram",ourl:"https://github.com/ahmedkhaleel2004",url:"https://github.com/ahmedkhaleel2004/gitdiagram",description:"",language:"TypeScript",stars:20170,forks:1524,starup:809},{title:`netease-youdao /

      LobsterAI`,owner:"netease-youdao",name:"LobsterAI",avatar:"https://avatars.githubusercontent.com/u/263803556?s=40&v=4",path:"/netease-youdao/LobsterAI",ourl:"https://github.com/netease-youdao",url:"https://github.com/netease-youdao/LobsterAI",description:"",language:"TypeScript",stars:6757,forks:1072,starup:500}],"TypeScript-monthly":[{title:`google-labs-code /

      stitch-skills`,owner:"google-labs-code",name:"stitch-skills",avatar:"https://avatars.githubusercontent.com/u/43076783?s=40&v=4",path:"/google-labs-code/stitch-skills",ourl:"https://github.com/google-labs-code",url:"https://github.com/google-labs-code/stitch-skills",description:"",language:"TypeScript",stars:18253,forks:1823,starup:9279},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:102561,forks:17235,starup:41116},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:25552,forks:2963,starup:8931},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:188103,forks:12129,starup:60391},{title:`firecrawl /

      firecrawl`,owner:"firecrawl",name:"firecrawl",avatar:"https://avatars.githubusercontent.com/u/20311743?s=40&v=4",path:"/firecrawl/firecrawl",ourl:"https://github.com/firecrawl",url:"https://github.com/firecrawl/firecrawl",description:"",language:"TypeScript",stars:220972,forks:11639,starup:19557},{title:`arjun988 /

      blender-skills`,owner:"arjun988",name:"blender-skills",avatar:"https://avatars.githubusercontent.com/u/95240136?s=40&v=4",path:"/arjun988/blender-skills",ourl:"https://github.com/arjun988",url:"https://github.com/arjun988/blender-skills",description:"",language:"TypeScript",stars:8273,forks:692,starup:4544},{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:108019,forks:10175,starup:22354},{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/55152006?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:24134,forks:1663,starup:8799},{title:`backnotprop /

      plannotator`,owner:"backnotprop",name:"plannotator",avatar:"https://avatars.githubusercontent.com/u/7244317?s=40&v=4",path:"/backnotprop/plannotator",ourl:"https://github.com/backnotprop",url:"https://github.com/backnotprop/plannotator",description:"",language:"TypeScript",stars:17458,forks:1413,starup:5754},{title:`microsoft /

      playwright`,owner:"microsoft",name:"playwright",avatar:"https://avatars.githubusercontent.com/u/883973?s=40&v=4",path:"/microsoft/playwright",ourl:"https://github.com/microsoft",url:"https://github.com/microsoft/playwright",description:"",language:"TypeScript",stars:102655,forks:7203,starup:2549},{title:`THU-MAIC /

      OpenMAIC`,owner:"THU-MAIC",name:"OpenMAIC",avatar:"https://avatars.githubusercontent.com/u/18752201?s=40&v=4",path:"/THU-MAIC/OpenMAIC",ourl:"https://github.com/THU-MAIC",url:"https://github.com/THU-MAIC/OpenMAIC",description:"",language:"TypeScript",stars:47580,forks:7303,starup:4001},{title:`vercel-labs /

      skills`,owner:"vercel-labs",name:"skills",avatar:"https://avatars.githubusercontent.com/u/32676955?s=40&v=4",path:"/vercel-labs/skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/skills",description:"",language:"TypeScript",stars:43899,forks:3946,starup:4445},{title:`getpaseo /

      paseo`,owner:"getpaseo",name:"paseo",avatar:"https://avatars.githubusercontent.com/u/711886?s=40&v=4",path:"/getpaseo/paseo",ourl:"https://github.com/getpaseo",url:"https://github.com/getpaseo/paseo",description:"",language:"TypeScript",stars:28221,forks:3511,starup:4235},{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:95148,forks:14789,starup:4533},{title:`tashfeenahmed /

      freellmapi`,owner:"tashfeenahmed",name:"freellmapi",avatar:"https://avatars.githubusercontent.com/u/9307356?s=40&v=4",path:"/tashfeenahmed/freellmapi",ourl:"https://github.com/tashfeenahmed",url:"https://github.com/tashfeenahmed/freellmapi",description:"",language:"TypeScript",stars:66068,forks:9936,starup:13412},{title:`upstash /

      context7`,owner:"upstash",name:"context7",avatar:"https://avatars.githubusercontent.com/u/101020733?s=40&v=4",path:"/upstash/context7",ourl:"https://github.com/upstash",url:"https://github.com/upstash/context7",description:"",language:"TypeScript",stars:66501,forks:3381,starup:1759},{title:`yc-software /

      qm`,owner:"yc-software",name:"qm",avatar:"https://avatars.githubusercontent.com/u/5395217?s=40&v=4",path:"/yc-software/qm",ourl:"https://github.com/yc-software",url:"https://github.com/yc-software/qm",description:"",language:"TypeScript",stars:16647,forks:2064,starup:973},{title:`a2ui-project /

      a2ui`,owner:"a2ui-project",name:"a2ui",avatar:"https://avatars.githubusercontent.com/u/8867023?s=40&v=4",path:"/a2ui-project/a2ui",ourl:"https://github.com/a2ui-project",url:"https://github.com/a2ui-project/a2ui",description:"",language:"TypeScript",stars:19826,forks:1582,starup:2400}],"Vue-daily":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:489,forks:81076,starup:1},{title:`mainsail-crew /

      mainsail`,owner:"mainsail-crew",name:"mainsail",avatar:"https://avatars.githubusercontent.com/u/8167632?s=40&v=4",path:"/mainsail-crew/mainsail",ourl:"https://github.com/mainsail-crew",url:"https://github.com/mainsail-crew/mainsail",description:"",language:"Vue",stars:2262,forks:639,starup:1},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3551,forks:1064,starup:4},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25495,forks:3089,starup:25},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:317,forks:372,starup:0},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22723,forks:1651,starup:6},{title:`aniyomiorg /

      aniyomi-website`,owner:"aniyomiorg",name:"aniyomi-website",avatar:"https://avatars.githubusercontent.com/u/10836780?s=40&v=4",path:"/aniyomiorg/aniyomi-website",ourl:"https://github.com/aniyomiorg",url:"https://github.com/aniyomiorg/aniyomi-website",description:"",language:"Vue",stars:243,forks:1288,starup:0},{title:`Tencent /

      tdesign-miniprogram`,owner:"Tencent",name:"tdesign-miniprogram",avatar:"https://avatars.githubusercontent.com/u/7017290?s=40&v=4",path:"/Tencent/tdesign-miniprogram",ourl:"https://github.com/Tencent",url:"https://github.com/Tencent/tdesign-miniprogram",description:"",language:"Vue",stars:1816,forks:349,starup:0},{title:`ElemeFE /

      element`,owner:"ElemeFE",name:"element",avatar:"https://avatars.githubusercontent.com/u/10095631?s=40&v=4",path:"/ElemeFE/element",ourl:"https://github.com/ElemeFE",url:"https://github.com/ElemeFE/element",description:"",language:"Vue",stars:53947,forks:14319,starup:1},{title:`geekgeekrun /

      geekgeekrun`,owner:"geekgeekrun",name:"geekgeekrun",avatar:"https://avatars.githubusercontent.com/u/166113191?s=40&v=4",path:"/geekgeekrun/geekgeekrun",ourl:"https://github.com/geekgeekrun",url:"https://github.com/geekgeekrun/geekgeekrun",description:"",language:"Vue",stars:3426,forks:243,starup:13},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4026,forks:619,starup:8},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21754,forks:3882,starup:1},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27223,forks:1987,starup:3},{title:`pipipi-pikachu /

      PPTist`,owner:"pipipi-pikachu",name:"PPTist",avatar:"https://avatars.githubusercontent.com/u/22936489?s=40&v=4",path:"/pipipi-pikachu/PPTist",ourl:"https://github.com/pipipi-pikachu",url:"https://github.com/pipipi-pikachu/PPTist",description:"",language:"Vue",stars:9548,forks:1782,starup:5},{title:`PanJiaChen /

      vue-element-admin`,owner:"PanJiaChen",name:"vue-element-admin",avatar:"https://avatars.githubusercontent.com/u/8121621?s=40&v=4",path:"/PanJiaChen/vue-element-admin",ourl:"https://github.com/PanJiaChen",url:"https://github.com/PanJiaChen/vue-element-admin",description:"",language:"Vue",stars:90045,forks:30101,starup:1},{title:`yangzongzhuan /

      RuoYi-Vue3`,owner:"yangzongzhuan",name:"RuoYi-Vue3",avatar:"https://avatars.githubusercontent.com/u/19240310?s=40&v=4",path:"/yangzongzhuan/RuoYi-Vue3",ourl:"https://github.com/yangzongzhuan",url:"https://github.com/yangzongzhuan/RuoYi-Vue3",description:"",language:"Vue",stars:6821,forks:2515,starup:2},{title:`hefengxian /

      my-ielts`,owner:"hefengxian",name:"my-ielts",avatar:"https://avatars.githubusercontent.com/u/4338497?s=40&v=4",path:"/hefengxian/my-ielts",ourl:"https://github.com/hefengxian",url:"https://github.com/hefengxian/my-ielts",description:"",language:"Vue",stars:4611,forks:509,starup:17},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2881,forks:529,starup:3},{title:`iview /

      iview`,owner:"iview",name:"iview",avatar:"https://avatars.githubusercontent.com/u/5370542?s=40&v=4",path:"/iview/iview",ourl:"https://github.com/iview",url:"https://github.com/iview/iview",description:"",language:"Vue",stars:23729,forks:4030,starup:1},{title:`cfw-guide /

      ios.cfw.guide`,owner:"cfw-guide",name:"ios.cfw.guide",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/cfw-guide/ios.cfw.guide",ourl:"https://github.com/cfw-guide",url:"https://github.com/cfw-guide/ios.cfw.guide",description:"",language:"Vue",stars:803,forks:276,starup:4},{title:`HuLaSpark /

      HuLa`,owner:"HuLaSpark",name:"HuLa",avatar:"https://avatars.githubusercontent.com/u/87641407?s=40&v=4",path:"/HuLaSpark/HuLa",ourl:"https://github.com/HuLaSpark",url:"https://github.com/HuLaSpark/HuLa",description:"",language:"Vue",stars:7903,forks:1085,starup:1}],"Vue-weekly":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:489,forks:81076,starup:4},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2881,forks:529,starup:14},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22723,forks:1651,starup:73},{title:`fluidd-core /

      fluidd`,owner:"fluidd-core",name:"fluidd",avatar:"https://avatars.githubusercontent.com/u/85504?s=40&v=4",path:"/fluidd-core/fluidd",ourl:"https://github.com/fluidd-core",url:"https://github.com/fluidd-core/fluidd",description:"",language:"Vue",stars:1863,forks:635,starup:4},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25495,forks:3089,starup:118},{title:`mainsail-crew /

      mainsail`,owner:"mainsail-crew",name:"mainsail",avatar:"https://avatars.githubusercontent.com/u/8167632?s=40&v=4",path:"/mainsail-crew/mainsail",ourl:"https://github.com/mainsail-crew",url:"https://github.com/mainsail-crew/mainsail",description:"",language:"Vue",stars:2262,forks:639,starup:2},{title:`wu529778790 /

      panhub.shenzjd.com`,owner:"wu529778790",name:"panhub.shenzjd.com",avatar:"https://avatars.githubusercontent.com/u/11481938?s=40&v=4",path:"/wu529778790/panhub.shenzjd.com",ourl:"https://github.com/wu529778790",url:"https://github.com/wu529778790/panhub.shenzjd.com",description:"",language:"Vue",stars:1945,forks:770,starup:66},{title:`ruxailab /

      RUXAILAB`,owner:"ruxailab",name:"RUXAILAB",avatar:"https://avatars.githubusercontent.com/u/43211581?s=40&v=4",path:"/ruxailab/RUXAILAB",ourl:"https://github.com/ruxailab",url:"https://github.com/ruxailab/RUXAILAB",description:"",language:"Vue",stars:199,forks:410,starup:3},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27223,forks:1987,starup:53},{title:`AutomaApp /

      automa`,owner:"AutomaApp",name:"automa",avatar:"https://avatars.githubusercontent.com/u/22908993?s=40&v=4",path:"/AutomaApp/automa",ourl:"https://github.com/AutomaApp",url:"https://github.com/AutomaApp/automa",description:"",language:"Vue",stars:21736,forks:2335,starup:11},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3473,forks:136,starup:34},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:317,forks:372,starup:0},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4026,forks:619,starup:23},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14516,forks:2221,starup:7},{title:`tiny-craft /

      tiny-rdm`,owner:"tiny-craft",name:"tiny-rdm",avatar:"https://avatars.githubusercontent.com/u/137850705?s=40&v=4",path:"/tiny-craft/tiny-rdm",ourl:"https://github.com/tiny-craft",url:"https://github.com/tiny-craft/tiny-rdm",description:"",language:"Vue",stars:13195,forks:669,starup:17},{title:`Tencent /

      tdesign-miniprogram`,owner:"Tencent",name:"tdesign-miniprogram",avatar:"https://avatars.githubusercontent.com/u/7017290?s=40&v=4",path:"/Tencent/tdesign-miniprogram",ourl:"https://github.com/Tencent",url:"https://github.com/Tencent/tdesign-miniprogram",description:"",language:"Vue",stars:1816,forks:349,starup:3},{title:`DavidHDev /

      vue-bits`,owner:"DavidHDev",name:"vue-bits",avatar:"https://avatars.githubusercontent.com/u/48634587?s=40&v=4",path:"/DavidHDev/vue-bits",ourl:"https://github.com/DavidHDev",url:"https://github.com/DavidHDev/vue-bits",description:"",language:"Vue",stars:4716,forks:188,starup:19},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41502,forks:5648,starup:59}],"Vue-monthly":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:489,forks:81076,starup:12},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22723,forks:1651,starup:315},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2258,forks:551,starup:121},{title:`hefengxian /

      my-ielts`,owner:"hefengxian",name:"my-ielts",avatar:"https://avatars.githubusercontent.com/u/4338497?s=40&v=4",path:"/hefengxian/my-ielts",ourl:"https://github.com/hefengxian",url:"https://github.com/hefengxian/my-ielts",description:"",language:"Vue",stars:4611,forks:509,starup:465},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25495,forks:3089,starup:484},{title:`DependencyTrack /

      frontend`,owner:"DependencyTrack",name:"frontend",avatar:"https://avatars.githubusercontent.com/u/5693141?s=40&v=4",path:"/DependencyTrack/frontend",ourl:"https://github.com/DependencyTrack",url:"https://github.com/DependencyTrack/frontend",description:"",language:"Vue",stars:189,forks:294,starup:5},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3473,forks:136,starup:126},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27223,forks:1987,starup:267},{title:`wu529778790 /

      panhub.shenzjd.com`,owner:"wu529778790",name:"panhub.shenzjd.com",avatar:"https://avatars.githubusercontent.com/u/11481938?s=40&v=4",path:"/wu529778790/panhub.shenzjd.com",ourl:"https://github.com/wu529778790",url:"https://github.com/wu529778790/panhub.shenzjd.com",description:"",language:"Vue",stars:1945,forks:770,starup:142},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14516,forks:2221,starup:47},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2881,forks:529,starup:51},{title:`wux1an /

      wxapkg`,owner:"wux1an",name:"wxapkg",avatar:"https://avatars.githubusercontent.com/u/87492350?s=40&v=4",path:"/wux1an/wxapkg",ourl:"https://github.com/wux1an",url:"https://github.com/wux1an/wxapkg",description:"",language:"Vue",stars:4482,forks:933,starup:108},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3551,forks:1064,starup:57},{title:`Smaug6739 /

      Alexandrie`,owner:"Smaug6739",name:"Alexandrie",avatar:"https://avatars.githubusercontent.com/u/59796136?s=40&v=4",path:"/Smaug6739/Alexandrie",ourl:"https://github.com/Smaug6739",url:"https://github.com/Smaug6739/Alexandrie",description:"",language:"Vue",stars:4020,forks:305,starup:110},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4026,forks:619,starup:91},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21754,forks:3882,starup:56}]},mt=S({__name:"index",setup(k){const{view:r,dateRange:o,language:s,color:i}=G(),l=B(()=>v(W[`${s.value}-${o.value}`]));_("color",i),_("data",l);function v(u){return u.sort((a,n)=>n.starup-a.starup)}return(u,a)=>{const n=R,g=L,m=M,d=P,t=F,e=z,y=O,w=Z,J=X;return c(),A("div",null,[b(d,null,{default:T(()=>[b(n,{modelValue:h(o),"onUpdate:modelValue":a[0]||(a[0]=p=>x(o)?o.value=p:null)},null,8,["modelValue"]),b(g,{modelValue:h(s),"onUpdate:modelValue":a[1]||(a[1]=p=>x(s)?s.value=p:null)},null,8,["modelValue"]),b(m,{modelValue:h(r),"onUpdate:modelValue":a[2]||(a[2]=p=>x(r)?r.value=p:null),"show-starup":!0},null,8,["modelValue"])]),_:1}),b(q,{name:"fade-top",mode:"out-in"},{default:T(()=>[h(r)==="list"?(c(),f(e,{key:0},{icons:T(({repo:p})=>[b(t,{title:"starup",icon:"i-ph:star-half-bold",text:p.starup,"text-red":""},null,8,["text"])]),_:1})):h(r)==="table"?(c(),f(y,{key:1,"has-starup":""})):h(r)==="chart"?(c(),f(w,{key:2})):(c(),f(J,{key:3,data:h(l)},null,8,["data"]))]),_:1})])}}});export{mt as default};
