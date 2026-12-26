var yt={LANES:4,LANE_WIDTH:3.7,ROAD_WIDTH:14.8,SHOULDER:1.5,DECK_WIDTH:17.8,LANE_CENTERS:[-5.55,-1.85,1.85,5.55],MAX_Z_AHEAD:360,MIN_Z_BEHIND:-28,SEGMENTS:78},Ts=[{id:"stock",name:"Factory Stock",hex:"stock",metalness:.72,roughness:.16},{id:"rosso",name:"Rosso Corsa",hex:"#d9111c",metalness:.58,roughness:.14},{id:"arancio",name:"Arancio Borealis",hex:"#ff5500",metalness:.72,roughness:.15},{id:"bayside",name:"Bayside Blue",hex:"#0c5bd6",metalness:.78,roughness:.15},{id:"lizard",name:"Verde Mantis",hex:"#5ce010",metalness:.66,roughness:.16},{id:"giallo",name:"Giallo Modena",hex:"#f7c600",metalness:.62,roughness:.15},{id:"pearl",name:"Pearl White",hex:"#eef2f8",metalness:.3,roughness:.14},{id:"midnight",name:"Midnight Purple",hex:"#501894",metalness:.86,roughness:.14},{id:"silver",name:"Liquid Silver",hex:"#b8c2d0",metalness:.92,roughness:.14},{id:"obsidian",name:"Stealth Black",hex:"#161920",metalness:.78,roughness:.16},{id:"sakura",name:"Cyber Pink",hex:"#f53b94",metalness:.68,roughness:.15}],eo=[{id:"off",name:"Off",hex:null},{id:"cyan",name:"Cyan",hex:"#00f0ff"},{id:"magenta",name:"Shockwave",hex:"#ff1ea6"},{id:"amber",name:"Solar",hex:"#ff8c00"},{id:"lime",name:"Acid Lime",hex:"#5eff1a"},{id:"blue",name:"Cobalt",hex:"#2b6cff"},{id:"red",name:"Crimson",hex:"#ff1c30"}],Dd=[{id:"stock",name:"Stock"},{id:"gold",name:"Gold"},{id:"black",name:"Stealth"},{id:"chrome",name:"Chrome"},{id:"white",name:"JDM White"}],jt=[{id:"ferrari_laferrari",name:"FERRARI LaFERRARI",badge:"S-CLASS \xB7 V12",subtitle:"6.3L NA V12 HY-KERS \xB7 963 HP \xB7 Maranello Icon",modelUrl:"./models/ferrari_laferrari.glb?v=5",rotY:0,targetLength:4.7,paintMatchers:["body"],rimMatchers:["rim"],wheelMatchers:["rim","tread","disc"],exhausts:[[-.56,.36,2.28,.92],[-.42,.36,2.28,.92],[.42,.36,2.28,.92],[.56,.36,2.28,.92]],tailPos:[[-.72,.72,2.28],[.72,.72,2.28]],defaultPaint:"rosso",defaultRim:"stock",defaultGlow:"off",width:2,length:4.7,height:1.12,engineProfile:"ferrari",revClip:"ferrari_rev",stats:{speed:99,accel:98,handling:98,nitro:94},physics:{maxSpeedKmh:372,accelRate:33.8,brakeRate:44,steerSpeed:12.6,grip:.98,nitroPower:1.33,shockwavePower:1.48,nitroCapacity:105,nitroDrain:22,nitroRegen:5.4,redlineRpm:9250,gears:[0,72,134,196,256,314,372]}},{id:"lamborghini",name:"LAMBO CENTENARIO",badge:"S-CLASS \xB7 V12",subtitle:"6.5L NA V12 Roadster \xB7 770 HP \xB7 Carbon Bull",modelUrl:"./models/lamborghini.glb?v=5",rotY:Math.PI,targetLength:4.78,paintMatchers:["material_0","body","paint","carpaint"],rimMatchers:["crbn_jante","jante","rim"],wheelMatchers:["wheel","roue","jante"],exhausts:[[-.14,.42,2.34,.95],[.14,.42,2.34,.95]],tailPos:[[-.68,.7,2.32],[.68,.7,2.32]],defaultPaint:"stock",defaultRim:"stock",defaultGlow:"amber",width:2.08,length:4.78,height:1.15,engineProfile:"v12",revClip:"lambo_rev",stats:{speed:99,accel:97,handling:93,nitro:92},physics:{maxSpeedKmh:382,accelRate:33.4,brakeRate:41,steerSpeed:11.8,grip:.96,nitroPower:1.33,shockwavePower:1.48,nitroCapacity:105,nitroDrain:23,nitroRegen:4.8,redlineRpm:8800,gears:[0,74,136,198,260,322,382]}},{id:"gtr_r34",name:"BRIAN'S GT-R R34",badge:"2F2F \xB7 RB26",subtitle:"2 Fast 2 Furious Skyline \xB7 Platinum Silver & Blue Stripes",modelUrl:"./models/gtr_r34.glb?v=5",rotY:Math.PI/2,targetLength:4.6,paintMatchers:["material.001","body","paint","carpaint","blue"],rimMatchers:["material.004","material.005","rim","wheel","alloy"],wheelMatchers:["wheel","tire","roda"],exhausts:[[.48,.28,2.26,1.3]],tailPos:[[-.56,.72,2.25],[.56,.72,2.25]],defaultPaint:"stock",defaultRim:"chrome",defaultGlow:"blue",livery:"2f2f_r34",width:1.9,length:4.6,height:1.34,engineProfile:"jdm_turbo",revClip:"gtr_rev",stats:{speed:94,accel:95,handling:97,nitro:99},physics:{maxSpeedKmh:350,accelRate:32,brakeRate:42,steerSpeed:12.4,grip:.97,nitroPower:1.38,shockwavePower:1.54,nitroCapacity:115,nitroDrain:20,nitroRegen:6.5,redlineRpm:8400,gears:[0,66,122,178,234,292,350]}},{id:"mclaren",name:"McLAREN P1",badge:"S-CLASS \xB7 V8TT",subtitle:"3.8L Twin-Turbo Hybrid V8 \xB7 Carbon Monocage",modelUrl:"./models/mclaren.glb",rotY:Math.PI,targetLength:4.62,paintMatchers:["carpaint"],rimMatchers:["rim","wheel","alloy"],wheelMatchers:["wheel","tyre"],exhausts:[[0,.56,2.26,1.15]],tailPos:[[-.64,.7,2.26],[.64,.7,2.26]],defaultPaint:"stock",defaultRim:"stock",defaultGlow:"amber",width:2.02,length:4.62,height:1.18,engineProfile:"ferrari",revClip:"ferrari_rev",stats:{speed:98,accel:98,handling:97,nitro:94},physics:{maxSpeedKmh:378,accelRate:34,brakeRate:43,steerSpeed:12.1,grip:.97,nitroPower:1.34,shockwavePower:1.48,nitroCapacity:108,nitroDrain:22,nitroRegen:5.5,redlineRpm:8500,gears:[0,74,134,194,256,316,378]}},{id:"porsche_911",name:"PORSCHE 911",badge:"A-CLASS \xB7 FLAT-6",subtitle:"Carrera 4S \xB7 Twin-Turbo Flat-6 \xB7 Precision",modelUrl:"./models/porsche_911.glb",rotY:Math.PI,targetLength:4.56,paintMatchers:["paint","coat"],rimMatchers:["silver","rim"],wheelMatchers:["wheel","tire"],exhausts:[[-.44,.3,2.22,.95],[.44,.3,2.22,.95]],tailPos:[[-.62,.72,2.22],[.62,.72,2.22]],defaultPaint:"stock",defaultRim:"stock",defaultGlow:"lime",width:1.96,length:4.56,height:1.28,engineProfile:"flat6",revClip:"ferrari_rev",stats:{speed:93,accel:94,handling:100,nitro:92},physics:{maxSpeedKmh:348,accelRate:31.6,brakeRate:44,steerSpeed:12.6,grip:.99,nitroPower:1.33,shockwavePower:1.48,nitroCapacity:108,nitroDrain:22,nitroRegen:5.6,redlineRpm:8600,gears:[0,66,120,176,232,290,348]}},{id:"bmw_m3gtr",name:"BMW M3 GTR",badge:"LEGEND \xB7 V8",subtitle:"4.0L Race V8 \xB7 E46 Street Icon",modelUrl:"./models/bmw_m3gtr.glb",rotY:Math.PI,targetLength:4.62,paintMatchers:["bmw_m3_gtr","body"],rimMatchers:["rim2","rim"],wheelMatchers:["wheel","tire"],exhausts:[[-.44,.28,2.26,1],[.44,.28,2.26,1]],tailPos:[[-.6,.72,2.24],[.6,.72,2.24]],defaultPaint:"stock",defaultRim:"stock",defaultGlow:"blue",width:1.92,length:4.62,height:1.32,engineProfile:"v8_race",revClip:"gtr_rev",stats:{speed:92,accel:93,handling:97,nitro:96},physics:{maxSpeedKmh:346,accelRate:31.2,brakeRate:42,steerSpeed:12.2,grip:.97,nitroPower:1.36,shockwavePower:1.5,nitroCapacity:112,nitroDrain:21,nitroRegen:6,redlineRpm:8400,gears:[0,66,120,176,232,288,346]}},{id:"honda_nsx",name:"HONDA NSX-R",badge:"JDM \xB7 VTEC V6",subtitle:"1992 3.0L VTEC V6 \xB7 Mid-Engine Legend",modelUrl:"./models/honda_nsx.glb",rotY:Math.PI,targetLength:4.52,paintMatchers:["body_paint","paint","body"],rimMatchers:["rim1","rim"],wheelMatchers:["wheel","tyre"],exhausts:[[-.42,.28,2.22,.95],[.42,.28,2.22,.95]],tailPos:[[-.6,.68,2.22],[.6,.68,2.22]],defaultPaint:"stock",defaultRim:"stock",defaultGlow:"red",width:1.9,length:4.52,height:1.18,engineProfile:"flat6",revClip:"ferrari_rev",stats:{speed:90,accel:91,handling:98,nitro:95},physics:{maxSpeedKmh:336,accelRate:30.2,brakeRate:41,steerSpeed:12.4,grip:.98,nitroPower:1.36,shockwavePower:1.5,nitroCapacity:114,nitroDrain:21,nitroRegen:6,redlineRpm:8500,gears:[0,64,118,172,226,280,336]}},{id:"gtr_r35",name:"GT-R R35 NISMO",badge:"S-CLASS \xB7 VR38",subtitle:"3.8L Twin-Turbo V6 \xB7 Godzilla NISMO AWD",modelUrl:"./models/gtr_r35.glb",rotY:Math.PI,targetLength:4.7,paintMatchers:["bodycolor","body","paint"],rimMatchers:["rim","wheel"],wheelMatchers:["wheel","tire"],exhausts:[[-.5,.28,2.3,1],[.5,.28,2.3,1]],tailPos:[[-.62,.74,2.28],[.62,.74,2.28]],defaultPaint:"stock",defaultRim:"stock",defaultGlow:"magenta",width:1.96,length:4.7,height:1.34,engineProfile:"jdm_turbo",revClip:"gtr_rev",stats:{speed:96,accel:98,handling:95,nitro:96},physics:{maxSpeedKmh:364,accelRate:33.8,brakeRate:41,steerSpeed:11.7,grip:.97,nitroPower:1.35,shockwavePower:1.5,nitroCapacity:116,nitroDrain:21,nitroRegen:6,redlineRpm:7600,gears:[0,70,128,186,246,304,364]}}],sn={night:{id:"night",name:"Tokyo Bay Neon",skyTop:"#030616",skyMid:"#0d163c",skyHorizon:"#3c155e",fogColor:"#191038",fogDensity:.0036,ambientColor:"#7b92db",ambientIntensity:1.05,hemiSky:"#6892ff",hemiGround:"#1b112c",hemiIntensity:1.15,sunColor:"#b8d4ff",sunIntensity:1.85,sunPos:[30,58,-80],rimColor:"#ff2ca8",rimIntensity:1.4,rimPos:[-35,18,40],lampColor:"#ffe3a8",lampGlow:"#ffbe55",asphaltTint:"#cdd8f5",wetIntensity:.92,sunDiscColor:"#e4eeff",sunDiscGlow:"#528dff",sunDiscY:.21,envTop:"#0b173c",envMid:"#2f1c5e",envBottom:"#080b18",waterColor:"#060c1f",starsOpacity:.95,neonA:"#00f0ff",neonB:"#ff2ba6",hasPalms:!1,hasMountains:!1},sunset:{id:"sunset",name:"Dubai Golden Coast",skyTop:"#18184a",skyMid:"#8a325c",skyHorizon:"#ff8a3d",fogColor:"#cc5c42",fogDensity:.0032,ambientColor:"#ffbe99",ambientIntensity:1.12,hemiSky:"#ffa670",hemiGround:"#321e3f",hemiIntensity:1.15,sunColor:"#ffdbb0",sunIntensity:2.5,sunPos:[-18,22,-110],rimColor:"#7a6bff",rimIntensity:1,rimPos:[40,26,30],lampColor:"#ffda9e",lampGlow:"#ff9436",asphaltTint:"#f0d4c6",wetIntensity:.72,sunDiscColor:"#fff5c8",sunDiscGlow:"#ff6a1f",sunDiscY:.13,envTop:"#262464",envMid:"#eb6c47",envBottom:"#1c1428",waterColor:"#2d1c34",starsOpacity:.12,neonA:"#ffaa22",neonB:"#ff2d78",hasPalms:!0,hasMountains:!1},dawn:{id:"dawn",name:"Alpine Tunnel Run",skyTop:"#0a1f3d",skyMid:"#1f5578",skyHorizon:"#9be0d8",fogColor:"#43798c",fogDensity:.0034,ambientColor:"#bfe6f0",ambientIntensity:1.15,hemiSky:"#98e6f4",hemiGround:"#1a2736",hemiIntensity:1.15,sunColor:"#fff5dc",sunIntensity:2.25,sunPos:[42,34,-100],rimColor:"#00eaff",rimIntensity:.9,rimPos:[-40,18,25],lampColor:"#ddf6ff",lampGlow:"#8aeaff",asphaltTint:"#d6e8ee",wetIntensity:.8,sunDiscColor:"#fffbe6",sunDiscGlow:"#6cf0dd",sunDiscY:.19,envTop:"#163c62",envMid:"#70c2cc",envBottom:"#111e2b",waterColor:"#102a3d",starsOpacity:.05,neonA:"#00f2ff",neonB:"#5effb8",hasPalms:!1,hasMountains:!0}},Pr=[{id:"openworld",name:"OPEN WORLD",desc:"CarX Street city \xB7 Free roam, Drift & Races!"},{id:"race",name:"GRAND PRIX",desc:"6-car supercar race \xB7 Battle for 1st!"},{id:"rush",name:"HIGHWAY RUSH",desc:"Ramps, Shockwave & light traffic"},{id:"cruise",name:"FREE CRUISE",desc:"Relaxed open road \xB7 No crash limit"}],Nd=[0,800,2e3,4200],kd={quality:"auto",control:"buttons",autoGas:!1,muted:!1,theme:"night",mode:"openworld"},Es=[{id:"sedan",width:1.84,length:4.56,height:1.4,speedMin:96,speedMax:136,weight:32},{id:"coupe",width:1.88,length:4.44,height:1.28,speedMin:118,speedMax:162,weight:24},{id:"hatch",width:1.78,length:4.02,height:1.44,speedMin:90,speedMax:126,weight:18},{id:"suv",width:2,length:4.72,height:1.74,speedMin:95,speedMax:130,weight:18},{id:"van",width:1.94,length:4.8,height:1.9,speedMin:78,speedMax:110,weight:6},{id:"bus",width:2.38,length:9.2,height:2.95,speedMin:70,speedMax:88,weight:2}],Rs=["#dce1ea","#252b36","#838c9c","#184b96","#9a1822","#235846","#c69a4a","#485668","#eef0f5","#52366e","#c45926","#216e7e"];var Nf=0,Rh=1,kf=2;var Aa=1,Ff=2,ur=3,ci=0,on=1,At=2,fs=0,dr=1,Vt=2,Ah=3,Ch=4,Uf=5;var ps=100,Of=101,Bf=102,Hf=103,Gf=104,zf=200,Vf=201,Wf=202,Xf=203,Ph=204,Ih=205,qf=206,Yf=207,Kf=208,jf=209,Jf=210,Zf=211,$f=212,Qf=213,ep=214,Bo=0,Ho=1,Go=2,Ys=3,zo=4,Vo=5,Wo=6,Xo=7,Lh=0,tp=1,np=2,li=0,Dh=1,Nh=2,kh=3,Ca=4,Fh=5,Uh=6,Oh=7,dh="attached",ip="detached",Bh=300,Li=301,qi=302,ms=303,Pa=304,Ut=1e3,rn=1001,Ks=1002,Nt=1003,fr=1004;var Ia=1005;var Zt=1006,gc=1007;var hi=1008;var Sn=1009,Hh=1010,Gh=1011,pr=1012,bc=1013,Kn=1014,_n=1015,jn=1016,xc=1017,_c=1018,gs=1020,zh=35902,Vh=35899,Wh=1021,Xh=1022,Un=1023,si=1026,ui=1027,yc=1028,vc=1029,Yi=1030,Mc=1031;var Sc=1033,La=33776,Da=33777,Na=33778,ka=33779,wc=35840,Tc=35841,Ec=35842,Rc=35843,Ac=36196,Cc=37492,Pc=37496,Ic=37488,Lc=37489,Fa=37490,Dc=37491,Nc=37808,kc=37809,Fc=37810,Uc=37811,Oc=37812,Bc=37813,Hc=37814,Gc=37815,zc=37816,Vc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,Kc=36492,jc=36494,Jc=36495,Zc=36283,$c=36284,Ua=36285,Qc=36286;var rs=2300,as=2301,Uo=2302,fh=2303,ph=2400,mh=2401,gh=2402,sp=2500;var qh=0,Oa=1,mr=2,rp=3200;var el=0,ap=1,Di="",tt="srgb",an="srgb-linear",jr="linear",Et="srgb";var Oo=7680;var op=519,cp=512,lp=513,hp=514,Yh=515,up=516,dp=517,Kh=518,jh=519,Jh=35044;var Zh="300 es",Ln=2e3,js=2001;function a0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var o0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(o0.Float16Array=Float16Array);function c0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fp(){let s=Js("canvas");return s.style.display="block",s}var Fd={},Zs=null;function Jr(...s){let e="THREE."+s.shift();Zs?Zs("log",e,...s):console.log(e,...s)}function pp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function We(...s){s=pp(s);let e="THREE."+s.shift();if(Zs)Zs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ke(...s){s=pp(s);let e="THREE."+s.shift();if(Zs)Zs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Dn(...s){let e=s.join(" ");e in Fd||(Fd[e]=!0,We(...s))}function mp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gp={[Bo]:Bo,[Go]:Wo,[zo]:zo,[Ys]:Vo,[Ho]:Ho,[Wo]:Go,[Xo]:Xo,[Vo]:Ys},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Xr=Math.PI/180,os=180/Math.PI;function Jn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function lt(s,e,t){return Math.max(e,Math.min(t,s))}function $h(s,e){return(s%e+e)%e}function l0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function h0(s,e,t){return s!==e?(t-s)/(e-s):0}function qr(s,e,t){return(1-t)*s+t*e}function u0(s,e,t,n){return qr(s,e,1-Math.exp(-t*n))}function d0(s,e=1){return e-Math.abs($h(s,e*2)-e)}function f0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function p0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function m0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function g0(s,e){return s+Math.random()*(e-s)}function b0(s){return s*(.5-Math.random())}function x0(s){s!==void 0&&(Ud=s);let e=Ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(s){return s*Xr}function y0(s){return s*os}function v0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function M0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Ba(s){return Math.pow(2,Math.floor(Math.log2(s)))}function S0(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*p,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*p,o*l);break;case"ZYZ":s.set(c*p,c*f,o*h,o*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function eu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var nl={DEG2RAD:Xr,RAD2DEG:os,generateUUID:Jn,clamp:lt,euclideanModulo:$h,mapLinear:l0,inverseLerp:h0,lerp:qr,damp:u0,pingpong:d0,smoothstep:f0,smootherstep:p0,randInt:m0,randFloat:g0,randFloatSpread:b0,seededRandom:x0,degToRad:_0,radToDeg:y0,isPowerOfTwo:v0,ceilPowerOfTwo:M0,floorPowerOfTwo:Ba,setQuaternionFromProperEuler:S0,normalize:eu,denormalize:Qh},au=class au{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;var pe=au,Rn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,o=Math.sin(o*y)/_,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+v*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+v*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-o*f,e[t+2]=l*p+h*f+o*d-c*u,e[t+3]=h*p-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ou=class ou{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;var L=ou,Fl=new L,Od=new Rn,cu=class cu{constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],y=i[1],_=i[4],x=i[7],w=i[2],S=i[5],b=i[8];return r[0]=a*v+o*y+c*w,r[3]=a*g+o*_+c*S,r[6]=a*m+o*x+c*b,r[1]=l*v+h*y+u*w,r[4]=l*g+h*_+u*S,r[7]=l*m+h*x+u*b,r[2]=d*v+f*y+p*w,r[5]=d*g+f*_+p*S,r[8]=d*m+f*x+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var nt=cu,Ul=new nt,Bd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){let s={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[an]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:Bd,fromXYZ:Hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tt},outputColorSpaceConfig:{drawingBufferColorSpace:tt}},[tt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Bd,fromXYZ:Hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tt}}}),s}var ot=w0();function vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var As,qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Js("canvas")),As.width=e.width,As.height=e.height;let i=As.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T0=0,$s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ol(i[a].image)):r.push(Ol(i[a]))}else r=Ol(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var E0=0,Bl=new L,$t=class s extends ri{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=rn,i=rn,r=Zt,a=hi,o=Un,c=Sn,l=s.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Jn(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ut:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case Ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ut:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case Ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Bh;$t.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(f+1)/2,w=(m+1)/2,S=(h+d)/4,b=(u+v)/4,M=(p+g)/4;return _>x&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=b/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=b/r,i=M/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var vt=lu,Yo=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zr=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mc=class mc{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,p,v,g)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,v=l*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,A0)}lookAt(e,t,n){let i=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ki.crossVectors(n,Tn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ki.crossVectors(n,Tn)),ki.normalize(),to.crossVectors(Tn,ki),i[0]=ki.x,i[4]=to.x,i[8]=Tn.x,i[1]=ki.y,i[5]=to.y,i[9]=Tn.y,i[2]=ki.z,i[6]=to.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],w=n[15],S=i[0],b=i[4],M=i[8],A=i[12],R=i[1],I=i[5],N=i[9],P=i[13],B=i[2],H=i[6],X=i[10],G=i[14],ee=i[3],O=i[7],Y=i[11],z=i[15];return r[0]=a*S+o*R+c*B+l*ee,r[4]=a*b+o*I+c*H+l*O,r[8]=a*M+o*N+c*X+l*Y,r[12]=a*A+o*P+c*G+l*z,r[1]=h*S+u*R+d*B+f*ee,r[5]=h*b+u*I+d*H+f*O,r[9]=h*M+u*N+d*X+f*Y,r[13]=h*A+u*P+d*G+f*z,r[2]=p*S+v*R+g*B+m*ee,r[6]=p*b+v*I+g*H+m*O,r[10]=p*M+v*N+g*X+m*Y,r[14]=p*A+v*P+g*G+m*z,r[3]=y*S+_*R+x*B+w*ee,r[7]=y*b+_*I+x*H+w*O,r[11]=y*M+_*N+x*X+w*Y,r[15]=y*A+_*P+x*G+w*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15],y=c*f-l*d,_=o*f-l*u,x=o*d-c*u,w=a*f-l*h,S=a*d-c*h,b=a*u-o*h;return t*(v*y-g*_+m*x)-n*(p*y-g*w+m*S)+i*(p*_-v*w+m*b)-r*(p*x-v*S+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=t*o-n*a,_=t*c-i*a,x=t*l-r*a,w=n*c-i*o,S=n*l-r*o,b=i*l-r*c,M=h*v-u*p,A=h*g-d*p,R=h*m-f*p,I=u*g-d*v,N=u*m-f*v,P=d*m-f*g,B=y*P-_*N+x*I+w*R-S*A+b*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(o*P-c*N+l*I)*H,e[1]=(i*N-n*P-r*I)*H,e[2]=(v*b-g*S+m*w)*H,e[3]=(d*S-u*b-f*w)*H,e[4]=(c*R-a*P-l*A)*H,e[5]=(t*P-i*R+r*A)*H,e[6]=(g*x-p*b-m*_)*H,e[7]=(h*b-d*x+f*_)*H,e[8]=(a*N-o*R+l*M)*H,e[9]=(n*R-t*N-r*M)*H,e[10]=(p*S-v*x+m*y)*H,e[11]=(u*x-h*S-f*y)*H,e[12]=(o*A-a*I-c*M)*H,e[13]=(t*I-n*A+i*M)*H,e[14]=(v*_-p*w-g*y)*H,e[15]=(h*w-u*_+d*y)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,v=a*h,g=a*u,m=o*u,y=c*l,_=c*h,x=c*u,w=n.x,S=n.y,b=n.z;return i[0]=(1-(v+m))*w,i[1]=(f+x)*w,i[2]=(p-_)*w,i[3]=0,i[4]=(f-x)*S,i[5]=(1-(d+m))*S,i[6]=(g+y)*S,i[7]=0,i[8]=(p+_)*b,i[9]=(g-y)*b,i[10]=(1-(d+v))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(i[0],i[1],i[2]).length(),o=Cs.set(i[4],i[5],i[6]).length(),c=Cs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Gn.copy(this);let l=1/a,h=1/o,u=1/c;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=Ln,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===Ln)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===js)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Ln,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===Ln)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===js)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mc.prototype.isMatrix4=!0;var it=mc,Cs=new L,Gn=new it,R0=new L(0,0,0),A0=new L(1,1,1),ki=new L,to=new L,Tn=new L,Gd=new it,zd=new Rn,Mi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C0=0,Vd=new L,Ps=new Rn,mi=new it,no=new L,Ir=new L,P0=new L,I0=new Rn,Wd=new L(1,0,0),Xd=new L(0,1,0),qd=new L(0,0,1),Yd={type:"added"},L0={type:"removed"},Is={type:"childadded",child:null},Hl={type:"childremoved",child:null},Gl=!0,zl=!0,Ct=class s extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Mi,n=new Rn,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new nt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Ir,no,this.up):mi.lookAt(no,Ir,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(mi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),Is.child=e,this.dispatchEvent(Is),Is.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=e}};Ct.DEFAULT_UP=new L(0,1,0);var Ze=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function Vl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=$h(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vl(a,r,e+1/3),this.g=Vl(a,r,e),this.b=Vl(a,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=tt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=bp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return ot.workingToColorSpace(dn.copy(this),e),Math.round(lt(dn.r*255,0,255))*65536+Math.round(lt(dn.g*255,0,255))*256+Math.round(lt(dn.b*255,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(dn.copy(this),t);let n=dn.r,i=dn.g,r=dn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=tt){ot.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,i=dn.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Qi),zn.s===0&&(zn.h=Qi.h),Qi.s===0&&(Qi.h=zn.h);let n=qr(zn.h,Qi.h,t),i=qr(zn.s,Qi.s,t),r=qr(zn.l,Qi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Ne;Ne.NAMES=bp;var Qr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ea=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new L,gi=new L,Wl=new L,bi=new L,Ls=new L,Ds=new L,Kd=new L,Xl=new L,ql=new L,Yl=new L,Kl=new vt,jl=new vt,Jl=new vt,er=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Vn.subVectors(e,t),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Vn.subVectors(i,t),gi.subVectors(n,t),Wl.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(gi),c=Vn.dot(Wl),l=gi.dot(gi),h=gi.dot(Wl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(a,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Kl.setScalar(0),jl.setScalar(0),Jl.setScalar(0),Kl.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(jl,r.y),a.addScaledVector(Jl,r.z),a}static isFrontFacing(e,t,n,i){return Vn.subVectors(n,t),gi.subVectors(e,t),Vn.cross(gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ls.subVectors(i,n),Ds.subVectors(r,n),Xl.subVectors(e,n);let c=Ls.dot(Xl),l=Ds.dot(Xl);if(c<=0&&l<=0)return t.copy(n);ql.subVectors(e,i);let h=Ls.dot(ql),u=Ds.dot(ql);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ls,a);Yl.subVectors(e,r);let f=Ls.dot(Yl),p=Ds.dot(Yl);if(p>=0&&f<=p)return t.copy(r);let v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Ds,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Kd.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Kd,o);let m=1/(g+v+d);return a=v*m,o=d*m,t.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lr),so.subVectors(this.max,Lr),Ns.subVectors(e.a,Lr),ks.subVectors(e.b,Lr),Fs.subVectors(e.c,Lr),!Zl(N0,Ns,ks,Fs,so)))return!1;Fi.subVectors(ks,Ns),Ui.subVectors(Fs,ks),es.subVectors(Ns,Fs);let t=[0,-Fi.z,Fi.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Fi.z,0,-Fi.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Fi.y,Fi.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return Zl(t,Ns,ks,Fs,so)?(ro.crossVectors(Fi,Ui),t=[ro.x,ro.y,ro.z],Zl(t,Ns,ks,Fs,so)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new L,new L,new L,new L,new L,new L,new L,new L],Wn=new L,io=new Qt,Ns=new L,ks=new L,Fs=new L,Fi=new L,Ui=new L,es=new L,Lr=new L,so=new L,ro=new L,ts=new L,N0=[1,0,0,0,1,0,0,0,1];function Zl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qt=new L,ao=new pe,k0=0,Mt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):eu(e,this.array)}};var tr=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var nr=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},F0=new Qt,Dr=new L,$l=new L,yn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add($l)),this.expandByPoint(Dr.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},U0=0,In=new it,Ql=new Ct,Us=new L,En=new Qt,Nr=new Qt,ti=new L,oo=new L,co=new L,Rt=class s extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?nr:tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,En.min),co.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(oo.addVectors(En.min,Nr.min),co.addVectors(En.max,Nr.max),En.expandByPoint(oo),En.expandByPoint(co)):(En.expandByPoint(Nr.min),En.expandByPoint(Nr.max))}En.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ti.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ti.fromBufferAttribute(o,l),c&&(Us.fromBufferAttribute(e,l),ti.add(Us)),i=Math.max(i,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new L,c[A]=new L;let h=new L,u=new L,d=new L,f=new pe,p=new pe,v=new pe,g=new L,m=new L;function y(A,R,I){l[A]=l[R]=l[I]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(N),o[A].add(g),o[R].add(g),o[I].add(g),c[A].add(m),c[R].add(m),c[I].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,R=_.length;A<R;++A){let I=_[A],N=I.start,P=I.count;for(let B=N,H=Math.min(e.count,N+P);B<H;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new L,w=new L,S=new L,b=new L;function M(A){S.fromBufferAttribute(i,A),b.copy(S);let R=o[A];x.copy(R),x.sub(S.multiplyScalar(S.dot(R))).normalize(),x.lengthSq()===0&&(Math.abs(b.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(b,x).normalize()),w.crossVectors(b,R);let N=w.dot(c[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,N)}for(let A=0,R=n.count;A<R;++A)l[A]&&M(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Mt(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Jn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var mn=new L,ai=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?tl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):eu(e,this.data.array)}},eh=new L,O0=new L,B0=new nt,Xn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=eh.subVectors(n,t).cross(O0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(eh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||B0.getNormalMatrix(e),i=this.coplanarPoint(eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},H0=0,gn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=dr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bn=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Os,kr=new L,Bs=new L,Hs=new L,Gs=new pe,Fr=new pe,xp=new it,lo=new L,Ur=new L,ho=new L,Jd=new pe,th=new pe,Zd=new pe,vn=class extends Ct{constructor(e=new bn){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Si(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new ai(n,3,0,!1)),Os.setAttribute("uv",new ai(n,2,3,!1))}this.geometry=Os,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),xp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-Hs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;uo(lo.set(-.5,-.5,0),Hs,a,Bs,i,r),uo(Ur.set(.5,-.5,0),Hs,a,Bs,i,r),uo(ho.set(.5,.5,0),Hs,a,Bs,i,r),Jd.set(0,0),th.set(1,0),Zd.set(1,1);let o=e.ray.intersectTriangle(lo,Ur,ho,!1,kr);if(o===null&&(uo(Ur.set(-.5,.5,0),Hs,a,Bs,i,r),th.set(0,1),o=e.ray.intersectTriangle(lo,ho,Ur,!1,kr),o===null))return;let c=e.ray.origin.distanceTo(kr);c<e.near||c>e.far||t.push({distance:c,point:kr.clone(),uv:er.getInterpolation(kr,lo,Ur,ho,Jd,th,Zd,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function uo(s,e,t,n,i,r){Gs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Fr.x=r*Gs.x-i*Gs.y,Fr.y=i*Gs.x+r*Gs.y):Fr.copy(Gs),s.copy(e),s.x+=Fr.x,s.y+=Fr.y,s.applyMatrix4(xp)}var _i=new L,nh=new L,fo=new L,po=new L,cs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){nh.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(nh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),c=-po.dot(fo),l=po.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(nh).addScaledVector(fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),i=_i.dot(_i)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,_=n.z-a.z,x=Math.abs(c),w=Math.abs(l),S=Math.abs(h),b,M,A,R,I,N,P,B,H,X,G,ee;if(x>=w&&x>=S?(A=c,N=u,H=p,ee=m,c>=0?(b=l,M=h,R=d,I=f,P=v,B=g,X=y,G=_):(b=h,M=l,R=f,I=d,P=g,B=v,X=_,G=y)):w>=S?(A=l,N=d,H=v,ee=y,l>=0?(b=h,M=c,R=f,I=u,P=g,B=p,X=_,G=m):(b=c,M=h,R=u,I=f,P=p,B=g,X=m,G=_)):(A=h,N=f,H=g,ee=_,h>=0?(b=c,M=l,R=u,I=d,P=p,B=v,X=m,G=y):(b=l,M=c,R=d,I=u,P=v,B=p,X=y,G=m)),A===0)return null;let O=b/A,Y=M/A,z=1/A,Z=R-O*N,ae=I-Y*N,D=P-O*H,K=B-Y*H,de=X-O*ee,ve=G-Y*ee,ce=de*K-ve*D,be=Z*ve-ae*de,Tt=D*ae-K*Z;if(i){if(ce<0||be<0||Tt<0)return null}else if((ce<0||be<0||Tt<0)&&(ce>0||be>0||Tt>0))return null;let Le=ce+be+Tt;if(Le===0)return null;let qe=z*(ce*N+be*H+Tt*ee);return(Le>0?qe<0:qe>0)?null:this.at(qe/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$d=new it,ns=new cs,mo=new yn,Qd=new L,go=new L,bo=new L,xo=new L,ef=new L,tf=new L,nf=new L,_o=new pe,yo=new pe,vo=new pe,ih=new vt,Mo=new vt,sf=new L,So=new L,re=class extends Ct{constructor(e=new Rt,t=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Mo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(ih.fromBufferAttribute(a[l],t),o?Mo.addScaledVector(ih,u):Mo.addScaledVector(ih.sub(n),u))}n.add(Mo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(mo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(mo,Qd)===null||ns.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&($d.copy(r).invert(),ns.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,w=_;x<w;x+=3){let S=o.getX(x),b=o.getX(x+1),M=o.getX(x+2);i=wo(this,m,e,n,l,h,u,S,b,M),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let y=o.getX(g),_=o.getX(g+1),x=o.getX(g+2);i=wo(this,a,e,n,l,h,u,y,_,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,w=_;x<w;x+=3){let S=x,b=x+1,M=x+2;i=wo(this,m,e,n,l,h,u,S,b,M),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let y=g,_=g+1,x=g+2;i=wo(this,a,e,n,l,h,u,y,_,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function G0(s,e,t,n,i,r,a,o){let c;if(e.side===on?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===ci,o),c===null)return null;So.copy(o),So.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(So);return l<t.near||l>t.far?null:{distance:l,point:So.clone(),object:s}}function wo(s,e,t,n,i,r,a,o,c,l){s.getVertexAttribute("position",o,go),s.getVertexAttribute("position",c,bo),s.getVertexAttribute("position",l,xo);let h=G0(s,e,t,n,go,bo,xo,sf);if(h){let u=new L;er.getBarycoord(sf,go,bo,xo,u),i&&(s.getVertexAttribute("uv",o,_o),s.getVertexAttribute("uv",c,yo),s.getVertexAttribute("uv",l,vo),h.uv=new pe().addScaledVector(_o,u.x).addScaledVector(yo,u.y).addScaledVector(vo,u.z)),r&&(s.getVertexAttribute("uv1",o,_o),s.getVertexAttribute("uv1",c,yo),s.getVertexAttribute("uv1",l,vo),h.uv1=new pe().addScaledVector(_o,u.x).addScaledVector(yo,u.y).addScaledVector(vo,u.z)),a&&(s.getVertexAttribute("normal",o,ef),s.getVertexAttribute("normal",c,tf),s.getVertexAttribute("normal",l,nf),h.normal=new L().addScaledVector(ef,u.x).addScaledVector(tf,u.y).addScaledVector(nf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};er.getNormal(go,bo,xo,d.normal),h.face=d,h.barycoord=u}return h}var Or=new vt,rf=new vt,af=new vt,of=new vt,Br=new vt,To=new L,sh=new yn,cf=new it,rh=new cs,ta=class extends re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sh.copy(this.boundingSphere),sh.applyMatrix4(i),e.ray.intersectsSphere(sh)!==!1&&(cf.copy(i).invert(),rh.copy(e.ray).applyMatrix4(cf),!(this.boundingBox!==null&&rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Br.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Br),n.x=Br.x,n.y=Br.y,n.z=Br.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;rf.fromBufferAttribute(i.attributes.skinIndex,e),af.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Or.copy(t),t.set(0,0,0,0)):(Or.set(t.x,t.y,t.z,1),t.set(0,0,0)),Or.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=af.getComponent(r);if(a!==0){let o=rf.getComponent(r);of.copy(Or).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(of,a)}}return t.isVector4&&(t.w=Or.w),t.applyMatrix4(this.bindMatrixInverse)}},ir=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},sr=class extends $t{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Nt,h=Nt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lf=new it,z0=new it,na=class s{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:z0;lf.multiplyMatrices(o,t[r]),lf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new sr(t,e,e,Un,_n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new ir),this.bones.push(a),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},wi=class extends Mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new it,hf=new it,Eo=[],uf=new Qt,V0=new it,Hr=new re,Gr=new yn,Ot=class extends re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,V0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),uf.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Gr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zs),hf.multiplyMatrices(n,zs),Hr.matrixWorld=hf,Hr.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){let c=Eo[a];c.instanceId=r,c.object=this,t.push(c)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(i*this.count),i,this.count,yc,_n));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new yn,W0=new pe(.5,.5),Ro=new L,Hi=class{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],_=r[13],x=r[14],w=r[15];if(i[0].setComponents(l-a,f-h,m-p,w-y).normalize(),i[1].setComponents(l+a,f+h,m+p,w+y).normalize(),i[2].setComponents(l+o,f+u,m+v,w+_).normalize(),i[3].setComponents(l-o,f-u,m-v,w-_).normalize(),n)i[4].setComponents(c,d,g,x).normalize(),i[5].setComponents(l-c,f-d,m-g,w-x).normalize();else if(i[4].setComponents(l-c,f-d,m-g,w-x).normalize(),t===Ln)i[5].setComponents(l+c,f+d,m+g,w+x).normalize();else if(t===js)i[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=W0.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ro.x=i.normal.x>0?e.max.x:e.min.x,Ro.y=i.normal.y>0?e.max.y:e.min.y,Ro.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},df=new it,jo=class s{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Hi),n[i].setFromProjectionMatrix(df,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Hi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var rr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new L,Zo=new L,ff=new it,zr=new cs,Ao=new yn,ah=new L,pf=new L,ls=class extends Ct{constructor(e=new Rt,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Jo.fromBufferAttribute(t,i-1),Zo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Jo.distanceTo(Zo);e.setAttribute("lineDistance",new gt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;ff.copy(i).invert(),zr.copy(e.ray).applyMatrix4(ff);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=l){let m=h.getX(v),y=h.getX(v+1),_=Co(this,e,zr,c,m,y,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=Co(this,e,zr,c,v,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=l){let m=Co(this,e,zr,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Co(this,e,zr,c,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Co(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Jo.fromBufferAttribute(o,i),Zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,Zo,ah,pf)>n)return;ah.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ah);if(!(l<e.near||l>e.far))return{distance:l,point:pf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var mf=new L,gf=new L,ia=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)mf.fromBufferAttribute(t,i),gf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mf.distanceTo(gf);e.setAttribute("lineDistance",new gt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sa=class extends ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ar=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new it,bh=new cs,Po=new yn,Io=new L,ra=class extends Ct{constructor(e=new Rt,t=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;bf.copy(i).invert(),bh.copy(e.ray).applyMatrix4(bf);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let g=l.getX(p);Io.fromBufferAttribute(u,g),xf(Io,g,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Io.fromBufferAttribute(u,p),xf(Io,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xf(s,e,t,n,i,r,a){let o=bh.distanceSqToPoint(s);if(o<t){let c=new L;bh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var aa=class extends $t{constructor(e=[],t=Li,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wt=class extends $t{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends $t{constructor(e,t,n=Kn,i,r,a,o=Nt,c=Nt,l,h=si,u=1){if(h!==si&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends Ti{constructor(e,t=Kn,n=Li,i,r,a=Nt,o=Nt,c,l=si){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},st=class s extends Rt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function p(v,g,m,y,_,x,w,S,b,M,A){let R=x/b,I=w/M,N=x/2,P=w/2,B=S/2,H=b+1,X=M+1,G=0,ee=0,O=new L;for(let Y=0;Y<X;Y++){let z=Y*I-P;for(let Z=0;Z<H;Z++){let ae=Z*R-N;O[v]=ae*y,O[g]=z*_,O[m]=B,l.push(O.x,O.y,O.z),O[v]=0,O[g]=0,O[m]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(Z/b),u.push(1-Y/M),G+=1}}for(let Y=0;Y<M;Y++)for(let z=0;z<b;z++){let Z=d+z+H*Y,ae=d+z+H*(Y+1),D=d+(z+1)+H*(Y+1),K=d+(z+1)+H*Y;c.push(Z,ae,K),c.push(ae,D,K),ee+=6}o.addGroup(f,ee,A),f+=ee,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ft=class s extends Rt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],g=n/2,m=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function y(){let x=new L,w=new L,S=0,b=(t-e)/n;for(let M=0;M<=r;M++){let A=[],R=M/r,I=R*(t-e)+e;for(let N=0;N<=i;N++){let P=N/i,B=P*c+o,H=Math.sin(B),X=Math.cos(B);w.x=I*H,w.y=-R*n+g,w.z=I*X,u.push(w.x,w.y,w.z),x.set(H,b,X).normalize(),d.push(x.x,x.y,x.z),f.push(P,1-R),A.push(p++)}v.push(A)}for(let M=0;M<i;M++)for(let A=0;A<r;A++){let R=v[A][M],I=v[A+1][M],N=v[A+1][M+1],P=v[A][M+1];(e>0||A!==0)&&(h.push(R,I,P),S+=3),(t>0||A!==r-1)&&(h.push(I,N,P),S+=3)}l.addGroup(m,S,0),m+=S}function _(x){let w=p,S=new pe,b=new L,M=0,A=x===!0?e:t,R=x===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let B=N/i*c+o,H=Math.cos(B),X=Math.sin(B);b.x=A*X,b.y=g*R,b.z=A*H,u.push(b.x,b.y,b.z),d.push(0,R,0),S.x=H*.5+.5,S.y=X*.5*R+.5,f.push(S.x,S.y),p++}for(let N=0;N<i;N++){let P=w+N,B=I+N;x===!0?h.push(B,B+1,P):h.push(B+1,B,P),M+=3}l.addGroup(m,M,x===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nn=class s extends Ft{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$o=class s extends Rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new L,x=new L,w=new L;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],x),f(t[S+2],w),c(_,x,w,y)}function c(y,_,x,w){let S=w+1,b=[];for(let M=0;M<=S;M++){b[M]=[];let A=y.clone().lerp(x,M/S),R=_.clone().lerp(x,M/S),I=S-M;for(let N=0;N<=I;N++)N===0&&M===S?b[M][N]=A:b[M][N]=A.clone().lerp(R,N/I)}for(let M=0;M<S;M++)for(let A=0;A<2*(S-M)-1;A++){let R=Math.floor(A/2);A%2===0?(d(b[M][R+1]),d(b[M+1][R]),d(b[M][R])):(d(b[M][R+1]),d(b[M+1][R+1]),d(b[M+1][R]))}}function l(y){let _=new L;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let x=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(x,1-w)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],x=a[y+2],w=a[y+4],S=Math.max(_,x,w),b=Math.min(_,x,w);S>.9&&b<.1&&(_<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function p(){let y=new L,_=new L,x=new L,w=new L,S=new pe,b=new pe,M=new pe;for(let A=0,R=0;A<r.length;A+=9,R+=6){y.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),S.set(a[R+0],a[R+1]),b.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),w.copy(y).add(_).add(x).divideScalar(3);let I=g(w);v(S,R+0,y,I),v(b,R+2,_,I),v(M,R+4,x,I)}}function v(y,_,x,w){w<0&&y.x===1&&(a[_]=y.x-1),x.x===0&&x.z===0&&(a[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new pe:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],a=[],o=new L,c=new it;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(lt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Cn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends or{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var _f=new L,yf=new L,oh=new tu,ch=new tu,lh=new tu,Ei=class extends Cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(yf.subVectors(i[0],i[1]).add(i[0]),l=yf);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(_f.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=_f),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),oh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,v,g),ch.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,v,g),lh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ch.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),lh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(oh.calc(c),ch.calc(c),lh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vf(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function X0(s,e){let t=1-s;return t*t*e}function q0(s,e){return 2*(1-s)*s*e}function Y0(s,e){return s*s*e}function Yr(s,e,t,n){return X0(s,e)+q0(s,t)+Y0(s,n)}function K0(s,e){let t=1-s;return t*t*t*e}function j0(s,e){let t=1-s;return 3*t*t*s*e}function J0(s,e){return 3*(1-s)*s*s*e}function Z0(s,e){return s*s*s*e}function Kr(s,e,t,n,i){return K0(s,e)+j0(s,t)+J0(s,n)+Z0(s,i)}var la=class extends Cn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(e,i.x,r.x,a.x,o.x),Kr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ec=class extends Cn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(e,i.x,r.x,a.x,o.x),Kr(e,i.y,r.y,a.y,o.y),Kr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends Cn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends Cn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Cn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,i.x,r.x,a.x),Yr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Cn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,i.x,r.x,a.x),Yr(e,i.y,r.y,a.y),Yr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(vf(o,c.x,l.x,h.x,u.x),vf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},nc=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:Ei,CubicBezierCurve:la,CubicBezierCurve3:ec,EllipseCurve:or,LineCurve:ha,LineCurve3:tc,QuadraticBezierCurve:ua,QuadraticBezierCurve3:da,SplineCurve:fa}),ic=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new nc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},pa=class extends ic{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ha(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ua(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new la(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new or(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gi=class extends pa{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new pa().fromJSON(i))}return this}};function $0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=_p(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ig(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,u=c;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ma(r,a,t,o,c,l,0),a}function _p(s,e,t,n,i){let r;if(i===pg(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Mf(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Mf(a/n|0,s[a],s[a+1],r);return r&&cr(r,r.next)&&(ba(r),r=r.next),r}function hs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(cr(t,t.next)||Bt(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(s,e,t,n,i,r,a){if(!s)return;!a&&r&&cg(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?eg(s,n,i,r):Q0(s)){e.push(c.i,s.i,l.i),ba(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=tg(hs(s),e),ma(s,e,t,n,i,r,2)):a===2&&ng(s,e,t,n,i,r):ma(hs(s),e,t,n,i,r,1);break}}}function Q0(s){let e=s.prev,t=s,n=s.next;if(Bt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),d=Math.max(i,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Vr(i,o,r,c,a,l,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eg(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Bt(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),v=Math.max(o,c,l),g=Math.max(h,u,d),m=xh(f,p,e,t,n),y=xh(v,g,e,t,n),_=s.prevZ,x=s.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Vr(o,h,c,u,l,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Vr(o,h,c,u,l,d,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Vr(o,h,c,u,l,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Vr(o,h,c,u,l,d,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function tg(s,e){let t=s;do{let n=t.prev,i=t.next.next;!cr(n,i)&&vp(n,t,t.next,i)&&ga(n,i)&&ga(i,n)&&(e.push(n.i,t.i,i.i),ba(t),ba(t.next),t=s=i),t=t.next}while(t!==s);return hs(t)}function ng(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ug(a,o)){let c=Mp(a,o);a=hs(a,a.next),c=hs(c,c.next),ma(a,e,t,n,i,r,0),ma(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ig(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=_p(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(hg(l))}i.sort(sg);for(let r=0;r<i.length;r++)t=rg(i[r],t);return t}function sg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function rg(s,e){let t=ag(s,e);if(!t)return e;let n=Mp(t,s);return hs(n,n.next),hs(t,t.next)}function ag(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(cr(s,t))return t;do{if(cr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&yp(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ga(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&og(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function og(s,e){return Bt(s.prev,s,e.prev)<0&&Bt(e.next,s,s.next)<0}function cg(s,e,t,n){let i=s;do i.z===0&&(i.z=xh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,lg(i)}function lg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function xh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function hg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function yp(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Vr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&yp(s,e,t,n,i,r,a,o)}function ug(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!dg(s,e)&&(ga(s,e)&&ga(e,s)&&fg(s,e)&&(Bt(s.prev,s,e.prev)||Bt(s,e.prev,e))||cr(s,e)&&Bt(s.prev,s,s.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function cr(s,e){return s.x===e.x&&s.y===e.y}function vp(s,e,t,n){let i=Do(Bt(s,e,t)),r=Do(Bt(s,e,n)),a=Do(Bt(t,n,s)),o=Do(Bt(t,n,e));return!!(i!==r&&a!==o||i===0&&Lo(s,t,e)||r===0&&Lo(s,n,e)||a===0&&Lo(t,s,n)||o===0&&Lo(t,e,n))}function Lo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Do(s){return s>0?1:s<0?-1:0}function dg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&vp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ga(s,e){return Bt(s.prev,s,s.next)<0?Bt(s,e,s.next)>=0&&Bt(s,s.prev,e)>=0:Bt(s,e,s.prev)<0||Bt(s,s.next,e)<0}function fg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Mp(s,e){let t=_h(s.i,s.x,s.y),n=_h(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Mf(s,e,t,n){let i=_h(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ba(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _h(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pg(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var yh=class{static triangulate(e,t,n=2){return $0(e,t,n)}},ss=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Sf(e),wf(n,e);let a=e.length;t.forEach(Sf);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,wf(n,t[c]);let o=yh.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Sf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function wf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var us=class s extends Rt{constructor(e=new Gi([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new gt(i,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:mg,_,x=!1,w,S,b,M;if(m){_=m.getSpacedPoints(h),x=!0,d=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Q),S=new L,b=new L,M=new L}d||(g=0,f=0,p=0,v=0);let A=o.extractPoints(l),R=A.shape,I=A.holes;!ss.isClockWise(R)&&(R=R.reverse());for(let Q=0,J=I.length;Q<J;Q++){let $=I[Q];ss.isClockWise($)&&(I[Q]=$.reverse())}function P(Q){let $=10000000000000001e-36,me=Q[0];for(let fe=1;fe<=Q.length;fe++){let ke=fe%Q.length,Ie=Q[ke],et=Ie.x-me.x,dt=Ie.y-me.y,bt=et*et+dt*dt,U=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(me.x),Math.abs(me.y)),Wt=$*U*U;if(bt<=Wt){Q.splice(ke,1),fe--;continue}me=Ie}}P(R),I.forEach(P);let B=I.length,H=R;for(let Q=0;Q<B;Q++){let J=I[Q];R=R.concat(J)}function X(Q,J,$){return J||Ke("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(J,$)}let G=R.length;function ee(Q,J,$){let me,fe,ke,Ie=Q.x-J.x,et=Q.y-J.y,dt=$.x-Q.x,bt=$.y-Q.y,U=Ie*Ie+et*et,Wt=Ie*bt-et*dt;if(Math.abs(Wt)>Number.EPSILON){let ft=Math.sqrt(U),Pt=Math.sqrt(dt*dt+bt*bt),xe=J.x-et/ft,Gt=J.y+Ie/ft,Ye=$.x-bt/Pt,Qe=$.y+dt/Pt,C=((Ye-xe)*bt-(Qe-Gt)*dt)/(Ie*bt-et*dt);me=xe+Ie*C-Q.x,fe=Gt+et*C-Q.y;let T=me*me+fe*fe;if(T<=2)return new pe(me,fe);ke=Math.sqrt(T/2)}else{let ft=!1;Ie>Number.EPSILON?dt>Number.EPSILON&&(ft=!0):Ie<-Number.EPSILON?dt<-Number.EPSILON&&(ft=!0):Math.sign(et)===Math.sign(bt)&&(ft=!0),ft?(me=-et,fe=Ie,ke=Math.sqrt(U)):(me=Ie,fe=et,ke=Math.sqrt(U/2))}return new pe(me/ke,fe/ke)}let O=[];for(let Q=0,J=H.length,$=J-1,me=Q+1;Q<J;Q++,$++,me++)$===J&&($=0),me===J&&(me=0),O[Q]=ee(H[Q],H[$],H[me]);let Y=[],z,Z=O.concat();for(let Q=0,J=B;Q<J;Q++){let $=I[Q];z=[];for(let me=0,fe=$.length,ke=fe-1,Ie=me+1;me<fe;me++,ke++,Ie++)ke===fe&&(ke=0),Ie===fe&&(Ie=0),z[me]=ee($[me],$[ke],$[Ie]);Y.push(z),Z=Z.concat(z)}let ae;if(g===0)ae=ss.triangulateShape(H,I);else{let Q=[],J=[];for(let $=0;$<g;$++){let me=$/g,fe=f*Math.cos(me*Math.PI/2),ke=p*Math.sin(me*Math.PI/2)+v;for(let Ie=0,et=H.length;Ie<et;Ie++){let dt=X(H[Ie],O[Ie],ke);be(dt.x,dt.y,-fe),me===0&&Q.push(dt)}for(let Ie=0,et=B;Ie<et;Ie++){let dt=I[Ie];z=Y[Ie];let bt=[];for(let U=0,Wt=dt.length;U<Wt;U++){let ft=X(dt[U],z[U],ke);be(ft.x,ft.y,-fe),me===0&&bt.push(ft)}me===0&&J.push(bt)}}ae=ss.triangulateShape(Q,J)}let D=ae.length,K=p+v;for(let Q=0;Q<G;Q++){let J=d?X(R[Q],Z[Q],K):R[Q];x?(b.copy(w.normals[0]).multiplyScalar(J.x),S.copy(w.binormals[0]).multiplyScalar(J.y),M.copy(_[0]).add(b).add(S),be(M.x,M.y,M.z)):be(J.x,J.y,0)}for(let Q=1;Q<=h;Q++)for(let J=0;J<G;J++){let $=d?X(R[J],Z[J],K):R[J];x?(b.copy(w.normals[Q]).multiplyScalar($.x),S.copy(w.binormals[Q]).multiplyScalar($.y),M.copy(_[Q]).add(b).add(S),be(M.x,M.y,M.z)):be($.x,$.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){let J=Q/g,$=f*Math.cos(J*Math.PI/2),me=p*Math.sin(J*Math.PI/2)+v;for(let fe=0,ke=H.length;fe<ke;fe++){let Ie=X(H[fe],O[fe],me);be(Ie.x,Ie.y,u+$)}for(let fe=0,ke=I.length;fe<ke;fe++){let Ie=I[fe];z=Y[fe];for(let et=0,dt=Ie.length;et<dt;et++){let bt=X(Ie[et],z[et],me);x?be(bt.x,bt.y+_[h-1].y,_[h-1].x+$):be(bt.x,bt.y,u+$)}}}de(),ve();function de(){let Q=i.length/3;if(d){let J=0,$=G*J;for(let me=0;me<D;me++){let fe=ae[me];Tt(fe[2]+$,fe[1]+$,fe[0]+$)}J=h+g*2,$=G*J;for(let me=0;me<D;me++){let fe=ae[me];Tt(fe[0]+$,fe[1]+$,fe[2]+$)}}else{for(let J=0;J<D;J++){let $=ae[J];Tt($[2],$[1],$[0])}for(let J=0;J<D;J++){let $=ae[J];Tt($[0]+G*h,$[1]+G*h,$[2]+G*h)}}n.addGroup(Q,i.length/3-Q,0)}function ve(){let Q=i.length/3,J=0;ce(H,J),J+=H.length;for(let $=0,me=I.length;$<me;$++){let fe=I[$];ce(fe,J),J+=fe.length}n.addGroup(Q,i.length/3-Q,1)}function ce(Q,J){let $=Q.length;for(;--$>=0;){let me=$,fe=$-1;fe<0&&(fe=Q.length-1);for(let ke=0,Ie=h+g*2;ke<Ie;ke++){let et=G*ke,dt=G*(ke+1),bt=J+me+et,U=J+fe+et,Wt=J+fe+dt,ft=J+me+dt;Le(bt,U,Wt,ft)}}}function be(Q,J,$){c.push(Q),c.push(J),c.push($)}function Tt(Q,J,$){qe(Q),qe(J),qe($);let me=i.length/3,fe=y.generateTopUV(n,i,me-3,me-2,me-1);je(fe[0]),je(fe[1]),je(fe[2])}function Le(Q,J,$,me){qe(Q),qe(J),qe(me),qe(J),qe($),qe(me);let fe=i.length/3,ke=y.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);je(ke[0]),je(ke[1]),je(ke[3]),je(ke[1]),je(ke[2]),je(ke[3])}function qe(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function je(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new nc[i.type]().fromJSON(i)),new s(n,e.options)}},mg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new pe(r,a),new pe(o,c),new pe(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-u),new pe(d,1-p),new pe(v,1-m)]:[new pe(o,1-c),new pe(h,1-u),new pe(f,1-p),new pe(g,1-m)]}};function gg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xa=class s extends $o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var xt=class s extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let _=0;_<l;_++){let x=_*u-r;p.push(x,-y,0),v.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let _=y+l*m,x=y+l*(m+1),w=y+1+l*(m+1),S=y+1+l*m;f.push(_,x,S),f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var zi=class s extends Rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,d=new L,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,x=a+_*o,w=e*Math.cos(x),S=Math.sqrt(e*e-w*w),b=0;m===0&&a===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let A=M/t,R=i+A*r;u.x=-S*Math.cos(R),u.y=w,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(A+b,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],x=h[m][y],w=h[m+1][y],S=h[m+1][y+1];(m!==0||a>0)&&f.push(_,x,S),(m!==n-1||c<Math.PI)&&f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qn=class s extends Rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],u=[],d=new L,f=new L,p=new L;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=i;m++){let y=m/i*r;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,y=(i+1)*(v-1)+g-1,_=(i+1)*(v-1)+g,x=(i+1)*v+g;c.push(m,y,x),c.push(y,_,x)}this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Yn=class s extends Rt{constructor(e=new da(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new pe,h=new L,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function v(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),y(),m()}function g(_){h=e.getPointAt(_/t,h);let x=a.normals[_],w=a.binormals[_];for(let S=0;S<=i;S++){let b=S/i*Math.PI*2,M=Math.sin(b),A=-Math.cos(b);c.x=A*x.x+M*w.x,c.y=A*x.y+M*w.y,c.z=A*x.z+M*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let x=1;x<=i;x++){let w=(i+1)*(_-1)+(x-1),S=(i+1)*_+(x-1),b=(i+1)*_+x,M=(i+1)*(_-1)+x;p.push(w,S,M),p.push(S,b,M)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=i;x++)l.x=_/t,l.y=x/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new nc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Tf(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Tf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function fn(s){let e={};for(let t=0;t<s.length;t++){let n=bs(s[t]);for(let i in n)e[i]=n[i]}return e}function Tf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function bg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function nu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Sp={clone:bs,merge:fn},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(i.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new it().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sc=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rc=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function yg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ef(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function vg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=e,o=2*t-n;break;case gh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,c=2*n-t;break;case gh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*v+.5*p,x=f*g-f*v;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+y*a[l+w]+_*a[c+w]+x*a[u+w];return r}},cc=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},lc=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},hc=class extends oi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),v=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*v+a[c+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let v=a[l+p],g=a[c+p],m=f*d+p*2,y=u[m],_=u[m+1],x=e*d+p*2,w=h[x],S=h[x+1],b=Sg(n,t,y,w,i);r[p]=wp(b,v,_,S,g)}return r}};function wp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Mg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Sg(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=wp(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=Mg(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bi(t,this.TimeBufferType),this.values=Bi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bi(e.times,Array),values:Bi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Wr(e.settings)&&(n.settings={inTangents:Bi(e.settings.inTangents,Array),outTangents:Bi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rs:t=this.InterpolantFactoryMethodDiscrete;break;case as:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return as;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Wr(this.settings)&&(Rf(this.settings.inTangents,e),Rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Wr(this.settings)&&(Af(this.settings.inTangents,e),Af(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&c0(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Wr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Rf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Af(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=as;var Ri=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=rs;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};_a.prototype.ValueTypeName="color";var Ai=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};Ai.prototype.ValueTypeName="number";var uc=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ci=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=rs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};Vi.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,n=[],i=sp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tg(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=yg(c);c=Ef(c,1,h),l=Ef(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ai(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return _a;case"quaternion":return Ci;case"bool":case"boolean":return Ri;case"string":return Pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Tg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wg(s.type);if(s.times===void 0){let n=[],i=[];vg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Wr(s.settings)&&(t.settings={inTangents:Bi(s.settings.inTangents,Float32Array),outTangents:Bi(s.settings.outTangents,Float32Array)}),t}var ii={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Cf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Cf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Cf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new dc,Fn=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},vh=class extends Error{constructor(e,t){super(e),this.response=t}},Ii=class extends Fn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:i});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=yi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{v+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let S=0,b=h.length;S<b;S++){let M=h[S];M.onProgress&&M.onProgress(w)}m.enqueue(x),y()}},_=>{m.error(_)})}}});return new Response(g)}else throw new vh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{ii.add(`file:${e}`,l);let h=yi[e];delete yi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vs=new WeakMap,fc=class extends Fn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ii.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Vs.get(a);u===void 0&&(u=[],Vs.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Js("img");function c(){h(),t&&t(this);let u=Vs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Vs.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),ii.remove(`image:${e}`);let d=Vs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ii.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var va=class extends Fn{constructor(e){super(e)}load(e,t,n,i){let r=new $t,a=new fc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Wi=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ma=class extends Wi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hh=new it,Pf=new L,If=new L,lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pf),If.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(If),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},No=new L,ko=new Rn,ni=new L,Sa=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(No,ko,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,ko,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(No,ko,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,ko,ni.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Oi=new L,Lf=new pe,Df=new pe,Jt=class extends Sa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Df),t.subVectors(Df,Lf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mh=class extends lr{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wa=class extends Wi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sh=class extends lr{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Ta=class extends Wi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ds=class extends Sa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends lr{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Wi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ea=class extends Wi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Pn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uh=new WeakMap,Ra=class extends Fn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ii.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{uh.has(a)===!0?(i&&i(uh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ii.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),uh.set(c,l),ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ii.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ws=-90,Xs=1,hr=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Ws,Xs,e,t);i.layers=this.layers,this.add(i);let r=new Jt(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let c=new Jt(Ws,Xs,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Ws,Xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",Eg=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Rg="[^"+iu.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",su),Cg=/(WCOD+)?/.source.replace("WCOD",Rg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),Lg=new RegExp("^"+Ag+Cg+Pg+Ig+"$"),Dg=["material","materials","bones","map"],Fo=["__proto__","constructor","prototype"],Th=class{constructor(e,t,n){let i=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){let t=Lg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fo.includes(n)||Fo.includes(t.objectIndex)||Fo.includes(i)||Fo.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Th;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1);var hu=class hu{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};hu.prototype.isMatrix2=!0;var Eh=hu;function ru(s,e,t,n){let i=Ng(n);switch(t){case Wh:return s*e;case yc:return s*e/i.components*i.byteLength;case vc:return s*e/i.components*i.byteLength;case Yi:return s*e*2/i.components*i.byteLength;case Mc:return s*e*2/i.components*i.byteLength;case Xh:return s*e*3/i.components*i.byteLength;case Un:return s*e*4/i.components*i.byteLength;case Sc:return s*e*4/i.components*i.byteLength;case La:case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Na:case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Rc:return Math.max(s,16)*Math.max(e,8)/4;case wc:case Ec:return Math.max(s,8)*Math.max(e,8)/2;case Ac:case Cc:case Ic:case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Fa:case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Kc:case jc:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ua:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ng(s){switch(s){case Sn:case Hh:return{byteLength:1,components:1};case pr:case Gh:case jn:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case Kn:case bc:case _n:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Fg(s){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(s.bindBuffer(h,c),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let g=d[p];s.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(s.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ab=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ob=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ub=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,db="gl_FragColor = linearToOutputTexel( gl_FragColor );",fb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ab=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ib=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Db=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,kb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ob=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$b=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ix=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,t_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,i_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,o_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,u_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:Ug,alphahash_pars_fragment:Og,alphamap_fragment:Bg,alphamap_pars_fragment:Hg,alphatest_fragment:Gg,alphatest_pars_fragment:zg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:Kg,bsdfs:jg,iridescence_fragment:Jg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:eb,clipping_planes_vertex:tb,color_fragment:nb,color_pars_fragment:ib,color_pars_vertex:sb,color_vertex:rb,common:ab,defaultnormal_vertex:ob,displacementmap_pars_vertex:cb,displacementmap_vertex:lb,emissivemap_fragment:hb,emissivemap_pars_fragment:ub,colorspace_fragment:db,colorspace_pars_fragment:fb,envmap_fragment:pb,envmap_common_pars_fragment:mb,envmap_pars_fragment:gb,envmap_pars_vertex:bb,envmap_physical_pars_fragment:Ab,envmap_vertex:xb,fog_vertex:_b,fog_pars_vertex:yb,fog_fragment:vb,fog_pars_fragment:Mb,gradientmap_pars_fragment:Sb,lightmap_pars_fragment:wb,lights_lambert_fragment:Tb,lights_lambert_pars_fragment:Eb,lights_pars_begin:Rb,lights_toon_fragment:Cb,lights_toon_pars_fragment:Pb,lights_phong_fragment:Ib,lights_phong_pars_fragment:Lb,lights_physical_fragment:Db,lights_physical_pars_fragment:Nb,lights_fragment_begin:kb,lights_fragment_maps:Fb,lights_fragment_end:Ub,lightprobes_pars_fragment:Ob,logdepthbuf_fragment:Bb,logdepthbuf_pars_fragment:Hb,logdepthbuf_pars_vertex:Gb,logdepthbuf_vertex:zb,map_fragment:Vb,map_pars_fragment:Wb,map_particle_fragment:Xb,map_particle_pars_fragment:qb,metalnessmap_fragment:Yb,metalnessmap_pars_fragment:Kb,morphinstance_vertex:jb,morphcolor_vertex:Jb,morphnormal_vertex:Zb,morphtarget_pars_vertex:$b,morphtarget_vertex:Qb,normal_fragment_begin:ex,normal_fragment_maps:tx,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:cx,iridescence_pars_fragment:lx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:dx,project_vertex:fx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:xx,shadowmap_pars_vertex:_x,shadowmap_vertex:yx,shadowmask_pars_fragment:vx,skinbase_vertex:Mx,skinning_pars_vertex:Sx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ex,specularmap_pars_fragment:Rx,tonemapping_fragment:Ax,tonemapping_pars_fragment:Cx,transmission_fragment:Px,transmission_pars_fragment:Ix,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:kx,background_vert:Fx,background_frag:Ux,backgroundCube_vert:Ox,backgroundCube_frag:Bx,cube_vert:Hx,cube_frag:Gx,depth_vert:zx,depth_frag:Vx,distance_vert:Wx,distance_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:Kx,linedashed_frag:jx,meshbasic_vert:Jx,meshbasic_frag:Zx,meshlambert_vert:$x,meshlambert_frag:Qx,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:a_,meshphysical_frag:o_,meshtoon_vert:c_,meshtoon_frag:l_,points_vert:h_,points_frag:u_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},za=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new aa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new st(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:fs});r.uniforms.tEquirect.value=t;let a=new re(i,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=Zt),new hr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},rl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hr(1,10,null),this._boxMesh=new re(new st(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Li||e.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ep(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function al(s,e,t){return new za(s,{minFilter:hi,generateMipmaps:e,type:jn,colorSpace:an,depthBuffer:t})}function xr(s,e,t){return new kn({name:s,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:on,blending:fs,depthTest:!1,depthWrite:!1})}function Ep(s){return xr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rp(s){return xr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g_=256,Ap=256,b_=512,fu=class{constructor(e){this._cubeMapGenerator=new rl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ba(6/r),16),g_),o=Math.min(2*a,Ap),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=al(a,!1,!1),n.texture.minFilter=Zt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=x_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Li||e.mapping===qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ba(i),Ap),b_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=al(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function x_(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ae={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},fi={basic:{uniforms:fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:fn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:fn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:fn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:fn([Ae.points,Ae.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:fn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:fn([Ae.common,Ae.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:fn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:fn([Ae.sprite,Ae.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:fn([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:fn([Ae.lights,Ae.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};fi.physical={uniforms:fn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var il={r:0,b:0,g:0},__=new it,Kp=new nt;Kp.set(-1,0,0,0,1,0,0,0,1);function y_(s,e,t,n,i,r){let a=new Ne(0),o=i===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let b=S.mapping;(b===Li||b===qi||b===ms||b===Pa)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(w):S=e.get(S)}return S}function g(w){let S=w.background,b=f.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(w,b));let M=w.backgroundBlurriness;if(b.texture!==S||b.version!==S.pmremVersion||b.blurriness!==M){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new fu(s)),b.renderTarget=p.fromTexture(S,M,b.renderTarget),b.texture!==S&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),S.addEventListener("dispose",b.onTextureDispose),b.texture=S),b.version=S.pmremVersion,b.blurriness=M}return b.renderTarget.texture}function m(w){let S=!1,b=v(w);b===null?_(a,o):b&&b.isColor&&(_(b,1),S=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,S){let b=v(S);b&&b.isCubeTexture?(l===void 0&&(l=new re(new st(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:bs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Kp),l.material.toneMapped=ot.getTransfer(b.colorSpace)!==Et,(h!==b||u!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new re(new xt(2,2),new kn({name:"BackgroundMaterial",uniforms:bs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ot.getTransfer(b.colorSpace)!==Et,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function _(w,S){w.getRGB(il,nu(s)),t.buffers.color.setClear(il.r,il.g,il.b,S,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:m,addToRenderList:y,dispose:x}}function v_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(I,N,P,B,H){let X=!1,G=u(I,B,P,N);r!==G&&(r=G,l(r.object)),X=f(I,B,P,H),X&&p(I,B,P,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(I,N,P,B),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,N,P,B){let H=B.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let G=I.isInstancedMesh===!0?I.id:0,ee=X[G];ee===void 0&&(ee={},X[G]=ee);let O=ee[P.id];O===void 0&&(O={},ee[P.id]=O);let Y=O[H];return Y===void 0&&(Y=d(c()),O[H]=Y),Y}function d(I){let N=[],P=[],B=[];for(let H=0;H<t;H++)N[H]=0,P[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:B,object:I,attributes:{},index:null}}function f(I,N,P,B){let H=r.attributes,X=N.attributes,G=0,ee=P.getAttributes();for(let O in ee)if(ee[O].location>=0){let z=H[O],Z=X[O];if(Z===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),z===void 0||z.attribute!==Z||Z&&z.data!==Z.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function p(I,N,P,B){let H={},X=N.attributes,G=0,ee=P.getAttributes();for(let O in ee)if(ee[O].location>=0){let z=X[O];z===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(z=I.instanceColor));let Z={};Z.attribute=z,z&&z.data&&(Z.data=z.data),H[O]=Z,G++}r.attributes=H,r.attributesNum=G,r.index=B}function v(){let I=r.newAttributes;for(let N=0,P=I.length;N<P;N++)I[N]=0}function g(I){m(I,0)}function m(I,N){let P=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;P[I]=1,B[I]===0&&(s.enableVertexAttribArray(I),B[I]=1),H[I]!==N&&(s.vertexAttribDivisor(I,N),H[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let P=0,B=N.length;P<B;P++)N[P]!==I[P]&&(s.disableVertexAttribArray(P),N[P]=0)}function _(I,N,P,B,H,X,G){G===!0?s.vertexAttribIPointer(I,N,P,H,X):s.vertexAttribPointer(I,N,P,B,H,X)}function x(I,N,P,B){v();let H=B.attributes,X=P.getAttributes(),G=N.defaultAttributeValues;for(let ee in X){let O=X[ee];if(O.location>=0){let Y=H[ee];if(Y===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let z=Y.normalized,Z=Y.itemSize,ae=e.get(Y);if(ae===void 0)continue;let D=ae.buffer,K=ae.type,de=ae.bytesPerElement,ve=K===s.INT||K===s.UNSIGNED_INT||Y.gpuType===bc;if(Y.isInterleavedBufferAttribute){let ce=Y.data,be=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Tt=Y.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Le=0;Le<O.locationSize;Le++)m(O.location+Le,ce.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Le=0;Le<O.locationSize;Le++)g(O.location+Le);s.bindBuffer(s.ARRAY_BUFFER,D);for(let Le=0;Le<O.locationSize;Le++)_(O.location+Le,Z/O.locationSize,K,z,be*de,(Tt+Z/O.locationSize*Le)*de,ve)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<O.locationSize;ce++)m(O.location+ce,Y.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<O.locationSize;ce++)g(O.location+ce);s.bindBuffer(s.ARRAY_BUFFER,D);for(let ce=0;ce<O.locationSize;ce++)_(O.location+ce,Z/O.locationSize,K,z,Z*de,Z/O.locationSize*ce*de,ve)}}else if(G!==void 0){let z=G[ee];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(O.location,z);break;case 3:s.vertexAttrib3fv(O.location,z);break;case 4:s.vertexAttrib4fv(O.location,z);break;default:s.vertexAttrib1fv(O.location,z)}}}}y()}function w(){A();for(let I in n){let N=n[I];for(let P in N){let B=N[P];for(let H in B){let X=B[H];for(let G in X)h(X[G].object),delete X[G];delete B[H]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let P in N){let B=N[P];for(let H in B){let X=B[H];for(let G in X)h(X[G].object),delete X[G];delete B[H]}}delete n[I.id]}function b(I){for(let N in n){let P=n[N];for(let B in P){let H=P[B];if(H[I.id]===void 0)continue;let X=H[I.id];for(let G in X)h(X[G].object),delete X[G];delete H[I.id]}}}function M(I){for(let N in n){let P=n[N],B=I.isInstancedMesh===!0?I.id:0,H=P[B];if(H!==void 0){for(let X in H){let G=H[X];for(let ee in G)h(G[ee].object),delete G[ee];delete H[X]}delete P[B],Object.keys(P).length===0&&delete n[N]}}}function A(){R(),a=!0,r!==i&&(r=i,l(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function M_(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==Un&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Sn&&b!==_n&&!M&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,maxSamples:w,samples:S}}function w_(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Xn,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,_=y*4,x=m.clippingState||null;c.value=x,x=h(p,d,_,f);for(let w=0;w!==_;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=f;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Cp=256,T_=3,E_=20,jp=256,Jp=16,R_=3,A_=new L,C_=new Ne,br=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=A_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(C_));let g=new hr(n,i,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cp,Ba(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===qi?this._setSize(e.image.length===0?Cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=al(e,!1,!1),n=Math.log2(e)-T_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=al(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=P_(),this._integrationMaterial=I_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-R_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(jp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=L_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function P_(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I_(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L_(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function D_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ms||f===Pa)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new za(p.height);return v.fromEquirectangularTexture(s,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ms||f===Pa,v=f===Li||f===qi;if(p||v){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new br(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new br(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ms?d.mapping=Li:f===Pa&&(d.mapping=qi),d}function c(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function N_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Dn("WebGLRenderer: "+n+" extension not supported."),i}}}function k_(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)e.update(v[g],s.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,_=g.count>=65535?nr:tr,x=new _(Math.ceil(y/3)*6,1),w=x.array;if(v!==null){let b=v.array;m=v.version;for(let M=0,A=0;M<y;M+=3){let R=b[M+0],I=b[M+1],N=b[M+2];w[A++]=R,w[A++]=I,w[A++]=I,w[A++]=N,w[A++]=N,w[A++]=R}}else{m=g.version;for(let b=0,M=0;b<y;b+=3){let A=b+0,R=b+1,I=b+2;w[M++]=A,w[M++]=R,w[M++]=R,w[M++]=I,w[M++]=I,w[M++]=A}}x.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,x)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function F_(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function U_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function O_(s,e,t){let n=new WeakMap,i=new vt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*w*4*u),b=new Zr(S,x,w,u);b.type=_n,b.needsUpdate=!0;let M=_*4;for(let R=0;R<u;R++){let I=g[R],N=m[R],P=y[R],B=x*w*4*R;for(let H=0;H<I.count;H++){let X=H*M;f===!0&&(i.fromBufferAttribute(I,H),S[B+X+0]=i.x,S[B+X+1]=i.y,S[B+X+2]=i.z,S[B+X+3]=0),p===!0&&(i.fromBufferAttribute(N,H),S[B+X+4]=i.x,S[B+X+5]=i.y,S[B+X+6]=i.z,S[B+X+7]=0),v===!0&&(i.fromBufferAttribute(P,H),S[B+X+8]=i.x,S[B+X+9]=i.y,S[B+X+10]=i.z,S[B+X+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:b,size:new pe(x,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function B_(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var H_={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[Ca]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function G_(s,e,t,n,i,r){let a=new An(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Rt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new re(h,u),f=new ds(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,y=null,_=[],x=!1,w=performance.now();this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),c!==null&&c.setSize(S,b);for(let M=0;M<_.length;M++){let A=_[M];A.setSize&&A.setSize(S,b)}},this.setEffects=function(S){_=S,x=_.length>0&&_[0].isRenderPass===!0;let b=a.width,M=a.height;_.length>0&&o===null&&(o=new An(b,M,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new An(b,M,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&_.some(R=>R.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new Ti(b,M),r===!0&&(l.format=ui,l.type=gs)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let R=0;R<_.length;R++){let I=_[R];I.setSize&&I.setSize(b,M),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(S,b){if(g||S.toneMapping===li&&_.length===0)return!1;if(y=b,b!==null){let M=b.width,A=b.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return x===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=m,g=!0;let b=performance.now(),M=(b-w)/1e3;w=b;let A=a,R=o;for(let I=0;I<_.length;I++){let N=_[I];N.enabled!==!1&&(N.render(S,R,A,M),N.needsSwap!==!1&&(A=R,R=R===o?c:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,u.defines={},ot.getTransfer(p)===Et&&(u.defines.SRGB_TRANSFER="");let I=H_[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(y),S.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Zp=new $t,$p=new Ti(1,1),Qp=new oa(1),em=new Zr,tm=new Ko,nm=new aa,Pp=[],Ip=[],Lp=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);function _r(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Pp[i];if(r===void 0&&(r=new Float32Array(i),Pp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function en(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function tn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function cl(s,e){let t=Ip[e];t===void 0&&(t=new Int32Array(e),Ip[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function z_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function V_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2fv(this.addr,e),tn(t,e)}}function W_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;s.uniform3fv(this.addr,e),tn(t,e)}}function X_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4fv(this.addr,e),tn(t,e)}}function q_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Np.set(n),s.uniformMatrix2fv(this.addr,!1,Np),tn(t,n)}}function Y_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Dp.set(n),s.uniformMatrix3fv(this.addr,!1,Dp),tn(t,n)}}function K_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Lp.set(n),s.uniformMatrix4fv(this.addr,!1,Lp),tn(t,n)}}function j_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function J_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2iv(this.addr,e),tn(t,e)}}function Z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;s.uniform3iv(this.addr,e),tn(t,e)}}function $_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4iv(this.addr,e),tn(t,e)}}function Q_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2uiv(this.addr,e),tn(t,e)}}function ty(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;s.uniform3uiv(this.addr,e),tn(t,e)}}function ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4uiv(this.addr,e),tn(t,e)}}function ll(s){return s.version===0&&(s.compareFunction=jh,s.needsUpdate=!0),s}function iy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ll($p):r=Zp,t.setTexture2D(e||r,i)}function sy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tm,i)}function ry(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ll(Qp):r=nm,t.setTextureCube(e||r,i)}function ay(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||em,i)}function oy(s){switch(s){case 5126:return z_;case 35664:return V_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return J_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return Q_;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}function cy(s,e){s.uniform1fv(this.addr,e)}function ly(s,e){let t=_r(e,this.size,2);s.uniform2fv(this.addr,t)}function hy(s,e){let t=_r(e,this.size,3);s.uniform3fv(this.addr,t)}function uy(s,e){let t=_r(e,this.size,4);s.uniform4fv(this.addr,t)}function dy(s,e){let t=_r(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function fy(s,e){let t=_r(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function py(s,e){let t=_r(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function my(s,e){s.uniform1iv(this.addr,e)}function gy(s,e){s.uniform2iv(this.addr,e)}function by(s,e){s.uniform3iv(this.addr,e)}function xy(s,e){s.uniform4iv(this.addr,e)}function _y(s,e){s.uniform1uiv(this.addr,e)}function yy(s,e){s.uniform2uiv(this.addr,e)}function vy(s,e){s.uniform3uiv(this.addr,e)}function My(s,e){s.uniform4uiv(this.addr,e)}function Sy(s,e,t){let n=this.cache,i=e.length,r=cl(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ll($p):a=Zp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function wy(s,e,t){let n=this.cache,i=e.length,r=cl(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||tm,r[a])}function Ty(s,e,t){let n=this.cache,i=e.length,r=cl(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ll(Qp):a=nm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Ey(s,e,t){let n=this.cache,i=e.length,r=cl(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||em,r[a])}function Ry(s){switch(s){case 5126:return cy;case 35664:return ly;case 35665:return hy;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return by;case 35669:case 35673:return xy;case 5125:return _y;case 36294:return yy;case 36295:return vy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ey}}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ry(t.type)}},gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function kp(s,e){s.seq.push(e),s.map[e.id]=e}function Ay(s,e,t){let n=s.name,i=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),a=uu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){kp(t,l===void 0?new pu(o,s,e):new mu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new gu(o),kp(t,u)),t=u}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ay(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Fp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Cy=37297,Py=0;function Iy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Up=new nt;function Ly(s){ot._getMatrix(Up,ot.workingColorSpace,s);let e=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case jr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Op(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Iy(s.getShaderSource(e),o)}else return r}function Dy(s,e){let t=Ly(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ny={[Dh]:"Linear",[Nh]:"Reinhard",[kh]:"Cineon",[Ca]:"ACESFilmic",[Uh]:"AgX",[Oh]:"Neutral",[Fh]:"Custom"};function ky(s,e){let t=Ny[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new L;function Fy(){ot.getLuminanceCoefficients(sl);let s=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Oy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function By(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ga(s){return s!==""}function Bp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(s){return s.replace(Hy,Gy)}function Gy(s,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bu(t)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(s){return s.replace(zy,Vy)}function Vy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Wy={[Aa]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Xy(s){return Wy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qy={[qi]:"ENVMAP_MODE_REFRACTION"};function Yy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":qy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ky={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"};function jy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ky[s.combine]||"ENVMAP_BLENDING_NONE"}function Jy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Xy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yy(t),u=jy(t),d=Uy(t),f=Oy(r),p=i.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ga).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(v=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?ht.tonemapping_pars_fragment:"",t.toneMapping!==li?ky("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Dy("linearToOutputTexel",t.outputColorSpace),Fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),a=bu(a),a=Bp(a,t),a=Hp(a,t),o=bu(o),o=Bp(o,t),o=Hp(o,t),a=Gp(a),o=Gp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+v+a,_=m+g+o,x=Fp(i,i.VERTEX_SHADER,y),w=Fp(i,i.FRAGMENT_SHADER,_);i.attachShader(p,x),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(x)||"",P=i.getShaderInfoLog(w)||"",B=I.trim(),H=N.trim(),X=P.trim(),G=!0,ee=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,x,w);else{let O=Op(i,x,"vertex"),Y=Op(i,w,"fragment");Ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+O+`
`+Y)}else B!==""?We("WebGLProgram: Program Info Log:",B):(H===""||X==="")&&(ee=!1);ee&&(R.diagnostics={runnable:G,programLog:B,vertexShader:{log:H,prefix:v},fragmentShader:{log:X,prefix:g}})}i.deleteShader(x),i.deleteShader(w),b=new gr(i,p),M=By(i,p)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,Cy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Py++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=w,this}var Zy=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=Zy++,this.code=e,this.usedTimes=0}};function $y(s){return s===Yi||s===Fa||s===Ua}function Qy(s,e,t,n,i,r){let a=new $r,o=new xu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,A,R,I,N){let P=R.fog,B=I.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,G=e.get(b.envMap||H,X),ee=d[b.type],O=n.precision;b.precision!==null&&(O=n.getMaxPrecision(b.precision),O!==b.precision&&We("WebGLProgram.getParameters:",b.precision,"not supported, using",O,"instead."));let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,z=Y!==void 0?Y.length:0,Z=0;B.morphAttributes.position!==void 0&&(Z=1),B.morphAttributes.normal!==void 0&&(Z=2),B.morphAttributes.color!==void 0&&(Z=3);let ae,D,K,de;if(ee){let Re=fi[ee];ae=Re.vertexShader,D=Re.fragmentShader}else{ae=b.vertexShader,D=b.fragmentShader;let Re=o.getVertexShaderStage(b),ct=o.getFragmentShaderStage(b);o.update(b,Re,ct),K=Re.id,de=ct.id}let ve=s.getRenderTarget(),ce=s.state.buffers.depth.getReversed(),be=I.isInstancedMesh===!0,Tt=I.isBatchedMesh===!0,Le=!!b.map,qe=!!b.matcap,je=!!G,Q=je&&G.isPMREMTexture===!0,J=!!b.aoMap,$=!!b.lightMap,me=!!b.bumpMap&&b.wireframe===!1,fe=!!b.normalMap,ke=!!b.displacementMap,Ie=!!b.emissiveMap,et=!!b.metalnessMap,dt=!!b.roughnessMap,bt=b.anisotropy>0,U=b.clearcoat>0,Wt=b.diffuseRoughness>0,ft=b.dispersion>0,Pt=b.retroreflectivity>0,xe=b.iridescence>0,Gt=b.sheen>0,Ye=b.transmission>0,Qe=bt&&!!b.anisotropyMap,C=U&&!!b.clearcoatMap,T=U&&!!b.clearcoatNormalMap,V=U&&!!b.clearcoatRoughnessMap,le=Wt&&!!b.diffuseRoughnessMap,se=xe&&!!b.iridescenceMap,_e=xe&&!!b.iridescenceThicknessMap,Me=Gt&&!!b.sheenColorMap,ne=Gt&&!!b.sheenRoughnessMap,ie=!!b.specularMap,ye=!!b.specularColorMap,Fe=!!b.specularIntensityMap,k=Ye&&!!b.transmissionMap,te=Ye&&!!b.thicknessMap,he=!!b.gradientMap,ge=!!b.alphaMap,Te=b.alphaTest>0,Ee=!!b.alphaHash,Je=!!b.extensions,ue=li;b.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(ue=s.toneMapping);let at=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ve={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:ae,fragmentShader:D,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:O,batching:Tt,batchingColor:Tt&&I._colorsTexture!==null,instancing:be,instancingColor:be&&I.instanceColor!==null,instancingMorph:be&&I.morphTexture!==null,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:qe,envMap:je,envMapMode:je&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?at.length-1:null,envMapSize:Q?at[0].width:null,aoMap:J,lightMap:$,bumpMap:me,normalMap:fe,displacementMap:ke,emissiveMap:Ie,normalMapObjectSpace:fe&&b.normalMapType===ap,normalMapTangentSpace:fe&&b.normalMapType===el,packedNormalMap:fe&&b.normalMapType===el&&$y(b.normalMap.format),metalnessMap:et,roughnessMap:dt,anisotropy:bt,anisotropyMap:Qe,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Wt,diffuseRoughnessMap:le,dispersion:ft,retroreflection:Pt,iridescence:xe,iridescenceMap:se,iridescenceThicknessMap:_e,sheen:Gt,sheenColorMap:Me,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:ye,specularIntensityMap:Fe,transmission:Ye,transmissionMap:k,thicknessMap:te,gradientMap:he,opaque:b.transparent===!1&&b.blending===dr&&b.alphaToCoverage===!1,alphaMap:ge,alphaTest:Te,alphaHash:Ee,combine:b.combine,mapUv:Le&&f(b.map.channel),aoMapUv:J&&f(b.aoMap.channel),lightMapUv:$&&f(b.lightMap.channel),bumpMapUv:me&&f(b.bumpMap.channel),normalMapUv:fe&&f(b.normalMap.channel),displacementMapUv:ke&&f(b.displacementMap.channel),emissiveMapUv:Ie&&f(b.emissiveMap.channel),metalnessMapUv:et&&f(b.metalnessMap.channel),roughnessMapUv:dt&&f(b.roughnessMap.channel),anisotropyMapUv:Qe&&f(b.anisotropyMap.channel),clearcoatMapUv:C&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(b.sheenRoughnessMap.channel),specularMapUv:ie&&f(b.specularMap.channel),specularColorMapUv:ye&&f(b.specularColorMap.channel),specularIntensityMapUv:Fe&&f(b.specularIntensityMap.channel),transmissionMapUv:k&&f(b.transmissionMap.channel),thicknessMapUv:te&&f(b.thicknessMap.channel),alphaMapUv:ge&&f(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(fe||bt),vertexNormals:!!B.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Le||ge),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||B.attributes.normal===void 0&&fe===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:Z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:Ie&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===At,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function v(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(g(M,b),m(M,b)),M.push(b.customProgramCacheKey),M.join()}function g(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function m(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let M=d[b.type],A;if(M){let R=fi[M];A=Sp.clone(R.uniforms)}else A=b.uniforms;return A}function _(b,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new Jy(s,M,b,i),l.push(A),h.set(M,A)),A}function x(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:x,releaseShaderCache:w,programs:l,dispose:S}}function ev(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function tv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Vp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,m){let y=s[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},s[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function c(d,f,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);let _=o(d,f,p,v,g,m);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):t.push(_)}function l(d,f,p,v,g,m){let y=o(d,f,p,v,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||tv),n.length>1&&n.sort(f||Vp),i.length>1&&i.sort(f||Vp)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function nv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Wp,s.set(n,[a])):i>=r.length?(a=new Wp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function iv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ne};break;case"SpotLight":t={position:new L,direction:new L,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function sv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var rv=0;function av(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ov(s){let e=new iv,t=sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,r=new it,a=new it;function o(l){let h=0,u=0,d=0,f=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,w=0,S=0,b=0,M=0,A=0;l.sort(av);for(let I=0,N=l.length;I<N;I++){let P=l[I],B=P.color,H=P.intensity,X=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Yi?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*H,u+=B.g*H,d+=B.b*H;else if(P.isSunLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,Y=t.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=G;let z=O.getViewportCount();for(let Z=0;Z<z;Z++)n.sunShadowMatrix[v+Z]=O.getMatrix(Z),n.sunShadowCascade[v+Z]=O._cascadeData[Z];v+=z,p++}n.sun[f]=ee,f++}else if(P.isDirectionalLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,Y=t.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=P.shadow.matrix,w++}n.directional[g]=ee,g++}else if(P.isSpotLight){let ee=e.get(P);ee.position.setFromMatrixPosition(P.matrixWorld),ee.color.copy(B).multiplyScalar(H),ee.distance=X,ee.coneCos=Math.cos(P.angle),ee.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ee.decay=P.decay,n.spot[y]=ee;let O=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,O.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[y]=O.matrix,P.castShadow){let Y=t.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=G,b++}y++}else if(P.isRectAreaLight){let ee=e.get(P);ee.color.copy(B).multiplyScalar(H),ee.halfWidth.set(P.width*.5,0,0),ee.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=ee,_++}else if(P.isPointLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),ee.distance=P.distance,ee.decay=P.decay,P.castShadow){let O=P.shadow,Y=t.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=ee,m++}else if(P.isHemisphereLight){let ee=e.get(P);ee.skyColor.copy(P.color).multiplyScalar(H),ee.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[x]=ee,x++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==_||R.hemiLength!==x||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==b||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=y,R.rectAreaLength=_,R.hemiLength=x,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=b,R.numSpotMaps=M,n.version=rv++)}function c(l,h){let u=0,d=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let x=l[y];if(x.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),d++}else if(x.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Xp(s){let e=new ov(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function cv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Xp(s),e.set(i,[o])):r>=a.length?(o=new Xp(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],dv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],qp=new it,Ha=new L,du=new L;function fv(s,e,t){let n=new Hi,i=new pe,r=new pe,a=new vt,o=new rc,c=new ac,l={},h=t.maxTextureSize,u={[ci]:on,[on]:ci,[At]:At},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:lv,fragmentShader:hv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new re(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let m=this.type;this.render=function(S,b,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ff&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Aa);let A=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(fs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&b.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=S.length;B<H;B++){let X=S[B],G=X.shadow;if(G===void 0){We("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ee=G.getFrameExtents();i.multiply(ee),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,G.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=O,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ur){if(X.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new An(i.x,i.y,{format:Yi,type:jn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Ti(i.x,i.y,_n),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=si,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Nt,G.map.depthTexture.magFilter=Nt}else X.isPointLight?(G.map=new za(i.x),G.map.depthTexture=new oa(i.x,Kn)):(G.map=new An(i.x,i.y),G.map.depthTexture=new Ti(i.x,i.y,Kn)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=si,this.type===Aa?(G.map.depthTexture.compareFunction=O?Kh:Yh,G.map.depthTexture.minFilter=Zt,G.map.depthTexture.magFilter=Zt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Nt,G.map.depthTexture.magFilter=Nt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,M);let z=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Z=0;Z<Y;Z++){let ae=G.getCamera(Z);if(X.isPointLight){let D=G.camera,K=G.matrix,de=X.distance||D.far;de!==D.far&&(D.far=de,D.updateProjectionMatrix()),Ha.setFromMatrixPosition(X.matrixWorld),D.position.copy(Ha),du.copy(D.position),du.add(uv[Z]),D.up.copy(dv[Z]),D.lookAt(du),D.updateMatrixWorld(),K.makeTranslation(-Ha.x,-Ha.y,-Ha.z),qp.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G._frustum.setFromProjectionMatrix(qp,D.coordinateSystem,D.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Z),s.clear();else{Z===0&&(s.setRenderTarget(G.map),s.clear());let D=G.getViewport(Z);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),N.viewport(a)}n=G.getFrustum(Z),x(b,M,ae,X,z,this.type)}G.isPointLightShadow!==!0&&this.type===ur&&y(G,M),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(A,R,I)};function y(S,b){let M=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new An(i.x,i.y,{format:Yi,type:jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(b,null,M,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(b,null,M,f,v,null)}function _(S,b,M,A){let R=null,I=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=R.uuid,P=b.uuid,B=l[N];B===void 0&&(B={},l[N]=B);let H=B[P];H===void 0&&(H=R.clone(),B[P]=H,b.addEventListener("dispose",w)),R=H}if(R.visible=b.visible,R.wireframe=b.wireframe,A===ur?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:u[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=M}return R}function x(S,b,M,A,R,I){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ur)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let B=e.update(S),H=S.material;if(Array.isArray(H)){let X=B.groups;for(let G=0,ee=X.length;G<ee;G++){let O=X[G],Y=H[O.materialIndex];if(Y&&Y.visible){let z=_(S,Y,A,I);S.onBeforeShadow(s,S,b,M,B,z,O),s.renderBufferDirect(M,null,B,z,S,O),S.onAfterShadow(s,S,b,M,B,z,O)}}}else if(H.visible){let X=_(S,H,A,I);S.onBeforeShadow(s,S,b,M,B,X,null),s.renderBufferDirect(M,null,B,X,S,null),S.onAfterShadow(s,S,b,M,B,X,null)}}let P=S.children;for(let B=0,H=P.length;B<H;B++)x(P[B],b,M,A,R,I)}function w(S){S.target.removeEventListener("dispose",w);for(let M in l){let A=l[M],R=S.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function pv(s,e){function t(){let k=!1,te=new vt,he=null,ge=new vt(0,0,0,0);return{setMask:function(Te){he!==Te&&!k&&(s.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){k=Te},setClear:function(Te,Ee,Je,ue,at){at===!0&&(Te*=ue,Ee*=ue,Je*=ue),te.set(Te,Ee,Je,ue),ge.equals(te)===!1&&(s.clearColor(Te,Ee,Je,ue),ge.copy(te))},reset:function(){k=!1,he=null,ge.set(-1,0,0,0)}}}function n(){let k=!1,te=!1,he=null,ge=null,Te=null;return{setReversed:function(Ee){if(te!==Ee){let Je=e.get("EXT_clip_control");Ee?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),te=Ee;let ue=Te;Te=null,this.setClear(ue)}},getReversed:function(){return te},setTest:function(Ee){Ee?ce(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(Ee){he!==Ee&&!k&&(s.depthMask(Ee),he=Ee)},setFunc:function(Ee){if(te&&(Ee=gp[Ee]),ge!==Ee){switch(Ee){case Bo:s.depthFunc(s.NEVER);break;case Ho:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case Ys:s.depthFunc(s.LEQUAL);break;case zo:s.depthFunc(s.EQUAL);break;case Vo:s.depthFunc(s.GEQUAL);break;case Wo:s.depthFunc(s.GREATER);break;case Xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=Ee}},setLocked:function(Ee){k=Ee},setClear:function(Ee){Te!==Ee&&(Te=Ee,te&&(Ee=1-Ee),s.clearDepth(Ee))},reset:function(){k=!1,he=null,ge=null,Te=null,te=!1}}}function i(){let k=!1,te=null,he=null,ge=null,Te=null,Ee=null,Je=null,ue=null,at=null;return{setTest:function(Ve){k||(Ve?ce(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(Ve){te!==Ve&&!k&&(s.stencilMask(Ve),te=Ve)},setFunc:function(Ve,Re,ct){(he!==Ve||ge!==Re||Te!==ct)&&(s.stencilFunc(Ve,Re,ct),he=Ve,ge=Re,Te=ct)},setOp:function(Ve,Re,ct){(Ee!==Ve||Je!==Re||ue!==ct)&&(s.stencilOp(Ve,Re,ct),Ee=Ve,Je=Re,ue=ct)},setLocked:function(Ve){k=Ve},setClear:function(Ve){at!==Ve&&(s.clearStencil(Ve),at=Ve)},reset:function(){k=!1,te=null,he=null,ge=null,Te=null,Ee=null,Je=null,ue=null,at=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,_=null,x=null,w=null,S=null,b=null,M=new Ne(0,0,0),A=0,R=!1,I=null,N=null,P=null,B=null,H=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=ee>=1):O.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=ee>=2);let Y=null,z={},Z=s.getParameter(s.SCISSOR_BOX),ae=s.getParameter(s.VIEWPORT),D=new vt().fromArray(Z),K=new vt().fromArray(ae);function de(k,te,he,ge){let Te=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(k,Ee),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<he;Je++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(te+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Ee}let ve={};ve[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(s.DEPTH_TEST),a.setFunc(Ys),fe(!1),ke(Rh),ce(s.CULL_FACE),$(fs);function ce(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function be(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Tt(k,te){return k===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===te&&d[s.READ_FRAMEBUFFER]===te?!1:(s.bindFramebuffer(s.FRAMEBUFFER,te),d[s.DRAW_FRAMEBUFFER]=te,d[s.READ_FRAMEBUFFER]=te,!0):d[k]===te?!1:(s.bindFramebuffer(k,te),d[k]=te,!0)}function Le(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),d[k]||null}function qe(k,te){let he=p,ge=!1;if(k){he=f.get(te),he===void 0&&(he=[],f.set(te,he));let Te=k.textures;if(he.length!==Te.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,Je=Te.length;Ee<Je;Ee++)he[Ee]=s.COLOR_ATTACHMENT0+Ee;he.length=Te.length,ge=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,ge=!0);ge&&s.drawBuffers(he)}function je(k){return v!==k?(s.useProgram(k),v=k,!0):!1}let Q={[ps]:s.FUNC_ADD,[Of]:s.FUNC_SUBTRACT,[Bf]:s.FUNC_REVERSE_SUBTRACT};Q[Hf]=s.MIN,Q[Gf]=s.MAX;let J={[zf]:s.ZERO,[Vf]:s.ONE,[Wf]:s.SRC_COLOR,[Ph]:s.SRC_ALPHA,[Jf]:s.SRC_ALPHA_SATURATE,[Kf]:s.DST_COLOR,[qf]:s.DST_ALPHA,[Xf]:s.ONE_MINUS_SRC_COLOR,[Ih]:s.ONE_MINUS_SRC_ALPHA,[jf]:s.ONE_MINUS_DST_COLOR,[Yf]:s.ONE_MINUS_DST_ALPHA,[Zf]:s.CONSTANT_COLOR,[$f]:s.ONE_MINUS_CONSTANT_COLOR,[Qf]:s.CONSTANT_ALPHA,[ep]:s.ONE_MINUS_CONSTANT_ALPHA};function $(k,te,he,ge,Te,Ee,Je,ue,at,Ve){if(k===fs){g===!0&&(be(s.BLEND),g=!1);return}if(g===!1&&(ce(s.BLEND),g=!0),k!==Uf){if(k!==m||Ve!==R){if((y!==ps||w!==ps)&&(s.blendEquation(s.FUNC_ADD),y=ps,w=ps),Ve)switch(k){case dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vt:s.blendFunc(s.ONE,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ke("WebGLState: Invalid blending: ",k);break}else switch(k){case dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ah:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",k);break}_=null,x=null,S=null,b=null,M.set(0,0,0),A=0,m=k,R=Ve}return}Te=Te||te,Ee=Ee||he,Je=Je||ge,(te!==y||Te!==w)&&(s.blendEquationSeparate(Q[te],Q[Te]),y=te,w=Te),(he!==_||ge!==x||Ee!==S||Je!==b)&&(s.blendFuncSeparate(J[he],J[ge],J[Ee],J[Je]),_=he,x=ge,S=Ee,b=Je),(ue.equals(M)===!1||at!==A)&&(s.blendColor(ue.r,ue.g,ue.b,at),M.copy(ue),A=at),m=k,R=!1}function me(k,te){k.side===At?be(s.CULL_FACE):ce(s.CULL_FACE);let he=k.side===on;te&&(he=!he),fe(he),k.blending===dr&&k.transparent===!1?$(fs):$(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ge=k.stencilWrite;o.setTest(ge),ge&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function fe(k){I!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),I=k)}function ke(k){k!==Nf?(ce(s.CULL_FACE),k!==N&&(k===Rh?s.cullFace(s.BACK):k===kf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),N=k}function Ie(k){k!==P&&(G&&s.lineWidth(k),P=k)}function et(k,te,he){k?(ce(s.POLYGON_OFFSET_FILL),(B!==te||H!==he)&&(B=te,H=he,a.getReversed()&&(te=-te,he=-he),s.polygonOffset(te,he))):be(s.POLYGON_OFFSET_FILL)}function dt(k){k?ce(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function bt(k){k===void 0&&(k=s.TEXTURE0+X-1),Y!==k&&(s.activeTexture(k),Y=k)}function U(k,te,he){he===void 0&&(Y===null?he=s.TEXTURE0+X-1:he=Y);let ge=z[he];ge===void 0&&(ge={type:void 0,texture:void 0},z[he]=ge),(ge.type!==k||ge.texture!==te)&&(Y!==he&&(s.activeTexture(he),Y=he),s.bindTexture(k,te||ve[k]),ge.type=k,ge.texture=te)}function Wt(){let k=z[Y];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ft(){try{s.compressedTexImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function Pt(){try{s.compressedTexImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function xe(){try{s.texSubImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function Gt(){try{s.texSubImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function Ye(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function Qe(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function C(){try{s.texStorage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function T(){try{s.texStorage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function V(){try{s.texImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function le(){try{s.texImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function se(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function _e(k,te){u[k]!==te&&(s.pixelStorei(k,te),u[k]=te)}function Me(k){D.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),D.copy(k))}function ne(k){K.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function ie(k,te){let he=l.get(te);he===void 0&&(he=new WeakMap,l.set(te,he));let ge=he.get(k);ge===void 0&&(ge=s.getUniformBlockIndex(te,k.name),s.uniformBlockBinding(te,ge,ge),he.set(k,ge))}function ye(k,te,he){let Te=l.get(te).get(k);c[Te]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,he),c[Te]=he)}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,z={},d={},c={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,_=null,x=null,w=null,S=null,b=null,M=new Ne(0,0,0),A=0,R=!1,I=null,N=null,P=null,B=null,H=null,D.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:be,bindFramebuffer:Tt,getBoundFramebuffer:Le,drawBuffers:qe,useProgram:je,setBlending:$,setMaterial:me,setFlipSided:fe,setCullFace:ke,setLineWidth:Ie,setPolygonOffset:et,setScissorTest:dt,activeTexture:bt,bindTexture:U,unbindTexture:Wt,compressedTexImage2D:ft,compressedTexImage3D:Pt,texImage2D:V,texImage3D:le,pixelStorei:_e,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:ye,texStorage2D:C,texStorage3D:T,texSubImage2D:xe,texSubImage3D:Gt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Qe,scissor:Me,viewport:ne,reset:Fe}}function mv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return g?new OffscreenCanvas(C,T):Js("canvas")}function y(C,T,V){let le=1,se=Qe(C);if((se.width>V||se.height>V)&&(le=V/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _e=Math.floor(le*se.width),Me=Math.floor(le*se.height);d===void 0&&(d=m(_e,Me));let ne=T?m(_e,Me):d;return ne.width=_e,ne.height=Me,ne.getContext("2d").drawImage(C,0,0,_e,Me),We("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+_e+"x"+Me+")."),ne}else return"data"in C&&We("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function _(C){return C.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function x(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,T,V,le,se,_e=!1){if(C!==null){if(s[C]!==void 0)return s[C];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;le&&(Me=e.get("EXT_texture_norm16"),Me||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===s.RED&&(V===s.FLOAT&&(ne=s.R32F),V===s.HALF_FLOAT&&(ne=s.R16F),V===s.UNSIGNED_BYTE&&(ne=s.R8),V===s.UNSIGNED_SHORT&&Me&&(ne=Me.R16_EXT),V===s.SHORT&&Me&&(ne=Me.R16_SNORM_EXT)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(ne=s.R8UI),V===s.UNSIGNED_SHORT&&(ne=s.R16UI),V===s.UNSIGNED_INT&&(ne=s.R32UI),V===s.BYTE&&(ne=s.R8I),V===s.SHORT&&(ne=s.R16I),V===s.INT&&(ne=s.R32I)),T===s.RG&&(V===s.FLOAT&&(ne=s.RG32F),V===s.HALF_FLOAT&&(ne=s.RG16F),V===s.UNSIGNED_BYTE&&(ne=s.RG8),V===s.UNSIGNED_SHORT&&Me&&(ne=Me.RG16_EXT),V===s.SHORT&&Me&&(ne=Me.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(ne=s.RG8UI),V===s.UNSIGNED_SHORT&&(ne=s.RG16UI),V===s.UNSIGNED_INT&&(ne=s.RG32UI),V===s.BYTE&&(ne=s.RG8I),V===s.SHORT&&(ne=s.RG16I),V===s.INT&&(ne=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),V===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),V===s.UNSIGNED_INT&&(ne=s.RGB32UI),V===s.BYTE&&(ne=s.RGB8I),V===s.SHORT&&(ne=s.RGB16I),V===s.INT&&(ne=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),V===s.UNSIGNED_INT&&(ne=s.RGBA32UI),V===s.BYTE&&(ne=s.RGBA8I),V===s.SHORT&&(ne=s.RGBA16I),V===s.INT&&(ne=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_SHORT&&Me&&(ne=Me.RGB16_EXT),V===s.SHORT&&Me&&(ne=Me.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),T===s.RGBA){let ie=_e?jr:ot.getTransfer(se);V===s.FLOAT&&(ne=s.RGBA32F),V===s.HALF_FLOAT&&(ne=s.RGBA16F),V===s.UNSIGNED_BYTE&&(ne=ie===Et?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&Me&&(ne=Me.RGBA16_EXT),V===s.SHORT&&Me&&(ne=Me.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(C,T){let V;return C?T===null||T===Kn||T===gs?V=s.DEPTH24_STENCIL8:T===_n?V=s.DEPTH32F_STENCIL8:T===pr&&(V=s.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===gs?V=s.DEPTH_COMPONENT24:T===_n?V=s.DEPTH_COMPONENT32F:T===pr&&(V=s.DEPTH_COMPONENT16),V}function M(C,T){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nt&&C.minFilter!==Zt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),v.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function I(C){P(C.target)}function N(C){B(C.target)}function P(C){C.removeEventListener("dispose",I),R(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function B(C){C.removeEventListener("dispose",N),R(C),ee(C)}function H(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):P(T))}p.clear(),u.clear()}function X(C){let T=n.get(C);if(T.__webglInit===void 0)return;let V=C.source,le=f.get(V);if(le){let se=le[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(C),Object.keys(le).length===0&&f.delete(V)}n.remove(C)}function G(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let V=C.source,le=f.get(V);delete le[T.__cacheKey],a.memory.textures--}function ee(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&P(V),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let _e=0;_e<T.__webglFramebuffer[se].length;_e++)s.deleteFramebuffer(T.__webglFramebuffer[se][_e]);else s.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)s.deleteFramebuffer(T.__webglFramebuffer[se]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=C.textures;for(let se=0,_e=le.length;se<_e;se++){let Me=n.get(le[se]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(le[se])}n.remove(C)}let O=0;function Y(){O=0}function z(){return O}function Z(C){O=C}function ae(){let C=O;return C>=i.maxTextures&&We("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,C}function D(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function K(C,T){let V=n.get(C);if(C.isVideoTexture&&Gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let le=C.image;if(le===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,C,T);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function de(C,T){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){$(V,C,T);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function ve(C,T){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){$(V,C,T);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function ce(C,T){let V=n.get(C);if(C.version>0&&V.__version!==C.version){me(V,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}let be={[Ut]:s.REPEAT,[rn]:s.CLAMP_TO_EDGE,[Ks]:s.MIRRORED_REPEAT},Tt={[Nt]:s.NEAREST,[fr]:s.NEAREST_MIPMAP_NEAREST,[Ia]:s.NEAREST_MIPMAP_LINEAR,[Zt]:s.LINEAR,[gc]:s.LINEAR_MIPMAP_NEAREST,[hi]:s.LINEAR_MIPMAP_LINEAR},Le={[cp]:s.NEVER,[jh]:s.ALWAYS,[lp]:s.LESS,[Yh]:s.LEQUAL,[hp]:s.EQUAL,[Kh]:s.GEQUAL,[up]:s.GREATER,[dp]:s.NOTEQUAL};function qe(C,T){let V=T.magFilter,le=T.minFilter;if(T.type===_n&&T.format!==si&&T.format!==ui&&e.has("OES_texture_float_linear")===!1&&((V!==Nt||le!==Nt&&le!==fr)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Nt,le=le!==Nt&&le!==Zt&&T.mipmaps.length>0?fr:Nt),s.texParameteri(C,s.TEXTURE_WRAP_S,be[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,be[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,be[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Tt[V]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Tt[le]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nt||T.minFilter!==Ia&&T.minFilter!==hi||T.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function je(C,T){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),A(T));let le=T.source,se=f.get(le);se===void 0&&(se={},f.set(le,se));let _e=D(T);if(_e!==C.__cacheKey){se[_e]===void 0&&(se[_e]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),se[_e].usedTimes++;let Me=se[C.__cacheKey];Me!==void 0&&(se[C.__cacheKey].usedTimes--,Me.usedTimes===0&&G(T)),C.__cacheKey=_e,C.__webglTexture=se[_e].texture}return V}function Q(C,T,V){return Math.floor(Math.floor(C/V)/T)}function J(C,T,V,le){let _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,le,T.data);else{_e.sort((Fe,k)=>Fe.start-k.start);let Me=0;for(let Fe=1;Fe<_e.length;Fe++){let k=_e[Me],te=_e[Fe],he=k.start+k.count,ge=Q(te.start,T.width,4),Te=Q(k.start,T.width,4);te.start<=he+1&&ge===Te&&Q(te.start+te.count-1,T.width,4)===ge?k.count=Math.max(k.count,te.start+te.count-k.start):(++Me,_e[Me]=te)}_e.length=Me+1;let ne=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),ye=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Fe=0,k=_e.length;Fe<k;Fe++){let te=_e[Fe],he=Math.floor(te.start/4),ge=Math.ceil(te.count/4),Te=he%T.width,Ee=Math.floor(he/T.width),Je=ge,ue=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(s.TEXTURE_2D,0,Te,Ee,Je,ue,V,le,T.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ne),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function $(C,T,V){let le=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=s.TEXTURE_3D);let se=je(C,T),_e=T.source;t.bindTexture(le,C.__webglTexture,s.TEXTURE0+V);let Me=n.get(_e);if(_e.version!==Me.__version||se===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ue=ot.getPrimaries(ot.workingColorSpace),at=T.colorSpace===Di?null:ot.getPrimaries(T.colorSpace),Ve=T.colorSpace===Di||ue===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=y(T.image,!1,i.maxTextureSize);ie=Ye(T,ie);let ye=r.convert(T.format,T.colorSpace),Fe=r.convert(T.type),k=S(T.internalFormat,ye,Fe,T.normalized,T.colorSpace,T.isVideoTexture);qe(le,T);let te,he=T.mipmaps,ge=T.isVideoTexture!==!0,Te=Me.__version===void 0||se===!0,Ee=_e.dataReady,Je=M(T,ie);if(T.isDepthTexture)k=b(T.format===ui,T.type),Te&&(ge?t.texStorage2D(s.TEXTURE_2D,1,k,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,k,ie.width,ie.height,0,ye,Fe,null));else if(T.isDataTexture)if(he.length>0){ge&&Te&&t.texStorage2D(s.TEXTURE_2D,Je,k,he[0].width,he[0].height);for(let ue=0,at=he.length;ue<at;ue++)te=he[ue],ge?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,te.width,te.height,ye,Fe,te.data):t.texImage2D(s.TEXTURE_2D,ue,k,te.width,te.height,0,ye,Fe,te.data);T.generateMipmaps=!1}else ge?(Te&&t.texStorage2D(s.TEXTURE_2D,Je,k,ie.width,ie.height),Ee&&J(T,ie,ye,Fe)):t.texImage2D(s.TEXTURE_2D,0,k,ie.width,ie.height,0,ye,Fe,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,k,he[0].width,he[0].height,ie.depth);for(let ue=0,at=he.length;ue<at;ue++)if(te=he[ue],T.format!==Un)if(ye!==null)if(ge){if(Ee)if(T.layerUpdates.size>0){let Ve=ru(te.width,te.height,T.format,T.type);for(let Re of T.layerUpdates){let ct=te.data.subarray(Re*Ve/te.data.BYTES_PER_ELEMENT,(Re+1)*Ve/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,Re,te.width,te.height,1,ye,ct)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,ie.depth,ye,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,k,te.width,te.height,ie.depth,0,te.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,ie.depth,ye,Fe,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,k,te.width,te.height,ie.depth,0,ye,Fe,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Te&&t.texStorage2D(s.TEXTURE_2D,Je,k,he[0].width,he[0].height);for(let ue=0,at=he.length;ue<at;ue++)te=he[ue],T.format!==Un?ye!==null?ge?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,te.width,te.height,ye,te.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,k,te.width,te.height,0,te.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,te.width,te.height,ye,Fe,te.data):t.texImage2D(s.TEXTURE_2D,ue,k,te.width,te.height,0,ye,Fe,te.data)}else if(T.isDataArrayTexture)if(ge){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,k,ie.width,ie.height,ie.depth),Ee)if(T.layerUpdates.size>0){let ue=ru(ie.width,ie.height,T.format,T.type);for(let at of T.layerUpdates){let Ve=ie.data.subarray(at*ue/ie.data.BYTES_PER_ELEMENT,(at+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,ie.width,ie.height,1,ye,Fe,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ye,Fe,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,k,ie.width,ie.height,ie.depth,0,ye,Fe,ie.data);else if(T.isData3DTexture)ge?(Te&&t.texStorage3D(s.TEXTURE_3D,Je,k,ie.width,ie.height,ie.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ye,Fe,ie.data)):t.texImage3D(s.TEXTURE_3D,0,k,ie.width,ie.height,ie.depth,0,ye,Fe,ie.data);else if(T.isFramebufferTexture){if(Te)if(ge)t.texStorage2D(s.TEXTURE_2D,Je,k,ie.width,ie.height);else{let ue=ie.width,at=ie.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,k,ue,at,0,ye,Fe,null),ue>>=1,at>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ue=s.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ue){ue.appendChild(ie),u.add(T),ue.onpaint=ct=>{let Xt=ct.changedElements;for(let Bn of u)Xt.includes(Bn.image)&&(Bn.needsUpdate=!0)},ue.requestPaint();return}let at;try{at=ue.getElementImageDefaultSize(ie)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;ue.requestPaint();return}let Ve=Math.ceil(at.width),Re=Math.ceil(at.height);if(Ve===0||Re===0)return;(Te||C.__width!==Ve||C.__height!==Re)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ve,Re,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Ve,C.__height=Re),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ie,{width:Ve,height:Re}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(ge&&Te){let ue=Qe(he[0]);t.texStorage2D(s.TEXTURE_2D,Je,k,ue.width,ue.height)}for(let ue=0,at=he.length;ue<at;ue++)te=he[ue],ge?Ee&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ye,Fe,te):t.texImage2D(s.TEXTURE_2D,ue,k,ye,Fe,te);T.generateMipmaps=!1}else if(ge){if(Te){let ue=Qe(ie);t.texStorage2D(s.TEXTURE_2D,Je,k,ue.width,ue.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,Fe,ie)}else t.texImage2D(s.TEXTURE_2D,0,k,ye,Fe,ie);_(T)&&T.mipmapsAutoUpdate===!0&&x(le),Me.__version=_e.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function me(C,T,V){if(T.image.length!==6)return;let le=je(C,T),se=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+V);let _e=n.get(se);if(se.version!==_e.__version||le===!0){t.activeTexture(s.TEXTURE0+V);let Me=ot.getPrimaries(ot.workingColorSpace),ne=T.colorSpace===Di?null:ot.getPrimaries(T.colorSpace),ie=T.colorSpace===Di||Me===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,Fe=T.image[0]&&T.image[0].isDataTexture,k=[];for(let Re=0;Re<6;Re++)!ye&&!Fe?k[Re]=y(T.image[Re],!0,i.maxCubemapSize):k[Re]=Fe?T.image[Re].image:T.image[Re],k[Re]=Ye(T,k[Re]);let te=k[0],he=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),Te=S(T.internalFormat,he,ge,T.normalized,T.colorSpace),Ee=T.isVideoTexture!==!0,Je=_e.__version===void 0||le===!0,ue=se.dataReady,at=M(T,te);qe(s.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(Te=b(T.format===ui,T.type),Je)if(Ee)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Te,te.width,te.height);else for(let Re=0;Re<6;Re++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,te.width,te.height,0,he,ge,null)}else if(ye){Ee&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,at,Te,te.width,te.height);for(let Re=0;Re<6;Re++){Ve=k[Re].mipmaps;for(let ct=0;ct<Ve.length;ct++){let Xt=Ve[ct];T.format!==Un?he!==null?Ee?ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,0,0,Xt.width,Xt.height,he,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,Te,Xt.width,Xt.height,0,Xt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,0,0,Xt.width,Xt.height,he,ge,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,Te,Xt.width,Xt.height,0,he,ge,Xt.data)}}}else{if(Ve=T.mipmaps,Ee&&Je){Ve.length>0&&at++;let Re=Qe(k[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,at,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Fe){Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,k[Re].width,k[Re].height,he,ge,k[Re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,k[Re].width,k[Re].height,0,he,ge,k[Re].data);for(let ct=0;ct<Ve.length;ct++){let Bn=Ve[ct].image[Re].image;Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,0,0,Bn.width,Bn.height,he,ge,Bn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,Te,Bn.width,Bn.height,0,he,ge,Bn.data)}}else{Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,he,ge,k[Re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,he,ge,k[Re]);for(let ct=0;ct<Ve.length;ct++){let Xt=Ve[ct];Ee?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,0,0,he,ge,Xt.image[Re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,Te,he,ge,Xt.image[Re])}}}_(T)&&T.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),_e.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function fe(C,T,V,le,se,_e){let Me=r.convert(V.format,V.colorSpace),ne=r.convert(V.type),ie=S(V.internalFormat,Me,ne,V.normalized,V.colorSpace),ye=n.get(T),Fe=n.get(V);if(Fe.__renderTarget=T,!ye.__hasExternalTextures){let k=Math.max(1,T.width>>_e),te=Math.max(1,T.height>>_e);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,_e,ie,k,te,T.depth,0,Me,ne,null):t.texImage2D(se,_e,ie,k,te,0,Me,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,se,Fe.__webglTexture,0,Pt(T)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,se,Fe.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(C,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let le=T.depthTexture,se=le&&le.isDepthTexture?le.type:null,_e=b(T.stencilBuffer,se),Me=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt(T),_e,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt(T),_e,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,_e,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,C)}else{let le=T.textures;for(let se=0;se<le.length;se++){let _e=le[se],Me=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),ie=S(_e.internalFormat,Me,ne,_e.normalized,_e.colorSpace);xe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt(T),ie,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt(T),ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ie,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(C,T,V){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(T.depthTexture);se.__renderTarget=T;let _e=le?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),le?ce(T.depthTexture,0):K(T.depthTexture,0);let Me=se.__webglTexture,ne=Pt(T),ie=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,ye=T.depthTexture.format===ui?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===si)xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ie,Me,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,ye,ie,Me,0);else if(T.depthTexture.format===ui)xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ie,Me,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,ye,ie,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(C){let T=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=le}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let le=0;le<6;le++)Ie(T.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?Ie(T.__webglFramebuffer[0],C,0):Ie(T.__webglFramebuffer,C,0);else if(V){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=s.createRenderbuffer(),ke(T.__webglDepthbuffer[le],C,!1);else{let se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,_e)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ke(T.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(C,T,V){let le=n.get(C);T!==void 0&&fe(le.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&et(C)}function bt(C){let T=C.texture,V=n.get(C),le=n.get(T);C.addEventListener("dispose",N),A(C);let se=C.textures,_e=C.isWebGLCubeRenderTarget===!0,Me=se.length>1;if(Me||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=T.version,a.memory.textures++),_e){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let ie=0;ie<T.mipmaps.length;ie++)V.__webglFramebuffer[ne][ie]=s.createFramebuffer()}else V.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)V.__webglFramebuffer[ne]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Me)for(let ne=0,ie=se.length;ne<ie;ne++){let ye=n.get(se[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<se.length;ne++){let ie=se[ne];V.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let ye=r.convert(ie.format,ie.colorSpace),Fe=r.convert(ie.type),k=S(ie.internalFormat,ye,Fe,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),te=Pt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,k,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),qe(s.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)fe(V.__webglFramebuffer[ne][ie],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else fe(V.__webglFramebuffer[ne],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);_(T)?x(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ne=0,ie=se.length;ne<ie;ne++){let ye=se[ne],Fe=n.get(ye),k=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(k,Fe.__webglTexture),qe(k,ye),fe(V.__webglFramebuffer,C,ye,s.COLOR_ATTACHMENT0+ne,k,0),_(ye)&&x(k)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,le.__webglTexture),qe(ne,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)fe(V.__webglFramebuffer[ie],C,T,s.COLOR_ATTACHMENT0,ne,ie);else fe(V.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,ne,0);_(T)?x(ne):T.mipmaps.length>0&&s.texParameteri(ne,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&et(C)}function U(C){let T=C.textures;for(let V=0,le=T.length;V<le;V++){let se=T[V];if(_(se)&&se.mipmapsAutoUpdate===!0){let _e=w(C),Me=n.get(se).__webglTexture;t.bindTexture(_e,Me),x(_e),t.unbindTexture()}}}let Wt=[];function ft(C){if(C.samples>0){if(xe(C)===!1){let T=C.textures,V=C.width,le=C.height,se=s.COLOR_BUFFER_BIT,_e=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(C),ne=T.length>1;if(ne)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let Fe=n.get(T[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,V,le,0,0,V,le,se,s.NEAREST),c===!0&&(Wt.length=0,Wt.push(s.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Wt.push(_e),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let Fe=n.get(T[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Pt(C){return Math.min(i.maxSamples,C.samples)}function xe(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Gt(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ye(C,T){let V=C.colorSpace,le=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==an&&V!==Di&&(ot.getTransfer(V)===Et?(le!==Un||se!==Sn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",V)),T}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=Y,this.getTextureUnits=z,this.setTextureUnits=Z,this.setTexture2D=K,this.setTexture2DArray=de,this.setTexture3D=ve,this.setTextureCube=ce,this.rebindTextures=dt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xe,this.dispose=H}function gv(s,e){function t(n,i=Di){let r,a=ot.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return s.BYTE;if(n===Gh)return s.SHORT;if(n===pr)return s.UNSIGNED_SHORT;if(n===bc)return s.INT;if(n===Kn)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===jn)return s.HALF_FLOAT;if(n===Wh)return s.ALPHA;if(n===Xh)return s.RGB;if(n===Un)return s.RGBA;if(n===si)return s.DEPTH_COMPONENT;if(n===ui)return s.DEPTH_STENCIL;if(n===yc)return s.RED;if(n===vc)return s.RED_INTEGER;if(n===Yi)return s.RG;if(n===Mc)return s.RG_INTEGER;if(n===Sc)return s.RGBA_INTEGER;if(n===La||n===Da||n===Na||n===ka)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Tc||n===Ec||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Cc||n===Pc||n===Ic||n===Lc||n===Fa||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Cc)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ic)return r.COMPRESSED_R11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===kc||n===Fc||n===Uc||n===Oc||n===Bc||n===Hc||n===Gc||n===zc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===jc||n===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===$c||n===Ua||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:bv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends ri{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new yu,m={},y=t.getContextAttributes(),_=null,x=null,w=[],S=[],b=new pe,M=null,A=null,R=new Jt;R.viewport=new vt;let I=new Jt;I.viewport=new vt;let N=[R,I],P=new pc,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let K=w[D];return K===void 0&&(K=new Qs,w[D]=K),K.getTargetRaySpace()},this.getControllerGrip=function(D){let K=w[D];return K===void 0&&(K=new Qs,w[D]=K),K.getGripSpace()},this.getHand=function(D){let K=w[D];return K===void 0&&(K=new Qs,w[D]=K),K.getHandSpace()};function X(D){let K=S.indexOf(D.inputSource);if(K===-1)return;let de=w[K];de!==void 0&&(de.update(D.inputSource,D.frame,l||a),de.dispatchEvent({type:D.type,data:D.inputSource}))}function G(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",ee);for(let D=0;D<w.length;D++){let K=S[D];K!==null&&(S[D]=null,w[D].disconnect(K))}B=null,H=null,g.reset();for(let D in m)delete m[D];if(e.setRenderTarget(_),f=null,d=null,u=null,i=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),A!==null){let D=A.camera;D.fov=A.fov,D.zoom=A.zoom,D.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",G),i.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ve=null,ce=null;y.depth&&(ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?ui:si,ve=y.stencil?gs:Kn);let be={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(be),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new An(d.textureWidth,d.textureHeight,{format:Un,type:Sn,depthTexture:new Ti(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new An(f.framebufferWidth,f.framebufferHeight,{format:Un,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(D){for(let K=0;K<D.removed.length;K++){let de=D.removed[K],ve=S.indexOf(de);ve>=0&&(S[ve]=null,w[ve].disconnect(de))}for(let K=0;K<D.added.length;K++){let de=D.added[K],ve=S.indexOf(de);if(ve===-1){for(let be=0;be<w.length;be++)if(be>=S.length){S.push(de),ve=be;break}else if(S[be]===null){S[be]=de,ve=be;break}if(ve===-1)break}let ce=w[ve];ce&&ce.connect(de)}}function O(D,K){K===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(K.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;let K=D.near,de=D.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(de=g.depthFar)),P.near=I.near=R.near=K,P.far=I.far=R.far=de,(B!==P.near||H!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,H=P.far),P.layers.mask=D.layers.mask|6,R.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let ve=D.parent,ce=P.cameras;O(P,ve);for(let be=0;be<ce.length;be++)O(ce[be],ve);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&D.isPerspectiveCamera&&(A={camera:D,fov:D.fov,zoom:D.zoom}),Y(D,P,ve)};function Y(D,K,de){de===null?D.matrix.copy(K.matrixWorld):(D.matrix.copy(de.matrixWorld),D.matrix.invert(),D.matrix.multiply(K.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(K.projectionMatrix),D.projectionMatrixInverse.copy(K.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=os*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(D){c=D,d!==null&&(d.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(D){return m[D]};let z=null;function Z(D,K){if(h=K.getViewerPose(l||a),p=K,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ve=!1;de.length!==P.cameras.length&&(P.cameras.length=0,ve=!0);for(let Le=0;Le<de.length;Le++){let qe=de[Le],je=null;if(f!==null)je=f.getViewport(qe);else{let J=u.getViewSubImage(d,qe);je=J.viewport,Le===0&&(e.setRenderTargetTextures(x,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(x))}let Q=N[Le];Q===void 0&&(Q=new Jt,Q.layers.enable(Le),Q.viewport=new vt,N[Le]=Q),Q.matrix.fromArray(qe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(qe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(je.x,je.y,je.width,je.height),Le===0&&(P.matrix.copy(Q.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ve===!0&&P.cameras.push(Q)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Le=u.getDepthInformation(de[0]);Le&&Le.isValid&&Le.texture&&g.init(Le,i.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Le=0;Le<de.length;Le++){let qe=de[Le].camera;if(qe){let je=m[qe];je||(je=new ca,m[qe]=je);let Q=u.getCameraImage(qe);je.sourceTexture=Q}}}}for(let de=0;de<w.length;de++){let ve=S[de],ce=w[de];ve!==null&&ce!==void 0&&ce.update(ve,K,l||a)}z&&z(D,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let ae=new Yp;ae.setAnimationLoop(Z),this.setAnimationLoop=function(D){z=D},this.dispose=function(){}}},_v=new it,im=new nt;im.set(-1,0,0,0,1,0,0,0,1);function yv(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,nu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,_,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(im),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vv(s,e,t,n){let i={},r={};function a(y,_){let x=_.program;n.uniformBlockBinding(y,x,i[y.id])}function o(y,_){let x=i[y.id];x===void 0&&(p(y),x=c(y),i[y.id]=x,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let _=s.createBuffer(),x=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,x,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(y){let _=i[y.id],x=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,b=x.length;S<b;S++){let M=x[S];if(Array.isArray(M))for(let A=0,R=M.length;A<R;A++)h(M[A],S,A,w);else h(M,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,x,w){if(d(y,_,x,w)===!0){let S=y.__offset,b=y.value;if(Array.isArray(b)){let M=0;for(let A=0;A<b.length;A++){let R=b[A],I=v(R,!0);u(R,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,_,x){typeof y=="number"||typeof y=="boolean"?_[x]=y:y.isMatrix3?(_[x]=y.elements[0],_[x+1]=y.elements[1],_[x+2]=y.elements[2],_[x+3]=0,_[x+4]=y.elements[3],_[x+5]=y.elements[4],_[x+6]=y.elements[5],_[x+7]=0,_[x+8]=y.elements[6],_[x+9]=y.elements[7],_[x+10]=y.elements[8],_[x+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-x),x):y.toArray(_,x)}function d(y,_,x,w){let S=y.value,b=_+"_"+x;if(Array.isArray(S)){w[b]===void 0&&(w[b]=[]);let M=w[b],A=!1;for(let R=0;R<S.length;R++)f(S[R],M,R)===!0&&(A=!0);return A}return f(S,w,b)}function f(y,_,x){if(_[x]===void 0)return typeof y=="number"||typeof y=="boolean"?_[x]=y:ArrayBuffer.isView(y)?_[x]=y.slice():_[x]=y.clone(),!0;{let w=_[x];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let _=y.uniforms,x=0,w=16;for(let b=0,M=_.length;b<M;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,I=A.length;R<I;R++){let N=A[R],P=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(_[b])||Array.isArray(N.value),H=x;for(let G=0,ee=P.length;G<ee;G++){let O=P[G],Y=v(O,B),z=x%w,Z=z%Y.boundary,ae=z+Z;x+=Z,ae!==0&&w-ae<Y.storage&&(x+=w-ae),G===0&&(H=x),x+=Y.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((x-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let S=x%w;return S>0&&(x+=w-S),y.__size=x,y.__cache={},this}function v(y,_){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(y){let _=y.target;_.removeEventListener("dispose",g),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:m}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Sv(){return di===null&&(di=new sr(Mv,16,16,Yi,jn),di.name="DFG_LUT",di.minFilter=Zt,di.magFilter=Zt,di.wrapS=rn,di.wrapT=rn,di.generateMipmaps=!1,di.needsUpdate=!0),di}var ol=class{constructor(e={}){let{canvas:t=fp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,g=new Set([Sc,Mc,vc]),m=new Set([Sn,Kn,pr,gs,xc,_c]),y=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,b=[],M=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,P=null,B=null,H=null;this._outputColorSpace=tt;let X=0,G=0,ee=null,O=-1,Y=null,z=new vt,Z=new vt,ae=null,D=new Ne(0),K=0,de=t.width,ve=t.height,ce=1,be=null,Tt=null,Le=new vt(0,0,de,ve),qe=new vt(0,0,de,ve),je=!1,Q=new Hi,J=new jo,$=!1,me=!1,fe=new it,ke=new L,Ie=new vt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function bt(){return ee===null?ce:1}let U=n;function Wt(E,F){return t.getContext(E,F)}let ft,Pt,xe,Gt,Ye,Qe,C,T,V,le,se,_e,Me,ne,ie,ye,Fe,k,te,he,ge,Te,Ee;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Re,!1),U===null){let F="webgl2";if(U=Wt(F,E),U===null)throw Wt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ke("WebGLRenderer: "+E.message),E}function Je(){ft=new N_(U),ft.init(),ge=new gv(U,ft),Pt=new S_(U,ft,e,ge),xe=new pv(U,ft),Pt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),P=U.createFramebuffer(),B=U.createFramebuffer(),H=U.createFramebuffer(),Gt=new U_(U),Ye=new ev,Qe=new mv(U,ft,xe,Ye,Pt,ge,Gt),C=new D_(R),T=new Fg(U),Te=new v_(U,T),V=new k_(U,T,Gt,Te),le=new B_(U,V,T,Te,Gt),k=new O_(U,Pt,Qe),ie=new w_(Ye),se=new Qy(R,C,ft,Pt,Te,ie),_e=new yv(R,Ye),Me=new nv,ne=new cv(ft),Fe=new y_(R,C,xe,le,p,c),ye=new fv(R,le,Pt),Ee=new vv(U,Gt,Pt,xe),te=new M_(U,ft,Gt),he=new F_(U,ft,Gt),Gt.programs=se.programs,R.capabilities=Pt,R.extensions=ft,R.properties=Ye,R.renderLists=Me,R.shadowMap=ye,R.state=xe,R.info=Gt}v!==Sn&&(A=new G_(v,t.width,t.height,o,i,r));let ue=new vu(R,U);this.xr=ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ft.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ft.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(E){E===void 0||E===ce||(ce=E,this.setSize(de,ve,!1))},this.getSize=function(E){return E.set(de,ve)},this.setSize=function(E,F,j=!0){if(ue.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,ve=F,t.width=Math.floor(E*ce),t.height=Math.floor(F*ce),j===!0&&(t.style.width=E+"px",t.style.height=F+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(de*ce,ve*ce).floor()},this.setDrawingBufferSize=function(E,F,j){de=E,ve=F,ce=j,t.width=Math.floor(E*j),t.height=Math.floor(F*j),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(v===Sn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(Le)},this.setViewport=function(E,F,j,W){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,F,j,W),xe.viewport(z.copy(Le).multiplyScalar(bt()).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,F,j,W){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,F,j,W),xe.scissor(Z.copy(qe).multiplyScalar(bt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){xe.setScissorTest(je=E)},this.setOpaqueSort=function(E){be=E},this.setTransparentSort=function(E){Tt=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,j=!0){let W=0;if(E){let q=!1;if(ee!==null){let Se=ee.texture.format;q=g.has(Se)}if(q){let Se=ee.texture.type,Oe=m.has(Se),we=Fe.getClearColor(),Ce=Fe.getClearAlpha(),Xe=we.r,$e=we.g,mt=we.b;Oe?(y[0]=Xe,y[1]=$e,y[2]=mt,y[3]=Ce,U.clearBufferuiv(U.COLOR,0,y)):(_[0]=Xe,_[1]=$e,_[2]=mt,_[3]=Ce,U.clearBufferiv(U.COLOR,0,_))}else W|=U.COLOR_BUFFER_BIT}F&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),A!==null&&A.dispose(),Fe.dispose(),Me.dispose(),ne.dispose(),Qe.dispose(),Ye.dispose(),C.dispose(),le.dispose(),V.dispose(),Te.dispose(),Ee.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Sd),ue.removeEventListener("sessionend",wd),Ji.stop()};function at(E){E.preventDefault(),Jr("WebGLRenderer: Context Lost."),I=!0}function Ve(){Jr("WebGLRenderer: Context Restored."),I=!1;let E=Gt.autoReset,F=ye.enabled,j=ye.autoUpdate,W=ye.needsUpdate,q=ye.type;Je(),Gt.autoReset=E,ye.enabled=F,ye.autoUpdate=j,ye.needsUpdate=W,ye.type=q}function Re(E){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){let F=E.target;F.removeEventListener("dispose",ct),Xt(F)}function Xt(E){Bn(E),Ye.remove(E)}function Bn(E){let F=Ye.get(E).programs;F!==void 0&&(F.forEach(function(j){se.releaseProgram(j)}),(E.isShaderMaterial||E.isNodeMaterial)&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,j,W,q,Se){F===null&&(F=et);let Oe=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=i0(E,F,j,W,q);xe.setMaterial(W,Oe);let Ce=j.index,Xe=1;if(W.wireframe===!0){if(Ce=V.getWireframeAttribute(j),Ce===void 0)return;Xe=2}let $e=j.drawRange,mt=j.attributes.position,ze=$e.start*Xe,pt=($e.start+$e.count)*Xe;Se!==null&&(ze=Math.max(ze,Se.start*Xe),pt=Math.min(pt,(Se.start+Se.count)*Xe)),Ce!==null?(ze=Math.max(ze,0),pt=Math.min(pt,Ce.count)):mt!=null&&(ze=Math.max(ze,0),pt=Math.min(pt,mt.count));let zt=pt-ze;if(zt<0||zt===1/0)return;Te.setup(q,W,we,j,Ce);let Dt,It=te;if(Ce!==null&&(Dt=T.get(Ce),It=he,It.setIndex(Dt)),q.isMesh)W.wireframe===!0?(xe.setLineWidth(W.wireframeLinewidth*bt()),It.setMode(U.LINES)):It.setMode(U.TRIANGLES);else if(q.isLine){let ln=W.linewidth;ln===void 0&&(ln=1),xe.setLineWidth(ln*bt()),q.isLineSegments?It.setMode(U.LINES):q.isLineLoop?It.setMode(U.LINE_LOOP):It.setMode(U.LINE_STRIP)}else q.isPoints?It.setMode(U.POINTS):q.isSprite&&It.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))It.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ln=q._multiDrawStarts,Be=q._multiDrawCounts,pn=q._multiDrawCount,St=Ce?T.get(Ce).bytesPerElement:1,Zi=Ye.get(W).currentProgram.getUniforms();for(let hn=0;hn<pn;hn++)Zi.setValue(U,"_gl_DrawID",hn),It.render(ln[hn]/St,Be[hn])}else if(q.isInstancedMesh)It.renderInstances(ze,zt,q.count);else if(j.isInstancedBufferGeometry){let ln=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Be=Math.min(j.instanceCount,ln);It.renderInstances(ze,zt,Be)}else It.render(ze,zt)};function Md(E,F,j,W){N!==null&&E.isNodeMaterial&&N.setObject(W,E),$===!0&&ie.setState(E,j,!1),E.transparent===!0&&E.side===At&&E.forceSinglePass===!1?(E.side=on,E.needsUpdate=!0,Cr(E,F,W),E.side=ci,E.needsUpdate=!0,Cr(E,F,W),E.side=At):Cr(E,F,W)}this.compile=function(E,F,j=null){j===null&&(j=E),N!==null&&N.renderStart(E,F,j),S=ne.get(j),S.init(F),M.push(S),j.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==j&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),me=this.localClippingEnabled,$=ie.init(this.clippingPlanes,me),$===!0&&ie.setGlobalState(this.clippingPlanes,F),N!==null&&ye.render(S.state.shadowsArray,j,F);let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Se=q.material;if(Se)if(Array.isArray(Se))for(let Oe=0;Oe<Se.length;Oe++){let we=Se[Oe];Md(we,j,F,q),W.add(we)}else Md(Se,j,F,q),W.add(Se)}),S=M.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(E,F,j=null){let W=this.compile(E,F,j);return new Promise(q=>{function Se(){if(W.forEach(function(Oe){let Ce=Ye.get(Oe).currentProgram;(Ce===void 0||Ce.isReady())&&W.delete(Oe)}),W.size===0){q(E);return}setTimeout(Se,10)}ft.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Nl=null;function t0(E){Nl&&Nl(E)}function Sd(){Ji.stop()}function wd(){Ji.start()}let Ji=new Yp;Ji.setAnimationLoop(t0),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(E){Nl=E,ue.setAnimationLoop(E),E===null?Ji.stop():Ji.start()},ue.addEventListener("sessionstart",Sd),ue.addEventListener("sessionend",wd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,F);let j=ue.enabled===!0&&ue.isPresenting===!0,W=A!==null&&(ee===null||j)&&A.begin(R,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(F),F=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,F,ee),S=ne.get(E,M.length),S.init(F),S.state.textureUnits=Qe.getTextureUnits(),M.push(S),fe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?J.setFromArrayCamera(F):Q.setFromProjectionMatrix(fe,Ln,F.reversedDepth),me=this.localClippingEnabled,$=ie.init(this.clippingPlanes,me),w=Me.get(E,b.length),w.init(),b.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&kl(Oe,F,-1/0,R.sortObjects)}kl(E,F,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(be,Tt),dt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,dt&&Fe.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),$===!0&&ie.beginShadows();let q=S.state.shadowsArray;if(ye.render(q,E,F),$===!0&&ie.endShadows(),(W&&A.hasRenderPass())===!1){let Oe=w.opaque,we=w.transmissive;if(S.setupLights(),F.isArrayCamera){let Ce=F.cameras;if(we.length>0)for(let Xe=0,$e=Ce.length;Xe<$e;Xe++){let mt=Ce[Xe];Ed(Oe,we,E,mt)}dt&&Fe.render(E);for(let Xe=0,$e=Ce.length;Xe<$e;Xe++){let mt=Ce[Xe];Td(w,E,mt,mt.viewport)}}else we.length>0&&Ed(Oe,we,E,F),dt&&Fe.render(E),Td(w,E,F)}ee!==null&&G===0&&(Qe.updateMultisampleRenderTarget(ee),Qe.updateRenderTargetMipmap(ee)),W&&A.end(R),E.isScene===!0&&E.onAfterRender(R,E,F),Te.resetDefaultState(),O=-1,Y=null,M.pop(),M.length>0?(S=M[M.length-1],Qe.setTextureUnits(S.state.textureUnits),$===!0&&ie.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,N!==null&&N.renderEnd()};function kl(E,F,j,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Oe=F.isArrayCamera?J:Q;if(!E.frustumCulled||E.intersectsFrustum(Oe)){W&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);let we=le.update(E),Ce=E.material;Ce.visible&&w.push(E,we,Ce,j,Ie.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Oe=F.isArrayCamera?J:Q;if(!E.frustumCulled||E.intersectsFrustum(Oe)){let we=le.update(E),Ce=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ie.copy(we.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(Ce)){let Xe=we.groups;for(let $e=0,mt=Xe.length;$e<mt;$e++){let ze=Xe[$e],pt=Ce[ze.materialIndex];pt&&pt.visible&&w.push(E,we,pt,j,Ie.z,ze,F)}}else Ce.visible&&w.push(E,we,Ce,j,Ie.z,null,F)}}}let Se=E.children;for(let Oe=0,we=Se.length;Oe<we;Oe++)kl(Se[Oe],F,j,W)}function Td(E,F,j,W){let{opaque:q,transmissive:Se,transparent:Oe}=E;S.setupLightsView(j),$===!0&&ie.setGlobalState(R.clippingPlanes,j),W&&xe.viewport(z.copy(W)),q.length>0&&$a(q,F,j),Se.length>0&&$a(Se,F,j),Oe.length>0&&$a(Oe,F,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ed(E,F,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let ze=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new An(1,1,{generateMipmaps:!0,type:ze?jn:Sn,minFilter:hi,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Se=S.state.transmissionRenderTarget[W.id],Oe=W.viewport||z;Se.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let we=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Xe=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(D),K=R.getClearAlpha(),K<1&&R.setClearColor(16777215,.5),R.clear(),dt&&Fe.render(j);let $e=R.toneMapping;R.toneMapping=li;let mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),$===!0&&ie.setGlobalState(R.clippingPlanes,W),$a(E,j,W),Qe.updateMultisampleRenderTarget(Se),Qe.updateRenderTargetMipmap(Se),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let pt=0,zt=F.length;pt<zt;pt++){let Dt=F[pt],{object:It,geometry:ln,material:Be,group:pn}=Dt;if(Be.side===At&&It.layers.test(W.layers)){let St=Be.side;Be.side=on,Be.needsUpdate=!0,Rd(It,j,W,ln,Be,pn),Be.side=St,Be.needsUpdate=!0,ze=!0}}ze===!0&&(Qe.updateMultisampleRenderTarget(Se),Qe.updateRenderTargetMipmap(Se))}R.setRenderTarget(we,Ce,Xe),R.setClearColor(D,K),mt!==void 0&&(W.viewport=mt),R.toneMapping=$e}function $a(E,F,j){let W=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Se=E.length;q<Se;q++){let Oe=E[q],{object:we,geometry:Ce,group:Xe}=Oe,$e=Oe.material;$e.allowOverride===!0&&W!==null&&($e=W),we.layers.test(j.layers)&&Rd(we,F,j,Ce,$e,Xe)}}function Rd(E,F,j,W,q,Se){N!==null&&q.isNodeMaterial&&N.setObject(E,q),E.onBeforeRender(R,F,j,W,q,Se),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(R,F,j,W,E,Se),q.transparent===!0&&q.side===At&&q.forceSinglePass===!1?(q.side=on,q.needsUpdate=!0,R.renderBufferDirect(j,F,W,q,E,Se),q.side=ci,q.needsUpdate=!0,R.renderBufferDirect(j,F,W,q,E,Se),q.side=At):R.renderBufferDirect(j,F,W,q,E,Se),E.onAfterRender(R,F,j,W,q,Se)}function Ad(E){let F=0;for(let j of E)j.texture!==null&&F++;return F}function Cr(E,F,j){F.isScene!==!0&&(F=et);let W=Ye.get(E),q=S.state.lights,Se=S.state.shadowsArray,Oe=q.state.version,we=se.getParameters(E,q.state,Se,F,j,S.state.lightProbeGridArray),Ce=se.getProgramCacheKey(we),Xe=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=C.get(E.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",ct),Xe=new Map,W.programs=Xe,W.programVariants=new Map);let mt=Xe.get(Ce);if(mt!==void 0){if(W.currentProgram===mt&&W.lightsStateVersion===Oe)return Pd(E,we),mt}else we.uniforms=se.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,j,we),E.onBeforeCompile(we,R),mt=se.acquireProgram(we,Ce),Xe.set(Ce,mt),W.uniforms=we.uniforms;let ze=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=ie.uniform),Pd(E,we),W.needsLights=r0(E),W.lightsStateVersion=Oe,W.needsLights&&(ze.ambientLightColor.value=q.state.ambient,ze.sunLights.value=q.state.sun,ze.sunLightShadows.value=q.state.sunShadow,ze.directionalLights.value=q.state.directional,ze.directionalLightShadows.value=q.state.directionalShadow,ze.spotLights.value=q.state.spot,ze.spotLightShadows.value=q.state.spotShadow,ze.rectAreaLights.value=q.state.rectArea,ze.ltc_1.value=q.state.rectAreaLTC1,ze.ltc_2.value=q.state.rectAreaLTC2,ze.pointLights.value=q.state.point,ze.pointLightShadows.value=q.state.pointShadow,ze.hemisphereLights.value=q.state.hemi,ze.sunShadowMatrix.value=q.state.sunShadowMatrix,ze.sunShadowCascade.value=q.state.sunShadowCascade,ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ze.spotLightMatrix.value=q.state.spotLightMatrix,ze.spotLightMap.value=q.state.spotLightMap,ze.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Ad(S.state.lightProbeGridArray),W.currentProgram=mt,W.uniformsList=null,mt}function n0(E,F,j,W,q){let Se=Ye.get(E),Oe=Se.currentProgram.id+","+W+","+q,we=Se.programVariants.get(Oe);return we===void 0?(we=Cr(E,F,j),Se.programVariants.set(Oe,we)):(Se.currentProgram=we,Se.uniformsList=null,Se.outputColorSpace=W,Se.toneMapping=q),we}function Cd(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=gr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Pd(E,F){let j=Ye.get(E);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function i0(E,F,j,W,q){F.isScene!==!0&&(F=et),Qe.resetTextureUnits();let Se=F.fog,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,we=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ot.workingColorSpace,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xe=C.get(W.envMap||Oe,Ce),$e=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,mt=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ze=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,zt=!!j.morphAttributes.color,Dt=li;W.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let It=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ln=It!==void 0?It.length:0,Be=Ye.get(W),pn=S.state.lights;if($===!0&&(me===!0||E!==Y)){let kt=E===Y&&W.id===O;ie.setState(W,E,kt)}let St=!1,Zi=!1;W.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==pn.state.version||q.isBatchedMesh&&Be.batching===!1||!q.isBatchedMesh&&Be.batching===!0||q.isBatchedMesh&&Be.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Be.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Be.instancing===!1||!q.isInstancedMesh&&Be.instancing===!0||q.isSkinnedMesh&&Be.skinning===!1||!q.isSkinnedMesh&&Be.skinning===!0||q.isInstancedMesh&&Be.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Be.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Be.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Be.instancingMorph===!1&&q.morphTexture!==null||Be.envMap!==Xe||W.fog===!0&&Be.fog!==Se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ie.numPlanes||Be.numIntersection!==ie.numIntersection)||Be.vertexAlphas!==$e||Be.vertexTangents!==mt||Be.morphTargets!==ze||Be.morphNormals!==pt||Be.morphColors!==zt||Be.morphTargetsCount!==ln||Be.numLightProbeGrids!==Ad(S.state.lightProbeGridArray)?St=!0:(Be.outputColorSpace!==we||Be.toneMapping!==Dt)&&(Zi=!0):(St=!0,Be.__version=W.version);let hn=Be.currentProgram;(St===!0||Zi===!0)&&(hn=Zi===!0?n0(W,F,q,we,Dt):Cr(W,F,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,hn,Be));let Qa=!1,Ni=!1,$i=!1,_t=hn.getUniforms(),nn=Be.uniforms;if(xe.useProgram(hn.program)&&(Qa=!0,Ni=!0,$i=!0),W.id!==O&&(O=W.id,Ni=!0),Qa||Y!==E){xe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_t.setValue(U,"projectionMatrix",E.projectionMatrix),_t.setValue(U,"viewMatrix",E.matrixWorldInverse);let Kt=_t.map.cameraPosition;Kt!==void 0&&Kt.setValue(U,ke.setFromMatrixPosition(E.matrixWorld)),Pt.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_t.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,Ni=!0,$i=!0)}if(Be.needsLights&&(pn.state.sunShadowMap.length>0&&_t.setValue(U,"sunShadowMap",pn.state.sunShadowMap,Qe),pn.state.directionalShadowMap.length>0&&_t.setValue(U,"directionalShadowMap",pn.state.directionalShadowMap,Qe),pn.state.spotShadowMap.length>0&&_t.setValue(U,"spotShadowMap",pn.state.spotShadowMap,Qe),pn.state.pointShadowMap.length>0&&_t.setValue(U,"pointShadowMap",pn.state.pointShadowMap,Qe)),q.isSkinnedMesh){_t.setOptional(U,q,"bindMatrix"),_t.setOptional(U,q,"bindMatrixInverse");let kt=q.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),_t.setValue(U,"boneTexture",kt.boneTexture,Qe))}q.isBatchedMesh&&(_t.setOptional(U,q,"batchingTexture"),_t.setValue(U,"batchingTexture",q._matricesTexture,Qe),_t.setOptional(U,q,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",q._indirectTexture,Qe),_t.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",q._colorsTexture,Qe));let Hn=j.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&k.update(q,j,hn),(Ni||Be.receiveShadow!==q.receiveShadow)&&(Be.receiveShadow=q.receiveShadow,_t.setValue(U,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(nn.envMapIntensity.value=F.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Sv()),Ni){if(_t.setValue(U,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&s0(nn,$i),Se&&W.fog===!0&&_e.refreshFogUniforms(nn,Se),_e.refreshMaterialUniforms(nn,W,ce,ve,S.state.transmissionRenderTarget[E.id]),Be.needsLights&&Be.numLightProbeGrids>0){let kt=x,Kt=0;for(let ei of S.state.lightProbeGridArray)ei.texture!==null&&(kt.textures[Kt]=ei.texture,kt.min[Kt]=ei.boundingBox.min,kt.max[Kt]=ei.boundingBox.max,kt.resolution[Kt]=ei.resolution,kt.intensity[Kt]=ei.intensity,Kt++);for(let ei in kt)kt[ei].length=Kt;nn.probesSH.value=kt.textures,nn.probesMin.value=kt.min,nn.probesMax.value=kt.max,nn.probesResolution.value=kt.resolution,nn.probesIntensity.value=kt.intensity}gr.upload(U,Cd(Be),nn,Qe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(gr.upload(U,Cd(Be),nn,Qe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_t.setValue(U,"center",q.center),_t.setValue(U,"modelViewMatrix",q.modelViewMatrix),_t.setValue(U,"normalMatrix",q.normalMatrix),_t.setValue(U,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let kt=W.uniformsGroups;for(let Kt=0,ei=kt.length;Kt<ei;Kt++){let Ld=kt[Kt];Ee.update(Ld,hn),Ee.bind(Ld,hn)}}return hn}function s0(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function r0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,F,j){let W=Ye.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ye.get(E.texture).__webglTexture=F,Ye.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let j=Ye.get(E);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,j=0){ee=E,X=F,G=j;let W=null,q=!1,Se=!1;if(E){let we=Ye.get(E);if(we.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(U.FRAMEBUFFER,we.__webglFramebuffer),z.copy(E.viewport),Z.copy(E.scissor),ae=E.scissorTest,xe.viewport(z),xe.scissor(Z),xe.setScissorTest(ae),O=-1;return}else if(we.__webglFramebuffer===void 0)Qe.setupRenderTarget(E);else if(we.__hasExternalTextures)Qe.rebindTextures(E,Ye.get(E.texture).__webglTexture,Ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(we.__boundDepthTexture!==$e){if($e!==null&&Ye.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(E)}}let Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Se=!0);let Xe=Ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?W=Xe[F][j]:W=Xe[F],q=!0):E.samples>0&&Qe.useMultisampledRTT(E)===!1?W=Ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?W=Xe[j]:W=Xe,z.copy(E.viewport),Z.copy(E.scissor),ae=E.scissorTest}else z.copy(Le).multiplyScalar(ce).round(),Z.copy(qe).multiplyScalar(ce).round(),ae=je;if(j!==0&&(W=P),xe.bindFramebuffer(U.FRAMEBUFFER,W)&&xe.drawBuffers(E,W),xe.viewport(z),xe.scissor(Z),xe.setScissorTest(ae),q){let we=Ye.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,j)}else if(Se){let we=F;for(let Ce=0;Ce<E.textures.length;Ce++){let Xe=Ye.get(E.textures[Ce]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ce,Xe.__webglTexture,j,we)}}else if(E!==null&&j!==0){let we=Ye.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,we.__webglTexture,j)}O=-1};function Id(E){let F=Ye.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Pt.textureFormatReadable(E.format),F.__typeReadable=Pt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,j,W,q,Se,Oe,we=0){if(!(E&&E.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Xe=xe.getBoundFramebuffer(U.READ_FRAMEBUFFER);xe.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);try{let $e=E.textures[we],mt=$e.format,ze=$e.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we);let pt=Id($e);if(pt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&j>=0&&j<=E.height-q&&U.readPixels(F,j,W,q,ge.convert(mt),ge.convert(ze),Se)}finally{xe.bindFramebuffer(U.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,F,j,W,q,Se,Oe,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(F>=0&&F<=E.width-W&&j>=0&&j<=E.height-q){let Xe=xe.getBoundFramebuffer(U.READ_FRAMEBUFFER);xe.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);let $e=E.textures[we],mt=$e.format,ze=$e.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we);let pt=Id($e);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.bufferData(U.PIXEL_PACK_BUFFER,Se.byteLength,U.STREAM_READ),U.readPixels(F,j,W,q,ge.convert(mt),ge.convert(ze),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(U.READ_FRAMEBUFFER,Xe);let Dt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await mp(U,Dt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Se),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(zt),U.deleteSync(Dt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,j=0){let W=Math.pow(2,-j),q=Math.floor(E.image.width*W),Se=Math.floor(E.image.height*W),Oe=F!==null?F.x:0,we=F!==null?F.y:0;Qe.setTexture2D(E,0),xe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Oe,we,q,Se),xe.unbindTexture()},this.copyTextureToTexture=function(E,F,j=null,W=null,q=0,Se=0){let Oe,we,Ce,Xe,$e,mt,ze,pt,zt,Dt=E.isCompressedTexture?E.mipmaps[Se]:E.image;if(j!==null)Oe=j.max.x-j.min.x,we=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,$e=j.min.y,mt=j.isBox3?j.min.z:0;else{let _t=Math.pow(2,-q);Oe=Math.floor(E.width*_t),we=Math.floor(E.height*_t),E.isDataArrayTexture?Ce=Dt.depth:E.isData3DTexture?Ce=Math.floor(Dt.depth*_t):Ce=1,Xe=0,$e=0,mt=0}W!==null?(ze=W.x,pt=W.y,zt=W.z):(ze=0,pt=0,zt=0);let It=ge.convert(F.format),ln=ge.convert(F.type),Be;F.isData3DTexture?(Qe.setTexture3D(F,0),Be=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Qe.setTexture2DArray(F,0),Be=U.TEXTURE_2D_ARRAY):(Qe.setTexture2D(F,0),Be=U.TEXTURE_2D),xe.activeTexture(U.TEXTURE0),xe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),xe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xe.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let pn=xe.getParameter(U.UNPACK_ROW_LENGTH),St=xe.getParameter(U.UNPACK_IMAGE_HEIGHT),Zi=xe.getParameter(U.UNPACK_SKIP_PIXELS),hn=xe.getParameter(U.UNPACK_SKIP_ROWS),Qa=xe.getParameter(U.UNPACK_SKIP_IMAGES);xe.pixelStorei(U.UNPACK_ROW_LENGTH,Dt.width),xe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt.height),xe.pixelStorei(U.UNPACK_SKIP_PIXELS,Xe),xe.pixelStorei(U.UNPACK_SKIP_ROWS,$e),xe.pixelStorei(U.UNPACK_SKIP_IMAGES,mt);let Ni=E.isDataArrayTexture||E.isData3DTexture,$i=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let _t=Ye.get(E),nn=Ye.get(F),Hn=Ye.get(_t.__renderTarget),kt=Ye.get(nn.__renderTarget);xe.bindFramebuffer(U.READ_FRAMEBUFFER,Hn.__webglFramebuffer),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Kt=0;Kt<Ce;Kt++)Ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(E).__webglTexture,q,mt+Kt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(F).__webglTexture,Se,zt+Kt)),U.blitFramebuffer(Xe,$e,Xe+Oe,$e+we,ze,pt,ze+Oe,pt+we,U.DEPTH_BUFFER_BIT,U.NEAREST);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Ye.has(E)){let _t=Ye.get(E),nn=Ye.get(F);xe.bindFramebuffer(U.READ_FRAMEBUFFER,B),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Hn=0;Hn<Ce;Hn++)Ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_t.__webglTexture,q,mt+Hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,q),$i?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,Se,zt+Hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,Se),q!==0?U.blitFramebuffer(Xe,$e,Xe+Oe,$e+we,ze,pt,ze+Oe,pt+we,U.COLOR_BUFFER_BIT,U.NEAREST):$i?U.copyTexSubImage3D(Be,Se,ze,pt,zt+Hn,Xe,$e,Oe,we):U.copyTexSubImage2D(Be,Se,ze,pt,Xe,$e,Oe,we);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else $i?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Be,Se,ze,pt,zt,Oe,we,Ce,It,ln,Dt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Be,Se,ze,pt,zt,Dt.width,Dt.height,Ce,It,Dt.data):U.texSubImage3D(Be,Se,ze,pt,zt,Oe,we,Ce,It,ln,Dt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Se,ze,pt,Oe,we,It,ln,Dt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Se,ze,pt,Dt.width,Dt.height,It,Dt.data):U.texSubImage2D(U.TEXTURE_2D,Se,ze,pt,Oe,we,It,ln,Dt);xe.pixelStorei(U.UNPACK_ROW_LENGTH,pn),xe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St),xe.pixelStorei(U.UNPACK_SKIP_PIXELS,Zi),xe.pixelStorei(U.UNPACK_SKIP_ROWS,hn),xe.pixelStorei(U.UNPACK_SKIP_IMAGES,Qa),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Be),xe.unbindTexture()},this.initRenderTarget=function(E){Ye.get(E).__webglFramebuffer===void 0&&Qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qe.setTextureCube(E,0):E.isData3DTexture?Qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qe.setTexture2DArray(E,0):Qe.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){X=0,G=0,ee=null,xe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var wv=new Float64Array(1),Xw=new Int32Array(wv.buffer);function Mu(s,e){if(e===qh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===mr||e===Oa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===mr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function sm(s){let e=new Map,t=new Map,n=s.clone();return rm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function rm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)rm(s.children[n],e.children[n],t)}var hl=class extends Fn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new ul(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ul(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Pn.extractUrlBase(e);a=Pn.resolveURL(l,this.path)}else a=Pn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ii(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===hm){try{a[ut.KHR_BINARY_GLTF]=new Wu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Zu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:a[u]=new Ru;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[u]=new Xu(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[u]=new qu;break;case ut.KHR_MESH_QUANTIZATION:a[u]=new Yu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Tv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ht(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],an);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ta(h),l.distance=u;break;case"spot":l=new wa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),pi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ru=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Ue}extendParams(e,t,n){let i=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,tt))}return Promise.all(i)}},Au=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(r,r)}return Promise.all(i)}},Pu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Iu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Lu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Du=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],an)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,tt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Nu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},ku=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],an),Promise.all(i)}},Fu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],an),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,tt)),Promise.all(i)}},Ou=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Bu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Hu=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Gu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},zu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ul=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Vu=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==On.TRIANGLES&&l.mode!==On.TRIANGLE_STRIP&&l.mode!==On.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let v=new it,g=new L,m=new Rn,y=new L(1,1,1),_=new Ot(p.geometry,p.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&y.fromBufferAttribute(c.SCALE,w),_.setMatrixAt(w,v.compose(g,m,y));let x=null;for(let w in c)if(w==="_COLOR_0"){let S=c[w];_.instanceColor=new wi(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(x===null){let b=_.geometry;x=new Rt,x.name=b.name;for(let M in b.attributes)x.setAttribute(M,b.attributes[M]);for(let M in b.morphAttributes)x.morphAttributes[M]=b.morphAttributes[M];b.index!==null&&x.setIndex(b.index),x.morphTargetsRelative=b.morphTargetsRelative;for(let M of b.groups)x.addGroup(M.start,M.count,M.materialIndex);b.boundingBox!==null&&(x.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(x.boundingSphere=b.boundingSphere.clone()),x.drawRange.start=b.drawRange.start,x.drawRange.count=b.drawRange.count,x.userData=Object.assign({},b.userData),_.geometry=x}let S=c[w];x.setAttribute(w,new wi(S.array,S.itemSize,S.normalized))}Ct.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},hm="glTF",Wa=12,am={JSON:1313821514,BIN:5130562},Wu=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wa,r=new DataView(e,Wa),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===am.JSON){let l=new Uint8Array(e,Wa+a,o);this.content=n.decode(l)}else if(c===am.BIN){let l=Wa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=ju[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ju[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=yr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let v=f.attributes[p],g=c[p];g!==void 0&&(v.normalized=g)}u(f)},o,l,an,d)})})}},qu=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Yu=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},dl=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,v=p-l,g=-2*f+3*d,m=f-d,y=1-g,_=m-d+u;for(let x=0;x!==o;x++){let w=a[v+x+o],S=a[v+x+c]*h,b=a[p+x+o],M=a[p+x]*h;r[x]=y*w+_*S+g*b+m*M}return r}},Ev=new Rn,Ku=class extends dl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Ev.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},om={9728:Nt,9729:Zt,9984:fr,9985:gc,9986:Ia,9987:hi},cm={33071:rn,33648:Ks,10497:Ut},Su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rv={CUBICSPLINE:void 0,LINEAR:as,STEP:rs},wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Av(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new He({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),s.DefaultMaterial}function xs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Cv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Pv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Iv(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tu(t.attributes):e=s.indices+":"+Tu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Tu(s.targets[n]);return e}function Tu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ju(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Dv=new it,Zu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new va(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ra(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ii(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return xs(r,o,i),pi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Pn.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Su[i.type],o=yr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Mt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Su[i.type],l=yr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,v,g;if(f&&f!==u){let m=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,_=t.cache.get(y);_||(v=new l(o,m*f,i.count*f/h),_=new Si(v,f/h),t.cache.add(y,_)),g=new ai(_,c,d%f/h,p)}else o===null?v=new l(i.count*c):v=new l(o,d,i.count*c),g=new Mt(v,c,p);if(i.sparse!==void 0){let m=Su.SCALAR,y=yr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new y(a[1],_,i.sparse.count*m),S=new l(a[2],x,i.sparse.count*c);o!==null&&(g=new Mt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,M=w.length;b<M;b++){let A=w[b];if(g.setX(A,S[b*c]),c>=2&&g.setY(A,S[b*c+1]),c>=3&&g.setZ(A,S[b*c+2]),c>=4&&g.setW(A,S[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=om[d.magFilter]||Zt,h.minFilter=om[d.minFilter]||hi,h.wrapS=cm[d.wrapS]||Ut,h.wrapT=cm[d.wrapT]||Ut,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==Zt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){let m=new $t(g);m.needsUpdate=!0,f(m)}),t.load(Pn.resolveURL(d,r.path),v,void 0,p)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),pi(d,a),d.userData.mimeType=a.mimeType||Lv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ar,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new rr,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return He}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let u=i[ut.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],an),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,tt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=At);let h=r.alphaMode||wu.OPAQUE;if(h===wu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===wu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ue&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ue&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ue){let u=r.emissiveFactor;o.emissive=new Ne().setRGB(u[0],u[1],u[2],an)}return r.emissiveTexture!==void 0&&a!==Ue&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,tt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&xs(i,u,r),u})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return lm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Iv(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=lm(new Rt,l,t),l.mode===On.TRIANGLE_STRIP?d=d.then(f=>Mu(f,Oa)):l.mode===On.TRIANGLE_FAN&&(d=d.then(f=>Mu(f,mr))),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Av(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let v=h[f],g=a[f],m,y=l[f];if(g.mode===On.TRIANGLES||g.mode===On.TRIANGLE_STRIP||g.mode===On.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,x=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&x?new ta(v,y):new re(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===On.LINES)m=new ia(v,y);else if(g.mode===On.LINE_STRIP)m=new ls(v,y);else if(g.mode===On.LINE_LOOP)m=new sa(v,y);else if(g.mode===On.POINTS)m=new ra(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Pv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),pi(m,r),g.extensions&&xs(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&xs(i,u[0],r),u[0];let d=new Ze;r.extensions&&xs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(nl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new it;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new na(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],v=f.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let _=0,x=d.length;_<x;_++){let w=d[_],S=f[_],b=p[_],M=v[_],A=g[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,S,b,M,A);if(R)for(let I=0;I<R.length;I++)m.push(R[I])}let y=new ya(r,void 0,m);return pi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Dv)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new L().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ir:l.length>1?h=new Ze:l.length===1?h=l[0]:h=new Ct,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),pi(h,r),r.extensions&&xs(n,h,r),r.matrix!==void 0){let u=new it;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ze;n.name&&(r.name=i.createUniqueName(n.name)),pi(r,n),n.extensions&&xs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(sm(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof gn||d instanceof $t)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Ki[r.path]===Ki.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Ki[r.path]){case Ki.weights:h=Ai;break;case Ki.rotation:h=Ci;break;case Ki.translation:case Ki.scale:h=Vi;break;default:n.itemSize===1?h=Ai:h=Vi;break}let u=i.interpolation!==void 0?Rv[i.interpolation]:as,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let v=new h(c[f]+"."+Ki[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ju(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ci?Ku:dl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Nv(s,e,t){let n=e.attributes,i=new Qt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let h=Ju(yr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let v=Ju(yr[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new yn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function lm(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=ju[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ot.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),pi(s,e),Nv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Cv(s,e.targets,t):s})}var $u=new WeakMap,kv=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),Fv=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),Uv=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),Qw={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},fl=class extends Fn{constructor(e){super(e),this.decoderPaths={js:Fv,wasm:kv,dep_js:Uv},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Pn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Pn.resolveURL("draco_decoder.wasm",e),t.dep_js=Pn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new Ii(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,tt,n).catch(n)}decodeDracoFile(e,t,n,i,r=an,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if($u.has(e)){let c=$u.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(c=>(i=c,new Promise((l,h)=>{i._callbacks[r]={resolve:l,reject:h},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),$u.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new Rt;e.index&&t.setIndex(new Mt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:i,array:r,itemSize:a,stride:o,vertexColorSpace:c}=e.attributes[n],l;if(a===o)l=new Mt(r,a);else{let h=new Si(r,o);l=new ai(h,a,0)}i==="color"&&(this._assignVertexColorSpace(l,c),l.normalized=!(r instanceof Float32Array)),t.setAttribute(i,l)}return t}_assignVertexColorSpace(e,t){if(t!==tt)return;let n=new Ne;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),ot.colorSpaceToWorking(n,tt),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Ii(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{let r=i[0];e||(this.decoderConfig.wasmBinary=i[1]);let a=Ov.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let a=r.data;switch(a.type){case"decode":i._callbacks[a.id].resolve(a);break;case"error":i._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function Ov(){let s,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":s=o.decoderConfig,e=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":let c=o.buffer,l=o.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(c),l),p=f.attributes.map(v=>v.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{u.destroy(d)}});break}};function t(a,o,c,l){let h=l.attributeIDs,u=l.attributeTypes,d,f,p=o.GetEncodedGeometryType(c);if(p===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,d);else if(p===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let v={index:null,attributes:[]};for(let g in h){let m=self[u[g]],y,_;if(l.useUniqueIDs)_=h[g],y=o.GetAttributeByUniqueId(d,_);else{if(_=o.GetAttributeId(d,a[h[g]]),_===-1)continue;y=o.GetAttribute(d,_)}let x=i(a,o,d,g,m,y);g==="color"&&(x.vertexColorSpace=l.vertexColorSpace),v.attributes.push(x)}return p===a.TRIANGULAR_MESH&&(v.index=n(a,o,d)),a.destroy(d),v}function n(a,o,c){let h=c.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(c,u,d);let f=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:f,itemSize:1}}function i(a,o,c,l,h,u){let d=c.num_points(),f=u.num_components(),p=r(a,h),v=f*h.BYTES_PER_ELEMENT,g=Math.ceil(v/4)*4,m=g/h.BYTES_PER_ELEMENT,y=d*v,_=d*g,x=a._malloc(y);o.GetAttributeDataArrayForAllPoints(c,u,p,y,x);let w=new h(a.HEAPF32.buffer,x,y/h.BYTES_PER_ELEMENT),S;if(v===g)S=w.slice();else{S=new h(_/h.BYTES_PER_ELEMENT);let b=0;for(let M=0;M<d;M++){for(let A=0;A<f;A++)S[b+A]=w[M*f+A];b+=m}}return a._free(x),{name:l,count:d,itemSize:f,array:S,stride:m}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var um=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),_=0;_<m.length;++_){var x=m.charCodeAt(_);y[_]=x>96?x-97:x>64?x-39:x+4}for(var w=0,_=0;_<m.length;++_)y[w++]=y[_]<60?n[y[_]]:(y[_]-60)*64+y[++_];return y.buffer.slice(0,w)}function c(m,y,_,x,w,S,b){var M=m.exports.sbrk,A=x+3&-4,R=M(A*w),I=M(S.length),N=new Uint8Array(m.exports.memory.buffer);N.set(S,I);var P=y(R,x,w,I,S.length);if(P==0&&b&&b(R,A,w),_.set(N.subarray(R,R+x*w)),M(R-M(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(_){var x=_.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function p(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),_=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(_),w=u.length;w<m;++w)u[w]=f(x);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function v(m,y,_,x,w){for(var S=u[0],b=1;b<u.length;++b)u[b].pending<S.pending&&(S=u[b]);return new Promise(function(M,A){var R=new Uint8Array(_),I=++d;S.pending+=m,S.requests[I]={resolve:M,reject:A},S.object.postMessage({id:I,count:m,size:y,source:R,mode:x,filter:w},[R.buffer])})}function g(m){var y=m.data;self.ready.then(function(_){if(!y.id)return self.close();try{var x=new Uint8Array(y.count*y.size);c(_,_.exports[y.mode],x,y.count,y.size,y.source,_.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:y.id,count:y.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,y,_,x,w){c(r,r.exports.meshopt_decodeVertexBuffer,m,y,_,x,r.exports[l[w]])},decodeIndexBuffer:function(m,y,_,x){c(r,r.exports.meshopt_decodeIndexBuffer,m,y,_,x)},decodeIndexSequence:function(m,y,_,x){c(r,r.exports.meshopt_decodeIndexSequence,m,y,_,x)},decodeGltfBuffer:function(m,y,_,x,w,S){c(r,r.exports[h[w]],m,y,_,x,r.exports[l[S]])},decodeGltfBufferAsync:function(m,y,_,x,w){return u.length>0?v(m,y,_,h[x],l[w]):a.then(function(){var S=new Uint8Array(m*y);return c(r,r.exports[h[x]],S,m,y,_,r.exports[l[w]]),S})}}})();function _s(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function dm(){let t=document.createElement("canvas");t.width=1024,t.height=1024;let n=t.getContext("2d"),i=_s(7777);n.fillStyle="#1b1f2a",n.fillRect(0,0,1024,1024);let r=h=>(h+8.9)/17.8*1024;n.fillStyle="#252a38",n.fillRect(0,0,r(-7.4),1024),n.fillRect(r(7.4),0,1024-r(7.4),1024);let a=24;for(let h=0;h<1024;h+=64){let u=h/64%2===0;n.fillStyle=u?"#e52436":"#edf2fa",n.fillRect(r(-7.65),h,a,64),n.fillRect(r(7.35),h,a,64)}let o=[-5.55,-1.85,1.85,5.55];for(let h of o){for(let f of[-.74,.74]){let p=r(h+f),v=n.createLinearGradient(p-30,0,p+30,0);v.addColorStop(0,"rgba(6,8,14,0)"),v.addColorStop(.5,"rgba(5,7,12,0.52)"),v.addColorStop(1,"rgba(6,8,14,0)"),n.fillStyle=v,n.fillRect(p-30,0,60,1024)}let u=r(h),d=n.createLinearGradient(u-26,0,u+26,0);d.addColorStop(0,"rgba(90,120,170,0)"),d.addColorStop(.5,"rgba(115,145,200,0.12)"),d.addColorStop(1,"rgba(90,120,170,0)"),n.fillStyle=d,n.fillRect(u-26,0,52,1024)}for(let h=0;h<32e3;h++){let u=i()*1024,d=i()*1024,f=16+Math.floor(i()*44);n.fillStyle=`rgba(${f},${f+3},${f+10},0.22)`;let p=1+i()*1.9;n.fillRect(u,d,p,p)}for(let h=0;h<160;h++){let u=r(-7.2+i()*14.4),d=i()*1024,f=60+i()*160;n.fillStyle="rgba(140,180,255,0.065)",n.fillRect(u,d,2+i()*3,f)}n.fillStyle="#00e5ff",n.fillRect(r(-7.32)-4,0,8,1024),n.fillStyle="#f2f6ff",n.fillRect(r(7.32)-4,0,8,1024);let c=(h,u,d)=>{n.fillStyle=u;for(let f=0;f<2;f++){let p=f*512+42;n.fillRect(r(h)-d/2,p,d,1024/4-16)}};c(-3.7,"#eef4ff",8),c(0,"#ffd452",9),c(3.7,"#eef4ff",8);for(let h of[-7.32,-3.7,0,3.7,7.32])n.fillStyle=h===0?"#ffcf40":"#70f2ff",n.beginPath(),n.arc(r(h),1024*.25,4.5,0,Math.PI*2),n.arc(r(h),1024*.75,4.5,0,Math.PI*2),n.fill();let l=new wt(t);return l.wrapS=rn,l.wrapT=Ut,l.colorSpace=tt,l.anisotropy=8,l}function fm(){let t=document.createElement("canvas");t.width=512,t.height=512;let n=t.getContext("2d"),i=_s(4040);n.fillStyle="#000000",n.fillRect(0,0,512,512);let r=n.createLinearGradient(0,0,512*.34,0);r.addColorStop(0,"rgba(0, 225, 255, 0.42)"),r.addColorStop(.35,"rgba(0, 180, 255, 0.16)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=r,n.fillRect(0,0,512*.34,512);let a=n.createLinearGradient(512,0,512*.66,0);a.addColorStop(0,"rgba(255, 45, 165, 0.42)"),a.addColorStop(.35,"rgba(255, 45, 165, 0.16)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=a,n.fillRect(512*.66,0,512*.34,512);let o=["rgba(0,240,255,0.22)","rgba(255,45,170,0.18)","rgba(255,205,115,0.20)","rgba(130,170,255,0.18)"];for(let l=0;l<90;l++){let h=36+i()*440,u=i()*512,d=4+i()*14,f=45+i()*140,p=o[Math.floor(i()*o.length)],v=n.createLinearGradient(h,u,h,u+f);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.5,p),v.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=v,n.fillRect(h,u,d,f)}let c=new wt(t);return c.wrapS=rn,c.wrapT=Ut,c.colorSpace=tt,c}function pm(){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d"),i=_s(99);n.fillStyle="#707070",n.fillRect(0,0,256,256);for(let a=0;a<420;a++){let o=i()*256,c=i()*256,l=5+i()*18,h=i()>.42;n.fillStyle=h?"rgba(18,18,18,0.28)":"rgba(190,190,190,0.12)",n.beginPath(),n.ellipse(o,c,l*.55,l*1.6,0,0,Math.PI*2),n.fill()}let r=new wt(t);return r.wrapS=rn,r.wrapT=Ut,r}function mm(){let s=document.createElement("canvas");s.width=512,s.height=128;let e=s.getContext("2d");e.fillStyle="#2d3342",e.fillRect(0,0,512,128),e.strokeStyle="rgba(0,0,0,0.38)",e.lineWidth=4;for(let i=0;i<512;i+=128)e.beginPath(),e.moveTo(i,0),e.lineTo(i,128),e.stroke();e.save(),e.beginPath(),e.rect(0,18,512,24),e.clip(),e.fillStyle="#151924",e.fillRect(0,18,512,24),e.fillStyle="#ffc42e";for(let i=-64;i<576;i+=48)e.beginPath(),e.moveTo(i,42),e.lineTo(i+22,18),e.lineTo(i+40,18),e.lineTo(i+18,42),e.closePath(),e.fill();e.restore();let t=e.createLinearGradient(0,76,0,128);t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,0.65)"),e.fillStyle=t,e.fillRect(0,76,512,52);let n=new wt(s);return n.wrapS=Ut,n.wrapT=rn,n.colorSpace=tt,n}function pl(){let s=document.createElement("canvas");s.width=256,s.height=512;let e=s.getContext("2d"),t=e.createLinearGradient(0,512,0,0);t.addColorStop(0,"#071c36"),t.addColorStop(.6,"#0a3a68"),t.addColorStop(1,"#00c8ff"),e.fillStyle=t,e.fillRect(0,0,256,512),e.fillStyle="#00f2ff",e.fillRect(0,0,16,512),e.fillRect(240,0,16,512),e.strokeStyle="#ffffff",e.shadowColor="#00f0ff",e.shadowBlur=18,e.lineWidth=18,e.lineCap="round",e.lineJoin="round";for(let i=440;i>=90;i-=95)e.beginPath(),e.moveTo(46,i),e.lineTo(128,i-52),e.lineTo(210,i),e.stroke();let n=new wt(s);return n.colorSpace=tt,n}function ml(s=0,e=.48){let i=document.createElement("canvas");i.width=1024,i.height=1024;let r=i.getContext("2d"),a=document.createElement("canvas");a.width=1024,a.height=1024;let o=a.getContext("2d"),c=_s(4200+s*317),l=[["#0c1524","#16243a"],["#10151f","#1d2534"],["#0d1a22","#172e3a"],["#14131e","#242136"]],[h,u]=l[s%l.length],d=r.createLinearGradient(0,0,0,1024);d.addColorStop(0,u),d.addColorStop(.5,h),d.addColorStop(1,"#080c14"),r.fillStyle=d,r.fillRect(0,0,1024,1024),o.fillStyle="#000000",o.fillRect(0,0,1024,1024);let f=24,p=s%2===0?16:12,v=1024/f,g=1024/p,m=["#ffe3b3","#ffd494","#ffebb8","#f7d8a8"],y=["#d6ecff","#eef6ff","#c2e2ff","#e4f0ff"];for(let b=0;b<f;b++){let M=b*v,A=b===0||b===12;if(r.fillStyle="#0b0f18",r.fillRect(0,M,1024,v*.24),r.fillStyle="rgba(180, 210, 255, 0.14)",r.fillRect(0,M+v*.24,1024,2),A){r.fillStyle="#070a10",r.fillRect(0,M+v*.26,1024,v*.72),r.fillStyle="rgba(120, 155, 200, 0.08)";for(let P=8;P<1024;P+=16)r.fillRect(P,M+v*.32,6,v*.56);continue}let R=c()<e,I=c()<.62?m[Math.floor(c()*m.length)]:y[Math.floor(c()*y.length)],N=.55+c()*.42;for(let P=0;P<p;P++){P%3===0&&c()<.55&&(R=c()<e,I=c()<.62?m[Math.floor(c()*m.length)]:y[Math.floor(c()*y.length)],N=.48+c()*.48);let H=P*g+4,X=M+v*.28,G=g-8,ee=v*.66;if(R&&c()>.14){let O=r.createLinearGradient(0,X,0,X+ee);O.addColorStop(0,"#ffffff"),O.addColorStop(.28,I),O.addColorStop(1,"rgba(30, 38, 52, 0.72)"),r.globalAlpha=N,r.fillStyle=O,r.fillRect(H,X,G,ee);let Y=o.createLinearGradient(0,X,0,X+ee);Y.addColorStop(0,I),Y.addColorStop(.45,I),Y.addColorStop(1,"rgba(20, 24, 34, 0.25)"),o.globalAlpha=N*.92,o.fillStyle=Y,o.fillRect(H,X,G,ee),c()>.62&&(r.globalAlpha=.42,r.fillStyle="#090d16",r.fillRect(H,X,G,ee*(.25+c()*.35)),o.globalAlpha=.55,o.fillStyle="#000000",o.fillRect(H,X,G,ee*.28))}else{let O=r.createLinearGradient(H,X,H+G,X+ee);O.addColorStop(0,"rgba(70, 108, 156, 0.24)"),O.addColorStop(.5,"rgba(16, 26, 44, 0.85)"),O.addColorStop(1,"rgba(8, 12, 22, 0.96)"),r.globalAlpha=1,r.fillStyle=O,r.fillRect(H,X,G,ee)}}r.globalAlpha=1,o.globalAlpha=1}for(let b=0;b<=p;b++){let M=Math.round(b*g);r.fillStyle="#090d14",r.fillRect(M-3,0,6,1024),r.fillStyle="rgba(180, 210, 245, 0.22)",r.fillRect(M-1,0,2,1024),o.fillStyle="#000000",o.fillRect(M-3,0,6,1024)}let _=["#e6f4ff","#ffe2a8","#8ce8ff","#fff0d4"],x=_[s%_.length];r.fillStyle=x,r.fillRect(0,0,1024,6),o.fillStyle=x,o.fillRect(0,0,1024,6);let w=new wt(i);w.colorSpace=tt,w.wrapS=Ut,w.wrapT=Ut,w.anisotropy=8;let S=new wt(a);return S.colorSpace=tt,S.wrapS=Ut,S.wrapT=Ut,S.anisotropy=8,{map:w,emissiveMap:S}}function gl(s,e,t="#009e60"){let n=document.createElement("canvas");n.width=1024,n.height=256;let i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,1024,256),i.strokeStyle="#ffffff",i.lineWidth=12,i.strokeRect(10,10,1004,236),i.fillStyle="#094a96",i.fillRect(36,52,138,152),i.strokeStyle="#ffffff",i.lineWidth=6,i.strokeRect(36,52,138,152),i.fillStyle="#ffffff",i.font="bold 54px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("A9",105,112),i.font="bold 24px system-ui, sans-serif",i.fillText("APEX",105,166),i.textAlign="left",i.font="900 76px system-ui, sans-serif",i.fillStyle="#ffffff",i.fillText(s,206,108),i.font="600 36px system-ui, sans-serif",i.fillStyle="#d9f7e8",i.fillText(e,208,178),i.fillStyle="#ffe159";for(let a=0;a<2;a++){let o=870+a*76;i.beginPath(),i.moveTo(o,194),i.lineTo(o-22,150),i.lineTo(o-8,150),i.lineTo(o-8,72),i.lineTo(o+8,72),i.lineTo(o+8,150),i.lineTo(o+22,150),i.closePath(),i.fill()}let r=new wt(n);return r.colorSpace=tt,r}function bl(s=0){let e=[{bg:"#09041f",border:"#00f0ff",main:"APEX 9",sub:"SHOCKWAVE SERIES",c1:"#00f0ff",c2:"#ff2ba6"},{bg:"#1e0414",border:"#ff2b8a",main:"TOKYO",sub:"MIDNIGHT LEGENDS",c1:"#ff3696",c2:"#ffe16b"},{bg:"#051524",border:"#ff9500",main:"HYPER",sub:"400+ KM/H CLUB",c1:"#ffa51c",c2:"#ffffff"},{bg:"#0d0924",border:"#8c5bff",main:"NITRO-X",sub:"DOUBLE TAP BOOST",c1:"#6bf2ff",c2:"#b28bff"}],t=e[s%e.length],n=document.createElement("canvas");n.width=512,n.height=192;let i=n.getContext("2d");i.fillStyle=t.bg,i.fillRect(0,0,512,192),i.fillStyle="rgba(255,255,255,0.06)";for(let a=-100;a<620;a+=60)i.beginPath(),i.moveTo(a,192),i.lineTo(a+26,0),i.lineTo(a+42,0),i.lineTo(a+16,192),i.closePath(),i.fill();i.strokeStyle=t.border,i.lineWidth=10,i.strokeRect(8,8,496,176),i.textAlign="center",i.textBaseline="middle",i.shadowColor=t.c1,i.shadowBlur=22,i.fillStyle=t.c1,i.font="italic 900 84px system-ui, sans-serif",i.fillText(t.main,256,82),i.shadowColor=t.c2,i.shadowBlur=12,i.fillStyle=t.c2,i.font="700 30px system-ui, sans-serif",i.fillText(t.sub,256,146);let r=new wt(n);return r.colorSpace=tt,r}function ji(s="#ffffff",e="rgba(255,255,255,0.45)"){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);r.addColorStop(0,s),r.addColorStop(.28,e),r.addColorStop(.65,"rgba(255,255,255,0.08)"),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let a=new wt(n);return a.colorSpace=tt,a}function gm(){let t=document.createElement("canvas");t.width=128,t.height=256;let n=t.getContext("2d");n.clearRect(0,0,128,256);let i=n.createRadialGradient(128/2,256/2,8,128/2,256/2,256*.48);return i.addColorStop(0,"rgba(0,0,0,0.90)"),i.addColorStop(.55,"rgba(0,0,0,0.62)"),i.addColorStop(.84,"rgba(0,0,0,0.22)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.beginPath(),n.roundRect(8,12,112,232,34),n.fill(),new wt(t)}function bm(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=512/2,i=512/2,r=t.createRadialGradient(n,i,10,n,i,512/2);r.addColorStop(0,"#222a40"),r.addColorStop(.55,"#121726"),r.addColorStop(.82,"#0a0e19"),r.addColorStop(1,"#05070f"),t.fillStyle=r,t.fillRect(0,0,512,512),t.strokeStyle="rgba(130, 175, 255, 0.08)",t.lineWidth=1.5;for(let o=0;o<512;o+=32)t.beginPath(),t.moveTo(o,0),t.lineTo(o,512),t.stroke(),t.beginPath(),t.moveTo(0,o),t.lineTo(512,o),t.stroke();t.strokeStyle="rgba(0,240,255,0.28)",t.lineWidth=3,t.beginPath(),t.arc(n,i,152,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(255,48,162,0.24)",t.lineWidth=2,t.beginPath(),t.arc(n,i,192,0,Math.PI*2),t.stroke();let a=new wt(e);return a.colorSpace=tt,a}function xm(s,e){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d"),a=r.createLinearGradient(0,0,0,512);a.addColorStop(0,e.envTop),a.addColorStop(.44,e.envMid),a.addColorStop(.495,"#ffffff"),a.addColorStop(.53,e.neonA||"#00f0ff"),a.addColorStop(.62,e.envMid),a.addColorStop(1,e.envBottom),r.fillStyle=a,r.fillRect(0,0,1024,512);let o=[{x:50,y:44,rw:290,rh:30,col:"#ffffff"},{x:390,y:36,rw:340,rh:34,col:"#fff5e6"},{x:770,y:52,rw:220,rh:28,col:"#d8f4ff"},{x:30,y:176,rw:220,rh:24,col:e.neonA||"#00f0ff"},{x:490,y:188,rw:260,rh:28,col:e.neonB||"#ff2ba6"},{x:820,y:168,rw:180,rh:24,col:"#ffc65c"}];for(let u of o)r.fillStyle=u.col,r.shadowColor=u.col,r.shadowBlur=28,r.fillRect(u.x,u.y,u.rw,u.rh);r.shadowBlur=0;let c=new wt(i);c.mapping=ms,c.colorSpace=tt;let l=new br(s);l.compileEquirectangularShader();let h=l.fromEquirectangular(c);return c.dispose(),l.dispose(),h.texture}function Qu(){let e=_s(8123),t=document.createElement("canvas");t.width=1024,t.height=1024;let n=t.getContext("2d");n.fillStyle="#11151f",n.fillRect(0,0,1024,1024),n.fillStyle="#1b202d",n.fillRect(0,0,28,1024),n.fillRect(996,0,28,1024);for(let f of[145,385,639,879])for(let p of[-42,42]){let v=n.createLinearGradient(f+p-28,0,f+p+28,0);v.addColorStop(0,"rgba(5,7,12,0)"),v.addColorStop(.5,"rgba(4,6,10,0.62)"),v.addColorStop(1,"rgba(5,7,12,0)"),n.fillStyle=v,n.fillRect(f+p-28,0,56,1024)}for(let f=0;f<36e3;f++){let p=e()*1024,v=e()*1024,g=14+Math.floor(e()*34);n.fillStyle=`rgba(${g},${g+2},${g+7},0.28)`,n.fillRect(p,v,2,2)}n.fillStyle="rgba(6, 8, 12, 0.55)";for(let f=120;f<1024;f+=256)n.fillRect(28,f,968,3);n.fillStyle="rgba(232, 242, 255, 0.85)",n.fillRect(32,0,8,1024),n.fillRect(984,0,8,1024),n.fillStyle="#ffbe2e",n.fillRect(1024/2-11,0,8,1024),n.fillRect(1024/2+3,0,8,1024),n.fillStyle="rgba(238, 246, 255, 0.86)";for(let f=32;f<1024;f+=170)n.fillRect(262,f,8,86),n.fillRect(754,f,8,86);n.fillStyle="#6cf4ff";for(let f=128;f<1024;f+=256)n.beginPath(),n.arc(266,f,5,0,Math.PI*2),n.arc(758,f,5,0,Math.PI*2),n.fill();n.fillStyle="#ffd046";for(let f=64;f<1024;f+=256)n.beginPath(),n.arc(1024/2,f,5,0,Math.PI*2),n.fill();let i=document.createElement("canvas");i.width=512,i.height=512;let r=i.getContext("2d");r.fillStyle="#b4b4b4",r.fillRect(0,0,512,512);for(let f=0;f<42;f++){let p=20+e()*472,v=e()*512,g=22+e()*68,m=34+e()*95,y=r.createRadialGradient(p,v,4,p,v,Math.max(g,m));y.addColorStop(0,"rgba(18, 18, 18, 0.92)"),y.addColorStop(.55,"rgba(42, 42, 42, 0.65)"),y.addColorStop(1,"rgba(180, 180, 180, 0)"),r.fillStyle=y,r.save(),r.translate(p,v),r.scale(g/Math.max(g,m),m/Math.max(g,m)),r.beginPath(),r.arc(0,0,Math.max(g,m),0,Math.PI*2),r.fill(),r.restore()}let a=document.createElement("canvas");a.width=512,a.height=512;let o=a.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,512,512);let c=o.createLinearGradient(0,0,120,0);c.addColorStop(0,"rgba(0, 220, 255, 0.22)"),c.addColorStop(1,"rgba(0, 0, 0, 0)"),o.fillStyle=c,o.fillRect(0,0,120,512);let l=o.createLinearGradient(512,0,392,0);l.addColorStop(0,"rgba(255, 55, 165, 0.22)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),o.fillStyle=l,o.fillRect(392,0,120,512);let h=new wt(t);h.wrapS=h.wrapT=Ut,h.colorSpace=tt,h.anisotropy=8;let u=new wt(i);u.wrapS=u.wrapT=Ut,u.anisotropy=4;let d=new wt(a);return d.wrapS=d.wrapT=Ut,d.colorSpace=tt,{map:h,roughnessMap:u,emissiveMap:d}}function _m(){let e=_s(5512),t=document.createElement("canvas");t.width=1024,t.height=1024;let n=t.getContext("2d");n.fillStyle="#121622",n.fillRect(0,0,1024,1024);for(let r=0;r<18e3;r++){let a=14+Math.floor(e()*28);n.fillStyle=`rgba(${a},${a+2},${a+7},0.25)`,n.fillRect(e()*1024,e()*1024,2,2)}n.fillStyle="rgba(235, 242, 255, 0.82)",n.fillRect(150,20,724,14),n.fillRect(150,990,724,14),n.fillRect(20,150,14,724),n.fillRect(990,150,14,724);for(let r=175;r<829;r+=52)n.fillRect(r,52,28,92),n.fillRect(r,880,28,92),n.fillRect(52,r,92,28),n.fillRect(880,r,92,28);n.strokeStyle="rgba(255, 195, 55, 0.24)",n.lineWidth=6,n.strokeRect(320,320,384,384),n.fillStyle="#1f2533",n.beginPath(),n.arc(1024/2+54,1024/2-42,18,0,Math.PI*2),n.fill();let i=new wt(t);return i.colorSpace=tt,i.anisotropy=8,i}function ym(){let t=_s(3199),n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d"),r=document.createElement("canvas");r.width=1024,r.height=512;let a=r.getContext("2d");i.fillStyle="#121622",i.fillRect(0,0,1024,512),a.fillStyle="#000000",a.fillRect(0,0,1024,512);let o=[{label:"APEX TUNING",sub:"TURBO \xB7 ECU",col:"#00f0ff",warm:"#d8f6ff"},{label:"SHIBUYA DRIFT",sub:"24H GARAGE",col:"#ff2ba6",warm:"#ffe0f2"},{label:"TOKYO RAMEN",sub:"MIDNIGHT BAR",col:"#ffae24",warm:"#fff0c8"},{label:"NITRO LABS",sub:"CUSTOM PARTS",col:"#38ef7d",warm:"#dcffea"}],c=1024/o.length;o.forEach((u,d)=>{let f=d*c;i.fillStyle="#1b2232",i.fillRect(f,0,14,512),i.fillRect(f+c-14,0,14,512);let p=i.createLinearGradient(0,210,0,465);p.addColorStop(0,u.warm),p.addColorStop(.55,"rgba(40, 52, 78, 0.92)"),p.addColorStop(1,"#101624"),i.fillStyle=p,i.fillRect(f+22,210,c-44,255);let v=a.createLinearGradient(0,210,0,465);v.addColorStop(0,u.warm),v.addColorStop(.5,"rgba(65, 78, 110, 0.45)"),v.addColorStop(1,"#000000"),a.fillStyle=v,a.fillRect(f+22,210,c-44,255),i.fillStyle="#111622",a.fillStyle="#000000";for(let g=1;g<=3;g++){let m=f+22+(c-44)*g/4;i.fillRect(m-2,210,4,255),a.fillRect(m-2,210,4,255)}i.fillStyle="#0a0e1a",i.fillRect(f+18,62,c-36,118),i.strokeStyle=u.col,i.lineWidth=6,i.strokeRect(f+21,65,c-42,112),a.strokeStyle=u.col,a.lineWidth=7,a.strokeRect(f+21,65,c-42,112),i.fillStyle=u.col,i.font="900 28px sans-serif",i.textAlign="center",i.fillText(u.label,f+c/2,118),i.fillStyle="#ffffff",i.font="800 16px sans-serif",i.fillText(u.sub,f+c/2,152),a.fillStyle=u.col,a.font="900 28px sans-serif",a.textAlign="center",a.fillText(u.label,f+c/2,118),a.fillStyle="#dce8ff",a.font="800 16px sans-serif",a.fillText(u.sub,f+c/2,152),i.fillStyle=t()>.5?"#00f0ff":"#ff2ba6",i.fillRect(f+14,18,c-28,7),a.fillStyle=i.fillStyle,a.fillRect(f+14,18,c-28,7)});let l=new wt(n);l.wrapS=l.wrapT=Ut,l.colorSpace=tt,l.anisotropy=8;let h=new wt(r);return h.wrapS=h.wrapT=Ut,h.colorSpace=tt,{map:l,emissiveMap:h}}var _l=null,nd=null,Ya=null,Mm=null,id=null,Sm=null,wm=null,xl=null,ed=new Map,Xa=new Map;function ys(){if(_l)return;_l=gm(),nd=ji("#ffffff","rgba(215,240,255,0.68)"),Ya=ji("#ff2436","rgba(255,16,38,0.62)"),Mm=ji("#ffb020","rgba(255,140,0,0.52)"),id=ji("#8cf5ff","rgba(0,188,255,0.72)"),Sm=ji("#ff92ff","rgba(220,25,255,0.78)");let s=document.createElement("canvas");s.width=256,s.height=512;let e=s.getContext("2d");e.clearRect(0,0,256,512),e.save(),e.translate(128,256),e.scale(1,2);let t=e.createRadialGradient(0,0,22,0,0,118);t.addColorStop(0,"rgba(255,255,255,0.92)"),t.addColorStop(.42,"rgba(255,255,255,0.52)"),t.addColorStop(.75,"rgba(255,255,255,0.14)"),t.addColorStop(1,"rgba(255,255,255,0.0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,120,0,Math.PI*2),e.fill(),e.restore(),wm=new wt(s)}function Tm(){if(xl)return xl;let s=new fl;s.setDecoderPath("./draco/");let e=new hl;return e.setDRACOLoader(s),e.setMeshoptDecoder(um),xl=e,xl}function vr(){return ys(),{white:nd,red:Ya,amber:Mm,blue:id,purple:Sm,shadow:_l}}function yl(s,e,t,n,i,r,a,o,c=.85){let l=new bn({map:e,color:t,transparent:!0,opacity:c,blending:Vt,depthWrite:!1}),h=new vn(l);return h.position.set(n,i,r),h.scale.set(a,o,1),s.add(h),h}function Bv(s,e,t,n){let i=new Ue({map:n,color:"#dcf2ff",transparent:!0,opacity:.24,blending:Vt,depthWrite:!1}),r=new xt(1.85,10.2);r.rotateX(-Math.PI/2);for(let a of[-1,1]){let o=new re(r,i);o.position.set(a*e*.68,.035,t-5.1),s.add(o)}}function Em(s,e){ys();let t=[],n=new Nn(.115,1.55,10,1,!0);n.rotateX(Math.PI/2);let i=new Nn(.062,1.02,8,1,!0);i.rotateX(Math.PI/2);let r=new Ue({color:"#19baff",transparent:!0,opacity:.88,blending:Vt,depthWrite:!1,side:At}),a=new Ue({color:"#eefcff",transparent:!0,opacity:.96,blending:Vt,depthWrite:!1,side:At});for(let[o,c,l,h=1]of e){let u=new Ze;u.position.set(o,c,l);let d=new re(n,r);d.position.z=.74*h,d.scale.set(h,h,h);let f=new re(i,a);f.position.z=.48*h,f.scale.set(h,h,h);let p=yl(u,id,"#39d2ff",0,0,.16,.85*h,.85*h,.92);u.add(d,f),u.visible=!1,s.add(u),t.push({group:u,outer:d,inner:f,glow:p,outerMat:r,innerMat:a})}return t}function Rm(s,e,t,n){ys();let i=new Ue({map:wm,color:n||"#00f0ff",transparent:!0,opacity:n?.65:0,blending:Vt,depthWrite:!1}),r=new re(new xt(e*1.46,t*1.24),i);return r.rotation.x=-Math.PI/2,r.position.y=.025,r.visible=!!n,s.add(r),r}function sd(s,e,t){ys();let n=new Ue({map:_l,transparent:!0,opacity:.9,depthWrite:!1}),i=new re(new xt(e*1.3,t*1.16),n);return i.rotation.x=-Math.PI/2,i.position.y=.015,s.add(i),i}function td(s,e,t=[]){if(!s||!e||!e.length)return!1;for(let n of t)if(s.includes(n))return!1;for(let n of e){let i=n.toLowerCase();if(s===i||s.includes(i))return!0}return!1}function Hv(s){switch(s){case"gold":return{color:"#d8aa45",metalness:.92,roughness:.2};case"black":return{color:"#222630",metalness:.72,roughness:.26};case"white":return{color:"#eef2f7",metalness:.24,roughness:.22};case"chrome":return{color:"#edf4fc",metalness:.98,roughness:.06};default:return null}}async function Gv(s){if(ed.has(s))return ed.get(s);if(Xa.has(s))return Xa.get(s);let e=Tm().loadAsync(s).then(t=>(ed.set(s,t.scene),Xa.delete(s),t.scene)).catch(t=>{throw Xa.delete(s),t});return Xa.set(s,e),e}async function rd(s,e={}){ys();let t=jt.find(O=>O.id===s)||jt[0],n=e.paintHex||Ts.find(O=>O.id===t.defaultPaint)?.hex||"stock",i=e.rimStyle||t.defaultRim||"stock",r=e.glowHex!==void 0?e.glowHex:null,o=(await Gv(t.modelUrl)).clone(!0),c=[],l=[],h=new Map,u=new Set,d=[],f=["carpaint_black","bodyblack","matte_black","trim","interior","carbon","glass","window","tire","tyre","rubber","brake","caliper"];o.traverse(O=>{if(!O.isMesh)return;let Y=(O.name||"").toLowerCase(),z=Y.includes("shadow_plane")||Y==="floor"||Y==="carshadow"||Y==="backdrop",Z=ae=>{if(!ae)return ae;if(h.has(ae))return h.get(ae);let D=ae.clone();h.set(ae,D);let K=(D.name||"").toLowerCase();if(u.add(D.name||"(unnamed)"),(K==="carshadow"||K==="floor"||K==="back"||K==="backdrop"||K.includes("ground_shadow")||K.includes("studio_bg")||t.id==="lamborghini"&&(Y==="object_12"||K==="material.003"))&&(z=!0),"envMapIntensity"in D&&(D.envMapIntensity=Math.max(D.envMapIntensity||1,1.45)),"transmission"in D&&D.transmission>0&&(D.transmission=0,D.transparent=!0,D.opacity=Math.min(D.opacity??1,.44),D.roughness=Math.min(D.roughness??.1,.06),D.metalness=Math.max(D.metalness??.15,.22),D.envMapIntensity=Math.max(D.envMapIntensity||1.4,2),D.depthWrite=!1),K==="glass_gray"||K==="glasses"||K==="engine_glass"?(D.color.set("#142034"),D.transparent=!0,D.opacity=K==="engine_glass"?.36:.44,D.metalness=.25,D.roughness=.05,D.envMapIntensity=2,D.depthWrite=!1):K==="projector_glass"||K.includes("head_lights_glasses")?(D.color.set("#e8f4ff"),D.transparent=!0,D.opacity=.32,D.metalness=.15,D.roughness=.04,D.depthWrite=!1):t.id==="ferrari_laferrari"&&(K.includes("tail_lights")||K.includes("break_lights")||K==="red_light")?"emissive"in D&&(D.emissive=new Ne("#ff1820"),D.emissiveIntensity=1.65):t.id==="ferrari_laferrari"&&(K.includes("front_headlights")||K==="run_lights")&&"emissive"in D&&(D.emissive=new Ne("#e8f5ff"),D.emissiveIntensity=1.85),td(K,t.paintMatchers,t.paintExcludes||f)){"clearcoat"in D&&(D.clearcoat=Math.max(D.clearcoat||0,.95),D.clearcoatRoughness=Math.min(D.clearcoatRoughness??.1,.08));let de={mat:D,origColor:D.color?D.color.clone():new Ne("#ffffff"),origMetalness:D.metalness??.6,origRoughness:D.roughness??.2,liveryUniform:null};if(t.livery==="2f2f_r34"){de.origColor=new Ne("#d2dae6"),de.origMetalness=.86,de.origRoughness=.15,D.color.copy(de.origColor),D.metalness=de.origMetalness,D.roughness=de.origRoughness;let ve={value:1};de.liveryUniform=ve,D.onBeforeCompile=ce=>{ce.uniforms.uLiveryMix=ve,ce.vertexShader=ce.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aCarPos;
varying vec3 vCarPos;
varying vec3 vCarNorm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCarPos = aCarPos;
vCarNorm = normalize(normal);`),ce.fragmentShader=ce.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLiveryMix;
varying vec3 vCarPos;
varying vec3 vCarNorm;`).replace("#include <color_fragment>",`#include <color_fragment>
                if (uLiveryMix > 0.01) {
                  float ax = abs(vCarPos.x);
                  float cy = vCarPos.y;
                  float cz = vCarPos.z; // -Z front, +Z rear
                  // 1. Twin Royal Blue racing stripes over hood, roof, trunk & nose
                  float topInner = smoothstep(0.042, 0.052, ax);
                  float topOuter = 1.0 - smoothstep(0.255, 0.268, ax);
                  float topMask = topInner * topOuter * smoothstep(0.32, 0.44, cy);
                  // 2. Iconic 2F2F Dual Horizontal Side Stripes along doors & fenders
                  float sideFace = smoothstep(0.60, 0.72, ax);
                  float sLow  = smoothstep(0.23, 0.25, cy) * (1.0 - smoothstep(0.37, 0.39, cy));
                  float sHigh = smoothstep(0.45, 0.47, cy) * (1.0 - smoothstep(0.56, 0.58, cy));
                  float bodySpan = smoothstep(-2.05, -1.90, cz) * (1.0 - smoothstep(1.98, 2.12, cz));
                  // 3. Signature stepped 2F2F rear-quarter graphic blocks (z > 0.95)
                  float rearZone = smoothstep(0.88, 0.98, cz) * (1.0 - smoothstep(1.95, 2.05, cz));
                  float stepBlock1 = smoothstep(0.36, 0.38, cy) * (1.0 - smoothstep(0.65, 0.67, cy)) * smoothstep(1.12, 1.18, cz) * (1.0 - smoothstep(1.42, 1.48, cz));
                  float stepBlock2 = smoothstep(0.42, 0.44, cy) * (1.0 - smoothstep(0.74, 0.76, cy)) * smoothstep(1.52, 1.58, cz) * (1.0 - smoothstep(1.86, 1.92, cz));
                  // 4. Lower front bumper blue chin stripe
                  float frontAccent = smoothstep(0.16, 0.20, cy) * (1.0 - smoothstep(0.31, 0.34, cy)) * (1.0 - smoothstep(-2.05, -1.90, cz));
                  float blueMask = clamp(topMask + sideFace * ((sLow + sHigh) * bodySpan + (stepBlock1 + stepBlock2) * rearZone) + frontAccent * 0.85, 0.0, 1.0);
                  vec3 silverBase = vec3(0.76, 0.80, 0.86);
                  vec3 royalBlue  = vec3(0.01, 0.14, 0.82);
                  vec3 f2fCol = mix(silverBase, royalBlue, blueMask);
                  diffuseColor.rgb = mix(diffuseColor.rgb, f2fCol, uLiveryMix);
                }`)},D.customProgramCacheKey=()=>"livery_2f2f_r34_v1"}c.push(de)}return td(K,t.rimMatchers,["tire","tyre","rubber","glass","body","paint","brake","disc","caliper","exaust","exhaust","details"])&&l.push({mat:D,origColor:D.color?D.color.clone():new Ne("#cccccc"),origMetalness:D.metalness??.85,origRoughness:D.roughness??.22}),D};Array.isArray(O.material)?O.material=O.material.map(Z):O.material=Z(O.material),z&&d.push(O)});for(let O of d)O.parent&&O.parent.remove(O);let p=new Ze;o.rotation.y=t.rotY||0,p.add(o),p.updateMatrixWorld(!0);let v=new Qt().setFromObject(p),g=new L;v.getSize(g);let m=Math.max(g.x,g.z,.001),y=(t.targetLength||4.64)/m;p.scale.setScalar(y),p.updateMatrixWorld(!0);let _=new Qt().setFromObject(p),x=new L,w=new L;if(_.getCenter(x),_.getSize(w),p.position.set(-x.x,-_.min.y,-x.z),p.updateMatrixWorld(!0),t.livery){let O=new L;o.traverse(Y=>{if(!Y.isMesh||!Y.geometry?.attributes?.position)return;let z=Y.geometry.clone();Y.geometry=z;let Z=z.attributes.position,ae=new Float32Array(Z.count*3);for(let D=0;D<Z.count;D++)O.fromBufferAttribute(Z,D).applyMatrix4(Y.matrixWorld),ae[D*3+0]=O.x,ae[D*3+1]=O.y,ae[D*3+2]=O.z;z.setAttribute("aCarPos",new Mt(ae,3))})}let S=[],b=new Set;o.traverse(O=>{let Y=(O.name||"").toLowerCase();if(!td(Y,t.wheelMatchers,["steer","steering","caliper","arch","well","fender"]))return;let z=O.parent;for(;z;){if(b.has(z))return;z=z.parent}let Z=new Qt().setFromObject(O);if(Z.isEmpty())return;let ae=new L,D=new L;if(Z.getSize(ae),Z.getCenter(D),ae.y<.42||ae.y>.95||Z.min.y>.18)return;let K=new L;O.getWorldPosition(K),K.distanceTo(D)<.18&&(b.add(O),S.push({node:O,radius:Math.max(.28,ae.y*.5)}))});let M=new Ze,A=new Ze;A.add(p),M.add(A);let R=Math.max(.85,Math.min(1.15,w.x*.5)),I=Math.max(2.1,Math.min(2.55,w.z*.5)),N=sd(M,w.x||t.width,w.z||t.length),P=Rm(M,w.x||t.width,w.z||t.length,r);Bv(A,R,-I,nd);let B=t.exhausts||[[-.36,.34,I-.02,1],[.36,.34,I-.02,1]],H=Em(A,B),X=t.tailPos||[[-.62,.72,I],[.62,.72,I]],G=X.map(([O,Y,z])=>yl(A,Ya,"#ff1828",O,Y,z+.06,.75,.34,.38)),ee={spec:t,root:M,bodyTilt:A,paintMats:c,rimMats:l,allMaterialNames:Array.from(u),wheels:S,exhaustFlames:H,tailPos:X,shadow:N,underglow:P,setPaint(O){let Y=!O||O==="stock",z=Ts.find(Z=>Z.hex.toLowerCase()===String(O).toLowerCase());for(let Z of c)Z.liveryUniform&&(Z.liveryUniform.value=Y?1:0),Y?(Z.mat.color.copy(Z.origColor),"metalness"in Z.mat&&(Z.mat.metalness=Z.origMetalness),"roughness"in Z.mat&&(Z.mat.roughness=Z.origRoughness)):(Z.mat.color.set(O),"metalness"in Z.mat&&(Z.mat.metalness=z?z.metalness:.72),"roughness"in Z.mat&&(Z.mat.roughness=z?z.roughness:.16))},setRim(O){let Y=Hv(O);for(let z of l)Y?(z.mat.color.set(Y.color),"metalness"in z.mat&&(z.mat.metalness=Y.metalness),"roughness"in z.mat&&(z.mat.roughness=Y.roughness)):(z.mat.color.copy(z.origColor),"metalness"in z.mat&&(z.mat.metalness=z.origMetalness),"roughness"in z.mat&&(z.mat.roughness=z.origRoughness))},setUnderglow(O){O?(P.material.color.set(O),P.material.opacity=.65,P.visible=!0):P.visible=!1},setNitro(O,Y){let z=O>0,Z=O===2;for(let ae of H)if(ae.group.visible=z,z){ae.outerMat.color.set(Z?"#d424ff":"#19baff"),ae.innerMat.color.set(Z?"#ffe8ff":"#eefcff"),ae.glow.material.color.set(Z?"#e84aff":"#39d2ff");let D=.9+Math.sin(Y*58+ae.group.position.x*10)*.3+Math.random()*.16,K=Z?1.55:1.05;ae.outer.scale.set(K*(.95+Math.random()*.15),K*(.95+Math.random()*.15),D*K*1.25),ae.inner.scale.set(K*.9,K*.9,D*K),ae.glow.material.opacity=.78+Math.random()*.22}},spinWheels(O){for(let Y of S)Y.node.rotation.x-=O/Y.radius},setBraking(O){for(let Y of G)Y.material.opacity=O?.96:.34,Y.scale.set(O?1.15:.75,O?.5:.34,1)}};return ee.setPaint(n),ee.setRim(i),ee}async function Am(s,e=jt[0],t=null){ys();let n=URL.createObjectURL(s);try{let r=(await Tm().loadAsync(n)).scene,a=new Qt().setFromObject(r),o=new L;a.getSize(o);let c=Math.max(o.x,o.z,.001);r.scale.setScalar(4.65/c),o.x>o.z&&(r.rotation.y=Math.PI/2);let l=new Qt().setFromObject(r),h=new L;l.getCenter(h),r.position.x-=h.x,r.position.z-=h.z,r.position.y-=l.min.y;let u=new Ze,d=new Ze;d.add(r),u.add(d);let f=sd(u,e.width,e.length),p=Rm(u,e.width,e.length,t),v=Em(d,[[-.36,.34,2.28,1],[.36,.34,2.28,1]]);return{spec:{...e,name:s.name.replace(/\.glb$|\.gltf$/i,"").slice(0,16).toUpperCase()},root:u,bodyTilt:d,wheels:[],exhaustFlames:v,tailPos:[[-.6,.72,2.28],[.6,.72,2.28]],shadow:f,underglow:p,isCustomGLB:!0,setPaint(){},setRim(){},setUnderglow(g){g?(p.material.color.set(g),p.material.opacity=.65,p.visible=!0):p.visible=!1},setNitro(g,m){let y=g>0,_=g===2;for(let x of v)if(x.group.visible=y,y){x.outerMat.color.set(_?"#d424ff":"#19baff");let w=.9+Math.sin(m*52)*.25;x.outer.scale.set(_?1.5:1,_?1.5:1,w*(_?1.6:1.15))}},spinWheels(){},setBraking(){}}}finally{URL.revokeObjectURL(n)}}function zv(s,e,t,n,i){let r=i*i,a=r*i;return .5*(2*e+(-s+t)*i+(2*s-5*e+4*t-n)*r+(-s+3*e-3*t+n)*a)}function Vv(s,e=2){if(e<=1||s.length<3)return s;let t=["z","wBot","yBot","wLow","yLow","wMid","yMid","wBelt","yBelt","wTop","yTop","yCrown"],n=s.map(a=>({z:a.z,wBot:a.wBot,yBot:a.yBot,wLow:a.wLow??a.wBot+(a.wMid-a.wBot)*.65,yLow:a.yLow??a.yBot+(a.yMid-a.yBot)*.44,wMid:a.wMid,yMid:a.yMid,wBelt:a.wBelt,yBelt:a.yBelt,wTop:a.wTop??a.wBelt*.8,yTop:a.yTop??a.yBelt+.03,yCrown:a.yCrown??(a.yTop??a.yBelt+.03)+.025})),i=[],r=n.length;for(let a=0;a<r-1;a++){let o=n[Math.max(0,a-1)],c=n[a],l=n[a+1],h=n[Math.min(r-1,a+2)];for(let u=0;u<e;u++){let d=u/e,f={};for(let p of t)f[p]=zv(o[p],c[p],l[p],h[p],d);i.push(f)}}return i.push(n[r-1]),i}function vm(s,e,t=2,n=!0){let i=Vv(s,t);if(n&&i.length>=2){let _=i[0],x=(_.yBot+_.yCrown)*.5;i.unshift({z:_.z-.06,wBot:_.wBot*.72,yBot:_.yBot+.04,wLow:_.wLow*.76,yLow:_.yLow+.02,wMid:_.wMid*.78,yMid:_.yMid,wBelt:_.wBelt*.74,yBelt:_.yBelt-.02,wTop:_.wTop*.68,yTop:_.yTop-.03,yCrown:Math.max(x,_.yCrown-.04)});let w=i[i.length-1],S=(w.yBot+w.yCrown)*.5;i.push({z:w.z+.055,wBot:w.wBot*.78,yBot:w.yBot+.03,wLow:w.wLow*.82,yLow:w.yLow+.015,wMid:w.wMid*.84,yMid:w.yMid,wBelt:w.wBelt*.8,yBelt:w.yBelt-.015,wTop:w.wTop*.74,yTop:w.yTop-.02,yCrown:Math.max(S,w.yCrown-.03)})}let r=_=>{let x=[[0,_.yBot],[_.wBot*.55,_.yBot],[_.wBot,_.yBot+.012],[_.wLow,_.yLow],[_.wMid,_.yMid],[(_.wMid+_.wBelt)*.515,(_.yMid+_.yBelt)*.52],[_.wBelt,_.yBelt],[_.wTop,_.yTop],[_.wTop*.48,(_.yTop+_.yCrown)*.505],[0,_.yCrown]],w=x.slice();for(let S=x.length-2;S>=1;S--)w.push([-x[S][0],x[S][1]]);return w},a=18,o=[],c=[],l=[],h=i[0].z,u=Math.max(.001,i[i.length-1].z-h);for(let _=0;_<i.length;_++){let x=i[_],w=r(x),S=(x.z-h)/u;for(let b=0;b<a;b++)o.push(w[b][0],w[b][1],x.z),c.push(b/a,S)}for(let _=0;_<i.length-1;_++){let x=_*a,w=(_+1)*a;for(let S=0;S<a;S++){let b=(S+1)%a;l.push(x+S,w+b,w+S),l.push(x+S,x+b,w+b)}}let d=i[0],f=o.length/3;o.push(0,(d.yBot+d.yCrown)*.5,d.z-.01),c.push(.5,0);for(let _=0;_<a;_++)l.push(f,(_+1)%a,_);let p=i.length-1,v=i[p],g=p*a,m=o.length/3;o.push(0,(v.yBot+v.yCrown)*.5,v.z+.01),c.push(.5,1);for(let _=0;_<a;_++)l.push(m,g+_,g+(_+1)%a);let y=new Rt;return y.setAttribute("position",new gt(o,3)),y.setAttribute("uv",new gt(c,2)),y.setIndex(l),y.computeVertexNormals(),new re(y,e)}function qa(s,e,t,n,i=0,r=0,a=0){let o=new re(new st(s,e,t),n);return o.position.set(i,r,a),o}function vl(s,e){ys();let t=new Ze,n=new He({color:e,metalness:.56,roughness:.26,envMapIntensity:1.25}),i=new He({color:"#0a1426",metalness:.9,roughness:.08,envMapIntensity:1.6}),r=new He({color:"#14171e",roughness:.62}),a=new He({color:"#b4c0d0",metalness:.85,roughness:.24}),o=new Ue({color:"#eef3f8"}),c=new Ue({color:"#ff1b2c"}),l=new Ue({color:"#fff8de"}),h=new Ue({color:"#2b1e00"}),u=new Ue({color:"#2b1e00"}),d=s.width*.5,f=s.length*.5,p=s.height,v=s.id==="bus"?.46:.33,g=s.id==="bus"?p*.58:s.id==="van"?p*.54:p*.56,m=[{z:-f*.96,wBot:d*.82,yBot:.18,wMid:d*.94,yMid:g*.66,wBelt:d*.88,yBelt:g*.86,wTop:d*.74,yTop:g*.9,yCrown:g*.91},{z:-f*.62,wBot:d*.88,yBot:.19,wMid:d*1,yMid:g*.72,wBelt:d*.96,yBelt:g*.98,wTop:d*.82,yTop:g*1,yCrown:g*1.01},{z:0,wBot:d*.9,yBot:.17,wMid:d*.98,yMid:g*.72,wBelt:d*.96,yBelt:g*1,wTop:d*.84,yTop:g*1.02,yCrown:g*1.02},{z:f*.62,wBot:d*.88,yBot:.19,wMid:d*1,yMid:g*.74,wBelt:d*.96,yBelt:g*1.02,wTop:d*.82,yTop:g*1.04,yCrown:g*1.04},{z:f*.96,wBot:d*.82,yBot:.21,wMid:d*.94,yMid:g*.7,wBelt:d*.88,yBelt:g*.96,wTop:d*.76,yTop:g*.99,yCrown:g*.99}];t.add(vm(m,n,2,!0));let y=s.id==="bus"?-f*.92:s.id==="van"?-f*.78:-f*.42,_=s.id==="bus"?f*.92:s.id==="van"?f*.86:s.id==="suv"||s.id==="hatch"?f*.78:f*.58,x=y+(_-y)*(s.id==="bus"?.08:.28),w=_-(_-y)*(s.id==="bus"||s.id==="van"||s.id==="suv"?.1:.26),S=[{z:y,wBot:d*.84,yBot:g*.98,wMid:d*.8,yMid:g*1.02,wBelt:d*.74,yBelt:g*1.04,wTop:d*.66,yTop:g*1.05,yCrown:g*1.05},{z:x,wBot:d*.86,yBot:g*.99,wMid:d*.8,yMid:(g+p)*.52,wBelt:d*.72,yBelt:p*.96,wTop:d*.64,yTop:p*.99,yCrown:p*1.01},{z:w,wBot:d*.86,yBot:g*1.01,wMid:d*.8,yMid:(g+p)*.52,wBelt:d*.72,yBelt:p*.96,wTop:d*.64,yTop:p*.99,yCrown:p*1.01},{z:_,wBot:d*.82,yBot:g*1,wMid:d*.76,yMid:g*1.04,wBelt:d*.7,yBelt:g*1.06,wTop:d*.62,yTop:g*1.07,yCrown:g*1.07}];t.add(vm(S,i,2,!1));let b=Math.max(.5,w-x);t.add(qa(d*1.24,.045,b,n,0,p*.995,(x+w)*.5));let M=new Ft(v,v,.25,12).rotateZ(Math.PI/2),A=new Ft(v*.62,v*.62,.27,10).rotateZ(Math.PI/2),R=-f*.62,I=f*.62;for(let[P,B]of[[-d*.92,R],[d*.92,R],[-d*.92,I],[d*.92,I]]){let H=new re(M,r);H.position.set(P,v,B);let X=new re(A,a);X.position.set(P,v,B),t.add(H,X)}let N=s.id==="bus"?.98:g*.82;for(let P of[-1,1])t.add(qa(d*.52,.095,.05,c,P*d*.6,N,f+.02)),t.add(qa(d*.44,.085,.05,l,P*d*.6,N,-f-.02)),t.add(qa(.13,.095,.06,P<0?h:u,P*d*.84,N,f+.025));return t.add(qa(.36,.14,.03,o,0,N-.12,f+.02)),yl(t,Ya,"#ff2030",-d*.6,N,f+.08,.78,.42,.78),yl(t,Ya,"#ff2030",d*.6,N,f+.08,.78,.42,.78),sd(t,s.width,s.length),{root:t,sigLMat:h,sigRMat:u,setSignal(P,B){h.color.set(P<0&&B?"#ffaa00":"#241a08"),u.color.set(P>0&&B?"#ffaa00":"#241a08")}}}function Wv(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ml(s){return Math.sin(s*.0044)*.00175+Math.sin(s*.0018+1.1)*.00125+Math.cos(s*.0076+2.4)*72e-5}function Mr(s){return Math.sin(s*.0033)*4.8+Math.sin(s*.0014+.7)*5.6}var Sr=420,Sl=220,ad=96;function Ka(s){let e=(s%Sr+Sr)%Sr;return e>=Sl&&e<=Sl+ad}var wl=class{constructor(e){this.scene=e,this.group=new Ze,this.scene.add(this.group),this.garageGroup=new Ze,this.scene.add(this.garageGroup),this.themeId="night",this.currentTheme=sn.night,this.zMin=yt.MIN_Z_BEHIND,this.zMax=yt.MAX_Z_AHEAD,this.segs=yt.SEGMENTS,this.curveX=new Float32Array(this.segs+1),this.curveY=new Float32Array(this.segs+1),this.curveYaw=new Float32Array(this.segs+1),this.curvePitch=new Float32Array(this.segs+1),this._buildSkyDome(),this._buildWater(),this._buildRoadRibbon(),this._buildBarriers(),this._buildTunnels(),this._buildProps(),this._buildGarageShowroom(),this.applyTheme("night")}updateCurveTable(e){let t=(this.zMax-this.zMin)/this.segs,n=Mr(e),i=Math.max(0,Math.min(this.segs-1,Math.floor(-this.zMin/t)));this.curveX[i]=0,this.curveYaw[i]=0;let r=0,a=0;for(let c=i+1;c<=this.segs;c++){let l=this.zMin+c*t,h=Ml(e+l);a+=h*t,r+=Math.sin(a)*t,this.curveX[c]=r,this.curveYaw[c]=a}r=0,a=0;for(let c=i-1;c>=0;c--){let l=this.zMin+c*t,h=Ml(e+l);a-=h*t,r-=Math.sin(a)*t,this.curveX[c]=r,this.curveYaw[c]=a}let o=(Mr(e+2)-Mr(e-2))/4;for(let c=0;c<=this.segs;c++){let l=this.zMin+c*t,h=Mr(e+l)-n;this.curveY[c]=h-o*l;let u=Mr(e+l+2)-n-o*(l+2),d=Mr(e+l-2)-n-o*(l-2);this.curvePitch[c]=Math.atan2(u-d,4)}}sampleOffset(e){let n=Math.max(0,Math.min(1,(e-this.zMin)/(this.zMax-this.zMin)))*this.segs,i=Math.min(this.segs-1,Math.floor(n)),r=n-i;return{x:this.curveX[i]+(this.curveX[i+1]-this.curveX[i])*r,y:this.curveY[i]+(this.curveY[i+1]-this.curveY[i])*r,yaw:this.curveYaw[i]+(this.curveYaw[i+1]-this.curveYaw[i])*r,pitch:this.curvePitch[i]+(this.curvePitch[i+1]-this.curvePitch[i])*r}}_buildSkyDome(){let e=new zi(520,28,18);this.skyMat=new kn({side:on,depthWrite:!1,uniforms:{uTop:{value:new Ne("#030616")},uMid:{value:new Ne("#0d163c")},uHorizon:{value:new Ne("#3c155e")},uSunColor:{value:new Ne("#e4eeff")},uSunGlow:{value:new Ne("#528dff")},uSunDir:{value:new L(.08,.21,-1).normalize()},uStars:{value:.95}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        uniform float uStars;
        varying vec3 vWorldDir;

        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.25, h));
          col = mix(col, uTop, smoothstep(0.20, 0.85, h));

          // Cinematic horizon haze glow
          float band = exp(-abs(d.y) * 7.5);
          col += uSunGlow * band * 0.28;

          float sd = max(dot(d, normalize(uSunDir)), 0.0);
          float halo = pow(sd, 10.0) * 0.48 + pow(sd, 58.0) * 0.72;
          float disc = smoothstep(0.9965, 0.9985, sd);
          col += uSunGlow * halo;
          col = mix(col, uSunColor, disc);

          if (uStars > 0.02 && d.y > 0.08) {
            vec2 sp = floor(d.xz / max(d.y, 0.12) * 95.0);
            float n = hash(sp);
            float tw = smoothstep(0.992, 0.999, n);
            col += vec3(0.88, 0.94, 1.0) * tw * uStars * smoothstep(0.08, 0.35, d.y);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.skyDome=new re(e,this.skyMat),this.scene.add(this.skyDome)}_buildWater(){let e=new xt(1050,1050);e.rotateX(-Math.PI/2),this.waterMat=new He({color:"#060c1f",metalness:.86,roughness:.14,envMapIntensity:1}),this.water=new re(e,this.waterMat),this.water.position.set(0,-16,-200),this.group.add(this.water)}_buildRoadRibbon(){this.roadTex=dm(),this.roadEmissiveTex=fm(),this.roadRoughTex=pm(),this.roadMat=new He({map:this.roadTex,roughnessMap:this.roadRoughTex,emissive:"#ffffff",emissiveMap:this.roadEmissiveTex,emissiveIntensity:.92,roughness:.24,metalness:.28,color:"#cdd8f5",envMapIntensity:1.25});let e=this.segs,t=new Float32Array((e+1)*2*3),n=new Float32Array((e+1)*2*3),i=new Float32Array((e+1)*2*2),r=[];for(let l=0;l<=e;l++){n[l*6+1]=1,n[l*6+4]=1;let h=l/e;if(i[l*4+0]=0,i[l*4+1]=h,i[l*4+2]=1,i[l*4+3]=h,l<e){let u=l*2,d=u+1,f=u+2,p=u+3;r.push(u,d,f,d,p,f)}}this.roadGeo=new Rt,this.roadGeo.setAttribute("position",new Mt(t,3)),this.roadGeo.setAttribute("normal",new Mt(n,3)),this.roadGeo.setAttribute("uv",new Mt(i,2)),this.roadGeo.setIndex(r),this.roadMesh=new re(this.roadGeo,this.roadMat),this.roadMesh.frustumCulled=!1,this.group.add(this.roadMesh);let a=new Float32Array((e+1)*4*3),o=new Float32Array((e+1)*4*3),c=[];for(let l=0;l<=e;l++)if(o[l*12+0]=-1,o[l*12+3]=-1,o[l*12+6]=1,o[l*12+9]=1,l<e){let h=l*4,u=h+4;c.push(h+0,u+0,h+1,h+1,u+0,u+1),c.push(h+2,h+3,u+2,h+3,u+3,u+2)}this.deckGeo=new Rt,this.deckGeo.setAttribute("position",new Mt(a,3)),this.deckGeo.setAttribute("normal",new Mt(o,3)),this.deckGeo.setIndex(c),this.deckMesh=new re(this.deckGeo,new He({color:"#181d29",roughness:.78,metalness:.25,side:At})),this.deckMesh.frustumCulled=!1,this.group.add(this.deckMesh)}_buildBarriers(){this.barrierTex=mm(),this.barrierMat=new He({map:this.barrierTex,roughness:.48,metalness:.3,side:At});let e=this.segs,t=i=>{let r=new Float32Array((e+1)*2*3),a=new Float32Array((e+1)*2*3),o=new Float32Array((e+1)*2*2),c=[];for(let u=0;u<=e;u++)if(a[u*6+0]=i,a[u*6+3]=i,o[u*4+0]=u/e*30,o[u*4+1]=0,o[u*4+2]=u/e*30,o[u*4+3]=1,u<e){let d=u*2,f=d+1,p=d+2,v=d+3;c.push(d,p,f,f,p,v)}let l=new Rt;l.setAttribute("position",new Mt(r,3)),l.setAttribute("normal",new Mt(a,3)),l.setAttribute("uv",new Mt(o,2)),l.setIndex(c);let h=new re(l,this.barrierMat);return h.frustumCulled=!1,this.group.add(h),l},n=i=>{let r=new Float32Array((e+1)*2*3),a=[];for(let h=0;h<e;h++){let u=h*2,d=u+1,f=u+2,p=u+3;a.push(u,d,f,d,p,f)}let o=new Rt;o.setAttribute("position",new Mt(r,3)),o.setIndex(a);let c=new Ue({color:i,side:At}),l=new re(o,c);return l.frustumCulled=!1,this.group.add(l),{geo:o,mat:c}};this.leftWallGeo=t(1),this.rightWallGeo=t(-1),this.leftLed=n("#00f0ff"),this.rightLed=n("#ff2ba6")}_buildTunnels(){this.tunnelRings=[];let e=new He({color:"#121829",roughness:.45,metalness:.6,side:At});this.tunnelLedMatA=new Ue({color:"#00f2ff"}),this.tunnelLedMatB=new Ue({color:"#ff38a8"});let t=new Ei([new L(-9.2,0,0),new L(-9,4.6,0),new L(-5.6,8.2,0),new L(0,9.2,0),new L(5.6,8.2,0),new L(9,4.6,0),new L(9.2,0,0)]),n=new Yn(t,20,.52,6,!1),i=new Yn(t,20,.18,6,!1),r=new Ft(9.4,9.4,12.6,16,1,!0,0,Math.PI);r.rotateZ(Math.PI/2),r.rotateY(Math.PI/2);let a=9;for(let o=0;o<a;o++){let c=new Ze,l=new re(n,e),h=new re(i,o%2===0?this.tunnelLedMatA:this.tunnelLedMatB);h.scale.set(.95,.95,1),h.position.y=.05;let u=new re(r,e);u.position.set(0,.1,0),u.scale.set(1,.98,1),c.add(l,h,u),this.group.add(c),this.tunnelRings.push({group:c,localOffset:o*(ad/(a-1))})}}_buildProps(){this.lampGlowTex=ji("#fff5d6","rgba(255,205,120,0.48)");let e=Wv(2026);this.lamps=[];let t=new He({color:"#3b4558",metalness:.74,roughness:.38});this.lampHeadMat=new Ue({color:"#ffe5ad"}),this.lampHaloMat=new bn({map:this.lampGlowTex,color:"#ffcf7a",transparent:!0,opacity:.78,blending:Vt,depthWrite:!1});let n=new st(.18,8.4,.18),i=new st(2.9,.16,.16),r=new st(1.15,.14,.36),a=new st(1.9,18,1.9),o=new He({color:"#222836",roughness:.85}),c=28,l=Math.ceil((this.zMax-this.zMin)/c)+1;for(let z=0;z<l;z++){let Z=z*c,ae=new Ze;for(let D of[-1,1]){let K=D*9.25,de=new re(n,t);de.position.set(K,4.2,0);let ve=new re(i,t);ve.position.set(K-D*1.25,8.35,0);let ce=new re(r,this.lampHeadMat);ce.position.set(K-D*2.15,8.24,0);let be=new vn(this.lampHaloMat);be.position.set(K-D*2.15,8.05,0),be.scale.set(4.1,4.1,1),ae.add(de,ve,ce,be)}if(z%2===0)for(let D of[-1,1]){let K=new re(a,o);K.position.set(D*6.4,-10.2,0),ae.add(K)}this.group.add(ae),this.lamps.push({group:ae,sOff:Z,spacing:l*c})}this.gantries=[];let h=[["TOKYO BAY","RAINBOW BRIDGE \xB7 SHUTO C1","#00965e"],["APEX ARENA","SHOCKWAVE ZONE \xB7 350+ KM/H","#0068ba"],["DAIKOKU PA","HARBOR TUNNEL \xB7 EXPRESS","#00965e"]],u=new He({color:"#455269",metalness:.74,roughness:.42});for(let z=0;z<3;z++){let Z=new Ze,ae=new st(.45,9.8,.45),D=new re(ae,u);D.position.set(-9.9,4.9,0);let K=new re(ae,u);K.position.set(9.9,4.9,0);let de=new re(new st(20.4,.65,.55),u);de.position.set(0,9.4,0);let ve=h[z%h.length],ce=new re(new xt(11.8,2.95),new Ue({map:gl(ve[0],ve[1],ve[2])}));ce.position.set(0,9.3,.32);let be=new re(new st(12,3.1,.14),u);be.position.set(0,9.3,.22),Z.add(D,K,de,be,ce),this.group.add(Z),this.gantries.push({group:Z,sOff:85+z*145,spacing:435})}this.arches=[];let d=new He({color:"#dce6f8",metalness:.58,roughness:.3,emissive:"#14264e"});this.archCableMat=new Ue({color:"#00f0ff"});for(let z=0;z<2;z++){let Z=new Ze,ae=new Ei([new L(-12.8,-4,0),new L(-11.2,23,0),new L(0,34,0),new L(11.2,23,0),new L(12.8,-4,0)]),D=new re(new Yn(ae,24,.68,8,!1),d),K=new re(new Yn(ae,24,.2,6,!1),this.archCableMat);K.position.y=.55,Z.add(D,K);for(let de of[-8.4,-5.6,-2.8,0,2.8,5.6,8.4]){let ce=ae.getPoint((de+12.8)/25.6).y-.5;if(ce>2){let be=new re(new st(.1,ce,.1),d);be.position.set(de,ce/2,0),Z.add(be)}}this.group.add(Z),this.arches.push({group:Z,sOff:140+z*320,spacing:640})}this.buildings=[],this.buildingMats=[];for(let z=0;z<4;z++){let{map:Z,emissiveMap:ae}=ml(z,.46);this.buildingMats.push(new He({map:Z,emissive:"#ffffff",emissiveMap:ae,emissiveIntensity:.92,roughness:.16,metalness:.8,envMapIntensity:1.55}))}let f=new He({color:"#0d121d",metalness:.65,roughness:.35}),p=new Ue({color:"#e8f5ff"}),v=new Ue({color:"#ffdca0"}),g=new Ue({color:"#ff2842"}),m=[0,1,2,3].map(z=>new Ue({map:bl(z)})),y=(z,Z,ae,D)=>{let K=new st(z,Z,ae),de=K.attributes.uv,ve=K.attributes.position,ce=K.attributes.normal;for(let be=0;be<de.count;be++)if(Math.abs(ce.getY(be))>.5)de.setXY(be,0,0);else{let qe=Math.abs(ce.getX(be))>.5?ve.getZ(be):ve.getX(be),je=ve.getY(be);de.setXY(be,(qe+20)/26,(je+Z*.5)/48)}return de.needsUpdate=!0,new re(K,D)},_=22,x=22,w=_*x;for(let z=0;z<_;z++)for(let Z of[-1,1]){let ae=13+e()*14,D=13+e()*13,K=38+e()*88,de=Z*(25+ae*.5+e()*24),ve=Math.floor(e()*this.buildingMats.length),ce=this.buildingMats[ve],be=new Ze;if(z%4===1){let Le=Math.min(ae,D)*.54,qe=new Ft(Le*.88,Le,K,8),je=qe.attributes.uv;for(let $=0;$<je.count;$++)je.setXY($,je.getX($)*2.2,je.getY($)*(K/46));let Q=new re(qe,ce);Q.position.y=K/2-18;let J=new re(new Ft(Le*.9,Le*.9,.7,8),z%2===0?p:v);J.position.y=K-18.2,be.add(Q,J)}else{let Le=y(ae,K,D,ce);Le.position.y=K/2-18,be.add(Le);let qe=new re(new st(ae+.4,.55,D+.4),z%3===0?v:p);qe.position.y=K-18.2;let je=new re(new st(ae*.96,1.4,D*.96),f);if(je.position.y=K-17.3,be.add(qe,je),K>68){let Q=16+e()*14,J=y(ae*.64,Q,D*.64,this.buildingMats[(ve+1)%4]);J.position.y=K-17+Q*.5;let $=new re(new Ft(.1,.34,18,6),t);$.position.y=K-17+Q+9;let me=new re(new zi(.42,6,6),g);me.position.y=K-17+Q+18,be.add(J,$,me)}}if(e()>.68&&Math.abs(de)<42){let Le=m[(z+(Z>0?1:0))%m.length],qe=new re(new st(11.9,4.6,.35),f),je=new re(new xt(11.5,4.3),Le);je.position.z=.22;let Q=new Ze;Q.add(qe,je),Q.position.set(Z*-(ae*.52),12+e()*12,D*.36),Q.rotation.y=Z>0?-Math.PI*.14:Math.PI*.14,be.add(Q)}this.group.add(be),this.buildings.push({group:be,lateral:de,sOff:z*x+e()*5,spacing:w})}this.palmsGroup=new Ze,this.group.add(this.palmsGroup),this.palms=[];let S=new He({color:"#4d3626",roughness:.85}),b=new He({color:"#1b5e36",roughness:.55,side:At}),M=new Ft(.16,.32,9.5,6),A=new Nn(.85,4.2,4);for(let z=0;z<16;z++)for(let Z of[-1,1]){let ae=new Ze,D=new re(M,S);D.position.y=4.5,D.rotation.z=Z*-.1,ae.add(D);for(let K=0;K<6;K++){let de=K/6*Math.PI*2,ve=new re(A,b);ve.position.set(Z*.45+Math.cos(de)*1.4,8.8,Math.sin(de)*1.4),ve.rotation.z=Math.cos(de)*1.15,ve.rotation.x=Math.sin(de)*1.15,ae.add(ve)}this.palmsGroup.add(ae),this.palms.push({group:ae,lateral:Z*12.6,sOff:z*24,spacing:384})}this.mountainsGroup=new Ze,this.group.add(this.mountainsGroup),this.mountains=[];let R=new He({color:"#243a54",roughness:.82,flatShading:!0}),I=new He({color:"#ddeef7",roughness:.5,flatShading:!0});for(let z=0;z<10;z++)for(let Z of[-1,1]){let ae=new Ze,D=75+e()*85,K=42+e()*34,de=new re(new Nn(K,D,6),R);de.position.y=D/2-22;let ve=new re(new Nn(K*.36,D*.36,6),I);ve.position.y=D-22-D*.17,ae.add(de,ve),this.mountainsGroup.add(ae),this.mountains.push({group:ae,lateral:Z*(82+e()*38),sOff:z*44,spacing:440})}this.finishGroup=new Ze;let N=document.createElement("canvas");N.width=512,N.height=64;let P=N.getContext("2d");for(let z=0;z<16;z++)for(let Z=0;Z<2;Z++)P.fillStyle=(z+Z)%2===0?"#ffffff":"#111118",P.fillRect(z*32,Z*32,32,32);let B=new wt(N),H=new re(new xt(16.6,2.2),new Ue({map:B,side:At}));H.position.set(0,7.6,0);let X=new st(.65,9.2,.65),G=new Ue({color:"#00f0ff"}),ee=new re(X,G);ee.position.set(-8.9,4.6,0);let O=new re(X,G);O.position.set(8.9,4.6,0);let Y=new re(new xt(15.6,2),new Ue({map:B}));Y.rotation.x=-Math.PI/2,Y.position.y=.05,this.finishGroup.add(H,ee,O,Y),this.finishGroup.visible=!1,this.group.add(this.finishGroup)}_buildGarageShowroom(){let e=bm(),t=new He({map:e,roughness:.2,metalness:.68,envMapIntensity:1.35}),n=new re(new Ft(4.45,4.65,.22,48),t);n.position.y=-.11,this.garageGroup.add(n);let i=new re(new qn(4.56,.048,10,64),new Ue({color:"#00f0ff"}));i.rotation.x=Math.PI/2,i.position.y=.015,this.garageGroup.add(i);let r=new re(new xt(120,120),new He({color:"#05070e",roughness:.88,metalness:.1}));r.rotation.x=-Math.PI/2,r.position.y=-.22,this.garageGroup.add(r);let a=new Ue({color:"#f2f9ff"}),o=new Ue({color:"#00f0ff"}),c=new Ue({color:"#ff2ba6"});for(let u=-2;u<=2;u++){let d=u===-2?o:u===2?c:a,f=new re(new st(.16,.08,6.4),d);f.position.set(u*1.45,4.8,0),this.garageGroup.add(f)}let l=new st(.28,11,.28),h=new He({color:"#181f30",roughness:.5,metalness:.5});for(let u=0;u<12;u++){let d=u/12*Math.PI*2,f=new re(l,h);if(f.position.set(Math.cos(d)*14,5.2,Math.sin(d)*14),this.garageGroup.add(f),u%2===0){let p=new re(new st(.08,6.5,.08),u%4===0?o:c);p.position.set(Math.cos(d)*13.7,3.6,Math.sin(d)*13.7),this.garageGroup.add(p)}}this.garageGroup.visible=!1}setGarageMode(e){this.garageGroup.visible=e,this.group.visible=!e}applyTheme(e){let t=sn[e]||sn.night;this.themeId=t.id,this.currentTheme=t,this.scene.fog=new Qr(t.fogColor,t.fogDensity),this.skyMat.uniforms.uTop.value.set(t.skyTop),this.skyMat.uniforms.uMid.value.set(t.skyMid),this.skyMat.uniforms.uHorizon.value.set(t.skyHorizon),this.skyMat.uniforms.uSunColor.value.set(t.sunDiscColor),this.skyMat.uniforms.uSunGlow.value.set(t.sunDiscGlow),this.skyMat.uniforms.uSunDir.value.set(t.id==="sunset"?-.14:.08,t.sunDiscY,-1).normalize(),this.skyMat.uniforms.uStars.value=t.starsOpacity,this.waterMat.color.set(t.waterColor),this.roadMat.color.set(t.asphaltTint),this.roadMat.emissiveIntensity=t.wetIntensity,this.lampHeadMat.color.set(t.lampColor),this.lampHaloMat.color.set(t.lampGlow),this.lampHaloMat.opacity=t.id==="night"?.82:t.id==="sunset"?.45:.28;for(let n of this.buildingMats)n.emissiveIntensity=t.id==="night"?.82:t.id==="sunset"?.36:.24;this.leftLed.mat.color.set(t.neonA),this.rightLed.mat.color.set(t.neonB),this.tunnelLedMatA.color.set(t.neonA),this.tunnelLedMatB.color.set(t.neonB),this.archCableMat.color.set(t.neonA),this.palmsGroup.visible=!!t.hasPalms,this.mountainsGroup.visible=!!t.hasMountains}update(e,t=null){this.updateCurveTable(e);let n=this.segs,i=yt.DECK_WIDTH/2,r=yt.ROAD_WIDTH/2+.55,a=1.18,o=this.roadGeo.attributes.position.array,c=this.deckGeo.attributes.position.array,l=this.leftWallGeo.attributes.position.array,h=this.rightWallGeo.attributes.position.array,u=this.leftLed.geo.attributes.position.array,d=this.rightLed.geo.attributes.position.array,f=(this.zMax-this.zMin)/n;for(let b=0;b<=n;b++){let A=-(this.zMin+b*f),R=this.curveX[b],I=this.curveY[b],N=b*6;o[N+0]=R-i,o[N+1]=I,o[N+2]=A,o[N+3]=R+i,o[N+4]=I,o[N+5]=A;let P=b*12;c[P+0]=R-i,c[P+1]=I,c[P+2]=A,c[P+3]=R-i,c[P+4]=I-1.5,c[P+5]=A,c[P+6]=R+i,c[P+7]=I,c[P+8]=A,c[P+9]=R+i,c[P+10]=I-1.5,c[P+11]=A,l[N+0]=R-r,l[N+1]=I,l[N+2]=A,l[N+3]=R-r,l[N+4]=I+a,l[N+5]=A,h[N+0]=R+r,h[N+1]=I,h[N+2]=A,h[N+3]=R+r,h[N+4]=I+a,h[N+5]=A,u[N+0]=R-r+.04,u[N+1]=I+a-.16,u[N+2]=A,u[N+3]=R-r+.04,u[N+4]=I+a-.03,u[N+5]=A,d[N+0]=R+r-.04,d[N+1]=I+a-.16,d[N+2]=A,d[N+3]=R+r-.04,d[N+4]=I+a-.03,d[N+5]=A}this.roadGeo.attributes.position.needsUpdate=!0,this.deckGeo.attributes.position.needsUpdate=!0,this.leftWallGeo.attributes.position.needsUpdate=!0,this.rightWallGeo.attributes.position.needsUpdate=!0,this.leftLed.geo.attributes.position.needsUpdate=!0,this.rightLed.geo.attributes.position.needsUpdate=!0;let p=this.zMax-this.zMin,v=18,g=p/v,m=e/v%1;this.roadTex.repeat.set(1,g),this.roadTex.offset.set(0,m),this.roadRoughTex.repeat.set(1,g),this.roadRoughTex.offset.set(0,m),this.roadEmissiveTex.repeat.set(1,g*.65),this.roadEmissiveTex.offset.set(0,e/(v/.65)%1),this.barrierTex.offset.x=e/12%1;let y=Math.floor((e-Sl+80)/Sr),_=Math.max(0,y)*Sr+Sl,x=_+Sr,w=_+ad<e+this.zMin?x:_;for(let b of this.tunnelRings){let M=w+b.localOffset-e,A=M>=this.zMin-8&&M<=this.zMax;if(b.group.visible=A,A){let R=this.sampleOffset(M);b.group.position.set(R.x,R.y,-M),b.group.rotation.set(R.pitch*.5,-R.yaw,0)}}let S=(b,M=!1,A=!1)=>{for(let R of b){let I=((R.sOff-e)%R.spacing+R.spacing)%R.spacing;I>R.spacing+this.zMin&&(I-=R.spacing);let N=e+I,P=I>=this.zMin&&I<=this.zMax&&(!A||!Ka(N));if(R.group.visible=P,P){let B=this.sampleOffset(I);if(M){let H=Math.cos(B.yaw),X=Math.sin(B.yaw);R.group.position.set(B.x+R.lateral*H,B.y,-I+R.lateral*X)}else R.group.position.set(B.x,B.y,-I);R.group.rotation.y=-B.yaw}}};if(S(this.lamps,!1,!0),S(this.gantries,!1,!0),S(this.arches,!1,!0),S(this.buildings,!0,!1),this.palmsGroup.visible&&S(this.palms,!0,!0),this.mountainsGroup.visible&&S(this.mountains,!0,!1),t!==null){let b=t-e,M=b>=this.zMin&&b<=this.zMax;if(this.finishGroup.visible=M,M){let A=this.sampleOffset(b);this.finishGroup.position.set(A.x,A.y,-b),this.finishGroup.rotation.y=-A.yaw}}else this.finishGroup.visible=!1}};var Zn={BOUND:448,ROADS:[-420,-280,-140,0,140,280,420],ROAD_W:22,RING_W:26,BLOCK_PITCH:140};function ja(s=2026){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Xv(){let s=document.createElement("canvas");s.width=512,s.height=512;let e=s.getContext("2d");e.fillStyle="#151924",e.fillRect(0,0,512,512);let t=ja(9911);for(let i=0;i<8e3;i++){let r=15+Math.floor(t()*24);e.fillStyle=`rgb(${r},${r+2},${r+8})`,e.fillRect(t()*512,t()*512,2,2)}let n=new wt(s);return n.wrapS=n.wrapT=Ut,n.repeat.set(36,36),n.anisotropy=8,n.colorSpace=tt,n}function qv(){let s=document.createElement("canvas");s.width=1024,s.height=1024;let e=s.getContext("2d"),t=ja(4411);e.fillStyle="#141822",e.fillRect(0,0,1024,1024);for(let i=0;i<28e3;i++){let r=14+Math.floor(t()*28);e.fillStyle=`rgba(${r},${r+2},${r+6},0.32)`,e.fillRect(t()*1024,t()*1024,2,2)}e.strokeStyle="rgba(5, 6, 10, 0.72)",e.lineWidth=18;for(let i=0;i<7;i++)e.beginPath(),e.arc(310+i*3,330-i*2,118+i*8,0,Math.PI*1.85),e.stroke(),e.beginPath(),e.arc(710-i*3,690+i*2,118+i*8,.4,Math.PI*2.2),e.stroke();e.strokeStyle="rgba(0, 240, 255, 0.85)",e.lineWidth=10,e.setLineDash([34,18]),e.beginPath(),e.arc(310,330,175,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(710,690,175,0,Math.PI*2),e.stroke(),e.setLineDash([]);for(let[i,r]of[[310,330],[710,690]])for(let a=0;a<16;a++)e.strokeStyle=a%2===0?"#e82438":"#f2f6ff",e.lineWidth=14,e.beginPath(),e.arc(i,r,62,a/16*Math.PI*2,(a+1)/16*Math.PI*2),e.stroke();e.strokeStyle="#ffbe30",e.lineWidth=16,e.strokeRect(22,22,980,980),e.strokeStyle="rgba(255, 43, 166, 0.78)",e.lineWidth=6,e.strokeRect(42,42,940,940),e.fillStyle="rgba(235, 245, 255, 0.42)",e.font="900 54px sans-serif",e.textAlign="center",e.fillText("HARBOR DRIFT PARK",512,120),e.fillStyle="rgba(0, 240, 255, 0.45)",e.fillText("APEX DRIFT ARENA",512,938);let n=new wt(s);return n.anisotropy=8,n.colorSpace=tt,n}var Tl=class{constructor(e){this.scene=e,this.group=new Ze,this.group.visible=!1,this.scene.add(this.group),this.colliders=[],this.ramps=[],this.bottles=[],this.speedTraps=[],this.races=[],this.traffic=[],this.activeRace=null,this.skidMax=320,this.skidIdx=0,this.skidDummy=new Ct,this._buildGroundAndRoads(),this._buildMountAkinaTouge(),this._buildDistrictsAndSkyscrapers(),this._buildLandmarksAndBridges(),this._buildStreetFurniture(),this._buildRampsAndBottles(),this._buildStreetEvents(),this._buildSkidMarks(),this._buildTraffic()}setVisible(e){this.group.visible=e}getGroundHeight(e,t){if(e>-145||t>-145||e<-415||t<-415)return 0;let n=(e+280)/126,i=(t+280)/126;if(Math.abs(n)>=1||Math.abs(i)>=1)return 0;let r=.5*(1+Math.cos(Math.PI*n)),a=.5*(1+Math.cos(Math.PI*i));return 14*Math.pow(r*a,.85)}getGroundNormal(e,t){let i=this.getGroundHeight(e-1.5,t),r=this.getGroundHeight(e+1.5,t),a=this.getGroundHeight(e,t-1.5),o=this.getGroundHeight(e,t+1.5),c=i-r,l=2*1.5,h=a-o,u=Math.hypot(c,l,h)||1;return{x:c/u,y:l/u,z:h/u}}_buildGroundAndRoads(){let e=new xt(2600,2600);e.rotateX(-Math.PI/2),this.waterMat=new He({color:"#060c1f",metalness:.86,roughness:.14,envMapIntensity:1});let t=new re(e,this.waterMat);t.position.y=-2.8,this.group.add(t);let n=new st(920,3,920),i=new He({map:Xv(),color:"#262c3c",roughness:.82,metalness:.12}),r=new re(n,i);r.position.y=-1.52,this.group.add(r);let a=Qu();a.map.repeat.set(1,30),a.roughnessMap.repeat.set(1,30),a.emissiveMap.repeat.set(1,30);let o=Qu();o.map.repeat.set(1,30),o.roughnessMap.repeat.set(1,30),o.emissiveMap.repeat.set(1,30),this.roadMatNS=new He({map:a.map,roughnessMap:a.roughnessMap,emissive:"#ffffff",emissiveMap:a.emissiveMap,emissiveIntensity:.72,color:"#d4def4",roughness:.92,metalness:.24,envMapIntensity:1.35}),this.roadMatEW=new He({map:o.map,roughnessMap:o.roughnessMap,emissive:"#ffffff",emissiveMap:o.emissiveMap,emissiveIntensity:.72,color:"#d4def4",roughness:.92,metalness:.24,envMapIntensity:1.35});let c=868;for(let m of Zn.ROADS){let _=Math.abs(m)===420?Zn.RING_W:Zn.ROAD_W;if(m===280){let x=new xt(_,574);x.rotateX(-Math.PI/2);let w=new re(x,this.roadMatNS);w.position.set(m,.02,-147),this.group.add(w)}else if(m===-280){let x=new xt(_,574);x.rotateX(-Math.PI/2);let w=new re(x,this.roadMatNS);w.position.set(m,.02,147),this.group.add(w)}else{let x=new xt(_,c);x.rotateX(-Math.PI/2);let w=new re(x,this.roadMatNS);w.position.set(m,.02,0),this.group.add(w)}if(m===280){let x=new xt(574,_);x.rotateX(-Math.PI/2),x.rotateY(Math.PI/2);let w=new re(x,this.roadMatEW);w.position.set(-147,.03,m),this.group.add(w)}else if(m===-280){let x=new xt(574,_);x.rotateX(-Math.PI/2),x.rotateY(Math.PI/2);let w=new re(x,this.roadMatEW);w.position.set(147,.03,m),this.group.add(w)}else{let x=new xt(_,c);x.rotateX(-Math.PI/2),x.rotateY(Math.PI/2);let w=new re(x,this.roadMatEW);w.position.set(0,.03,m),this.group.add(w)}}let l=_m();this.interMat=new He({map:l,color:"#cfdcf2",roughness:.56,metalness:.16,envMapIntensity:.85});let h=new xt(Zn.ROAD_W+2,Zn.ROAD_W+2);h.rotateX(-Math.PI/2);let u=[];for(let m of Zn.ROADS)for(let y of Zn.ROADS)m===280&&y===280||m===-280&&y===-280||u.push([m,y]);let d=new Ot(h,this.interMat,u.length),f=new Ct;u.forEach(([m,y],_)=>{f.position.set(m,.052,y),f.rotation.set(0,0,0),f.scale.set(1,1,1),f.updateMatrix(),d.setMatrixAt(_,f.matrix)}),d.instanceMatrix.needsUpdate=!0,this.group.add(d);let p=new xt(254,254);p.rotateX(-Math.PI/2);let v=new He({map:qv(),roughness:.62,metalness:.1,envMapIntensity:.45}),g=new re(p,v);g.position.set(280,.058,280),this.group.add(g)}_buildMountAkinaTouge(){let n=new xt(256,256,44,44);n.rotateX(-Math.PI/2);let i=n.attributes.position;for(let b=0;b<i.count;b++){let M=i.getX(b)-280,A=i.getZ(b)-280;i.setY(b,this.getGroundHeight(M,A))}n.computeVertexNormals();let r=document.createElement("canvas");r.width=1024,r.height=1024;let a=r.getContext("2d"),o=ja(7099);a.fillStyle="#0d1b14",a.fillRect(0,0,1024,1024);for(let b=0;b<24e3;b++){let M=18+Math.floor(o()*26);a.fillStyle=`rgba(${Math.floor(M*.5)},${M},${Math.floor(M*.65)},0.45)`,a.fillRect(o()*1024,o()*1024,3,3)}let c="#151924";a.strokeStyle=c,a.lineWidth=86,a.beginPath(),a.arc(512,512,296,0,Math.PI*2),a.stroke(),a.fillStyle=c,a.fillRect(468,0,88,1024),a.fillRect(0,468,1024,88),a.beginPath(),a.arc(512,512,118,0,Math.PI*2),a.fill(),a.fillStyle="rgba(236, 244, 255, 0.85)",a.fillRect(472,0,5,1024),a.fillRect(547,0,5,1024),a.fillRect(0,472,1024,5),a.fillRect(0,547,1024,5),a.fillStyle="#ffbe30";for(let b=18;b<1024;b+=46)Math.abs(b-512)>120&&(a.fillRect(510,b,4,24),a.fillRect(b,510,24,4));a.strokeStyle="rgba(236, 244, 255, 0.85)",a.lineWidth=5,a.beginPath(),a.arc(512,512,256,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(512,512,336,0,Math.PI*2),a.stroke(),a.strokeStyle="#ffbe30",a.lineWidth=6,a.setLineDash([28,22]),a.beginPath(),a.arc(512,512,296,0,Math.PI*2),a.stroke(),a.setLineDash([]);for(let b=0;b<32;b++)a.strokeStyle=b%2===0?"#e82438":"#f2f6ff",a.lineWidth=10,a.beginPath(),a.arc(512,512,114,b/32*Math.PI*2,(b+1)/32*Math.PI*2),a.stroke();let l=new wt(r);l.colorSpace=tt,l.anisotropy=8;let h=new He({map:l,roughness:.86,metalness:.08,envMapIntensity:.24}),u=new re(n,h);u.position.set(-280,.04,-280),this.group.add(u);let d=new st(.32,1.25,.32),f=new Ue({color:"#ffbe30"}),p=[];for(let b=0;b<28;b++){let M=b/28*Math.PI*2,A=-280+Math.cos(M)*86,R=-280+Math.sin(M)*86;Math.abs(A+280)<15||Math.abs(R+280)<15||p.push([A,this.getGroundHeight(A,R)+.65,R])}let v=new Ot(d,f,p.length),g=new Ct;p.forEach(([b,M,A],R)=>{g.position.set(b,M,A),g.rotation.set(0,0,0),g.scale.set(1,1,1),g.updateMatrix(),v.setMatrixAt(R,g.matrix)}),v.instanceMatrix.needsUpdate=!0,this.group.add(v);let m=ja(8812),y=[];for(let b=0;b<65;b++){let M=(m()-.5)*230,A=(m()-.5)*230,R=Math.hypot(M,A);if(Math.abs(M)<17||Math.abs(A)<17||R>56&&R<90||R<34)continue;let I=M-280,N=A-280,P=this.getGroundHeight(I,N);P>.6&&y.push([I,P,N,.8+m()*.6])}let _=new Ot(new Ft(.28,.42,3.2,6),new He({color:"#3b2b20",roughness:.9}),y.length),x=new Ot(new Nn(2.6,8.8,7),new He({color:"#143824",roughness:.78}),y.length);y.forEach(([b,M,A,R],I)=>{g.position.set(b,M+1.5*R,A),g.rotation.set(0,0,0),g.scale.set(R,R,R),g.updateMatrix(),_.setMatrixAt(I,g.matrix),g.position.set(b,M+5.8*R,A),g.updateMatrix(),x.setMatrixAt(I,g.matrix)}),_.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,this.group.add(_,x);let w=new Ue({color:"#00f0ff"}),S=new re(new qn(10.5,.32,8,28,Math.PI),w);S.position.set(-280,this.getGroundHeight(-280,-280)+.5,-280),this.group.add(S)}_buildDistrictsAndSkyscrapers(){let e=ja(7741);this.buildingMats=[];for(let m=0;m<4;m++){let{map:y,emissiveMap:_}=ml(m,.5);y.repeat.set(1.2,2.2),_.repeat.set(1.2,2.2),this.buildingMats.push(new He({map:y,emissive:"#ffffff",emissiveMap:_,emissiveIntensity:.94,roughness:.16,metalness:.8,envMapIntensity:1.55}))}let t=ym();t.map.repeat.set(1,1),t.emissiveMap.repeat.set(1,1),this.storeMat=new He({map:t.map,emissive:"#ffffff",emissiveMap:t.emissiveMap,emissiveIntensity:.92,roughness:.24,metalness:.45,envMapIntensity:1.15});let n=[[],[],[],[]],i=[],r=[],a=[],o=[],c=[],l=[];for(let m=0;m<6;m++)for(let y=0;y<6;y++){let _=-350+m*140,x=-350+y*140;if(m>=4&&y>=4||m<=1&&y<=1)continue;l.push({x:_,z:x,w:112,d:112});let w=m>=2&&m<=3&&y>=2&&y<=3,S=w?[[-26,-26,42,42],[26,-26,42,42],[-26,26,42,42],[26,26,42,42]]:[[-26,0,42,84],[26,0,42,84]];for(let[b,M,A,R]of S){let I=_+b,N=x+M,P=w?62+e()*88:32+e()*54,B=Math.floor(e()*4),H=9.5;if(i.push({x:I,z:N,w:A+1.4,h:H,d:R+1.4}),n[B].push({x:I,y:H+(P-H)*.5,z:N,w:A,h:P-H,d:R}),a.push({x:I,y:P+.35,z:N,w:A+.5,d:R+.5}),P>78){let X=14+e()*14;r.push({x:I,y:P+X*.5,z:N,w:A*.62,h:X,d:R*.62}),o.push({x:I,y:P+X+9,z:N}),c.push({x:I,y:P+X+18.2,z:N})}this.colliders.push({minX:I-(A+1.4)*.5,maxX:I+(A+1.4)*.5,minZ:N-(R+1.4)*.5,maxZ:N+(R+1.4)*.5})}}let h=new Ct,u=new st(1,1,1),d=new He({color:"#262d3f",roughness:.8,metalness:.14}),f=new Ot(new st(1,.28,1),d,l.length);l.forEach((m,y)=>{h.position.set(m.x,.14,m.z),h.rotation.set(0,0,0),h.scale.set(m.w,1,m.d),h.updateMatrix(),f.setMatrixAt(y,h.matrix)}),f.instanceMatrix.needsUpdate=!0,this.group.add(f);let p=new Ot(u,this.storeMat,i.length);i.forEach((m,y)=>{h.position.set(m.x,m.h*.5,m.z),h.rotation.set(0,0,0),h.scale.set(m.w,m.h,m.d),h.updateMatrix(),p.setMatrixAt(y,h.matrix)}),p.instanceMatrix.needsUpdate=!0,this.group.add(p);for(let m=0;m<4;m++){let y=n[m];if(!y.length)continue;let _=new Ot(u,this.buildingMats[m],y.length);y.forEach((x,w)=>{h.position.set(x.x,x.y,x.z),h.rotation.set(0,0,0),h.scale.set(x.w,x.h,x.d),h.updateMatrix(),_.setMatrixAt(w,h.matrix)}),_.instanceMatrix.needsUpdate=!0,this.group.add(_)}if(r.length){let m=new Ot(u,this.buildingMats[0],r.length);r.forEach((y,_)=>{h.position.set(y.x,y.y,y.z),h.rotation.set(0,0,0),h.scale.set(y.w,y.h,y.d),h.updateMatrix(),m.setMatrixAt(_,h.matrix)}),m.instanceMatrix.needsUpdate=!0,this.group.add(m)}this.crownMat=new Ue({color:"#cceeff"});let v=new Ot(new st(1,.72,1),this.crownMat,a.length);if(a.forEach((m,y)=>{h.position.set(m.x,m.y,m.z),h.rotation.set(0,0,0),h.scale.set(m.w,1,m.d),h.updateMatrix(),v.setMatrixAt(y,h.matrix)}),v.instanceMatrix.needsUpdate=!0,this.group.add(v),o.length){let m=new He({color:"#9ab0cc",metalness:.8,roughness:.25}),y=new Ot(new Ft(.14,.42,18,6),m,o.length),_=new Ot(new zi(.62,6,6),new Ue({color:"#ff2842"}),c.length);o.forEach((x,w)=>{h.position.set(x.x,x.y,x.z),h.rotation.set(0,0,0),h.scale.set(1,1,1),h.updateMatrix(),y.setMatrixAt(w,h.matrix)}),c.forEach((x,w)=>{h.position.set(x.x,x.y,x.z),h.rotation.set(0,0,0),h.scale.set(1,1,1),h.updateMatrix(),_.setMatrixAt(w,h.matrix)}),y.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,this.group.add(y,_)}let g=[{col:"#c9382b",items:[[396,3.5,210,12,7,32],[396,10.5,210,12,7,28],[210,3.5,396,32,7,12]]},{col:"#1f64b8",items:[[396,3.5,345,12,7,32],[345,3.5,396,32,7,12],[345,10.5,396,26,7,12]]},{col:"#d89b1e",items:[[396,10.5,345,12,7,24],[210,10.5,396,24,7,12]]}];for(let m of g){let y=new Ot(u,new He({color:m.col,roughness:.55,metalness:.35}),m.items.length);m.items.forEach(([_,x,w,S,b,M],A)=>{h.position.set(_,x,w),h.rotation.set(0,0,0),h.scale.set(S,b,M),h.updateMatrix(),y.setMatrixAt(A,h.matrix),x<6&&this.colliders.push({minX:_-S/2,maxX:_+S/2,minZ:w-M/2,maxZ:w+M/2})}),y.instanceMatrix.needsUpdate=!0,this.group.add(y)}}_buildLandmarksAndBridges(){let e=new He({color:"#d8e4f6",metalness:.65,roughness:.28,emissive:"#142442"});this.bridgeGlowMat=new Ue({color:"#00f0ff"});for(let c of[-160,80]){let l=new Ze,h=new Ei([new L(-16.5,0,0),new L(-15,28,0),new L(0,44,0),new L(15,28,0),new L(16.5,0,0)]),u=new re(new Yn(h,24,.95,8,!1),e),d=new re(new Yn(h,24,.28,6,!1),this.bridgeGlowMat);d.position.y=.75,l.add(u,d),l.position.set(420,0,c),this.group.add(l)}let t=new He({color:"#455269",metalness:.74,roughness:.42}),n=[{x:0,z:-42,ry:0,title:"SHUTO DOWNTOWN",sub:"TOUGE PASS \u25C0 \xB7 DRIFT PARK \u25B6",col:"#00965e"},{x:140,z:105,ry:0,title:"HARBOR DRIFT",sub:"OPEN ARENA \xB7 FREE DRIFT",col:"#0068ba"},{x:-140,z:-105,ry:0,title:"MOUNT AKINA",sub:"TOUGE PASS \xB7 14M SUMMIT \u25B2",col:"#00965e"},{x:420,z:-40,ry:0,title:"APEX RING C1",sub:"SPEED TRAP \xB7 350+ KM/H",col:"#0068ba"}];for(let c of n){let l=new Ze,h=new st(.55,11.2,.55),u=new re(h,t);u.position.set(-12.4,5.6,0);let d=new re(h,t);d.position.set(12.4,5.6,0);let f=new re(new st(25.4,.7,.6),t);f.position.set(0,10.8,0);let p=new re(new xt(13.2,3.2),new Ue({map:gl(c.title,c.sub,c.col),side:At}));p.position.set(0,10.6,.35),l.add(u,d,f,p),l.position.set(c.x,0,c.z),l.rotation.y=c.ry,this.group.add(l)}let i=vr(),r=new He({color:"#39455c",metalness:.78,roughness:.34}),a=[[165,165],[395,165],[165,395],[395,395]];for(let[c,l]of a){let h=new Ze,u=new re(new Ft(.35,.65,28,8),r);u.position.y=14;let d=new re(new st(6.5,2.2,.8),new Ue({color:"#eef7ff"}));d.position.y=28.2;let f=new vn(new bn({map:i.white,color:"#bfe6ff",transparent:!0,opacity:.82,blending:Vt,depthWrite:!1}));f.position.y=28.2,f.scale.set(16,16,1),h.add(u,d,f),h.position.set(c,0,l),h.lookAt(280,0,280),this.group.add(h)}let o=[{x:-16,y:15,z:-16,ry:Math.PI*.25,v:0},{x:16,y:15,z:-16,ry:-Math.PI*.25,v:1},{x:-16,y:15,z:16,ry:Math.PI*.75,v:2},{x:16,y:15,z:16,ry:-Math.PI*.75,v:3}];for(let c of o){let l=new Ue({map:bl(c.v)}),h=new re(new xt(14,5.2),l);h.position.set(c.x,c.y,c.z),h.rotation.y=c.ry,this.group.add(h)}}_buildStreetFurniture(){let e=new He({color:"#1b2234",metalness:.72,roughness:.32});this.neonRailMatA=new Ue({color:"#00f0ff"}),this.neonRailMatB=new Ue({color:"#ff2ba6"});let t=Zn.BOUND,n=[{x:0,z:-t,w:t*2,d:1.4,mat:this.neonRailMatA},{x:0,z:t,w:t*2,d:1.4,mat:this.neonRailMatA},{x:-t,z:0,w:1.4,d:t*2,mat:this.neonRailMatB},{x:t,z:0,w:1.4,d:t*2,mat:this.neonRailMatB}];for(let f of n){let p=new re(new st(f.w,1.35,f.d),e);p.position.set(f.x,.68,f.z);let v=new re(new st(f.w+.1,.24,f.d+.1),f.mat);v.position.set(f.x,1.42,f.z),this.group.add(p,v)}let i=new He({color:"#3b465c",metalness:.78,roughness:.34});this.lampMat=new Ue({color:"#ffe6a3"});let r=[];for(let f of[-280,-140,0,140,280])for(let p=-370;p<=370;p+=70)f===280&&p>=145||f===-280&&p<=-145||Zn.ROADS.some(v=>Math.abs(p-v)<18)||(r.push([f-12.2,p,1]),r.push([f+12.2,p,-1]));let a=new Ot(new st(.24,9.4,.24),i,r.length),o=new Ot(new st(3.2,.18,.18),i,r.length),c=new Ot(new st(1.4,.2,.52),this.lampMat,r.length),l=new Ct;r.forEach(([f,p,v],g)=>{l.position.set(f,4.7,p),l.rotation.set(0,0,0),l.scale.set(1,1,1),l.updateMatrix(),a.setMatrixAt(g,l.matrix),l.position.set(f+v*1.4,9.3,p),l.updateMatrix(),o.setMatrixAt(g,l.matrix),l.position.set(f+v*2.5,9.18,p),l.updateMatrix(),c.setMatrixAt(g,l.matrix)}),a.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,this.group.add(a,o,c);let h=[];for(let f of[-140,0,140])for(let p=-315;p<=315;p+=70)Zn.ROADS.some(v=>Math.abs(p-v)<22)||(h.push([f-13.8,p]),h.push([f+13.8,p]));let u=new Ot(new Ft(.18,.28,3.2,6),new He({color:"#453226",roughness:.9}),h.length),d=new Ot(new xa(2.1,1),new He({color:"#1b5a3a",roughness:.72}),h.length);h.forEach(([f,p],v)=>{l.position.set(f,1.6,p),l.rotation.set(0,0,0),l.scale.set(1,1,1),l.updateMatrix(),u.setMatrixAt(v,l.matrix),l.position.set(f,4.4,p),l.scale.set(1.05,1.15,1.05),l.updateMatrix(),d.setMatrixAt(v,l.matrix)}),u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,this.group.add(u,d)}_buildRampsAndBottles(){let e=pl(),t=new Ue({map:e,side:At}),n=new He({color:"#0c2340",metalness:.7,roughness:.3}),i=new Ue({color:"#00f2ff"}),r=[{x:0,z:-70,yaw:0},{x:280,z:245,yaw:0},{x:245,z:320,yaw:Math.PI/2},{x:-280,z:-260,yaw:0},{x:420,z:-80,yaw:0}],a=new Gi;a.moveTo(0,0),a.lineTo(12.5,0),a.lineTo(12.5,2.35),a.closePath();let o=new us(a,{depth:4.2,bevelEnabled:!1});o.rotateY(Math.PI/2),o.translate(-2.1,0,6.25);let c=Math.hypot(12.5,2.35),l=Math.atan2(2.35,12.5),h=new xt(4.24,c),u=new st(4.3,.16,.16);for(let m of r){let y=this.getGroundHeight(m.x,m.z),_=new Ze,x=new re(o,n),w=new re(h,t);w.position.set(0,1.18,0),w.rotation.x=-Math.PI/2+l;let S=new re(u,i);S.position.set(0,2.36,-6.25),_.add(x,w,S),_.position.set(m.x,y,m.z),_.rotation.y=m.yaw,this.group.add(_),this.ramps.push({x:m.x,z:m.z,baseY:y,yaw:m.yaw,width:4.4,length:12.5,height:2.35,mesh:_,triggered:!1})}let d=vr(),f=new He({color:"#00d4ff",emissive:"#0099ff",emissiveIntensity:.9,metalness:.5,roughness:.2}),p=new He({color:"#ffd000",emissive:"#ff8800",emissiveIntensity:.95,metalness:.7,roughness:.15}),v=new Ft(.32,.32,1.05,10),g=[[0,-35,!1],[0,-180,!0],[0,180,!1],[140,0,!1],[-140,0,!0],[280,200,!0],[330,280,!1],[230,330,!0],[320,350,!1],[-280,-280,!0],[-280,-205,!1],[-210,-280,!0],[420,0,!0],[-420,0,!0],[0,-420,!0],[0,420,!0],[280,-140,!1],[-280,140,!1]];for(let[m,y,_]of g){let x=this.getGroundHeight(m,y),w=new Ze,S=new re(v,_?p:f),b=new vn(new bn({map:d.white,color:_?"#ffcc33":"#00eeff",transparent:!0,opacity:.82,blending:Vt,depthWrite:!1}));b.scale.set(2.6,2.6,1),w.add(S,b),w.position.set(m,x+1.05,y),this.group.add(w),this.bottles.push({x:m,z:y,baseX:m,baseZ:y,baseY:x,gold:_,collected:!1,respawnTimer:0,mesh:w})}}_buildStreetEvents(){let e=[{id:"downtown_sprint",name:"DOWNTOWN MIDNIGHT SPRINT",reward:1800,startX:0,startZ:-115,checkpoints:[[0,-280],[140,-280],[140,0],[140,140],[0,140],[-140,140],[-140,-140],[0,-140]]},{id:"harbor_drift_run",name:"HARBOR DRIFT CIRCUIT",reward:2200,startX:165,startZ:165,checkpoints:[[280,195],[355,280],[280,365],[195,280],[140,140],[280,140],[280,280]]},{id:"akina_touge_run",name:"MOUNT AKINA TOUGE RUN",reward:2600,startX:-140,startZ:-165,checkpoints:[[-210,-280],[-280,-280],[-350,-280],[-280,-355],[-210,-280],[-280,-140],[-140,-140]]},{id:"apex_ring_run",name:"APEX RING EXPRESSWAY",reward:3e3,startX:420,startZ:40,checkpoints:[[420,-220],[420,-420],[0,-420],[-420,-420],[-420,0],[-420,420],[0,420],[420,420],[420,140]]}],t=new Ft(4.2,4.2,48,18,1,!0),n=new qn(4.8,.22,8,28);n.rotateX(Math.PI/2);for(let h of e){let u=this.getGroundHeight(h.startX,h.startZ),d=new Ze,f=new re(t,new Ue({color:"#00f0ff",transparent:!0,opacity:.24,side:At,blending:Vt,depthWrite:!1}));f.position.y=24;let p=new re(n,new Ue({color:"#00f0ff"}));p.position.y=.28,d.add(f,p),d.position.set(h.startX,u,h.startZ),this.group.add(d),this.races.push({...h,beacon:d})}this.checkpointGroup=new Ze;let i=new re(new Ft(5.6,5.6,65,20,1,!0),new Ue({color:"#38ef7d",transparent:!0,opacity:.28,side:At,blending:Vt,depthWrite:!1}));i.position.y=32.5;let r=new re(new qn(6.2,.32,10,32),new Ue({color:"#38ef7d"}));r.rotation.x=Math.PI/2,r.position.y=.4,this.checkpointGroup.add(i,r),this.checkpointGroup.visible=!1,this.group.add(this.checkpointGroup);let a=[{x:0,z:-420,yaw:Math.PI/2,name:"NORTH RING TRAP"},{x:420,z:-210,yaw:0,name:"RAINBOW BRIDGE TRAP"},{x:-420,z:210,yaw:0,name:"WEST BAY TRAP"}],o=new st(.55,8.2,.55),c=new st(24,.65,.65),l=new Ue({color:"#ffbe30"});for(let h of a){let u=new Ze,d=new re(o,l);d.position.set(-11.8,4.1,0);let f=new re(o,l);f.position.set(11.8,4.1,0);let p=new re(c,l);p.position.set(0,8.1,0),u.add(d,f,p),u.position.set(h.x,0,h.z),u.rotation.y=h.yaw,this.group.add(u),this.speedTraps.push({...h,cooldown:0,mesh:u})}}_buildSkidMarks(){this.skidMax=420;let e=new xt(.4,2.25);e.rotateX(-Math.PI/2);let t=new Ue({color:"#06070a",transparent:!0,opacity:.54,depthWrite:!1});this.skidInst=new Ot(e,t,this.skidMax),this.skidInst.frustumCulled=!1,this.skidDummy.position.set(0,-50,0),this.skidDummy.scale.set(.01,.01,.01),this.skidDummy.updateMatrix();for(let n=0;n<this.skidMax;n++)this.skidInst.setMatrixAt(n,this.skidDummy.matrix);this.skidInst.instanceMatrix.needsUpdate=!0,this.group.add(this.skidInst)}addSkidMark(e,t,n,i){this.skidInst&&(this.skidDummy.position.set(e,t+.075,n),this.skidDummy.rotation.set(0,i,0),this.skidDummy.scale.set(1,1,1),this.skidDummy.updateMatrix(),this.skidInst.setMatrixAt(this.skidIdx,this.skidDummy.matrix),this.skidIdx=(this.skidIdx+1)%this.skidMax,this.skidInst.instanceMatrix.needsUpdate=!0)}_buildTraffic(){[{axis:"z",coord:-140,dir:1,laneOff:4.5,pos:-260},{axis:"z",coord:-140,dir:-1,laneOff:-4.5,pos:180},{axis:"z",coord:0,dir:-1,laneOff:-4.5,pos:-220},{axis:"z",coord:140,dir:1,laneOff:4.5,pos:-100},{axis:"z",coord:420,dir:-1,laneOff:-5.5,pos:200},{axis:"z",coord:-420,dir:1,laneOff:5.5,pos:-200},{axis:"x",coord:0,dir:1,laneOff:-4.5,pos:-180},{axis:"x",coord:-140,dir:-1,laneOff:4.5,pos:240},{axis:"x",coord:140,dir:1,laneOff:-4.5,pos:-280},{axis:"x",coord:-420,dir:1,laneOff:-5.5,pos:80}].forEach((t,n)=>{let i=Es[n%4],r=Rs[n*3%Rs.length],a=vl(i,r);this.group.add(a.root);let o=t.axis==="z"?t.coord+t.laneOff:t.pos,c=t.axis==="z"?t.pos:t.coord+t.laneOff,l=t.axis==="z"?t.dir<0?0:Math.PI:t.dir>0?-Math.PI/2:Math.PI/2;a.root.position.set(o,0,c),a.root.rotation.set(0,l,0),this.traffic.push({type:i,rig:a,axis:t.axis,coord:t.coord,dir:t.dir,laneOff:t.laneOff,x:o,z:c,yaw:l,speedMs:14+n%4*3.5})})}applyTheme(e){let t=sn[e]||sn.night;this.waterMat.color.set(t.waterColor),this.roadMatNS.color.set(t.asphaltTint),this.roadMatEW.color.set(t.asphaltTint),this.interMat.color.set(t.asphaltTint),this.neonRailMatA.color.set(t.neonA),this.neonRailMatB.color.set(t.neonB),this.bridgeGlowMat.color.set(t.neonA),this.lampMat.color.set(t.lampColor),this.crownMat.color.set(t.id==="sunset"?"#ffe0b5":"#d6f2ff");let n=t.id==="night"?.94:t.id==="sunset"?.45:.3;for(let i of this.buildingMats)i.emissiveIntensity=n;this.storeMat.emissiveIntensity=t.id==="night"?.94:.42,this.roadMatNS.emissiveIntensity=t.id==="night"?.72:.25,this.roadMatEW.emissiveIntensity=t.id==="night"?.72:.25}resetEvents(){this.activeRace=null,this.checkpointGroup.visible=!1;for(let e of this.races)e.beacon.visible=!0;for(let e of this.bottles)e.collected=!1,e.respawnTimer=0,e.x=e.baseX,e.z=e.baseZ,e.mesh.position.set(e.x,e.baseY+1.05,e.z),e.mesh.visible=!0;for(let e of this.speedTraps)e.cooldown=0;if(this.skidInst){this.skidDummy.position.set(0,-50,0),this.skidDummy.scale.set(.01,.01,.01),this.skidDummy.updateMatrix();for(let e=0;e<this.skidMax;e++)this.skidInst.setMatrixAt(e,this.skidDummy.matrix);this.skidInst.instanceMatrix.needsUpdate=!0,this.skidIdx=0}}update(e,t,n,i,r,a){for(let o of this.traffic)o.axis==="z"?(o.z+=o.dir*o.speedMs*e,o.z>425&&(o.z=-425),o.z<-425&&(o.z=425)):(o.x+=o.dir*o.speedMs*e,o.x>425&&(o.x=-425),o.x<-425&&(o.x=425)),o.rig.root.position.set(o.x,this.getGroundHeight(o.x,o.z),o.z);for(let o of this.bottles){if(o.collected){o.respawnTimer-=e,o.respawnTimer<=0&&(o.collected=!1,o.x=o.baseX,o.z=o.baseZ,o.mesh.visible=!0);continue}let c=n-o.x,l=i-o.z,h=c*c+l*l;h<81&&(o.x+=c*Math.min(1,e*6.5),o.z+=l*Math.min(1,e*6.5));let u=this.getGroundHeight(o.x,o.z);o.mesh.position.set(o.x,u+1.05+Math.sin(t*4.2+o.baseX)*.22,o.z),o.mesh.rotation.y+=e*3.2,h<9.5&&(o.collected=!0,o.respawnTimer=18,o.mesh.visible=!1,a.onBottle?.(o))}for(let o of this.speedTraps){o.cooldown>0&&(o.cooldown-=e);let c=Math.hypot(n-o.x,i-o.z);o.cooldown<=0&&c<12.5&&r>120&&(o.cooldown=12,a.onSpeedTrap?.(o,Math.round(r)))}if(this.activeRace){this.activeRace.timer+=e,this.checkpointGroup.rotation.y=t*2.2;let[o,c]=this.activeRace.race.checkpoints[this.activeRace.cpIdx];if(Math.hypot(n-o,i-c)<10.5)if(this.activeRace.cpIdx++,this.activeRace.cpIdx>=this.activeRace.race.checkpoints.length){let l=this.activeRace;this.activeRace=null,this.checkpointGroup.visible=!1;for(let h of this.races)h.beacon.visible=!0;a.onRaceComplete?.(l.race,l.timer)}else{let[l,h]=this.activeRace.race.checkpoints[this.activeRace.cpIdx];this.checkpointGroup.position.set(l,this.getGroundHeight(l,h),h),a.onCheckpoint?.(this.activeRace.cpIdx,this.activeRace.race.checkpoints.length)}}else for(let o of this.races)if(o.beacon.visible=!0,o.beacon.rotation.y=t*1.4,Math.hypot(n-o.startX,i-o.startZ)<6.5){this.activeRace={race:o,cpIdx:0,timer:0};for(let h of this.races)h.beacon.visible=!1;let[c,l]=o.checkpoints[0];this.checkpointGroup.position.set(c,this.getGroundHeight(c,l),l),this.checkpointGroup.visible=!0,a.onRaceStart?.(o);break}}resolveCollisions(e,t,n=1.55){let i=e,r=t,a=!1,o=0,c=0,l=Zn.BOUND-n-.8;i<-l&&(i=-l,a=!0,o=1),i>l&&(i=l,a=!0,o=-1),r<-l&&(r=-l,a=!0,c=1),r>l&&(r=l,a=!0,c=-1);for(let h of this.colliders){let u=Math.max(h.minX,Math.min(i,h.maxX)),d=Math.max(h.minZ,Math.min(r,h.maxZ)),f=i-u,p=r-d,v=f*f+p*p;if(v<n*n)if(a=!0,v>1e-6){let g=Math.sqrt(v),m=n-g,y=f/g,_=p/g;i+=y*m,r+=_*m,o=y,c=_}else{let g=Math.abs(i-h.minX),m=Math.abs(h.maxX-i),y=Math.abs(r-h.minZ),_=Math.abs(h.maxZ-r),x=Math.min(g,m,y,_);x===g?(i=h.minX-n,o=-1):x===m?(i=h.maxX+n,o=1):x===y?(r=h.minZ-n,c=-1):(r=h.maxZ+n,c=1)}}return{x:i,z:r,hit:a,hitNx:o,hitNz:c}}sampleRamp(e,t){for(let n of this.ramps){let i=e-n.x,r=t-n.z,a=Math.cos(-n.yaw),o=Math.sin(-n.yaw),c=i*a-r*o,l=i*o+r*a;if(Math.abs(c)<n.width*.52){let h=n.length*.5-l;if(h>=0&&h<=n.length+1.8)return{ramp:n,rel:h,lx:c,y:n.baseY+Math.min(n.height,h/n.length*n.height)}}}return null}getDistrictName(e,t){return e>130&&t>130?"HARBOR DRIFT PARK":e<-130&&t<-130?"MOUNT AKINA TOUGE":Math.abs(e)>370||Math.abs(t)>370?"APEX RING EXPRESSWAY":Math.abs(e)<165&&Math.abs(t)<165?"TOKYO DOWNTOWN":"SHUTO BAY DISTRICT"}};var od=3500;function Yv(){let s=Es.reduce((t,n)=>t+n.weight,0),e=Math.random()*s;for(let t of Es)if(e-=t.weight,e<=0)return t;return Es[0]}var El=class{constructor(e,t={}){this.container=e,this.cb=t,this.renderer=new ol({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=tt,this.renderer.toneMapping=Ca,this.renderer.toneMappingExposure=1.18,this.renderer.shadowMap.enabled=!1,this.container.appendChild(this.renderer.domElement),this.scene=new ea,this.camera=new Jt(62,16/9,.25,700),this.hemi=new Ma("#5882f0","#1b112c",1),this.scene.add(this.hemi),this.ambient=new Ea("#7b92db",.95),this.scene.add(this.ambient),this.sun=new Xi("#a8c8ff",1.65),this.sun.position.set(30,58,-80),this.scene.add(this.sun),this.rim=new Xi("#ff2ca8",1.35),this.rim.position.set(-35,18,40),this.scene.add(this.rim),this.envMapCache={},this.world=new wl(this.scene),this.openWorld=new Tl(this.scene),this.playerCar=null,this.customPlayerCar=null,this.rivals=[],this.trafficPool=[],this.activeTraffic=[],this.knockedTraffic=[],this.trafficGroup=new Ze,this.scene.add(this.trafficGroup),this.propsGroup=new Ze,this.scene.add(this.propsGroup),this.ramps=[],this.bottles=[],this._initRampsAndBottles(),this._initVfx(),this.state="garage",this.mode="openworld",this.themeId="night",this.quality="auto",this.adaptiveDpr=1.45,this.fpsSamples=[],this.camMode=0,this.garageYaw=2.42,this.garagePitch=.21,this.garageDist=5.95,this.garageTargetYaw=2.42,this.garageAutoSpin=!0,this.input={gas:0,brake:0,steer:0,nitro:!1,handbrake:!1,autoGas:!1},this.time=0,this.resetRunState(),this.applyTheme("night"),this.setQuality("auto"),this.resize()}_initRampsAndBottles(){let e=pl(),t=new Ue({map:e,side:At}),n=new He({color:"#0c2340",metalness:.7,roughness:.3}),i=new Ue({color:"#00f2ff"}),r=()=>{let d=new Ze,f=new Gi;f.moveTo(0,0),f.lineTo(11.5,0),f.lineTo(11.5,2.05),f.closePath();let p=new us(f,{depth:3.1,bevelEnabled:!1});p.rotateY(Math.PI/2),p.translate(-1.55,0,5.75);let v=new re(p,n),g=Math.hypot(11.5,2.05),m=Math.atan2(2.05,11.5),y=new re(new xt(3.12,g),t);y.position.set(0,1.04,0),y.rotation.x=-Math.PI/2+m;let _=new re(new st(3.18,.14,.14),i);return _.position.set(0,2.05,-5.75),d.add(v,y,_),d.visible=!1,this.propsGroup.add(d),d};for(let d=0;d<3;d++)this.ramps.push({mesh:r(),s:-999,x:0,triggered:!1});let a=vr(),o=new He({color:"#00d4ff",emissive:"#0099ff",emissiveIntensity:.9,metalness:.5,roughness:.2}),c=new He({color:"#ffd000",emissive:"#ff8800",emissiveIntensity:.95,metalness:.7,roughness:.15}),l=new He({color:"#eef4ff",metalness:.9,roughness:.2}),h=new Ft(.28,.28,.96,12),u=new Ft(.14,.24,.24,10);for(let d=0;d<8;d++){let f=d%3===0,p=new Ze,v=new re(h,f?c:o),g=new re(u,l);g.position.y=.58;let m=new vn(new bn({map:a.white,color:f?"#ffcc33":"#00eeff",transparent:!0,opacity:.82,blending:Vt,depthWrite:!1}));m.scale.set(2.3,2.3,1),p.add(v,g,m),p.visible=!1,this.propsGroup.add(p),this.bottles.push({mesh:p,gold:f,s:-999,x:0,collected:!0})}}_initVfx(){let e=vr().white;this.shockwaveMesh=new re(new qn(1.6,.16,10,32),new Ue({color:"#e040ff",transparent:!0,opacity:0,blending:Vt,depthWrite:!1})),this.shockwaveMesh.visible=!1,this.scene.add(this.shockwaveMesh),this.shockwaveRingT=0,this.tailTrails=[];let t=new xt(.22,6.2);t.rotateX(-Math.PI/2);for(let n=0;n<2;n++){let i=new Ue({map:e,color:"#ff1f3a",transparent:!0,opacity:0,blending:Vt,depthWrite:!1,side:At}),r=new re(t,i);r.visible=!1,this.scene.add(r),this.tailTrails.push(r)}this.sparks=[],this.smoke=[],this.sparkGroup=new Ze,this.scene.add(this.sparkGroup);for(let n=0;n<46;n++){let i=new vn(new bn({map:e,color:"#ffd25a",transparent:!0,opacity:0,blending:Vt,depthWrite:!1}));i.visible=!1,this.sparkGroup.add(i),this.sparks.push({sprite:i,life:0,maxLife:.4,vx:0,vy:0,vz:0})}for(let n=0;n<24;n++){let i=new vn(new bn({map:e,color:"#cfd8ea",transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,this.sparkGroup.add(i),this.smoke.push({sprite:i,life:0,maxLife:.55,vx:0,vy:0,vz:0})}}_spawnSpark(e,t,n,i,r,a,o="#ffd25a"){let c=this.sparks.find(l=>l.life<=0);c&&(c.life=.28+Math.random()*.24,c.maxLife=c.life,c.vx=i,c.vy=r,c.vz=a,c.sprite.position.set(e,t,n),c.sprite.material.color.set(o),c.sprite.scale.set(.36,.36,1),c.sprite.visible=!0)}_spawnSmoke(e,t,n,i,r,a){let o=this.smoke.find(c=>c.life<=0);o&&(o.life=.38+Math.random()*.26,o.maxLife=o.life,o.vx=i,o.vy=r,o.vz=a,o.sprite.position.set(e,t,n),o.sprite.scale.set(.58,.58,1),o.sprite.visible=!0)}_updateParticles(e){let t=this.mode==="openworld";for(let n of this.sparks){if(n.life<=0)continue;if(n.life-=e,n.life<=0){n.sprite.visible=!1;continue}n.vy-=14*e,n.sprite.position.x+=n.vx*e,n.sprite.position.y+=n.vy*e,n.sprite.position.z+=(t?n.vz:n.vz+this.speedMs*.35)*e;let i=n.life/n.maxLife;n.sprite.material.opacity=i,n.sprite.scale.setScalar(.18+i*.32)}for(let n of this.smoke){if(n.life<=0)continue;if(n.life-=e,n.life<=0){n.sprite.visible=!1;continue}n.sprite.position.x+=n.vx*e,n.sprite.position.y+=n.vy*e,n.sprite.position.z+=(t?n.vz:n.vz+this.speedMs*.65)*e;let i=n.life/n.maxLife;n.sprite.material.opacity=i*(t?.48:.36),n.sprite.scale.setScalar((t?.72:.55)+(1-i)*(t?2.2:1.5))}if(this.shockwaveRingT>0){this.shockwaveRingT=Math.max(0,this.shockwaveRingT-e*1.9);let n=1-this.shockwaveRingT;this.shockwaveMesh.visible=this.shockwaveRingT>0,t?(this.shockwaveMesh.position.set(this.owX,this.playerY+.7,this.owZ),this.shockwaveMesh.rotation.y=this.owHeading):(this.shockwaveMesh.position.set(this.playerX,this.playerY+.7,.6),this.shockwaveMesh.rotation.y=0),this.shockwaveMesh.scale.setScalar(.7+n*4.2),this.shockwaveMesh.material.opacity=this.shockwaveRingT*.88}}_ensureEnvMap(e){this.envMapCache[e]||(this.envMapCache[e]=xm(this.renderer,sn[e]||sn.night)),this.scene.environment=this.envMapCache[e]}applyTheme(e){this.themeId=sn[e]?e:"night";let t=sn[this.themeId];this._ensureEnvMap(this.themeId),this.world.applyTheme(this.themeId),this.openWorld?.applyTheme(this.themeId),this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.ambient.color.set(t.ambientColor),this.ambient.intensity=t.ambientIntensity,this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.sun.position.set(...t.sunPos),this.rim.color.set(t.rimColor),this.rim.intensity=t.rimIntensity,this.rim.position.set(...t.rimPos),this.renderer.setClearColor(t.fogColor)}setQuality(e){this.quality=e;let t=window.devicePixelRatio||1;e==="low"?this.renderer.setPixelRatio(1):e==="med"?this.renderer.setPixelRatio(Math.min(t,1.4)):e==="high"?this.renderer.setPixelRatio(Math.min(t,2)):(this.adaptiveDpr=Math.min(t,1.45),this.renderer.setPixelRatio(this.adaptiveDpr)),this.resize()}resize(){let e=Math.max(1,this.container.clientWidth||window.innerWidth),t=Math.max(1,this.container.clientHeight||window.innerHeight);this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width=`${e}px`,this.renderer.domElement.style.height=`${t}px`;let n=e/t;this.camera.aspect=n,this.baseFov=n<1?Math.min(82,62/Math.pow(n,.36)):62,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}async setPlayerCar(e,t={}){this._carLoadSeq=(this._carLoadSeq||0)+1;let n=this._carLoadSeq;this.upgrades=t.upgrades||{engine:0,turbo:0,handling:0,brakes:0};let i=await rd(e,t);return n!==this._carLoadSeq?null:(this.playerCar&&this.scene.remove(this.playerCar.root),this.customPlayerCar=null,this.playerCar=i,this.playerCar.root.position.set(this.state==="garage"?0:this.playerX,this.state==="garage"?0:this.playerY,0),this.scene.add(this.playerCar.root),i)}setCustomGLBCar(e){this._carLoadSeq=(this._carLoadSeq||0)+1,this.playerCar&&this.scene.remove(this.playerCar.root),this.customPlayerCar=e,this.playerCar=e,this.playerCar.root.position.set(0,0,0),this.scene.add(this.playerCar.root)}_clearRivals(){for(let e of this.rivals)e.rig?.root&&this.scene.remove(e.rig.root);this.rivals=[]}async _buildRivalPack(e){this._rivalLoadSeq=(this._rivalLoadSeq||0)+1;let t=this._rivalLoadSeq;if(this._clearRivals(),this.mode!=="race")return;let n=[{id:"lamborghini",paint:"#ff5500",glow:"#ff8c00",skill:.94,lane:2,s:18},{id:"gtr_r34",paint:"stock",glow:"#00c8ff",skill:.89,lane:0,s:36},{id:"porsche_911",paint:"#5ce010",glow:"#5eff1a",skill:.91,lane:3,s:56},{id:"bmw_m3gtr",paint:"#f7c600",glow:"#2b6cff",skill:.86,lane:1,s:78},{id:"ferrari_laferrari",paint:"#d9111c",glow:"#ff1c30",skill:.96,lane:2,s:102}],i=e==="mclaren"?"honda_nsx":"mclaren",r=n.map(a=>({...a,id:a.id===e?i:a.id,x:yt.LANE_CENTERS[a.lane],targetX:yt.LANE_CENTERS[a.lane],speedMs:42,stunTimer:0,weaveTimer:1.5+Math.random()*2.5,rig:null}));this.rivals=r,await Promise.all(r.map(async a=>{try{let o=await rd(a.id,{paintHex:a.paint,rimStyle:"chrome",glowHex:a.glow});if(t!==this._rivalLoadSeq||this.mode!=="race"||this.state==="garage")return;a.rig=o,o.root.visible=!0,this.scene.add(o.root)}catch{}}))}resetRunState(){this.playerS=0,this.playerX=yt.LANE_CENTERS[1],this.playerY=0,this.playerVy=0,this.onRamp=!1,this.airborne=!1,this.airTime=0,this.airYaw=0,this.airRoll=0,this.suspY=0,this.suspVy=0,this.suspPitch=0,this.suspPitchV=0,this.suspRoll=0,this.suspRollV=0,this.playerVx=0,this.steerSmooth=0,this.carYaw=0,this.speedMs=0,this.gear=1,this.rpmNorm=.14,this.nitro=100,this.nitroMax=100,this.nitroLevel=0,this.shockwaveActive=!1,this.steerVisual=0,this.bodyRoll=0,this.bodyPitch=0,this.camShake=0,this.camX=this.playerX*.9,this.camY=2.4,this.camLookX=this.playerX*.96,this.camLookY=.58,this.camRoll=0,this.camFovCurrent=this.baseFov||62,this.smoothDt=.016,this.score=0,this.combo=0,this.comboTimer=0,this.nearMisses=0,this.knockdowns=0,this.maxSpeedKmh=0,this.lives=3,this.invulnTimer=0,this.driftAmount=0,this.raceTime=0,this.countdownTimer=0,this.lastBeepStep=4,this.scrapeCooldown=0,this.finishS=this.mode==="race"?od:null,this.racePos=6,this.lastAnnouncedPos=6,this.nextRampS=145,this.nextBottleS=75,this.owX=0,this.owZ=42,this.owHeading=0,this.owVx=0,this.owVz=0,this.owYawRate=0,this.owCamHeading=0,this.owCamPosX=0,this.owCamPosY=2.6,this.owCamPosZ=48.5,this.owDriftAngle=0,this.owDriftPoints=0,this.owDriftTimer=0,this.owReverse=!1,this.owDist=0,this.owLastDistrict="TOKYO DOWNTOWN",this.owActiveRamp=null;for(let e of this.activeTraffic)e.mesh.root.visible=!1,this.trafficPool.push(e);this.activeTraffic=[];for(let e of this.knockedTraffic)e.mesh.root.visible=!1,e.mesh.root.rotation.set(0,0,0),this.trafficPool.push(e);this.knockedTraffic=[];for(let e of this.ramps)e.mesh.visible=!1,e.s=-999,e.triggered=!1;for(let e of this.bottles)e.mesh.visible=!1,e.s=-999,e.collected=!0;for(let e of this.tailTrails)e.visible=!1;this.shockwaveMesh.visible=!1,this.shockwaveRingT=0}triggerShockwaveAttempt(){if(this.state!=="racing")return!1;if(this.shockwaveActive)return!0;let e=this.mode==="openworld"?Math.hypot(this.owVx,this.owVz):this.speedMs;return this.nitro>=this.nitroMax*.65&&e>10?(this.shockwaveActive=!0,this.shockwaveRingT=1,this.camShake=Math.max(this.camShake,.45),this.cb.onShockwave?.(),!0):!1}teleportOpenWorld(e="drift"){if(this.mode!=="openworld")return;let t={downtown:{x:0,z:42,h:0,label:"TOKYO DOWNTOWN"},drift:{x:280,z:280,h:Math.PI*.25,label:"HARBOR DRIFT PARK"},touge:{x:-280,z:-200,h:0,label:"MOUNT AKINA TOUGE"},stunt:{x:-280,z:-200,h:0,label:"MOUNT AKINA TOUGE"},ring:{x:420,z:120,h:0,label:"APEX RING EXPRESSWAY"}},n=t[e]||t.drift,i=this.openWorld.getGroundHeight(n.x,n.z);this.owX=n.x,this.owZ=n.z,this.owHeading=n.h,this.owCamHeading=n.h,this.owVx=0,this.owVz=0,this.owYawRate=0,this.playerY=i,this.playerVy=0,this.airborne=!1,this.owCamPosX=n.x+Math.sin(n.h)*6.5,this.owCamPosZ=n.z+Math.cos(n.h)*6.5,this.owCamPosY=i+2.6,this.owLastDistrict=n.label,this.cb.onDistrict?.(n.label)}enterGarage(){this.state="garage",this.resetRunState(),this._clearRivals(),this.openWorld?.setVisible(!1),this.world.group.visible=!0,this.world.skyDome.position.set(0,0,0),this.world.setGarageMode(!0),this.trafficGroup.visible=!1,this.propsGroup.visible=!1,this.playerCar&&(this.playerCar.root.position.set(0,0,0),this.playerCar.root.rotation.set(0,0,0),this.playerCar.bodyTilt.rotation.set(0,0,0),this.playerCar.root.visible=!0,this.playerCar.setNitro(0,0),this.playerCar.setBraking(!1)),this.garageAutoSpin=!0}startRace(e,t={engine:0,turbo:0,handling:0,brakes:0}){if(!this.playerCar)return!1;this.mode=e||"openworld",this.upgrades=t,this.resetRunState();let n=this.playerCar.spec.physics;if(this.nitro=n.nitroCapacity+t.turbo*16,this.nitroMax=this.nitro,this.mode==="openworld")return this._clearRivals(),this.world.setGarageMode(!1),this.world.group.visible=!1,this.world.garageGroup.visible=!1,this.world.skyDome.visible=!0,this.trafficGroup.visible=!1,this.propsGroup.visible=!1,this.openWorld.setVisible(!0),this.openWorld.applyTheme(this.themeId),this.openWorld.resetEvents(),this.state="racing",this.countdownTimer=0,this.playerCar&&(this.playerCar.root.visible=!0,this.playerCar.root.position.set(this.owX,0,this.owZ),this.playerCar.root.rotation.set(0,this.owHeading,0),this.playerCar.bodyTilt.rotation.set(0,0,0)),this.owCamPosX=this.owX,this.owCamPosY=2.55,this.owCamPosZ=this.owZ+6.4,this.world.skyDome.position.set(this.owX,0,this.owZ),this.cb.onDistrict?.("TOKYO DOWNTOWN \xB7 FREE ROAM"),!0;if(this.openWorld.setVisible(!1),this.world.group.visible=!0,this.world.skyDome.position.set(0,0,0),this.world.setGarageMode(!1),this.trafficGroup.visible=!0,this.propsGroup.visible=!0,this._buildRivalPack(this.playerCar.spec.id),this.mode==="rush")for(let i=88;i<330;i+=62)this._spawnTrafficWave(i,1);else if(this.mode==="cruise")for(let i=110;i<330;i+=85)this._spawnTrafficWave(i,1);else this._spawnTrafficWave(260,1);return this._scheduleRampsAndBottles(),this.state="countdown",this.countdownTimer=3,this.lastBeepStep=4,this.camX=this.playerX*.9,this.camLookX=this.playerX*.96,this.playerCar&&(this.playerCar.root.visible=!0,this.playerCar.root.position.set(this.playerX,0,0),this.playerCar.root.rotation.set(0,0,0)),this.world.update(this.playerS,this.finishS),this._syncTrafficVisuals(),this._syncRampsAndBottles(0),!0}cycleCamera(){return this.camMode=(this.camMode+1)%4,["CHASE LOW","CHASE WIDE","HOOD CAM","BUMPER CAM"][this.camMode]}pause(){(this.state==="racing"||this.state==="countdown")&&(this.prevState=this.state,this.state="paused")}resume(){this.state==="paused"&&(this.state=this.prevState||"racing")}_getEffectivePhysics(){let e=this.playerCar.spec.physics,t=this.upgrades||{engine:0,turbo:0,handling:0,brakes:0};return{maxSpeedMs:(e.maxSpeedKmh+t.engine*14)/3.6,accelRate:e.accelRate*(1+t.engine*.08),brakeRate:e.brakeRate*(1+t.brakes*.12),steerSpeed:e.steerSpeed*(1+t.handling*.07),grip:Math.min(.99,e.grip+t.handling*.015),nitroPower:e.nitroPower+t.turbo*.05,shockwavePower:(e.shockwavePower||1.46)+t.turbo*.06,nitroDrain:e.nitroDrain*Math.max(.75,1-t.turbo*.06),nitroRegen:e.nitroRegen+t.turbo*1.1,gears:e.gears,redlineRpm:e.redlineRpm}}_scheduleRampsAndBottles(){for(;this.nextRampS<this.playerS+yt.MAX_Z_AHEAD-10;){let e=this.ramps.find(t=>t.s<this.playerS+yt.MIN_Z_BEHIND);if(!e)break;if(!Ka(this.nextRampS)&&!Ka(this.nextRampS+25)){let t=Math.floor(Math.random()*yt.LANES);e.s=this.nextRampS,e.x=yt.LANE_CENTERS[t],e.triggered=!1,e.mesh.visible=!0}this.nextRampS+=155+Math.random()*85}for(;this.nextBottleS<this.playerS+yt.MAX_Z_AHEAD-10;){let e=this.bottles.find(n=>n.collected||n.s<this.playerS+yt.MIN_Z_BEHIND);if(!e)break;let t=Math.floor(Math.random()*yt.LANES);e.s=this.nextBottleS,e.x=yt.LANE_CENTERS[t],e.collected=!1,e.mesh.visible=!0,this.nextBottleS+=62+Math.random()*44}}_syncRampsAndBottles(e){let t=!1;for(let n of this.ramps){let i=n.s-this.playerS,r=i>=yt.MIN_Z_BEHIND-8&&i<=yt.MAX_Z_AHEAD;if(n.mesh.visible=r,r){let a=this.world.sampleOffset(i),o=Math.cos(a.yaw),c=Math.sin(a.yaw);n.mesh.position.set(a.x+n.x*o,a.y,-i+n.x*c),n.mesh.rotation.set(a.pitch*.5,-a.yaw,0)}if(this.state==="racing"&&!n.triggered&&Math.abs(this.playerX-n.x)<1.75){let a=this.playerS-(n.s-5.75);if(a>=0&&a<=13.5&&!this.airborne){let o=Math.min(2.05,a/11.5*2.05);if(this.playerY<=o+.55&&(t=!0,this.playerY=o,this.suspY*=.65,a>=9.2)){n.triggered=!0,t=!1,this.airborne=!0,this.airTime=0;let c=this.playerX-n.x,l=this.steerVisual*.28+c*.14;Math.abs(l)<.14&&(l=(c>=0?1:-1)*(.15+Math.random()*.06)),this.airRoll=Math.max(-.34,Math.min(.34,l)),this.airYaw=Math.max(-.2,Math.min(.2,this.carYaw+this.airRoll*.25)),this.playerVy=Math.min(9.6,Math.max(4.4,3.5+this.speedMs*.064)),this.nitro=Math.min(this.nitroMax,this.nitro+18),this.cb.onJump?.()}}}}this.onRamp=t,this.state==="racing"&&!this.onRamp&&!this.airborne&&this.playerY>.02&&(this.airborne=!0,this.airTime=0,this.airRoll=Math.max(-.3,Math.min(.3,this.steerVisual*.3||.16)),this.airYaw=this.carYaw,this.playerVy=Math.min(3.2,this.speedMs*.025));for(let n of this.bottles){if(n.collected){n.mesh.visible=!1;continue}let i=n.s-this.playerS,r=i>=yt.MIN_Z_BEHIND&&i<=yt.MAX_Z_AHEAD;if(n.mesh.visible=r,this.state==="racing"&&i>-2&&i<14&&Math.abs(this.playerX-n.x)<3.6&&this.playerY<3.5&&(n.x+=(this.playerX-n.x)*Math.min(1,e*8.5)),r){let a=this.world.sampleOffset(i),o=Math.cos(a.yaw),c=Math.sin(a.yaw),l=.95+Math.sin(this.time*4.2+n.s*.1)*.22;n.mesh.position.set(a.x+n.x*o,a.y+l,-i+n.x*c),n.mesh.rotation.y+=e*3.2}if(this.state==="racing"&&Math.abs(this.playerS-n.s)<4.6&&Math.abs(this.playerX-n.x)<2.35&&this.playerY<3.4){n.collected=!0,n.mesh.visible=!1;let a=n.gold?50:25;this.nitro=Math.min(this.nitroMax,this.nitro+a),this.score+=n.gold?400:150;for(let o=0;o<10;o++)this._spawnSpark(this.playerX,.85,-1,(Math.random()-.5)*7,2+Math.random()*4,(Math.random()-.5)*4,n.gold?"#ffd230":"#00f2ff");this.cb.onPickup?.({gold:n.gold,add:a})}}}_getOrCreateTraffic(e){let t=this.trafficPool.findIndex(r=>r.type.id===e.id);if(t>=0){let r=this.trafficPool.splice(t,1)[0];return r.mesh.root.visible=!0,r.mesh.root.rotation.set(0,0,0),r.mesh.setSignal(0,!1),r}let n=Rs[Math.floor(Math.random()*Rs.length)],i=vl(e,n);return this.trafficGroup.add(i.root),{type:e,mesh:i,s:0,x:0,lane:0,targetLane:0,speedMs:30,nearMissed:!1,signalTimer:0,cooldown:0}}_spawnTrafficWave(e,t=2){let n=[0,1,2,3];for(let a=n.length-1;a>0;a--){let o=Math.floor(Math.random()*(a+1));[n[a],n[o]]=[n[o],n[a]]}let i=Math.min(3,Math.max(1,t)),r=0;for(let a of n){if(r>=i)break;let o=yt.LANE_CENTERS[a];if(this.activeTraffic.some(p=>Math.abs(p.x-o)<2.3&&Math.abs(p.s-e)<28)||this.ramps.some(p=>Math.abs(p.x-o)<2.2&&Math.abs(p.s-e)<18))continue;let h=Yv();if(h.id==="bus"&&a<2)continue;let u=h.speedMin+Math.random()*(h.speedMax-h.speedMin),d=(3-a)*7,f=this._getOrCreateTraffic(h);f.lane=a,f.targetLane=a,f.x=o,f.s=e+(Math.random()-.5)*6,f.speedMs=(u+d)/3.6,f.nearMissed=!1,f.signalTimer=0,f.cooldown=3+Math.random()*5,this.activeTraffic.push(f),r++}}_updateTraffic(e){let t=this.mode==="race"?2:this.mode==="cruise"?4:Math.min(8,5+Math.floor(this.playerS/1200));if(this.activeTraffic.length<t){let i=this.activeTraffic.reduce((o,c)=>Math.max(o,c.s),this.playerS+180),r=this.mode==="race"?115:58,a=Math.max(this.playerS+255,i+r+Math.random()*30);a<this.playerS+350&&this._spawnTrafficWave(a,1)}let n=Math.floor(this.time*4.5)%2===0;for(let i=this.activeTraffic.length-1;i>=0;i--){let r=this.activeTraffic[i];if(r.s+=r.speedMs*e,r.cooldown-=e,r.signalTimer<=0&&r.lane===r.targetLane&&r.cooldown<=0&&r.type.id!=="bus"){let a=r.s-this.playerS;if(a>55&&a<200&&Math.random()<e*.12){let o=Math.random()<.5?-1:1,c=r.lane+o;if(c>=0&&c<yt.LANES){let l=yt.LANE_CENTERS[c];this.activeTraffic.some(u=>u!==r&&Math.abs(u.x-l)<2.3&&Math.abs(u.s-r.s)<28)||(r.targetLane=c,r.signalTimer=1.1)}}r.cooldown=5+Math.random()*5}if(r.signalTimer>0)r.signalTimer-=e,r.mesh.setSignal(r.targetLane-r.lane,n);else if(r.targetLane!==r.lane){let a=yt.LANE_CENTERS[r.targetLane],o=a-r.x,c=Math.sign(o)*Math.min(Math.abs(o),2.4*e);r.x+=c,r.mesh.setSignal(Math.sign(o),n),Math.abs(a-r.x)<.04&&(r.x=a,r.lane=r.targetLane,r.mesh.setSignal(0,!1))}r.s<this.playerS+yt.MIN_Z_BEHIND-8&&(r.mesh.root.visible=!1,this.trafficPool.push(r),this.activeTraffic.splice(i,1))}for(let i=this.knockedTraffic.length-1;i>=0;i--){let r=this.knockedTraffic[i];r.life-=e,r.vy-=22*e,r.mesh.root.position.x+=r.vx*e,r.mesh.root.position.y+=r.vy*e,r.mesh.root.position.z+=r.vz*e,r.mesh.root.rotation.x+=r.rx*e,r.mesh.root.rotation.y+=r.ry*e,r.mesh.root.rotation.z+=r.rz*e,r.life<=0&&(r.mesh.root.visible=!1,r.mesh.root.rotation.set(0,0,0),this.trafficPool.push(r),this.knockedTraffic.splice(i,1))}}_syncTrafficVisuals(){for(let e of this.activeTraffic){let t=e.s-this.playerS,n=t>=yt.MIN_Z_BEHIND-4&&t<=yt.MAX_Z_AHEAD+4;if(e.mesh.root.visible=n,!n)continue;let i=this.world.sampleOffset(t),r=Math.cos(i.yaw),a=Math.sin(i.yaw);e.mesh.root.position.set(i.x+e.x*r,i.y,-t+e.x*a),e.mesh.root.rotation.set(i.pitch*.6,-i.yaw,0)}}_updateRival(e){if(this.mode!=="race"||!this.rivals.length)return;let t=this.playerCar.spec.physics.maxSpeedKmh/3.6,n=0;for(let i of this.rivals){let r=i.s-this.playerS;if(i.stunTimer>0)i.stunTimer-=e,i.speedMs=Math.max(25,i.speedMs*(1-e*1.8));else{let c=t*(.76+i.skill*.17),l=Math.max(-14,Math.min(12,-r*.065)),h=Math.max(46,Math.min(t*1.04,c+l));i.speedMs+=(h-i.speedMs)*Math.min(1,e*1.5)}if(i.s+=i.speedMs*e,i.s>this.playerS&&n++,i.weaveTimer-=e,this.activeTraffic.find(c=>Math.abs(c.x-i.x)<2.2&&c.s>i.s&&c.s-i.s<46)||this.rivals.find(c=>c!==i&&Math.abs(c.x-i.x)<2.2&&c.s>i.s&&c.s-i.s<18)||i.weaveTimer<=0){let c=i.x,l=-1e9;for(let h of yt.LANE_CENTERS){let u=this.activeTraffic.filter(p=>Math.abs(p.x-h)<2.1&&p.s>i.s-4).reduce((p,v)=>Math.min(p,v.s-i.s),999),d=this.rivals.filter(p=>p!==i&&Math.abs(p.x-h)<2.1&&Math.abs(p.s-i.s)<16).length,f=u-d*240-Math.abs(h-i.x)*1.2+Math.random()*6;f>l&&(l=f,c=h)}i.targetX=c,i.weaveTimer=2.2+Math.random()*3}let o=i.targetX-i.x;if(i.x+=Math.sign(o)*Math.min(Math.abs(o),6.2*e),this.state==="racing"&&this.playerY<1){let c=Math.abs(this.playerX-i.x),l=Math.abs(this.playerS-i.s);if(c<1.8&&l<4.35)if(this.shockwaveActive){i.stunTimer=1.6;let h=(i.x>=this.playerX?1:-1)||1;i.targetX=Math.max(-5.55,Math.min(5.55,i.x+h*3.7)),this.knockdowns+=1,this.score+=500,this.nitro=Math.min(this.nitroMax,this.nitro+12),this.camShake=Math.max(this.camShake,.35);for(let u=0;u<16;u++)this._spawnSpark(i.x,.65,-2,(Math.random()-.5)*12,2+Math.random()*5,(Math.random()-.5)*6,"#e640ff");this.cb.onKnockdown?.({count:this.knockdowns})}else{let h=(this.playerX>=i.x?1:-1)||1;this.playerX+=h*.18,i.x-=h*.18,this.playerVx=h*4.2,this.camShake=Math.max(this.camShake,.22);for(let u=0;u<6;u++)this._spawnSpark((this.playerX+i.x)*.5,.55,0,h*4,2+Math.random()*3,2,"#ffd866");this.invulnTimer<=0&&(this.cb.onCrash?.(.38),this.invulnTimer=.45)}}if(i.rig){let c=i.s-this.playerS,l=c>=yt.MIN_Z_BEHIND-4&&c<=yt.MAX_Z_AHEAD;if(i.rig.root.visible=l,l){let h=this.world.sampleOffset(c),u=Math.cos(h.yaw),d=Math.sin(h.yaw);i.rig.root.position.set(h.x+i.x*u,h.y,-c+i.x*d),i.rig.root.rotation.set(h.pitch*.6,-h.yaw-o*.04,0),i.rig.spinWheels(i.speedMs*e,-o*.08),i.rig.setNitro(i.stunTimer>0?0:r<-24?2:r<-6?1:0,this.time)}}}this.racePos=n+1,this.state==="racing"&&this.racePos<this.lastAnnouncedPos&&this.cb.onOvertake?.({pos:this.racePos}),this.lastAnnouncedPos=this.racePos}_checkCollisionsAndNearMisses(e){let t=this.playerCar.spec.width*.38,n=this.playerCar.spec.length*.43,i=yt.ROAD_WIDTH/2-t+.02;this.scrapeCooldown=Math.max(0,this.scrapeCooldown-e),this.playerX<-i?(this.playerX=-i,this.playerVx<-1&&(this.playerVx=Math.abs(this.playerVx)*.25,this.speedMs*=.96,this.camShake=Math.max(this.camShake,.22),this.scrapeCooldown<=0&&(this.cb.onCrash?.(.35),this.scrapeCooldown=.25)),Math.random()<.75&&this._spawnSpark(this.playerX-t,this.playerY+.45,.4,2+Math.random()*4,2+Math.random()*3,2)):this.playerX>i&&(this.playerX=i,this.playerVx>1&&(this.playerVx=-Math.abs(this.playerVx)*.25,this.speedMs*=.96,this.camShake=Math.max(this.camShake,.22),this.scrapeCooldown<=0&&(this.cb.onCrash?.(.35),this.scrapeCooldown=.25)),Math.random()<.75&&this._spawnSpark(this.playerX+t,this.playerY+.45,.4,-(2+Math.random()*4),2+Math.random()*3,2));for(let r=this.activeTraffic.length-1;r>=0;r--){let a=this.activeTraffic[r],o=a.type.width*.45,c=a.type.length*.47,l=Math.abs(this.playerX-a.x),h=Math.abs(this.playerS-a.s),u=t+o-l,d=n+c-h;if(!(this.playerY>a.type.height*.85)){if(u>0&&d>0){if(this.shockwaveActive){this.activeTraffic.splice(r,1);let f=(a.x>=this.playerX?1:-1)||1;a.vx=f*(14+Math.random()*8),a.vy=9+Math.random()*6,a.vz=-18,a.rx=(Math.random()-.5)*9,a.ry=f*7,a.rz=f*10,a.life=1.1,this.knockedTraffic.push(a),this.knockdowns+=1,this.score+=500,this.nitro=Math.min(this.nitroMax,this.nitro+12),this.camShake=Math.max(this.camShake,.42);for(let p=0;p<22;p++)this._spawnSpark(a.x,.7,-2,(Math.random()-.5)*14,3+Math.random()*7,(Math.random()-.5)*8,p%2===0?"#e640ff":"#ffe27a");this.cb.onKnockdown?.({count:this.knockdowns});continue}if(u<d*.65){let f=this.playerX>=a.x?1:-1;this.playerX+=f*(u+.16),this.playerVx=f*6.5,this.speedMs*=.86,this.camShake=Math.max(this.camShake,.38);for(let p=0;p<10;p++)this._spawnSpark(this.playerX-f*t,.55,(Math.random()-.5)*1.6,f*(2+Math.random()*5),2+Math.random()*4,(Math.random()-.5)*3);this.invulnTimer<=0&&(this.cb.onCrash?.(.55),this.combo=0,this.invulnTimer=.55)}else{this.playerS=a.s-(n+c)-.65;let f=this.speedMs;this.speedMs=Math.min(this.speedMs*.42,a.speedMs*.82),this.camShake=Math.max(this.camShake,.65);for(let p=0;p<18;p++)this._spawnSpark(this.playerX+(Math.random()-.5)*1.4,.6,-n,(Math.random()-.5)*9,3+Math.random()*5,2+Math.random()*5,p%3===0?"#ff6a22":"#ffe27a");if(this.invulnTimer<=0){let p=f-a.speedMs>18;this.cb.onCrash?.(p?1:.72),this.combo=0,this.comboTimer=0,this.invulnTimer=1.25,this.mode==="rush"&&p&&(this.lives-=1,this.lives<=0&&(this.state="gameover",this.cb.onFinish?.({won:!1,reason:"crash"})))}}a.nearMissed=!0}else if(!a.nearMissed&&this.speedMs>28&&this.playerS>a.s+c*.6&&l<t+o+1.15&&this.playerS-a.s<c+n+5.2){a.nearMissed=!0,this.nearMisses+=1,this.combo=Math.min(12,this.combo+1),this.comboTimer=4.2;let f=200*this.combo;this.score+=f,this.nitro=Math.min(this.nitroMax,this.nitro+15),this.camShake=Math.max(this.camShake,.14),this.cb.onNearMiss?.({pts:f,combo:this.combo})}}}}_updateTaillightTrails(e){if(!this.playerCar||this.state!=="racing"||this.camMode>=2){for(let a of this.tailTrails)a.visible=!1;return}let t=Math.max(0,Math.min(.82,(e-165)/210+(this.nitroLevel===2?.45:this.nitroLevel===1?.22:0))),n=.65+e/420*1.45+(this.nitroLevel===2?.75:0),i=this.nitroLevel===2?"#e240ff":this.nitroLevel===1?"#00d8ff":"#ff1f3a",r=this.playerCar.tailPos||[[-.6,.7,2.3],[.6,.7,2.3]];for(let a=0;a<2;a++){let o=this.tailTrails[a];if(o.visible=t>.04,!o.visible)continue;let[c,l,h]=r[a];o.position.set(this.playerX+c,this.playerY+l,h+3.1*n),o.scale.set(this.nitroLevel===2?1.55:1,1,n),o.material.color.set(i),o.material.opacity=t}}_updateGarageCamera(e){this.garageAutoSpin&&(this.garageTargetYaw+=e*.34),this.garageYaw+=(this.garageTargetYaw-this.garageYaw)*Math.min(1,e*6.5);let t=this.camera.aspect||1.6,n=t<.7?this.garageDist*1.62:t<1?this.garageDist*1.32:this.garageDist,i=Math.sin(this.garageYaw)*Math.cos(this.garagePitch)*n,r=Math.sin(this.garagePitch)*n+.82,a=Math.cos(this.garageYaw)*Math.cos(this.garagePitch)*n;this.camera.position.set(i,r,a),this.camera.lookAt(0,.62,.06),this.camera.fov=t<.7?56:t<1?50:42,this.camera.updateProjectionMatrix(),this.playerCar&&(this.playerCar.root.rotation.y=0,this.playerCar.root.position.y=Math.sin(this.time*1.6)*.008)}_updateRaceCamera(e,t){let n=Ml(this.playerS),i=Math.min(1,t/420),r=this.nitroLevel===2?16:this.nitroLevel===1?10:0,a=this.baseFov+i*10+r+(this.airborne?3.5:0);this.camFovCurrent+=(a-this.camFovCurrent)*(1-Math.exp(-5.5*e)),this.camera.fov=this.camFovCurrent,this.camera.updateProjectionMatrix(),this.camShake=Math.max(0,this.camShake-e*2.2);let o=(Math.random()-.5)*this.camShake*.36,c=(Math.random()-.5)*this.camShake*.24,l=this.playerY+this.suspY*.65;if(this.camMode===2)this.camera.position.set(this.playerX+o*.35,l+1.18+c*.35,-.35),this.camera.lookAt(this.playerX+n*240,l+.96,-34),this.camera.rotation.z=-this.bodyRoll*.22,this.playerCar&&(this.playerCar.root.visible=!0);else if(this.camMode===3)this.camera.position.set(this.playerX+o*.35,l+.68+c*.35,-1.95),this.camera.lookAt(this.playerX+n*260,l+.72,-38),this.camera.rotation.z=-this.bodyRoll*.18,this.playerCar&&(this.playerCar.root.visible=!1);else{this.playerCar&&(this.playerCar.root.visible=!0);let h=this.nitroLevel===2?.95:this.nitroLevel===1?.55:0,u=(this.camMode===0?6.15:8.05)+h,d=(this.camMode===0?2.38:3.4)+Math.max(0,this.playerY)*.52+this.suspY*.45,f=this.playerX*.91+this.playerVx*.045,p=this.playerX*.96+n*145,v=Math.max(0,this.playerY)*.48+.58+this.suspY*.3,g=1-Math.exp(-7.8*e),m=1-Math.exp(-7.2*e),y=1-Math.exp(-9.2*e);this.camX+=(f-this.camX)*g,this.camY+=(d-this.camY)*m,this.camLookX+=(p-this.camLookX)*y,this.camLookY+=(v-this.camLookY)*y,this.camRoll+=(-this.bodyRoll*.28-this.camRoll)*(1-Math.exp(-8.5*e)),this.camera.position.set(this.camX+o,this.camY+c,u),this.camera.lookAt(this.camLookX,this.camLookY,-24),this.camera.rotation.z=this.camRoll}}tick(e){let t=Math.max(.001,Math.min(e,.045));this.smoothDt=this.smoothDt?this.smoothDt*.65+t*.35:t;let n=this.smoothDt;if(this.time+=n,this.quality==="auto"&&this.state==="racing"&&(this.fpsSamples.push(e>0?1/e:60),this.fpsSamples.length>=45)){let x=this.fpsSamples.reduce((w,S)=>w+S,0)/this.fpsSamples.length;this.fpsSamples.length=0,x<32&&this.adaptiveDpr>1.15?(this.adaptiveDpr=Math.max(1.15,this.adaptiveDpr-.12),this.renderer.setPixelRatio(this.adaptiveDpr)):x>54&&this.adaptiveDpr<Math.min(window.devicePixelRatio||1,1.6)&&(this.adaptiveDpr=Math.min(window.devicePixelRatio||1,1.6,this.adaptiveDpr+.1),this.renderer.setPixelRatio(this.adaptiveDpr))}if(this.state==="garage")return this._updateGarageCamera(n),this.renderer.render(this.scene,this.camera),null;if(this.state==="countdown"){this.countdownTimer-=n;let x=Math.ceil(this.countdownTimer);x<this.lastBeepStep&&x>=1&&(this.lastBeepStep=x,this.cb.onCountdown?.(x));let w=Math.max(this.input.gas,this.input.autoGas?.5:0);this.rpmNorm=.22+w*.65*Math.abs(Math.sin(this.time*14));for(let S of this.rivals){if(!S.rig)continue;let b=S.s-this.playerS,M=this.world.sampleOffset(b),A=Math.cos(M.yaw),R=Math.sin(M.yaw);S.rig.root.visible=!0,S.rig.root.position.set(M.x+S.x*A,M.y,-b+S.x*R),S.rig.root.rotation.set(M.pitch*.6,-M.yaw,0)}return this.countdownTimer<=0&&(this.state="racing",this.cb.onCountdown?.(0)),this._updateRaceCamera(n,0),this.renderer.render(this.scene,this.camera),this.getHudSnapshot()}if(this.state==="paused"||this.state==="gameover"||this.state==="victory")return this._updateParticles(n*.3),(this.state==="victory"||this.state==="gameover")&&(this.speedMs=Math.max(0,this.speedMs-14*n),this.playerS+=this.speedMs*n,this.world.update(this.playerS,this.finishS),this._syncTrafficVisuals()),this.renderer.render(this.scene,this.camera),this.getHudSnapshot();if(!this.playerCar)return this.renderer.render(this.scene,this.camera),this.getHudSnapshot();if(this.mode==="openworld")return this._tickOpenWorld(n);this.raceTime+=n;let i=this._getEffectivePhysics(),r=this.input.brake>.2?0:this.input.autoGas?1:this.input.gas,a=this.input.brake>.1&&!this.airborne;(a||this.nitro<=1.2)&&(this.shockwaveActive=!1),this.shockwaveActive?(this.nitroLevel=2,this.nitro=Math.max(0,this.nitro-i.nitroDrain*1.42*n),this.nitro<=.5&&(this.shockwaveActive=!1)):this.input.nitro&&this.nitro>1.5&&this.speedMs>12&&!a?(this.nitroLevel=1,this.nitro=Math.max(0,this.nitro-i.nitroDrain*n)):(this.nitroLevel=0,this.nitro=Math.min(this.nitroMax,this.nitro+i.nitroRegen*n));let o=this.nitroLevel===2?i.shockwavePower:this.nitroLevel===1?i.nitroPower:1,c=i.maxSpeedMs*o;if(this.airborne)this.nitroLevel>0?this.speedMs+=i.accelRate*.35*n:this.speedMs-=(1.4+this.speedMs*.025)*n;else if(a)this.speedMs-=i.brakeRate*this.input.brake*n;else if(r>.05||this.shockwaveActive){let x=Math.min(1,this.speedMs/c),w=this.nitroLevel===2?2.15:this.nitroLevel===1?1.58:1,S=i.accelRate*(1-x*.7)*w*Math.max(r,this.shockwaveActive?1:0);this.speedMs+=S*n}else this.speedMs-=(4.5+this.speedMs*.1)*n;this.speedMs=Math.max(0,Math.min(c,this.speedMs));let l=this.speedMs*3.6;this.maxSpeedKmh=Math.max(this.maxSpeedKmh,l);let h=this.input.steer;if(this.airborne)this.steerSmooth*=Math.exp(-5.5*n),this.playerVx*=Math.exp(-.35*n),this.playerX+=this.playerVx*n;else{let x=Math.abs(h)<.05,w=x?18:22;this.steerSmooth+=(h-this.steerSmooth)*(1-Math.exp(-w*n));let S=Math.sign(this.steerSmooth)*Math.pow(Math.abs(this.steerSmooth),.9),b=.62+.38*Math.min(1,this.speedMs/20),M=S*(i.steerSpeed*1.22)*b,A=1-Math.exp(-(x?18:16.5)*i.grip*n);this.playerVx+=(M-this.playerVx)*A,this.playerX+=this.playerVx*n}if(this.playerS+=this.speedMs*n,this.airborne){if(this.airTime+=n,this.playerVy-=35*n,this.playerY+=this.playerVy*n,this.playerY<=0){let x=Math.abs(this.playerVy),w=Math.max(.45,Math.min(1.25,x/13));this.playerY=0,this.playerVy=0,this.airborne=!1,this.suspVy=-Math.min(5.2,x*.38),this.suspPitchV=-Math.min(2.3,x*.16),this.suspRollV=-this.airRoll*4.5,this.camShake=Math.max(this.camShake,.34*w);let S=Math.round(300+this.airTime*480);this.airTime>=.32&&(this.score+=S,this.nitro=Math.min(this.nitroMax,this.nitro+16));for(let b=0;b<12;b++)this._spawnSpark(this.playerX+(Math.random()-.5)*1.6,.12,(Math.random()-.5)*2.2,(Math.random()-.5)*6,1.5+Math.random()*2.5,2.5,w>.85?"#ffd26a":"#9ce8ff");this.cb.onLanding?.({pts:S,airTime:this.airTime,impactStrength:w})}}else{let x=-68*this.suspY-11.8*this.suspVy;this.suspVy+=x*n,this.suspY=Math.max(-.26,Math.min(.12,this.suspY+this.suspVy*n));let w=-56*this.suspPitch-10.4*this.suspPitchV;this.suspPitchV+=w*n,this.suspPitch=Math.max(-.2,Math.min(.14,this.suspPitch+this.suspPitchV*n));let S=-64*this.suspRoll-11.5*this.suspRollV;this.suspRollV+=S*n,this.suspRoll=Math.max(-.18,Math.min(.18,this.suspRoll+this.suspRollV*n))}this.score+=this.speedMs*(this.nitroLevel===2?.85:this.nitroLevel===1?.55:.3)*n*(1+Math.min(this.combo,8)*.15),this.comboTimer>0&&(this.comboTimer-=n,this.comboTimer<=0&&(this.combo=0)),this.invulnTimer>0?(this.invulnTimer-=n,this.playerCar.root.visible=Math.floor(this.invulnTimer*18)%2===0):this.playerCar.root.visible=!0,this.steerVisual+=(this.steerSmooth-this.steerVisual)*(1-Math.exp(-13*n));let u=this.airborne?this.airYaw:Math.max(-.2,Math.min(.2,Math.atan2(-this.playerVx,Math.max(16,this.speedMs))*1.25));this.carYaw+=(u-this.carYaw)*(1-Math.exp(-(this.airborne?2.5:13)*n));let d=this.airborne?this.airRoll:this.steerVisual*(.105+Math.min(.055,l/4200)),f=this.airborne?Math.max(-.36,Math.min(.4,this.playerVy*.044)):this.onRamp?.34:a?-.095:this.nitroLevel===2?.075:this.nitroLevel===1?.052:r*.028;this.bodyRoll+=(d-this.bodyRoll)*(1-Math.exp(-(this.airborne?6.5:11.5)*n)),this.bodyPitch+=(f-this.bodyPitch)*(1-Math.exp(-(this.airborne?9.5:10.5)*n));let p=Math.max(0,this.playerY)+(this.airborne?0:this.suspY);this.playerCar.root.position.set(this.playerX,p,0),this.playerCar.root.rotation.y=this.carYaw,this.playerCar.bodyTilt.rotation.set(this.bodyPitch+(this.airborne?0:this.suspPitch),0,this.bodyRoll+(this.airborne?0:this.suspRoll)),this.playerCar.shadow.position.y=.015-p;let v=Math.max(.42,1-Math.max(0,this.playerY)*.14);if(this.playerCar.shadow.scale.set(v,v,1),this.playerCar.underglow.position.y=.025-p,this.playerCar.spinWheels(this.speedMs*n,-this.steerVisual*.3),this.playerCar.setNitro(this.nitroLevel,this.time),this.playerCar.setBraking(a),this.driftAmount=this.airborne?0:Math.max(0,(Math.abs(this.steerVisual)-.55)*1.45*(l/180)+(a&&l>120?.6:0)),this.driftAmount>.25&&Math.random()<this.driftAmount*.65)for(let x of[-1,1])this._spawnSmoke(this.playerX+x*.82,.18,1.4,-this.playerVx*.25,.8+Math.random()*.5,2);let g=i.gears,m=1;for(let x=1;x<g.length;x++)l>=g[x]*.94&&x<6&&(m=x+1);this.gear=m;let y=g[m-1]*.85,_=Math.max(y+10,g[m]*(this.nitroLevel>0?1.18:1.02));if(this.rpmNorm=Math.max(.14,Math.min(1,(l-y)/(_-y))),this._scheduleRampsAndBottles(),this._updateTraffic(n),this._updateRival(n),this._checkCollisionsAndNearMisses(n),this.world.update(this.playerS,this.finishS),this._syncTrafficVisuals(),this._syncRampsAndBottles(n),this._updateTaillightTrails(l),this._updateParticles(n),this._updateRaceCamera(n,l),this.mode==="race"&&this.finishS!==null&&this.playerS>=this.finishS){let x=this.racePos===1;this.state=x?"victory":"gameover",this.cb.onFinish?.({won:x,reason:"finish",pos:this.racePos,time:this.raceTime})}return this.renderer.render(this.scene,this.camera),this.getHudSnapshot()}_tickOpenWorld(e){this.raceTime+=e;let t=this._getEffectivePhysics(),n=-Math.sin(this.owHeading),i=-Math.cos(this.owHeading),r=Math.cos(this.owHeading),a=-Math.sin(this.owHeading),o=this.owVx*n+this.owVz*i,c=this.owVx*r+this.owVz*a,l=Math.hypot(this.owVx,this.owVz),h=this.input.brake,u=!!this.input.handbrake&&!this.airborne,d=h>.25&&o<=1.2&&!this.airborne,f=h>.15&&o>1.2&&!this.airborne,p=f||d?0:this.input.autoGas?1:this.input.gas;this.owReverse=d,(f||d||this.nitro<=1.2)&&(this.shockwaveActive=!1),this.shockwaveActive?(this.nitroLevel=2,this.nitro=Math.max(0,this.nitro-t.nitroDrain*1.4*e),this.nitro<=.5&&(this.shockwaveActive=!1)):this.input.nitro&&this.nitro>1.5&&l>5&&!f&&!d?(this.nitroLevel=1,this.nitro=Math.max(0,this.nitro-t.nitroDrain*e)):(this.nitroLevel=0,this.nitro=Math.min(this.nitroMax,this.nitro+t.nitroRegen*e));let v=this.nitroLevel===2?t.shockwavePower:this.nitroLevel===1?t.nitroPower:1,g=t.maxSpeedMs*v;if(this.airborne)this.nitroLevel>0?o+=t.accelRate*.35*e:o-=Math.sign(o)*(1.2+Math.abs(o)*.02)*e;else if(d)o=Math.max(-15.5,o-22*e);else if(f)o=Math.max(0,o-t.brakeRate*1.15*h*e);else if(p>.05||this.shockwaveActive){let J=Math.min(1,Math.max(0,o)/g),$=this.nitroLevel===2?2.15:this.nitroLevel===1?1.58:1,me=u?.84:1,fe=t.accelRate*(1-J*.68)*$*me*Math.max(p,this.shockwaveActive?1:0);o+=fe*e}else{let J=5.2+Math.abs(o)*.14;Math.abs(o)<=J*e?o=0:o-=Math.sign(o)*J*e}o=Math.max(-16,Math.min(g,o));let m=this.input.steer,y=Math.abs(m)<.05;if(this.steerSmooth+=(m-this.steerSmooth)*(1-Math.exp(-(y?16:18)*e)),!this.airborne){let J=Math.min(1,Math.abs(o)/7.5),$=o<-.4?-1:1,me=1/(1+Math.max(0,Math.abs(o)-24)*.017),fe=(u?2.75:2.15)*me*J,ke=-this.steerSmooth*fe*$,Ie=l>4?Math.atan2(c,Math.max(2,Math.abs(o))):0,et=u?-Ie*1.15:-Ie*1.9,dt=Math.max(-2.85,Math.min(2.85,ke+et*.45));this.owYawRate+=(dt-this.owYawRate)*(1-Math.exp(-11.5*e)),this.owHeading+=this.owYawRate*e;let bt=u?1.45:Math.abs(Ie)>.32?5.8:10.8;u&&Math.abs(this.steerSmooth)>.15&&o>8&&(c-=this.steerSmooth*Math.min(20,o*.62)*e*2.8),c*=Math.exp(-bt*e),c=Math.max(-28,Math.min(28,c))}let _=-Math.sin(this.owHeading),x=-Math.cos(this.owHeading),w=Math.cos(this.owHeading),S=-Math.sin(this.owHeading);this.owVx=_*o+w*c,this.owVz=x*o+S*c,this.owX+=this.owVx*e,this.owZ+=this.owVz*e;let b=Math.hypot(this.owVx*e,this.owVz*e);this.owDist+=b,this.playerS=this.owDist,this.scrapeCooldown=Math.max(0,this.scrapeCooldown-e);let M=this.openWorld.resolveCollisions(this.owX,this.owZ,1.58);if(M.hit){this.owX=M.x,this.owZ=M.z;let J=this.owVx*M.hitNx+this.owVz*M.hitNz;if(J<0){this.owVx-=M.hitNx*J*1.28,this.owVz-=M.hitNz*J*1.28,this.owVx*=.86,this.owVz*=.86;let $=Math.abs(J);if($>3.5){this.camShake=Math.max(this.camShake,Math.min(.42,$*.025));for(let me=0;me<8;me++)this._spawnSpark(this.owX-M.hitNx*.9,this.playerY+.48,this.owZ-M.hitNz*.9,M.hitNx*(3+Math.random()*6)+(Math.random()-.5)*4,2+Math.random()*4,M.hitNz*(3+Math.random()*6)+(Math.random()-.5)*4,"#ffd866");this.scrapeCooldown<=0&&(this.cb.onCrash?.(Math.min(.85,$/28)),this.scrapeCooldown=.28)}}}for(let J of this.openWorld.traffic){if(this.playerY>1.5)continue;let $=this.owX-J.x,me=this.owZ-J.z,fe=Math.hypot($,me);if(fe<2.85&&fe>.01){let ke=$/fe,Ie=me/fe;if(this.shockwaveActive){J.x-=ke*16,J.z-=Ie*16,this.knockdowns+=1,this.score+=500,this.nitro=Math.min(this.nitroMax,this.nitro+14),this.camShake=Math.max(this.camShake,.38);for(let et=0;et<16;et++)this._spawnSpark(this.owX-ke*1.2,.65,this.owZ-Ie*1.2,(Math.random()-.5)*14,3+Math.random()*6,(Math.random()-.5)*14,"#e640ff");this.cb.onKnockdown?.({count:this.knockdowns})}else{let et=2.85-fe;this.owX+=ke*et,this.owZ+=Ie*et,this.owVx=this.owVx*.62+ke*6,this.owVz=this.owVz*.62+Ie*6,this.camShake=Math.max(this.camShake,.28),this.scrapeCooldown<=0&&(this.cb.onCrash?.(.55),this.scrapeCooldown=.35)}}}let A=this.openWorld.getGroundHeight(this.owX,this.owZ),R=A>.02?this.openWorld.getGroundNormal(this.owX,this.owZ):{x:0,y:1,z:0},I=-(R.x*_+R.z*x),N=R.x*w+R.z*S,P=this.airborne?null:this.openWorld.sampleRamp(this.owX,this.owZ);if(P&&o>6&&this.playerY<=P.y+.75){if(this.onRamp=!0,this.playerY=Math.max(A,P.y),this.suspY*=.65,P.rel>=P.ramp.length-2.2){this.onRamp=!1,this.airborne=!0,this.airTime=0;let J=this.steerVisual*.28+P.lx*.11;Math.abs(J)<.14&&(J=(P.lx>=0?1:-1)*.17),this.airRoll=Math.max(-.34,Math.min(.34,J)),this.playerVy=Math.min(11.2,Math.max(5,4+o*.078)),this.nitro=Math.min(this.nitroMax,this.nitro+18),this.cb.onJump?.()}}else this.onRamp&&!this.airborne&&this.playerY>A+.08&&(this.airborne=!0,this.airTime=0,this.airRoll=Math.max(-.3,Math.min(.3,this.steerVisual*.28||.15)),this.playerVy=Math.min(3.5,Math.max(0,o*.03))),this.onRamp=!1;if(this.airborne){if(this.airTime+=e,this.playerVy-=35*e,this.playerY+=this.playerVy*e,this.playerY<=A){let J=Math.abs(this.playerVy),$=Math.max(.45,Math.min(1.25,J/13));this.playerY=A,this.playerVy=0,this.airborne=!1,this.suspVy=-Math.min(5.2,J*.38),this.suspPitchV=-Math.min(2.3,J*.16),this.suspRollV=-this.airRoll*4.5,this.camShake=Math.max(this.camShake,.34*$);let me=Math.round(350+this.airTime*520);this.airTime>=.3&&(this.score+=me,this.nitro=Math.min(this.nitroMax,this.nitro+16));for(let fe=0;fe<12;fe++)this._spawnSpark(this.owX+(Math.random()-.5)*1.6,A+.14,this.owZ+(Math.random()-.5)*1.6,(Math.random()-.5)*8,1.5+Math.random()*3,(Math.random()-.5)*8,"#ffd26a");this.cb.onLanding?.({pts:me,airTime:this.airTime,impactStrength:$})}}else{this.onRamp||(this.playerY=A);let J=-68*this.suspY-11.8*this.suspVy;this.suspVy+=J*e,this.suspY=Math.max(-.26,Math.min(.12,this.suspY+this.suspVy*e));let $=-56*this.suspPitch-10.4*this.suspPitchV;this.suspPitchV+=$*e,this.suspPitch=Math.max(-.2,Math.min(.14,this.suspPitch+this.suspPitchV*e));let me=-64*this.suspRoll-11.5*this.suspRollV;this.suspRollV+=me*e,this.suspRoll=Math.max(-.18,Math.min(.18,this.suspRoll+this.suspRollV*e))}let B=Math.hypot(this.owVx,this.owVz);this.speedMs=B;let H=B*3.6;this.maxSpeedKmh=Math.max(this.maxSpeedKmh,H);let X=B>6?Math.abs(Math.atan2(c,Math.max(2,Math.abs(o))))*(180/Math.PI):0;this.owDriftAngle=X;let G=!this.airborne&&B>8.5&&(X>11||u&&Math.abs(c)>3);if(this.driftAmount=G?Math.min(1,Math.max(.35,X/36)):0,G){let J=(180+H*3.2)*(1+Math.min(2.5,X/28));this.owDriftPoints+=J*e,this.owDriftTimer=1.25,this.nitro=Math.min(this.nitroMax,this.nitro+14.5*e);let $=this.owX-_*1.45,me=this.owZ-x*1.45,fe=Math.atan2(-this.owVx,-this.owVz);if(this._skidAcc=(this._skidAcc||0)+e,this._skidAcc>=.022){this._skidAcc=0;for(let ke of[-.78,.78])this.openWorld.addSkidMark($+w*ke,A,me+S*ke,fe)}if(Math.random()<.85)for(let ke of[-.82,.82])this._spawnSmoke($+w*ke,A+.18,me+S*ke,(Math.random()-.5)*2,.9+Math.random()*.7,(Math.random()-.5)*2)}else if(this.owDriftPoints>0&&(this.owDriftTimer-=e,this.owDriftTimer<=0)){let J=Math.round(this.owDriftPoints);J>=150&&(this.score+=J,this.cb.onDriftBank?.({points:J})),this.owDriftPoints=0}this.steerVisual+=(this.steerSmooth-this.steerVisual)*(1-Math.exp(-13*e));let ee=this.airborne?this.airRoll:Math.max(-.24,Math.min(.24,this.steerVisual*.11+c*.008+N*.85)),O=this.airborne?Math.max(-.36,Math.min(.4,this.playerVy*.044)):this.onRamp?.34:Math.max(-.32,Math.min(.32,I*.92+(f?-.095:this.nitroLevel===2?.075:this.nitroLevel===1?.052:p*.028)));this.bodyRoll+=(ee-this.bodyRoll)*(1-Math.exp(-(this.airborne?6.5:11.5)*e)),this.bodyPitch+=(O-this.bodyPitch)*(1-Math.exp(-(this.airborne?9.5:10.5)*e));let Y=Math.max(A,this.playerY)+(this.airborne?0:this.suspY),z=Math.max(0,Y-A);this.playerCar.root.position.set(this.owX,Y,this.owZ),this.playerCar.root.rotation.set(0,this.owHeading,0),this.playerCar.bodyTilt.rotation.set(this.bodyPitch+(this.airborne?0:this.suspPitch),0,this.bodyRoll+(this.airborne?0:this.suspRoll)),this.playerCar.shadow.position.y=.015-z;let Z=Math.max(.42,1-z*.14);this.playerCar.shadow.scale.set(Z,Z,1),this.playerCar.underglow.position.y=.025-z,this.playerCar.spinWheels(o*e,-this.steerVisual*.36),this.playerCar.setNitro(this.nitroLevel,this.time),this.playerCar.setBraking(f||u);let ae=t.gears;if(d)this.gear="R",this.rpmNorm=Math.min(.85,.22+H/55*.62);else{let J=1;for(let ke=1;ke<ae.length;ke++)H>=ae[ke]*.92&&ke<6&&(J=ke+1);this.gear=J;let $=ae[J-1]*.85,me=Math.max($+10,ae[J]*(this.nitroLevel>0?1.18:1.02)),fe=Math.max(.14,Math.min(1,(H-$)/(me-$)));this.rpmNorm=Math.min(.98,fe+(G&&p>.2?.22:0))}this.openWorld.update(e,this.time,this.owX,this.owZ,H,{onBottle:J=>{let $=J.gold?50:25;this.nitro=Math.min(this.nitroMax,this.nitro+$),this.score+=J.gold?400:150,this.cb.onPickup?.({gold:J.gold,add:$})},onSpeedTrap:(J,$)=>{let me=$*4;this.score+=me,this.cb.onSpeedTrap?.({name:J.name,kmh:$,pts:me})},onRaceStart:J=>this.cb.onStreetRaceStart?.(J),onCheckpoint:(J,$)=>this.cb.onStreetCheckpoint?.(J,$),onRaceComplete:(J,$)=>{this.score+=J.reward,this.cb.onStreetRaceComplete?.({race:J,timeSec:$})}});let D=this.openWorld.getDistrictName(this.owX,this.owZ);D!==this.owLastDistrict&&(this.owLastDistrict=D,this.cb.onDistrict?.(D)),this._updateParticles(e),this.world.skyDome.position.set(this.owX,0,this.owZ);let K=Math.min(1,H/380),de=this.nitroLevel===2?15:this.nitroLevel===1?9:0,ve=this.baseFov+K*10+de+(this.airborne?3.5:0);this.camFovCurrent+=(ve-this.camFovCurrent)*(1-Math.exp(-5.5*e)),this.camera.fov=this.camFovCurrent,this.camera.updateProjectionMatrix(),this.camShake=Math.max(0,this.camShake-e*2.2);let ce=(Math.random()-.5)*this.camShake*.36,be=(Math.random()-.5)*this.camShake*.24,Tt=this.owHeading;if(B>8&&o>2){let $=Math.atan2(-this.owVx,-this.owVz)-this.owHeading;for(;$>Math.PI;)$-=Math.PI*2;for(;$<-Math.PI;)$+=Math.PI*2;Tt=this.owHeading+$*(G?.52:.25)}let Le=Tt-this.owCamHeading;for(;Le>Math.PI;)Le-=Math.PI*2;for(;Le<-Math.PI;)Le+=Math.PI*2;this.owCamHeading+=Le*(1-Math.exp(-6.2*e));let qe=-Math.sin(this.owCamHeading),je=-Math.cos(this.owCamHeading),Q=this.playerY+this.suspY*.65;if(this.camMode===2)this.camera.position.set(this.owX+_*.35+ce*.3,Q+1.22+be*.3,this.owZ+x*.35),this.camera.lookAt(this.owX+_*35,Q+.95,this.owZ+x*35),this.playerCar&&(this.playerCar.root.visible=!0);else if(this.camMode===3)this.camera.position.set(this.owX+_*1.9+ce*.3,Q+.7+be*.3,this.owZ+x*1.9),this.camera.lookAt(this.owX+_*40,Q+.7,this.owZ+x*40),this.playerCar&&(this.playerCar.root.visible=!1);else{this.playerCar&&(this.playerCar.root.visible=!0);let J=this.nitroLevel===2?.95:this.nitroLevel===1?.55:0,$=(this.camMode===0?6.4:8.4)+J+(G?.65:0),me=this.owX-qe*$,fe=this.owZ-je*$,ke=A+(this.camMode===0?2.48:3.55)+z*.52+this.suspY*.45,Ie=1-Math.exp(-8.5*e);this.owCamPosX+=(me-this.owCamPosX)*Ie,this.owCamPosY+=(ke-this.owCamPosY)*Ie,this.owCamPosZ+=(fe-this.owCamPosZ)*Ie,this.camera.position.set(this.owCamPosX+ce,this.owCamPosY+be,this.owCamPosZ),this.camera.lookAt(this.owX+qe*16,A+z*.5+.78,this.owZ+je*16)}return this.renderer.render(this.scene,this.camera),this.getHudSnapshot()}getHudSnapshot(){let e=this.speedMs*3.6,t=this.rivals.length?Math.max(...this.rivals.map(i=>i.s)):0,n=this.mode==="openworld";return{state:this.state,mode:this.mode,speedKmh:e,gear:this.gear,rpmNorm:this.rpmNorm,nitro:this.nitro,nitroMax:this.nitroMax||100,nitroLevel:this.nitroLevel,shockwaveReady:!this.shockwaveActive&&this.nitro>=(this.nitroMax||100)*.65,score:Math.floor(this.score),distanceKm:(n?this.owDist:this.playerS)/1e3,combo:this.combo,nearMisses:this.nearMisses,knockdowns:this.knockdowns,lives:this.lives,maxSpeedKmh:Math.floor(this.maxSpeedKmh),driftAmount:this.driftAmount,throttle:this.input.autoGas?1:this.input.gas,inTunnel:n?!1:Ka(this.playerS),airborne:this.airborne,countdownTimer:this.countdownTimer,racePos:this.racePos||1,totalRacers:(this.rivals?.length||0)+1,duelGapM:this.mode==="race"?this.playerS-t:0,duelProgress:this.mode==="race"?Math.min(1,this.playerS/od):0,rivalProgress:this.mode==="race"?Math.min(1,t/od):0,raceTime:this.raceTime,ow:n?{x:this.owX,z:this.owZ,heading:this.owHeading,district:this.owLastDistrict,driftPoints:Math.round(this.owDriftPoints),driftAngle:Math.round(this.owDriftAngle),activeRace:this.openWorld.activeRace?{name:this.openWorld.activeRace.race.name,cpIdx:this.openWorld.activeRace.cpIdx,total:this.openWorld.activeRace.race.checkpoints.length,timer:this.openWorld.activeRace.timer,target:this.openWorld.activeRace.race.checkpoints[this.openWorld.activeRace.cpIdx]}:null,races:this.openWorld.races,speedTraps:this.openWorld.speedTraps,traffic:this.openWorld.traffic}:null}}};var rt="?v=5",Rl={svj:{minRpm:950,maxRpm:9e3,on:[{key:"svj_on_950",rpm:950,url:`./audio/svj_on_950.wav${rt}`},{key:"svj_on_2000",rpm:2e3,url:`./audio/svj_on_2000.wav${rt}`},{key:"svj_on_3000",rpm:3e3,url:`./audio/svj_on_3000.wav${rt}`},{key:"svj_on_4000",rpm:4e3,url:`./audio/svj_on_4000.wav${rt}`},{key:"svj_on_5000",rpm:5e3,url:`./audio/svj_on_5000.wav${rt}`},{key:"svj_on_6000",rpm:6e3,url:`./audio/svj_on_6000.wav${rt}`},{key:"svj_on_7000",rpm:7e3,url:`./audio/svj_on_7000.wav${rt}`},{key:"svj_on_8000",rpm:8e3,url:`./audio/svj_on_8000.wav${rt}`}],off:[{key:"svj_off_3000",rpm:3e3,url:`./audio/svj_off_3000.wav${rt}`},{key:"svj_off_5000",rpm:5e3,url:`./audio/svj_off_5000.wav${rt}`},{key:"svj_off_8000",rpm:8e3,url:`./audio/svj_off_8000.wav${rt}`}]},gt3:{minRpm:1400,maxRpm:9e3,on:[{key:"gt3_on_2000",rpm:2e3,url:`./audio/gt3_on_2000.wav${rt}`},{key:"gt3_on_3000",rpm:3e3,url:`./audio/gt3_on_3000.wav${rt}`},{key:"gt3_on_4000",rpm:4e3,url:`./audio/gt3_on_4000.wav${rt}`},{key:"gt3_on_5000",rpm:5e3,url:`./audio/gt3_on_5000.wav${rt}`},{key:"gt3_on_6000",rpm:6e3,url:`./audio/gt3_on_6000.wav${rt}`},{key:"gt3_on_7000",rpm:7e3,url:`./audio/gt3_on_7000.wav${rt}`},{key:"gt3_on_8000",rpm:8e3,url:`./audio/gt3_on_8000.wav${rt}`}],off:[{key:"gt3_off_3000",rpm:3e3,url:`./audio/gt3_off_3000.wav${rt}`},{key:"gt3_off_6000",rpm:6e3,url:`./audio/gt3_off_6000.wav${rt}`}]},mcl:{minRpm:1e3,maxRpm:8400,on:[{key:"mcl_on_1000",rpm:1e3,url:`./audio/mcl_on_1000.wav${rt}`},{key:"mcl_on_2000",rpm:2e3,url:`./audio/mcl_on_2000.wav${rt}`},{key:"mcl_on_3000",rpm:3e3,url:`./audio/mcl_on_3000.wav${rt}`},{key:"mcl_on_4000",rpm:4e3,url:`./audio/mcl_on_4000.wav${rt}`},{key:"mcl_on_5000",rpm:5e3,url:`./audio/mcl_on_5000.wav${rt}`},{key:"mcl_on_6000",rpm:6e3,url:`./audio/mcl_on_6000.wav${rt}`},{key:"mcl_on_7000",rpm:7e3,url:`./audio/mcl_on_7000.wav${rt}`}],off:[{key:"mcl_off_3000",rpm:3e3,url:`./audio/mcl_off_3000.wav${rt}`},{key:"mcl_off_5000",rpm:5e3,url:`./audio/mcl_off_5000.wav${rt}`},{key:"mcl_off_7000",rpm:7e3,url:`./audio/mcl_off_7000.wav${rt}`}]}},Kv={real_bump:`./audio/real_bump.wav${rt}`,real_backfire1:`./audio/real_backfire1.wav${rt}`,real_backfire2:`./audio/real_backfire2.wav${rt}`,real_turbo:`./audio/real_turbo.wav${rt}`,real_bov:`./audio/real_bov.wav${rt}`,real_shift:`./audio/real_shift.wav${rt}`,real_skid:`./audio/real_skid.wav${rt}`,road_roll:`./audio/road_roll.mp3${rt}`,crash_big:`./audio/crash_big.mp3${rt}`,crash_crunch:`./audio/crash_crunch.mp3${rt}`,crash_thud:`./audio/crash_thud.mp3${rt}`,lambo_rev:`./audio/lambo_v12_raw.mp3${rt}`,ferrari_rev:`./audio/ferrari_458_raw.mp3${rt}`,gtr_rev:`./audio/gtr_raw.mp3${rt}`},Cm={...Kv};for(let s of Object.values(Rl))for(let e of[...s.on,...s.off])Cm[e.key]=e.url;var wr={ferrari:{bank:"svj",pitchBias:1.05,bassGain:4,turbo:0,backfire:.72},v12:{bank:"svj",pitchBias:1,bassGain:5.5,turbo:0,backfire:.85},jdm_turbo:{bank:"mcl",pitchBias:1.04,bassGain:5.2,turbo:.95,backfire:.9},v8_race:{bank:"mcl",pitchBias:.94,bassGain:6.2,turbo:.25,backfire:.78},flat6:{bank:"gt3",pitchBias:1,bassGain:4.5,turbo:.05,backfire:.65}},Al=class{constructor(){this.ctx=null,this.master=null,this.compressor=null,this.buffers={},this.loadingStarted=!1,this.loopsStarted=!1,this.muted=!1,this.profile="ferrari",this.lastGear=1,this.lastThrottle=0,this.shiftDip=0,this.smoothedRpm=.14,this.activeRevSource=null,this.banks={},this.bankStarted={},this.envLoops={}}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-8,this.compressor.knee.value=12,this.compressor.ratio.value=3.5,this.compressor.attack.value=.004,this.compressor.release.value=.14,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.92,this.compressor.connect(this.master).connect(this.ctx.destination),this.engineBus=this.ctx.createGain(),this.engineBus.gain.value=0,this.bassShelf=this.ctx.createBiquadFilter(),this.bassShelf.type="lowshelf",this.bassShelf.frequency.value=165,this.bassShelf.gain.value=4.5,this.throttleFilter=this.ctx.createBiquadFilter(),this.throttleFilter.type="lowpass",this.throttleFilter.frequency.value=9500,this.throttleFilter.Q.value=.55,this.tunnelDelay=this.ctx.createDelay(.25),this.tunnelDelay.delayTime.value=.058,this.tunnelFeedback=this.ctx.createGain(),this.tunnelFeedback.gain.value=.38,this.tunnelWet=this.ctx.createGain(),this.tunnelWet.gain.value=0,this.tunnelDelay.connect(this.tunnelFeedback).connect(this.tunnelDelay),this.engineBus.connect(this.bassShelf).connect(this.throttleFilter),this.throttleFilter.connect(this.compressor),this.throttleFilter.connect(this.tunnelDelay),this.tunnelDelay.connect(this.tunnelWet).connect(this.compressor);let t=this.ctx.sampleRate*1.5;this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);let n=this.noiseBuf.getChannelData(0);for(let a=0;a<t;a++)n[a]=Math.random()*2-1;let i=this.ctx.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0,this.nitroFilter=this.ctx.createBiquadFilter(),this.nitroFilter.type="bandpass",this.nitroFilter.frequency.value=520,this.nitroFilter.Q.value=.85,this.nitroGain=this.ctx.createGain(),this.nitroGain.gain.value=0,i.connect(this.nitroFilter).connect(this.nitroGain).connect(this.compressor),i.start();let r=this.ctx.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=.6,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,r.connect(this.windFilter).connect(this.windGain).connect(this.compressor),r.start()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.loadingStarted||(this.loadingStarted=!0,this._preloadAllSamples())}async _preloadBank(e){let t=Rl[e];if(!t||this.bankStarted[e])return;let n=[...t.on,...t.off].map(i=>i.key);await Promise.all(n.map(i=>this._loadOne(i))),this._startBankLoops(e)}async _preloadAllSamples(){let e=(wr[this.profile]||wr.ferrari).bank,t=["real_bump","real_backfire1","real_backfire2","real_turbo","real_bov","real_shift","real_skid","road_roll","crash_big","crash_crunch","crash_thud"];await Promise.all([this._preloadBank(e),...t.map(i=>this._loadOne(i))]),this._startEnvLoops();let n=Object.keys(Rl).filter(i=>i!==e);await Promise.all(n.map(i=>this._preloadBank(i))),["ferrari_rev","lambo_rev","gtr_rev"].forEach(i=>this._loadOne(i))}async _loadOne(e){if(this.buffers[e]||!this.ctx)return this.buffers[e];let t=Cm[e];if(!t)return null;try{let n=await fetch(t);if(!n.ok)return null;let i=await n.arrayBuffer();return this.buffers[e]=await this.ctx.decodeAudioData(i),this.buffers[e]}catch{return null}}_makeLoopNode(e,t,n=0,i=0){let r=this.buffers[e];if(!r||!this.ctx)return null;let a=this.ctx.createBufferSource();a.buffer=r,a.loop=!0,n>0&&r.duration>n+i+.15&&(a.loopStart=n,a.loopEnd=r.duration-i);let o=this.ctx.createGain();return o.gain.value=0,a.connect(o).connect(t),a.start(0,n),{src:a,gain:o}}_startBankLoops(e){if(this.bankStarted[e]||!this.ctx)return;let t=Rl[e];if(!t)return;this.bankStarted[e]=!0;let n=[];for(let r of t.on){let a=this._makeLoopNode(r.key,this.engineBus);a&&n.push({rpm:r.rpm,...a})}let i=[];for(let r of t.off){let a=this._makeLoopNode(r.key,this.engineBus);a&&i.push({rpm:r.rpm,...a})}this.banks[e]={on:n,off:i,minRpm:t.minRpm,maxRpm:t.maxRpm},this.loopsStarted=!0}_startEnvLoops(){this.ctx&&(this.envLoops.roll||(this.envLoops.roll=this._makeLoopNode("road_roll",this.compressor,.08,.08)),this.envLoops.skid||(this.envLoops.skid=this._makeLoopNode("real_skid",this.compressor)),this.envLoops.turbo||(this.envLoops.turbo=this._makeLoopNode("real_turbo",this.compressor)),this.loopsStarted=!0)}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.92,this.ctx.currentTime,.04)}setEngineType(e){this.profile=wr[e]?e:"ferrari";let t=wr[this.profile];this.ctx&&this.bassShelf&&this.bassShelf.gain.setTargetAtTime(t.bassGain,this.ctx.currentTime,.06),this.ctx&&!this.bankStarted[t.bank]&&this._preloadBank(t.bank)}async playRealRevClip(e="ferrari_rev"){if(this.unlock(),!this.ctx||this.muted)return;let t=await this._loadOne(e);if(!t)return;if(this.activeRevSource){try{this.activeRevSource.stop()}catch{}this.activeRevSource=null}let n=this.ctx.createBufferSource();n.buffer=t;let i=this.ctx.createGain(),r=this.ctx.currentTime,a=Math.min(3.6,t.duration);i.gain.setValueAtTime(.01,r),i.gain.linearRampToValueAtTime(.85,r+.08),i.gain.setValueAtTime(.85,r+Math.max(.2,a-.35)),i.gain.exponentialRampToValueAtTime(.001,r+a),n.connect(i).connect(this.compressor),n.start(r),n.stop(r+a+.05),this.activeRevSource=n}stopRevClip(){if(this.activeRevSource){try{this.activeRevSource.stop()}catch{}this.activeRevSource=null}}_playOneShot(e,t=.65,n=1,i=null,r=null){if(!this.ctx||this.muted)return;let a=this.buffers[e];if(!a)return;let o=this.ctx.currentTime,c=this.ctx.createBufferSource();c.buffer=a,c.playbackRate.value=n;let l=this.ctx.createGain();if(l.gain.setValueAtTime(t,o),r&&r<a.duration/n&&(l.gain.setValueAtTime(t,o+Math.max(.02,r*.65)),l.gain.exponentialRampToValueAtTime(.001,o+r)),i){let h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.value=i,c.connect(h).connect(l).connect(this.compressor)}else c.connect(l).connect(this.compressor);c.start(o),r&&c.stop(o+r+.02)}_applyRpmLayer(e,t,n,i,r){if(!e||!e.length)return;if(n<=.002){for(let u of e)u.gain.gain.setTargetAtTime(0,r,.04);return}let a=0,o=0;if(t<=e[0].rpm)a=0,o=0;else if(t>=e[e.length-1].rpm)a=e.length-1,o=e.length-1;else for(let u=0;u<e.length-1;u++)if(t>=e[u].rpm&&t<=e[u+1].rpm){a=u,o=u+1;break}let c=o===a?0:Math.max(0,Math.min(1,(t-e[a].rpm)/(e[o].rpm-e[a].rpm))),l=o===a?1:Math.cos(c*Math.PI*.5),h=o===a?0:Math.sin(c*Math.PI*.5);for(let u=0;u<e.length;u++){let d=e[u];if(u===a||u===o){let f=u===a?l:h,p=Math.max(.68,Math.min(1.32,t/d.rpm*i));d.src.playbackRate.setTargetAtTime(p,r,.028),d.gain.gain.setTargetAtTime(f*n,r,.032)}else d.gain.gain.setTargetAtTime(0,r,.035)}}update({active:e,rpmNorm:t,throttle:n,gear:i,nitroLevel:r,driftAmount:a,speedKmh:o,inTunnel:c,airborne:l,dt:h}){if(!this.ctx||this.ctx.state!=="running")return;let u=this.ctx.currentTime;if(!e){this.engineBus.gain.setTargetAtTime(0,u,.12),this.nitroGain.gain.setTargetAtTime(0,u,.08),this.windGain.gain.setTargetAtTime(0,u,.08),this.envLoops.roll&&this.envLoops.roll.gain.gain.setTargetAtTime(0,u,.1),this.envLoops.skid&&this.envLoops.skid.gain.gain.setTargetAtTime(0,u,.08),this.envLoops.turbo&&this.envLoops.turbo.gain.gain.setTargetAtTime(0,u,.08);return}let d=wr[this.profile]||wr.ferrari,f=r>0,p=r===2;i>this.lastGear&&t>.2?(this.shiftDip=.085,this._playOneShot("real_shift",.55,.96+Math.random()*.1,null,.22),d.backfire>.4&&n>.35&&this._playOneShot(Math.random()<.5?"real_backfire1":"real_backfire2",.52*d.backfire,.94+Math.random()*.14),d.turbo>.3&&this._playOneShot("real_bov",.48*d.turbo,1+Math.random()*.12,null,.44)):i<this.lastGear&&o>65&&(this._playOneShot("real_shift",.34,.84,null,.18),d.backfire>.45&&this._playOneShot("real_backfire2",.42*d.backfire,.9)),this.lastThrottle>.65&&n<.18&&t>.48&&(d.turbo>.3&&this._playOneShot("real_bov",.5*d.turbo,.98,null,.45),d.backfire>.45&&this._playOneShot("real_backfire1",.44*d.backfire,.95)),this.lastGear=i,this.lastThrottle=n,this.shiftDip=Math.max(0,this.shiftDip-h);let v=Math.max(.05,Math.min(1,t));this.smoothedRpm+=(v-this.smoothedRpm)*Math.min(1,h*16);let g=this.smoothedRpm,m=Math.max(.1,n*.92+(f?.25:0)),y=Math.min(1,.35+m*.72),_=n<.22&&o>35?Math.min(.9,(.28-n)*3.2):0,x=d.pitchBias*(l?1.05:1)*(this.shiftDip>0?.93:1)*(p?1.04:f?1.02:1);for(let[S,b]of Object.entries(this.banks)){if(!(S===d.bank)){for(let R of b.on)R.gain.gain.setTargetAtTime(0,u,.04);for(let R of b.off)R.gain.gain.setTargetAtTime(0,u,.04);continue}let A=b.minRpm+g*(b.maxRpm-b.minRpm);this._applyRpmLayer(b.on,A,y,x,u),this._applyRpmLayer(b.off,A,_,x,u)}this.throttleFilter.frequency.setTargetAtTime(3600+g*3600+m*3e3+(f?1800:0),u,.04),this.tunnelWet.gain.setTargetAtTime(c?.48:0,u,.14),this.engineBus.gain.setTargetAtTime((.68+g*.3+m*.26)*(this.shiftDip>0?.68:1),u,.032);let w=Math.max(0,Math.min(1,o/360));if(this.envLoops.roll&&(this.envLoops.roll.src.playbackRate.setTargetAtTime(.75+w*.9,u,.07),this.envLoops.roll.gain.gain.setTargetAtTime(l?0:w*.22,u,.05)),l?(this.windFilter.frequency.setTargetAtTime(320+w*420,u,.06),this.windGain.gain.setTargetAtTime(.16+w*.18,u,.06)):this.windGain.gain.setTargetAtTime(0,u,.06),this.envLoops.skid){let S=l?0:Math.max(0,Math.min(.42,a*.42));this.envLoops.skid.src.playbackRate.setTargetAtTime(.92+a*.22,u,.05),this.envLoops.skid.gain.gain.setTargetAtTime(S,u,.05)}this.envLoops.turbo&&(d.turbo>.1&&n>.25&&g>.22?(this.envLoops.turbo.src.playbackRate.setTargetAtTime(.75+g*.85+(f?.2:0),u,.05),this.envLoops.turbo.gain.gain.setTargetAtTime(.24*d.turbo*g*n,u,.05)):this.envLoops.turbo.gain.gain.setTargetAtTime(0,u,.08)),f?(this.nitroFilter.frequency.setTargetAtTime(p?700+g*700:440+g*540,u,.05),this.nitroGain.gain.setTargetAtTime(p?.3:.18,u,.04)):this.nitroGain.gain.setTargetAtTime(0,u,.08)}playShockwaveBoom(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(30,e+.46);let n=this.ctx.createGain();n.gain.setValueAtTime(.55,e),n.gain.exponentialRampToValueAtTime(.001,e+.48),t.connect(n).connect(this.compressor),t.start(e),t.stop(e+.5)}playJumpLaunch(){this._playOneShot("real_shift",.38,1.25,null,.18)}playLandingThud(e=1){if(!this.ctx||this.muted)return;let t=Math.max(.5,Math.min(1.25,e)),n=this.ctx.currentTime;this._playOneShot("real_bump",.95*t,.92+(1-t)*.12),this._playOneShot("crash_thud",.55*t,.72,320);let i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(98,n),i.frequency.exponentialRampToValueAtTime(32,n+.22);let r=this.ctx.createGain();r.gain.setValueAtTime(.52*t,n),r.gain.exponentialRampToValueAtTime(.001,n+.25),i.connect(r).connect(this.compressor),i.start(n),i.stop(n+.27),this._playOneShot("real_skid",.38*t,1.1,2600,.18)}playPickup(e=!1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime;(e?[660,880,1320]:[587.33,880]).forEach((n,i)=>{let r=t+i*.055,a=this.ctx.createOscillator();a.type="triangle",a.frequency.value=n;let o=this.ctx.createGain();o.gain.setValueAtTime(.16,r),o.gain.exponentialRampToValueAtTime(.001,r+.14),a.connect(o).connect(this.compressor),a.start(r),a.stop(r+.15)})}playNearMiss(e=1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime;if(this.noiseBuf){let a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;let o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1400,t),o.frequency.exponentialRampToValueAtTime(220,t+.24);let c=this.ctx.createGain();c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(.28,t+.04),c.gain.exponentialRampToValueAtTime(.001,t+.25),a.connect(o).connect(c).connect(this.compressor),a.start(t),a.stop(t+.26)}let n=this.ctx.createOscillator();n.type="triangle";let i=Math.min(1150,480+e*65);n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*1.48,t+.14);let r=this.ctx.createGain();r.gain.setValueAtTime(.14,t),r.gain.exponentialRampToValueAtTime(.001,t+.19),n.connect(r).connect(this.compressor),n.start(t),n.stop(t+.2)}playCrash(e=1){e>.6?(this._playOneShot("crash_big",Math.min(.85,.45+e*.4),.92+Math.random()*.16),this._playOneShot("crash_crunch",.55,1)):(this._playOneShot("crash_thud",.55,.95),this._playOneShot("crash_crunch",.35,1.15))}playBeep(e=!1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e?880:440;let i=this.ctx.createGain();i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+(e?.38:.16)),n.connect(i).connect(this.compressor),n.start(t),n.stop(t+(e?.4:.18))}playVictory(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,n)=>{let i=e+n*.11,r=this.ctx.createOscillator();r.type="triangle",r.frequency.value=t;let a=this.ctx.createGain();a.gain.setValueAtTime(.18,i),a.gain.exponentialRampToValueAtTime(.001,i+.35),r.connect(a).connect(this.compressor),r.start(i),r.stop(i+.36)})}playUiClick(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(720,e),t.frequency.exponentialRampToValueAtTime(980,e+.045);let n=this.ctx.createGain();n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(.001,e+.05),t.connect(n).connect(this.compressor),t.start(e),t.stop(e+.055)}};var Bm="midnight_apex_3d_v6",Hm=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;function jv(){let s={credits:2e3,bestScore:0,bestDistKm:0,selectedCar:"ferrari_laferrari",customs:{},settings:{...kd,autoGas:Hm,showTouch:"auto"}};try{let e=localStorage.getItem(Bm);if(!e)return s;let t=JSON.parse(e),n={...s,...t,settings:{...s.settings,...t.settings||{}},customs:t.customs||{}};return jt.some(i=>i.id===n.selectedCar)||(n.selectedCar=jt[0].id),Pr.some(i=>i.id===n.settings.mode)||(n.settings.mode="openworld"),n}catch{return s}}var De=jv();function cn(){try{localStorage.setItem(Bm,JSON.stringify(De))}catch{}}function Tr(s){let e=jt.find(t=>t.id===s)||jt[0];if(!De.customs[s]){let t=Ts.find(n=>n.id===e.defaultPaint)?.hex||"stock";De.customs[s]={paintHex:t,rimStyle:e.defaultRim||"stock",glowId:e.defaultGlow||"off",upgrades:{engine:0,turbo:0,handling:0,brakes:0}}}return De.customs[s]}var oe=s=>document.getElementById(s),Er=oe("canvas-wrap"),Gm=oe("garage-ui"),zm=oe("race-ui"),Vm=oe("speed-lines"),Pm=oe("damage-flash"),hd=oe("nitro-vignette"),vs=oe("countdown-banner"),Ja=oe("popup-toast"),Wm=oe("settings-modal"),Ms=oe("pause-modal"),pd=oe("result-modal"),Jv=oe("touch-controls"),Zv=oe("touch-steer-buttons"),Xm=oe("touch-steer-slider"),md=oe("slider-knob"),$v=oe("key-hint"),cd=oe("btn-nitro"),Cl=oe("car-loading"),Im=null,Lm=null,Dm=0,qm=Promise.resolve(),Nm=0;function Yt(s,e="#00f0ff",t=1150){Ja.textContent=s,Ja.style.color=e,Ja.style.borderColor=e,Ja.hidden=!1,clearTimeout(Im),Im=setTimeout(()=>{Ja.hidden=!0},t)}var Ge=new Al;Ge.setMuted(!!De.settings.muted);var Pe=new El(Er,{onCountdown(s){Ge.unlock(),s>0?(vs.textContent=String(s),vs.hidden=!1,Ge.playBeep(!1)):(vs.textContent="GO!",vs.hidden=!1,Ge.playBeep(!0),setTimeout(()=>{vs.hidden=!0},650))},onOvertake({pos:s}){Ge.playPickup(s===1),Yt(s===1?"\u{1F3C6} 1ST PLACE!":`\u26A1 OVERTAKE! POS ${s}/6`,s===1?"#ffd033":"#00f0ff",1e3)},onNearMiss({pts:s,combo:e}){Ge.playNearMiss(e),Yt(`NEAR MISS +${s}  \xD7${e}`,e>=4?"#ff2ba6":"#00f0ff",1e3)},onShockwave(){Ge.playShockwaveBoom(),Yt("\u26A1 SHOCKWAVE! \u26A1","#f04bff",1200)},onKnockdown({count:s}){Ge.playCrash(.65),Yt(`\u{1F4A5} KNOCKDOWN! +500 (\xD7${s})`,"#ff5cf4",1100)},onJump(){Ge.playJumpLaunch(),Yt("\u{1F680} AIRTIME!","#00f2ff",900)},onLanding({pts:s,airTime:e,impactStrength:t}){Ge.playLandingThud(t||1),e>=.32&&Yt(`AIRTIME ${e.toFixed(1)}s  +${s}`,"#38ef7d",950)},onPickup({gold:s,add:e}){Ge.playPickup(s),Yt(s?`GOLD NITRO +${e}%`:`NITRO +${e}%`,s?"#ffd033":"#00f2ff",750)},onCrash(s){Ge.playCrash(s),Pm.style.opacity=String(Math.min(.95,.35+s*.6)),clearTimeout(Lm),Lm=setTimeout(()=>{Pm.style.opacity="0"},180)},onFinish({won:s,reason:e,pos:t,time:n}){let i=Pe.getHudSnapshot(),r=Math.max(200,Math.floor(i.score*.14+i.distanceKm*130+i.nearMisses*60+i.knockdowns*120+(s?1200:t<=3?600:0)));De.credits+=r;let a=i.score>De.bestScore;if(a&&(De.bestScore=i.score),i.distanceKm>De.bestDistKm&&(De.bestDistKm=i.distanceKm),cn(),(s||i.mode==="race"&&t<=3)&&Ge.playVictory(),oe("result-badge").hidden=!a,i.mode==="race"){let o=["1ST","2ND","3RD","4TH","5TH","6TH"][(t||1)-1]||`#${t}`;oe("result-title").textContent=s?"\u{1F3C6} 1ST PLACE!":`FINISHED ${o}`,oe("result-sub").textContent=`${Pe.playerCar?.spec?.name||"CAR"} \xB7 ${n.toFixed(1)}s \xB7 ${sn[Pe.themeId].name}`}else oe("result-title").textContent=e==="crash"?"TOTALED":"RUN COMPLETE",oe("result-sub").textContent=`${Pe.playerCar?.spec?.name||"CAR"} \xB7 ${sn[Pe.themeId].name}`;oe("res-score").textContent=i.score.toLocaleString(),oe("res-dist").textContent=`${i.distanceKm.toFixed(2)} km`,oe("res-speed").textContent=`${i.maxSpeedKmh} km/h`,oe("res-near").textContent=`${i.nearMisses} / ${i.knockdowns} KD`,oe("res-reward").textContent=`+${r.toLocaleString()} CR`,pd.hidden=!1,ws()},onDriftBank({points:s}){let e=Math.max(50,Math.round(s*.25));De.credits+=e,cn(),Ge.playPickup(!0),Yt(`\u{1F525} DRIFT +${s.toLocaleString()} (+${e} CR)`,"#ff8c24",1100)},onSpeedTrap({name:s,kmh:e,pts:t}){let n=Math.max(100,Math.round(t*.35));De.credits+=n,cn(),Ge.playPickup(!0),Yt(`\u26A1 ${e} KM/H \xB7 ${s} (+${n} CR)`,"#ffd43b",1400)},onStreetRaceStart(s){Ge.playBeep(!0),Yt(`\u{1F3C1} ${s.name} \u2014 GO!`,"#00f0ff",1400)},onStreetCheckpoint(s,e){Ge.playPickup(!1),Yt(`CHECKPOINT ${s}/${e}`,"#38ef7d",750)},onStreetRaceComplete({race:s,timeSec:e}){De.credits+=s.reward,cn(),Ge.playVictory(),Yt(`\u{1F3C6} ${s.name} \xB7 ${e.toFixed(1)}s (+${s.reward} CR)`,"#38ef7d",2200)},onDistrict(s){Yt(`\u{1F4CD} ${s}`,"#00f0ff",1200)}});Pe.applyTheme(De.settings.theme);Pe.setQuality(De.settings.quality);async function gd(){let s=jt.find(r=>r.id===De.selectedCar)||jt[0],e=Tr(s.id),t=eo.find(r=>r.id===e.glowId)?.hex||null;Ge.setEngineType(s.engineProfile),bd(s,e);let n=++Nm;Cl&&(Cl.hidden=!1);let i=Pe.setPlayerCar(s.id,{paintHex:e.paintHex,rimStyle:e.rimStyle,glowHex:t,upgrades:e.upgrades});qm=i;try{await i}catch(r){console.error("Failed to load car GLB:",r),Yt("Model load error \u2014 retry","#ff3144",2e3)}finally{n===Nm&&Cl&&(Cl.hidden=!0)}}function bd(s,e){oe("car-badge").textContent=s.badge,oe("car-title").textContent=s.name,oe("car-sub").textContent=s.subtitle;let t=e.upgrades,n=Math.min(100,s.stats.speed+t.engine*3),i=Math.min(100,s.stats.accel+t.engine*2+t.turbo*1),r=Math.min(100,s.stats.handling+t.handling*3),a=Math.min(100,s.stats.nitro+t.turbo*4);oe("stat-speed").style.width=`${n}%`,oe("stat-speed-val").textContent=n,oe("stat-accel").style.width=`${i}%`,oe("stat-accel-val").textContent=i,oe("stat-handling").style.width=`${r}%`,oe("stat-handling-val").textContent=r,oe("stat-nitro").style.width=`${a}%`,oe("stat-nitro-val").textContent=a,oe("garage-credits").textContent=`${De.credits.toLocaleString()} CR`}function $n(){let s=oe("car-strip");s.innerHTML="";for(let l of jt){let h=Tr(l.id),u=h.paintHex==="stock"?"linear-gradient(135deg, #dce6f5, #6c7a96)":h.paintHex,d=document.createElement("button");d.className=`car-card ${De.selectedCar===l.id?"active":""}`,d.innerHTML=`
      <div class="cc-name"><span class="cc-dot" style="background:${u}"></span>${l.name}</div>
      <div class="cc-meta">${l.badge} \xB7 ${l.physics.maxSpeedKmh} km/h</div>
    `,d.addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),Ge.stopRevClip(),De.selectedCar=l.id,cn(),gd(),$n()}),s.appendChild(d)}let e=Tr(De.selectedCar),t=oe("paint-swatches");t.innerHTML="";for(let l of Ts){let h=l.hex==="stock",u=document.createElement("button");u.className=`swatch ${h?"stock":""} ${e.paintHex.toLowerCase()===l.hex.toLowerCase()?"active":""}`,h||(u.style.background=l.hex),u.title=l.name,u.addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),e.paintHex=l.hex,cn(),Pe.playerCar?.setPaint(l.hex),$n()}),t.appendChild(u)}let n=oe("glow-swatches");n.innerHTML="";for(let l of eo){let h=document.createElement("button");h.className=`swatch ${l.hex?"":"off"} ${e.glowId===l.id?"active":""}`,l.hex&&(h.style.background=l.hex),h.title=l.name,h.addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),e.glowId=l.id,cn(),Pe.playerCar?.setUnderglow(l.hex),$n()}),n.appendChild(h)}let i=oe("rim-chips");i.innerHTML="";for(let l of Dd){let h=document.createElement("button");h.className=`chip ${e.rimStyle===l.id?"active":""}`,h.textContent=l.name,h.addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),e.rimStyle=l.id,cn(),Pe.playerCar?.setRim(l.id),$n()}),i.appendChild(h)}let r=oe("tune-grid");r.innerHTML="";for(let l of[{key:"engine",label:"ENGINE"},{key:"turbo",label:"TURBO / NOS"},{key:"handling",label:"HANDLING"},{key:"brakes",label:"BRAKES"}]){let h=e.upgrades[l.key]||0,u=h>=3,d=u?0:Nd[h+1],f=document.createElement("div");f.className="tune-card",f.innerHTML=`
      <div class="tune-top"><span>${l.label}</span><span>LV ${h}/3</span></div>
      <div class="tune-pips">${[1,2,3].map(p=>`<i class="${p<=h?"on":""}"></i>`).join("")}</div>
      <button class="tune-btn" ${u||De.credits<d?"disabled":""}>
        ${u?"MAXED":`UPGRADE \xB7 ${d} CR`}
      </button>
    `,f.querySelector(".tune-btn").addEventListener("click",()=>{u||De.credits<d||(Ge.unlock(),Ge.playUiClick(),De.credits-=d,e.upgrades[l.key]=h+1,cn(),bd(jt.find(p=>p.id===De.selectedCar),e),$n())}),r.appendChild(f)}let a=oe("mode-cards");a.innerHTML="";for(let l of Pr){let h=document.createElement("button");h.className=`mode-card ${De.settings.mode===l.id?"active":""}`,h.innerHTML=`<b>${l.name}</b><span>${l.desc}</span>`,h.addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),De.settings.mode=l.id,cn(),oe("race-mode-label").textContent=l.name,$n()}),a.appendChild(h)}let o=Pr.find(l=>l.id===De.settings.mode)||Pr[0];oe("race-mode-label").textContent=o.name;let c=oe("theme-chips");c.innerHTML='<span style="font-size:9px;font-weight:800;color:rgba(255,255,255,0.6);margin-right:4px">TRACK</span>';for(let l of Object.keys(sn)){let h=sn[l],u=document.createElement("button");u.className=`chip ${De.settings.theme===h.id?"active":""}`,u.textContent=h.name,u.addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),De.settings.theme=h.id,cn(),Pe.applyTheme(h.id),xd(),$n()}),c.appendChild(u)}}function xd(){let s={night:"\u{1F303}",sunset:"\u{1F334}",dawn:"\u{1F3D4}\uFE0F"};oe("btn-theme-quick").textContent=s[De.settings.theme]||"\u{1F303}"}function Ym(){let s=De.settings.muted?"\u{1F507}":"\u{1F50A}";oe("btn-mute-garage").textContent=s,oe("btn-mute-race").textContent=s}document.querySelectorAll(".tab-btn").forEach(s=>{s.addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),document.querySelectorAll(".tab-btn").forEach(e=>e.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(e=>e.classList.remove("active")),s.classList.add("active"),oe(`panel-${s.dataset.tab}`).classList.add("active")})});oe("glb-input").addEventListener("change",async s=>{let e=s.target.files?.[0];if(e){Yt("Loading 3D model...","#ff2ba6",2500);try{let t=jt.find(a=>a.id===De.selectedCar)||jt[0],n=Tr(t.id),i=eo.find(a=>a.id===n.glowId)?.hex||null,r=await Am(e,t,i);Pe.setCustomGLBCar(r),oe("car-title").textContent=r.spec.name,oe("car-badge").textContent="CUSTOM .GLB",Yt("Custom car loaded!","#38ef7d",1800)}catch(t){console.error(t),Yt("Failed to load .GLB file","#ff3144",2200)}s.target.value=""}});oe("btn-theme-quick").addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick();let s=["night","sunset","dawn"],e=s[(s.indexOf(De.settings.theme)+1)%s.length];De.settings.theme=e,cn(),Pe.applyTheme(e),xd(),$n()});var _d=()=>{Ge.unlock(),De.settings.muted=!De.settings.muted,Ge.setMuted(De.settings.muted),cn(),Ym()};oe("btn-mute-garage").addEventListener("click",_d);oe("btn-mute-race").addEventListener("click",_d);oe("btn-fullscreen").addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick();let s=document.documentElement;document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):(s.requestFullscreen?.().catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{}))});function Ss(){document.querySelectorAll("#set-quality button").forEach(n=>{n.classList.toggle("active",n.dataset.val===De.settings.quality)}),document.querySelectorAll("#set-control button").forEach(n=>{n.classList.toggle("active",n.dataset.val===De.settings.control)});let s=oe("set-autogas");s.textContent=De.settings.autoGas?"ON":"OFF",s.classList.toggle("on",De.settings.autoGas);let e=oe("set-showtouch");e.textContent=De.settings.showTouch.toUpperCase(),e.classList.toggle("on",De.settings.showTouch==="on");let t=De.settings.showTouch==="on"||De.settings.showTouch==="auto"&&Hm;Jv.classList.toggle("visible",t),$v.style.display=t?"none":"block",Zv.hidden=De.settings.control!=="buttons",Xm.hidden=De.settings.control!=="slider",Pe.input.autoGas=De.settings.autoGas}oe("btn-settings").addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),Ss(),Wm.hidden=!1});oe("btn-close-settings").addEventListener("click",()=>{Ge.playUiClick(),Wm.hidden=!0});document.querySelectorAll("#set-quality button").forEach(s=>{s.addEventListener("click",()=>{De.settings.quality=s.dataset.val,Pe.setQuality(s.dataset.val),cn(),Ss()})});document.querySelectorAll("#set-control button").forEach(s=>{s.addEventListener("click",()=>{De.settings.control=s.dataset.val,s.dataset.val==="tilt"&&typeof DeviceOrientationEvent?.requestPermission=="function"&&DeviceOrientationEvent.requestPermission().catch(()=>{}),cn(),Ss()})});oe("set-autogas").addEventListener("click",()=>{De.settings.autoGas=!De.settings.autoGas,cn(),Ss()});oe("set-showtouch").addEventListener("click",()=>{let s=["auto","on","off"];De.settings.showTouch=s[(s.indexOf(De.settings.showTouch)+1)%s.length],cn(),Ss()});var yd=!1,ud=0,dd=0;Er.addEventListener("pointerdown",s=>{Pe.state==="garage"&&(yd=!0,Pe.garageAutoSpin=!1,ud=s.clientX,dd=s.clientY,Er.setPointerCapture?.(s.pointerId))});Er.addEventListener("pointermove",s=>{if(!yd||Pe.state!=="garage")return;let e=s.clientX-ud,t=s.clientY-dd;ud=s.clientX,dd=s.clientY,Pe.garageTargetYaw-=e*.009,Pe.garagePitch=Math.max(.08,Math.min(.62,Pe.garagePitch+t*.004))});var Km=()=>{yd=!1};Er.addEventListener("pointerup",Km);Er.addEventListener("pointercancel",Km);oe("btn-rev-engine")?.addEventListener("click",()=>{let s=jt.find(t=>t.id===De.selectedCar)||jt[0];Ge.unlock(),Ge.playRealRevClip(s.revClip);let e=oe("btn-rev-engine");e.classList.add("revving"),setTimeout(()=>e.classList.remove("revving"),700)});async function Za(){if(Ge.unlock(),Ge.playUiClick(),Ge.stopRevClip(),!Pe.playerCar)try{await qm}catch{}if(!Pe.playerCar){Yt("Wait for 3D car to finish loading...","#ffb800",1400);return}let s=Tr(De.selectedCar);Gm.classList.remove("active"),zm.classList.add("active"),pd.hidden=!0,Ms.hidden=!0,vs.hidden=!0,Ss(),ws(),Pe.startRace(De.settings.mode,s.upgrades);let e=De.settings.mode==="openworld";oe("duel-bar").hidden=De.settings.mode!=="race",oe("hud-lives").style.display=De.settings.mode==="rush"?"flex":"none",oe("ow-minimap-wrap").hidden=!e,oe("ow-banner").hidden=!e,oe("ow-drift-pill").hidden=!0,oe("btn-drift").hidden=!e,oe("key-hint")&&(oe("key-hint").textContent=e?"WASD / Arrows \xB7 Shift DRIFT \xB7 Space NOS \xB7 T Warp \xB7 C Cam \xB7 P Pause":"WASD / Arrows \xB7 2\xD7 Space SHOCKWAVE \xB7 C Cam \xB7 P Pause")}function vd(){Ge.unlock(),Ge.playUiClick(),ws(),Ms.hidden=!0,pd.hidden=!0,vs.hidden=!0,oe("ow-minimap-wrap").hidden=!0,oe("ow-banner").hidden=!0,oe("ow-drift-pill").hidden=!0,oe("btn-drift").hidden=!0,zm.classList.remove("active"),Gm.classList.add("active"),Pe.enterGarage(),Vm.style.opacity="0",hd.style.opacity="0",$n(),bd(jt.find(s=>s.id===De.selectedCar),Tr(De.selectedCar))}oe("btn-race").addEventListener("click",Za);oe("btn-replay").addEventListener("click",Za);oe("btn-restart-pause").addEventListener("click",Za);oe("btn-garage-pause").addEventListener("click",vd);oe("btn-garage-res").addEventListener("click",vd);oe("btn-cam").addEventListener("click",()=>{Ge.unlock(),Ge.playUiClick(),Yt(Pe.cycleCamera(),"#00f0ff",900)});oe("btn-pause").addEventListener("click",()=>{(Pe.state==="racing"||Pe.state==="countdown")&&(Pe.pause(),ws(),Ms.hidden=!1)});oe("btn-resume").addEventListener("click",()=>{Ms.hidden=!0,Pe.resume()});var Pl=[{id:"drift",label:"\u{1F4CD} DRIFT PARK"},{id:"touge",label:"\u{1F4CD} TOUGE PASS"},{id:"ring",label:"\u{1F4CD} APEX RING"},{id:"downtown",label:"\u{1F4CD} DOWNTOWN"}],Il=0;function jm(){if(Pe.mode!=="openworld"||Pe.state!=="racing")return;Ge.unlock(),Ge.playUiClick();let s=Pl[Il%Pl.length];Pe.teleportOpenWorld(s.id),Il=(Il+1)%Pl.length,oe("btn-ow-warp").textContent=Pl[Il].label}oe("btn-ow-warp")?.addEventListener("click",jm);var wn=new Set,Qn={left:new Set,right:new Set,gas:new Set,brake:new Set,nitro:new Set,handbrake:new Set},Dl=0,Jm=0;function ws(){wn.clear();for(let s of Object.keys(Qn))Qn[s].clear();Dl=0,document.querySelectorAll(".t-btn.pressed").forEach(s=>s.classList.remove("pressed")),md.style.left="50%",Pe.input.gas=0,Pe.input.brake=0,Pe.input.steer=0,Pe.input.nitro=!1,Pe.input.handbrake=!1}function Zm(){let s=performance.now();(s-Dm<380||Pe.nitro>=(Pe.nitroMax||100)*.96)&&Pe.triggerShockwaveAttempt(),Dm=s}function Ar(s,e){let t=oe(s);if(!t)return;let n=r=>{r.preventDefault(),Ge.unlock(),Qn[e].add(r.pointerId),t.classList.add("pressed"),t.setPointerCapture?.(r.pointerId),e==="nitro"&&Zm()},i=r=>{Qn[e].delete(r.pointerId),Qn[e].size===0&&t.classList.remove("pressed")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}Ar("btn-left","left");Ar("btn-right","right");Ar("btn-gas","gas");Ar("btn-brake","brake");Ar("btn-nitro","nitro");Ar("btn-drift","handbrake");var Ll=null,Rr=Xm.querySelector(".slider-track"),$m=s=>{let e=Rr.getBoundingClientRect(),t=Math.max(-1,Math.min(1,(s-e.left)/e.width*2-1));Dl=t,md.style.left=`${(t*.5+.5)*100}%`};Rr.addEventListener("pointerdown",s=>{s.preventDefault(),Ge.unlock(),Ll=s.pointerId,Rr.setPointerCapture?.(s.pointerId),$m(s.clientX)});Rr.addEventListener("pointermove",s=>{s.pointerId===Ll&&$m(s.clientX)});var Qm=s=>{s.pointerId===Ll&&(Ll=null,Dl=0,md.style.left="50%")};Rr.addEventListener("pointerup",Qm);Rr.addEventListener("pointercancel",Qm);window.addEventListener("deviceorientation",s=>{if(De.settings.control!=="tilt"||Pe.state!=="racing")return;let t=window.innerWidth>window.innerHeight?s.beta||0:s.gamma||0,n=window.screen?.orientation?.angle===270?-1:1;Jm=Math.max(-1,Math.min(1,t*n/22))});window.addEventListener("keydown",s=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),wn.add(s.code),s.repeat)return;Ge.unlock();let e=Pe.mode==="openworld";s.code==="Space"||!e&&(s.code==="ShiftLeft"||s.code==="ShiftRight")?Zm():s.code==="KeyT"&&e&&Pe.state==="racing"?jm():s.code==="KeyC"&&(Pe.state==="racing"||Pe.state==="countdown")?Yt(Pe.cycleCamera(),"#00f0ff",900):(s.code==="KeyP"||s.code==="Escape")&&(Pe.state==="racing"||Pe.state==="countdown")?(Pe.pause(),ws(),Ms.hidden=!1):(s.code==="KeyP"||s.code==="Escape")&&Pe.state==="paused"?(Ms.hidden=!0,Pe.resume()):s.code==="KeyM"?_d():s.code==="KeyR"&&(Pe.state==="racing"||Pe.state==="paused"||Pe.state==="gameover"||Pe.state==="victory")&&Za()});window.addEventListener("keyup",s=>wn.delete(s.code));function Qv(){let s=Pe.mode==="openworld",e=wn.has("KeyW")||wn.has("ArrowUp"),t=wn.has("KeyS")||wn.has("ArrowDown"),n=wn.has("KeyA")||wn.has("ArrowLeft"),i=wn.has("KeyD")||wn.has("ArrowRight"),r=wn.has("ShiftLeft")||wn.has("ShiftRight"),a=wn.has("Space")||!s&&r;Pe.input.gas=e||Qn.gas.size>0?1:0,Pe.input.brake=t||Qn.brake.size>0?1:0,Pe.input.nitro=a||Qn.nitro.size>0,Pe.input.handbrake=s&&r||Qn.handbrake.size>0;let o=0;(n||Qn.left.size>0)&&(o-=1),(i||Qn.right.size>0)&&(o+=1),o===0&&De.settings.control==="slider"&&(o=Dl),o===0&&De.settings.control==="tilt"&&(o=Jm),Pe.input.steer=o,Pe.input.autoGas=De.settings.autoGas}document.addEventListener("visibilitychange",()=>{document.hidden&&(ws(),(Pe.state==="racing"||Pe.state==="countdown")&&(Pe.pause(),Ms.hidden=!1))});window.addEventListener("blur",ws);window.addEventListener("resize",()=>Pe.resize());var km=oe("rpm-arc"),eM=oe("hud-speed"),tM=oe("hud-gear"),Fm=oe("hud-nitro-fill"),nM=oe("hud-score"),iM=oe("hud-dist"),ld=oe("combo-pill"),sM=Array.from(document.querySelectorAll("#hud-lives .life")),fd=oe("minimap-canvas"),Um=fd?.getContext("2d"),rM=[-420,-280,-140,0,140,280,420];function aM(s){if(!Um||!s)return;let e=Um,t=fd.width,n=fd.height,i=t*.5,r=n*.5,a=.24;e.clearRect(0,0,t,n),e.save(),e.beginPath(),e.arc(i,r,i-1,0,Math.PI*2),e.clip(),e.fillStyle="#070d1d",e.fillRect(0,0,t,n),e.translate(i,r),e.rotate(s.heading),e.translate(-s.x*a,-s.z*a),e.fillStyle="rgba(255, 43, 166, 0.22)",e.fillRect(153*a,153*a,254*a,254*a),e.fillStyle="rgba(42, 220, 115, 0.24)",e.fillRect(-407*a,-407*a,254*a,254*a),e.strokeStyle="rgba(170, 200, 240, 0.42)",e.lineWidth=4.8;for(let o of rM)e.beginPath(),e.moveTo(o*a,-430*a),e.lineTo(o*a,430*a),e.stroke(),e.beginPath(),e.moveTo(-430*a,o*a),e.lineTo(430*a,o*a),e.stroke();e.strokeStyle="rgba(0, 240, 255, 0.65)",e.lineWidth=2,e.strokeRect(-420*a,-420*a,840*a,840*a),e.fillStyle="rgba(255, 255, 255, 0.55)";for(let o of s.traffic)e.fillRect(o.x*a-1.5,o.z*a-1.5,3,3);e.fillStyle="#ffd43b";for(let o of s.speedTraps)e.beginPath(),e.arc(o.x*a,o.z*a,3.2,0,Math.PI*2),e.fill();if(s.activeRace&&s.activeRace.target){let[o,c]=s.activeRace.target;e.strokeStyle="#38ef7d",e.lineWidth=2.2,e.beginPath(),e.moveTo(s.x*a,s.z*a),e.lineTo(o*a,c*a),e.stroke(),e.fillStyle="#38ef7d",e.beginPath(),e.arc(o*a,c*a,5.2,0,Math.PI*2),e.fill()}else{e.fillStyle="#00f0ff";for(let o of s.races)e.beginPath(),e.arc(o.startX*a,o.startZ*a,4.2,0,Math.PI*2),e.fill()}e.restore(),e.save(),e.translate(i,r),e.fillStyle="#ffffff",e.shadowColor="#00f0ff",e.shadowBlur=6,e.beginPath(),e.moveTo(0,-7),e.lineTo(5,6),e.lineTo(0,3),e.lineTo(-5,6),e.closePath(),e.fill(),e.restore()}function oM(s){if(!s)return;eM.textContent=String(Math.round(s.speedKmh)),tM.textContent=String(s.gear),nM.textContent=s.score.toLocaleString(),iM.textContent=`${s.distanceKm.toFixed(2)} km`;let e=282*(1-Math.max(0,Math.min(1,s.rpmNorm)));km.setAttribute("stroke-dashoffset",e.toFixed(1)),km.setAttribute("stroke",s.nitroLevel===2?"#e240ff":s.nitroLevel===1?"#00f0ff":s.rpmNorm>.86?"#ff3144":"#38ef7d");let t=s.nitro/Math.max(1,s.nitroMax)*100;if(Fm.style.width=`${Math.max(0,Math.min(100,t))}%`,Fm.style.background=s.nitroLevel===2?"linear-gradient(90deg, #b829ff, #ff4df0)":s.shockwaveReady?"linear-gradient(90deg, #00e5ff, #e240ff)":"linear-gradient(90deg, #0088ff, #00f0ff)",cd.classList.toggle("shock-ready",!!s.shockwaveReady),cd.classList.toggle("shock-active",s.nitroLevel===2),cd.textContent=s.nitroLevel===2?"WAVE":s.shockwaveReady?"2\xD7NOS":"NOS",sM.forEach((i,r)=>i.classList.toggle("active",r<s.lives)),s.combo>1?(ld.hidden=!1,ld.textContent=`\xD7${s.combo} COMBO`):ld.hidden=!0,s.mode==="race"){let i=oe("duel-gap");i.textContent=`POS ${s.racePos}/${s.totalRacers}`,i.classList.toggle("behind",s.racePos>1),oe("duel-time").textContent=`${s.raceTime.toFixed(1)}s`,oe("duel-player-fill").style.width=`${(s.duelProgress*100).toFixed(1)}%`,oe("duel-player-dot").style.left=`${(s.duelProgress*100).toFixed(1)}%`,oe("duel-rival-dot").style.left=`${(s.rivalProgress*100).toFixed(1)}%`}else if(s.mode==="openworld"&&s.ow){let i=s.ow;oe("ow-district").textContent=i.activeRace?i.activeRace.name:i.district;let r=oe("ow-race-info");i.activeRace?(r.hidden=!1,r.textContent=`CP ${i.activeRace.cpIdx+1}/${i.activeRace.total} \xB7 ${i.activeRace.timer.toFixed(1)}s`):r.hidden=!0;let a=oe("ow-drift-pill");i.driftPoints>=60?(a.hidden=!1,a.textContent=`\u{1F525} DRIFT +${i.driftPoints.toLocaleString()} \xB7 ${i.driftAngle}\xB0`):a.hidden=!0,aM(i)}let n=s.state==="racing"?Math.max(0,Math.min(.92,(s.speedKmh-205)/170+(s.nitroLevel===2?.55:s.nitroLevel===1?.3:0))):0;Vm.style.opacity=n.toFixed(2),hd.classList.toggle("shockwave",s.nitroLevel===2),hd.style.opacity=s.nitroLevel>0&&s.state==="racing"?s.nitroLevel===2?"1":"0.82":"0"}var Om=performance.now();function e0(s){let e=Math.max(0,(s-Om)/1e3);Om=s,Qv();let t=Pe.tick(e);oM(t),Ge.update({active:Pe.state==="racing"||Pe.state==="countdown",rpmNorm:t?.rpmNorm||.14,throttle:t?.throttle||0,gear:t?.gear||1,nitroLevel:t?.nitroLevel||0,driftAmount:t?.driftAmount||0,speedKmh:t?.speedKmh||0,inTunnel:!!t?.inTunnel,airborne:!!t?.airborne,dt:Math.min(e,.05)}),requestAnimationFrame(e0)}gd();$n();xd();Ym();Ss();Pe.enterGarage();window.__APEX__={engine:Pe,sound:Ge,save:De,CARS:jt,beginRace:Za,goGarage:vd,loadSelectedCar:gd,renderGarageControls:$n};requestAnimationFrame(e0);
