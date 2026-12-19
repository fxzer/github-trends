import L from"./yWOia3e2.js";import J from"./Cv_uLcwb.js";import M from"./CZ8MpDPz.js";import F from"./D45DAZ8M.js";import G from"./BEtVHANn.js";import E from"./CtZvR1qr.js";import H from"./D-XW00S1.js";import{d as V}from"./KQwPfV-1.js";import{s as O,a as j,b as C,u as D,i as P,c as K}from"./DMqd2g2L.js";import{i as A,p as U,a5 as z,D as c,f as S,w as R,S as W,h as b,a6 as T,T as B,q as x,U as h,d as f,a as Y,H as _}from"./7Efr5gsA.js";import"./BEbsp-K_.js";import"./p2-M2djV.js";import"./CLpgQXd8.js";import"./DVqjpK1l.js";import"./DsNsfERv.js";const $=A({__name:"Chart",setup(k){const r=U("data"),o=[{name:"stars",color:"rgb(159 ,224 ,128"},{name:"forks",color:"rgb(249 ,200 ,88"},{name:"starup",color:"rgb(238 ,102 ,102"}].map(O),s=j("趋势仓库总指标排行榜",o);function i(u){const a=V(u);a.sort((t,e)=>{const y=t.starup+t.stars+t.forks,w=e.starup+e.stars+e.forks;return y-w});const[n,g,m,d]=a.reduce((t,e)=>(t[0].push(e.stars),t[1].push(e.forks),t[2].push(e.starup),t[3].push(`${e.owner}/${e.name}`),t),[[],[],[],[]]);s.value.yAxis.data=d,s.value.series[0].data=n,s.value.series[1].data=g,s.value.series[2].data=m}const{domRef:l}=C(s,D);z(r,()=>{i(r.value)},{deep:!0,immediate:!0});const v=`${100+r.value.length*40}px`;return(u,a)=>(c(),S("div",{ref_key:"chartRef",ref:l,style:R({height:v})},null,4))}}),Q=Object.assign($,{__name:"TrendChart"}),X=A({__name:"StarupChart",props:{data:{}},setup(k){const r=k,{data:o}=W(r),i=j("Star飙升榜",[{name:"starup",type:"bar",showBackground:!0,barWidth:20,label:{color:"#fff",show:!0},emphasis:{focus:"series"}}]),{domRef:l}=C(i,D);function v(a){const n=V(a);n.sort((t,e)=>t.starup-e.starup);const g=["rgb(159 ,224 ,128","rgb(249 ,200 ,88","rgb(238 ,102 ,102","rgb(129 ,140 ,248","rgba(156,107,211","rgba(248,195,248","rgba(100,255,249","rgba(244 ,114 ,182","rgba(255, 70 ,21","rgba(72 ,144 ,255"],m=[],d=n.map((t,e)=>(m.push(`${t.owner}/${t.name}`),{value:t.starup,name:`${t.owner}/${t.name}`,itemStyle:P(g[e%g.length])}));i.value.series[0].data=d,i.value.yAxis.data=m}z(o,()=>{v(o.value)},{deep:!0,immediate:!0});const u=`${100+o.value.length*40}px`;return(a,n)=>(c(),S("div",{ref_key:"chartRef",ref:l,style:R({height:u})},null,4))}}),q=Object.assign(X,{__name:"TrendStarupChart"}),Z={"JavaScript-daily":[{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:12160,forks:1431,starup:1136},{title:`Leonxlnx /

      taste-skill`,owner:"Leonxlnx",name:"taste-skill",avatar:"https://avatars.githubusercontent.com/u/219127460?s=40&v=4",path:"/Leonxlnx/taste-skill",ourl:"https://github.com/Leonxlnx",url:"https://github.com/Leonxlnx/taste-skill",description:"",language:"JavaScript",stars:131143,forks:8902,starup:620},{title:`maboloshi /

      github-chinese`,owner:"maboloshi",name:"github-chinese",avatar:"https://avatars.githubusercontent.com/u/7850715?s=40&v=4",path:"/maboloshi/github-chinese",ourl:"https://github.com/maboloshi",url:"https://github.com/maboloshi/github-chinese",description:"",language:"JavaScript",stars:41472,forks:2264,starup:162},{title:`piotrmocko /

      mzd-v74-tweaks`,owner:"piotrmocko",name:"mzd-v74-tweaks",avatar:"https://avatars.githubusercontent.com/u/977916?s=40&v=4",path:"/piotrmocko/mzd-v74-tweaks",ourl:"https://github.com/piotrmocko",url:"https://github.com/piotrmocko/mzd-v74-tweaks",description:"",language:"JavaScript",stars:85,forks:29,starup:9},{title:`chinese-poetry /

      chinese-poetry`,owner:"chinese-poetry",name:"chinese-poetry",avatar:"https://avatars.githubusercontent.com/u/2869650?s=40&v=4",path:"/chinese-poetry/chinese-poetry",ourl:"https://github.com/chinese-poetry",url:"https://github.com/chinese-poetry/chinese-poetry",description:"",language:"JavaScript",stars:54867,forks:11051,starup:72}],"JavaScript-weekly":[{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:42669,forks:2811,starup:6346},{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:12160,forks:1431,starup:3250},{title:`DietrichGebert /

      ponytail`,owner:"DietrichGebert",name:"ponytail",avatar:"https://avatars.githubusercontent.com/u/137048761?s=40&v=4",path:"/DietrichGebert/ponytail",ourl:"https://github.com/DietrichGebert",url:"https://github.com/DietrichGebert/ponytail",description:"",language:"JavaScript",stars:216245,forks:12717,starup:7072},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:112231,forks:7695,starup:4421},{title:`cloudflare /

      security-audit-skill`,owner:"cloudflare",name:"security-audit-skill",avatar:"https://avatars.githubusercontent.com/u/9935415?s=40&v=4",path:"/cloudflare/security-audit-skill",ourl:"https://github.com/cloudflare",url:"https://github.com/cloudflare/security-audit-skill",description:"",language:"JavaScript",stars:88874,forks:6120,starup:4118},{title:`amElnagdy /

      delegate-skills`,owner:"amElnagdy",name:"delegate-skills",avatar:"https://avatars.githubusercontent.com/u/7650147?s=40&v=4",path:"/amElnagdy/delegate-skills",ourl:"https://github.com/amElnagdy",url:"https://github.com/amElnagdy/delegate-skills",description:"",language:"JavaScript",stars:2896,forks:238,starup:142},{title:`serhii-londar /

      open-source-mac-os-apps`,owner:"serhii-londar",name:"open-source-mac-os-apps",avatar:"https://avatars.githubusercontent.com/u/15808174?s=40&v=4",path:"/serhii-londar/open-source-mac-os-apps",ourl:"https://github.com/serhii-londar",url:"https://github.com/serhii-londar/open-source-mac-os-apps",description:"",language:"JavaScript",stars:52424,forks:3829,starup:186},{title:`is-a-dev /

      register`,owner:"is-a-dev",name:"register",avatar:"https://avatars.githubusercontent.com/u/76603072?s=40&v=4",path:"/is-a-dev/register",ourl:"https://github.com/is-a-dev",url:"https://github.com/is-a-dev/register",description:"",language:"JavaScript",stars:12176,forks:39022,starup:138},{title:`juliangarnier /

      anime`,owner:"juliangarnier",name:"anime",avatar:"https://avatars.githubusercontent.com/u/1268691?s=40&v=4",path:"/juliangarnier/anime",ourl:"https://github.com/juliangarnier",url:"https://github.com/juliangarnier/anime",description:"",language:"JavaScript",stars:76150,forks:5198,starup:472},{title:`mozilla-firefox /

      firefox`,owner:"mozilla-firefox",name:"firefox",avatar:"https://avatars.githubusercontent.com/u/32546304?s=40&v=4",path:"/mozilla-firefox/firefox",ourl:"https://github.com/mozilla-firefox",url:"https://github.com/mozilla-firefox/firefox",description:"",language:"JavaScript",stars:14189,forks:1943,starup:95},{title:`maboloshi /

      github-chinese`,owner:"maboloshi",name:"github-chinese",avatar:"https://avatars.githubusercontent.com/u/7850715?s=40&v=4",path:"/maboloshi/github-chinese",ourl:"https://github.com/maboloshi",url:"https://github.com/maboloshi/github-chinese",description:"",language:"JavaScript",stars:41472,forks:2264,starup:977},{title:`poteto /

      hiring-without-whiteboards`,owner:"poteto",name:"hiring-without-whiteboards",avatar:"https://avatars.githubusercontent.com/u/1390709?s=40&v=4",path:"/poteto/hiring-without-whiteboards",ourl:"https://github.com/poteto",url:"https://github.com/poteto/hiring-without-whiteboards",description:"",language:"JavaScript",stars:54403,forks:4034,starup:336},{title:`T-Auto /

      dsh-ops`,owner:"T-Auto",name:"dsh-ops",avatar:"https://avatars.githubusercontent.com/u/183904010?s=40&v=4",path:"/T-Auto/dsh-ops",ourl:"https://github.com/T-Auto",url:"https://github.com/T-Auto/dsh-ops",description:"",language:"JavaScript",stars:6452,forks:259,starup:282}],"JavaScript-monthly":[{title:`openai /

      plugins`,owner:"openai",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/239646192?s=40&v=4",path:"/openai/plugins",ourl:"https://github.com/openai",url:"https://github.com/openai/plugins",description:"",language:"JavaScript",stars:12160,forks:1431,starup:3939},{title:`mksglu /

      context-mode`,owner:"mksglu",name:"context-mode",avatar:"https://avatars.githubusercontent.com/u/6067714?s=40&v=4",path:"/mksglu/context-mode",ourl:"https://github.com/mksglu",url:"https://github.com/mksglu/context-mode",description:"",language:"JavaScript",stars:42669,forks:2811,starup:8378},{title:`coreyhaines31 /

      marketingskills`,owner:"coreyhaines31",name:"marketingskills",avatar:"https://avatars.githubusercontent.com/u/34802794?s=40&v=4",path:"/coreyhaines31/marketingskills",ourl:"https://github.com/coreyhaines31",url:"https://github.com/coreyhaines31/marketingskills",description:"",language:"JavaScript",stars:67139,forks:10050,starup:6037},{title:`mrdoob /

      three.js`,owner:"mrdoob",name:"three.js",avatar:"https://avatars.githubusercontent.com/u/97088?s=40&v=4",path:"/mrdoob/three.js",ourl:"https://github.com/mrdoob",url:"https://github.com/mrdoob/three.js",description:"",language:"JavaScript",stars:121660,forks:37365,starup:2949},{title:`DietrichGebert /

      ponytail`,owner:"DietrichGebert",name:"ponytail",avatar:"https://avatars.githubusercontent.com/u/137048761?s=40&v=4",path:"/DietrichGebert/ponytail",ourl:"https://github.com/DietrichGebert",url:"https://github.com/DietrichGebert/ponytail",description:"",language:"JavaScript",stars:216245,forks:12717,starup:22879},{title:`affaan-m /

      ECC`,owner:"affaan-m",name:"ECC",avatar:"https://avatars.githubusercontent.com/u/124439313?s=40&v=4",path:"/affaan-m/ECC",ourl:"https://github.com/affaan-m",url:"https://github.com/affaan-m/ECC",description:"",language:"JavaScript",stars:324838,forks:47493,starup:19648},{title:`tt-a1i /

      archify`,owner:"tt-a1i",name:"archify",avatar:"https://avatars.githubusercontent.com/u/53142663?s=40&v=4",path:"/tt-a1i/archify",ourl:"https://github.com/tt-a1i",url:"https://github.com/tt-a1i/archify",description:"",language:"JavaScript",stars:112231,forks:7695,starup:14824},{title:`citrolabs /

      ego-lite`,owner:"citrolabs",name:"ego-lite",avatar:"https://avatars.githubusercontent.com/u/8353464?s=40&v=4",path:"/citrolabs/ego-lite",ourl:"https://github.com/citrolabs",url:"https://github.com/citrolabs/ego-lite",description:"",language:"JavaScript",stars:28636,forks:1611,starup:5137},{title:`jackwener /

      OpenCLI`,owner:"jackwener",name:"OpenCLI",avatar:"https://avatars.githubusercontent.com/u/30525741?s=40&v=4",path:"/jackwener/OpenCLI",ourl:"https://github.com/jackwener",url:"https://github.com/jackwener/OpenCLI",description:"",language:"JavaScript",stars:33617,forks:3267,starup:2558},{title:`zarazhangrui /

      frontend-slides`,owner:"zarazhangrui",name:"frontend-slides",avatar:"https://avatars.githubusercontent.com/u/153693696?s=40&v=4",path:"/zarazhangrui/frontend-slides",ourl:"https://github.com/zarazhangrui",url:"https://github.com/zarazhangrui/frontend-slides",description:"",language:"JavaScript",stars:34752,forks:2618,starup:2286},{title:`asgeirtj /

      system_prompts_leaks`,owner:"asgeirtj",name:"system_prompts_leaks",avatar:"https://avatars.githubusercontent.com/u/27446620?s=40&v=4",path:"/asgeirtj/system_prompts_leaks",ourl:"https://github.com/asgeirtj",url:"https://github.com/asgeirtj/system_prompts_leaks",description:"",language:"JavaScript",stars:74886,forks:12213,starup:3396},{title:`vercel-labs /

      agent-skills`,owner:"vercel-labs",name:"agent-skills",avatar:"https://avatars.githubusercontent.com/u/66901228?s=40&v=4",path:"/vercel-labs/agent-skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/agent-skills",description:"",language:"JavaScript",stars:36107,forks:3167,starup:1719},{title:`serhii-londar /

      open-source-mac-os-apps`,owner:"serhii-londar",name:"open-source-mac-os-apps",avatar:"https://avatars.githubusercontent.com/u/15808174?s=40&v=4",path:"/serhii-londar/open-source-mac-os-apps",ourl:"https://github.com/serhii-londar",url:"https://github.com/serhii-londar/open-source-mac-os-apps",description:"",language:"JavaScript",stars:52424,forks:3829,starup:1058}],"TypeScript-daily":[{title:`Leonxlnx /

      cinetic`,owner:"Leonxlnx",name:"cinetic",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/Leonxlnx/cinetic",ourl:"https://github.com/Leonxlnx",url:"https://github.com/Leonxlnx/cinetic",description:"",language:"TypeScript",stars:4483,forks:300,starup:677},{title:`cloudflare /

      cloudflare-os`,owner:"cloudflare",name:"cloudflare-os",avatar:"https://avatars.githubusercontent.com/u/4001805?s=40&v=4",path:"/cloudflare/cloudflare-os",ourl:"https://github.com/cloudflare",url:"https://github.com/cloudflare/cloudflare-os",description:"",language:"TypeScript",stars:12101,forks:1528,starup:22},{title:`morluto /

      rea`,owner:"morluto",name:"rea",avatar:"https://avatars.githubusercontent.com/u/76467478?s=40&v=4",path:"/morluto/rea",ourl:"https://github.com/morluto",url:"https://github.com/morluto/rea",description:"",language:"TypeScript",stars:504302,forks:120603,starup:1163},{title:`YishenTu /

      claudian`,owner:"YishenTu",name:"claudian",avatar:"https://avatars.githubusercontent.com/u/134207149?s=40&v=4",path:"/YishenTu/claudian",ourl:"https://github.com/YishenTu",url:"https://github.com/YishenTu/claudian",description:"",language:"TypeScript",stars:16328,forks:1146,starup:9},{title:`monid-ai /

      monid`,owner:"monid-ai",name:"monid",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/monid-ai/monid",ourl:"https://github.com/monid-ai",url:"https://github.com/monid-ai/monid",description:"",language:"TypeScript",stars:6008,forks:821,starup:41},{title:`yikart /

      AiToEarn`,owner:"yikart",name:"AiToEarn",avatar:"https://avatars.githubusercontent.com/u/30893307?s=40&v=4",path:"/yikart/AiToEarn",ourl:"https://github.com/yikart",url:"https://github.com/yikart/AiToEarn",description:"",language:"TypeScript",stars:30412,forks:5178,starup:481},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:195354,forks:12645,starup:2729},{title:`vega-org /

      vega-app`,owner:"vega-org",name:"vega-app",avatar:"https://avatars.githubusercontent.com/u/99420590?s=40&v=4",path:"/vega-org/vega-app",ourl:"https://github.com/vega-org",url:"https://github.com/vega-org/vega-app",description:"",language:"TypeScript",stars:1830,forks:291,starup:4},{title:`garrytan /

      gstack`,owner:"garrytan",name:"gstack",avatar:"https://avatars.githubusercontent.com/u/19957?s=40&v=4",path:"/garrytan/gstack",ourl:"https://github.com/garrytan",url:"https://github.com/garrytan/gstack",description:"",language:"TypeScript",stars:144917,forks:21477,starup:224},{title:`davidondrej /

      cloudroom`,owner:"davidondrej",name:"cloudroom",avatar:"https://avatars.githubusercontent.com/u/131768515?s=40&v=4",path:"/davidondrej/cloudroom",ourl:"https://github.com/davidondrej",url:"https://github.com/davidondrej/cloudroom",description:"",language:"TypeScript",stars:2778,forks:422,starup:87},{title:`shadcn-ui /

      ui`,owner:"shadcn-ui",name:"ui",avatar:"https://avatars.githubusercontent.com/u/124599?s=40&v=4",path:"/shadcn-ui/ui",ourl:"https://github.com/shadcn-ui",url:"https://github.com/shadcn-ui/ui",description:"",language:"TypeScript",stars:130999,forks:11120,starup:85},{title:`elder-plinius /

      T3MP3ST`,owner:"elder-plinius",name:"T3MP3ST",avatar:"https://avatars.githubusercontent.com/u/1159087?s=40&v=4",path:"/elder-plinius/T3MP3ST",ourl:"https://github.com/elder-plinius",url:"https://github.com/elder-plinius/T3MP3ST",description:"",language:"TypeScript",stars:7417,forks:1582,starup:55},{title:`awslabs /

      aidlc-workflows`,owner:"awslabs",name:"aidlc-workflows",avatar:"https://avatars.githubusercontent.com/u/2102737?s=40&v=4",path:"/awslabs/aidlc-workflows",ourl:"https://github.com/awslabs",url:"https://github.com/awslabs/aidlc-workflows",description:"",language:"TypeScript",stars:6642,forks:1205,starup:18},{title:`ranxianglei /

      billion-context`,owner:"ranxianglei",name:"billion-context",avatar:"https://avatars.githubusercontent.com/u/12445698?s=40&v=4",path:"/ranxianglei/billion-context",ourl:"https://github.com/ranxianglei",url:"https://github.com/ranxianglei/billion-context",description:"",language:"TypeScript",stars:9554,forks:789,starup:50},{title:`Kilo-Org /

      kilocode`,owner:"Kilo-Org",name:"kilocode",avatar:"https://avatars.githubusercontent.com/u/247121564?s=40&v=4",path:"/Kilo-Org/kilocode",ourl:"https://github.com/Kilo-Org",url:"https://github.com/Kilo-Org/kilocode",description:"",language:"TypeScript",stars:28341,forks:3477,starup:11}],"TypeScript-weekly":[{title:`twobirdsfly /

      Hentai-Park`,owner:"twobirdsfly",name:"Hentai-Park",avatar:"https://avatars.githubusercontent.com/u/96719161?s=40&v=4",path:"/twobirdsfly/Hentai-Park",ourl:"https://github.com/twobirdsfly",url:"https://github.com/twobirdsfly/Hentai-Park",description:"",language:"TypeScript",stars:20119,forks:2046,starup:12361},{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:95647,forks:14643,starup:2963},{title:`Leonxlnx /

      cinetic`,owner:"Leonxlnx",name:"cinetic",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/Leonxlnx/cinetic",ourl:"https://github.com/Leonxlnx",url:"https://github.com/Leonxlnx/cinetic",description:"",language:"TypeScript",stars:4483,forks:300,starup:1599},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:195354,forks:12645,starup:19242},{title:`MiniMax-AI /

      minimax-code`,owner:"MiniMax-AI",name:"minimax-code",avatar:"https://avatars.githubusercontent.com/u/45447813?s=40&v=4",path:"/MiniMax-AI/minimax-code",ourl:"https://github.com/MiniMax-AI",url:"https://github.com/MiniMax-AI/minimax-code",description:"",language:"TypeScript",stars:3911,forks:450,starup:641},{title:`monid-ai /

      monid`,owner:"monid-ai",name:"monid",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/monid-ai/monid",ourl:"https://github.com/monid-ai",url:"https://github.com/monid-ai/monid",description:"",language:"TypeScript",stars:6008,forks:821,starup:544},{title:`PurpleDoubleD /

      locally-uncensored`,owner:"PurpleDoubleD",name:"locally-uncensored",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/PurpleDoubleD/locally-uncensored",ourl:"https://github.com/PurpleDoubleD",url:"https://github.com/PurpleDoubleD/locally-uncensored",description:"",language:"TypeScript",stars:9864,forks:1269,starup:1935},{title:`KeygraphHQ /

      shannon`,owner:"KeygraphHQ",name:"shannon",avatar:"https://avatars.githubusercontent.com/u/178829317?s=40&v=4",path:"/KeygraphHQ/shannon",ourl:"https://github.com/KeygraphHQ",url:"https://github.com/KeygraphHQ/shannon",description:"",language:"TypeScript",stars:54874,forks:6459,starup:1904},{title:`garrytan /

      gstack`,owner:"garrytan",name:"gstack",avatar:"https://avatars.githubusercontent.com/u/19957?s=40&v=4",path:"/garrytan/gstack",ourl:"https://github.com/garrytan",url:"https://github.com/garrytan/gstack",description:"",language:"TypeScript",stars:144917,forks:21477,starup:1358},{title:`ArnasDon /

      wacrm`,owner:"ArnasDon",name:"wacrm",avatar:"https://avatars.githubusercontent.com/u/61235555?s=40&v=4",path:"/ArnasDon/wacrm",ourl:"https://github.com/ArnasDon",url:"https://github.com/ArnasDon/wacrm",description:"",language:"TypeScript",stars:4999,forks:8114,starup:612},{title:`davidondrej /

      cloudroom`,owner:"davidondrej",name:"cloudroom",avatar:"https://avatars.githubusercontent.com/u/131768515?s=40&v=4",path:"/davidondrej/cloudroom",ourl:"https://github.com/davidondrej",url:"https://github.com/davidondrej/cloudroom",description:"",language:"TypeScript",stars:2778,forks:422,starup:337},{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:110315,forks:10292,starup:11533},{title:`arjun988 /

      blender-skills`,owner:"arjun988",name:"blender-skills",avatar:"https://avatars.githubusercontent.com/u/95240136?s=40&v=4",path:"/arjun988/blender-skills",ourl:"https://github.com/arjun988",url:"https://github.com/arjun988/blender-skills",description:"",language:"TypeScript",stars:8594,forks:721,starup:1727},{title:`Marker-Inc-Korea /

      AutoRAG`,owner:"Marker-Inc-Korea",name:"AutoRAG",avatar:"https://avatars.githubusercontent.com/u/28955029?s=40&v=4",path:"/Marker-Inc-Korea/AutoRAG",ourl:"https://github.com/Marker-Inc-Korea",url:"https://github.com/Marker-Inc-Korea/AutoRAG",description:"",language:"TypeScript",stars:6390,forks:583,starup:511},{title:`netease-youdao /

      LobsterAI`,owner:"netease-youdao",name:"LobsterAI",avatar:"https://avatars.githubusercontent.com/u/263803556?s=40&v=4",path:"/netease-youdao/LobsterAI",ourl:"https://github.com/netease-youdao",url:"https://github.com/netease-youdao/LobsterAI",description:"",language:"TypeScript",stars:6791,forks:1071,starup:254},{title:`clash-verge-rev /

      clash-verge-rev`,owner:"clash-verge-rev",name:"clash-verge-rev",avatar:"https://avatars.githubusercontent.com/u/77394545?s=40&v=4",path:"/clash-verge-rev/clash-verge-rev",ourl:"https://github.com/clash-verge-rev",url:"https://github.com/clash-verge-rev/clash-verge-rev",description:"",language:"Rust",stars:165846,forks:11873,starup:2050},{title:`GTAI-1 /

      flow-mcp`,owner:"GTAI-1",name:"flow-mcp",avatar:"https://avatars.githubusercontent.com/u/81847?s=40&v=4",path:"/GTAI-1/flow-mcp",ourl:"https://github.com/GTAI-1",url:"https://github.com/GTAI-1/flow-mcp",description:"",language:"TypeScript",stars:1523,forks:422,starup:249},{title:`bookorbit /

      bookorbit`,owner:"bookorbit",name:"bookorbit",avatar:"https://avatars.githubusercontent.com/u/18559658?s=40&v=4",path:"/bookorbit/bookorbit",ourl:"https://github.com/bookorbit",url:"https://github.com/bookorbit/bookorbit",description:"",language:"TypeScript",stars:8435,forks:634,starup:864}],"TypeScript-monthly":[{title:`google-labs-code /

      stitch-skills`,owner:"google-labs-code",name:"stitch-skills",avatar:"https://avatars.githubusercontent.com/u/43076783?s=40&v=4",path:"/google-labs-code/stitch-skills",ourl:"https://github.com/google-labs-code",url:"https://github.com/google-labs-code/stitch-skills",description:"",language:"TypeScript",stars:18459,forks:1809,starup:8274},{title:`pingdotgg /

      t3code`,owner:"pingdotgg",name:"t3code",avatar:"https://avatars.githubusercontent.com/u/51714798?s=40&v=4",path:"/pingdotgg/t3code",ourl:"https://github.com/pingdotgg",url:"https://github.com/pingdotgg/t3code",description:"",language:"TypeScript",stars:105204,forks:17626,starup:40618},{title:`cursor /

      plugins`,owner:"cursor",name:"plugins",avatar:"https://avatars.githubusercontent.com/u/199161495?s=40&v=4",path:"/cursor/plugins",ourl:"https://github.com/cursor",url:"https://github.com/cursor/plugins",description:"",language:"TypeScript",stars:26299,forks:3002,starup:9226},{title:`stablyai /

      orca`,owner:"stablyai",name:"orca",avatar:"https://avatars.githubusercontent.com/u/4138956?s=40&v=4",path:"/stablyai/orca",ourl:"https://github.com/stablyai",url:"https://github.com/stablyai/orca",description:"",language:"TypeScript",stars:195354,forks:12645,starup:66334},{title:`heygen-com /

      hyperframes`,owner:"heygen-com",name:"hyperframes",avatar:"https://avatars.githubusercontent.com/u/229591595?s=40&v=4",path:"/heygen-com/hyperframes",ourl:"https://github.com/heygen-com",url:"https://github.com/heygen-com/hyperframes",description:"",language:"TypeScript",stars:110315,forks:10292,starup:24140},{title:`firecrawl /

      firecrawl`,owner:"firecrawl",name:"firecrawl",avatar:"https://avatars.githubusercontent.com/u/66118807?s=40&v=4",path:"/firecrawl/firecrawl",ourl:"https://github.com/firecrawl",url:"https://github.com/firecrawl/firecrawl",description:"",language:"TypeScript",stars:221811,forks:11675,starup:19690},{title:`arjun988 /

      blender-skills`,owner:"arjun988",name:"blender-skills",avatar:"https://avatars.githubusercontent.com/u/95240136?s=40&v=4",path:"/arjun988/blender-skills",ourl:"https://github.com/arjun988",url:"https://github.com/arjun988/blender-skills",description:"",language:"TypeScript",stars:8594,forks:721,starup:4326},{title:`thesysdev /

      openui`,owner:"thesysdev",name:"openui",avatar:"https://avatars.githubusercontent.com/u/55152006?s=40&v=4",path:"/thesysdev/openui",ourl:"https://github.com/thesysdev",url:"https://github.com/thesysdev/openui",description:"",language:"TypeScript",stars:24494,forks:1630,starup:9209},{title:`microsoft /

      playwright`,owner:"microsoft",name:"playwright",avatar:"https://avatars.githubusercontent.com/u/883973?s=40&v=4",path:"/microsoft/playwright",ourl:"https://github.com/microsoft",url:"https://github.com/microsoft/playwright",description:"",language:"TypeScript",stars:102877,forks:7235,starup:2548},{title:`THU-MAIC /

      OpenMAIC`,owner:"THU-MAIC",name:"OpenMAIC",avatar:"https://avatars.githubusercontent.com/u/18752201?s=40&v=4",path:"/THU-MAIC/OpenMAIC",ourl:"https://github.com/THU-MAIC",url:"https://github.com/THU-MAIC/OpenMAIC",description:"",language:"TypeScript",stars:47962,forks:7362,starup:4108},{title:`koala73 /

      worldmonitor`,owner:"koala73",name:"worldmonitor",avatar:"https://avatars.githubusercontent.com/u/996596?s=40&v=4",path:"/koala73/worldmonitor",ourl:"https://github.com/koala73",url:"https://github.com/koala73/worldmonitor",description:"",language:"TypeScript",stars:95647,forks:14643,starup:4939},{title:`vercel-labs /

      skills`,owner:"vercel-labs",name:"skills",avatar:"https://avatars.githubusercontent.com/u/32676955?s=40&v=4",path:"/vercel-labs/skills",ourl:"https://github.com/vercel-labs",url:"https://github.com/vercel-labs/skills",description:"",language:"TypeScript",stars:44231,forks:3993,starup:4362},{title:`getpaseo /

      paseo`,owner:"getpaseo",name:"paseo",avatar:"https://avatars.githubusercontent.com/u/711886?s=40&v=4",path:"/getpaseo/paseo",ourl:"https://github.com/getpaseo",url:"https://github.com/getpaseo/paseo",description:"",language:"TypeScript",stars:28417,forks:3552,starup:4244},{title:`motiondivision /

      motion`,owner:"motiondivision",name:"motion",avatar:"https://avatars.githubusercontent.com/u/7850794?s=40&v=4",path:"/motiondivision/motion",ourl:"https://github.com/motiondivision",url:"https://github.com/motiondivision/motion",description:"",language:"TypeScript",stars:36963,forks:1777,starup:1645},{title:`KeygraphHQ /

      shannon`,owner:"KeygraphHQ",name:"shannon",avatar:"https://avatars.githubusercontent.com/u/178829317?s=40&v=4",path:"/KeygraphHQ/shannon",ourl:"https://github.com/KeygraphHQ",url:"https://github.com/KeygraphHQ/shannon",description:"",language:"TypeScript",stars:54874,forks:6459,starup:2919},{title:`tashfeenahmed /

      freellmapi`,owner:"tashfeenahmed",name:"freellmapi",avatar:"https://avatars.githubusercontent.com/u/9307356?s=40&v=4",path:"/tashfeenahmed/freellmapi",ourl:"https://github.com/tashfeenahmed",url:"https://github.com/tashfeenahmed/freellmapi",description:"",language:"TypeScript",stars:66971,forks:10140,starup:12723},{title:`a2ui-project /

      a2ui`,owner:"a2ui-project",name:"a2ui",avatar:"https://avatars.githubusercontent.com/u/8867023?s=40&v=4",path:"/a2ui-project/a2ui",ourl:"https://github.com/a2ui-project",url:"https://github.com/a2ui-project/a2ui",description:"",language:"TypeScript",stars:19921,forks:1586,starup:2340},{title:`yc-software /

      qm`,owner:"yc-software",name:"qm",avatar:"https://avatars.githubusercontent.com/u/5395217?s=40&v=4",path:"/yc-software/qm",ourl:"https://github.com/yc-software",url:"https://github.com/yc-software/qm",description:"",language:"TypeScript",stars:16679,forks:2067,starup:975},{title:`upstash /

      context7`,owner:"upstash",name:"context7",avatar:"https://avatars.githubusercontent.com/u/101020733?s=40&v=4",path:"/upstash/context7",ourl:"https://github.com/upstash",url:"https://github.com/upstash/context7",description:"",language:"TypeScript",stars:66657,forks:3408,starup:1699}],"Vue-daily":[{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22748,forks:1659,starup:6},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41532,forks:5647,starup:10},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25540,forks:3093,starup:18},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27239,forks:1990,starup:7},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3554,forks:1066,starup:2},{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:490,forks:81688,starup:1},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4038,forks:622,starup:4},{title:`vuejs /

      docs`,owner:"vuejs",name:"docs",avatar:"https://avatars.githubusercontent.com/u/499550?s=40&v=4",path:"/vuejs/docs",ourl:"https://github.com/vuejs",url:"https://github.com/vuejs/docs",description:"",language:"Vue",stars:3245,forks:5055,starup:1},{title:`imsyy /

      home`,owner:"imsyy",name:"home",avatar:"https://avatars.githubusercontent.com/u/42232682?s=40&v=4",path:"/imsyy/home",ourl:"https://github.com/imsyy",url:"https://github.com/imsyy/home",description:"",language:"Vue",stars:4529,forks:2965,starup:1},{title:`hefengxian /

      my-ielts`,owner:"hefengxian",name:"my-ielts",avatar:"https://avatars.githubusercontent.com/u/4338497?s=40&v=4",path:"/hefengxian/my-ielts",ourl:"https://github.com/hefengxian",url:"https://github.com/hefengxian/my-ielts",description:"",language:"Vue",stars:4636,forks:511,starup:6},{title:`Tokyo-Metro-Gov /

      covid19`,owner:"Tokyo-Metro-Gov",name:"covid19",avatar:"https://avatars.githubusercontent.com/u/16509?s=40&v=4",path:"/Tokyo-Metro-Gov/covid19",ourl:"https://github.com/Tokyo-Metro-Gov",url:"https://github.com/Tokyo-Metro-Gov/covid19",description:"",language:"Vue",stars:6163,forks:1852,starup:0},{title:`iview /

      iview`,owner:"iview",name:"iview",avatar:"https://avatars.githubusercontent.com/u/5370542?s=40&v=4",path:"/iview/iview",ourl:"https://github.com/iview",url:"https://github.com/iview/iview",description:"",language:"Vue",stars:23729,forks:4030,starup:0},{title:`Tencent /

      tdesign-miniprogram`,owner:"Tencent",name:"tdesign-miniprogram",avatar:"https://avatars.githubusercontent.com/u/7017290?s=40&v=4",path:"/Tencent/tdesign-miniprogram",ourl:"https://github.com/Tencent",url:"https://github.com/Tencent/tdesign-miniprogram",description:"",language:"Vue",stars:1819,forks:349,starup:1},{title:`ElemeFE /

      element`,owner:"ElemeFE",name:"element",avatar:"https://avatars.githubusercontent.com/u/10095631?s=40&v=4",path:"/ElemeFE/element",ourl:"https://github.com/ElemeFE",url:"https://github.com/ElemeFE/element",description:"",language:"Vue",stars:53942,forks:14318,starup:0},{title:`zyronon /

      TypeWords`,owner:"zyronon",name:"TypeWords",avatar:"https://avatars.githubusercontent.com/u/19986642?s=40&v=4",path:"/zyronon/TypeWords",ourl:"https://github.com/zyronon",url:"https://github.com/zyronon/TypeWords",description:"",language:"Vue",stars:12675,forks:1543,starup:23},{title:`wu529778790 /

      panhub.shenzjd.com`,owner:"wu529778790",name:"panhub.shenzjd.com",avatar:"https://avatars.githubusercontent.com/u/11481938?s=40&v=4",path:"/wu529778790/panhub.shenzjd.com",ourl:"https://github.com/wu529778790",url:"https://github.com/wu529778790/panhub.shenzjd.com",description:"",language:"Vue",stars:1961,forks:773,starup:7},{title:`geekgeekrun /

      geekgeekrun`,owner:"geekgeekrun",name:"geekgeekrun",avatar:"https://avatars.githubusercontent.com/u/166113191?s=40&v=4",path:"/geekgeekrun/geekgeekrun",ourl:"https://github.com/geekgeekrun",url:"https://github.com/geekgeekrun/geekgeekrun",description:"",language:"Vue",stars:3435,forks:242,starup:2},{title:`ruxailab /

      RUXAILAB`,owner:"ruxailab",name:"RUXAILAB",avatar:"https://avatars.githubusercontent.com/u/43211581?s=40&v=4",path:"/ruxailab/RUXAILAB",ourl:"https://github.com/ruxailab",url:"https://github.com/ruxailab/RUXAILAB",description:"",language:"Vue",stars:202,forks:412,starup:2},{title:`primefaces /

      primevue`,owner:"primefaces",name:"primevue",avatar:"https://avatars.githubusercontent.com/u/32294991?s=40&v=4",path:"/primefaces/primevue",ourl:"https://github.com/primefaces",url:"https://github.com/primefaces/primevue",description:"",language:"Vue",stars:14448,forks:1795,starup:1}],"Vue-weekly":[{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:490,forks:81688,starup:5},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25540,forks:3093,starup:120},{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22748,forks:1659,starup:86},{title:`wu529778790 /

      panhub.shenzjd.com`,owner:"wu529778790",name:"panhub.shenzjd.com",avatar:"https://avatars.githubusercontent.com/u/11481938?s=40&v=4",path:"/wu529778790/panhub.shenzjd.com",ourl:"https://github.com/wu529778790",url:"https://github.com/wu529778790/panhub.shenzjd.com",description:"",language:"Vue",stars:1961,forks:773,starup:43},{title:`fluidd-core /

      fluidd`,owner:"fluidd-core",name:"fluidd",avatar:"https://avatars.githubusercontent.com/u/85504?s=40&v=4",path:"/fluidd-core/fluidd",ourl:"https://github.com/fluidd-core",url:"https://github.com/fluidd-core/fluidd",description:"",language:"Vue",stars:1867,forks:635,starup:7},{title:`mainsail-crew /

      mainsail`,owner:"mainsail-crew",name:"mainsail",avatar:"https://avatars.githubusercontent.com/u/8167632?s=40&v=4",path:"/mainsail-crew/mainsail",ourl:"https://github.com/mainsail-crew",url:"https://github.com/mainsail-crew/mainsail",description:"",language:"Vue",stars:2263,forks:640,starup:2},{title:`ruxailab /

      RUXAILAB`,owner:"ruxailab",name:"RUXAILAB",avatar:"https://avatars.githubusercontent.com/u/43211581?s=40&v=4",path:"/ruxailab/RUXAILAB",ourl:"https://github.com/ruxailab",url:"https://github.com/ruxailab/RUXAILAB",description:"",language:"Vue",stars:202,forks:412,starup:5},{title:`CorentinTh /

      it-tools`,owner:"CorentinTh",name:"it-tools",avatar:"https://avatars.githubusercontent.com/u/25065347?s=40&v=4",path:"/CorentinTh/it-tools",ourl:"https://github.com/CorentinTh",url:"https://github.com/CorentinTh/it-tools",description:"",language:"Vue",stars:41532,forks:5647,starup:71},{title:`AutomaApp /

      automa`,owner:"AutomaApp",name:"automa",avatar:"https://avatars.githubusercontent.com/u/22908993?s=40&v=4",path:"/AutomaApp/automa",ourl:"https://github.com/AutomaApp",url:"https://github.com/AutomaApp/automa",description:"",language:"Vue",stars:21736,forks:2334,starup:9},{title:`yangzongzhuan /

      RuoYi-Vue3`,owner:"yangzongzhuan",name:"RuoYi-Vue3",avatar:"https://avatars.githubusercontent.com/u/19240310?s=40&v=4",path:"/yangzongzhuan/RuoYi-Vue3",ourl:"https://github.com/yangzongzhuan",url:"https://github.com/yangzongzhuan/RuoYi-Vue3",description:"",language:"Vue",stars:6827,forks:2520,starup:9},{title:`wrapper-offline /

      wrapper-offline`,owner:"wrapper-offline",name:"wrapper-offline",avatar:"https://avatars.githubusercontent.com/u/94416681?s=40&v=4",path:"/wrapper-offline/wrapper-offline",ourl:"https://github.com/wrapper-offline",url:"https://github.com/wrapper-offline/wrapper-offline",description:"",language:"Vue",stars:317,forks:372,starup:0},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27239,forks:1990,starup:51},{title:`Tencent /

      tdesign-miniprogram`,owner:"Tencent",name:"tdesign-miniprogram",avatar:"https://avatars.githubusercontent.com/u/7017290?s=40&v=4",path:"/Tencent/tdesign-miniprogram",ourl:"https://github.com/Tencent",url:"https://github.com/Tencent/tdesign-miniprogram",description:"",language:"Vue",stars:1819,forks:349,starup:5},{title:`PanJiaChen /

      vue-element-admin`,owner:"PanJiaChen",name:"vue-element-admin",avatar:"https://avatars.githubusercontent.com/u/8121621?s=40&v=4",path:"/PanJiaChen/vue-element-admin",ourl:"https://github.com/PanJiaChen",url:"https://github.com/PanJiaChen/vue-element-admin",description:"",language:"Vue",stars:90035,forks:30092,starup:9},{title:`WGDashboard /

      WGDashboard`,owner:"WGDashboard",name:"WGDashboard",avatar:"https://avatars.githubusercontent.com/u/25237201?s=40&v=4",path:"/WGDashboard/WGDashboard",ourl:"https://github.com/WGDashboard",url:"https://github.com/WGDashboard/WGDashboard",description:"",language:"Vue",stars:3812,forks:494,starup:10},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4038,forks:622,starup:27},{title:`DependencyTrack /

      frontend`,owner:"DependencyTrack",name:"frontend",avatar:"https://avatars.githubusercontent.com/u/5693141?s=40&v=4",path:"/DependencyTrack/frontend",ourl:"https://github.com/DependencyTrack",url:"https://github.com/DependencyTrack/frontend",description:"",language:"Vue",stars:190,forks:290,starup:2},{title:`OpenListTeam /

      OpenList-Desktop`,owner:"OpenListTeam",name:"OpenList-Desktop",avatar:"https://avatars.githubusercontent.com/u/96409857?s=40&v=4",path:"/OpenListTeam/OpenList-Desktop",ourl:"https://github.com/OpenListTeam",url:"https://github.com/OpenListTeam/OpenList-Desktop",description:"",language:"Vue",stars:1638,forks:81,starup:20},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21758,forks:3878,starup:14}],"Vue-monthly":[{title:`FreeTubeApp /

      FreeTube`,owner:"FreeTubeApp",name:"FreeTube",avatar:"https://avatars.githubusercontent.com/u/48293849?s=40&v=4",path:"/FreeTubeApp/FreeTube",ourl:"https://github.com/FreeTubeApp",url:"https://github.com/FreeTubeApp/FreeTube",description:"",language:"Vue",stars:22748,forks:1659,starup:328},{title:`RikkaApps /

      websites`,owner:"RikkaApps",name:"websites",avatar:"https://avatars.githubusercontent.com/u/12999176?s=40&v=4",path:"/RikkaApps/websites",ourl:"https://github.com/RikkaApps",url:"https://github.com/RikkaApps/websites",description:"",language:"Vue",stars:490,forks:81688,starup:12},{title:`yuhonas /

      free-exercise-db`,owner:"yuhonas",name:"free-exercise-db",avatar:"https://avatars.githubusercontent.com/u/4928?s=40&v=4",path:"/yuhonas/free-exercise-db",ourl:"https://github.com/yuhonas",url:"https://github.com/yuhonas/free-exercise-db",description:"",language:"Vue",stars:2266,forks:552,starup:122},{title:`hefengxian /

      my-ielts`,owner:"hefengxian",name:"my-ielts",avatar:"https://avatars.githubusercontent.com/u/4338497?s=40&v=4",path:"/hefengxian/my-ielts",ourl:"https://github.com/hefengxian",url:"https://github.com/hefengxian/my-ielts",description:"",language:"Vue",stars:4636,forks:511,starup:398},{title:`docmirror /

      dev-sidecar`,owner:"docmirror",name:"dev-sidecar",avatar:"https://avatars.githubusercontent.com/u/1527893?s=40&v=4",path:"/docmirror/dev-sidecar",ourl:"https://github.com/docmirror",url:"https://github.com/docmirror/dev-sidecar",description:"",language:"Vue",stars:25540,forks:3093,starup:476},{title:`DependencyTrack /

      frontend`,owner:"DependencyTrack",name:"frontend",avatar:"https://avatars.githubusercontent.com/u/5693141?s=40&v=4",path:"/DependencyTrack/frontend",ourl:"https://github.com/DependencyTrack",url:"https://github.com/DependencyTrack/frontend",description:"",language:"Vue",stars:190,forks:290,starup:6},{title:`tranxuanthang /

      lrcget`,owner:"tranxuanthang",name:"lrcget",avatar:"https://avatars.githubusercontent.com/u/15942946?s=40&v=4",path:"/tranxuanthang/lrcget",ourl:"https://github.com/tranxuanthang",url:"https://github.com/tranxuanthang/lrcget",description:"",language:"Vue",stars:3482,forks:136,starup:131},{title:`lissy93 /

      dashy`,owner:"lissy93",name:"dashy",avatar:"https://avatars.githubusercontent.com/u/1862727?s=40&v=4",path:"/lissy93/dashy",ourl:"https://github.com/lissy93",url:"https://github.com/lissy93/dashy",description:"",language:"Vue",stars:27239,forks:1990,starup:264},{title:`wu529778790 /

      panhub.shenzjd.com`,owner:"wu529778790",name:"panhub.shenzjd.com",avatar:"https://avatars.githubusercontent.com/u/11481938?s=40&v=4",path:"/wu529778790/panhub.shenzjd.com",ourl:"https://github.com/wu529778790",url:"https://github.com/wu529778790/panhub.shenzjd.com",description:"",language:"Vue",stars:1961,forks:773,starup:143},{title:`Hunlongyu /

      ZY-Player`,owner:"Hunlongyu",name:"ZY-Player",avatar:"https://avatars.githubusercontent.com/u/5760235?s=40&v=4",path:"/Hunlongyu/ZY-Player",ourl:"https://github.com/Hunlongyu",url:"https://github.com/Hunlongyu/ZY-Player",description:"",language:"Vue",stars:14514,forks:2219,starup:39},{title:`inovector /

      mixpost`,owner:"inovector",name:"mixpost",avatar:"https://avatars.githubusercontent.com/u/3392129?s=40&v=4",path:"/inovector/mixpost",ourl:"https://github.com/inovector",url:"https://github.com/inovector/mixpost",description:"",language:"Vue",stars:4038,forks:622,starup:94},{title:`advplyr /

      audiobookshelf-app`,owner:"advplyr",name:"audiobookshelf-app",avatar:"https://avatars.githubusercontent.com/u/67830747?s=40&v=4",path:"/advplyr/audiobookshelf-app",ourl:"https://github.com/advplyr",url:"https://github.com/advplyr/audiobookshelf-app",description:"",language:"Vue",stars:2884,forks:533,starup:50},{title:`frappe /

      helpdesk`,owner:"frappe",name:"helpdesk",avatar:"https://avatars.githubusercontent.com/u/65544983?s=40&v=4",path:"/frappe/helpdesk",ourl:"https://github.com/frappe",url:"https://github.com/frappe/helpdesk",description:"",language:"Vue",stars:3554,forks:1066,starup:58},{title:`vueComponent /

      ant-design-vue`,owner:"vueComponent",name:"ant-design-vue",avatar:"https://avatars.githubusercontent.com/u/6937879?s=40&v=4",path:"/vueComponent/ant-design-vue",ourl:"https://github.com/vueComponent",url:"https://github.com/vueComponent/ant-design-vue",description:"",language:"Vue",stars:21758,forks:3878,starup:61},{title:`Smaug6739 /

      Alexandrie`,owner:"Smaug6739",name:"Alexandrie",avatar:"https://avatars.githubusercontent.com/u/59796136?s=40&v=4",path:"/Smaug6739/Alexandrie",ourl:"https://github.com/Smaug6739",url:"https://github.com/Smaug6739/Alexandrie",description:"",language:"Vue",stars:4028,forks:307,starup:114},{title:`cfw-guide /

      ios.cfw.guide`,owner:"cfw-guide",name:"ios.cfw.guide",avatar:"https://avatars.githubusercontent.com/u/65916846?s=40&v=4",path:"/cfw-guide/ios.cfw.guide",ourl:"https://github.com/cfw-guide",url:"https://github.com/cfw-guide/ios.cfw.guide",description:"",language:"Vue",stars:804,forks:277,starup:21},{title:`AutomaApp /

      automa`,owner:"AutomaApp",name:"automa",avatar:"https://avatars.githubusercontent.com/u/22908993?s=40&v=4",path:"/AutomaApp/automa",ourl:"https://github.com/AutomaApp",url:"https://github.com/AutomaApp/automa",description:"",language:"Vue",stars:21736,forks:2334,starup:56}]},mt=A({__name:"index",setup(k){const{view:r,dateRange:o,language:s,color:i}=K(),l=Y(()=>v(Z[`${s.value}-${o.value}`]));_("color",i),_("data",l);function v(u){return u.sort((a,n)=>n.starup-a.starup)}return(u,a)=>{const n=L,g=J,m=M,d=F,t=G,e=E,y=H,w=Q,I=q;return c(),S("div",null,[b(d,null,{default:T(()=>[b(n,{modelValue:h(o),"onUpdate:modelValue":a[0]||(a[0]=p=>x(o)?o.value=p:null)},null,8,["modelValue"]),b(g,{modelValue:h(s),"onUpdate:modelValue":a[1]||(a[1]=p=>x(s)?s.value=p:null)},null,8,["modelValue"]),b(m,{modelValue:h(r),"onUpdate:modelValue":a[2]||(a[2]=p=>x(r)?r.value=p:null),"show-starup":!0},null,8,["modelValue"])]),_:1}),b(B,{name:"fade-top",mode:"out-in"},{default:T(()=>[h(r)==="list"?(c(),f(e,{key:0},{icons:T(({repo:p})=>[b(t,{title:"starup",icon:"i-ph:star-half-bold",text:p.starup,"text-red":""},null,8,["text"])]),_:1})):h(r)==="table"?(c(),f(y,{key:1,"has-starup":""})):h(r)==="chart"?(c(),f(w,{key:2})):(c(),f(I,{key:3,data:h(l)},null,8,["data"]))]),_:1})])}}});export{mt as default};
