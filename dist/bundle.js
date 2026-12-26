(()=>{var mt={LANES:4,LANE_WIDTH:3.7,ROAD_WIDTH:14.8,SHOULDER:1.5,DECK_WIDTH:17.8,LANE_CENTERS:[-5.55,-1.85,1.85,5.55],MAX_Z_AHEAD:360,MIN_Z_BEHIND:-28,SEGMENTS:78},rs=[{id:"arancio",name:"Arancio Borealis",hex:"#ff5500",metalness:.72,roughness:.16,clearcoat:1},{id:"rosso",name:"Rosso Corsa",hex:"#d9111c",metalness:.58,roughness:.15,clearcoat:1},{id:"bugatti",name:"French Racing Blue",hex:"#0057e7",metalness:.8,roughness:.15,clearcoat:1},{id:"bayside",name:"Bayside Blue",hex:"#0c5bd6",metalness:.76,roughness:.16,clearcoat:1},{id:"lizard",name:"Lizard Green",hex:"#5ce010",metalness:.66,roughness:.16,clearcoat:1},{id:"papaya",name:"Papaya Spark",hex:"#ff7a00",metalness:.74,roughness:.15,clearcoat:1},{id:"pearl",name:"Pearl White",hex:"#eef2f8",metalness:.3,roughness:.14,clearcoat:1},{id:"giallo",name:"Giallo Modena",hex:"#f7c600",metalness:.62,roughness:.16,clearcoat:1},{id:"midnight",name:"Midnight Purple",hex:"#501894",metalness:.86,roughness:.14,clearcoat:1},{id:"silver",name:"Liquid Silver",hex:"#b0bac9",metalness:.92,roughness:.14,clearcoat:1},{id:"obsidian",name:"Carbon Stealth",hex:"#191d26",metalness:.78,roughness:.18,clearcoat:.9},{id:"sakura",name:"Cyber Pink",hex:"#f53b94",metalness:.68,roughness:.16,clearcoat:1}],na=[{id:"off",name:"Off",hex:null},{id:"cyan",name:"Cyan",hex:"#00f0ff"},{id:"magenta",name:"Shockwave",hex:"#ff1ea6"},{id:"amber",name:"Solar",hex:"#ff8c00"},{id:"lime",name:"Acid Lime",hex:"#5eff1a"},{id:"blue",name:"Cobalt",hex:"#2b6cff"},{id:"red",name:"Crimson",hex:"#ff1c30"}],_d=[{id:"alloy",name:"Alloy"},{id:"gold",name:"Gold"},{id:"black",name:"Stealth"},{id:"white",name:"JDM White"},{id:"chrome",name:"Chrome"}],en=[{id:"aventador_svj",name:"LAMBO SVJ",badge:"S-CLASS \xB7 V12",subtitle:"6.5L NA V12 \xB7 770 HP \xB7 Italian Wedge",defaultPaint:"arancio",defaultRim:"black",defaultGlow:"amber",width:2.1,length:4.8,height:1.13,wheelBase:2.74,wheelRadius:.36,wheelWidth:.33,caliperColor:"#ff6a00",engineType:"v12",stats:{speed:96,accel:95,handling:92,nitro:90},physics:{maxSpeedKmh:368,accelRate:32,brakeRate:40,steerSpeed:11.2,grip:.95,nitroPower:1.32,shockwavePower:1.46,nitroCapacity:100,nitroDrain:23,nitroRegen:4.6,redlineRpm:8800,gears:[0,72,130,188,248,308,368]}},{id:"bugatti_chiron",name:"CHIRON W16",badge:"S-CLASS \xB7 W16",subtitle:"8.0L Quad-Turbo W16 \xB7 1500 HP \xB7 Hypercar",defaultPaint:"bugatti",defaultRim:"chrome",defaultGlow:"cyan",width:2.08,length:4.64,height:1.21,wheelBase:2.71,wheelRadius:.37,wheelWidth:.35,caliperColor:"#00aaff",engineType:"w16",stats:{speed:100,accel:99,handling:89,nitro:93},physics:{maxSpeedKmh:420,accelRate:35.5,brakeRate:42,steerSpeed:10.6,grip:.94,nitroPower:1.28,shockwavePower:1.4,nitroCapacity:110,nitroDrain:24,nitroRegen:4.8,redlineRpm:7200,gears:[0,86,154,222,290,355,420]}},{id:"ferrari_pista",name:"FERRARI F8",badge:"S-CLASS \xB7 V8",subtitle:"3.9L Twin-Turbo Flat-Plane V8 \xB7 720 HP",defaultPaint:"rosso",defaultRim:"gold",defaultGlow:"off",width:2.02,length:4.64,height:1.19,wheelBase:2.66,wheelRadius:.35,wheelWidth:.31,caliperColor:"#ffd400",engineType:"v8_flat",stats:{speed:94,accel:93,handling:98,nitro:88},physics:{maxSpeedKmh:354,accelRate:31.2,brakeRate:42,steerSpeed:12.2,grip:.98,nitroPower:1.31,shockwavePower:1.45,nitroCapacity:100,nitroDrain:23,nitroRegen:5,redlineRpm:8400,gears:[0,68,124,180,238,296,354]}},{id:"porsche_gt3rs",name:"911 GT3 RS",badge:"A-CLASS \xB7 FLAT-6",subtitle:"4.0L NA Flat-6 \xB7 9000 RPM Track Weapon",defaultPaint:"lizard",defaultRim:"black",defaultGlow:"lime",width:1.98,length:4.58,height:1.26,wheelBase:2.52,wheelRadius:.35,wheelWidth:.31,caliperColor:"#ffdc00",engineType:"flat6",stats:{speed:91,accel:92,handling:100,nitro:91},physics:{maxSpeedKmh:338,accelRate:30.8,brakeRate:44,steerSpeed:12.6,grip:.99,nitroPower:1.33,shockwavePower:1.48,nitroCapacity:105,nitroDrain:22,nitroRegen:5.4,redlineRpm:9e3,gears:[0,65,118,172,228,282,338]}},{id:"mclaren_p1",name:"McLAREN P1",badge:"S-CLASS \xB7 HYBRID",subtitle:"3.8L Twin-Turbo V8 + E-Motor \xB7 903 HP",defaultPaint:"papaya",defaultRim:"black",defaultGlow:"amber",width:2.02,length:4.6,height:1.15,wheelBase:2.67,wheelRadius:.35,wheelWidth:.31,caliperColor:"#ff7700",engineType:"v8_flat",stats:{speed:97,accel:97,handling:96,nitro:94},physics:{maxSpeedKmh:374,accelRate:34,brakeRate:42,steerSpeed:12,grip:.97,nitroPower:1.33,shockwavePower:1.47,nitroCapacity:108,nitroDrain:22,nitroRegen:5.5,redlineRpm:8500,gears:[0,74,134,194,254,314,374]}},{id:"skyline_r34",name:"GT-R R34",badge:"JDM \xB7 AWD",subtitle:"2.6L Twin-Turbo RB26DETT \xB7 Bayside Icon",defaultPaint:"bayside",defaultRim:"gold",defaultGlow:"cyan",width:1.9,length:4.6,height:1.31,wheelBase:2.67,wheelRadius:.34,wheelWidth:.29,caliperColor:"#e5a000",engineType:"rb26",stats:{speed:90,accel:91,handling:95,nitro:96},physics:{maxSpeedKmh:334,accelRate:29.8,brakeRate:39,steerSpeed:11.6,grip:.96,nitroPower:1.36,shockwavePower:1.5,nitroCapacity:114,nitroDrain:21,nitroRegen:6,redlineRpm:8200,gears:[0,62,114,166,220,276,334]}},{id:"supra_mk4",name:"SUPRA MK4",badge:"JDM \xB7 2JZ",subtitle:"3.0L Big-Single-Turbo 2JZ-GTE \xB7 1000 HP",defaultPaint:"pearl",defaultRim:"chrome",defaultGlow:"magenta",width:1.92,length:4.54,height:1.26,wheelBase:2.58,wheelRadius:.34,wheelWidth:.3,caliperColor:"#e51d2a",engineType:"2jz",stats:{speed:93,accel:90,handling:89,nitro:100},physics:{maxSpeedKmh:348,accelRate:29.2,brakeRate:37,steerSpeed:10.8,grip:.91,nitroPower:1.4,shockwavePower:1.55,nitroCapacity:124,nitroDrain:20,nitroRegen:6.5,redlineRpm:7800,gears:[0,66,120,174,230,288,348]}},{id:"rx7_fd",name:"RX-7 FD3S",badge:"JDM \xB7 ROTARY",subtitle:"1.3L Twin-Turbo 13B Rotary \xB7 9000 RPM",defaultPaint:"giallo",defaultRim:"white",defaultGlow:"amber",width:1.88,length:4.42,height:1.22,wheelBase:2.5,wheelRadius:.34,wheelWidth:.28,caliperColor:"#ff2030",engineType:"rotary",stats:{speed:89,accel:91,handling:97,nitro:96},physics:{maxSpeedKmh:332,accelRate:29.6,brakeRate:40,steerSpeed:12.1,grip:.95,nitroPower:1.37,shockwavePower:1.52,nitroCapacity:116,nitroDrain:21,nitroRegen:6.2,redlineRpm:9200,gears:[0,62,114,166,220,276,332]}}],An={night:{id:"night",name:"Tokyo Bay Neon",skyTop:"#030616",skyMid:"#0d163c",skyHorizon:"#3c155e",fogColor:"#191038",fogDensity:.0036,ambientColor:"#7b92db",ambientIntensity:.95,hemiSky:"#5882f0",hemiGround:"#1b112c",hemiIntensity:1,sunColor:"#a8c8ff",sunIntensity:1.65,sunPos:[30,58,-80],rimColor:"#ff2ca8",rimIntensity:1.35,rimPos:[-35,18,40],lampColor:"#ffe3a8",lampGlow:"#ffbe55",asphaltTint:"#cdd8f5",wetIntensity:.92,sunDiscColor:"#e4eeff",sunDiscGlow:"#528dff",sunDiscY:.21,envTop:"#081232",envMid:"#2a1855",envBottom:"#070914",waterColor:"#060c1f",starsOpacity:.95,neonA:"#00f0ff",neonB:"#ff2ba6",hasPalms:!1,hasMountains:!1},sunset:{id:"sunset",name:"Dubai Golden Coast",skyTop:"#18184a",skyMid:"#8a325c",skyHorizon:"#ff8a3d",fogColor:"#cc5c42",fogDensity:.0032,ambientColor:"#ffbe99",ambientIntensity:1.05,hemiSky:"#ff9c66",hemiGround:"#321e3f",hemiIntensity:1.05,sunColor:"#ffd4a0",sunIntensity:2.4,sunPos:[-18,22,-110],rimColor:"#7a6bff",rimIntensity:.95,rimPos:[40,26,30],lampColor:"#ffda9e",lampGlow:"#ff9436",asphaltTint:"#f0d4c6",wetIntensity:.72,sunDiscColor:"#fff5c8",sunDiscGlow:"#ff6a1f",sunDiscY:.13,envTop:"#24225e",envMid:"#e66542",envBottom:"#1c1428",waterColor:"#2d1c34",starsOpacity:.12,neonA:"#ffaa22",neonB:"#ff2d78",hasPalms:!0,hasMountains:!1},dawn:{id:"dawn",name:"Alpine Tunnel Run",skyTop:"#0a1f3d",skyMid:"#1f5578",skyHorizon:"#9be0d8",fogColor:"#43798c",fogDensity:.0034,ambientColor:"#bfe6f0",ambientIntensity:1.08,hemiSky:"#8fe0ee",hemiGround:"#1a2736",hemiIntensity:1.05,sunColor:"#fff3d6",sunIntensity:2.15,sunPos:[42,34,-100],rimColor:"#00eaff",rimIntensity:.85,rimPos:[-40,18,25],lampColor:"#ddf6ff",lampGlow:"#8aeaff",asphaltTint:"#d6e8ee",wetIntensity:.8,sunDiscColor:"#fffbe6",sunDiscGlow:"#6cf0dd",sunDiscY:.19,envTop:"#14385c",envMid:"#68b9c4",envBottom:"#111e2b",waterColor:"#102a3d",starsOpacity:.05,neonA:"#00f2ff",neonB:"#5effb8",hasPalms:!1,hasMountains:!0}},ia=[{id:"rush",name:"ASPHALT RUSH",desc:"Ramps, Shockwave & traffic \xB7 3 shields"},{id:"duel",name:"RIVAL DUEL",desc:"1v1 hypercar sprint \xB7 3.5 km finish"},{id:"cruise",name:"FREE CRUISE",desc:"No crash game-over \xB7 Stunts & drift"}],Md=[0,800,2e3,4200],vd={quality:"auto",control:"buttons",autoGas:!1,muted:!1,theme:"night",mode:"rush"},sa=[{id:"sedan",width:1.84,length:4.56,height:1.4,speedMin:96,speedMax:136,weight:32},{id:"coupe",width:1.88,length:4.44,height:1.28,speedMin:118,speedMax:162,weight:24},{id:"hatch",width:1.78,length:4.02,height:1.44,speedMin:90,speedMax:126,weight:18},{id:"suv",width:2,length:4.72,height:1.74,speedMin:95,speedMax:130,weight:18},{id:"van",width:1.94,length:4.8,height:1.9,speedMin:78,speedMax:110,weight:6},{id:"bus",width:2.38,length:9.2,height:2.95,speedMin:70,speedMax:88,weight:2}],Ec=["#dce1ea","#252b36","#838c9c","#184b96","#9a1822","#235846","#c69a4a","#485668","#eef0f5","#52366e","#c45926","#216e7e"];var Mf=0,xh=1,vf=2;var Lo=1,Sf=2,mr=3,ci=0,sn=1,Tt=2,Ms=0,gr=1,hn=2,_h=3,Mh=4,wf=5;var vs=100,Tf=101,bf=102,Ef=103,Af=104,Rf=200,Cf=201,If=202,Pf=203,vh=204,Sh=205,Lf=206,Bf=207,Nf=208,Df=209,Uf=210,Ff=211,Of=212,Hf=213,kf=214,Ga=0,Va=1,Wa=2,Zs=3,Xa=4,qa=5,Ya=6,Ka=7,wh=0,zf=1,Gf=2,hi=0,Th=1,bh=2,Eh=3,Bo=4,Ah=5,Rh=6,Ch=7,ih="attached",Vf="detached",Ih=300,Ni=301,Ki=302,Ss=303,No=304,mn=1e3,nn=1001,Js=1002,Pt=1003,yr=1004;var Do=1005;var qt=1006,xl=1007;var ui=1008;var Tn=1009,Ph=1010,Lh=1011,xr=1012,_l=1013,Zn=1014,xn=1015,Jn=1016,Ml=1017,vl=1018,ws=1020,Bh=35902,Nh=35899,Dh=1021,Uh=1022,Hn=1023,si=1026,di=1027,Sl=1028,wl=1029,Zi=1030,Tl=1031;var bl=1033,Uo=33776,Fo=33777,Oo=33778,Ho=33779,El=35840,Al=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Bl=37488,Nl=37489,ko=37490,Dl=37491,Ul=37808,Fl=37809,Ol=37810,Hl=37811,kl=37812,zl=37813,Gl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Kl=37820,Zl=37821,Jl=36492,$l=36494,jl=36495,Ql=36283,ec=36284,zo=36285,tc=36286;var ds=2300,fs=2301,ka=2302,sh=2303,rh=2400,oh=2401,ah=2402,Wf=2500;var Fh=0,Go=1,_r=2,Xf=3200;var nc=0,qf=1,Di="",xt="srgb",gn="srgb-linear",Jr="linear",St="srgb";var za=7680;var Yf=519,Kf=512,Zf=513,Jf=514,Oh=515,$f=516,jf=517,Hh=518,kh=519,zh=35044;var Gh="300 es",Dn=2e3,$s=2001;function W0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var X0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(X0.Float16Array=Float16Array);function q0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qf(){let s=js("canvas");return s.style.display="block",s}var Sd={},Qs=null;function $r(...s){let e="THREE."+s.shift();Qs?Qs("log",e,...s):console.log(e,...s)}function ep(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ue(...s){s=ep(s);let e="THREE."+s.shift();if(Qs)Qs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Xe(...s){s=ep(s);let e="THREE."+s.shift();if(Qs)Qs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Un(...s){let e=s.join(" ");e in Sd||(Sd[e]=!0,Ue(...s))}function tp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var np={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[Zs]:qa,[Va]:Va,[Ya]:Wa,[Ka]:Ka,[qa]:Zs},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,qr=Math.PI/180,ps=180/Math.PI;function $n(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function it(s,e,t){return Math.max(e,Math.min(t,s))}function Vh(s,e){return(s%e+e)%e}function Y0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function K0(s,e,t){return s!==e?(t-s)/(e-s):0}function Yr(s,e,t){return(1-t)*s+t*e}function Z0(s,e,t,n){return Yr(s,e,1-Math.exp(-t*n))}function J0(s,e=1){return e-Math.abs(Vh(s,e*2)-e)}function $0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function j0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Q0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function em(s,e){return s+Math.random()*(e-s)}function tm(s){return s*(.5-Math.random())}function nm(s){s!==void 0&&(wd=s);let e=wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function im(s){return s*qr}function sm(s){return s*ps}function rm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function om(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Vo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function am(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ic(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Xh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var sc={DEG2RAD:qr,RAD2DEG:ps,generateUUID:$n,clamp:it,euclideanModulo:Vh,mapLinear:Y0,inverseLerp:K0,lerp:Yr,damp:Z0,pingpong:J0,smoothstep:$0,smootherstep:j0,randInt:Q0,randFloat:em,randFloatSpread:tm,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:om,floorPowerOfTwo:Vo,setQuaternionFromProperEuler:am,normalize:Xh,denormalize:Wh},$h=class $h{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$h.prototype.isVector2=!0;var re=$h,In=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let S=Math.acos(m),b=Math.sin(S);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jh=class jh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;var C=jh,Ac=new C,Td=new In,Qh=class Qh{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],S=i[1],b=i[4],_=i[7],E=i[2],M=i[5],y=i[8];return r[0]=o*x+a*S+l*E,r[3]=o*m+a*b+l*M,r[6]=o*g+a*_+l*y,r[1]=c*x+h*S+u*E,r[4]=c*m+h*b+u*M,r[7]=c*g+h*_+u*y,r[2]=d*x+f*S+p*E,r[5]=d*m+f*b+p*M,r[8]=d*g+f*_+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qh.prototype.isMatrix3=!0;var je=Qh,Rc=new je,bd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){let s={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gn]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:bd,fromXYZ:Ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:bd,fromXYZ:Ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),s}var ot=lm();function wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Is,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=js("canvas")),Is.width=e.width,Is.height=e.height;let i=Is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cm=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Cc(i[o].image)):r.push(Cc(i[o]))}else r=Cc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var hm=0,Ic=new C,Yt=class s extends ri{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=nn,i=nn,r=qt,o=ui,a=Hn,l=Tn,c=s.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=$n(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mn:e.x=e.x-Math.floor(e.x);break;case nn:e.x=e.x<0?0:1;break;case Js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mn:e.y=e.y-Math.floor(e.y);break;case nn:e.y=e.y<0?0:1;break;case Js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Ih;Yt.DEFAULT_ANISOTROPY=1;var eu=class eu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(f+1)/2,E=(g+1)/2,M=(h+d)/4,y=(u+x)/4,w=(p+m)/4;return b>_&&b>E?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=y/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=y/r,i=w/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;var _t=eu,Ja=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new er(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yl=class yl{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(um,e,dm)}lookAt(e,t,n){let i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Oi.crossVectors(n,Rn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Oi.crossVectors(n,Rn)),Oi.normalize(),ra.crossVectors(Rn,Oi),i[0]=Oi.x,i[4]=ra.x,i[8]=Rn.x,i[1]=Oi.y,i[5]=ra.y,i[9]=Rn.y,i[2]=Oi.z,i[6]=ra.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],S=n[3],b=n[7],_=n[11],E=n[15],M=i[0],y=i[4],w=i[8],P=i[12],R=i[1],B=i[5],N=i[9],L=i[13],O=i[2],V=i[6],H=i[10],F=i[14],Y=i[3],G=i[7],K=i[11],se=i[15];return r[0]=o*M+a*R+l*O+c*Y,r[4]=o*y+a*B+l*V+c*G,r[8]=o*w+a*N+l*H+c*K,r[12]=o*P+a*L+l*F+c*se,r[1]=h*M+u*R+d*O+f*Y,r[5]=h*y+u*B+d*V+f*G,r[9]=h*w+u*N+d*H+f*K,r[13]=h*P+u*L+d*F+f*se,r[2]=p*M+x*R+m*O+g*Y,r[6]=p*y+x*B+m*V+g*G,r[10]=p*w+x*N+m*H+g*K,r[14]=p*P+x*L+m*F+g*se,r[3]=S*M+b*R+_*O+E*Y,r[7]=S*y+b*B+_*V+E*G,r[11]=S*w+b*N+_*H+E*K,r[15]=S*P+b*L+_*F+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],S=l*f-c*d,b=a*f-c*u,_=a*d-l*u,E=o*f-c*h,M=o*d-l*h,y=o*u-a*h;return t*(x*S-m*b+g*_)-n*(p*S-m*E+g*M)+i*(p*b-x*E+g*y)-r*(p*_-x*M+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],S=t*a-n*o,b=t*l-i*o,_=t*c-r*o,E=n*l-i*a,M=n*c-r*a,y=i*c-r*l,w=h*x-u*p,P=h*m-d*p,R=h*g-f*p,B=u*m-d*x,N=u*g-f*x,L=d*g-f*m,O=S*L-b*N+_*B+E*R-M*P+y*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return e[0]=(a*L-l*N+c*B)*V,e[1]=(i*N-n*L-r*B)*V,e[2]=(x*y-m*M+g*E)*V,e[3]=(d*M-u*y-f*E)*V,e[4]=(l*R-o*L-c*P)*V,e[5]=(t*L-i*R+r*P)*V,e[6]=(m*_-p*y-g*b)*V,e[7]=(h*y-d*_+f*b)*V,e[8]=(o*N-a*R+c*w)*V,e[9]=(n*R-t*N-r*w)*V,e[10]=(p*M-x*_+g*S)*V,e[11]=(u*_-h*M-f*S)*V,e[12]=(a*P-o*B-l*w)*V,e[13]=(t*B-n*P+i*w)*V,e[14]=(x*b-p*E-m*S)*V,e[15]=(h*E-u*b+d*S)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,S=l*c,b=l*h,_=l*u,E=n.x,M=n.y,y=n.z;return i[0]=(1-(x+g))*E,i[1]=(f+_)*E,i[2]=(p-b)*E,i[3]=0,i[4]=(f-_)*M,i[5]=(1-(d+g))*M,i[6]=(m+S)*M,i[7]=0,i[8]=(p+b)*y,i[9]=(m-S)*y,i[10]=(1-(d+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ps.set(i[0],i[1],i[2]).length(),a=Ps.set(i[4],i[5],i[6]).length(),l=Ps.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Vn.copy(this);let c=1/o,h=1/a,u=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Dn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$s)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Dn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Dn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===$s)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yl.prototype.isMatrix4=!0;var et=yl,Ps=new C,Vn=new et,um=new C(0,0,0),dm=new C(1,1,1),Oi=new C,ra=new C,Rn=new C,Ad=new et,Rd=new In,Ti=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fm=0,Cd=new C,Ls=new In,yi=new et,oa=new C,Lr=new C,pm=new C,mm=new In,Id=new C(1,0,0),Pd=new C(0,1,0),Ld=new C(0,0,1),Bd={type:"added"},gm={type:"removed"},Bs={type:"childadded",child:null},Pc={type:"childremoved",child:null},Lc=!0,Bc=!0,Dt=class s extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new Ti,n=new In,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new je}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Lc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Lr,oa,this.up):yi.lookAt(oa,Lr,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(yi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bd),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gm),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bd),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=e}};Dt.DEFAULT_UP=new C(0,1,0);var $e=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},os={h:0,s:0,l:0};function Nc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Vh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nc(o,r,e+1/3),this.g=Nc(o,r,e),this.b=Nc(o,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return ot.workingToColorSpace(ln.copy(this),e),Math.round(it(ln.r*255,0,255))*65536+Math.round(it(ln.g*255,0,255))*256+Math.round(it(ln.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(ln.copy(this),t);let n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=xt){ot.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,i=ln.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(os),Wn.s===0&&(Wn.h=os.h),os.s===0&&(os.h=Wn.h);let n=Yr(Wn.h,os.h,t),i=Yr(Wn.s,os.s,t),r=Yr(Wn.l,os.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Fe;Fe.NAMES=ip;var eo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var to=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new C,xi=new C,Dc=new C,_i=new C,Ns=new C,Ds=new C,Nd=new C,Uc=new C,Fc=new C,Oc=new C,Hc=new _t,kc=new _t,zc=new _t,nr=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xn.subVectors(e,t),i.cross(Xn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Xn.subVectors(i,t),xi.subVectors(n,t),Dc.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(xi),l=Xn.dot(Dc),c=xi.dot(xi),h=xi.dot(Dc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Hc.setScalar(0),kc.setScalar(0),zc.setScalar(0),Hc.fromBufferAttribute(e,t),kc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(kc,r.y),o.addScaledVector(zc,r.z),o}static isFrontFacing(e,t,n,i){return Xn.subVectors(n,t),xi.subVectors(e,t),Xn.cross(xi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Xn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ns.subVectors(i,n),Ds.subVectors(r,n),Uc.subVectors(e,n);let l=Ns.dot(Uc),c=Ds.dot(Uc);if(l<=0&&c<=0)return t.copy(n);Fc.subVectors(e,i);let h=Ns.dot(Fc),u=Ds.dot(Fc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ns,o);Oc.subVectors(e,r);let f=Ns.dot(Oc),p=Ds.dot(Oc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ds,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Nd.subVectors(r,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Nd,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Ns,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Br),la.subVectors(this.max,Br),Us.subVectors(e.a,Br),Fs.subVectors(e.b,Br),Os.subVectors(e.c,Br),!Gc(xm,Us,Fs,Os,la)))return!1;Hi.subVectors(Fs,Us),ki.subVectors(Os,Fs),as.subVectors(Us,Os);let t=[0,-Hi.z,Hi.y,0,-ki.z,ki.y,0,-as.z,as.y,Hi.z,0,-Hi.x,ki.z,0,-ki.x,as.z,0,-as.x,-Hi.y,Hi.x,0,-ki.y,ki.x,0,-as.y,as.x,0];return Gc(t,Us,Fs,Os,la)?(ca.crossVectors(Hi,ki),t=[ca.x,ca.y,ca.z],Gc(t,Us,Fs,Os,la)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new C,new C,new C,new C,new C,new C,new C,new C],qn=new C,aa=new cn,Us=new C,Fs=new C,Os=new C,Hi=new C,ki=new C,as=new C,Br=new C,la=new C,ca=new C,ls=new C,xm=[1,0,0,0,1,0,0,0,1];function Gc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ls.fromArray(s,r);let a=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vt=new C,ha=new re,_m=0,Rt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xh(e,this.array)}};var ir=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mm=new cn,Nr=new C,Vc=new C,Mn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Nr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Vc)),this.expandByPoint(Nr.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vm=0,Nn=new et,Wc=new Dt,Hs=new C,Cn=new cn,Dr=new cn,ti=new C,ua=new C,da=new C,wt=class s extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W0(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,Cn.min),da.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(da)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(ua.addVectors(Cn.min,Dr.min),da.addVectors(Cn.max,Dr.max),Cn.expandByPoint(ua),Cn.expandByPoint(da)):(Cn.expandByPoint(Dr.min),Cn.expandByPoint(Dr.max))}Cn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)ti.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ti));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ti.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(e,c),ti.add(Hs)),i=Math.max(i,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;let h=new C,u=new C,d=new C,f=new re,p=new re,x=new re,m=new C,g=new C;function S(P,R,B){c[P]=c[R]=c[B]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,B),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,B),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),a[P].add(m),a[R].add(m),a[B].add(m),l[P].add(g),l[R].add(g),l[B].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,R=b.length;P<R;++P){let B=b[P],N=B.start,L=B.count;for(let O=N,V=Math.min(e.count,N+L);O<V;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new C,E=new C,M=new C,y=new C;function w(P){M.fromBufferAttribute(i,P),y.copy(M);let R=a[P];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),E.crossVectors(y,R);let N=E.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,N)}for(let P=0,R=n.count;P<R;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Rt(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$n()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var pn=new C,Vi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xh(e,this.data.array)}},Xc=new C,Sm=new C,wm=new je,Yn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xc.subVectors(n,t).cross(Sm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Xc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wm.getNormalMatrix(e),i=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tm=0,yn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=gr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=Sh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fn=class extends yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ks,Ur=new C,zs=new C,Gs=new C,Vs=new re,Fr=new re,sp=new et,fa=new C,Or=new C,pa=new C,Ud=new re,qc=new re,Fd=new re,Kn=class extends Dt{constructor(e=new Fn){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ms(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Vi(n,3,0,!1)),ks.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=ks,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),sp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Gs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ma(fa.set(-.5,-.5,0),Gs,o,zs,i,r),ma(Or.set(.5,-.5,0),Gs,o,zs,i,r),ma(pa.set(.5,.5,0),Gs,o,zs,i,r),Ud.set(0,0),qc.set(1,0),Fd.set(1,1);let a=e.ray.intersectTriangle(fa,Or,pa,!1,Ur);if(a===null&&(ma(Or.set(-.5,.5,0),Gs,o,zs,i,r),qc.set(0,1),a=e.ray.intersectTriangle(fa,pa,Or,!1,Ur),a===null))return;let l=e.ray.origin.distanceTo(Ur);l<e.near||l>e.far||t.push({distance:l,point:Ur.clone(),uv:nr.getInterpolation(Ur,fa,Or,pa,Ud,qc,Fd,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ma(s,e,t,n,i,r){Vs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Fr.x=r*Vs.x-i*Vs.y,Fr.y=i*Vs.x+r*Vs.y):Fr.copy(Vs),s.copy(e),s.x+=Fr.x,s.y+=Fr.y,s.applyMatrix4(sp)}var vi=new C,Yc=new C,ga=new C,ya=new C,gs=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yc.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(Yc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=ya.dot(this.direction),l=-ya.dot(ga),c=ya.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yc).addScaledVector(ga,d),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,S=n.y-o.y,b=n.z-o.z,_=Math.abs(l),E=Math.abs(c),M=Math.abs(h),y,w,P,R,B,N,L,O,V,H,F,Y;if(_>=E&&_>=M?(P=l,N=u,V=p,Y=g,l>=0?(y=c,w=h,R=d,B=f,L=x,O=m,H=S,F=b):(y=h,w=c,R=f,B=d,L=m,O=x,H=b,F=S)):E>=M?(P=c,N=d,V=x,Y=S,c>=0?(y=h,w=l,R=f,B=u,L=m,O=p,H=b,F=g):(y=l,w=h,R=u,B=f,L=p,O=m,H=g,F=b)):(P=h,N=f,V=m,Y=b,h>=0?(y=l,w=c,R=u,B=d,L=p,O=x,H=g,F=S):(y=c,w=l,R=d,B=u,L=x,O=p,H=S,F=g)),P===0)return null;let G=y/P,K=w/P,se=1/P,le=R-G*N,Be=B-K*N,q=L-G*V,me=O-K*V,Ee=H-G*Y,He=F-K*Y,ve=Ee*me-He*q,ze=le*He-Be*Ee,Lt=q*Be-me*le;if(i){if(ve<0||ze<0||Lt<0)return null}else if((ve<0||ze<0||Lt<0)&&(ve>0||ze>0||Lt>0))return null;let Ve=ve+ze+Lt;if(Ve===0)return null;let rt=se*(ve*N+ze*V+Lt*Y);return(Ve>0?rt<0:rt>0)?null:this.at(rt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Od=new et,cs=new gs,xa=new Mn,Hd=new C,_a=new C,Ma=new C,va=new C,kd=new C,zd=new C,Gd=new C,Sa=new re,wa=new re,Ta=new re,Kc=new _t,ba=new _t,Vd=new C,Ea=new C,Q=class extends Dt{constructor(e=new wt,t=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ba.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Kc.fromBufferAttribute(o[c],t),a?ba.addScaledVector(Kc,u):ba.addScaledVector(Kc.sub(n),u))}n.add(ba)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(xa.containsPoint(cs.origin)===!1&&(cs.intersectSphere(xa,Hd)===null||cs.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(Od.copy(r).invert(),cs.copy(e.ray).applyMatrix4(Od),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,E=b;_<E;_+=3){let M=a.getX(_),y=a.getX(_+1),w=a.getX(_+2);i=Aa(this,g,e,n,c,h,u,M,y,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let S=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);i=Aa(this,o,e,n,c,h,u,S,b,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,E=b;_<E;_+=3){let M=_,y=_+1,w=_+2;i=Aa(this,g,e,n,c,h,u,M,y,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let S=m,b=m+1,_=m+2;i=Aa(this,o,e,n,c,h,u,S,b,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function bm(s,e,t,n,i,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ci,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:s}}function Aa(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,_a),s.getVertexAttribute("position",l,Ma),s.getVertexAttribute("position",c,va);let h=bm(s,e,t,n,_a,Ma,va,Vd);if(h){let u=new C;nr.getBarycoord(Vd,_a,Ma,va,u),i&&(s.getVertexAttribute("uv",a,Sa),s.getVertexAttribute("uv",l,wa),s.getVertexAttribute("uv",c,Ta),h.uv=new re().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),r&&(s.getVertexAttribute("uv1",a,Sa),s.getVertexAttribute("uv1",l,wa),s.getVertexAttribute("uv1",c,Ta),h.uv1=new re().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),o&&(s.getVertexAttribute("normal",a,kd),s.getVertexAttribute("normal",l,zd),s.getVertexAttribute("normal",c,Gd),h.normal=new C().addScaledVector(kd,u.x).addScaledVector(zd,u.y).addScaledVector(Gd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};nr.getNormal(_a,Ma,va,d.normal),h.face=d,h.barycoord=u}return h}var Hr=new _t,Wd=new _t,Xd=new _t,qd=new _t,kr=new _t,Ra=new C,Zc=new Mn,Yd=new et,Jc=new gs,no=class extends Q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ih,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(i),e.ray.intersectsSphere(Zc)!==!1&&(Yd.copy(i).invert(),Jc.copy(e.ray).applyMatrix4(Yd),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(kr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,kr),n.x=kr.x,n.y=kr.y,n.z=kr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Wd.fromBufferAttribute(i.attributes.skinIndex,e),Xd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Hr.copy(t),t.set(0,0,0,0)):(Hr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Xd.getComponent(r);if(o!==0){let a=Wd.getComponent(r);qd.copy(Hr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(qd,o)}}return t.isVector4&&(t.w=Hr.w),t.applyMatrix4(this.bindMatrixInverse)}},rr=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},or=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Pt,h=Pt,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kd=new et,Em=new et,io=class s{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Em;Kd.multiplyMatrices(a,t[r]),Kd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new or(t,e,e,Hn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ue("Skeleton: No bone found with UUID:",r),o=new rr),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},bi=class extends Rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new et,Zd=new et,Ca=[],Jd=new cn,Am=new et,zr=new Q,Gr=new Mn,so=class extends Q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Jd.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Gr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ws),Zd.multiplyMatrices(n,Ws),zr.matrixWorld=Zd,zr.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){let l=Ca[o];l.instanceId=r,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(i*this.count),i,this.count,Sl,xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new Mn,Rm=new re(.5,.5),Ia=new C,Wi=class{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],S=r[12],b=r[13],_=r[14],E=r[15];if(i[0].setComponents(c-o,f-h,g-p,E-S).normalize(),i[1].setComponents(c+o,f+h,g+p,E+S).normalize(),i[2].setComponents(c+a,f+u,g+x,E+b).normalize(),i[3].setComponents(c-a,f-u,g-x,E-b).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,g-m,E-_).normalize();else if(i[4].setComponents(c-l,f-d,g-m,E-_).normalize(),t===Dn)i[5].setComponents(c+l,f+d,g+m,E+_).normalize();else if(t===$s)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=Rm.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ia.x=i.normal.x>0?e.max.x:e.min.x,Ia.y=i.normal.y>0?e.max.y:e.min.y,Ia.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$d=new et,ja=class s{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];$d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Wi),n[i].setFromProjectionMatrix($d,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Wi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var ar=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new C,el=new C,jd=new et,Vr=new gs,Pa=new Mn,$c=new C,Qd=new C,ys=class extends Dt{constructor(e=new wt,t=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Qa.fromBufferAttribute(t,i-1),el.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Qa.distanceTo(el);e.setAttribute("lineDistance",new ut(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;jd.copy(i).invert(),Vr.copy(e.ray).applyMatrix4(jd);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),S=h.getX(x+1),b=La(this,e,Vr,l,g,S,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=La(this,e,Vr,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=La(this,e,Vr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=La(this,e,Vr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Qa.fromBufferAttribute(a,i),el.fromBufferAttribute(a,r),t.distanceSqToSegment(Qa,el,$c,Qd)>n)return;$c.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo($c);if(!(c<e.near||c>e.far))return{distance:c,point:Qd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var ef=new C,tf=new C,ro=class extends ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ef.fromBufferAttribute(t,i),tf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ef.distanceTo(tf);e.setAttribute("lineDistance",new ut(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oo=class extends ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},lr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nf=new et,lh=new gs,Ba=new Mn,Na=new C,ao=class extends Dt{constructor(e=new wt,t=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(i),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;nf.copy(i).invert(),lh.copy(e.ray).applyMatrix4(nf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Na.fromBufferAttribute(u,m),sf(Na,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Na.fromBufferAttribute(u,p),sf(Na,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sf(s,e,t,n,i,r,o){let a=lh.distanceSqToPoint(s);if(a<t){let l=new C;lh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var lo=class extends Yt{constructor(e=[],t=Ni,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kt=class extends Yt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends Yt{constructor(e,t,n=Zn,i,r,o,a=Pt,l=Pt,c,h=si,u=1){if(h!==si&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},co=class extends Ei{constructor(e,t=Zn,n=Ni,i,r,o=Pt,a=Pt,l,c=si){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ho=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ct=class s extends wt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function p(x,m,g,S,b,_,E,M,y,w,P){let R=_/y,B=E/w,N=_/2,L=E/2,O=M/2,V=y+1,H=w+1,F=0,Y=0,G=new C;for(let K=0;K<H;K++){let se=K*B-L;for(let le=0;le<V;le++){let Be=le*R-N;G[x]=Be*S,G[m]=se*b,G[g]=O,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(le/y),u.push(1-K/w),F+=1}}for(let K=0;K<w;K++)for(let se=0;se<y;se++){let le=d+se+V*K,Be=d+se+V*(K+1),q=d+(se+1)+V*(K+1),me=d+(se+1)+V*K;l.push(le,Be,me),l.push(Be,q,me),Y+=6}a.addGroup(f,Y,P),f+=Y,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ai=class s extends wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,h=new re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dt=class s extends wt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function S(){let _=new C,E=new C,M=0,y=(t-e)/n;for(let w=0;w<=r;w++){let P=[],R=w/r,B=R*(t-e)+e;for(let N=0;N<=i;N++){let L=N/i,O=L*l+a,V=Math.sin(O),H=Math.cos(O);E.x=B*V,E.y=-R*n+m,E.z=B*H,u.push(E.x,E.y,E.z),_.set(V,y,H).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-R),P.push(p++)}x.push(P)}for(let w=0;w<i;w++)for(let P=0;P<r;P++){let R=x[P][w],B=x[P+1][w],N=x[P+1][w+1],L=x[P][w+1];(e>0||P!==0)&&(h.push(R,B,L),M+=3),(t>0||P!==r-1)&&(h.push(B,N,L),M+=3)}c.addGroup(g,M,0),g+=M}function b(_){let E=p,M=new re,y=new C,w=0,P=_===!0?e:t,R=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let B=p;for(let N=0;N<=i;N++){let O=N/i*l+a,V=Math.cos(O),H=Math.sin(O);y.x=P*H,y.y=m*R,y.z=P*V,u.push(y.x,y.y,y.z),d.push(0,R,0),M.x=V*.5+.5,M.y=H*.5*R+.5,f.push(M.x,M.y),p++}for(let N=0;N<i;N++){let L=E+N,O=B+N;_===!0?h.push(O,O+1,L):h.push(O+1,O,L),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class s extends dt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new re:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],r=[],o=[],a=new C,l=new et;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(it(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(it(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends Ln{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends cr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var rf=new C,of=new C,jc=new qh,Qc=new qh,eh=new qh,Bn=class extends Ln{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(of.subVectors(i[0],i[1]).add(i[0]),c=of);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(rf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=rf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),jc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Qc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),eh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(jc.calc(l),Qc.calc(l),eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function af(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Cm(s,e){let t=1-s;return t*t*e}function Im(s,e){return 2*(1-s)*s*e}function Pm(s,e){return s*s*e}function Kr(s,e,t,n){return Cm(s,e)+Im(s,t)+Pm(s,n)}function Lm(s,e){let t=1-s;return t*t*t*e}function Bm(s,e){let t=1-s;return 3*t*t*s*e}function Nm(s,e){return 3*(1-s)*s*s*e}function Dm(s,e){return s*s*s*e}function Zr(s,e,t,n,i){return Lm(s,e)+Bm(s,t)+Nm(s,n)+Dm(s,i)}var uo=class extends Ln{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,i.x,r.x,o.x,a.x),Zr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends Ln{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,i.x,r.x,o.x,a.x),Zr(e,i.y,r.y,o.y,a.y),Zr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Ln{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Ln{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Ln{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,i.x,r.x,o.x),Kr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Ln{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,i.x,r.x,o.x),Kr(e,i.y,r.y,o.y),Kr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(af(a,l.x,c.x,h.x,u.x),af(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new re().fromArray(i))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:Bn,CubicBezierCurve:uo,CubicBezierCurve3:nl,EllipseCurve:cr,LineCurve:fo,LineCurve3:il,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),rl=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new sl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},yo=class extends rl{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fo(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new po(this.currentPoint.clone(),new re(e,t),new re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new uo(this.currentPoint.clone(),new re(e,t),new re(n,i),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new cr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hr=class extends yo{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new yo().fromJSON(i))}return this}};function Um(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=rp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=zm(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xo(r,o,t,a,l,c,0),o}function rp(s,e,t,n,i){let r;if(i===jm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=lf(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=lf(o/n|0,s[o],s[o+1],r);return r&&ur(r,r.next)&&(Mo(r),r=r.next),r}function xs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ur(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Mo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&qm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Om(s,n,i,r):Fm(s)){e.push(l.i,s.i,c.i),Mo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Hm(xs(s),e),xo(s,e,t,n,i,r,2)):o===2&&km(s,e,t,n,i,r):xo(xs(s),e,t,n,i,r,1);break}}}function Fm(s){let e=s.prev,t=s,n=s.next;if(Nt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Wr(i,a,r,l,o,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Om(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Nt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=ch(f,p,e,t,n),S=ch(x,m,e,t,n),b=s.prevZ,_=s.nextZ;for(;b&&b.z>=g&&_&&_.z<=S;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&Wr(a,h,l,u,c,d,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Wr(a,h,l,u,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&Wr(a,h,l,u,c,d,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Wr(a,h,l,u,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ur(n,i)&&ap(n,t,t.next,i)&&_o(n,i)&&_o(i,n)&&(e.push(n.i,t.i,i.i),Mo(t),Mo(t.next),t=s=i),t=t.next}while(t!==s);return xs(t)}function km(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zm(o,a)){let l=lp(o,a);o=xs(o,o.next),l=xs(l,l.next),xo(o,e,t,n,i,r,0),xo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function zm(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=rp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Km(c))}i.sort(Gm);for(let r=0;r<i.length;r++)t=Vm(i[r],t);return t}function Gm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Vm(s,e){let t=Wm(s,e);if(!t)return e;let n=lp(t,s);return xs(n,n.next),xs(t,t.next)}function Wm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(ur(s,t))return t;do{if(ur(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&op(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);_o(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Xm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Xm(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function qm(s,e,t,n){let i=s;do i.z===0&&(i.z=ch(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ym(i)}function Ym(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ch(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Km(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function op(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Wr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&op(s,e,t,n,i,r,o,a)}function Zm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Jm(s,e)&&(_o(s,e)&&_o(e,s)&&$m(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||ur(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ur(s,e){return s.x===e.x&&s.y===e.y}function ap(s,e,t,n){let i=Ua(Nt(s,e,t)),r=Ua(Nt(s,e,n)),o=Ua(Nt(t,n,s)),a=Ua(Nt(t,n,e));return!!(i!==r&&o!==a||i===0&&Da(s,t,e)||r===0&&Da(s,n,e)||o===0&&Da(t,s,n)||a===0&&Da(t,e,n))}function Da(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ua(s){return s>0?1:s<0?-1:0}function Jm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ap(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function _o(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function $m(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function lp(s,e){let t=hh(s.i,s.x,s.y),n=hh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lf(s,e,t,n){let i=hh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function hh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var uh=class{static triangulate(e,t,n=2){return Um(e,t,n)}},us=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];cf(e),hf(n,e);let o=e.length;t.forEach(cf);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,hf(n,t[l]);let a=uh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function hf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var vo=class s extends wt{constructor(e=new hr([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ut(i,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Qm,b,_=!1,E,M,y,w;if(g){b=g.getSpacedPoints(h),_=!0,d=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ee),M=new C,y=new C,w=new C}d||(m=0,f=0,p=0,x=0);let P=a.extractPoints(c),R=P.shape,B=P.holes;!us.isClockWise(R)&&(R=R.reverse());for(let ee=0,fe=B.length;ee<fe;ee++){let he=B[ee];us.isClockWise(he)&&(B[ee]=he.reverse())}function L(ee){let he=10000000000000001e-36,Ae=ee[0];for(let _e=1;_e<=ee.length;_e++){let Qe=_e%ee.length,Oe=ee[Qe],lt=Oe.x-Ae.x,ft=Oe.y-Ae.y,Mt=lt*lt+ft*ft,U=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ae.x),Math.abs(Ae.y)),zt=he*U*U;if(Mt<=zt){ee.splice(Qe,1),_e--;continue}Ae=Oe}}L(R),B.forEach(L);let O=B.length,V=R;for(let ee=0;ee<O;ee++){let fe=B[ee];R=R.concat(fe)}function H(ee,fe,he){return fe||Xe("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(fe,he)}let F=R.length;function Y(ee,fe,he){let Ae,_e,Qe,Oe=ee.x-fe.x,lt=ee.y-fe.y,ft=he.x-ee.x,Mt=he.y-ee.y,U=Oe*Oe+lt*lt,zt=Oe*Mt-lt*ft;if(Math.abs(zt)>Number.EPSILON){let ct=Math.sqrt(U),bt=Math.sqrt(ft*ft+Mt*Mt),ue=fe.x-lt/ct,Ot=fe.y+Oe/ct,We=he.x-Mt/bt,Je=he.y+ft/bt,A=((We-ue)*Mt-(Je-Ot)*ft)/(Oe*Mt-lt*ft);Ae=ue+Oe*A-ee.x,_e=Ot+lt*A-ee.y;let v=Ae*Ae+_e*_e;if(v<=2)return new re(Ae,_e);Qe=Math.sqrt(v/2)}else{let ct=!1;Oe>Number.EPSILON?ft>Number.EPSILON&&(ct=!0):Oe<-Number.EPSILON?ft<-Number.EPSILON&&(ct=!0):Math.sign(lt)===Math.sign(Mt)&&(ct=!0),ct?(Ae=-lt,_e=Oe,Qe=Math.sqrt(U)):(Ae=Oe,_e=lt,Qe=Math.sqrt(U/2))}return new re(Ae/Qe,_e/Qe)}let G=[];for(let ee=0,fe=V.length,he=fe-1,Ae=ee+1;ee<fe;ee++,he++,Ae++)he===fe&&(he=0),Ae===fe&&(Ae=0),G[ee]=Y(V[ee],V[he],V[Ae]);let K=[],se,le=G.concat();for(let ee=0,fe=O;ee<fe;ee++){let he=B[ee];se=[];for(let Ae=0,_e=he.length,Qe=_e-1,Oe=Ae+1;Ae<_e;Ae++,Qe++,Oe++)Qe===_e&&(Qe=0),Oe===_e&&(Oe=0),se[Ae]=Y(he[Ae],he[Qe],he[Oe]);K.push(se),le=le.concat(se)}let Be;if(m===0)Be=us.triangulateShape(V,B);else{let ee=[],fe=[];for(let he=0;he<m;he++){let Ae=he/m,_e=f*Math.cos(Ae*Math.PI/2),Qe=p*Math.sin(Ae*Math.PI/2)+x;for(let Oe=0,lt=V.length;Oe<lt;Oe++){let ft=H(V[Oe],G[Oe],Qe);ze(ft.x,ft.y,-_e),Ae===0&&ee.push(ft)}for(let Oe=0,lt=O;Oe<lt;Oe++){let ft=B[Oe];se=K[Oe];let Mt=[];for(let U=0,zt=ft.length;U<zt;U++){let ct=H(ft[U],se[U],Qe);ze(ct.x,ct.y,-_e),Ae===0&&Mt.push(ct)}Ae===0&&fe.push(Mt)}}Be=us.triangulateShape(ee,fe)}let q=Be.length,me=p+x;for(let ee=0;ee<F;ee++){let fe=d?H(R[ee],le[ee],me):R[ee];_?(y.copy(E.normals[0]).multiplyScalar(fe.x),M.copy(E.binormals[0]).multiplyScalar(fe.y),w.copy(b[0]).add(y).add(M),ze(w.x,w.y,w.z)):ze(fe.x,fe.y,0)}for(let ee=1;ee<=h;ee++)for(let fe=0;fe<F;fe++){let he=d?H(R[fe],le[fe],me):R[fe];_?(y.copy(E.normals[ee]).multiplyScalar(he.x),M.copy(E.binormals[ee]).multiplyScalar(he.y),w.copy(b[ee]).add(y).add(M),ze(w.x,w.y,w.z)):ze(he.x,he.y,u/h*ee)}for(let ee=m-1;ee>=0;ee--){let fe=ee/m,he=f*Math.cos(fe*Math.PI/2),Ae=p*Math.sin(fe*Math.PI/2)+x;for(let _e=0,Qe=V.length;_e<Qe;_e++){let Oe=H(V[_e],G[_e],Ae);ze(Oe.x,Oe.y,u+he)}for(let _e=0,Qe=B.length;_e<Qe;_e++){let Oe=B[_e];se=K[_e];for(let lt=0,ft=Oe.length;lt<ft;lt++){let Mt=H(Oe[lt],se[lt],Ae);_?ze(Mt.x,Mt.y+b[h-1].y,b[h-1].x+he):ze(Mt.x,Mt.y,u+he)}}}Ee(),He();function Ee(){let ee=i.length/3;if(d){let fe=0,he=F*fe;for(let Ae=0;Ae<q;Ae++){let _e=Be[Ae];Lt(_e[2]+he,_e[1]+he,_e[0]+he)}fe=h+m*2,he=F*fe;for(let Ae=0;Ae<q;Ae++){let _e=Be[Ae];Lt(_e[0]+he,_e[1]+he,_e[2]+he)}}else{for(let fe=0;fe<q;fe++){let he=Be[fe];Lt(he[2],he[1],he[0])}for(let fe=0;fe<q;fe++){let he=Be[fe];Lt(he[0]+F*h,he[1]+F*h,he[2]+F*h)}}n.addGroup(ee,i.length/3-ee,0)}function He(){let ee=i.length/3,fe=0;ve(V,fe),fe+=V.length;for(let he=0,Ae=B.length;he<Ae;he++){let _e=B[he];ve(_e,fe),fe+=_e.length}n.addGroup(ee,i.length/3-ee,1)}function ve(ee,fe){let he=ee.length;for(;--he>=0;){let Ae=he,_e=he-1;_e<0&&(_e=ee.length-1);for(let Qe=0,Oe=h+m*2;Qe<Oe;Qe++){let lt=F*Qe,ft=F*(Qe+1),Mt=fe+Ae+lt,U=fe+_e+lt,zt=fe+_e+ft,ct=fe+Ae+ft;Ve(Mt,U,zt,ct)}}}function ze(ee,fe,he){l.push(ee),l.push(fe),l.push(he)}function Lt(ee,fe,he){rt(ee),rt(fe),rt(he);let Ae=i.length/3,_e=S.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);gt(_e[0]),gt(_e[1]),gt(_e[2])}function Ve(ee,fe,he,Ae){rt(ee),rt(fe),rt(Ae),rt(fe),rt(he),rt(Ae);let _e=i.length/3,Qe=S.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);gt(Qe[0]),gt(Qe[1]),gt(Qe[3]),gt(Qe[1]),gt(Qe[2]),gt(Qe[3])}function rt(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function gt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return eg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new sl[i.type]().fromJSON(i)),new s(n,e.options)}},Qm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new re(r,o),new re(a,l),new re(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new re(o,1-l),new re(c,1-u),new re(d,1-p),new re(x,1-g)]:[new re(a,1-l),new re(h,1-u),new re(f,1-p),new re(m,1-g)]}};function eg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kt=class s extends wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let S=g*d-o;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-S,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let b=S+c*g,_=S+c*(g+1),E=S+1+c*(g+1),M=S+1+c*g;f.push(b,_,M),f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},So=class s extends wt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new C,p=new re;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let S=g+m,b=S,_=S+n+1,E=S+n+2,M=S+1;a.push(b,_,M),a.push(_,E,M)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ri=class s extends wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let S=[],b=g/n,_=o+b*a,E=e*Math.cos(_),M=Math.sqrt(e*e-E*E),y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let P=w/t,R=i+P*r;u.x=-M*Math.cos(R),u.y=E,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+y,1-b),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let b=h[g][S+1],_=h[g][S],E=h[g+1][S],M=h[g+1][S+1];(g!==0||o>0)&&f.push(b,_,M),(g!==n-1||l<Math.PI)&&f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class s extends wt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let S=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,S=(i+1)*(x-1)+m-1,b=(i+1)*(x-1)+m,_=(i+1)*x+m;l.push(g,S,_),l.push(S,b,_)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Sn=class s extends wt{constructor(e=new mo(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new re,h=new C,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),S(),g()}function m(b){h=e.getPointAt(b/t,h);let _=o.normals[b],E=o.binormals[b];for(let M=0;M<=i;M++){let y=M/i*Math.PI*2,w=Math.sin(y),P=-Math.cos(y);l.x=P*_.x+w*E.x,l.y=P*_.y+w*E.y,l.z=P*_.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let _=1;_<=i;_++){let E=(i+1)*(b-1)+(_-1),M=(i+1)*b+(_-1),y=(i+1)*b+_,w=(i+1)*(b-1)+_;p.push(E,M,w),p.push(M,y,w)}}function S(){for(let b=0;b<=t;b++)for(let _=0;_<=i;_++)c.x=b/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new sl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ts(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(uf(i))i.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(uf(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function un(s){let e={};for(let t=0;t<s.length;t++){let n=Ts(s[t]);for(let i in n)e[i]=n[i]}return e}function uf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function tg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Yh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var cp={clone:Ts,merge:un},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new et().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ol=class extends On{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qe=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zt=class extends qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var al=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Xr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function sg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function df(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function rg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ai=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends ai{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=e,a=2*t-n;break;case ah:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:o=e,l=2*n-t;break;case ah:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+S*o[c+E]+b*o[l+E]+_*o[u+E];return r}},hl=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ul=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},dl=class extends ai{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,S=u[g],b=u[g+1],_=e*d+p*2,E=h[_],M=h[_+1],y=ag(n,t,S,E,i);r[p]=hp(y,x,b,M,m)}return r}};function hp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function og(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function ag(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=hp(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=og(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gi(t,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gi(e.times,Array),values:Gi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Xr(e.settings)&&(n.settings={inTangents:Gi(e.settings.inTangents,Array),outTangents:Gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break;case sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Xr(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Xr(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&q0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Xr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ff(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function pf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=fs;var Ci=class extends wn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ds;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};wo.prototype.ValueTypeName="color";var Ii=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Ii.prototype.ValueTypeName="number";var fl=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)In.slerpFlat(r,0,o,c-a,o,c,l);return r}},Pi=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends wn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ds;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Xi.prototype.ValueTypeName="vector";var To=class{constructor(e="",t=-1,n=[],i=Wf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(cg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(wn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=sg(l);l=df(l,1,h),c=df(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ii(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function lg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ii;case"vector":case"vector2":case"vector3":case"vector4":return Xi;case"color":return wo;case"quaternion":return Pi;case"bool":case"boolean":return Ci;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function cg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=lg(s.type);if(s.times===void 0){let n=[],i=[];rg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Xr(s.settings)&&(t.settings={inTangents:Gi(s.settings.inTangents,Float32Array),outTangents:Gi(s.settings.outTangents,Float32Array)}),t}var ii={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(mf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!mf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function mf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},up=new pl,li=class{constructor(e){this.manager=e!==void 0?e:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},dh=class extends Error{constructor(e,t){super(e),this.response=t}},dr=class extends li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:i});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Si[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){S();function S(){u.read().then(({done:b,value:_})=>{if(b)g.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let M=0,y=h.length;M<y;M++){let w=h[M];w.onProgress&&w.onProgress(E)}g.enqueue(_),S()}},b=>{g.error(b)})}}});return new Response(m)}else throw new dh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ii.add(`file:${e}`,c);let h=Si[e];delete Si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Si[e];if(h===void 0)throw this.manager.itemError(e),c;delete Si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xs=new WeakMap,ml=class extends li{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Xs.get(o);u===void 0&&(u=[],Xs.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=js("img");function l(){h(),t&&t(this);let u=Xs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Xs.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),ii.remove(`image:${e}`);let d=Xs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Xs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ii.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var bo=class extends li{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new ml(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},qi=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eo=class extends qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new et,gf=new C,yf=new C,fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fa=new C,Oa=new In,ni=new C,Ao=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Oa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fa,Oa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,ni.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},zi=new C,xf=new re,_f=new re,Xt=class extends Ao{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,xf,_f),t.subVectors(_f,xf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fh=class extends fr{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ps*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ro=class extends qi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ph=class extends fr{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Co=class extends qi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_s=class extends Ao{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends fr{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Io=class extends qi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var nh=new WeakMap,Po=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{nh.has(o)===!0?(i&&i(nh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),nh.set(l,c),ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=-90,Ys=1,pr=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xt(qs,Ys,e,t);i.layers=this.layers,this.add(i);let r=new Xt(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new Xt(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new Xt(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new Xt(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Xt(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",hg=new RegExp("["+Kh+"]","g"),Zh="[^"+Kh+"]",ug="[^"+Kh.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",Zh),fg=/(WCOD+)?/.source.replace("WCOD",ug),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),gg=new RegExp("^"+dg+fg+pg+mg+"$"),yg=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],gh=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(e){let t=gg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(n)||Ha.includes(t.objectIndex)||Ha.includes(i)||Ha.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=gh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);var tu=class tu{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};tu.prototype.isMatrix2=!0;var yh=tu;function Jh(s,e,t,n){let i=xg(n);switch(t){case Dh:return s*e;case Sl:return s*e/i.components*i.byteLength;case wl:return s*e/i.components*i.byteLength;case Zi:return s*e*2/i.components*i.byteLength;case Tl:return s*e*2/i.components*i.byteLength;case Uh:return s*e*3/i.components*i.byteLength;case Hn:return s*e*4/i.components*i.byteLength;case bl:return s*e*4/i.components*i.byteLength;case Uo:case Fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(s,16)*Math.max(e,8)/4;case El:case Rl:return Math.max(s,8)*Math.max(e,8)/2;case Il:case Pl:case Bl:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ll:case ko:case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jl:case $l:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ql:case ec:return Math.ceil(s/4)*Math.ceil(e/4)*8;case zo:case tc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xg(s){switch(s){case Tn:case Ph:return{byteLength:1,components:1};case xr:case Lh:case Jn:return{byteLength:2,components:1};case Ml:case vl:return{byteLength:2,components:4};case Zn:case _l:case xn:return{byteLength:4,components:1};case Bh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bp(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Mg(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dy=`#ifdef USE_ANISOTROPY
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
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yy=`PhysicalMaterial material;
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
#endif`,xy=`uniform sampler2D dfgLUT;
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
}`,_y=`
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iy=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ny=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`#ifdef USE_MORPHTARGETS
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
#endif`,Fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,$x=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:vg,alphahash_pars_fragment:Sg,alphamap_fragment:wg,alphamap_pars_fragment:Tg,alphatest_fragment:bg,alphatest_pars_fragment:Eg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Ig,begin_vertex:Pg,beginnormal_vertex:Lg,bsdfs:Bg,iridescence_fragment:Ng,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Hg,color_fragment:kg,color_pars_fragment:zg,color_pars_vertex:Gg,color_vertex:Vg,common:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:qg,displacementmap_vertex:Yg,emissivemap_fragment:Kg,emissivemap_pars_fragment:Zg,colorspace_fragment:Jg,colorspace_pars_fragment:$g,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:ey,envmap_pars_vertex:ty,envmap_physical_pars_fragment:dy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:sy,fog_fragment:ry,fog_pars_fragment:oy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:hy,lights_pars_begin:uy,lights_toon_fragment:fy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:yy,lights_physical_pars_fragment:xy,lights_fragment_begin:_y,lights_fragment_maps:My,lights_fragment_end:vy,lightprobes_pars_fragment:Sy,logdepthbuf_fragment:wy,logdepthbuf_pars_fragment:Ty,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:Ey,map_fragment:Ay,map_pars_fragment:Ry,map_particle_fragment:Cy,map_particle_pars_fragment:Iy,metalnessmap_fragment:Py,metalnessmap_pars_fragment:Ly,morphinstance_vertex:By,morphcolor_vertex:Ny,morphnormal_vertex:Dy,morphtarget_pars_vertex:Uy,morphtarget_vertex:Fy,normal_fragment_begin:Oy,normal_fragment_maps:Hy,normal_pars_fragment:ky,normal_pars_vertex:zy,normal_vertex:Gy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:qy,iridescence_pars_fragment:Yy,opaque_fragment:Ky,packing:Zy,premultiplied_alpha_fragment:Jy,project_vertex:$y,dithering_fragment:jy,dithering_pars_fragment:Qy,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:yx,uv_vertex:xx,worldpos_vertex:_x,background_vert:Mx,background_frag:vx,backgroundCube_vert:Sx,backgroundCube_frag:wx,cube_vert:Tx,cube_frag:bx,depth_vert:Ex,depth_frag:Ax,distance_vert:Rx,distance_frag:Cx,equirect_vert:Ix,equirect_frag:Px,linedashed_vert:Lx,linedashed_frag:Bx,meshbasic_vert:Nx,meshbasic_frag:Dx,meshlambert_vert:Ux,meshlambert_frag:Fx,meshmatcap_vert:Ox,meshmatcap_frag:Hx,meshnormal_vert:kx,meshnormal_frag:zx,meshphong_vert:Gx,meshphong_frag:Vx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Kx,points_frag:Zx,shadow_vert:Jx,shadow_frag:$x,sprite_vert:jx,sprite_frag:Qx},qo=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new lo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ct(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Ms});r.uniforms.tEquirect.value=t;let o=new Q(i,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=qt),new pr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ac=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Q(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ni||e.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lc(s,e,t){return new qo(s,{minFilter:ui,generateMipmaps:e,type:Jn,colorSpace:gn,depthBuffer:t})}function Sr(s,e,t){return new On({name:s,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:sn,blending:Ms,depthTest:!1,depthWrite:!1})}function dp(s){return Sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(s){return Sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e_=256,pp=256,t_=512,su=class{constructor(e){this._cubeMapGenerator=new ac(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Vo(6/r),16),e_),a=Math.min(2*o,pp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=lc(o,!1,!1),n.texture.minFilter=qt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=n_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ni||e.mapping===Ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vo(i),pp),t_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function n_(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},pi={basic:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:un([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:un([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:un([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:un([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:un([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:un([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:un([Te.common,Te.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:un([Te.lights,Te.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};pi.physical={uniforms:un([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var rc={r:0,b:0,g:0},i_=new et,Np=new je;Np.set(-1,0,0,0,1,0,0,0,1);function s_(s,e,t,n,i,r){let o=new Fe(0),a=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let y=M.mapping;(y===Ni||y===Ki||y===Ss||y===No)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=e.get(M)}return M}function m(E){let M=E.background,y=f.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(E,y));let w=E.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==w){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new su(s)),y.renderTarget=p.fromTexture(M,w,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function g(E){let M=!1,y=x(E);y===null?b(o,a):y&&y.isColor&&(b(y,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(E,M){let y=x(M);y&&y.isCubeTexture?(c===void 0&&(c=new Q(new Ct(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Ts(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Np),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==St,(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Q(new Kt(2,2),new On({name:"BackgroundMaterial",uniforms:Ts(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,M){E.getRGB(rc,Yh(s)),t.buffers.color.setClear(rc.r,rc.g,rc.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:g,addToRenderList:S,dispose:_}}function r_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(B,N,L,O,V){let H=!1,F=u(B,O,L,N);r!==F&&(r=F,c(r.object)),H=f(B,O,L,V),H&&p(B,O,L,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(B,N,L,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function h(B){return s.deleteVertexArray(B)}function u(B,N,L,O){let V=O.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let F=B.isInstancedMesh===!0?B.id:0,Y=H[F];Y===void 0&&(Y={},H[F]=Y);let G=Y[L.id];G===void 0&&(G={},Y[L.id]=G);let K=G[V];return K===void 0&&(K=d(l()),G[V]=K),K}function d(B){let N=[],L=[],O=[];for(let V=0;V<t;V++)N[V]=0,L[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:O,object:B,attributes:{},index:null}}function f(B,N,L,O){let V=r.attributes,H=N.attributes,F=0,Y=L.getAttributes();for(let G in Y)if(Y[G].location>=0){let se=V[G],le=H[G];if(le===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(le=B.instanceColor)),se===void 0||se.attribute!==le||le&&se.data!==le.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function p(B,N,L,O){let V={},H=N.attributes,F=0,Y=L.getAttributes();for(let G in Y)if(Y[G].location>=0){let se=H[G];se===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(se=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(se=B.instanceColor));let le={};le.attribute=se,se&&se.data&&(le.data=se.data),V[G]=le,F++}r.attributes=V,r.attributesNum=F,r.index=O}function x(){let B=r.newAttributes;for(let N=0,L=B.length;N<L;N++)B[N]=0}function m(B){g(B,0)}function g(B,N){let L=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;L[B]=1,O[B]===0&&(s.enableVertexAttribArray(B),O[B]=1),V[B]!==N&&(s.vertexAttribDivisor(B,N),V[B]=N)}function S(){let B=r.newAttributes,N=r.enabledAttributes;for(let L=0,O=N.length;L<O;L++)N[L]!==B[L]&&(s.disableVertexAttribArray(L),N[L]=0)}function b(B,N,L,O,V,H,F){F===!0?s.vertexAttribIPointer(B,N,L,V,H):s.vertexAttribPointer(B,N,L,O,V,H)}function _(B,N,L,O){x();let V=O.attributes,H=L.getAttributes(),F=N.defaultAttributeValues;for(let Y in H){let G=H[Y];if(G.location>=0){let K=V[Y];if(K===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(K=B.instanceColor)),K!==void 0){let se=K.normalized,le=K.itemSize,Be=e.get(K);if(Be===void 0)continue;let q=Be.buffer,me=Be.type,Ee=Be.bytesPerElement,He=me===s.INT||me===s.UNSIGNED_INT||K.gpuType===_l;if(K.isInterleavedBufferAttribute){let ve=K.data,ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Lt=K.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ve=0;Ve<G.locationSize;Ve++)g(G.location+Ve,ve.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ve=0;Ve<G.locationSize;Ve++)m(G.location+Ve);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Ve=0;Ve<G.locationSize;Ve++)b(G.location+Ve,le/G.locationSize,me,se,ze*Ee,(Lt+le/G.locationSize*Ve)*Ee,He)}else{if(K.isInstancedBufferAttribute){for(let ve=0;ve<G.locationSize;ve++)g(G.location+ve,K.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<G.locationSize;ve++)m(G.location+ve);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ve=0;ve<G.locationSize;ve++)b(G.location+ve,le/G.locationSize,me,se,le*Ee,le/G.locationSize*ve*Ee,He)}}else if(F!==void 0){let se=F[Y];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(G.location,se);break;case 3:s.vertexAttrib3fv(G.location,se);break;case 4:s.vertexAttrib4fv(G.location,se);break;default:s.vertexAttrib1fv(G.location,se)}}}}S()}function E(){P();for(let B in n){let N=n[B];for(let L in N){let O=N[L];for(let V in O){let H=O[V];for(let F in H)h(H[F].object),delete H[F];delete O[V]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let N=n[B.id];for(let L in N){let O=N[L];for(let V in O){let H=O[V];for(let F in H)h(H[F].object),delete H[F];delete O[V]}}delete n[B.id]}function y(B){for(let N in n){let L=n[N];for(let O in L){let V=L[O];if(V[B.id]===void 0)continue;let H=V[B.id];for(let F in H)h(H[F].object),delete H[F];delete V[B.id]}}}function w(B){for(let N in n){let L=n[N],O=B.isInstancedMesh===!0?B.id:0,V=L[O];if(V!==void 0){for(let H in V){let F=V[H];for(let Y in F)h(F[Y].object),delete F[Y];delete V[H]}delete L[O],Object.keys(L).length===0&&delete n[N]}}}function P(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function o_(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function a_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==Hn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let w=y===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Tn&&y!==xn&&!w&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:M}}function l_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Yn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,b=S*4,_=g.clippingState||null;l.value=_,_=h(p,d,b,f);for(let E=0;E!==b;++E)_[E]=t[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var mp=256,c_=3,h_=20,Dp=256,Up=16,u_=3,d_=new C,f_=new Fe,vr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=d_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(f_));let m=new pr(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mp,Vo(e))}_fromTexture(e,t){e.mapping===Ni||e.mapping===Ki?this._setSize(e.image.length===0?mp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lc(e,!1,!1),n=Math.log2(e)-c_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p_(),this._integrationMaterial=m_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Up);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-u_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function p_(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function m_(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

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
	`)}function g_(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h_}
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
	`)}function y_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ss||f===No)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new qo(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ss||f===No,x=f===Ni||f===Ki;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new vr(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new vr(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Ss?d.mapping=Ni:f===No&&(d.mapping=Ki),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function x_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Un("WebGLRenderer: "+n+" extension not supported."),i}}}function __(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.count:m.count-1,b=m.count>=65535?sr:ir,_=new b(Math.ceil(S/3)*6,1),E=_.array;if(x!==null){let y=x.array;g=x.version;for(let w=0,P=0;w<S;w+=3){let R=y[w+0],B=y[w+1],N=y[w+2];E[P++]=R,E[P++]=B,E[P++]=B,E[P++]=N,E[P++]=N,E[P++]=R}}else{g=m.version;for(let y=0,w=0;y<S;y+=3){let P=y+0,R=y+1,B=y+2;E[w++]=P,E[w++]=R,E[w++]=R,E[w++]=B,E[w++]=B,E[w++]=P}}_.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function M_(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function v_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function S_(s,e,t){let n=new WeakMap,i=new _t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*E*4*u),y=new jr(M,_,E,u);y.type=xn,y.needsUpdate=!0;let w=b*4;for(let R=0;R<u;R++){let B=m[R],N=g[R],L=S[R],O=_*E*4*R;for(let V=0;V<B.count;V++){let H=V*w;f===!0&&(i.fromBufferAttribute(B,V),M[O+H+0]=i.x,M[O+H+1]=i.y,M[O+H+2]=i.z,M[O+H+3]=0),p===!0&&(i.fromBufferAttribute(N,V),M[O+H+4]=i.x,M[O+H+5]=i.y,M[O+H+6]=i.z,M[O+H+7]=0),x===!0&&(i.fromBufferAttribute(L,V),M[O+H+8]=i.x,M[O+H+9]=i.y,M[O+H+10]=i.z,M[O+H+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new re(_,E)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function w_(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var T_={[Th]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Bo]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function b_(s,e,t,n,i,r){let o=new Pn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new wt;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Q(h,u),f=new _s(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,S=null,b=[],_=!1,E=performance.now();this.setSize=function(M,y){o.setSize(M,y),a!==null&&a.setSize(M,y),l!==null&&l.setSize(M,y);for(let w=0;w<b.length;w++){let P=b[w];P.setSize&&P.setSize(M,y)}},this.setEffects=function(M){b=M,_=b.length>0&&b[0].isRenderPass===!0;let y=o.width,w=o.height;b.length>0&&a===null&&(a=new Pn(y,w,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(y,w,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&b.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ei(y,w),r===!0&&(c.format=di,c.type=ws)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<b.length;R++){let B=b[R];B.setSize&&B.setSize(y,w),P&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===hi&&b.length===0)return!1;if(S=y,y!==null){let w=y.width,P=y.height;(o.width!==w||o.height!==P)&&this.setSize(w,P)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,m=!0;let y=performance.now(),w=(y-E)/1e3;E=y;let P=o,R=a;for(let B=0;B<b.length;B++){let N=b[B];N.enabled!==!1&&(N.render(M,R,P,w),N.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},ot.getTransfer(p)===St&&(u.defines.SRGB_TRANSFER="");let B=T_[x];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(S),M.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Fp=new Yt,Op=new Ei(1,1),Hp=new co(1),kp=new jr,zp=new $a,Gp=new lo,gp=[],yp=[],xp=new Float32Array(16),_p=new Float32Array(9),Mp=new Float32Array(4);function wr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=gp[i];if(r===void 0&&(r=new Float32Array(i),gp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function hc(s,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function E_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function A_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function R_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function C_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function I_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Mp.set(n),s.uniformMatrix2fv(this.addr,!1,Mp),$t(t,n)}}function P_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;_p.set(n),s.uniformMatrix3fv(this.addr,!1,_p),$t(t,n)}}function L_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;xp.set(n),s.uniformMatrix4fv(this.addr,!1,xp),$t(t,n)}}function B_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function N_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function D_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function U_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function F_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function O_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function H_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function k_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function uc(s){return s.version===0&&(s.compareFunction=kh,s.needsUpdate=!0),s}function z_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uc(Op):r=Fp,t.setTexture2D(e||r,i)}function G_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||zp,i)}function V_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uc(Hp):r=Gp,t.setTextureCube(e||r,i)}function W_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||kp,i)}function X_(s){switch(s){case 5126:return E_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return I_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return B_;case 35667:case 35671:return N_;case 35668:case 35672:return D_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return H_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(s,e){s.uniform1fv(this.addr,e)}function Y_(s,e){let t=wr(e,this.size,2);s.uniform2fv(this.addr,t)}function K_(s,e){let t=wr(e,this.size,3);s.uniform3fv(this.addr,t)}function Z_(s,e){let t=wr(e,this.size,4);s.uniform4fv(this.addr,t)}function J_(s,e){let t=wr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $_(s,e){let t=wr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function j_(s,e){let t=wr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Q_(s,e){s.uniform1iv(this.addr,e)}function eM(s,e){s.uniform2iv(this.addr,e)}function tM(s,e){s.uniform3iv(this.addr,e)}function nM(s,e){s.uniform4iv(this.addr,e)}function iM(s,e){s.uniform1uiv(this.addr,e)}function sM(s,e){s.uniform2uiv(this.addr,e)}function rM(s,e){s.uniform3uiv(this.addr,e)}function oM(s,e){s.uniform4uiv(this.addr,e)}function aM(s,e,t){let n=this.cache,i=e.length,r=hc(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=uc(Op):o=Fp;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function lM(s,e,t){let n=this.cache,i=e.length,r=hc(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||zp,r[o])}function cM(s,e,t){let n=this.cache,i=e.length,r=hc(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=uc(Hp):o=Gp;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function hM(s,e,t){let n=this.cache,i=e.length,r=hc(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||kp,r[o])}function uM(s){switch(s){case 5126:return q_;case 35664:return Y_;case 35665:return K_;case 35666:return Z_;case 35674:return J_;case 35675:return $_;case 35676:return j_;case 5124:case 35670:return Q_;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}var ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X_(t.type)}},ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uM(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function vp(s,e){s.seq.push(e),s.map[e.id]=e}function dM(s,e,t){let n=s.name,i=n.length;for(nu.lastIndex=0;;){let r=nu.exec(n),o=nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vp(t,c===void 0?new ru(a,s,e):new ou(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new au(a),vp(t,u)),t=u}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);dM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Sp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var fM=37297,pM=0;function mM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wp=new je;function gM(s){ot._getMatrix(wp,ot.workingColorSpace,s);let e=`mat3( ${wp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case Jr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Tp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mM(s.getShaderSource(e),a)}else return r}function yM(s,e){let t=gM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xM={[Th]:"Linear",[bh]:"Reinhard",[Eh]:"Cineon",[Bo]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Ah]:"Custom"};function _M(s,e){let t=xM[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new C;function MM(){ot.getLuminanceCoefficients(oc);let s=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function SM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Xo(s){return s!==""}function bp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ep(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(s){return s.replace(TM,bM)}function bM(s,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lu(t)}var EM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(s){return s.replace(EM,AM)}function AM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var RM={[Lo]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function CM(s){return RM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IM={[Ki]:"ENVMAP_MODE_REFRACTION"};function PM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LM={[wh]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function BM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":LM[s.combine]||"ENVMAP_BLENDING_NONE"}function NM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=CM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PM(t),u=BM(t),d=vM(t),f=SM(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(x=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?st.tonemapping_pars_fragment:"",t.toneMapping!==hi?_M("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,yM("linearToOutputTexel",t.outputColorSpace),MM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),o=lu(o),o=bp(o,t),o=Ep(o,t),a=lu(a),a=bp(a,t),a=Ep(a,t),o=Ap(o),a=Ap(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+o,b=g+m+a,_=Sp(i,i.VERTEX_SHADER,S),E=Sp(i,i.FRAGMENT_SHADER,b);i.attachShader(p,_),i.attachShader(p,E),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(R){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(_)||"",L=i.getShaderInfoLog(E)||"",O=B.trim(),V=N.trim(),H=L.trim(),F=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,E);else{let G=Tp(i,_,"vertex"),K=Tp(i,E,"fragment");Xe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+G+`
`+K)}else O!==""?Ue("WebGLProgram: Program Info Log:",O):(V===""||H==="")&&(Y=!1);Y&&(R.diagnostics={runnable:F,programLog:O,vertexShader:{log:V,prefix:x},fragmentShader:{log:H,prefix:m}})}i.deleteShader(_),i.deleteShader(E),y=new Mr(i,p),w=wM(i,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,fM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var DM=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hu(e),t.set(e,n)),n}},hu=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};function UM(s){return s===Zi||s===ko||s===zo}function FM(s,e,t,n,i,r){let o=new Qr,a=new cu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,w,P,R,B,N){let L=R.fog,O=B.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=e.get(y.envMap||V,H),Y=d[y.type],G=n.precision;y.precision!==null&&(G=n.getMaxPrecision(y.precision),G!==y.precision&&Ue("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=K!==void 0?K.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let Be,q,me,Ee;if(Y){let we=pi[Y];Be=we.vertexShader,q=we.fragmentShader}else{Be=y.vertexShader,q=y.fragmentShader;let we=a.getVertexShaderStage(y),nt=a.getFragmentShaderStage(y);a.update(y,we,nt),me=we.id,Ee=nt.id}let He=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),ze=B.isInstancedMesh===!0,Lt=B.isBatchedMesh===!0,Ve=!!y.map,rt=!!y.matcap,gt=!!F,ee=gt&&F.isPMREMTexture===!0,fe=!!y.aoMap,he=!!y.lightMap,Ae=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,Qe=!!y.displacementMap,Oe=!!y.emissiveMap,lt=!!y.metalnessMap,ft=!!y.roughnessMap,Mt=y.anisotropy>0,U=y.clearcoat>0,zt=y.diffuseRoughness>0,ct=y.dispersion>0,bt=y.retroreflectivity>0,ue=y.iridescence>0,Ot=y.sheen>0,We=y.transmission>0,Je=Mt&&!!y.anisotropyMap,A=U&&!!y.clearcoatMap,v=U&&!!y.clearcoatNormalMap,k=U&&!!y.clearcoatRoughnessMap,te=zt&&!!y.diffuseRoughnessMap,j=ue&&!!y.iridescenceMap,de=ue&&!!y.iridescenceThicknessMap,ge=Ot&&!!y.sheenColorMap,J=Ot&&!!y.sheenRoughnessMap,$=!!y.specularMap,pe=!!y.specularColorMap,Re=!!y.specularIntensityMap,I=We&&!!y.transmissionMap,Z=We&&!!y.thicknessMap,ne=!!y.gradientMap,ae=!!y.alphaMap,Me=y.alphaTest>0,Se=!!y.alphaHash,Ye=!!y.extensions,ie=hi;y.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ie=s.toneMapping);let tt=ee?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,De={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:Be,fragmentShader:q,defines:y.defines,customVertexShaderID:me,customFragmentShaderID:Ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:Lt,batchingColor:Lt&&B._colorsTexture!==null,instancing:ze,instancingColor:ze&&B.instanceColor!==null,instancingMorph:ze&&B.morphTexture!==null,outputColorSpace:He===null?s.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:rt,envMap:gt,envMapMode:gt&&F.mapping,envMapPMREM:ee,envMapMaxLod:ee?tt.length-1:null,envMapSize:ee?tt[0].width:null,aoMap:fe,lightMap:he,bumpMap:Ae,normalMap:_e,displacementMap:Qe,emissiveMap:Oe,normalMapObjectSpace:_e&&y.normalMapType===qf,normalMapTangentSpace:_e&&y.normalMapType===nc,packedNormalMap:_e&&y.normalMapType===nc&&UM(y.normalMap.format),metalnessMap:lt,roughnessMap:ft,anisotropy:Mt,anisotropyMap:Je,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:zt,diffuseRoughnessMap:te,dispersion:ct,retroreflection:bt,iridescence:ue,iridescenceMap:j,iridescenceThicknessMap:de,sheen:Ot,sheenColorMap:ge,sheenRoughnessMap:J,specularMap:$,specularColorMap:pe,specularIntensityMap:Re,transmission:We,transmissionMap:I,thicknessMap:Z,gradientMap:ne,opaque:y.transparent===!1&&y.blending===gr&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:Me,alphaHash:Se,combine:y.combine,mapUv:Ve&&f(y.map.channel),aoMapUv:fe&&f(y.aoMap.channel),lightMapUv:he&&f(y.lightMap.channel),bumpMapUv:Ae&&f(y.bumpMap.channel),normalMapUv:_e&&f(y.normalMap.channel),displacementMapUv:Qe&&f(y.displacementMap.channel),emissiveMapUv:Oe&&f(y.emissiveMap.channel),metalnessMapUv:lt&&f(y.metalnessMap.channel),roughnessMapUv:ft&&f(y.roughnessMap.channel),anisotropyMapUv:Je&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:$&&f(y.specularMap.channel),specularColorMapUv:pe&&f(y.specularColorMap.channel),specularIntensityMapUv:Re&&f(y.specularIntensityMap.channel),transmissionMapUv:I&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:ae&&f(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_e||Mt),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(Ve||ae),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:Oe&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tt,flipSided:y.side===sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)w.push(P),w.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(w,y),g(w,y)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let w=d[y.type],P;if(w){let R=pi[w];P=cp.clone(R.uniforms)}else P=y.uniforms;return P}function b(y,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new NM(s,w,y,i),c.push(P),h.set(w,P)),P}function _(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:M}}function OM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function HM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Cp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ip(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let S=s[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=o(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=g),e++,S}function l(d,f,p,x,m,g,S){S.reversedDepth===!0&&(m=-m);let b=a(d,f,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(d,f,p,x,m,g){let S=a(d,f,p,x,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?i.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||HM),n.length>1&&n.sort(f||Cp),i.length>1&&i.sort(f||Cp)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function kM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ip,s.set(n,[o])):i>=r.length?(o=new Ip,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function zM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Fe};break;case"SpotLight":t={position:new C,direction:new C,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function GM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var VM=0;function WM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function XM(s){let e=new zM,t=GM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,r=new et,o=new et;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,S=0,b=0,_=0,E=0,M=0,y=0,w=0,P=0;c.sort(WM);for(let B=0,N=c.length;B<N;B++){let L=c[B],O=L.color,V=L.intensity,H=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zi?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*V,u+=O.g*V,d+=O.b*V;else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,K=t.get(L);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=F;let se=G.getViewportCount();for(let le=0;le<se;le++)n.sunShadowMatrix[x+le]=G.getMatrix(le),n.sunShadowCascade[x+le]=G._cascadeData[le];x+=se,p++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,K=t.get(L);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=Y,m++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(O).multiplyScalar(V),Y.distance=H,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[S]=Y;let G=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,G.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[S]=G.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=F,y++}S++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(O).multiplyScalar(V),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=Y,b++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let G=L.shadow,K=t.get(L);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(V),Y.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[_]=Y,_++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==b||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=b,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=S,R.rectAreaLength=b,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=w,n.version=VM++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let _=c[S];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),d++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Pp(s){let e=new XM(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Pp(s),e.set(i,[a])):r>=o.length?(a=new Pp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`,ZM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],JM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Lp=new et,Wo=new C,iu=new C;function $M(s,e,t){let n=new Wi,i=new re,r=new re,o=new _t,a=new al,l=new ll,c={},h=t.maxTextureSize,u={[ci]:sn,[sn]:ci,[Tt]:Tt},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:YM,fragmentShader:KM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Q(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let g=this.type;this.render=function(M,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Sf&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Ms),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=M.length;O<V;O++){let H=M[O],F=H.shadow;if(F===void 0){Ue("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let Y=F.getFrameExtents();i.multiply(Y),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,F.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===mr){if(H.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Pn(i.x,i.y,{format:Zi,type:Jn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new Ei(i.x,i.y,xn),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=si,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Pt,F.map.depthTexture.magFilter=Pt}else H.isPointLight?(F.map=new qo(i.x),F.map.depthTexture=new co(i.x,Zn)):(F.map=new Pn(i.x,i.y),F.map.depthTexture=new Ei(i.x,i.y,Zn)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=si,this.type===Lo?(F.map.depthTexture.compareFunction=G?Hh:Oh,F.map.depthTexture.minFilter=qt,F.map.depthTexture.magFilter=qt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Pt,F.map.depthTexture.magFilter=Pt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let K=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,w);let se=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let le=0;le<K;le++){let Be=F.getCamera(le);if(H.isPointLight){let q=F.camera,me=F.matrix,Ee=H.distance||q.far;Ee!==q.far&&(q.far=Ee,q.updateProjectionMatrix()),Wo.setFromMatrixPosition(H.matrixWorld),q.position.copy(Wo),iu.copy(q.position),iu.add(ZM[le]),q.up.copy(JM[le]),q.lookAt(iu),q.updateMatrixWorld(),me.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Lp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Lp,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,le),s.clear();else{le===0&&(s.setRenderTarget(F.map),s.clear());let q=F.getViewport(le);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(o)}n=F.getFrustum(le),_(y,w,Be,H,se,this.type)}F.isPointLightShadow!==!0&&this.type===mr&&S(F,w),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,B)};function S(M,y){let w=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pn(i.x,i.y,{format:Zi,type:Jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(y,null,w,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(y,null,w,f,x,null)}function b(M,y,w,P){let R=null,B=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)R=B;else if(R=w.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=R.uuid,L=y.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let V=O[L];V===void 0&&(V=R.clone(),O[L]=V,y.addEventListener("dispose",E)),R=V}if(R.visible=y.visible,R.wireframe=y.wireframe,P===mr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=w}return R}function _(M,y,w,P,R,B){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===mr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let O=e.update(M),V=M.material;if(Array.isArray(V)){let H=O.groups;for(let F=0,Y=H.length;F<Y;F++){let G=H[F],K=V[G.materialIndex];if(K&&K.visible){let se=b(M,K,P,B);M.onBeforeShadow(s,M,y,w,O,se,G),s.renderBufferDirect(w,null,O,se,M,G),M.onAfterShadow(s,M,y,w,O,se,G)}}}else if(V.visible){let H=b(M,V,P,B);M.onBeforeShadow(s,M,y,w,O,H,null),s.renderBufferDirect(w,null,O,H,M,null),M.onAfterShadow(s,M,y,w,O,H,null)}}let L=M.children;for(let O=0,V=L.length;O<V;O++)_(L[O],y,w,P,R,B)}function E(M){M.target.removeEventListener("dispose",E);for(let w in c){let P=c[w],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function jM(s,e){function t(){let I=!1,Z=new _t,ne=null,ae=new _t(0,0,0,0);return{setMask:function(Me){ne!==Me&&!I&&(s.colorMask(Me,Me,Me,Me),ne=Me)},setLocked:function(Me){I=Me},setClear:function(Me,Se,Ye,ie,tt){tt===!0&&(Me*=ie,Se*=ie,Ye*=ie),Z.set(Me,Se,Ye,ie),ae.equals(Z)===!1&&(s.clearColor(Me,Se,Ye,ie),ae.copy(Z))},reset:function(){I=!1,ne=null,ae.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,ne=null,ae=null,Me=null;return{setReversed:function(Se){if(Z!==Se){let Ye=e.get("EXT_clip_control");Se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Z=Se;let ie=Me;Me=null,this.setClear(ie)}},getReversed:function(){return Z},setTest:function(Se){Se?ve(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Se){ne!==Se&&!I&&(s.depthMask(Se),ne=Se)},setFunc:function(Se){if(Z&&(Se=np[Se]),ae!==Se){switch(Se){case Ga:s.depthFunc(s.NEVER);break;case Va:s.depthFunc(s.ALWAYS);break;case Wa:s.depthFunc(s.LESS);break;case Zs:s.depthFunc(s.LEQUAL);break;case Xa:s.depthFunc(s.EQUAL);break;case qa:s.depthFunc(s.GEQUAL);break;case Ya:s.depthFunc(s.GREATER);break;case Ka:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ae=Se}},setLocked:function(Se){I=Se},setClear:function(Se){Me!==Se&&(Me=Se,Z&&(Se=1-Se),s.clearDepth(Se))},reset:function(){I=!1,ne=null,ae=null,Me=null,Z=!1}}}function i(){let I=!1,Z=null,ne=null,ae=null,Me=null,Se=null,Ye=null,ie=null,tt=null;return{setTest:function(De){I||(De?ve(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(De){Z!==De&&!I&&(s.stencilMask(De),Z=De)},setFunc:function(De,we,nt){(ne!==De||ae!==we||Me!==nt)&&(s.stencilFunc(De,we,nt),ne=De,ae=we,Me=nt)},setOp:function(De,we,nt){(Se!==De||Ye!==we||ie!==nt)&&(s.stencilOp(De,we,nt),Se=De,Ye=we,ie=nt)},setLocked:function(De){I=De},setClear:function(De){tt!==De&&(s.clearStencil(De),tt=De)},reset:function(){I=!1,Z=null,ne=null,ae=null,Me=null,Se=null,Ye=null,ie=null,tt=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,S=null,b=null,_=null,E=null,M=null,y=null,w=new Fe(0,0,0),P=0,R=!1,B=null,N=null,L=null,O=null,V=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=Y>=2);let K=null,se={},le=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),q=new _t().fromArray(le),me=new _t().fromArray(Be);function Ee(I,Z,ne,ae){let Me=new Uint8Array(4),Se=s.createTexture();s.bindTexture(I,Se),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<ne;Ye++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,ae,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(Z+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return Se}let He={};He[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),He[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),He[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(s.DEPTH_TEST),o.setFunc(Zs),_e(!1),Qe(xh),ve(s.CULL_FACE),he(Ms);function ve(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function ze(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Lt(I,Z){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Z&&d[s.READ_FRAMEBUFFER]===Z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Z),d[s.DRAW_FRAMEBUFFER]=Z,d[s.READ_FRAMEBUFFER]=Z,!0):d[I]===Z?!1:(s.bindFramebuffer(I,Z),d[I]=Z,!0)}function Ve(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function rt(I,Z){let ne=p,ae=!1;if(I){ne=f.get(Z),ne===void 0&&(ne=[],f.set(Z,ne));let Me=I.textures;if(ne.length!==Me.length||ne[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Ye=Me.length;Se<Ye;Se++)ne[Se]=s.COLOR_ATTACHMENT0+Se;ne.length=Me.length,ae=!0}}else ne[0]!==s.BACK&&(ne[0]=s.BACK,ae=!0);ae&&s.drawBuffers(ne)}function gt(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let ee={[vs]:s.FUNC_ADD,[Tf]:s.FUNC_SUBTRACT,[bf]:s.FUNC_REVERSE_SUBTRACT};ee[Ef]=s.MIN,ee[Af]=s.MAX;let fe={[Rf]:s.ZERO,[Cf]:s.ONE,[If]:s.SRC_COLOR,[vh]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[Nf]:s.DST_COLOR,[Lf]:s.DST_ALPHA,[Pf]:s.ONE_MINUS_SRC_COLOR,[Sh]:s.ONE_MINUS_SRC_ALPHA,[Df]:s.ONE_MINUS_DST_COLOR,[Bf]:s.ONE_MINUS_DST_ALPHA,[Ff]:s.CONSTANT_COLOR,[Of]:s.ONE_MINUS_CONSTANT_COLOR,[Hf]:s.CONSTANT_ALPHA,[kf]:s.ONE_MINUS_CONSTANT_ALPHA};function he(I,Z,ne,ae,Me,Se,Ye,ie,tt,De){if(I===Ms){m===!0&&(ze(s.BLEND),m=!1);return}if(m===!1&&(ve(s.BLEND),m=!0),I!==wf){if(I!==g||De!==R){if((S!==vs||E!==vs)&&(s.blendEquation(s.FUNC_ADD),S=vs,E=vs),De)switch(I){case gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hn:s.blendFunc(s.ONE,s.ONE);break;case _h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",I);break}else switch(I){case gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _h:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",I);break}b=null,_=null,M=null,y=null,w.set(0,0,0),P=0,g=I,R=De}return}Me=Me||Z,Se=Se||ne,Ye=Ye||ae,(Z!==S||Me!==E)&&(s.blendEquationSeparate(ee[Z],ee[Me]),S=Z,E=Me),(ne!==b||ae!==_||Se!==M||Ye!==y)&&(s.blendFuncSeparate(fe[ne],fe[ae],fe[Se],fe[Ye]),b=ne,_=ae,M=Se,y=Ye),(ie.equals(w)===!1||tt!==P)&&(s.blendColor(ie.r,ie.g,ie.b,tt),w.copy(ie),P=tt),g=I,R=!1}function Ae(I,Z){I.side===Tt?ze(s.CULL_FACE):ve(s.CULL_FACE);let ne=I.side===sn;Z&&(ne=!ne),_e(ne),I.blending===gr&&I.transparent===!1?he(Ms):he(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ae=I.stencilWrite;a.setTest(ae),ae&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),lt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(I){B!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),B=I)}function Qe(I){I!==Mf?(ve(s.CULL_FACE),I!==N&&(I===xh?s.cullFace(s.BACK):I===vf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),N=I}function Oe(I){I!==L&&(F&&s.lineWidth(I),L=I)}function lt(I,Z,ne){I?(ve(s.POLYGON_OFFSET_FILL),(O!==Z||V!==ne)&&(O=Z,V=ne,o.getReversed()&&(Z=-Z,ne=-ne),s.polygonOffset(Z,ne))):ze(s.POLYGON_OFFSET_FILL)}function ft(I){I?ve(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Mt(I){I===void 0&&(I=s.TEXTURE0+H-1),K!==I&&(s.activeTexture(I),K=I)}function U(I,Z,ne){ne===void 0&&(K===null?ne=s.TEXTURE0+H-1:ne=K);let ae=se[ne];ae===void 0&&(ae={type:void 0,texture:void 0},se[ne]=ae),(ae.type!==I||ae.texture!==Z)&&(K!==ne&&(s.activeTexture(ne),K=ne),s.bindTexture(I,Z||He[I]),ae.type=I,ae.texture=Z)}function zt(){let I=se[K];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function bt(){try{s.compressedTexImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function ue(){try{s.texSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ot(){try{s.texSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function We(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Je(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function v(){try{s.texStorage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function k(){try{s.texImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function te(){try{s.texImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function de(I,Z){u[I]!==Z&&(s.pixelStorei(I,Z),u[I]=Z)}function ge(I){q.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function J(I){me.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),me.copy(I))}function $(I,Z){let ne=c.get(Z);ne===void 0&&(ne=new WeakMap,c.set(Z,ne));let ae=ne.get(I);ae===void 0&&(ae=s.getUniformBlockIndex(Z,I.name),s.uniformBlockBinding(Z,ae,ae),ne.set(I,ae))}function pe(I,Z,ne){let Me=c.get(Z).get(I);l[Me]!==ne&&(s.bindBufferBase(s.UNIFORM_BUFFER,Me,ne),l[Me]=ne)}function Re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,se={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,S=null,b=null,_=null,E=null,M=null,y=null,w=new Fe(0,0,0),P=0,R=!1,B=null,N=null,L=null,O=null,V=null,q.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:ze,bindFramebuffer:Lt,getBoundFramebuffer:Ve,drawBuffers:rt,useProgram:gt,setBlending:he,setMaterial:Ae,setFlipSided:_e,setCullFace:Qe,setLineWidth:Oe,setPolygonOffset:lt,setScissorTest:ft,activeTexture:Mt,bindTexture:U,unbindTexture:zt,compressedTexImage2D:ct,compressedTexImage3D:bt,texImage2D:k,texImage3D:te,pixelStorei:de,getParameter:j,updateUBOMapping:$,uniformBlockBinding:pe,texStorage2D:A,texStorage3D:v,texSubImage2D:ue,texSubImage3D:Ot,compressedTexSubImage2D:We,compressedTexSubImage3D:Je,scissor:ge,viewport:J,reset:Re}}function QM(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):js("canvas")}function S(A,v,k){let te=1,j=Je(A);if((j.width>k||j.height>k)&&(te=k/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let de=Math.floor(te*j.width),ge=Math.floor(te*j.height);d===void 0&&(d=g(de,ge));let J=v?g(de,ge):d;return J.width=de,J.height=ge,J.getContext("2d").drawImage(A,0,0,de,ge),Ue("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+de+"x"+ge+")."),J}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function b(A){return A.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,v,k,te,j,de=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ge;te&&(ge=e.get("EXT_texture_norm16"),ge||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===s.RED&&(k===s.FLOAT&&(J=s.R32F),k===s.HALF_FLOAT&&(J=s.R16F),k===s.UNSIGNED_BYTE&&(J=s.R8),k===s.UNSIGNED_SHORT&&ge&&(J=ge.R16_EXT),k===s.SHORT&&ge&&(J=ge.R16_SNORM_EXT)),v===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.R8UI),k===s.UNSIGNED_SHORT&&(J=s.R16UI),k===s.UNSIGNED_INT&&(J=s.R32UI),k===s.BYTE&&(J=s.R8I),k===s.SHORT&&(J=s.R16I),k===s.INT&&(J=s.R32I)),v===s.RG&&(k===s.FLOAT&&(J=s.RG32F),k===s.HALF_FLOAT&&(J=s.RG16F),k===s.UNSIGNED_BYTE&&(J=s.RG8),k===s.UNSIGNED_SHORT&&ge&&(J=ge.RG16_EXT),k===s.SHORT&&ge&&(J=ge.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RG8UI),k===s.UNSIGNED_SHORT&&(J=s.RG16UI),k===s.UNSIGNED_INT&&(J=s.RG32UI),k===s.BYTE&&(J=s.RG8I),k===s.SHORT&&(J=s.RG16I),k===s.INT&&(J=s.RG32I)),v===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGB8UI),k===s.UNSIGNED_SHORT&&(J=s.RGB16UI),k===s.UNSIGNED_INT&&(J=s.RGB32UI),k===s.BYTE&&(J=s.RGB8I),k===s.SHORT&&(J=s.RGB16I),k===s.INT&&(J=s.RGB32I)),v===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),k===s.UNSIGNED_INT&&(J=s.RGBA32UI),k===s.BYTE&&(J=s.RGBA8I),k===s.SHORT&&(J=s.RGBA16I),k===s.INT&&(J=s.RGBA32I)),v===s.RGB&&(k===s.UNSIGNED_SHORT&&ge&&(J=ge.RGB16_EXT),k===s.SHORT&&ge&&(J=ge.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),v===s.RGBA){let $=de?Jr:ot.getTransfer(j);k===s.FLOAT&&(J=s.RGBA32F),k===s.HALF_FLOAT&&(J=s.RGBA16F),k===s.UNSIGNED_BYTE&&(J=$===St?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ge&&(J=ge.RGBA16_EXT),k===s.SHORT&&ge&&(J=ge.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(A,v){let k;return A?v===null||v===Zn||v===ws?k=s.DEPTH24_STENCIL8:v===xn?k=s.DEPTH32F_STENCIL8:v===xr&&(k=s.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zn||v===ws?k=s.DEPTH_COMPONENT24:v===xn?k=s.DEPTH_COMPONENT32F:v===xr&&(k=s.DEPTH_COMPONENT16),k}function w(A,v){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==qt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function P(A){let v=new WeakRef(A);n.get(A).__ref=v,p.add(v),x.register(A,v,v)}function R(A){let v=n.get(A).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function B(A){L(A.target)}function N(A){O(A.target)}function L(A){A.removeEventListener("dispose",B),R(A),H(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function O(A){A.removeEventListener("dispose",N),R(A),Y(A)}function V(){for(let A of p){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):L(v))}p.clear(),u.clear()}function H(A){let v=n.get(A);if(v.__webglInit===void 0)return;let k=A.source,te=f.get(k);if(te){let j=te[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(A),Object.keys(te).length===0&&f.delete(k)}n.remove(A)}function F(A){let v=n.get(A);s.deleteTexture(v.__webglTexture);let k=A.source,te=f.get(k);delete te[v.__cacheKey],o.memory.textures--}function Y(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&L(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let de=0;de<v.__webglFramebuffer[j].length;de++)s.deleteFramebuffer(v.__webglFramebuffer[j][de]);else s.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)s.deleteFramebuffer(v.__webglFramebuffer[j]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=A.textures;for(let j=0,de=te.length;j<de;j++){let ge=n.get(te[j]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(te[j])}n.remove(A)}let G=0;function K(){G=0}function se(){return G}function le(A){G=A}function Be(){let A=G;return A>=i.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,A}function q(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function me(A,v){let k=n.get(A);if(A.isVideoTexture&&Ot(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let te=A.image;if(te===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{he(k,A,v);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+v)}function Ee(A,v){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){he(k,A,v);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+v)}function He(A,v){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){he(k,A,v);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+v)}function ve(A,v){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Ae(k,A,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+v)}let ze={[mn]:s.REPEAT,[nn]:s.CLAMP_TO_EDGE,[Js]:s.MIRRORED_REPEAT},Lt={[Pt]:s.NEAREST,[yr]:s.NEAREST_MIPMAP_NEAREST,[Do]:s.NEAREST_MIPMAP_LINEAR,[qt]:s.LINEAR,[xl]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},Ve={[Kf]:s.NEVER,[kh]:s.ALWAYS,[Zf]:s.LESS,[Oh]:s.LEQUAL,[Jf]:s.EQUAL,[Hh]:s.GEQUAL,[$f]:s.GREATER,[jf]:s.NOTEQUAL};function rt(A,v){let k=v.magFilter,te=v.minFilter;if(v.type===xn&&v.format!==si&&v.format!==di&&e.has("OES_texture_float_linear")===!1&&((k!==Pt||te!==Pt&&te!==yr)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Pt,te=te!==Pt&&te!==qt&&v.mipmaps.length>0?yr:Pt),s.texParameteri(A,s.TEXTURE_WRAP_S,ze[v.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ze[v.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ze[v.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Lt[k]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Lt[te]),v.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ve[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==Do&&v.minFilter!==ui||v.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function gt(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",B),P(v));let te=v.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let de=q(v);if(de!==A.__cacheKey){j[de]===void 0&&(j[de]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[de].usedTimes++;let ge=j[A.__cacheKey];ge!==void 0&&(j[A.__cacheKey].usedTimes--,ge.usedTimes===0&&F(v)),A.__cacheKey=de,A.__webglTexture=j[de].texture}return k}function ee(A,v,k){return Math.floor(Math.floor(A/k)/v)}function fe(A,v,k,te){let de=A.updateRanges;if(de.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,k,te,v.data);else{de.sort((Re,I)=>Re.start-I.start);let ge=0;for(let Re=1;Re<de.length;Re++){let I=de[ge],Z=de[Re],ne=I.start+I.count,ae=ee(Z.start,v.width,4),Me=ee(I.start,v.width,4);Z.start<=ne+1&&ae===Me&&ee(Z.start+Z.count-1,v.width,4)===ae?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++ge,de[ge]=Z)}de.length=ge+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),$=t.getParameter(s.UNPACK_SKIP_PIXELS),pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Re=0,I=de.length;Re<I;Re++){let Z=de[Re],ne=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),Me=ne%v.width,Se=Math.floor(ne/v.width),Ye=ae,ie=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(s.TEXTURE_2D,0,Me,Se,Ye,ie,k,te,v.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,$),t.pixelStorei(s.UNPACK_SKIP_ROWS,pe)}}function he(A,v,k){let te=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=s.TEXTURE_3D);let j=gt(A,v),de=v.source;t.bindTexture(te,A.__webglTexture,s.TEXTURE0+k);let ge=n.get(de);if(de.version!==ge.__version||j===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=ot.getPrimaries(ot.workingColorSpace),tt=v.colorSpace===Di?null:ot.getPrimaries(v.colorSpace),De=v.colorSpace===Di||ie===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let $=S(v.image,!1,i.maxTextureSize);$=We(v,$);let pe=r.convert(v.format,v.colorSpace),Re=r.convert(v.type),I=M(v.internalFormat,pe,Re,v.normalized,v.colorSpace,v.isVideoTexture);rt(te,v);let Z,ne=v.mipmaps,ae=v.isVideoTexture!==!0,Me=ge.__version===void 0||j===!0,Se=de.dataReady,Ye=w(v,$);if(v.isDepthTexture)I=y(v.format===di,v.type),Me&&(ae?t.texStorage2D(s.TEXTURE_2D,1,I,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,I,$.width,$.height,0,pe,Re,null));else if(v.isDataTexture)if(ne.length>0){ae&&Me&&t.texStorage2D(s.TEXTURE_2D,Ye,I,ne[0].width,ne[0].height);for(let ie=0,tt=ne.length;ie<tt;ie++)Z=ne[ie],ae?Se&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,Z.width,Z.height,pe,Re,Z.data):t.texImage2D(s.TEXTURE_2D,ie,I,Z.width,Z.height,0,pe,Re,Z.data);v.generateMipmaps=!1}else ae?(Me&&t.texStorage2D(s.TEXTURE_2D,Ye,I,$.width,$.height),Se&&fe(v,$,pe,Re)):t.texImage2D(s.TEXTURE_2D,0,I,$.width,$.height,0,pe,Re,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ae&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ye,I,ne[0].width,ne[0].height,$.depth);for(let ie=0,tt=ne.length;ie<tt;ie++)if(Z=ne[ie],v.format!==Hn)if(pe!==null)if(ae){if(Se)if(v.layerUpdates.size>0){let De=Jh(Z.width,Z.height,v.format,v.type);for(let we of v.layerUpdates){let nt=Z.data.subarray(we*De/Z.data.BYTES_PER_ELEMENT,(we+1)*De/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,we,Z.width,Z.height,1,pe,nt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,$.depth,pe,Z.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,I,Z.width,Z.height,$.depth,0,Z.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,$.depth,pe,Re,Z.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,I,Z.width,Z.height,$.depth,0,pe,Re,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ae&&Me&&t.texStorage2D(s.TEXTURE_2D,Ye,I,ne[0].width,ne[0].height);for(let ie=0,tt=ne.length;ie<tt;ie++)Z=ne[ie],v.format!==Hn?pe!==null?ae?Se&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,I,Z.width,Z.height,0,Z.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Se&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,Z.width,Z.height,pe,Re,Z.data):t.texImage2D(s.TEXTURE_2D,ie,I,Z.width,Z.height,0,pe,Re,Z.data)}else if(v.isDataArrayTexture)if(ae){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ye,I,$.width,$.height,$.depth),Se)if(v.layerUpdates.size>0){let ie=Jh($.width,$.height,v.format,v.type);for(let tt of v.layerUpdates){let De=$.data.subarray(tt*ie/$.data.BYTES_PER_ELEMENT,(tt+1)*ie/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,$.width,$.height,1,pe,Re,De)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pe,Re,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,pe,Re,$.data);else if(v.isData3DTexture)ae?(Me&&t.texStorage3D(s.TEXTURE_3D,Ye,I,$.width,$.height,$.depth),Se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pe,Re,$.data)):t.texImage3D(s.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,pe,Re,$.data);else if(v.isFramebufferTexture){if(Me)if(ae)t.texStorage2D(s.TEXTURE_2D,Ye,I,$.width,$.height);else{let ie=$.width,tt=$.height;for(let De=0;De<Ye;De++)t.texImage2D(s.TEXTURE_2D,De,I,ie,tt,0,pe,Re,null),ie>>=1,tt>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ie=s.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ie){ie.appendChild($),u.add(v),ie.onpaint=nt=>{let Gt=nt.changedElements;for(let zn of u)Gt.includes(zn.image)&&(zn.needsUpdate=!0)},ie.requestPaint();return}let tt;try{tt=ie.getElementImageDefaultSize($)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ie.requestPaint();return}let De=Math.ceil(tt.width),we=Math.ceil(tt.height);if(De===0||we===0)return;(Me||A.__width!==De||A.__height!==we)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,De,we,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=De,A.__height=we),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,$,{width:De,height:we}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&Me){let ie=Je(ne[0]);t.texStorage2D(s.TEXTURE_2D,Ye,I,ie.width,ie.height)}for(let ie=0,tt=ne.length;ie<tt;ie++)Z=ne[ie],ae?Se&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,pe,Re,Z):t.texImage2D(s.TEXTURE_2D,ie,I,pe,Re,Z);v.generateMipmaps=!1}else if(ae){if(Me){let ie=Je($);t.texStorage2D(s.TEXTURE_2D,Ye,I,ie.width,ie.height)}Se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Re,$)}else t.texImage2D(s.TEXTURE_2D,0,I,pe,Re,$);b(v)&&v.mipmapsAutoUpdate===!0&&_(te),ge.__version=de.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Ae(A,v,k){if(v.image.length!==6)return;let te=gt(A,v),j=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);let de=n.get(j);if(j.version!==de.__version||te===!0){t.activeTexture(s.TEXTURE0+k);let ge=ot.getPrimaries(ot.workingColorSpace),J=v.colorSpace===Di?null:ot.getPrimaries(v.colorSpace),$=v.colorSpace===Di||ge===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pe=v.isCompressedTexture||v.image[0].isCompressedTexture,Re=v.image[0]&&v.image[0].isDataTexture,I=[];for(let we=0;we<6;we++)!pe&&!Re?I[we]=S(v.image[we],!0,i.maxCubemapSize):I[we]=Re?v.image[we].image:v.image[we],I[we]=We(v,I[we]);let Z=I[0],ne=r.convert(v.format,v.colorSpace),ae=r.convert(v.type),Me=M(v.internalFormat,ne,ae,v.normalized,v.colorSpace),Se=v.isVideoTexture!==!0,Ye=de.__version===void 0||te===!0,ie=j.dataReady,tt=w(v,Z);rt(s.TEXTURE_CUBE_MAP,v);let De;if(v.isDepthTexture){if(Me=y(v.format===di,v.type),Ye)if(Se)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Me,Z.width,Z.height);else for(let we=0;we<6;we++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,Z.width,Z.height,0,ne,ae,null)}else if(pe){Se&&Ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,tt,Me,Z.width,Z.height);for(let we=0;we<6;we++){De=I[we].mipmaps;for(let nt=0;nt<De.length;nt++){let Gt=De[nt];v.format!==Hn?ne!==null?Se?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Gt.width,Gt.height,ne,Gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,Me,Gt.width,Gt.height,0,Gt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Gt.width,Gt.height,ne,ae,Gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,Me,Gt.width,Gt.height,0,ne,ae,Gt.data)}}}else{if(De=v.mipmaps,Se&&Ye){De.length>0&&tt++;let we=Je(I[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,tt,Me,we.width,we.height)}for(let we=0;we<6;we++)if(Re){Se?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,I[we].width,I[we].height,ne,ae,I[we].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,I[we].width,I[we].height,0,ne,ae,I[we].data);for(let nt=0;nt<De.length;nt++){let zn=De[nt].image[we].image;Se?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,zn.width,zn.height,ne,ae,zn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,Me,zn.width,zn.height,0,ne,ae,zn.data)}}else{Se?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ne,ae,I[we]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,ne,ae,I[we]);for(let nt=0;nt<De.length;nt++){let Gt=De[nt];Se?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,ne,ae,Gt.image[we]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,Me,ne,ae,Gt.image[we])}}}b(v)&&v.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),de.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function _e(A,v,k,te,j,de){let ge=r.convert(k.format,k.colorSpace),J=r.convert(k.type),$=M(k.internalFormat,ge,J,k.normalized,k.colorSpace),pe=n.get(v),Re=n.get(k);if(Re.__renderTarget=v,!pe.__hasExternalTextures){let I=Math.max(1,v.width>>de),Z=Math.max(1,v.height>>de);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,de,$,I,Z,v.depth,0,ge,J,null):t.texImage2D(j,de,$,I,Z,0,ge,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),ue(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,j,Re.__webglTexture,0,bt(v)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,j,Re.__webglTexture,de),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(A,v,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),v.depthBuffer){let te=v.depthTexture,j=te&&te.isDepthTexture?te.type:null,de=y(v.stencilBuffer,j),ge=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ue(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt(v),de,v.width,v.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt(v),de,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,de,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,A)}else{let te=v.textures;for(let j=0;j<te.length;j++){let de=te[j],ge=r.convert(de.format,de.colorSpace),J=r.convert(de.type),$=M(de.internalFormat,ge,J,de.normalized,de.colorSpace);ue(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt(v),$,v.width,v.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt(v),$,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,$,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(A,v,k){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let de=te?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),te?ve(v.depthTexture,0):me(v.depthTexture,0);let ge=j.__webglTexture,J=bt(v),$=te?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,pe=v.depthTexture.format===di?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===si)ue(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,$,ge,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,pe,$,ge,0);else if(v.depthTexture.format===di)ue(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,$,ge,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,pe,$,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(A){let v=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let te=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=te}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Oe(v.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?Oe(v.__webglFramebuffer[0],A,0):Oe(v.__webglFramebuffer,A,0);else if(k){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=s.createRenderbuffer(),Qe(v.__webglDepthbuffer[te],A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,de)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Qe(v.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,de)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(A,v,k){let te=n.get(A);v!==void 0&&_e(te.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&lt(A)}function Mt(A){let v=A.texture,k=n.get(A),te=n.get(v);A.addEventListener("dispose",N),P(A);let j=A.textures,de=A.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=v.version,o.memory.textures++),de){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let $=0;$<v.mipmaps.length;$++)k.__webglFramebuffer[J][$]=s.createFramebuffer()}else k.__webglFramebuffer[J]=s.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)k.__webglFramebuffer[J]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ge)for(let J=0,$=j.length;J<$;J++){let pe=n.get(j[J]);pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&ue(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let $=j[J];k.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let pe=r.convert($.format,$.colorSpace),Re=r.convert($.type),I=M($.internalFormat,pe,Re,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),Z=bt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,k.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Qe(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),rt(s.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)_e(k.__webglFramebuffer[J][$],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else _e(k.__webglFramebuffer[J],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(v)?_(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let J=0,$=j.length;J<$;J++){let pe=j[J],Re=n.get(pe),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(I,Re.__webglTexture),rt(I,pe),_e(k.__webglFramebuffer,A,pe,s.COLOR_ATTACHMENT0+J,I,0),b(pe)&&_(I)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,te.__webglTexture),rt(J,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)_e(k.__webglFramebuffer[$],A,v,s.COLOR_ATTACHMENT0,J,$);else _e(k.__webglFramebuffer,A,v,s.COLOR_ATTACHMENT0,J,0);b(v)?_(J):v.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&lt(A)}function U(A){let v=A.textures;for(let k=0,te=v.length;k<te;k++){let j=v[k];if(b(j)&&j.mipmapsAutoUpdate===!0){let de=E(A),ge=n.get(j).__webglTexture;t.bindTexture(de,ge),_(de),t.unbindTexture()}}}let zt=[];function ct(A){if(A.samples>0){if(ue(A)===!1){let v=A.textures,k=A.width,te=A.height,j=s.COLOR_BUFFER_BIT,de=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=n.get(A),J=v.length>1;if(J)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Re=n.get(v[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Re,0)}s.blitFramebuffer(0,0,k,te,0,0,k,te,j,s.NEAREST),l===!0&&(zt.length=0,zt.push(s.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&zt.push(de),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Re=n.get(v[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Re,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function bt(A){return Math.min(i.maxSamples,A.samples)}function ue(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ot(A){let v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function We(A,v){let k=A.colorSpace,te=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==gn&&k!==Di&&(ot.getTransfer(k)===St?(te!==Hn||j!==Tn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",k)),v}function Je(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=K,this.getTextureUnits=se,this.setTextureUnits=le,this.setTexture2D=me,this.setTexture2DArray=Ee,this.setTexture3D=He,this.setTextureCube=ve,this.rebindTextures=ft,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ue,this.dispose=V}function ev(s,e){function t(n,i=Di){let r,o=ot.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ph)return s.BYTE;if(n===Lh)return s.SHORT;if(n===xr)return s.UNSIGNED_SHORT;if(n===_l)return s.INT;if(n===Zn)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===Jn)return s.HALF_FLOAT;if(n===Dh)return s.ALPHA;if(n===Uh)return s.RGB;if(n===Hn)return s.RGBA;if(n===si)return s.DEPTH_COMPONENT;if(n===di)return s.DEPTH_STENCIL;if(n===Sl)return s.RED;if(n===wl)return s.RED_INTEGER;if(n===Zi)return s.RG;if(n===Tl)return s.RG_INTEGER;if(n===bl)return s.RGBA_INTEGER;if(n===Uo||n===Fo||n===Oo||n===Ho)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Al||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Bl||n===Nl||n===ko||n===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ko)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Hl||n===kl||n===zl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===$l||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===ec||n===zo||n===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new On({vertexShader:tv,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends ri{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new uu,g={},S=t.getContextAttributes(),b=null,_=null,E=[],M=[],y=new re,w=null,P=null,R=new Xt;R.viewport=new _t;let B=new Xt;B.viewport=new _t;let N=[R,B],L=new gl,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let me=E[q];return me===void 0&&(me=new tr,E[q]=me),me.getTargetRaySpace()},this.getControllerGrip=function(q){let me=E[q];return me===void 0&&(me=new tr,E[q]=me),me.getGripSpace()},this.getHand=function(q){let me=E[q];return me===void 0&&(me=new tr,E[q]=me),me.getHandSpace()};function H(q){let me=M.indexOf(q.inputSource);if(me===-1)return;let Ee=E[me];Ee!==void 0&&(Ee.update(q.inputSource,q.frame,c||o),Ee.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",Y);for(let q=0;q<E.length;q++){let me=M[q];me!==null&&(M[q]=null,E[q].disconnect(me))}O=null,V=null,m.reset();for(let q in g)delete g[q];if(e.setRenderTarget(b),f=null,d=null,u=null,i=null,_=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",F),i.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,He=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=S.stencil?di:si,He=S.stencil?ws:Zn);let ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Pn(d.textureWidth,d.textureHeight,{format:Hn,type:Tn,depthTexture:new Ei(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(q){for(let me=0;me<q.removed.length;me++){let Ee=q.removed[me],He=M.indexOf(Ee);He>=0&&(M[He]=null,E[He].disconnect(Ee))}for(let me=0;me<q.added.length;me++){let Ee=q.added[me],He=M.indexOf(Ee);if(He===-1){for(let ze=0;ze<E.length;ze++)if(ze>=M.length){M.push(Ee),He=ze;break}else if(M[ze]===null){M[ze]=Ee,He=ze;break}if(He===-1)break}let ve=E[He];ve&&ve.connect(Ee)}}function G(q,me){me===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(me.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let me=q.near,Ee=q.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),L.near=B.near=R.near=me,L.far=B.far=R.far=Ee,(O!==L.near||V!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,V=L.far),L.layers.mask=q.layers.mask|6,R.layers.mask=L.layers.mask&-5,B.layers.mask=L.layers.mask&-3;let He=q.parent,ve=L.cameras;G(L,He);for(let ze=0;ze<ve.length;ze++)G(ve[ze],He);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),K(q,L,He)};function K(q,me,Ee){Ee===null?q.matrix.copy(me.matrixWorld):(q.matrix.copy(Ee.matrixWorld),q.matrix.invert(),q.matrix.multiply(me.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(me.projectionMatrix),q.projectionMatrixInverse.copy(me.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ps*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(q){return g[q]};let se=null;function le(q,me){if(h=me.getViewerPose(c||o),p=me,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let He=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,He=!0);for(let Ve=0;Ve<Ee.length;Ve++){let rt=Ee[Ve],gt=null;if(f!==null)gt=f.getViewport(rt);else{let fe=u.getViewSubImage(d,rt);gt=fe.viewport,Ve===0&&(e.setRenderTargetTextures(_,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(_))}let ee=N[Ve];ee===void 0&&(ee=new Xt,ee.layers.enable(Ve),ee.viewport=new _t,N[Ve]=ee),ee.matrix.fromArray(rt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(rt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(gt.x,gt.y,gt.width,gt.height),Ve===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),He===!0&&L.cameras.push(ee)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ve=u.getDepthInformation(Ee[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,i.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<Ee.length;Ve++){let rt=Ee[Ve].camera;if(rt){let gt=g[rt];gt||(gt=new ho,g[rt]=gt);let ee=u.getCameraImage(rt);gt.sourceTexture=ee}}}}for(let Ee=0;Ee<E.length;Ee++){let He=M[Ee],ve=E[Ee];He!==null&&ve!==void 0&&ve.update(He,me,c||o)}se&&se(q,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}let Be=new Bp;Be.setAnimationLoop(le),this.setAnimationLoop=function(q){se=q},this.dispose=function(){}}},iv=new et,Vp=new je;Vp.set(-1,0,0,0,1,0,0,0,1);function sv(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,S,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,S,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),b=S.envMap,_=S.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function rv(s,e,t,n){let i={},r={};function o(S,b){let _=b.program;n.uniformBlockBinding(S,_,i[S.id])}function a(S,b){let _=i[S.id];_===void 0&&(p(S),_=l(S),i[S.id]=_,S.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(S,E);let M=e.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let b=s.createBuffer(),_=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(S){let b=i[S.id],_=S.uniforms,E=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,y=_.length;M<y;M++){let w=_[M];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)h(w[P],M,P,E);else h(w,M,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,b,_,E){if(d(S,b,_,E)===!0){let M=S.__offset,y=S.value;if(Array.isArray(y)){let w=0;for(let P=0;P<y.length;P++){let R=y[P],B=x(R,!0);u(R,S.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,S.__data)}}function u(S,b,_){typeof S=="number"||typeof S=="boolean"?b[_]=S:S.isMatrix3?(b[_]=S.elements[0],b[_+1]=S.elements[1],b[_+2]=S.elements[2],b[_+3]=0,b[_+4]=S.elements[3],b[_+5]=S.elements[4],b[_+6]=S.elements[5],b[_+7]=0,b[_+8]=S.elements[6],b[_+9]=S.elements[7],b[_+10]=S.elements[8],b[_+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-_),_):S.toArray(b,_)}function d(S,b,_,E){let M=S.value,y=b+"_"+_;if(Array.isArray(M)){E[y]===void 0&&(E[y]=[]);let w=E[y],P=!1;for(let R=0;R<M.length;R++)f(M[R],w,R)===!0&&(P=!0);return P}return f(M,E,y)}function f(S,b,_){if(b[_]===void 0)return typeof S=="number"||typeof S=="boolean"?b[_]=S:ArrayBuffer.isView(S)?b[_]=S.slice():b[_]=S.clone(),!0;{let E=b[_];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return b[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function p(S){let b=S.uniforms,_=0,E=16;for(let y=0,w=b.length;y<w;y++){let P=Array.isArray(b[y])?b[y]:[b[y]];for(let R=0,B=P.length;R<B;R++){let N=P[R],L=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(b[y])||Array.isArray(N.value),V=_;for(let F=0,Y=L.length;F<Y;F++){let G=L[F],K=x(G,O),se=_%E,le=se%K.boundary,Be=se+le;_+=le,Be!==0&&E-Be<K.storage&&(_+=E-Be),F===0&&(V=_),_+=K.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((_-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let M=_%E;return M>0&&(_+=E-M),S.__size=_,S.__cache={},this}function x(S,b){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(S){let b=S.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:o,update:a,dispose:g}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function av(){return fi===null&&(fi=new or(ov,16,16,Zi,Jn),fi.name="DFG_LUT",fi.minFilter=qt,fi.magFilter=qt,fi.wrapS=nn,fi.wrapT=nn,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var cc=class{constructor(e={}){let{canvas:t=Qf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([bl,Tl,wl]),g=new Set([Tn,Zn,xr,ws,Ml,vl]),S=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,y=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,N=null,L=null,O=null,V=null;this._outputColorSpace=xt;let H=0,F=0,Y=null,G=-1,K=null,se=new _t,le=new _t,Be=null,q=new Fe(0),me=0,Ee=t.width,He=t.height,ve=1,ze=null,Lt=null,Ve=new _t(0,0,Ee,He),rt=new _t(0,0,Ee,He),gt=!1,ee=new Wi,fe=new ja,he=!1,Ae=!1,_e=new et,Qe=new C,Oe=new _t,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Mt(){return Y===null?ve:1}let U=n;function zt(T,D){return t.getContext(T,D)}let ct,bt,ue,Ot,We,Je,A,v,k,te,j,de,ge,J,$,pe,Re,I,Z,ne,ae,Me,Se;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",we,!1),U===null){let D="webgl2";if(U=zt(D,T),U===null)throw zt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(T){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Xe("WebGLRenderer: "+T.message),T}function Ye(){ct=new x_(U),ct.init(),ae=new ev(U,ct),bt=new a_(U,ct,e,ae),ue=new jM(U,ct),bt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),L=U.createFramebuffer(),O=U.createFramebuffer(),V=U.createFramebuffer(),Ot=new v_(U),We=new OM,Je=new QM(U,ct,ue,We,bt,ae,Ot),A=new y_(R),v=new Mg(U),Me=new r_(U,v),k=new __(U,v,Ot,Me),te=new w_(U,k,v,Me,Ot),I=new S_(U,bt,Je),$=new l_(We),j=new FM(R,A,ct,bt,Me,$),de=new sv(R,We),ge=new kM,J=new qM(ct),Re=new s_(R,A,ue,te,p,l),pe=new $M(R,te,bt),Se=new rv(U,Ot,bt,ue),Z=new o_(U,ct,Ot),ne=new M_(U,ct,Ot),Ot.programs=j.programs,R.capabilities=bt,R.extensions=ct,R.properties=We,R.renderLists=ge,R.shadowMap=pe,R.state=ue,R.info=Ot}x!==Tn&&(P=new b_(x,t.width,t.height,a,i,r));let ie=new du(R,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(T){T===void 0||T===ve||(ve=T,this.setSize(Ee,He,!1))},this.getSize=function(T){return T.set(Ee,He)},this.setSize=function(T,D,X=!0){if(ie.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=T,He=D,t.width=Math.floor(T*ve),t.height=Math.floor(D*ve),X===!0&&(t.style.width=T+"px",t.style.height=D+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(Ee*ve,He*ve).floor()},this.setDrawingBufferSize=function(T,D,X){Ee=T,He=D,ve=X,t.width=Math.floor(T*X),t.height=Math.floor(D*X),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(x===Tn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(Ve)},this.setViewport=function(T,D,X,z){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,D,X,z),ue.viewport(se.copy(Ve).multiplyScalar(Mt()).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,D,X,z){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,D,X,z),ue.scissor(le.copy(rt).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(T){ue.setScissorTest(gt=T)},this.setOpaqueSort=function(T){ze=T},this.setTransparentSort=function(T){Lt=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,X=!0){let z=0;if(T){let W=!1;if(Y!==null){let ye=Y.texture.format;W=m.has(ye)}if(W){let ye=Y.texture.type,Ce=g.has(ye),xe=Re.getClearColor(),be=Re.getClearAlpha(),ke=xe.r,Ke=xe.g,pt=xe.b;Ce?(S[0]=ke,S[1]=Ke,S[2]=pt,S[3]=be,U.clearBufferuiv(U.COLOR,0,S)):(b[0]=ke,b[1]=Ke,b[2]=pt,b[3]=be,U.clearBufferiv(U.COLOR,0,b))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",we,!1),P!==null&&P.dispose(),Re.dispose(),ge.dispose(),J.dispose(),Je.dispose(),We.dispose(),A.dispose(),te.dispose(),k.dispose(),Me.dispose(),Se.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",cd),ie.removeEventListener("sessionend",hd),ns.stop()};function tt(T){T.preventDefault(),$r("WebGLRenderer: Context Lost."),B=!0}function De(){$r("WebGLRenderer: Context Restored."),B=!1;let T=Ot.autoReset,D=pe.enabled,X=pe.autoUpdate,z=pe.needsUpdate,W=pe.type;Ye(),Ot.autoReset=T,pe.enabled=D,pe.autoUpdate=X,pe.needsUpdate=z,pe.type=W}function we(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let D=T.target;D.removeEventListener("dispose",nt),Gt(D)}function Gt(T){zn(T),We.remove(T)}function zn(T){let D=We.get(T).programs;D!==void 0&&(D.forEach(function(X){j.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,X,z,W,ye){D===null&&(D=lt);let Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,xe=z0(T,D,X,z,W);ue.setMaterial(z,Ce);let be=X.index,ke=1;if(z.wireframe===!0){if(be=k.getWireframeAttribute(X),be===void 0)return;ke=2}let Ke=X.drawRange,pt=X.attributes.position,Ne=Ke.start*ke,ht=(Ke.start+Ke.count)*ke;ye!==null&&(Ne=Math.max(Ne,ye.start*ke),ht=Math.min(ht,(ye.start+ye.count)*ke)),be!==null?(Ne=Math.max(Ne,0),ht=Math.min(ht,be.count)):pt!=null&&(Ne=Math.max(Ne,0),ht=Math.min(ht,pt.count));let Ht=ht-Ne;if(Ht<0||Ht===1/0)return;Me.setup(W,z,xe,X,be);let It,Et=Z;if(be!==null&&(It=v.get(be),Et=ne,Et.setIndex(It)),W.isMesh)z.wireframe===!0?(ue.setLineWidth(z.wireframeLinewidth*Mt()),Et.setMode(U.LINES)):Et.setMode(U.TRIANGLES);else if(W.isLine){let rn=z.linewidth;rn===void 0&&(rn=1),ue.setLineWidth(rn*Mt()),W.isLineSegments?Et.setMode(U.LINES):W.isLineLoop?Et.setMode(U.LINE_LOOP):Et.setMode(U.LINE_STRIP)}else W.isPoints?Et.setMode(U.POINTS):W.isSprite&&Et.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let rn=W._multiDrawStarts,Ie=W._multiDrawCounts,fn=W._multiDrawCount,vt=be?v.get(be).bytesPerElement:1,is=We.get(z).currentProgram.getUniforms();for(let on=0;on<fn;on++)is.setValue(U,"_gl_DrawID",on),Et.render(rn[on]/vt,Ie[on])}else if(W.isInstancedMesh)Et.renderInstances(Ne,Ht,W.count);else if(X.isInstancedBufferGeometry){let rn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ie=Math.min(X.instanceCount,rn);Et.renderInstances(Ne,Ht,Ie)}else Et.render(Ne,Ht)};function ld(T,D,X,z){N!==null&&T.isNodeMaterial&&N.setObject(z,T),he===!0&&$.setState(T,X,!1),T.transparent===!0&&T.side===Tt&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Pr(T,D,z),T.side=ci,T.needsUpdate=!0,Pr(T,D,z),T.side=Tt):Pr(T,D,z)}this.compile=function(T,D,X=null){X===null&&(X=T),N!==null&&N.renderStart(T,D,X),M=J.get(X),M.init(D),w.push(M),X.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),T!==X&&T.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Ae=this.localClippingEnabled,he=$.init(this.clippingPlanes,Ae),he===!0&&$.setGlobalState(this.clippingPlanes,D),N!==null&&pe.render(M.state.shadowsArray,X,D);let z=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let xe=ye[Ce];ld(xe,X,D,W),z.add(xe)}else ld(ye,X,D,W),z.add(ye)}),M=w.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(T,D,X=null){let z=this.compile(T,D,X);return new Promise(W=>{function ye(){if(z.forEach(function(Ce){let be=We.get(Ce).currentProgram;(be===void 0||be.isReady())&&z.delete(Ce)}),z.size===0){W(T);return}setTimeout(ye,10)}ct.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Tc=null;function H0(T){Tc&&Tc(T)}function cd(){ns.stop()}function hd(){ns.start()}let ns=new Bp;ns.setAnimationLoop(H0),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(T){Tc=T,ie.setAnimationLoop(T),T===null?ns.stop():ns.start()},ie.addEventListener("sessionstart",cd),ie.addEventListener("sessionend",hd),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;N!==null&&N.renderStart(T,D);let X=ie.enabled===!0&&ie.isPresenting===!0,z=P!==null&&(Y===null||X)&&P.begin(R,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(D),D=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,D,Y),M=J.get(T,w.length),M.init(D),M.state.textureUnits=Je.getTextureUnits(),w.push(M),_e.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?fe.setFromArrayCamera(D):ee.setFromProjectionMatrix(_e,Dn,D.reversedDepth),Ae=this.localClippingEnabled,he=$.init(this.clippingPlanes,Ae),E=ge.get(T,y.length),E.init(),y.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();Ce!==null&&bc(Ce,D,-1/0,R.sortObjects)}bc(T,D,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(ze,Lt),ft=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ft&&Re.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),he===!0&&$.beginShadows();let W=M.state.shadowsArray;if(pe.render(W,T,D),he===!0&&$.endShadows(),(z&&P.hasRenderPass())===!1){let Ce=E.opaque,xe=E.transmissive;if(M.setupLights(),D.isArrayCamera){let be=D.cameras;if(xe.length>0)for(let ke=0,Ke=be.length;ke<Ke;ke++){let pt=be[ke];dd(Ce,xe,T,pt)}ft&&Re.render(T);for(let ke=0,Ke=be.length;ke<Ke;ke++){let pt=be[ke];ud(E,T,pt,pt.viewport)}}else xe.length>0&&dd(Ce,xe,T,D),ft&&Re.render(T),ud(E,T,D)}Y!==null&&F===0&&(Je.updateMultisampleRenderTarget(Y),Je.updateRenderTargetMipmap(Y)),z&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,D),Me.resetDefaultState(),G=-1,K=null,w.pop(),w.length>0?(M=w[w.length-1],Je.setTextureUnits(M.state.textureUnits),he===!0&&$.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,N!==null&&N.renderEnd()};function bc(T,D,X,z){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ce=D.isArrayCamera?fe:ee;if(!T.frustumCulled||T.intersectsFrustum(Ce)){z&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let xe=te.update(T),be=T.material;be.visible&&E.push(T,xe,be,X,Oe.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let Ce=D.isArrayCamera?fe:ee;if(!T.frustumCulled||T.intersectsFrustum(Ce)){let xe=te.update(T),be=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Oe.copy(xe.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(be)){let ke=xe.groups;for(let Ke=0,pt=ke.length;Ke<pt;Ke++){let Ne=ke[Ke],ht=be[Ne.materialIndex];ht&&ht.visible&&E.push(T,xe,ht,X,Oe.z,Ne,D)}}else be.visible&&E.push(T,xe,be,X,Oe.z,null,D)}}}let ye=T.children;for(let Ce=0,xe=ye.length;Ce<xe;Ce++)bc(ye[Ce],D,X,z)}function ud(T,D,X,z){let{opaque:W,transmissive:ye,transparent:Ce}=T;M.setupLightsView(X),he===!0&&$.setGlobalState(R.clippingPlanes,X),z&&ue.viewport(se.copy(z)),W.length>0&&ea(W,D,X),ye.length>0&&ea(ye,D,X),Ce.length>0&&ea(Ce,D,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function dd(T,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Ne=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new Pn(1,1,{generateMipmaps:!0,type:Ne?Jn:Tn,minFilter:ui,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let ye=M.state.transmissionRenderTarget[z.id],Ce=z.viewport||se;ye.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),be=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(q),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),ft&&Re.render(X);let Ke=R.toneMapping;R.toneMapping=hi;let pt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),he===!0&&$.setGlobalState(R.clippingPlanes,z),ea(T,X,z),Je.updateMultisampleRenderTarget(ye),Je.updateRenderTargetMipmap(ye),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ht=0,Ht=D.length;ht<Ht;ht++){let It=D[ht],{object:Et,geometry:rn,material:Ie,group:fn}=It;if(Ie.side===Tt&&Et.layers.test(z.layers)){let vt=Ie.side;Ie.side=sn,Ie.needsUpdate=!0,fd(Et,X,z,rn,Ie,fn),Ie.side=vt,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&(Je.updateMultisampleRenderTarget(ye),Je.updateRenderTargetMipmap(ye))}R.setRenderTarget(xe,be,ke),R.setClearColor(q,me),pt!==void 0&&(z.viewport=pt),R.toneMapping=Ke}function ea(T,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){let Ce=T[W],{object:xe,geometry:be,group:ke}=Ce,Ke=Ce.material;Ke.allowOverride===!0&&z!==null&&(Ke=z),xe.layers.test(X.layers)&&fd(xe,D,X,be,Ke,ke)}}function fd(T,D,X,z,W,ye){N!==null&&W.isNodeMaterial&&N.setObject(T,W),T.onBeforeRender(R,D,X,z,W,ye),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,D,X,z,T,ye),W.transparent===!0&&W.side===Tt&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,R.renderBufferDirect(X,D,z,W,T,ye),W.side=ci,W.needsUpdate=!0,R.renderBufferDirect(X,D,z,W,T,ye),W.side=Tt):R.renderBufferDirect(X,D,z,W,T,ye),T.onAfterRender(R,D,X,z,W,ye)}function pd(T){let D=0;for(let X of T)X.texture!==null&&D++;return D}function Pr(T,D,X){D.isScene!==!0&&(D=lt);let z=We.get(T),W=M.state.lights,ye=M.state.shadowsArray,Ce=W.state.version,xe=j.getParameters(T,W.state,ye,D,X,M.state.lightProbeGridArray),be=j.getProgramCacheKey(xe),ke=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=A.get(T.envMap||z.environment,Ke),z.envMapRotation=z.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",nt),ke=new Map,z.programs=ke,z.programVariants=new Map);let pt=ke.get(be);if(pt!==void 0){if(z.currentProgram===pt&&z.lightsStateVersion===Ce)return gd(T,xe),pt}else xe.uniforms=j.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,X,xe),T.onBeforeCompile(xe,R),pt=j.acquireProgram(xe,be),ke.set(be,pt),z.uniforms=xe.uniforms;let Ne=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=$.uniform),gd(T,xe),z.needsLights=V0(T),z.lightsStateVersion=Ce,z.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),z.numLightProbeGrids=pd(M.state.lightProbeGridArray),z.currentProgram=pt,z.uniformsList=null,pt}function k0(T,D,X,z,W){let ye=We.get(T),Ce=ye.currentProgram.id+","+z+","+W,xe=ye.programVariants.get(Ce);return xe===void 0?(xe=Pr(T,D,X),ye.programVariants.set(Ce,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=z,ye.toneMapping=W),xe}function md(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=Mr.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function gd(T,D){let X=We.get(T);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function z0(T,D,X,z,W){D.isScene!==!0&&(D=lt),Je.resetTextureUnits();let ye=D.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,xe=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ot.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ke=A.get(z.envMap||Ce,be),Ke=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,Ht=!!X.morphAttributes.color,It=hi;z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(It=R.toneMapping);let Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rn=Et!==void 0?Et.length:0,Ie=We.get(z),fn=M.state.lights;if(he===!0&&(Ae===!0||T!==K)){let Bt=T===K&&z.id===G;$.setState(z,T,Bt)}let vt=!1,is=!1;z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==fn.state.version||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==ke||z.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==$.numPlanes||Ie.numIntersection!==$.numIntersection)||Ie.vertexAlphas!==Ke||Ie.vertexTangents!==pt||Ie.morphTargets!==Ne||Ie.morphNormals!==ht||Ie.morphColors!==Ht||Ie.morphTargetsCount!==rn||Ie.numLightProbeGrids!==pd(M.state.lightProbeGridArray)?vt=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==It)&&(is=!0):(vt=!0,Ie.__version=z.version);let on=Ie.currentProgram;(vt===!0||is===!0)&&(on=is===!0?k0(z,D,W,xe,It):Pr(z,D,W),N&&z.isNodeMaterial&&N.onUpdateProgram(z,on,Ie));let ta=!1,Fi=!1,ss=!1,yt=on.getUniforms(),Qt=Ie.uniforms;if(ue.useProgram(on.program)&&(ta=!0,Fi=!0,ss=!0),z.id!==G&&(G=z.id,Fi=!0),ta||K!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(U,"projectionMatrix",T.projectionMatrix),yt.setValue(U,"viewMatrix",T.matrixWorldInverse);let Wt=yt.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,Qe.setFromMatrixPosition(T.matrixWorld)),bt.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&yt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Fi=!0,ss=!0)}if(Ie.needsLights&&(fn.state.sunShadowMap.length>0&&yt.setValue(U,"sunShadowMap",fn.state.sunShadowMap,Je),fn.state.directionalShadowMap.length>0&&yt.setValue(U,"directionalShadowMap",fn.state.directionalShadowMap,Je),fn.state.spotShadowMap.length>0&&yt.setValue(U,"spotShadowMap",fn.state.spotShadowMap,Je),fn.state.pointShadowMap.length>0&&yt.setValue(U,"pointShadowMap",fn.state.pointShadowMap,Je)),W.isSkinnedMesh){yt.setOptional(U,W,"bindMatrix"),yt.setOptional(U,W,"bindMatrixInverse");let Bt=W.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),yt.setValue(U,"boneTexture",Bt.boneTexture,Je))}W.isBatchedMesh&&(yt.setOptional(U,W,"batchingTexture"),yt.setValue(U,"batchingTexture",W._matricesTexture,Je),yt.setOptional(U,W,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",W._indirectTexture,Je),yt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",W._colorsTexture,Je));let Gn=X.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&I.update(W,X,on),(Fi||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,yt.setValue(U,"receiveShadow",W.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Qt.envMapIntensity.value=D.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=av()),Fi){if(yt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&G0(Qt,ss),ye&&z.fog===!0&&de.refreshFogUniforms(Qt,ye),de.refreshMaterialUniforms(Qt,z,ve,He,M.state.transmissionRenderTarget[T.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Bt=_,Wt=0;for(let ei of M.state.lightProbeGridArray)ei.texture!==null&&(Bt.textures[Wt]=ei.texture,Bt.min[Wt]=ei.boundingBox.min,Bt.max[Wt]=ei.boundingBox.max,Bt.resolution[Wt]=ei.resolution,Bt.intensity[Wt]=ei.intensity,Wt++);for(let ei in Bt)Bt[ei].length=Wt;Qt.probesSH.value=Bt.textures,Qt.probesMin.value=Bt.min,Qt.probesMax.value=Bt.max,Qt.probesResolution.value=Bt.resolution,Qt.probesIntensity.value=Bt.intensity}Mr.upload(U,md(Ie),Qt,Je)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Mr.upload(U,md(Ie),Qt,Je),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&yt.setValue(U,"center",W.center),yt.setValue(U,"modelViewMatrix",W.modelViewMatrix),yt.setValue(U,"normalMatrix",W.normalMatrix),yt.setValue(U,"modelMatrix",W.matrixWorld),z.uniformsGroups!==void 0){let Bt=z.uniformsGroups;for(let Wt=0,ei=Bt.length;Wt<ei;Wt++){let xd=Bt[Wt];Se.update(xd,on),Se.bind(xd,on)}}return on}function G0(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function V0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,D,X){let z=We.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=D,We.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let X=We.get(T);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,X=0){Y=T,H=D,F=X;let z=null,W=!1,ye=!1;if(T){let xe=We.get(T);if(xe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,xe.__webglFramebuffer),se.copy(T.viewport),le.copy(T.scissor),Be=T.scissorTest,ue.viewport(se),ue.scissor(le),ue.setScissorTest(Be),G=-1;return}else if(xe.__webglFramebuffer===void 0)Je.setupRenderTarget(T);else if(xe.__hasExternalTextures)Je.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ke=T.depthTexture;if(xe.__boundDepthTexture!==Ke){if(Ke!==null&&We.has(Ke)&&(T.width!==Ke.image.width||T.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(T)}}let be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ye=!0);let ke=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[D])?z=ke[D][X]:z=ke[D],W=!0):T.samples>0&&Je.useMultisampledRTT(T)===!1?z=We.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?z=ke[X]:z=ke,se.copy(T.viewport),le.copy(T.scissor),Be=T.scissorTest}else se.copy(Ve).multiplyScalar(ve).round(),le.copy(rt).multiplyScalar(ve).round(),Be=gt;if(X!==0&&(z=L),ue.bindFramebuffer(U.FRAMEBUFFER,z)&&ue.drawBuffers(T,z),ue.viewport(se),ue.scissor(le),ue.setScissorTest(Be),W){let xe=We.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,xe.__webglTexture,X)}else if(ye){let xe=D;for(let be=0;be<T.textures.length;be++){let ke=We.get(T.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,ke.__webglTexture,X,xe)}}else if(T!==null&&X!==0){let xe=We.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,X)}G=-1};function yd(T){let D=We.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=bt.textureFormatReadable(T.format),D.__typeReadable=bt.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,X,z,W,ye,Ce,xe=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce]),Array.isArray(be)&&(be=be[0]),be){let ke=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,be);try{let Ke=T.textures[xe],pt=Ke.format,Ne=Ke.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let ht=yd(Ke);if(ht.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-z&&X>=0&&X<=T.height-W&&U.readPixels(D,X,z,W,ae.convert(pt),ae.convert(Ne),ye)}finally{ue.bindFramebuffer(U.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,D,X,z,W,ye,Ce,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce]),Array.isArray(be)&&(be=be[0]),be)if(D>=0&&D<=T.width-z&&X>=0&&X<=T.height-W){let ke=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,be);let Ke=T.textures[xe],pt=Ke.format,Ne=Ke.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let ht=yd(Ke);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.bufferData(U.PIXEL_PACK_BUFFER,ye.byteLength,U.STREAM_READ),U.readPixels(D,X,z,W,ae.convert(pt),ae.convert(Ne),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(U.READ_FRAMEBUFFER,ke);let It=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await tp(U,It,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ye),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ht),U.deleteSync(It),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,X=0){let z=Math.pow(2,-X),W=Math.floor(T.image.width*z),ye=Math.floor(T.image.height*z),Ce=D!==null?D.x:0,xe=D!==null?D.y:0;Je.setTexture2D(T,0),ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ce,xe,W,ye),ue.unbindTexture()},this.copyTextureToTexture=function(T,D,X=null,z=null,W=0,ye=0){let Ce,xe,be,ke,Ke,pt,Ne,ht,Ht,It=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(X!==null)Ce=X.max.x-X.min.x,xe=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,ke=X.min.x,Ke=X.min.y,pt=X.isBox3?X.min.z:0;else{let yt=Math.pow(2,-W);Ce=Math.floor(T.width*yt),xe=Math.floor(T.height*yt),T.isDataArrayTexture?be=It.depth:T.isData3DTexture?be=Math.floor(It.depth*yt):be=1,ke=0,Ke=0,pt=0}z!==null?(Ne=z.x,ht=z.y,Ht=z.z):(Ne=0,ht=0,Ht=0);let Et=ae.convert(D.format),rn=ae.convert(D.type),Ie;D.isData3DTexture?(Je.setTexture3D(D,0),Ie=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Je.setTexture2DArray(D,0),Ie=U.TEXTURE_2D_ARRAY):(Je.setTexture2D(D,0),Ie=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let fn=ue.getParameter(U.UNPACK_ROW_LENGTH),vt=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),is=ue.getParameter(U.UNPACK_SKIP_PIXELS),on=ue.getParameter(U.UNPACK_SKIP_ROWS),ta=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,It.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,pt);let Fi=T.isDataArrayTexture||T.isData3DTexture,ss=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let yt=We.get(T),Qt=We.get(D),Gn=We.get(yt.__renderTarget),Bt=We.get(Qt.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Wt=0;Wt<be;Wt++)Fi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(T).__webglTexture,W,pt+Wt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(D).__webglTexture,ye,Ht+Wt)),U.blitFramebuffer(ke,Ke,ke+Ce,Ke+xe,Ne,ht,Ne+Ce,ht+xe,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||We.has(T)){let yt=We.get(T),Qt=We.get(D);ue.bindFramebuffer(U.READ_FRAMEBUFFER,O),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Gn=0;Gn<be;Gn++)Fi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,W,pt+Gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,W),ss?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,ye,Ht+Gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,ye),W!==0?U.blitFramebuffer(ke,Ke,ke+Ce,Ke+xe,Ne,ht,Ne+Ce,ht+xe,U.COLOR_BUFFER_BIT,U.NEAREST):ss?U.copyTexSubImage3D(Ie,ye,Ne,ht,Ht+Gn,ke,Ke,Ce,xe):U.copyTexSubImage2D(Ie,ye,Ne,ht,ke,Ke,Ce,xe);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ss?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ie,ye,Ne,ht,Ht,Ce,xe,be,Et,rn,It.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,ye,Ne,ht,Ht,It.width,It.height,be,Et,It.data):U.texSubImage3D(Ie,ye,Ne,ht,Ht,Ce,xe,be,Et,rn,It):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ye,Ne,ht,Ce,xe,Et,rn,It.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ye,Ne,ht,It.width,It.height,Et,It.data):U.texSubImage2D(U.TEXTURE_2D,ye,Ne,ht,Ce,xe,Et,rn,It);ue.pixelStorei(U.UNPACK_ROW_LENGTH,fn),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,is),ue.pixelStorei(U.UNPACK_SKIP_ROWS,on),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,ta),ye===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ie),ue.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&Je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Je.setTextureCube(T,0):T.isData3DTexture?Je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Je.setTexture2DArray(T,0):Je.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){H=0,F=0,Y=null,ue.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var lv=new Float64Array(1),A1=new Int32Array(lv.buffer);function fu(s,e){if(e===Fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===_r||e===Go){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===_r)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Wp(s){let e=new Map,t=new Map,n=s.clone();return Xp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Xp(s.children[n],e.children[n],t)}var fc=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new pc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new pc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Bi.extractUrlBase(e);o=Bi.resolveURL(c,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new dr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Jp){try{o[at.KHR_BINARY_GLTF]=new Du(e)}catch(u){i&&i(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Gu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new xu;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new Uu(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new Fu;break;case at.KHR_MESH_QUANTIZATION:o[u]=new Ou;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function cv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ut(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yu=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Yi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Co(h),c.distance=u;break;case"spot":c=new Ro(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},xu=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ge}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},_u=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(r,r)}return Promise.all(i)}},vu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Su=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Tu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,xt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},bu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Eu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],gn),Promise.all(i)}},Au=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,xt)),Promise.all(i)}},Cu=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Iu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Pu=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Lu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Bu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},pc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Nu=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new et,m=new C,g=new In,S=new C(1,1,1),b=new so(p.geometry,p.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,E),l.SCALE&&S.fromBufferAttribute(l.SCALE,E),b.setMatrixAt(E,x.compose(m,g,S));let _=null;for(let E in l)if(E==="_COLOR_0"){let M=l[E];b.instanceColor=new bi(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(_===null){let y=b.geometry;_=new wt,_.name=y.name;for(let w in y.attributes)_.setAttribute(w,y.attributes[w]);for(let w in y.morphAttributes)_.morphAttributes[w]=y.morphAttributes[w];y.index!==null&&_.setIndex(y.index),_.morphTargetsRelative=y.morphTargetsRelative;for(let w of y.groups)_.addGroup(w.start,w.count,w.materialIndex);y.boundingBox!==null&&(_.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(_.boundingSphere=y.boundingSphere.clone()),_.drawRange.start=y.drawRange.start,_.drawRange.count=y.drawRange.count,_.userData=Object.assign({},y.userData),b.geometry=_}let M=l[E];_.setAttribute(E,new bi(M.array,M.itemSize,M.normalized))}Dt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Jp="glTF",Yo=12,qp={JSON:1313821514,BIN:5130562},Du=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Yo,r=new DataView(e,Yo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===qp.JSON){let c=new Uint8Array(e,Yo+o,a);this.content=n.decode(c)}else if(l===qp.BIN){let c=Yo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=ku[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ku[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Tr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(f)},a,c,gn,d)})})}},Fu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ou=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},mc=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,S=1-m,b=g-d+u;for(let _=0;_!==a;_++){let E=o[x+_+a],M=o[x+_+l]*h,y=o[p+_+a],w=o[p+_]*h;r[_]=S*E+b*M+m*y+g*w}return r}},hv=new In,Hu=class extends mc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return hv.fromArray(r).normalize().toArray(r),r}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yp={9728:Pt,9729:qt,9984:yr,9985:xl,9986:Do,9987:ui},Kp={33071:nn,33648:Js,10497:mn},pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uv={CUBICSPLINE:void 0,LINEAR:fs,STEP:ds},mu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),s.DefaultMaterial}function bs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function pv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mv(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gu(t.attributes):e=s.indices+":"+gu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+gu(s.targets[n]);return e}function gu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function zu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yv=new et,Gu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new bo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Po(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return bs(r,a,i),mi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=pu[i.type],a=Tr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Rt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=pu[i.type],c=Tr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==u){let g=Math.floor(d/f),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,b=t.cache.get(S);b||(x=new c(a,g*f,i.count*f/h),b=new ms(x,f/h),t.cache.add(S,b)),m=new Vi(b,l,d%f/h,p)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new Rt(x,l,p);if(i.sparse!==void 0){let g=pu.SCALAR,S=Tr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,E=new S(o[1],b,i.sparse.count*g),M=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new Rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,w=E.length;y<w;y++){let P=E[y];if(m.setX(P,M[y*l]),l>=2&&m.setY(P,M[y*l+1]),l>=3&&m.setZ(P,M[y*l+2]),l>=4&&m.setW(P,M[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Yp[d.magFilter]||qt,h.minFilter=Yp[d.minFilter]||ui,h.wrapS=Kp[d.wrapS]||mn,h.wrapT=Kp[d.wrapT]||mn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==qt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Yt(m);g.needsUpdate=!0,f(g)}),t.load(Bi.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),mi(d,o),d.userData.mimeType=o.mimeType||gv(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new lr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ar,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],gn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tt);let h=r.alphaMode||mu.OPAQUE;if(h===mu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===mu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ge&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ge&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ge){let u=r.emissiveFactor;a.emissive=new Fe().setRGB(u[0],u[1],u[2],gn)}return r.emissiveTexture!==void 0&&o!==Ge&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,xt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&bs(i,u,r),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Zp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=mv(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Zp(new wt,c,t),c.mode===kn.TRIANGLE_STRIP?d=d.then(f=>fu(f,Go)):c.mode===kn.TRIANGLE_FAN&&(d=d.then(f=>fu(f,_r))),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?dv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=o[f],g,S=c[f];if(m.mode===kn.TRIANGLES||m.mode===kn.TRIANGLE_STRIP||m.mode===kn.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");b&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&_?new no(x,S):new Q(x,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===kn.LINES)g=new ro(x,S);else if(m.mode===kn.LINE_STRIP)g=new ys(x,S);else if(m.mode===kn.LINE_LOOP)g=new oo(x,S);else if(m.mode===kn.POINTS)g=new ao(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&pv(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),mi(g,r),m.extensions&&bs(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&bs(i,u[0],r),u[0];let d=new $e;r.extensions&&bs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(sc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new _s(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new et;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new io(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,S=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",S)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let b=0,_=d.length;b<_;b++){let E=d[b],M=f[b],y=p[b],w=x[b],P=m[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,M,y,w,P);if(R)for(let B=0;B<R.length;B++)g.push(R[B])}let S=new To(r,void 0,g);return mi(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yv)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new rr:c.length>1?h=new $e:c.length===1?h=c[0]:h=new Dt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),mi(h,r),r.extensions&&bs(n,h,r),r.matrix!==void 0){let u=new et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new $e;n.name&&(r.name=i.createUniqueName(n.name)),mi(r,n),n.extensions&&bs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Wp(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof yn||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ji[r.path]===Ji.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Ji[r.path]){case Ji.weights:h=Ii;break;case Ji.rotation:h=Pi;break;case Ji.translation:case Ji.scale:h=Xi;break;default:n.itemSize===1?h=Ii:h=Xi;break}let u=i.interpolation!==void 0?uv[i.interpolation]:fs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Ji[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Pi?Hu:mc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xv(s,e,t){let n=e.attributes,i=new cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let h=zu(Tr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=zu(Tr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Mn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Zp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=ku[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ot.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),mi(s,e),xv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?fv(s,e.targets,t):s})}function gc(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function $p(){let t=document.createElement("canvas");t.width=1024,t.height=1024;let n=t.getContext("2d"),i=gc(7777);n.fillStyle="#1b1f2a",n.fillRect(0,0,1024,1024);let r=h=>(h+8.9)/17.8*1024;n.fillStyle="#252a38",n.fillRect(0,0,r(-7.4),1024),n.fillRect(r(7.4),0,1024-r(7.4),1024);let o=24;for(let h=0;h<1024;h+=64){let u=h/64%2===0;n.fillStyle=u?"#e52436":"#edf2fa",n.fillRect(r(-7.65),h,o,64),n.fillRect(r(7.35),h,o,64)}let a=[-5.55,-1.85,1.85,5.55];for(let h of a){for(let f of[-.74,.74]){let p=r(h+f),x=n.createLinearGradient(p-30,0,p+30,0);x.addColorStop(0,"rgba(6,8,14,0)"),x.addColorStop(.5,"rgba(5,7,12,0.52)"),x.addColorStop(1,"rgba(6,8,14,0)"),n.fillStyle=x,n.fillRect(p-30,0,60,1024)}let u=r(h),d=n.createLinearGradient(u-26,0,u+26,0);d.addColorStop(0,"rgba(90,120,170,0)"),d.addColorStop(.5,"rgba(115,145,200,0.12)"),d.addColorStop(1,"rgba(90,120,170,0)"),n.fillStyle=d,n.fillRect(u-26,0,52,1024)}for(let h=0;h<32e3;h++){let u=i()*1024,d=i()*1024,f=16+Math.floor(i()*44);n.fillStyle=`rgba(${f},${f+3},${f+10},0.22)`;let p=1+i()*1.9;n.fillRect(u,d,p,p)}for(let h=0;h<160;h++){let u=r(-7.2+i()*14.4),d=i()*1024,f=60+i()*160;n.fillStyle="rgba(140,180,255,0.065)",n.fillRect(u,d,2+i()*3,f)}n.fillStyle="#00e5ff",n.fillRect(r(-7.32)-4,0,8,1024),n.fillStyle="#f2f6ff",n.fillRect(r(7.32)-4,0,8,1024);let l=(h,u,d)=>{n.fillStyle=u;for(let f=0;f<2;f++){let p=f*512+42;n.fillRect(r(h)-d/2,p,d,1024/4-16)}};l(-3.7,"#eef4ff",8),l(0,"#ffd452",9),l(3.7,"#eef4ff",8);for(let h of[-7.32,-3.7,0,3.7,7.32])n.fillStyle=h===0?"#ffcf40":"#70f2ff",n.beginPath(),n.arc(r(h),1024*.25,4.5,0,Math.PI*2),n.arc(r(h),1024*.75,4.5,0,Math.PI*2),n.fill();let c=new kt(t);return c.wrapS=nn,c.wrapT=mn,c.colorSpace=xt,c.anisotropy=8,c}function jp(){let t=document.createElement("canvas");t.width=512,t.height=512;let n=t.getContext("2d"),i=gc(4040);n.fillStyle="#000000",n.fillRect(0,0,512,512);let r=n.createLinearGradient(0,0,512*.34,0);r.addColorStop(0,"rgba(0, 225, 255, 0.42)"),r.addColorStop(.35,"rgba(0, 180, 255, 0.16)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=r,n.fillRect(0,0,512*.34,512);let o=n.createLinearGradient(512,0,512*.66,0);o.addColorStop(0,"rgba(255, 45, 165, 0.42)"),o.addColorStop(.35,"rgba(255, 45, 165, 0.16)"),o.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=o,n.fillRect(512*.66,0,512*.34,512);let a=["rgba(0,240,255,0.22)","rgba(255,45,170,0.18)","rgba(255,205,115,0.20)","rgba(130,170,255,0.18)"];for(let c=0;c<90;c++){let h=36+i()*440,u=i()*512,d=4+i()*14,f=45+i()*140,p=a[Math.floor(i()*a.length)],x=n.createLinearGradient(h,u,h,u+f);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,p),x.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=x,n.fillRect(h,u,d,f)}let l=new kt(t);return l.wrapS=nn,l.wrapT=mn,l.colorSpace=xt,l}function Qp(){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d"),i=gc(99);n.fillStyle="#707070",n.fillRect(0,0,256,256);for(let o=0;o<420;o++){let a=i()*256,l=i()*256,c=5+i()*18,h=i()>.42;n.fillStyle=h?"rgba(18,18,18,0.28)":"rgba(190,190,190,0.12)",n.beginPath(),n.ellipse(a,l,c*.55,c*1.6,0,0,Math.PI*2),n.fill()}let r=new kt(t);return r.wrapS=nn,r.wrapT=mn,r}function e0(){let s=document.createElement("canvas");s.width=512,s.height=128;let e=s.getContext("2d");e.fillStyle="#2d3342",e.fillRect(0,0,512,128),e.strokeStyle="rgba(0,0,0,0.38)",e.lineWidth=4;for(let i=0;i<512;i+=128)e.beginPath(),e.moveTo(i,0),e.lineTo(i,128),e.stroke();e.save(),e.beginPath(),e.rect(0,18,512,24),e.clip(),e.fillStyle="#151924",e.fillRect(0,18,512,24),e.fillStyle="#ffc42e";for(let i=-64;i<576;i+=48)e.beginPath(),e.moveTo(i,42),e.lineTo(i+22,18),e.lineTo(i+40,18),e.lineTo(i+18,42),e.closePath(),e.fill();e.restore();let t=e.createLinearGradient(0,76,0,128);t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,0.65)"),e.fillStyle=t,e.fillRect(0,76,512,52);let n=new kt(s);return n.wrapS=mn,n.wrapT=nn,n.colorSpace=xt,n}function t0(){let s=document.createElement("canvas");s.width=256,s.height=512;let e=s.getContext("2d"),t=e.createLinearGradient(0,512,0,0);t.addColorStop(0,"#071c36"),t.addColorStop(.6,"#0a3a68"),t.addColorStop(1,"#00c8ff"),e.fillStyle=t,e.fillRect(0,0,256,512),e.fillStyle="#00f2ff",e.fillRect(0,0,16,512),e.fillRect(240,0,16,512),e.strokeStyle="#ffffff",e.shadowColor="#00f0ff",e.shadowBlur=18,e.lineWidth=18,e.lineCap="round",e.lineJoin="round";for(let i=440;i>=90;i-=95)e.beginPath(),e.moveTo(46,i),e.lineTo(128,i-52),e.lineTo(210,i),e.stroke();let n=new kt(s);return n.colorSpace=xt,n}function n0(s=0,e=.65){let i=document.createElement("canvas");i.width=256,i.height=512;let r=i.getContext("2d"),o=gc(4200+s*173),a=["#0c1226","#131630","#18142e","#0e192b"];r.fillStyle=a[s%a.length],r.fillRect(0,0,256,512),r.fillStyle="rgba(130, 180, 255, 0.06)";for(let b=0;b<256;b+=24)r.fillRect(b,0,3,512);let l=s%2===0?8:6,c=28,h=5,u=4,d=256/l,f=512/c,p=[["#ffebb5","#88d8ff","#ff92d8","#74fff0"],["#ffd484","#5cb4ff","#ff5cb8","#eef8ff"],["#7ef0ff","#ffaa54","#c8f4ff","#a888ff"]],x=p[s%p.length];for(let b=1;b<c-1;b++){if(b%9===0){r.fillStyle="rgba(0,0,0,0.52)",r.fillRect(0,b*f,256,f);continue}let _=o()>.22;for(let E=0;E<l;E++)_&&o()<e?(r.fillStyle=x[Math.floor(o()*x.length)],r.globalAlpha=.55+o()*.45,r.fillRect(E*d+h,b*f+u,d-h*2,f-u*2)):(r.fillStyle="rgba(6,8,16,0.88)",r.globalAlpha=1,r.fillRect(E*d+h,b*f+u,d-h*2,f-u*2))}r.globalAlpha=1;let m=["#00f0ff","#ff2ba6","#ffb800","#6d7cff"],g=m[s%m.length];r.fillStyle=g,r.fillRect(0,4,256,7),r.fillRect(0,0,5,512),r.fillRect(251,0,5,512);let S=new kt(i);return S.colorSpace=xt,S.anisotropy=4,S}function i0(s,e,t="#009e60"){let n=document.createElement("canvas");n.width=1024,n.height=256;let i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,1024,256),i.strokeStyle="#ffffff",i.lineWidth=12,i.strokeRect(10,10,1004,236),i.fillStyle="#094a96",i.fillRect(36,52,138,152),i.strokeStyle="#ffffff",i.lineWidth=6,i.strokeRect(36,52,138,152),i.fillStyle="#ffffff",i.font="bold 54px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("A9",105,112),i.font="bold 24px system-ui, sans-serif",i.fillText("APEX",105,166),i.textAlign="left",i.font="900 76px system-ui, sans-serif",i.fillStyle="#ffffff",i.fillText(s,206,108),i.font="600 36px system-ui, sans-serif",i.fillStyle="#d9f7e8",i.fillText(e,208,178),i.fillStyle="#ffe159";for(let o=0;o<2;o++){let a=870+o*76;i.beginPath(),i.moveTo(a,194),i.lineTo(a-22,150),i.lineTo(a-8,150),i.lineTo(a-8,72),i.lineTo(a+8,72),i.lineTo(a+8,150),i.lineTo(a+22,150),i.closePath(),i.fill()}let r=new kt(n);return r.colorSpace=xt,r}function s0(s=0){let e=[{bg:"#09041f",border:"#00f0ff",main:"APEX 9",sub:"SHOCKWAVE SERIES",c1:"#00f0ff",c2:"#ff2ba6"},{bg:"#1e0414",border:"#ff2b8a",main:"TOKYO",sub:"MIDNIGHT LEGENDS",c1:"#ff3696",c2:"#ffe16b"},{bg:"#051524",border:"#ff9500",main:"HYPER",sub:"400+ KM/H CLUB",c1:"#ffa51c",c2:"#ffffff"},{bg:"#0d0924",border:"#8c5bff",main:"NITRO-X",sub:"DOUBLE TAP BOOST",c1:"#6bf2ff",c2:"#b28bff"}],t=e[s%e.length],n=document.createElement("canvas");n.width=512,n.height=192;let i=n.getContext("2d");i.fillStyle=t.bg,i.fillRect(0,0,512,192),i.fillStyle="rgba(255,255,255,0.06)";for(let o=-100;o<620;o+=60)i.beginPath(),i.moveTo(o,192),i.lineTo(o+26,0),i.lineTo(o+42,0),i.lineTo(o+16,192),i.closePath(),i.fill();i.strokeStyle=t.border,i.lineWidth=10,i.strokeRect(8,8,496,176),i.textAlign="center",i.textBaseline="middle",i.shadowColor=t.c1,i.shadowBlur=22,i.fillStyle=t.c1,i.font="italic 900 84px system-ui, sans-serif",i.fillText(t.main,256,82),i.shadowColor=t.c2,i.shadowBlur=12,i.fillStyle=t.c2,i.font="700 30px system-ui, sans-serif",i.fillText(t.sub,256,146);let r=new kt(n);return r.colorSpace=xt,r}function $i(s="#ffffff",e="rgba(255,255,255,0.45)"){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);r.addColorStop(0,s),r.addColorStop(.28,e),r.addColorStop(.65,"rgba(255,255,255,0.08)"),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let o=new kt(n);return o.colorSpace=xt,o}function r0(){let t=document.createElement("canvas");t.width=128,t.height=256;let n=t.getContext("2d");n.clearRect(0,0,128,256);let i=n.createRadialGradient(128/2,256/2,8,128/2,256/2,256*.48);return i.addColorStop(0,"rgba(0,0,0,0.90)"),i.addColorStop(.55,"rgba(0,0,0,0.62)"),i.addColorStop(.84,"rgba(0,0,0,0.22)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.beginPath(),n.roundRect(8,12,112,232,34),n.fill(),new kt(t)}function o0(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=512/2,i=512/2,r=t.createRadialGradient(n,i,10,n,i,512/2);r.addColorStop(0,"#222a40"),r.addColorStop(.55,"#121726"),r.addColorStop(.82,"#0a0e19"),r.addColorStop(1,"#05070f"),t.fillStyle=r,t.fillRect(0,0,512,512),t.strokeStyle="rgba(130, 175, 255, 0.08)",t.lineWidth=1.5;for(let a=0;a<512;a+=32)t.beginPath(),t.moveTo(a,0),t.lineTo(a,512),t.stroke(),t.beginPath(),t.moveTo(0,a),t.lineTo(512,a),t.stroke();t.strokeStyle="rgba(0,240,255,0.28)",t.lineWidth=3,t.beginPath(),t.arc(n,i,152,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(255,48,162,0.24)",t.lineWidth=2,t.beginPath(),t.arc(n,i,192,0,Math.PI*2),t.stroke();let o=new kt(e);return o.colorSpace=xt,o}function a0(s,e){let i=document.createElement("canvas");i.width=512,i.height=256;let r=i.getContext("2d"),o=r.createLinearGradient(0,0,0,256);o.addColorStop(0,e.envTop),o.addColorStop(.44,e.envMid),o.addColorStop(.49,"#ffffff"),o.addColorStop(.53,e.neonA||"#00f0ff"),o.addColorStop(.62,e.envMid),o.addColorStop(1,e.envBottom),r.fillStyle=o,r.fillRect(0,0,512,256);let a=[{x:25,y:22,rw:145,rh:18,col:"#ffffff"},{x:195,y:18,rw:170,rh:20,col:"#fff1e0"},{x:385,y:26,rw:110,rh:16,col:"#d4f3ff"},{x:15,y:88,rw:110,rh:14,col:e.neonA||"#00f0ff"},{x:245,y:94,rw:130,rh:16,col:e.neonB||"#ff2ba6"},{x:410,y:84,rw:90,rh:14,col:"#ffbe4d"}];for(let u of a)r.fillStyle=u.col,r.shadowColor=u.col,r.shadowBlur=18,r.fillRect(u.x,u.y,u.rw,u.rh);r.shadowBlur=0;let l=new kt(i);l.mapping=Ss,l.colorSpace=xt;let c=new vr(s);c.compileEquirectangularShader();let h=c.fromEquirectangular(l);return l.dispose(),c.dispose(),h.texture}function l0(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#12151b",t.fillRect(0,0,128,128),t.strokeStyle="#252a34",t.lineWidth=4;for(let i=0;i<128;i+=16)t.beginPath(),t.moveTo(0,i),t.lineTo(128*.45,i+8),t.moveTo(128,i),t.lineTo(128*.55,i+8),t.stroke();let n=new kt(e);return n.wrapS=mn,n.wrapT=mn,n.colorSpace=xt,n}var yc=null,tn=null,dn=null,h0=null,Vu=null,u0=null,d0=null,f0=null;function ji(){if(yc)return;yc=r0(),tn=$i("#ffffff","rgba(215,240,255,0.68)"),dn=$i("#ff2436","rgba(255,16,38,0.60)"),h0=$i("#ffb020","rgba(255,140,0,0.52)"),Vu=$i("#8cf5ff","rgba(0,188,255,0.70)"),u0=$i("#ff92ff","rgba(220,25,255,0.75)"),d0=l0();let s=document.createElement("canvas");s.width=256,s.height=512;let e=s.getContext("2d");e.clearRect(0,0,256,512),e.save(),e.translate(128,256),e.scale(1,2);let t=e.createRadialGradient(0,0,22,0,0,118);t.addColorStop(0,"rgba(255,255,255,0.92)"),t.addColorStop(.42,"rgba(255,255,255,0.52)"),t.addColorStop(.75,"rgba(255,255,255,0.14)"),t.addColorStop(1,"rgba(255,255,255,0.0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,120,0,Math.PI*2),e.fill(),e.restore(),f0=new kt(s)}function Wu(){return ji(),{white:tn,red:dn,amber:h0,blue:Vu,purple:u0,shadow:yc}}function _v(s,e,t,n,i){let r=i*i,o=r*i;return .5*(2*e+(-s+t)*i+(2*s-5*e+4*t-n)*r+(-s+3*e-3*t+n)*o)}function Mv(s,e=3){if(e<=1||s.length<3)return s;let t=["z","wBot","yBot","wLow","yLow","wMid","yMid","wBelt","yBelt","wTop","yTop","yCrown"],n=s.map(o=>({z:o.z,wBot:o.wBot,yBot:o.yBot,wLow:o.wLow??o.wBot+(o.wMid-o.wBot)*.65,yLow:o.yLow??o.yBot+(o.yMid-o.yBot)*.44,wMid:o.wMid,yMid:o.yMid,wBelt:o.wBelt,yBelt:o.yBelt,wTop:o.wTop??o.wBelt*.8,yTop:o.yTop??o.yBelt+.03,yCrown:o.yCrown??(o.yTop??o.yBelt+.03)+.025})),i=[],r=n.length;for(let o=0;o<r-1;o++){let a=n[Math.max(0,o-1)],l=n[o],c=n[o+1],h=n[Math.min(r-1,o+2)];for(let u=0;u<e;u++){let d=u/e,f={};for(let p of t)f[p]=_v(a[p],l[p],c[p],h[p],d);i.push(f)}}return i.push(n[r-1]),i}function jt(s,e,t=3,n=!0){let i=Mv(s,t);if(n&&i.length>=2){let _=i[0],E=(_.yBot+_.yCrown)*.5;i.unshift({z:_.z-.065,wBot:_.wBot*.72,yBot:_.yBot+.04,wLow:_.wLow*.76,yLow:_.yLow+.02,wMid:_.wMid*.78,yMid:_.yMid,wBelt:_.wBelt*.74,yBelt:_.yBelt-.02,wTop:_.wTop*.68,yTop:_.yTop-.03,yCrown:Math.max(E,_.yCrown-.04)});let M=i[i.length-1],y=(M.yBot+M.yCrown)*.5;i.push({z:M.z+.055,wBot:M.wBot*.78,yBot:M.yBot+.03,wLow:M.wLow*.82,yLow:M.yLow+.015,wMid:M.wMid*.84,yMid:M.yMid,wBelt:M.wBelt*.8,yBelt:M.yBelt-.015,wTop:M.wTop*.74,yTop:M.yTop-.02,yCrown:Math.max(y,M.yCrown-.03)})}let r=_=>{let E=[[0,_.yBot],[_.wBot*.55,_.yBot],[_.wBot,_.yBot+.012],[_.wLow,_.yLow],[_.wMid,_.yMid],[(_.wMid+_.wBelt)*.515,(_.yMid+_.yBelt)*.52],[_.wBelt,_.yBelt],[_.wTop,_.yTop],[_.wTop*.48,(_.yTop+_.yCrown)*.505],[0,_.yCrown]],M=E.slice();for(let y=E.length-2;y>=1;y--)M.push([-E[y][0],E[y][1]]);return M},o=18,a=[],l=[],c=[],h=i[0].z,u=i[i.length-1].z,d=Math.max(.001,u-h);for(let _=0;_<i.length;_++){let E=i[_],M=r(E),y=(E.z-h)/d;for(let w=0;w<o;w++)a.push(M[w][0],M[w][1],E.z),l.push(w/o,y)}for(let _=0;_<i.length-1;_++){let E=_*o,M=(_+1)*o;for(let y=0;y<o;y++){let w=(y+1)%o,P=E+y,R=M+y,B=M+w,N=E+w;c.push(P,B,R),c.push(P,N,B)}}let f=i[0],p=a.length/3;a.push(0,(f.yBot+f.yCrown)*.5,f.z-.01),l.push(.5,0);for(let _=0;_<o;_++)c.push(p,(_+1)%o,_);let x=i.length-1,m=i[x],g=x*o,S=a.length/3;a.push(0,(m.yBot+m.yCrown)*.5,m.z+.01),l.push(.5,1);for(let _=0;_<o;_++)c.push(S,g+_,g+(_+1)%o);let b=new wt;return b.setAttribute("position",new ut(a,3)),b.setAttribute("uv",new ut(l,2)),b.setIndex(c),b.computeVertexNormals(),new Q(b,e)}function oe(s,e,t,n,i=0,r=0,o=0,a=0,l=0,c=0){let h=new Q(new Ct(s,e,t),n);return h.position.set(i,r,o),h.rotation.set(a,l,c),h}function _n(s,e,t,n,i){let r=new C(...e),o=new C(...t),a=new C().subVectors(o,r),l=a.length();if(l<.01)return;let c=new dt(n*.55,n*.62,l,8),h=new Q(c,i);h.position.copy(r).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new C(0,1,0),a.normalize()),s.add(h)}function Qi(s,e,t,n,i){let r=t>0?1:-1;_n(s,[t-r*.14,n-.05,i-.02],[t-r*.02,n,i+.02],.036,e.carbon);let o=new Q(new Ri(.082,12,8),e.paint);o.scale.set(1.35,.56,.92),o.position.set(t,n,i+.02),o.rotation.y=-r*.22,s.add(o)}function br(s,e,t,n,i,r,o,a,l=[],c=.17){let h=new Q(new dt(.024,.024,e,10),o);h.rotation.z=Math.PI/2,h.scale.set(1,1,t/.048),h.position.set(0,n,i),h.rotation.x=r,s.add(h);for(let[u,d,f]of l)_n(s,[u,d,f],[u,n,i-t*.1],.048,o);if(c>0){let u=new Ct(.024,c,t*1.25);for(let d of[-1,1]){let f=new Q(u,a);f.position.set(d*(e*.505),n-.01,i+.01),f.rotation.x=r*.7,s.add(f)}}}function p0(s){switch(s){case"gold":return new qe({color:"#d8aa45",metalness:.92,roughness:.2});case"black":return new qe({color:"#272c36",metalness:.74,roughness:.26});case"white":return new qe({color:"#eef2f7",metalness:.24,roughness:.24});case"chrome":return new qe({color:"#e8f0f8",metalness:.98,roughness:.06});default:return new qe({color:"#cbd6e4",metalness:.92,roughness:.16})}}function vv(s,e,t){let n=rs.find(E=>E.hex.toLowerCase()===(e||"").toLowerCase()),i=new Zt({color:e||"#ff5500",metalness:n?n.metalness:.72,roughness:n?n.roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.75}),r=new Zt({color:"#141926",metalness:.8,roughness:.18,clearcoat:.95,clearcoatRoughness:.08,envMapIntensity:1.65}),o=new qe({color:"#191d26",metalness:.48,roughness:.34}),a=new qe({color:"#0e1118",metalness:.35,roughness:.48}),l=new Zt({color:"#081224",metalness:.92,roughness:.05,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.1}),c=new qe({color:"#07090d",metalness:.35,roughness:.78}),h=new qe({color:"#d4deec",metalness:.96,roughness:.14}),u=new qe({color:"#7395ff",metalness:.95,roughness:.14}),d=new Ge({color:"#f6fcff"}),f=new Ge({color:"#e6faff"}),p=new Ge({color:"#ff1b2d"}),x=new Ge({color:"#ffab12"}),m=new Ge({color:"#eef5ff"}),g=p0(t),S=new qe({color:s.caliperColor||"#ff5500",metalness:.62,roughness:.24}),b=new qe({color:"#dd1622",metalness:.52,roughness:.3}),_=new qe({color:"#f2f5fa",metalness:.35,roughness:.22});return{paint:i,secondaryPaint:r,carbon:o,trim:a,glass:l,grille:c,metal:h,titanium:u,headlight:d,drl:f,taillight:p,amber:x,reverse:m,rim:g,caliper:S,engineRed:b,stripe:_}}function Sv(s,e,t,n,i=10,r){ji();let o=new $e,a=new $e;o.add(a);let l=t?1:-1,c=new qe({color:"#16191f",map:d0,roughness:.76,metalness:.08,side:Tt}),h=new dt(s,s,e,24,1,!0);h.rotateZ(Math.PI/2),a.add(new Q(h,c));let u=new So(s*.72,s,24);u.rotateY(Math.PI/2);let d=new Q(u,c);d.position.x=l*(e*.495);let f=new Q(u,c);f.position.x=-l*(e*.495),a.add(d,f);let p=new dt(s*.71,s*.71,e*.85,20,1,!0);p.rotateZ(Math.PI/2),a.add(new Q(p,new Ge({color:"#080a0f",side:Tt})));let x=new Ai(s*.71,20);x.rotateY(l>0?Math.PI/2:-Math.PI/2);let m=new Q(x,new Ge({color:"#0a0d13",side:Tt}));m.position.x=l*(e*.05),a.add(m);let g=new vn(s*.71,.032,8,24);g.rotateY(Math.PI/2);let S=new Q(g,n.rim);S.position.x=l*(e*.48),a.add(S),r.push(S);let b=new dt(s*.56,s*.56,.035,20);b.rotateZ(Math.PI/2);let _=new Q(b,n.metal);_.position.x=l*(e*.25),a.add(_);let E=s*.68,M=new Ct(.032,E,i>=8?.03:.048);for(let B=0;B<i;B++){let N=B/i*Math.PI*2,L=new Q(M,n.rim);L.position.set(l*(e*.44),Math.cos(N)*E*.48,Math.sin(N)*E*.48),L.rotation.x=N,a.add(L),r.push(L)}let y=new dt(s*.17,s*.19,.06,12);y.rotateZ(Math.PI/2);let w=new Q(y,n.rim);w.position.x=l*(e*.46),a.add(w),r.push(w);let P=new Q(new dt(s*.08,s*.08,.08,6).rotateZ(Math.PI/2),n.caliper);P.position.x=l*(e*.47),a.add(P);let R=oe(.08,s*.36,s*.21,n.caliper,l*(e*.32),s*.14,-s*.32);return o.add(R),{steerPivot:o,spinGroup:a}}function es(s,e,t,n,i,r){let o=new Ge({color:"#040509",side:Tt}),a=new dt(i*1.12,i*1.12,.34,16);a.rotateZ(Math.PI/2);let l=new vn(i*1.1,.038,8,20,Math.PI*1.06);l.rotateY(Math.PI/2);for(let c of[t,n])for(let h of[-1,1]){let u=new Q(l,r);u.position.set(h*(e+.11),i*1,c),u.rotation.x=-.04,s.add(u);let d=new Q(a,o);d.position.set(h*(e-.12),i*1.01,c),s.add(d)}}function Ft(s,e,t,n,i,r,o,a,l=.85){let c=new Fn({map:e,color:t,transparent:!0,opacity:l,blending:hn,depthWrite:!1}),h=new Kn(c);return h.position.set(n,i,r),h.scale.set(o,a,1),s.add(h),h}function ts(s,e,t,n){let i=new Ge({map:n,color:"#dcf2ff",transparent:!0,opacity:.26,blending:hn,depthWrite:!1}),r=new Kt(1.9,10.5);r.rotateX(-Math.PI/2);for(let o of[-1,1]){let a=new Q(r,i);a.position.set(o*e*.7,.035,t-5.2),s.add(a)}}function Ui(s,e){ji();let t=[],n=new oi(.115,1.55,10,1,!0);n.rotateX(Math.PI/2);let i=new oi(.062,1.02,8,1,!0);i.rotateX(Math.PI/2);let r=new Ge({color:"#19baff",transparent:!0,opacity:.88,blending:hn,depthWrite:!1,side:Tt}),o=new Ge({color:"#eefcff",transparent:!0,opacity:.96,blending:hn,depthWrite:!1,side:Tt});for(let[a,l,c,h=1]of e){let u=new $e;u.position.set(a,l,c);let d=new Q(n,r);d.position.z=.74*h,d.scale.set(h,h,h);let f=new Q(i,o);f.position.z=.48*h,f.scale.set(h,h,h);let p=Ft(u,Vu,"#39d2ff",0,0,.16,.85*h,.85*h,.92);u.add(d,f),u.visible=!1,s.add(u),t.push({group:u,outer:d,inner:f,glow:p,outerMat:r,innerMat:o})}return t}function m0(s,e,t,n){ji();let i=new Ge({map:f0,color:n||"#00f0ff",transparent:!0,opacity:n?.65:0,blending:hn,depthWrite:!1}),r=new Q(new Kt(e*2,t*1.52),i);return r.rotation.x=-Math.PI/2,r.position.y=.025,r.visible=!!n,s.add(r),r}function Xu(s,e,t){ji();let n=new Ge({map:yc,transparent:!0,opacity:.92,depthWrite:!1}),i=new Q(new Kt(e*1.24,t*1.18),n);return i.rotation.x=-Math.PI/2,i.position.y=.015,s.add(i),i}function c0(s,e){let t=new $e,n=s.width/2,i=-1.38,r=1.36,o=[{z:-2.36,wBot:.72,yBot:.14,wMid:.9,yMid:.38,wBelt:.84,yBelt:.48,wTop:.64,yTop:.51,yCrown:.49},{z:-1.92,wBot:.86,yBot:.14,wMid:1.02,yMid:.48,wBelt:.95,yBelt:.64,wTop:.74,yTop:.66,yCrown:.62},{z:-1.38,wBot:.84,yBot:.19,wMid:1.06,yMid:.6,wBelt:.99,yBelt:.75,wTop:.78,yTop:.77,yCrown:.73},{z:-.76,wBot:.89,yBot:.14,wMid:1,yMid:.56,wBelt:.95,yBelt:.77,wTop:.79,yTop:.79,yCrown:.77},{z:-.05,wBot:.89,yBot:.14,wMid:1,yMid:.58,wBelt:.96,yBelt:.8,wTop:.81,yTop:.81,yCrown:.8},{z:.64,wBot:.91,yBot:.14,wMid:1.06,yMid:.64,wBelt:1.02,yBelt:.85,wTop:.83,yTop:.86,yCrown:.85},{z:1.36,wBot:.86,yBot:.19,wMid:1.08,yMid:.68,wBelt:1.02,yBelt:.89,wTop:.8,yTop:.91,yCrown:.89},{z:2.08,wBot:.84,yBot:.18,wMid:1.02,yMid:.62,wBelt:.96,yBelt:.86,wTop:.79,yTop:.88,yCrown:.86},{z:2.36,wBot:.78,yBot:.22,wMid:.96,yMid:.58,wBelt:.91,yBelt:.82,wTop:.74,yTop:.84,yCrown:.82}];t.add(jt(o,e.paint,3,!0));let a=[{z:-.98,wBot:.74,yBot:.74,wMid:.69,yMid:.77,wBelt:.64,yBelt:.79,wTop:.54,yTop:.8,yCrown:.81},{z:-.22,wBot:.81,yBot:.77,wMid:.72,yMid:.95,wBelt:.63,yBelt:1.06,wTop:.53,yTop:1.11,yCrown:1.14},{z:.46,wBot:.81,yBot:.81,wMid:.71,yMid:.98,wBelt:.62,yBelt:1.06,wTop:.52,yTop:1.1,yCrown:1.13},{z:1.12,wBot:.72,yBot:.86,wMid:.64,yMid:.91,wBelt:.56,yBelt:.94,wTop:.45,yTop:.95,yCrown:.95}];t.add(jt(a,e.glass,3,!1));let l=new Q(new dt(.5,.54,.68,12),e.carbon);l.rotation.x=Math.PI/2,l.scale.set(1.02,1,.14),l.position.set(0,1.1,.12),t.add(l);for(let u of[-1,1])_n(t,[u*.74,.75,-.92],[u*.53,1.11,-.22],.045,e.carbon),_n(t,[u*.53,1.1,.45],[u*.73,.87,1.08],.072,e.paint),Qi(t,e,u*1.05,.81,-.52),t.add(oe(.16,.055,1.92,e.carbon,u*.97,.145,.02)),t.add(oe(.09,.3,.66,e.grille,u*1.01,.59,.6,0,u*-.06,0));t.add(oe(.86,.04,.98,e.trim,0,.9,1.32,.04,0,0));for(let u=0;u<4;u++)t.add(oe(.76,.022,.09,e.carbon,0,.942-u*.011,.98+u*.22,.18,0,0));t.add(oe(.16,.028,.68,e.engineRed,-.2,.915,1.32,.04,0,0)),t.add(oe(.16,.028,.68,e.engineRed,.2,.915,1.32,.04,0,0)),t.add(oe(1.88,.04,.32,e.carbon,0,.135,-2.32)),t.add(oe(.56,.16,.07,e.grille,-.5,.28,-2.41,.04,.12,0)),t.add(oe(.56,.16,.07,e.grille,.5,.28,-2.41,.04,-.12,0));for(let u of[-1,1]){let d=u*.68,f=-2.02;t.add(oe(.28,.024,.34,e.trim,d,.605,f,-.3,u*.14,0)),t.add(oe(.2,.02,.042,e.drl,d,.618,f-.09,-.3,u*.16,0)),t.add(oe(.13,.02,.038,e.drl,d+u*.07,.63,f+.02,-.3,u*-.4,0)),t.add(oe(.13,.02,.038,e.drl,d+u*.06,.612,f+.06,-.3,u*.58,0)),Ft(t,tn,"#eaf8ff",d,.58,-2.34,.85,.42,.8)}t.add(oe(1.74,.24,.06,e.grille,0,.68,2.38));for(let u of[-1,1]){let d=u*.6;t.add(oe(.26,.032,.04,e.taillight,d,.71,2.415)),t.add(oe(.12,.028,.04,e.taillight,d+u*-.11,.745,2.415,0,0,u*.52)),t.add(oe(.12,.028,.04,e.taillight,d+u*-.11,.675,2.415,0,0,u*-.52)),Ft(t,dn,"#ff2030",d,.71,2.45,.9,.38,.9)}t.add(oe(1.52,.19,.14,e.carbon,0,.28,2.36));for(let u of[-.6,-.3,0,.3,.6])t.add(oe(.03,.18,.18,e.trim,u,.26,2.38,.14,0,0));let c=new dt(.052,.052,.14,6);c.rotateX(Math.PI/2);for(let u of[-.14,0,.14]){let d=new Q(c,e.metal);d.position.set(u,.49,2.4),t.add(d)}br(t,1.92,.28,1.08,2.22,.09,e.carbon,e.paint,[[-.46,.87,2.08],[0,.88,2.12],[.46,.87,2.08]],.18),es(t,n-.14,i,r,s.wheelRadius,e.trim),ts(t,n,-2.38,tn);let h=Ui(t,[[-.14,.49,2.46,.92],[0,.49,2.47,1.05],[.14,.49,2.46,.92]]);return{mesh:t,zF:i,zR:r,trackHalf:n-.14,exhaustFlames:h,spokeCount:10,tailPos:[[-.6,.71,2.42],[.6,.71,2.42]]}}function wv(s,e){let t=new $e,n=s.width/2,i=-1.35,r=1.36,o=[{z:-2.28,wBot:.76,yBot:.16,wMid:.94,yMid:.44,wBelt:.88,yBelt:.62,wTop:.7,yTop:.65,yCrown:.66},{z:-1.8,wBot:.86,yBot:.16,wMid:1.02,yMid:.56,wBelt:.96,yBelt:.76,wTop:.76,yTop:.79,yCrown:.79},{z:-1.28,wBot:.84,yBot:.22,wMid:1.05,yMid:.64,wBelt:.99,yBelt:.82,wTop:.8,yTop:.84,yCrown:.84},{z:-.58,wBot:.88,yBot:.15,wMid:.99,yMid:.6,wBelt:.96,yBelt:.84,wTop:.8,yTop:.86,yCrown:.86},{z:.18,wBot:.88,yBot:.15,wMid:1,yMid:.62,wBelt:.97,yBelt:.86,wTop:.81,yTop:.87,yCrown:.87}];t.add(jt(o,e.paint,3,!0));let a=[{z:.08,wBot:.87,yBot:.15,wMid:.99,yMid:.62,wBelt:.96,yBelt:.86,wTop:.8,yTop:.87,yCrown:.87},{z:.72,wBot:.9,yBot:.16,wMid:1.05,yMid:.68,wBelt:1.02,yBelt:.9,wTop:.82,yTop:.92,yCrown:.91},{z:1.36,wBot:.86,yBot:.22,wMid:1.07,yMid:.72,wBelt:1.02,yBelt:.94,wTop:.8,yTop:.95,yCrown:.94},{z:2.02,wBot:.84,yBot:.2,wMid:1.01,yMid:.66,wBelt:.96,yBelt:.91,wTop:.79,yTop:.93,yCrown:.92},{z:2.28,wBot:.78,yBot:.24,wMid:.95,yMid:.62,wBelt:.9,yBelt:.88,wTop:.74,yTop:.9,yCrown:.89}];t.add(jt(a,e.secondaryPaint,3,!0));let l=[{z:-.92,wBot:.74,yBot:.82,wMid:.69,yMid:.85,wBelt:.63,yBelt:.86,wTop:.54,yTop:.87,yCrown:.88},{z:-.14,wBot:.78,yBot:.84,wMid:.71,yMid:1.02,wBelt:.62,yBelt:1.14,wTop:.52,yTop:1.19,yCrown:1.22},{z:.54,wBot:.78,yBot:.88,wMid:.7,yMid:1.04,wBelt:.61,yBelt:1.13,wTop:.51,yTop:1.17,yCrown:1.2},{z:1.26,wBot:.66,yBot:.92,wMid:.58,yMid:.96,wBelt:.5,yBelt:.98,wTop:.4,yTop:.99,yCrown:.99}];t.add(jt(l,e.glass,3,!1));for(let u of[-1,1]){let d=new Bn([new C(u*.5,1.17,-.1),new C(u*.54,1.15,.48),new C(u*.94,.85,.62),new C(u*1.02,.52,.34),new C(u*.97,.22,0),new C(u*.95,.17,-.78)]),f=new Q(new Sn(d,26,.025,8,!1),e.metal);t.add(f),Qi(t,e,u*1.04,.88,-.52)}t.add(oe(.036,.026,1.62,e.metal,0,1.202,.36,-.06,0,0));let c=new Bn([new C(-.2,.22,-2.35),new C(-.26,.44,-2.35),new C(-.18,.56,-2.33),new C(0,.59,-2.32),new C(.18,.56,-2.33),new C(.26,.44,-2.35),new C(.2,.22,-2.35)]);t.add(new Q(new Sn(c,20,.028,8,!1),e.metal)),t.add(oe(.42,.32,.06,e.grille,0,.39,-2.33)),t.add(oe(.08,.06,.02,e.engineRed,0,.53,-2.365)),t.add(oe(1.78,.04,.26,e.carbon,0,.15,-2.24));for(let u of[-1,1]){t.add(oe(.46,.16,.06,e.grille,u*.58,.32,-2.32,0,u*.14,0)),t.add(oe(.4,.09,.07,e.trim,u*.62,.615,-2.3,-.1,u*.14,0));for(let d=0;d<4;d++)t.add(oe(.058,.044,.032,e.drl,u*(.48+d*.088),.62,-2.338,0,u*.14,0));Ft(t,tn,"#eef9ff",u*.62,.61,-2.38,.88,.42,.84)}t.add(oe(1.8,.36,.08,e.grille,0,.64,2.3)),t.add(oe(1.74,.042,.04,e.taillight,0,.77,2.345)),Ft(t,dn,"#ff182a",-.58,.77,2.38,1.05,.34,.9),Ft(t,dn,"#ff182a",0,.77,2.38,1.25,.3,.85),Ft(t,dn,"#ff182a",.58,.77,2.38,1.05,.34,.9);for(let u of[-.42,-.26,.26,.42])t.add(oe(.11,.068,.14,e.metal,u,.34,2.32));br(t,1.62,.24,1.03,2.15,.14,e.carbon,e.carbon,[[-.44,.91,2.08],[.44,.91,2.08]],0),es(t,n-.14,i,r,s.wheelRadius,e.trim),ts(t,n,-2.34,tn);let h=Ui(t,[[-.34,.34,2.4,1.05],[.34,.34,2.4,1.05]]);return{mesh:t,zF:i,zR:r,trackHalf:n-.14,exhaustFlames:h,spokeCount:10,tailPos:[[-.65,.77,2.35],[.65,.77,2.35]]}}function Tv(s,e){let t=new $e,n=s.width/2,i=-1.33,r=1.33,o=[{z:-2.28,wBot:.72,yBot:.15,wMid:.9,yMid:.42,wBelt:.83,yBelt:.55,wTop:.64,yTop:.57,yCrown:.53},{z:-1.8,wBot:.82,yBot:.15,wMid:.99,yMid:.54,wBelt:.92,yBelt:.72,wTop:.72,yTop:.73,yCrown:.67},{z:-1.33,wBot:.8,yBot:.21,wMid:1.03,yMid:.64,wBelt:.96,yBelt:.8,wTop:.76,yTop:.81,yCrown:.76},{z:-.68,wBot:.85,yBot:.14,wMid:.96,yMid:.58,wBelt:.93,yBelt:.8,wTop:.77,yTop:.82,yCrown:.8},{z:-.04,wBot:.86,yBot:.14,wMid:.97,yMid:.6,wBelt:.94,yBelt:.82,wTop:.78,yTop:.84,yCrown:.82},{z:.6,wBot:.88,yBot:.15,wMid:1.03,yMid:.66,wBelt:.99,yBelt:.87,wTop:.8,yTop:.88,yCrown:.87},{z:1.33,wBot:.84,yBot:.21,wMid:1.05,yMid:.7,wBelt:1,yBelt:.92,wTop:.78,yTop:.93,yCrown:.91},{z:1.98,wBot:.82,yBot:.2,wMid:1,yMid:.64,wBelt:.94,yBelt:.89,wTop:.76,yTop:.92,yCrown:.89},{z:2.28,wBot:.76,yBot:.24,wMid:.93,yMid:.6,wBelt:.88,yBelt:.85,wTop:.72,yTop:.89,yCrown:.87}];t.add(jt(o,e.paint,3,!0));let a=[{z:-.92,wBot:.72,yBot:.79,wMid:.66,yMid:.82,wBelt:.61,yBelt:.83,wTop:.52,yTop:.85,yCrown:.86},{z:-.18,wBot:.77,yBot:.81,wMid:.7,yMid:1,wBelt:.62,yBelt:1.11,wTop:.51,yTop:1.17,yCrown:1.2},{z:.48,wBot:.77,yBot:.84,wMid:.69,yMid:1.01,wBelt:.61,yBelt:1.1,wTop:.5,yTop:1.16,yCrown:1.19},{z:.98,wBot:.68,yBot:.89,wMid:.6,yMid:.95,wBelt:.53,yBelt:.99,wTop:.43,yTop:1,yCrown:1}];t.add(jt(a,e.glass,3,!1));let l=new Q(new dt(.48,.52,.64,12),e.paint);l.rotation.x=Math.PI/2,l.scale.set(1.02,1,.14),l.position.set(0,1.17,.14),t.add(l);for(let p of[-.11,.11])t.add(oe(.065,.015,.92,e.stripe,p,.745,-1.42,-.14,0,0)),t.add(oe(.065,.015,.66,e.stripe,p,1.202,.14));for(let p of[-1,1])_n(t,[p*.72,.8,-.88],[p*.51,1.17,-.18],.044,e.paint),_n(t,[p*.5,1.16,.48],[p*.59,.92,1.66],.105,e.paint),Qi(t,e,p*1.01,.84,-.5),t.add(oe(.14,.055,1.84,e.carbon,p*.94,.15,.02)),t.add(oe(.09,.25,.56,e.grille,p*.98,.62,.55,0,p*-.05,0)),t.add(oe(.02,.085,.065,new Ge({color:"#ffd400"}),p*1,.66,-.78));let c=new qe({color:"#0e1d30",metalness:.5,roughness:.1,transparent:!0,opacity:.26});t.add(oe(.76,.028,.94,e.trim,0,.925,1.28,.04,0,0)),t.add(oe(.16,.036,.66,e.engineRed,-.18,.944,1.28,.04,0,0)),t.add(oe(.16,.036,.66,e.engineRed,.18,.944,1.28,.04,0,0)),t.add(oe(.08,.032,.58,e.metal,0,.946,1.28,.04,0,0)),t.add(oe(.74,.015,.92,c,0,.966,1.28,.04,0,0)),t.add(oe(.42,.03,.36,e.grille,0,.675,-1.78,-.24,0,0)),t.add(oe(1.74,.04,.26,e.carbon,0,.145,-2.24)),t.add(oe(1.46,.17,.07,e.grille,0,.3,-2.33));for(let p of[-1,1]){let x=p*.68;t.add(oe(.19,.026,.48,e.trim,x,.7,-1.8,-.26,p*.14,0)),t.add(oe(.09,.02,.4,e.drl,x+p*.02,.715,-1.82,-.26,p*.14,0)),Ft(t,tn,"#fffdf2",x,.62,-2.2,.85,.42,.82)}t.add(oe(1.56,.07,.18,e.paint,0,.92,2.24,-.22,0,0));let h=new vn(.082,.025,8,18),u=new Ai(.056,14);for(let p of[-1,1]){for(let x of[.48,.7]){let m=p*x,g=new Q(h,e.taillight);g.position.set(m,.74,2.34);let S=new Q(u,e.trim);S.position.set(m,.74,2.335),t.add(g,S)}Ft(t,dn,"#ff1825",p*.59,.74,2.39,.9,.44,.92)}t.add(oe(1.5,.21,.14,e.carbon,0,.3,2.31));let d=new dt(.062,.062,.14,16);d.rotateX(Math.PI/2);for(let p of[-.42,.42]){let x=new Q(d,e.metal);x.position.set(p,.5,2.34),t.add(x)}es(t,n-.14,i,r,s.wheelRadius,e.trim),ts(t,n,-2.3,tn);let f=Ui(t,[[-.42,.5,2.4,1.02],[.42,.5,2.4,1.02]]);return{mesh:t,zF:i,zR:r,trackHalf:n-.14,exhaustFlames:f,spokeCount:5,tailPos:[[-.59,.74,2.35],[.59,.74,2.35]]}}function bv(s,e){let t=new $e,n=s.width/2,i=-1.26,r=1.26,o=[{z:-2.26,wBot:.74,yBot:.16,wMid:.9,yMid:.44,wBelt:.84,yBelt:.62,wTop:.66,yTop:.65,yCrown:.62},{z:-1.78,wBot:.82,yBot:.16,wMid:.97,yMid:.56,wBelt:.91,yBelt:.76,wTop:.73,yTop:.78,yCrown:.73},{z:-1.26,wBot:.8,yBot:.22,wMid:1,yMid:.65,wBelt:.94,yBelt:.83,wTop:.76,yTop:.85,yCrown:.81},{z:-.6,wBot:.84,yBot:.15,wMid:.94,yMid:.6,wBelt:.9,yBelt:.84,wTop:.76,yTop:.86,yCrown:.85},{z:.1,wBot:.84,yBot:.15,wMid:.96,yMid:.62,wBelt:.92,yBelt:.86,wTop:.78,yTop:.88,yCrown:.87},{z:.72,wBot:.86,yBot:.16,wMid:1.01,yMid:.67,wBelt:.97,yBelt:.89,wTop:.79,yTop:.91,yCrown:.9},{z:1.26,wBot:.82,yBot:.22,wMid:1.03,yMid:.71,wBelt:.99,yBelt:.92,wTop:.78,yTop:.94,yCrown:.93},{z:1.92,wBot:.8,yBot:.2,wMid:.97,yMid:.64,wBelt:.92,yBelt:.88,wTop:.76,yTop:.9,yCrown:.89},{z:2.26,wBot:.74,yBot:.24,wMid:.89,yMid:.58,wBelt:.84,yBelt:.84,wTop:.7,yTop:.86,yCrown:.85}];t.add(jt(o,e.paint,3,!0));let a=[{z:-.78,wBot:.74,yBot:.84,wMid:.69,yMid:.86,wBelt:.64,yBelt:.87,wTop:.54,yTop:.88,yCrown:.89},{z:-.16,wBot:.77,yBot:.85,wMid:.71,yMid:1.04,wBelt:.62,yBelt:1.18,wTop:.51,yTop:1.24,yCrown:1.27},{z:.52,wBot:.77,yBot:.88,wMid:.69,yMid:1.05,wBelt:.6,yBelt:1.17,wTop:.48,yTop:1.22,yCrown:1.25},{z:1.34,wBot:.72,yBot:.92,wMid:.64,yMid:.99,wBelt:.54,yBelt:1.04,wTop:.43,yTop:1.06,yCrown:1.06},{z:1.96,wBot:.64,yBot:.89,wMid:.56,yMid:.91,wBelt:.48,yBelt:.92,wTop:.38,yTop:.92,yCrown:.92}];t.add(jt(a,e.glass,3,!1));let l=new Q(new dt(.46,.5,.76,12),e.carbon);l.rotation.x=Math.PI/2,l.scale.set(1.02,1,.15),l.position.set(0,1.23,.18),t.add(l);for(let d of[-1,1]){_n(t,[d*.73,.85,-.74],[d*.51,1.24,-.16],.044,e.paint),_n(t,[d*.49,1.22,.5],[d*.68,.93,1.62],.068,e.paint),Qi(t,e,d*.98,.88,-.44),t.add(oe(.14,.055,1.78,e.carbon,d*.93,.155,0));for(let f=0;f<4;f++)t.add(oe(.16,.02,.04,e.grille,d*.78,.84,-1.4+f*.09))}let c=new Ri(.15,16,10);for(let d of[-1,1]){let f=new Q(c,e.headlight);f.scale.set(.88,.52,1.38),f.position.set(d*.68,.72,-1.94),f.rotation.set(-.34,d*.16,0),t.add(f),Ft(t,tn,"#f5fbff",d*.68,.68,-2.14,.88,.48,.84)}t.add(oe(1.78,.042,.28,e.carbon,0,.15,-2.24)),t.add(oe(1.52,.18,.07,e.grille,0,.3,-2.3)),t.add(oe(1.66,.052,.045,e.taillight,0,.75,2.315)),Ft(t,dn,"#ff1828",-.52,.75,2.36,.95,.36,.92),Ft(t,dn,"#ff1828",0,.75,2.36,1.15,.28,.82),Ft(t,dn,"#ff1828",.52,.75,2.36,.95,.36,.92),t.add(oe(1.48,.18,.14,e.carbon,0,.28,2.28));let h=new dt(.058,.058,.16,16);h.rotateX(Math.PI/2);for(let d of[-.11,.11]){let f=new Q(h,e.metal);f.position.set(d,.31,2.34),t.add(f)}br(t,1.94,.32,1.29,2.1,.08,e.carbon,e.paint,[[-.42,.89,1.92],[.42,.89,1.92]],.24),es(t,n-.13,i,r,s.wheelRadius,e.trim),ts(t,n,-2.3,tn);let u=Ui(t,[[-.11,.31,2.4,1],[.11,.31,2.4,1]]);return{mesh:t,zF:i,zR:r,trackHalf:n-.13,exhaustFlames:u,spokeCount:10,tailPos:[[-.62,.75,2.32],[.62,.75,2.32]]}}function Ev(s,e){let t=new $e,n=s.width/2,i=-1.34,r=1.33,o=[{z:-2.28,wBot:.7,yBot:.14,wMid:.88,yMid:.38,wBelt:.82,yBelt:.5,wTop:.62,yTop:.52,yCrown:.49},{z:-1.8,wBot:.82,yBot:.14,wMid:.99,yMid:.52,wBelt:.92,yBelt:.68,wTop:.7,yTop:.7,yCrown:.64},{z:-1.34,wBot:.8,yBot:.2,wMid:1.03,yMid:.62,wBelt:.96,yBelt:.77,wTop:.74,yTop:.78,yCrown:.73},{z:-.66,wBot:.82,yBot:.14,wMid:.9,yMid:.54,wBelt:.88,yBelt:.78,wTop:.74,yTop:.8,yCrown:.79},{z:0,wBot:.82,yBot:.14,wMid:.92,yMid:.56,wBelt:.9,yBelt:.8,wTop:.75,yTop:.82,yCrown:.81},{z:.66,wBot:.86,yBot:.15,wMid:1.02,yMid:.64,wBelt:.99,yBelt:.85,wTop:.78,yTop:.87,yCrown:.85},{z:1.33,wBot:.84,yBot:.2,wMid:1.05,yMid:.68,wBelt:.99,yBelt:.89,wTop:.76,yTop:.91,yCrown:.89},{z:1.98,wBot:.8,yBot:.18,wMid:.97,yMid:.62,wBelt:.91,yBelt:.86,wTop:.72,yTop:.88,yCrown:.86},{z:2.28,wBot:.72,yBot:.24,wMid:.88,yMid:.58,wBelt:.84,yBelt:.83,wTop:.66,yTop:.85,yCrown:.83}];t.add(jt(o,e.paint,3,!0));let a=[{z:-.94,wBot:.7,yBot:.76,wMid:.64,yMid:.79,wBelt:.58,yBelt:.8,wTop:.48,yTop:.82,yCrown:.83},{z:-.2,wBot:.74,yBot:.79,wMid:.68,yMid:.98,wBelt:.58,yBelt:1.08,wTop:.46,yTop:1.13,yCrown:1.16},{z:.46,wBot:.72,yBot:.82,wMid:.64,yMid:.99,wBelt:.54,yBelt:1.07,wTop:.43,yTop:1.12,yCrown:1.14},{z:1.24,wBot:.58,yBot:.88,wMid:.5,yMid:.92,wBelt:.42,yBelt:.95,wTop:.34,yTop:.96,yCrown:.96}];t.add(jt(a,e.glass,3,!1)),t.add(oe(.22,.08,.54,e.carbon,0,1.16,.32,.14,0,0));for(let h of[-1,1]){t.add(oe(.14,.32,1.18,e.carbon,h*.89,.5,.08,0,h*.08,0)),t.add(oe(.14,.055,1.88,e.carbon,h*.93,.145,0)),Qi(t,e,h*.99,.82,-.52);let u=new Bn([new C(h*.52,.59,-2.14),new C(h*.68,.62,-2.04),new C(h*.8,.67,-1.84)]);t.add(new Q(new Sn(u,12,.024,6,!1),e.drl)),Ft(t,tn,"#eef9ff",h*.66,.6,-2.16,.86,.42,.82)}t.add(oe(1.8,.042,.3,e.carbon,0,.14,-2.26)),t.add(oe(1.48,.16,.07,e.grille,0,.28,-2.32)),t.add(oe(1.66,.36,.08,e.grille,0,.58,2.3));for(let h of[-1,1]){let u=new Bn([new C(h*.36,.78,2.34),new C(h*.64,.76,2.34),new C(h*.8,.64,2.33),new C(h*.74,.5,2.32)]);t.add(new Q(new Sn(u,16,.024,6,!1),e.taillight)),Ft(t,dn,"#ff1a2a",h*.66,.68,2.38,.9,.46,.9)}let l=new Q(new dt(.11,.11,.18,6).rotateX(Math.PI/2),e.titanium);l.position.set(0,.64,2.33),t.add(l),br(t,1.78,.29,1.08,2.18,.12,e.carbon,e.carbon,[[-.36,.87,2.08],[.36,.87,2.08]],.1),es(t,n-.14,i,r,s.wheelRadius,e.trim),ts(t,n,-2.32,tn);let c=Ui(t,[[0,.64,2.42,1.38]]);return{mesh:t,zF:i,zR:r,trackHalf:n-.14,exhaustFlames:c,spokeCount:10,tailPos:[[-.66,.68,2.35],[.66,.68,2.35]]}}function Av(s,e){let t=new $e,n=s.width/2,i=-1.33,r=1.34,o=[{z:-2.26,wBot:.78,yBot:.16,wMid:.89,yMid:.5,wBelt:.85,yBelt:.7,wTop:.76,yTop:.74,yCrown:.75},{z:-1.84,wBot:.83,yBot:.16,wMid:.93,yMid:.57,wBelt:.89,yBelt:.79,wTop:.79,yTop:.82,yCrown:.84},{z:-1.33,wBot:.8,yBot:.23,wMid:.97,yMid:.65,wBelt:.92,yBelt:.84,wTop:.81,yTop:.87,yCrown:.88},{z:-.74,wBot:.84,yBot:.16,wMid:.92,yMid:.6,wBelt:.89,yBelt:.86,wTop:.8,yTop:.88,yCrown:.89},{z:-.18,wBot:.84,yBot:.16,wMid:.92,yMid:.6,wBelt:.89,yBelt:.87,wTop:.8,yTop:.89,yCrown:.89},{z:.65,wBot:.84,yBot:.16,wMid:.93,yMid:.62,wBelt:.9,yBelt:.89,wTop:.81,yTop:.9,yCrown:.9},{z:1.34,wBot:.8,yBot:.23,wMid:.97,yMid:.67,wBelt:.92,yBelt:.91,wTop:.8,yTop:.93,yCrown:.93},{z:1.98,wBot:.82,yBot:.19,wMid:.92,yMid:.62,wBelt:.88,yBelt:.89,wTop:.78,yTop:.92,yCrown:.92},{z:2.26,wBot:.78,yBot:.2,wMid:.89,yMid:.59,wBelt:.84,yBelt:.86,wTop:.75,yTop:.89,yCrown:.89}];t.add(jt(o,e.paint,3,!0));let a=[{z:-.78,wBot:.77,yBot:.87,wMid:.73,yMid:.9,wBelt:.68,yBelt:.91,wTop:.6,yTop:.92,yCrown:.92},{z:-.22,wBot:.78,yBot:.88,wMid:.73,yMid:1.1,wBelt:.66,yBelt:1.23,wTop:.58,yTop:1.29,yCrown:1.32},{z:.64,wBot:.78,yBot:.89,wMid:.72,yMid:1.1,wBelt:.65,yBelt:1.23,wTop:.57,yTop:1.28,yCrown:1.31},{z:1.28,wBot:.74,yBot:.91,wMid:.69,yMid:.95,wBelt:.62,yBelt:.97,wTop:.54,yTop:.97,yCrown:.97}];t.add(jt(a,e.glass,3,!1));let l=new Q(new dt(.55,.58,.88,12),e.paint);l.rotation.x=Math.PI/2,l.scale.set(1.03,1,.14),l.position.set(0,1.29,.21),t.add(l);for(let f of[-1,1])_n(t,[f*.76,.88,-.76],[f*.58,1.29,-.22],.044,e.paint),_n(t,[f*.77,.89,.2],[f*.58,1.29,.2],.038,e.trim),_n(t,[f*.73,.92,1.24],[f*.57,1.28,.64],.075,e.paint),Qi(t,e,f*.96,.9,-.5),t.add(oe(.14,.07,1.92,e.paint,f*.89,.17,0));t.add(oe(.24,.02,.32,e.carbon,.18,.875,-1.52,-.05,0,0)),t.add(oe(1.74,.04,.22,e.carbon,0,.15,-2.29)),t.add(oe(1.02,.22,.06,e.grille,0,.32,-2.32)),t.add(oe(.86,.18,.04,e.metal,0,.32,-2.335));for(let f=-2;f<=2;f++)t.add(oe(.86,.015,.045,e.trim,0,.32+f*.036,-2.34));t.add(oe(.76,.11,.06,e.grille,0,.62,-2.315)),t.add(oe(.12,.06,.025,e.engineRed,.06,.62,-2.345));for(let f of[-1,1])t.add(oe(.4,.11,.06,e.trim,f*.6,.62,-2.3,0,f*.08,0)),t.add(oe(.28,.08,.04,e.headlight,f*.56,.62,-2.325,0,f*.08,0)),t.add(oe(.08,.08,.04,e.amber,f*.76,.62,-2.31,0,f*.14,0)),Ft(t,tn,"#eef6ff",f*.58,.62,-2.37,.85,.46,.8);let c=new vn(.1,.027,8,22),h=new vn(.078,.023,8,20);for(let f of[-1,1]){let p=new Q(c,e.taillight);p.position.set(f*.61,.7,2.32);let x=new Q(h,e.taillight);x.position.set(f*.37,.7,2.32);let m=new Q(new Ai(.055,12),e.amber);m.position.set(f*.61,.7,2.315);let g=new Q(new Ai(.042,12),e.reverse);g.position.set(f*.37,.7,2.315),t.add(p,x,m,g),Ft(t,dn,"#ff1c2c",f*.49,.7,2.37,.94,.46,.95)}t.add(oe(.14,.055,.025,e.engineRed,0,.71,2.32)),br(t,1.62,.25,1.18,2.04,.07,e.carbon,e.paint,[[-.56,.91,2.02],[.56,.91,2.02]],.2),t.add(oe(1.48,.14,.14,e.carbon,0,.26,2.28));let u=new Q(new dt(.08,.075,.26,16).rotateX(Math.PI/2),e.titanium);u.position.set(.5,.27,2.3),u.rotation.y=-.14,t.add(u),es(t,n-.12,i,r,s.wheelRadius,e.trim),ts(t,n,-2.32,tn);let d=Ui(t,[[.48,.27,2.43,1.28]]);return{mesh:t,zF:i,zR:r,trackHalf:n-.12,exhaustFlames:d,spokeCount:6,tailPos:[[-.49,.7,2.33],[.49,.7,2.33]]}}function Rv(s,e){let t=new $e,n=s.width/2,i=-1.29,r=1.29,o=[{z:-2.24,wBot:.72,yBot:.16,wMid:.88,yMid:.45,wBelt:.82,yBelt:.61,wTop:.68,yTop:.64,yCrown:.66},{z:-1.8,wBot:.8,yBot:.16,wMid:.94,yMid:.56,wBelt:.88,yBelt:.74,wTop:.74,yTop:.78,yCrown:.79},{z:-1.29,wBot:.8,yBot:.23,wMid:.98,yMid:.64,wBelt:.93,yBelt:.81,wTop:.79,yTop:.84,yCrown:.85},{z:-.58,wBot:.84,yBot:.16,wMid:.93,yMid:.6,wBelt:.9,yBelt:.84,wTop:.79,yTop:.86,yCrown:.86},{z:.04,wBot:.84,yBot:.16,wMid:.95,yMid:.62,wBelt:.92,yBelt:.86,wTop:.8,yTop:.88,yCrown:.88},{z:.64,wBot:.85,yBot:.16,wMid:.98,yMid:.66,wBelt:.95,yBelt:.89,wTop:.8,yTop:.9,yCrown:.9},{z:1.29,wBot:.81,yBot:.23,wMid:1,yMid:.7,wBelt:.96,yBelt:.91,wTop:.78,yTop:.93,yCrown:.92},{z:1.94,wBot:.8,yBot:.2,wMid:.94,yMid:.64,wBelt:.89,yBelt:.88,wTop:.75,yTop:.9,yCrown:.89},{z:2.24,wBot:.76,yBot:.22,wMid:.88,yMid:.59,wBelt:.82,yBelt:.84,wTop:.7,yTop:.86,yCrown:.85}];t.add(jt(o,e.paint,3,!0));let a=[{z:-.58,wBot:.74,yBot:.85,wMid:.69,yMid:.89,wBelt:.64,yBelt:.9,wTop:.55,yTop:.91,yCrown:.91},{z:.04,wBot:.77,yBot:.87,wMid:.71,yMid:1.08,wBelt:.62,yBelt:1.19,wTop:.53,yTop:1.24,yCrown:1.27},{z:.64,wBot:.77,yBot:.89,wMid:.69,yMid:1.09,wBelt:.6,yBelt:1.19,wTop:.51,yTop:1.23,yCrown:1.26},{z:1.42,wBot:.67,yBot:.92,wMid:.6,yMid:.95,wBelt:.53,yBelt:.96,wTop:.44,yTop:.97,yCrown:.97}];t.add(jt(a,e.glass,3,!1));let l=new Q(new dt(.49,.52,.66,12),e.paint);l.rotation.x=Math.PI/2,l.scale.set(1.03,1,.14),l.position.set(0,1.24,.34),t.add(l);for(let p of[-1,1])_n(t,[p*.73,.86,-.56],[p*.53,1.24,.04],.044,e.paint),_n(t,[p*.67,.92,1.38],[p*.52,1.23,.64],.068,e.paint),t.add(oe(.06,.22,.38,e.grille,p*.96,.54,.62,0,p*-.04,0)),t.add(oe(.14,.06,1.84,e.carbon,p*.9,.16,0)),Qi(t,e,p*.96,.88,-.32);t.add(oe(1.64,.04,.22,e.carbon,0,.15,-2.26));let c=new Q(new dt(.15,.15,.88,16).rotateZ(Math.PI/2),e.grille);c.position.set(0,.32,-2.27),c.scale.set(1,.78,.45),t.add(c),t.add(oe(.74,.15,.04,e.metal,0,.32,-2.3));for(let p of[-1,1]){t.add(oe(.32,.07,.18,e.trim,p*.62,.67,-2.08,-.26,p*.16,0));for(let x of[-.085,0,.085]){let m=new Q(new Ai(.032,12),e.headlight);m.position.set(p*.62+x,.68,-2.175),m.rotation.y=Math.PI+p*.14,t.add(m)}Ft(t,tn,"#fff6e4",p*.62,.65,-2.28,.84,.42,.8)}t.add(oe(1.54,.16,.06,e.trim,0,.71,2.28));for(let p of[-1,1])[.34,.47,.6,.72].forEach((x,m)=>{let g=m===3?e.amber:m===0?e.reverse:e.taillight,S=new Q(new dt(.04,.04,.04,14).rotateX(Math.PI/2),g);S.position.set(p*x,.71,2.305),S.scale.set(.95,1,1.25),t.add(S)}),Ft(t,dn,"#ff1c24",p*.54,.71,2.36,.9,.4,.94);let h=new Bn([new C(-.74,.86,1.98),new C(-.68,1.18,2.06),new C(-.34,1.25,2.08),new C(0,1.26,2.08),new C(.34,1.25,2.08),new C(.68,1.18,2.06),new C(.74,.86,1.98)]),u=new Q(new Sn(h,28,.062,10,!1),e.paint);u.scale.set(1,.84,1.38),u.position.y=.14,u.position.z=-.78,t.add(u),t.add(oe(1.4,.12,.14,e.carbon,0,.25,2.25));let d=new Q(new dt(.086,.08,.28,16).rotateX(Math.PI/2),e.titanium);d.position.set(.48,.27,2.28),d.rotation.y=-.16,t.add(d),es(t,n-.12,i,r,s.wheelRadius,e.trim),ts(t,n,-2.28,tn);let f=Ui(t,[[.46,.27,2.42,1.35]]);return{mesh:t,zF:i,zR:r,trackHalf:n-.12,exhaustFlames:f,spokeCount:5,tailPos:[[-.54,.71,2.31],[.54,.71,2.31]]}}function Cv(s,e){let t=new $e,n=s.width/2,i=-1.25,r=1.25,o=[{z:-2.18,wBot:.7,yBot:.15,wMid:.87,yMid:.42,wBelt:.8,yBelt:.56,wTop:.64,yTop:.58,yCrown:.59},{z:-1.72,wBot:.8,yBot:.15,wMid:.93,yMid:.54,wBelt:.87,yBelt:.71,wTop:.72,yTop:.73,yCrown:.74},{z:-1.25,wBot:.78,yBot:.22,wMid:.96,yMid:.62,wBelt:.9,yBelt:.78,wTop:.75,yTop:.8,yCrown:.8},{z:-.54,wBot:.82,yBot:.15,wMid:.9,yMid:.56,wBelt:.87,yBelt:.8,wTop:.75,yTop:.82,yCrown:.82},{z:.08,wBot:.82,yBot:.15,wMid:.92,yMid:.58,wBelt:.89,yBelt:.82,wTop:.76,yTop:.84,yCrown:.84},{z:.66,wBot:.84,yBot:.15,wMid:.96,yMid:.63,wBelt:.92,yBelt:.85,wTop:.76,yTop:.87,yCrown:.87},{z:1.25,wBot:.79,yBot:.22,wMid:.98,yMid:.67,wBelt:.94,yBelt:.88,wTop:.75,yTop:.89,yCrown:.89},{z:1.88,wBot:.78,yBot:.19,wMid:.92,yMid:.61,wBelt:.86,yBelt:.84,wTop:.72,yTop:.86,yCrown:.86},{z:2.18,wBot:.72,yBot:.22,wMid:.85,yMid:.56,wBelt:.8,yBelt:.8,wTop:.66,yTop:.82,yCrown:.81}];t.add(jt(o,e.paint,3,!0));let a=[{z:-.58,wBot:.72,yBot:.81,wMid:.67,yMid:.85,wBelt:.62,yBelt:.86,wTop:.53,yTop:.87,yCrown:.87},{z:.04,wBot:.75,yBot:.83,wMid:.69,yMid:1.04,wBelt:.6,yBelt:1.15,wTop:.5,yTop:1.2,yCrown:1.23},{z:.62,wBot:.74,yBot:.85,wMid:.67,yMid:1.05,wBelt:.58,yBelt:1.14,wTop:.48,yTop:1.19,yCrown:1.21},{z:1.42,wBot:.65,yBot:.89,wMid:.58,yMid:.92,wBelt:.5,yBelt:.93,wTop:.4,yTop:.94,yCrown:.94}];t.add(jt(a,e.glass,3,!1));let l=new Q(new dt(.46,.49,.64,12),e.paint);l.rotation.x=Math.PI/2,l.scale.set(1.03,1,.14),l.position.set(0,1.2,.32),t.add(l);for(let d of[-1,1])_n(t,[d*.71,.82,-.56],[d*.5,1.2,.04],.042,e.paint),_n(t,[d*.64,.89,1.38],[d*.49,1.19,.62],.062,e.paint),t.add(oe(.05,.22,.3,e.grille,d*.94,.5,-.78)),t.add(oe(.14,.055,1.78,e.carbon,d*.88,.155,0)),Qi(t,e,d*.94,.84,-.32),t.add(oe(.3,.055,.22,e.trim,d*.6,.64,-1.96,-.24,d*.12,0)),t.add(oe(.24,.036,.04,e.headlight,d*.6,.645,-2.07,-.24,d*.12,0)),t.add(oe(.24,.05,.04,e.amber,d*.58,.44,-2.23,0,d*.14,0)),Ft(t,tn,"#fff9ec",d*.6,.62,-2.18,.84,.42,.8);t.add(oe(1.62,.04,.24,e.carbon,0,.145,-2.19)),t.add(oe(.88,.17,.06,e.grille,0,.29,-2.23)),t.add(oe(1.58,.16,.06,e.trim,0,.68,2.22)),t.add(oe(1.5,.036,.04,e.taillight,0,.68,2.255));let c=new vn(.058,.02,8,16);for(let d of[-1,1]){for(let f of[.44,.62]){let p=new Q(c,e.taillight);p.position.set(d*f,.68,2.26),t.add(p)}Ft(t,dn,"#ff1c28",d*.54,.68,2.31,.9,.38,.94)}br(t,1.56,.22,1.03,2.02,.06,e.paint,e.paint,[[-.58,.84,2],[.58,.84,2]],.14),t.add(oe(1.36,.12,.14,e.carbon,0,.24,2.19));let h=new dt(.052,.052,.22,14).rotateX(Math.PI/2);for(let d of[.36,.5]){let f=new Q(h,e.metal);f.position.set(d,.26,2.22),t.add(f)}es(t,n-.12,i,r,s.wheelRadius,e.trim),ts(t,n,-2.22,tn);let u=Ui(t,[[.36,.26,2.34,.95],[.5,.26,2.34,.95]]);return{mesh:t,zF:i,zR:r,trackHalf:n-.12,exhaustFlames:u,spokeCount:6,tailPos:[[-.54,.68,2.26],[.54,.68,2.26]]}}function qu(s,e={}){ji();let t=en.find(m=>m.id===s)||en[0],n=e.paintHex||rs.find(m=>m.id===t.defaultPaint)?.hex||"#ff5500",i=e.rimStyle||t.defaultRim||"alloy",r=e.glowHex!==void 0?e.glowHex:null,o=new $e,a=new $e;o.add(a);let l=vv(t,n,i),c;switch(t.id){case"aventador_svj":c=c0(t,l);break;case"bugatti_chiron":c=wv(t,l);break;case"ferrari_pista":c=Tv(t,l);break;case"porsche_gt3rs":c=bv(t,l);break;case"mclaren_p1":c=Ev(t,l);break;case"skyline_r34":c=Av(t,l);break;case"supra_mk4":c=Rv(t,l);break;case"rx7_fd":c=Cv(t,l);break;default:c=c0(t,l);break}a.add(c.mesh);let h=[],u=[],d=[],f=[{x:-c.trackHalf,z:c.zF,right:!1,front:!0},{x:c.trackHalf,z:c.zF,right:!0,front:!0},{x:-c.trackHalf,z:c.zR,right:!1,front:!1},{x:c.trackHalf,z:c.zR,right:!0,front:!1}];for(let m of f){let g=Sv(t.wheelRadius,t.wheelWidth,m.right,l,c.spokeCount,d);g.steerPivot.position.set(m.x,t.wheelRadius,m.z),a.add(g.steerPivot),h.push(g.spinGroup),m.front&&u.push(g.steerPivot)}let p=Xu(o,t.width,t.length),x=m0(o,t.width,t.length,r);return{spec:t,root:o,bodyTilt:a,mats:l,rimMeshes:d,wheels:h,frontSteer:u,exhaustFlames:c.exhaustFlames,tailPos:c.tailPos||[[-.6,.72,2.3],[.6,.72,2.3]],shadow:p,underglow:x,setPaint(m){let g=rs.find(S=>S.hex.toLowerCase()===m.toLowerCase());l.paint.color.set(m),l.paint.metalness=g?g.metalness:.72,l.paint.roughness=g?g.roughness:.16},setRim(m){let g=p0(m);l.rim.color.copy(g.color),l.rim.metalness=g.metalness,l.rim.roughness=g.roughness,g.dispose()},setUnderglow(m){m?(x.material.color.set(m),x.material.opacity=.65,x.visible=!0):x.visible=!1},setNitro(m,g){let S=m>0,b=m===2;for(let _ of c.exhaustFlames)if(_.group.visible=S,S){_.outerMat.color.set(b?"#d424ff":"#19baff"),_.innerMat.color.set(b?"#ffe8ff":"#eefcff"),_.glow.material.color.set(b?"#e84aff":"#39d2ff");let E=.9+Math.sin(g*58+_.group.position.x*10)*.3+Math.random()*.16,M=b?1.55:1.05;_.outer.scale.set(M*(.95+Math.random()*.15),M*(.95+Math.random()*.15),E*M*1.25),_.inner.scale.set(M*.9,M*.9,E*M),_.glow.material.opacity=.78+Math.random()*.22}},spinWheels(m,g){let S=-m/t.wheelRadius;for(let b of h)b.rotation.x+=S;for(let b of u)b.rotation.y=g},setBraking(m){l.taillight.color.set(m?"#ff6a6a":"#ff1b2d")}}}async function g0(s,e=en[0],t=null){ji();let n=URL.createObjectURL(s);try{let o=(await new fc().loadAsync(n)).scene,a=new cn().setFromObject(o),l=new C;a.getSize(l);let c=Math.max(l.x,l.z,.001);o.scale.setScalar(4.65/c),l.x>l.z&&(o.rotation.y=Math.PI/2);let h=new cn().setFromObject(o),u=new C;h.getCenter(u),o.position.x-=u.x,o.position.z-=u.z,o.position.y-=h.min.y;let d=new $e,f=new $e;f.add(o),d.add(f);let p=Xu(d,e.width,e.length),x=m0(d,e.width,e.length,t),m=Ui(f,[[-.36,.34,2.28,1],[.36,.34,2.28,1]]);return{spec:{...e,name:s.name.replace(/\.glb$|\.gltf$/i,"").slice(0,16).toUpperCase()},root:d,bodyTilt:f,mats:{taillight:new Ge({color:"#ff1b2d"})},rimMeshes:[],wheels:[],frontSteer:[],exhaustFlames:m,tailPos:[[-.6,.72,2.28],[.6,.72,2.28]],shadow:p,underglow:x,isCustomGLB:!0,setPaint(){},setRim(){},setUnderglow(g){g?(x.material.color.set(g),x.material.opacity=.65,x.visible=!0):x.visible=!1},setNitro(g,S){let b=g>0,_=g===2;for(let E of m)if(E.group.visible=b,b){E.outerMat.color.set(_?"#d424ff":"#19baff");let M=.9+Math.sin(S*52)*.25;E.outer.scale.set(_?1.5:1,_?1.5:1,M*(_?1.6:1.15))}},spinWheels(){},setBraking(){}}}finally{URL.revokeObjectURL(n)}}function y0(s,e){ji();let t=new $e,n=new qe({color:e,metalness:.56,roughness:.26,envMapIntensity:1.25}),i=new qe({color:"#0a1426",metalness:.9,roughness:.08,envMapIntensity:1.6}),r=new qe({color:"#14171e",roughness:.62}),o=new qe({color:"#b4c0d0",metalness:.85,roughness:.24}),a=new Ge({color:"#eef3f8"}),l=new Ge({color:"#ff1b2c"}),c=new Ge({color:"#fff8de"}),h=new Ge({color:"#2b1e00"}),u=new Ge({color:"#2b1e00"}),d=s.width*.5,f=s.length*.5,p=s.height,x=s.id==="bus"?.46:.33,m=s.id==="bus"?p*.58:s.id==="van"?p*.54:p*.56,g=[{z:-f*.96,wBot:d*.82,yBot:.18,wMid:d*.94,yMid:m*.66,wBelt:d*.88,yBelt:m*.86,wTop:d*.74,yTop:m*.9,yCrown:m*.91},{z:-f*.62,wBot:d*.88,yBot:.19,wMid:d*1,yMid:m*.72,wBelt:d*.96,yBelt:m*.98,wTop:d*.82,yTop:m*1,yCrown:m*1.01},{z:0,wBot:d*.9,yBot:.17,wMid:d*.98,yMid:m*.72,wBelt:d*.96,yBelt:m*1,wTop:d*.84,yTop:m*1.02,yCrown:m*1.02},{z:f*.62,wBot:d*.88,yBot:.19,wMid:d*1,yMid:m*.74,wBelt:d*.96,yBelt:m*1.02,wTop:d*.82,yTop:m*1.04,yCrown:m*1.04},{z:f*.96,wBot:d*.82,yBot:.21,wMid:d*.94,yMid:m*.7,wBelt:d*.88,yBelt:m*.96,wTop:d*.76,yTop:m*.99,yCrown:m*.99}];t.add(jt(g,n,2,!0));let S=s.id==="bus"?-f*.92:s.id==="van"?-f*.78:-f*.42,b=s.id==="bus"?f*.92:s.id==="van"?f*.86:s.id==="suv"||s.id==="hatch"?f*.78:f*.58,_=S+(b-S)*(s.id==="bus"?.08:.28),E=b-(b-S)*(s.id==="bus"||s.id==="van"||s.id==="suv"?.1:.26),M=[{z:S,wBot:d*.84,yBot:m*.98,wMid:d*.8,yMid:m*1.02,wBelt:d*.74,yBelt:m*1.04,wTop:d*.66,yTop:m*1.05,yCrown:m*1.05},{z:_,wBot:d*.86,yBot:m*.99,wMid:d*.8,yMid:(m+p)*.52,wBelt:d*.72,yBelt:p*.96,wTop:d*.64,yTop:p*.99,yCrown:p*1.01},{z:E,wBot:d*.86,yBot:m*1.01,wMid:d*.8,yMid:(m+p)*.52,wBelt:d*.72,yBelt:p*.96,wTop:d*.64,yTop:p*.99,yCrown:p*1.01},{z:b,wBot:d*.82,yBot:m*1,wMid:d*.76,yMid:m*1.04,wBelt:d*.7,yBelt:m*1.06,wTop:d*.62,yTop:m*1.07,yCrown:m*1.07}];t.add(jt(M,i,2,!1));let y=Math.max(.5,E-_);t.add(oe(d*1.24,.045,y,n,0,p*.995,(_+E)*.5));let w=new dt(x,x,.25,12).rotateZ(Math.PI/2),P=new dt(x*.62,x*.62,.27,10).rotateZ(Math.PI/2),R=-f*.62,B=f*.62;for(let[L,O]of[[-d*.92,R],[d*.92,R],[-d*.92,B],[d*.92,B]]){let V=new Q(w,r);V.position.set(L,x,O);let H=new Q(P,o);H.position.set(L,x,O),t.add(V,H)}let N=s.id==="bus"?.98:m*.82;for(let L of[-1,1])t.add(oe(d*.52,.095,.05,l,L*d*.6,N,f+.02)),t.add(oe(d*.44,.085,.05,c,L*d*.6,N,-f-.02)),t.add(oe(.13,.095,.06,L<0?h:u,L*d*.84,N,f+.025));return t.add(oe(.36,.14,.03,a,0,N-.12,f+.02)),Ft(t,dn,"#ff2030",-d*.6,N,f+.08,.78,.42,.78),Ft(t,dn,"#ff2030",d*.6,N,f+.08,.78,.42,.78),Xu(t,s.width,s.length),{root:t,sigLMat:h,sigRMat:u,setSignal(L,O){h.color.set(L<0&&O?"#ffaa00":"#241a08"),u.color.set(L>0&&O?"#ffaa00":"#241a08")}}}function Iv(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ko(s){return Math.sin(s*.0044)*.00175+Math.sin(s*.0018+1.1)*.00125+Math.cos(s*.0076+2.4)*72e-5}function Er(s){return Math.sin(s*.0033)*4.8+Math.sin(s*.0014+.7)*5.6}var Ar=420,xc=220,Yu=96;function Zo(s){let e=(s%Ar+Ar)%Ar;return e>=xc&&e<=xc+Yu}var _c=class{constructor(e){this.scene=e,this.group=new $e,this.scene.add(this.group),this.garageGroup=new $e,this.scene.add(this.garageGroup),this.themeId="night",this.currentTheme=An.night,this.zMin=mt.MIN_Z_BEHIND,this.zMax=mt.MAX_Z_AHEAD,this.segs=mt.SEGMENTS,this.curveX=new Float32Array(this.segs+1),this.curveY=new Float32Array(this.segs+1),this.curveYaw=new Float32Array(this.segs+1),this.curvePitch=new Float32Array(this.segs+1),this._buildSkyDome(),this._buildWater(),this._buildRoadRibbon(),this._buildBarriers(),this._buildTunnels(),this._buildProps(),this._buildGarageShowroom(),this.applyTheme("night")}updateCurveTable(e){let t=(this.zMax-this.zMin)/this.segs,n=Er(e),i=Math.max(0,Math.min(this.segs-1,Math.floor(-this.zMin/t)));this.curveX[i]=0,this.curveYaw[i]=0;let r=0,o=0;for(let l=i+1;l<=this.segs;l++){let c=this.zMin+l*t,h=Ko(e+c);o+=h*t,r+=Math.sin(o)*t,this.curveX[l]=r,this.curveYaw[l]=o}r=0,o=0;for(let l=i-1;l>=0;l--){let c=this.zMin+l*t,h=Ko(e+c);o-=h*t,r-=Math.sin(o)*t,this.curveX[l]=r,this.curveYaw[l]=o}let a=(Er(e+2)-Er(e-2))/4;for(let l=0;l<=this.segs;l++){let c=this.zMin+l*t,h=Er(e+c)-n;this.curveY[l]=h-a*c;let u=Er(e+c+2)-n-a*(c+2),d=Er(e+c-2)-n-a*(c-2);this.curvePitch[l]=Math.atan2(u-d,4)}}sampleOffset(e){let n=Math.max(0,Math.min(1,(e-this.zMin)/(this.zMax-this.zMin)))*this.segs,i=Math.min(this.segs-1,Math.floor(n)),r=n-i;return{x:this.curveX[i]+(this.curveX[i+1]-this.curveX[i])*r,y:this.curveY[i]+(this.curveY[i+1]-this.curveY[i])*r,yaw:this.curveYaw[i]+(this.curveYaw[i+1]-this.curveYaw[i])*r,pitch:this.curvePitch[i]+(this.curvePitch[i+1]-this.curvePitch[i])*r}}_buildSkyDome(){let e=new Ri(520,28,18);this.skyMat=new On({side:sn,depthWrite:!1,uniforms:{uTop:{value:new Fe("#030616")},uMid:{value:new Fe("#0d163c")},uHorizon:{value:new Fe("#3c155e")},uSunColor:{value:new Fe("#e4eeff")},uSunGlow:{value:new Fe("#528dff")},uSunDir:{value:new C(.08,.21,-1).normalize()},uStars:{value:.95}},vertexShader:`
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
      `}),this.skyDome=new Q(e,this.skyMat),this.scene.add(this.skyDome)}_buildWater(){let e=new Kt(1050,1050);e.rotateX(-Math.PI/2),this.waterMat=new qe({color:"#060c1f",metalness:.86,roughness:.14,envMapIntensity:1}),this.water=new Q(e,this.waterMat),this.water.position.set(0,-16,-200),this.group.add(this.water)}_buildRoadRibbon(){this.roadTex=$p(),this.roadEmissiveTex=jp(),this.roadRoughTex=Qp(),this.roadMat=new qe({map:this.roadTex,roughnessMap:this.roadRoughTex,emissive:"#ffffff",emissiveMap:this.roadEmissiveTex,emissiveIntensity:.92,roughness:.24,metalness:.28,color:"#cdd8f5",envMapIntensity:1.25});let e=this.segs,t=new Float32Array((e+1)*2*3),n=new Float32Array((e+1)*2*3),i=new Float32Array((e+1)*2*2),r=[];for(let c=0;c<=e;c++){n[c*6+1]=1,n[c*6+4]=1;let h=c/e;if(i[c*4+0]=0,i[c*4+1]=h,i[c*4+2]=1,i[c*4+3]=h,c<e){let u=c*2,d=u+1,f=u+2,p=u+3;r.push(u,d,f,d,p,f)}}this.roadGeo=new wt,this.roadGeo.setAttribute("position",new Rt(t,3)),this.roadGeo.setAttribute("normal",new Rt(n,3)),this.roadGeo.setAttribute("uv",new Rt(i,2)),this.roadGeo.setIndex(r),this.roadMesh=new Q(this.roadGeo,this.roadMat),this.roadMesh.frustumCulled=!1,this.group.add(this.roadMesh);let o=new Float32Array((e+1)*4*3),a=new Float32Array((e+1)*4*3),l=[];for(let c=0;c<=e;c++)if(a[c*12+0]=-1,a[c*12+3]=-1,a[c*12+6]=1,a[c*12+9]=1,c<e){let h=c*4,u=h+4;l.push(h+0,u+0,h+1,h+1,u+0,u+1),l.push(h+2,h+3,u+2,h+3,u+3,u+2)}this.deckGeo=new wt,this.deckGeo.setAttribute("position",new Rt(o,3)),this.deckGeo.setAttribute("normal",new Rt(a,3)),this.deckGeo.setIndex(l),this.deckMesh=new Q(this.deckGeo,new qe({color:"#181d29",roughness:.78,metalness:.25,side:Tt})),this.deckMesh.frustumCulled=!1,this.group.add(this.deckMesh)}_buildBarriers(){this.barrierTex=e0(),this.barrierMat=new qe({map:this.barrierTex,roughness:.48,metalness:.3,side:Tt});let e=this.segs,t=i=>{let r=new Float32Array((e+1)*2*3),o=new Float32Array((e+1)*2*3),a=new Float32Array((e+1)*2*2),l=[];for(let u=0;u<=e;u++)if(o[u*6+0]=i,o[u*6+3]=i,a[u*4+0]=u/e*30,a[u*4+1]=0,a[u*4+2]=u/e*30,a[u*4+3]=1,u<e){let d=u*2,f=d+1,p=d+2,x=d+3;l.push(d,p,f,f,p,x)}let c=new wt;c.setAttribute("position",new Rt(r,3)),c.setAttribute("normal",new Rt(o,3)),c.setAttribute("uv",new Rt(a,2)),c.setIndex(l);let h=new Q(c,this.barrierMat);return h.frustumCulled=!1,this.group.add(h),c},n=i=>{let r=new Float32Array((e+1)*2*3),o=[];for(let h=0;h<e;h++){let u=h*2,d=u+1,f=u+2,p=u+3;o.push(u,d,f,d,p,f)}let a=new wt;a.setAttribute("position",new Rt(r,3)),a.setIndex(o);let l=new Ge({color:i,side:Tt}),c=new Q(a,l);return c.frustumCulled=!1,this.group.add(c),{geo:a,mat:l}};this.leftWallGeo=t(1),this.rightWallGeo=t(-1),this.leftLed=n("#00f0ff"),this.rightLed=n("#ff2ba6")}_buildTunnels(){this.tunnelRings=[];let e=new qe({color:"#121829",roughness:.45,metalness:.6,side:Tt});this.tunnelLedMatA=new Ge({color:"#00f2ff"}),this.tunnelLedMatB=new Ge({color:"#ff38a8"});let t=new Bn([new C(-9.2,0,0),new C(-9,4.6,0),new C(-5.6,8.2,0),new C(0,9.2,0),new C(5.6,8.2,0),new C(9,4.6,0),new C(9.2,0,0)]),n=new Sn(t,20,.52,6,!1),i=new Sn(t,20,.18,6,!1),r=new dt(9.4,9.4,12.6,16,1,!0,0,Math.PI);r.rotateZ(Math.PI/2),r.rotateY(Math.PI/2);let o=9;for(let a=0;a<o;a++){let l=new $e,c=new Q(n,e),h=new Q(i,a%2===0?this.tunnelLedMatA:this.tunnelLedMatB);h.scale.set(.95,.95,1),h.position.y=.05;let u=new Q(r,e);u.position.set(0,.1,0),u.scale.set(1,.98,1),l.add(c,h,u),this.group.add(l),this.tunnelRings.push({group:l,localOffset:a*(Yu/(o-1))})}}_buildProps(){this.lampGlowTex=$i("#fff5d6","rgba(255,205,120,0.48)");let e=Iv(2026);this.lamps=[];let t=new qe({color:"#3b4558",metalness:.74,roughness:.38});this.lampHeadMat=new Ge({color:"#ffe5ad"}),this.lampHaloMat=new Fn({map:this.lampGlowTex,color:"#ffcf7a",transparent:!0,opacity:.78,blending:hn,depthWrite:!1});let n=new Ct(.18,8.4,.18),i=new Ct(2.9,.16,.16),r=new Ct(1.15,.14,.36),o=new Ct(1.9,18,1.9),a=new qe({color:"#222836",roughness:.85}),l=28,c=Math.ceil((this.zMax-this.zMin)/l)+1;for(let H=0;H<c;H++){let F=H*l,Y=new $e;for(let G of[-1,1]){let K=G*9.25,se=new Q(n,t);se.position.set(K,4.2,0);let le=new Q(i,t);le.position.set(K-G*1.25,8.35,0);let Be=new Q(r,this.lampHeadMat);Be.position.set(K-G*2.15,8.24,0);let q=new Kn(this.lampHaloMat);q.position.set(K-G*2.15,8.05,0),q.scale.set(4.1,4.1,1),Y.add(se,le,Be,q)}if(H%2===0)for(let G of[-1,1]){let K=new Q(o,a);K.position.set(G*6.4,-10.2,0),Y.add(K)}this.group.add(Y),this.lamps.push({group:Y,sOff:F,spacing:c*l})}this.gantries=[];let h=[["TOKYO BAY","RAINBOW BRIDGE \xB7 SHUTO C1","#00965e"],["APEX ARENA","SHOCKWAVE ZONE \xB7 350+ KM/H","#0068ba"],["DAIKOKU PA","HARBOR TUNNEL \xB7 EXPRESS","#00965e"]],u=new qe({color:"#455269",metalness:.74,roughness:.42});for(let H=0;H<3;H++){let F=new $e,Y=new Ct(.45,9.8,.45),G=new Q(Y,u);G.position.set(-9.9,4.9,0);let K=new Q(Y,u);K.position.set(9.9,4.9,0);let se=new Q(new Ct(20.4,.65,.55),u);se.position.set(0,9.4,0);let le=h[H%h.length],Be=new Q(new Kt(11.8,2.95),new Ge({map:i0(le[0],le[1],le[2])}));Be.position.set(0,9.3,.32);let q=new Q(new Ct(12,3.1,.14),u);q.position.set(0,9.3,.22),F.add(G,K,se,q,Be),this.group.add(F),this.gantries.push({group:F,sOff:85+H*145,spacing:435})}this.arches=[];let d=new qe({color:"#dce6f8",metalness:.58,roughness:.3,emissive:"#14264e"});this.archCableMat=new Ge({color:"#00f0ff"});for(let H=0;H<2;H++){let F=new $e,Y=new Bn([new C(-12.8,-4,0),new C(-11.2,23,0),new C(0,34,0),new C(11.2,23,0),new C(12.8,-4,0)]),G=new Q(new Sn(Y,24,.68,8,!1),d),K=new Q(new Sn(Y,24,.2,6,!1),this.archCableMat);K.position.y=.55,F.add(G,K);for(let se of[-8.4,-5.6,-2.8,0,2.8,5.6,8.4]){let Be=Y.getPoint((se+12.8)/25.6).y-.5;if(Be>2){let q=new Q(new Ct(.1,Be,.1),d);q.position.set(se,Be/2,0),F.add(q)}}this.group.add(F),this.arches.push({group:F,sOff:140+H*320,spacing:640})}this.buildings=[],this.buildingMats=[];for(let H=0;H<4;H++){let F=n0(H,.66);this.buildingMats.push(new qe({map:F,roughness:.38,metalness:.42,emissive:"#ffffff",emissiveMap:F,emissiveIntensity:.78}))}let f=[0,1,2,3].map(H=>new Ge({map:s0(H)})),p=22,x=20,m=p*x;for(let H=0;H<p;H++)for(let F of[-1,1]){let Y=12+e()*14,G=12+e()*12,K=32+e()*78,se=F*(24+Y*.5+e()*24),le=Math.floor(e()*this.buildingMats.length),Be=new $e,q=new Q(new Ct(Y,K,G),this.buildingMats[le]);if(q.position.y=K/2-18,Be.add(q),e()>.48){let me=new Q(new Ct(Y*.62,12,G*.62),this.buildingMats[(le+1)%4]);me.position.y=K-12;let Ee=new Q(new dt(.12,.38,16,6),t);Ee.position.y=K+2;let He=new Q(new Ri(.5,6,6),new Ge({color:"#ff2842"}));He.position.y=K+10,Be.add(me,Ee,He)}if(e()>.58&&Math.abs(se)<44){let me=f[(H+(F>0?1:0))%f.length],Ee=new Q(new Kt(11.5,4.3),me);Ee.position.set(F*-(Y*.52),10+e()*14,G*.4),Ee.rotation.y=F>0?-Math.PI*.16:Math.PI*.16,Be.add(Ee)}this.group.add(Be),this.buildings.push({group:Be,lateral:se,sOff:H*x+e()*6,spacing:m})}this.palmsGroup=new $e,this.group.add(this.palmsGroup),this.palms=[];let g=new qe({color:"#4d3626",roughness:.85}),S=new qe({color:"#1b5e36",roughness:.55,side:Tt}),b=new dt(.16,.32,9.5,6),_=new oi(.85,4.2,4);for(let H=0;H<16;H++)for(let F of[-1,1]){let Y=new $e,G=new Q(b,g);G.position.y=4.5,G.rotation.z=F*-.1,Y.add(G);for(let K=0;K<6;K++){let se=K/6*Math.PI*2,le=new Q(_,S);le.position.set(F*.45+Math.cos(se)*1.4,8.8,Math.sin(se)*1.4),le.rotation.z=Math.cos(se)*1.15,le.rotation.x=Math.sin(se)*1.15,Y.add(le)}this.palmsGroup.add(Y),this.palms.push({group:Y,lateral:F*12.6,sOff:H*24,spacing:384})}this.mountainsGroup=new $e,this.group.add(this.mountainsGroup),this.mountains=[];let E=new qe({color:"#243a54",roughness:.82,flatShading:!0}),M=new qe({color:"#ddeef7",roughness:.5,flatShading:!0});for(let H=0;H<10;H++)for(let F of[-1,1]){let Y=new $e,G=75+e()*85,K=42+e()*34,se=new Q(new oi(K,G,6),E);se.position.y=G/2-22;let le=new Q(new oi(K*.36,G*.36,6),M);le.position.y=G-22-G*.17,Y.add(se,le),this.mountainsGroup.add(Y),this.mountains.push({group:Y,lateral:F*(82+e()*38),sOff:H*44,spacing:440})}this.finishGroup=new $e;let y=document.createElement("canvas");y.width=512,y.height=64;let w=y.getContext("2d");for(let H=0;H<16;H++)for(let F=0;F<2;F++)w.fillStyle=(H+F)%2===0?"#ffffff":"#111118",w.fillRect(H*32,F*32,32,32);let P=new kt(y),R=new Q(new Kt(16.6,2.2),new Ge({map:P,side:Tt}));R.position.set(0,7.6,0);let B=new Ct(.65,9.2,.65),N=new Ge({color:"#00f0ff"}),L=new Q(B,N);L.position.set(-8.9,4.6,0);let O=new Q(B,N);O.position.set(8.9,4.6,0);let V=new Q(new Kt(15.6,2),new Ge({map:P}));V.rotation.x=-Math.PI/2,V.position.y=.05,this.finishGroup.add(R,L,O,V),this.finishGroup.visible=!1,this.group.add(this.finishGroup)}_buildGarageShowroom(){let e=o0(),t=new qe({map:e,roughness:.2,metalness:.68,envMapIntensity:1.35}),n=new Q(new dt(4.45,4.65,.22,48),t);n.position.y=-.11,this.garageGroup.add(n);let i=new Q(new vn(4.56,.048,10,64),new Ge({color:"#00f0ff"}));i.rotation.x=Math.PI/2,i.position.y=.015,this.garageGroup.add(i);let r=new Q(new Kt(120,120),new qe({color:"#05070e",roughness:.88,metalness:.1}));r.rotation.x=-Math.PI/2,r.position.y=-.22,this.garageGroup.add(r);let o=new Ge({color:"#f2f9ff"}),a=new Ge({color:"#00f0ff"}),l=new Ge({color:"#ff2ba6"});for(let u=-2;u<=2;u++){let d=u===-2?a:u===2?l:o,f=new Q(new Ct(.16,.08,6.4),d);f.position.set(u*1.45,4.8,0),this.garageGroup.add(f)}let c=new Ct(.28,11,.28),h=new qe({color:"#181f30",roughness:.5,metalness:.5});for(let u=0;u<12;u++){let d=u/12*Math.PI*2,f=new Q(c,h);if(f.position.set(Math.cos(d)*14,5.2,Math.sin(d)*14),this.garageGroup.add(f),u%2===0){let p=new Q(new Ct(.08,6.5,.08),u%4===0?a:l);p.position.set(Math.cos(d)*13.7,3.6,Math.sin(d)*13.7),this.garageGroup.add(p)}}this.garageGroup.visible=!1}setGarageMode(e){this.garageGroup.visible=e,this.group.visible=!e}applyTheme(e){let t=An[e]||An.night;this.themeId=t.id,this.currentTheme=t,this.scene.fog=new eo(t.fogColor,t.fogDensity),this.skyMat.uniforms.uTop.value.set(t.skyTop),this.skyMat.uniforms.uMid.value.set(t.skyMid),this.skyMat.uniforms.uHorizon.value.set(t.skyHorizon),this.skyMat.uniforms.uSunColor.value.set(t.sunDiscColor),this.skyMat.uniforms.uSunGlow.value.set(t.sunDiscGlow),this.skyMat.uniforms.uSunDir.value.set(t.id==="sunset"?-.14:.08,t.sunDiscY,-1).normalize(),this.skyMat.uniforms.uStars.value=t.starsOpacity,this.waterMat.color.set(t.waterColor),this.roadMat.color.set(t.asphaltTint),this.roadMat.emissiveIntensity=t.wetIntensity,this.lampHeadMat.color.set(t.lampColor),this.lampHaloMat.color.set(t.lampGlow),this.lampHaloMat.opacity=t.id==="night"?.82:t.id==="sunset"?.45:.28;for(let n of this.buildingMats)n.emissiveIntensity=t.id==="night"?.82:t.id==="sunset"?.36:.24;this.leftLed.mat.color.set(t.neonA),this.rightLed.mat.color.set(t.neonB),this.tunnelLedMatA.color.set(t.neonA),this.tunnelLedMatB.color.set(t.neonB),this.archCableMat.color.set(t.neonA),this.palmsGroup.visible=!!t.hasPalms,this.mountainsGroup.visible=!!t.hasMountains}update(e,t=null){this.updateCurveTable(e);let n=this.segs,i=mt.DECK_WIDTH/2,r=mt.ROAD_WIDTH/2+.55,o=1.18,a=this.roadGeo.attributes.position.array,l=this.deckGeo.attributes.position.array,c=this.leftWallGeo.attributes.position.array,h=this.rightWallGeo.attributes.position.array,u=this.leftLed.geo.attributes.position.array,d=this.rightLed.geo.attributes.position.array,f=(this.zMax-this.zMin)/n;for(let y=0;y<=n;y++){let P=-(this.zMin+y*f),R=this.curveX[y],B=this.curveY[y],N=y*6;a[N+0]=R-i,a[N+1]=B,a[N+2]=P,a[N+3]=R+i,a[N+4]=B,a[N+5]=P;let L=y*12;l[L+0]=R-i,l[L+1]=B,l[L+2]=P,l[L+3]=R-i,l[L+4]=B-1.5,l[L+5]=P,l[L+6]=R+i,l[L+7]=B,l[L+8]=P,l[L+9]=R+i,l[L+10]=B-1.5,l[L+11]=P,c[N+0]=R-r,c[N+1]=B,c[N+2]=P,c[N+3]=R-r,c[N+4]=B+o,c[N+5]=P,h[N+0]=R+r,h[N+1]=B,h[N+2]=P,h[N+3]=R+r,h[N+4]=B+o,h[N+5]=P,u[N+0]=R-r+.04,u[N+1]=B+o-.16,u[N+2]=P,u[N+3]=R-r+.04,u[N+4]=B+o-.03,u[N+5]=P,d[N+0]=R+r-.04,d[N+1]=B+o-.16,d[N+2]=P,d[N+3]=R+r-.04,d[N+4]=B+o-.03,d[N+5]=P}this.roadGeo.attributes.position.needsUpdate=!0,this.deckGeo.attributes.position.needsUpdate=!0,this.leftWallGeo.attributes.position.needsUpdate=!0,this.rightWallGeo.attributes.position.needsUpdate=!0,this.leftLed.geo.attributes.position.needsUpdate=!0,this.rightLed.geo.attributes.position.needsUpdate=!0;let p=this.zMax-this.zMin,x=18,m=p/x,g=e/x%1;this.roadTex.repeat.set(1,m),this.roadTex.offset.set(0,g),this.roadRoughTex.repeat.set(1,m),this.roadRoughTex.offset.set(0,g),this.roadEmissiveTex.repeat.set(1,m*.65),this.roadEmissiveTex.offset.set(0,e/(x/.65)%1),this.barrierTex.offset.x=e/12%1;let S=Math.floor((e-xc+80)/Ar),b=Math.max(0,S)*Ar+xc,_=b+Ar,E=b+Yu<e+this.zMin?_:b;for(let y of this.tunnelRings){let w=E+y.localOffset-e,P=w>=this.zMin-8&&w<=this.zMax;if(y.group.visible=P,P){let R=this.sampleOffset(w);y.group.position.set(R.x,R.y,-w),y.group.rotation.set(R.pitch*.5,-R.yaw,0)}}let M=(y,w=!1,P=!1)=>{for(let R of y){let B=((R.sOff-e)%R.spacing+R.spacing)%R.spacing;B>R.spacing+this.zMin&&(B-=R.spacing);let N=e+B,L=B>=this.zMin&&B<=this.zMax&&(!P||!Zo(N));if(R.group.visible=L,L){let O=this.sampleOffset(B);if(w){let V=Math.cos(O.yaw),H=Math.sin(O.yaw);R.group.position.set(O.x+R.lateral*V,O.y,-B+R.lateral*H)}else R.group.position.set(O.x,O.y,-B);R.group.rotation.y=-O.yaw}}};if(M(this.lamps,!1,!0),M(this.gantries,!1,!0),M(this.arches,!1,!0),M(this.buildings,!0,!1),this.palmsGroup.visible&&M(this.palms,!0,!0),this.mountainsGroup.visible&&M(this.mountains,!0,!1),t!==null){let y=t-e,w=y>=this.zMin&&y<=this.zMax;if(this.finishGroup.visible=w,w){let P=this.sampleOffset(y);this.finishGroup.position.set(P.x,P.y,-y),this.finishGroup.rotation.y=-P.yaw}}else this.finishGroup.visible=!1}};var Ku=3500;function Pv(){let s=sa.reduce((t,n)=>t+n.weight,0),e=Math.random()*s;for(let t of sa)if(e-=t.weight,e<=0)return t;return sa[0]}var Mc=class{constructor(e,t={}){this.container=e,this.cb=t,this.renderer=new cc({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=xt,this.renderer.toneMapping=Bo,this.renderer.toneMappingExposure=1.18,this.renderer.shadowMap.enabled=!1,this.container.appendChild(this.renderer.domElement),this.scene=new to,this.camera=new Xt(62,16/9,.25,700),this.hemi=new Eo("#5882f0","#1b112c",1),this.scene.add(this.hemi),this.ambient=new Io("#7b92db",.95),this.scene.add(this.ambient),this.sun=new Yi("#a8c8ff",1.65),this.sun.position.set(30,58,-80),this.scene.add(this.sun),this.rim=new Yi("#ff2ca8",1.35),this.rim.position.set(-35,18,40),this.scene.add(this.rim),this.envMapCache={},this.world=new _c(this.scene),this.playerCar=null,this.customPlayerCar=null,this.rivalCar=null,this.trafficPool=[],this.activeTraffic=[],this.knockedTraffic=[],this.trafficGroup=new $e,this.scene.add(this.trafficGroup),this.propsGroup=new $e,this.scene.add(this.propsGroup),this.ramps=[],this.bottles=[],this._initRampsAndBottles(),this._initVfx(),this.state="garage",this.mode="rush",this.themeId="night",this.quality="auto",this.adaptiveDpr=1.25,this.fpsSamples=[],this.camMode=0,this.garageYaw=2.42,this.garagePitch=.21,this.garageDist=5.95,this.garageTargetYaw=2.42,this.garageAutoSpin=!0,this.input={gas:0,brake:0,steer:0,nitro:!1,autoGas:!1},this.time=0,this.resetRunState(),this.applyTheme("night"),this.setQuality("auto"),this.resize()}_initRampsAndBottles(){let e=t0(),t=new Ge({map:e,side:Tt}),n=new qe({color:"#0c2340",metalness:.7,roughness:.3}),i=new Ge({color:"#00f2ff"}),r=()=>{let d=new $e,f=new hr;f.moveTo(0,0),f.lineTo(11.5,0),f.lineTo(11.5,2.05),f.closePath();let p=new vo(f,{depth:3.1,bevelEnabled:!1});p.rotateY(Math.PI/2),p.translate(-1.55,0,5.75);let x=new Q(p,n),m=Math.hypot(11.5,2.05),g=Math.atan2(2.05,11.5),S=new Q(new Kt(3.12,m),t);S.position.set(0,1.04,0),S.rotation.x=-Math.PI/2+g;let b=new Q(new Ct(3.18,.14,.14),i);return b.position.set(0,2.05,-5.75),d.add(x,S,b),d.visible=!1,this.propsGroup.add(d),d};for(let d=0;d<3;d++)this.ramps.push({mesh:r(),s:-999,x:0,triggered:!1});let o=Wu(),a=new qe({color:"#00d4ff",emissive:"#0099ff",emissiveIntensity:.9,metalness:.5,roughness:.2}),l=new qe({color:"#ffd000",emissive:"#ff8800",emissiveIntensity:.95,metalness:.7,roughness:.15}),c=new qe({color:"#eef4ff",metalness:.9,roughness:.2}),h=new dt(.28,.28,.96,12),u=new dt(.14,.24,.24,10);for(let d=0;d<8;d++){let f=d%3===0,p=new $e,x=new Q(h,f?l:a),m=new Q(u,c);m.position.y=.58;let g=new Kn(new Fn({map:o.white,color:f?"#ffcc33":"#00eeff",transparent:!0,opacity:.82,blending:hn,depthWrite:!1}));g.scale.set(2.3,2.3,1),p.add(x,m,g),p.visible=!1,this.propsGroup.add(p),this.bottles.push({mesh:p,gold:f,s:-999,x:0,collected:!0})}}_initVfx(){let e=Wu().white;this.shockwaveMesh=new Q(new vn(1.6,.16,10,32),new Ge({color:"#e040ff",transparent:!0,opacity:0,blending:hn,depthWrite:!1})),this.shockwaveMesh.visible=!1,this.scene.add(this.shockwaveMesh),this.shockwaveRingT=0,this.tailTrails=[];let t=new Kt(.22,6.2);t.rotateX(-Math.PI/2);for(let n=0;n<2;n++){let i=new Ge({map:e,color:"#ff1f3a",transparent:!0,opacity:0,blending:hn,depthWrite:!1,side:Tt}),r=new Q(t,i);r.visible=!1,this.scene.add(r),this.tailTrails.push(r)}this.sparks=[],this.smoke=[],this.sparkGroup=new $e,this.scene.add(this.sparkGroup);for(let n=0;n<46;n++){let i=new Kn(new Fn({map:e,color:"#ffd25a",transparent:!0,opacity:0,blending:hn,depthWrite:!1}));i.visible=!1,this.sparkGroup.add(i),this.sparks.push({sprite:i,life:0,maxLife:.4,vx:0,vy:0,vz:0})}for(let n=0;n<24;n++){let i=new Kn(new Fn({map:e,color:"#cfd8ea",transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,this.sparkGroup.add(i),this.smoke.push({sprite:i,life:0,maxLife:.55,vx:0,vy:0,vz:0})}}_spawnSpark(e,t,n,i,r,o,a="#ffd25a"){let l=this.sparks.find(c=>c.life<=0);l&&(l.life=.28+Math.random()*.24,l.maxLife=l.life,l.vx=i,l.vy=r,l.vz=o,l.sprite.position.set(e,t,n),l.sprite.material.color.set(a),l.sprite.scale.set(.36,.36,1),l.sprite.visible=!0)}_spawnSmoke(e,t,n,i,r,o){let a=this.smoke.find(l=>l.life<=0);a&&(a.life=.38+Math.random()*.26,a.maxLife=a.life,a.vx=i,a.vy=r,a.vz=o,a.sprite.position.set(e,t,n),a.sprite.scale.set(.58,.58,1),a.sprite.visible=!0)}_updateParticles(e){for(let t of this.sparks){if(t.life<=0)continue;if(t.life-=e,t.life<=0){t.sprite.visible=!1;continue}t.vy-=14*e,t.sprite.position.x+=t.vx*e,t.sprite.position.y+=t.vy*e,t.sprite.position.z+=(t.vz+this.speedMs*.35)*e;let n=t.life/t.maxLife;t.sprite.material.opacity=n,t.sprite.scale.setScalar(.18+n*.32)}for(let t of this.smoke){if(t.life<=0)continue;if(t.life-=e,t.life<=0){t.sprite.visible=!1;continue}t.sprite.position.x+=t.vx*e,t.sprite.position.y+=t.vy*e,t.sprite.position.z+=(t.vz+this.speedMs*.65)*e;let n=t.life/t.maxLife;t.sprite.material.opacity=n*.36,t.sprite.scale.setScalar(.55+(1-n)*1.5)}if(this.shockwaveRingT>0){this.shockwaveRingT=Math.max(0,this.shockwaveRingT-e*1.9);let t=1-this.shockwaveRingT;this.shockwaveMesh.visible=this.shockwaveRingT>0,this.shockwaveMesh.position.set(this.playerX,this.playerY+.7,.6),this.shockwaveMesh.scale.setScalar(.7+t*4.2),this.shockwaveMesh.material.opacity=this.shockwaveRingT*.88}}_ensureEnvMap(e){this.envMapCache[e]||(this.envMapCache[e]=a0(this.renderer,An[e]||An.night)),this.scene.environment=this.envMapCache[e]}applyTheme(e){this.themeId=An[e]?e:"night";let t=An[this.themeId];this._ensureEnvMap(this.themeId),this.world.applyTheme(this.themeId),this.hemi.color.set(t.hemiSky),this.hemi.groundColor.set(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.ambient.color.set(t.ambientColor),this.ambient.intensity=t.ambientIntensity,this.sun.color.set(t.sunColor),this.sun.intensity=t.sunIntensity,this.sun.position.set(...t.sunPos),this.rim.color.set(t.rimColor),this.rim.intensity=t.rimIntensity,this.rim.position.set(...t.rimPos),this.renderer.setClearColor(t.fogColor)}setQuality(e){this.quality=e;let t=window.devicePixelRatio||1;e==="low"?this.renderer.setPixelRatio(1):e==="med"?this.renderer.setPixelRatio(Math.min(t,1.25)):e==="high"?this.renderer.setPixelRatio(Math.min(t,1.75)):(this.adaptiveDpr=Math.min(t,1.35),this.renderer.setPixelRatio(this.adaptiveDpr)),this.resize()}resize(){let e=Math.max(1,this.container.clientWidth||window.innerWidth),t=Math.max(1,this.container.clientHeight||window.innerHeight);this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width=`${e}px`,this.renderer.domElement.style.height=`${t}px`;let n=e/t;this.camera.aspect=n,this.baseFov=n<1?Math.min(82,62/Math.pow(n,.36)):62,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}setPlayerCar(e,t={}){this.playerCar&&this.scene.remove(this.playerCar.root),this.customPlayerCar=null,this.playerCar=qu(e,t),this.playerCar.root.position.set(0,0,0),this.scene.add(this.playerCar.root),this.upgrades=t.upgrades||{engine:0,turbo:0,handling:0,brakes:0}}setCustomGLBCar(e){this.playerCar&&this.scene.remove(this.playerCar.root),this.customPlayerCar=e,this.playerCar=e,this.playerCar.root.position.set(0,0,0),this.scene.add(this.playerCar.root)}_buildRivalCar(e){if(this.rivalCar&&(this.scene.remove(this.rivalCar.root),this.rivalCar=null),this.mode!=="duel")return;let t=en.filter(i=>i.id!==e),n=t[Math.floor(Math.random()*t.length)];this.rivalCar=qu(n.id,{paintHex:"#ff2ba6",rimStyle:"chrome",glowHex:"#ff2ba6"}),this.rivalS=26,this.rivalLaneX=mt.LANE_CENTERS[2],this.rivalTargetX=mt.LANE_CENTERS[2],this.rivalSpeedMs=70,this.scene.add(this.rivalCar.root)}resetRunState(){this.playerS=0,this.playerX=mt.LANE_CENTERS[1],this.playerY=0,this.playerVy=0,this.airborne=!1,this.airTime=0,this.airSpinAngle=0,this.airSpinRate=0,this.playerVx=0,this.speedMs=0,this.gear=1,this.rpmNorm=.14,this.nitro=100,this.nitroMax=100,this.nitroLevel=0,this.shockwaveActive=!1,this.steerVisual=0,this.bodyRoll=0,this.bodyPitch=0,this.camShake=0,this.camX=this.playerX*.72,this.camFovCurrent=this.baseFov||62,this.score=0,this.combo=0,this.comboTimer=0,this.nearMisses=0,this.knockdowns=0,this.maxSpeedKmh=0,this.lives=3,this.invulnTimer=0,this.driftAmount=0,this.raceTime=0,this.countdownTimer=0,this.lastBeepStep=4,this.scrapeCooldown=0,this.finishS=this.mode==="duel"?Ku:null,this.rivalS=24,this.rivalLaneX=mt.LANE_CENTERS[2],this.rivalTargetX=mt.LANE_CENTERS[2],this.rivalSpeedMs=68,this.nextRampS=145,this.nextBottleS=75;for(let e of this.activeTraffic)e.mesh.root.visible=!1,this.trafficPool.push(e);this.activeTraffic=[];for(let e of this.knockedTraffic)e.mesh.root.visible=!1,e.mesh.root.rotation.set(0,0,0),this.trafficPool.push(e);this.knockedTraffic=[];for(let e of this.ramps)e.mesh.visible=!1,e.s=-999,e.triggered=!1;for(let e of this.bottles)e.mesh.visible=!1,e.s=-999,e.collected=!0;for(let e of this.tailTrails)e.visible=!1;this.shockwaveMesh.visible=!1,this.shockwaveRingT=0}triggerShockwaveAttempt(){return this.state!=="racing"?!1:this.shockwaveActive?!0:this.nitro>=this.nitroMax*.65&&this.speedMs>15?(this.shockwaveActive=!0,this.shockwaveRingT=1,this.camShake=Math.max(this.camShake,.45),this.cb.onShockwave?.(),!0):!1}enterGarage(){this.state="garage",this.resetRunState(),this.world.setGarageMode(!0),this.trafficGroup.visible=!1,this.propsGroup.visible=!1,this.rivalCar&&(this.rivalCar.root.visible=!1),this.playerCar&&(this.playerCar.root.position.set(0,0,0),this.playerCar.root.rotation.set(0,0,0),this.playerCar.bodyTilt.rotation.set(0,0,0),this.playerCar.root.visible=!0,this.playerCar.setNitro(0,0),this.playerCar.setBraking(!1)),this.garageAutoSpin=!0}startRace(e,t={engine:0,turbo:0,handling:0,brakes:0}){this.mode=e||"rush",this.upgrades=t,this.resetRunState();let n=this.playerCar.spec.physics;this.nitro=n.nitroCapacity+t.turbo*16,this.nitroMax=this.nitro,this.world.setGarageMode(!1),this.trafficGroup.visible=!0,this.propsGroup.visible=!0,this._buildRivalCar(this.playerCar.spec.id),this.rivalCar&&(this.rivalCar.root.visible=!0);for(let i=62;i<330;i+=42)this._spawnTrafficWave(i,this.mode==="duel"?1:2);this._scheduleRampsAndBottles(),this.state="countdown",this.countdownTimer=3,this.lastBeepStep=4,this.camX=this.playerX*.72,this.playerCar&&(this.playerCar.root.visible=!0,this.playerCar.root.position.set(this.playerX,0,0),this.playerCar.root.rotation.set(0,0,0)),this.world.update(this.playerS,this.finishS),this._syncTrafficVisuals(),this._syncRampsAndBottles(0)}cycleCamera(){return this.camMode=(this.camMode+1)%4,["CHASE LOW","CHASE WIDE","HOOD CAM","BUMPER CAM"][this.camMode]}pause(){(this.state==="racing"||this.state==="countdown")&&(this.prevState=this.state,this.state="paused")}resume(){this.state==="paused"&&(this.state=this.prevState||"racing")}_getEffectivePhysics(){let e=this.playerCar.spec.physics,t=this.upgrades||{engine:0,turbo:0,handling:0,brakes:0};return{maxSpeedMs:(e.maxSpeedKmh+t.engine*14)/3.6,accelRate:e.accelRate*(1+t.engine*.08),brakeRate:e.brakeRate*(1+t.brakes*.12),steerSpeed:e.steerSpeed*(1+t.handling*.07),grip:Math.min(.99,e.grip+t.handling*.015),nitroPower:e.nitroPower+t.turbo*.05,shockwavePower:(e.shockwavePower||1.46)+t.turbo*.06,nitroDrain:e.nitroDrain*Math.max(.75,1-t.turbo*.06),nitroRegen:e.nitroRegen+t.turbo*1.1,gears:e.gears,redlineRpm:e.redlineRpm}}_scheduleRampsAndBottles(){for(;this.nextRampS<this.playerS+mt.MAX_Z_AHEAD-10;){let e=this.ramps.find(t=>t.s<this.playerS+mt.MIN_Z_BEHIND);if(!e)break;if(!Zo(this.nextRampS)&&!Zo(this.nextRampS+25)){let t=Math.floor(Math.random()*mt.LANES);e.s=this.nextRampS,e.x=mt.LANE_CENTERS[t],e.triggered=!1,e.mesh.visible=!0}this.nextRampS+=155+Math.random()*85}for(;this.nextBottleS<this.playerS+mt.MAX_Z_AHEAD-10;){let e=this.bottles.find(n=>n.collected||n.s<this.playerS+mt.MIN_Z_BEHIND);if(!e)break;let t=Math.floor(Math.random()*mt.LANES);e.s=this.nextBottleS,e.x=mt.LANE_CENTERS[t],e.collected=!1,e.mesh.visible=!0,this.nextBottleS+=62+Math.random()*44}}_syncRampsAndBottles(e){for(let t of this.ramps){let n=t.s-this.playerS,i=n>=mt.MIN_Z_BEHIND-8&&n<=mt.MAX_Z_AHEAD;if(t.mesh.visible=i,i){let r=this.world.sampleOffset(n),o=Math.cos(r.yaw),a=Math.sin(r.yaw);t.mesh.position.set(r.x+t.x*o,r.y,-n+t.x*a),t.mesh.rotation.set(r.pitch*.5,-r.yaw,0)}if(this.state==="racing"&&!t.triggered&&Math.abs(this.playerX-t.x)<1.85){let r=this.playerS-(t.s-5.75);if(r>=0&&r<=11.8&&this.playerY<2.6){let o=r/11.5*2.05;this.playerY<o&&(this.playerY=o),r>9.6&&this.speedMs>28&&(t.triggered=!0,this.airborne=!0,this.airTime=0,this.playerVy=Math.min(14.5,6.8+this.speedMs*.088),this.airSpinRate=Math.abs(this.input.steer)>.65?Math.sign(this.input.steer)*Math.PI*2.1:0,this.airSpinAngle=0,this.nitro=Math.min(this.nitroMax,this.nitro+18),this.cb.onJump?.())}}}for(let t of this.bottles){if(t.collected){t.mesh.visible=!1;continue}let n=t.s-this.playerS,i=n>=mt.MIN_Z_BEHIND&&n<=mt.MAX_Z_AHEAD;if(t.mesh.visible=i,i){let r=this.world.sampleOffset(n),o=Math.cos(r.yaw),a=Math.sin(r.yaw),l=.95+Math.sin(this.time*4.2+t.s*.1)*.22;t.mesh.position.set(r.x+t.x*o,r.y+l,-n+t.x*a),t.mesh.rotation.y+=e*3.2}if(this.state==="racing"&&Math.abs(this.playerS-t.s)<3.6&&Math.abs(this.playerX-t.x)<1.75&&this.playerY<2.5){t.collected=!0,t.mesh.visible=!1;let r=t.gold?50:25;this.nitro=Math.min(this.nitroMax,this.nitro+r),this.score+=t.gold?400:150;for(let o=0;o<10;o++)this._spawnSpark(this.playerX,.85,-1,(Math.random()-.5)*7,2+Math.random()*4,(Math.random()-.5)*4,t.gold?"#ffd230":"#00f2ff");this.cb.onPickup?.({gold:t.gold,add:r})}}}_getOrCreateTraffic(e){let t=this.trafficPool.findIndex(r=>r.type.id===e.id);if(t>=0){let r=this.trafficPool.splice(t,1)[0];return r.mesh.root.visible=!0,r.mesh.root.rotation.set(0,0,0),r.mesh.setSignal(0,!1),r}let n=Ec[Math.floor(Math.random()*Ec.length)],i=y0(e,n);return this.trafficGroup.add(i.root),{type:e,mesh:i,s:0,x:0,lane:0,targetLane:0,speedMs:30,nearMissed:!1,signalTimer:0,cooldown:0}}_spawnTrafficWave(e,t=2){let n=[0,1,2,3];for(let o=n.length-1;o>0;o--){let a=Math.floor(Math.random()*(o+1));[n[o],n[a]]=[n[a],n[o]]}let i=Math.min(3,Math.max(1,t)),r=0;for(let o of n){if(r>=i)break;let a=mt.LANE_CENTERS[o];if(this.activeTraffic.some(p=>Math.abs(p.x-a)<2.3&&Math.abs(p.s-e)<28)||this.ramps.some(p=>Math.abs(p.x-a)<2.2&&Math.abs(p.s-e)<18))continue;let h=Pv();if(h.id==="bus"&&o<2)continue;let u=h.speedMin+Math.random()*(h.speedMax-h.speedMin),d=(3-o)*7,f=this._getOrCreateTraffic(h);f.lane=o,f.targetLane=o,f.x=a,f.s=e+(Math.random()-.5)*6,f.speedMs=(u+d)/3.6,f.nearMissed=!1,f.signalTimer=0,f.cooldown=3+Math.random()*5,this.activeTraffic.push(f),r++}}_updateTraffic(e){let t=this.mode==="cruise"?9:this.mode==="duel"?8:Math.min(18,10+Math.floor(this.playerS/900));if(this.activeTraffic.length<t){let i=this.activeTraffic.reduce((o,a)=>Math.max(o,a.s),this.playerS+145),r=Math.max(this.playerS+250,i+30+Math.random()*20);r<this.playerS+345&&this._spawnTrafficWave(r,this.mode==="rush"&&this.playerS>1200?2:1)}let n=Math.floor(this.time*4.5)%2===0;for(let i=this.activeTraffic.length-1;i>=0;i--){let r=this.activeTraffic[i];if(r.s+=r.speedMs*e,r.cooldown-=e,r.signalTimer<=0&&r.lane===r.targetLane&&r.cooldown<=0&&r.type.id!=="bus"){let o=r.s-this.playerS;if(o>50&&o<200&&Math.random()<e*.16){let a=Math.random()<.5?-1:1,l=r.lane+a;if(l>=0&&l<mt.LANES){let c=mt.LANE_CENTERS[l],h=this.activeTraffic.some(d=>d!==r&&Math.abs(d.x-c)<2.3&&Math.abs(d.s-r.s)<24),u=this.activeTraffic.filter(d=>d!==r&&Math.abs(d.s-r.s)<16).length;!h&&u<2&&(r.targetLane=l,r.signalTimer=1.05)}}r.cooldown=4+Math.random()*4}if(r.signalTimer>0)r.signalTimer-=e,r.mesh.setSignal(r.targetLane-r.lane,n);else if(r.targetLane!==r.lane){let o=mt.LANE_CENTERS[r.targetLane],a=o-r.x,l=Math.sign(a)*Math.min(Math.abs(a),2.5*e);r.x+=l,r.mesh.setSignal(Math.sign(a),n),Math.abs(o-r.x)<.04&&(r.x=o,r.lane=r.targetLane,r.mesh.setSignal(0,!1))}r.s<this.playerS+mt.MIN_Z_BEHIND-8&&(r.mesh.root.visible=!1,this.trafficPool.push(r),this.activeTraffic.splice(i,1))}for(let i=this.knockedTraffic.length-1;i>=0;i--){let r=this.knockedTraffic[i];r.life-=e,r.vy-=22*e,r.mesh.root.position.x+=r.vx*e,r.mesh.root.position.y+=r.vy*e,r.mesh.root.position.z+=r.vz*e,r.mesh.root.rotation.x+=r.rx*e,r.mesh.root.rotation.y+=r.ry*e,r.mesh.root.rotation.z+=r.rz*e,r.life<=0&&(r.mesh.root.visible=!1,r.mesh.root.rotation.set(0,0,0),this.trafficPool.push(r),this.knockedTraffic.splice(i,1))}}_syncTrafficVisuals(){for(let e of this.activeTraffic){let t=e.s-this.playerS,n=t>=mt.MIN_Z_BEHIND-4&&t<=mt.MAX_Z_AHEAD+4;if(e.mesh.root.visible=n,!n)continue;let i=this.world.sampleOffset(t),r=Math.cos(i.yaw),o=Math.sin(i.yaw);e.mesh.root.position.set(i.x+e.x*r,i.y,-t+e.x*o),e.mesh.root.rotation.set(i.pitch*.6,-i.yaw,0)}}_updateRival(e){if(!this.rivalCar||this.mode!=="duel")return;let t=this.rivalS-this.playerS,n=this.playerCar.spec.physics.maxSpeedKmh/3.6*.91,i=Math.max(-13,Math.min(12,-t*.085)),r=Math.max(48,n+i);if(this.rivalSpeedMs+=(r-this.rivalSpeedMs)*Math.min(1,e*1.4),this.rivalS+=this.rivalSpeedMs*e,this.activeTraffic.find(h=>Math.abs(h.x-this.rivalLaneX)<2.2&&h.s>this.rivalS&&h.s-this.rivalS<44)){let h=this.rivalLaneX,u=-1;for(let d of mt.LANE_CENTERS){let f=this.activeTraffic.filter(p=>Math.abs(p.x-d)<2.1&&p.s>this.rivalS-4).reduce((p,x)=>Math.min(p,x.s-this.rivalS),999);f>u&&(u=f,h=d)}this.rivalTargetX=h}let a=this.rivalTargetX-this.rivalLaneX;this.rivalLaneX+=Math.sign(a)*Math.min(Math.abs(a),6.5*e);let l=this.rivalS-this.playerS,c=l>=mt.MIN_Z_BEHIND&&l<=mt.MAX_Z_AHEAD;if(this.rivalCar.root.visible=c,c){let h=this.world.sampleOffset(l),u=Math.cos(h.yaw),d=Math.sin(h.yaw);this.rivalCar.root.position.set(h.x+this.rivalLaneX*u,h.y,-l+this.rivalLaneX*d),this.rivalCar.root.rotation.set(h.pitch*.6,-h.yaw-a*.035,0),this.rivalCar.spinWheels(this.rivalSpeedMs*e,-a*.08),this.rivalCar.setNitro(t<-18?2:t<-5?1:0,this.time)}}_checkCollisionsAndNearMisses(e){let t=this.playerCar.spec.width*.44,n=this.playerCar.spec.length*.46,i=mt.ROAD_WIDTH/2-t+.02;this.scrapeCooldown=Math.max(0,this.scrapeCooldown-e),this.playerX<-i?(this.playerX=-i,this.playerVx<-1&&(this.playerVx=Math.abs(this.playerVx)*.25,this.speedMs*=.96,this.camShake=Math.max(this.camShake,.22),this.scrapeCooldown<=0&&(this.cb.onCrash?.(.35),this.scrapeCooldown=.25)),Math.random()<.75&&this._spawnSpark(this.playerX-t,this.playerY+.45,.4,2+Math.random()*4,2+Math.random()*3,2)):this.playerX>i&&(this.playerX=i,this.playerVx>1&&(this.playerVx=-Math.abs(this.playerVx)*.25,this.speedMs*=.96,this.camShake=Math.max(this.camShake,.22),this.scrapeCooldown<=0&&(this.cb.onCrash?.(.35),this.scrapeCooldown=.25)),Math.random()<.75&&this._spawnSpark(this.playerX+t,this.playerY+.45,.4,-(2+Math.random()*4),2+Math.random()*3,2));for(let r=this.activeTraffic.length-1;r>=0;r--){let o=this.activeTraffic[r],a=o.type.width*.45,l=o.type.length*.47,c=Math.abs(this.playerX-o.x),h=Math.abs(this.playerS-o.s),u=t+a-c,d=n+l-h;if(!(this.playerY>o.type.height*.85)){if(u>0&&d>0){if(this.shockwaveActive){this.activeTraffic.splice(r,1);let f=(o.x>=this.playerX?1:-1)||1;o.vx=f*(14+Math.random()*8),o.vy=9+Math.random()*6,o.vz=-18,o.rx=(Math.random()-.5)*9,o.ry=f*7,o.rz=f*10,o.life=1.1,this.knockedTraffic.push(o),this.knockdowns+=1,this.score+=500,this.nitro=Math.min(this.nitroMax,this.nitro+12),this.camShake=Math.max(this.camShake,.42);for(let p=0;p<22;p++)this._spawnSpark(o.x,.7,-2,(Math.random()-.5)*14,3+Math.random()*7,(Math.random()-.5)*8,p%2===0?"#e640ff":"#ffe27a");this.cb.onKnockdown?.({count:this.knockdowns});continue}if(u<d*.65){let f=this.playerX>=o.x?1:-1;this.playerX+=f*(u+.16),this.playerVx=f*6.5,this.speedMs*=.86,this.camShake=Math.max(this.camShake,.38);for(let p=0;p<10;p++)this._spawnSpark(this.playerX-f*t,.55,(Math.random()-.5)*1.6,f*(2+Math.random()*5),2+Math.random()*4,(Math.random()-.5)*3);this.invulnTimer<=0&&(this.cb.onCrash?.(.55),this.combo=0,this.invulnTimer=.55)}else{this.playerS=o.s-(n+l)-.65;let f=this.speedMs;this.speedMs=Math.min(this.speedMs*.42,o.speedMs*.82),this.camShake=Math.max(this.camShake,.65);for(let p=0;p<18;p++)this._spawnSpark(this.playerX+(Math.random()-.5)*1.4,.6,-n,(Math.random()-.5)*9,3+Math.random()*5,2+Math.random()*5,p%3===0?"#ff6a22":"#ffe27a");if(this.invulnTimer<=0){let p=f-o.speedMs>18;this.cb.onCrash?.(p?1:.72),this.combo=0,this.comboTimer=0,this.invulnTimer=1.25,this.mode==="rush"&&p&&(this.lives-=1,this.lives<=0&&(this.state="gameover",this.cb.onFinish?.({won:!1,reason:"crash"})))}}o.nearMissed=!0}else if(!o.nearMissed&&this.speedMs>28&&this.playerS>o.s+l*.6&&c<t+a+1.15&&this.playerS-o.s<l+n+5.2){o.nearMissed=!0,this.nearMisses+=1,this.combo=Math.min(12,this.combo+1),this.comboTimer=4.2;let f=200*this.combo;this.score+=f,this.nitro=Math.min(this.nitroMax,this.nitro+15),this.camShake=Math.max(this.camShake,.14),this.cb.onNearMiss?.({pts:f,combo:this.combo})}}}}_updateTaillightTrails(e){if(!this.playerCar||this.state!=="racing"||this.camMode>=2){for(let o of this.tailTrails)o.visible=!1;return}let t=Math.max(0,Math.min(.82,(e-165)/210+(this.nitroLevel===2?.45:this.nitroLevel===1?.22:0))),n=.65+e/420*1.45+(this.nitroLevel===2?.75:0),i=this.nitroLevel===2?"#e240ff":this.nitroLevel===1?"#00d8ff":"#ff1f3a",r=this.playerCar.tailPos||[[-.6,.7,2.3],[.6,.7,2.3]];for(let o=0;o<2;o++){let a=this.tailTrails[o];if(a.visible=t>.04,!a.visible)continue;let[l,c,h]=r[o];a.position.set(this.playerX+l,this.playerY+c,h+3.1*n),a.scale.set(this.nitroLevel===2?1.55:1,1,n),a.material.color.set(i),a.material.opacity=t}}_updateGarageCamera(e){this.garageAutoSpin&&(this.garageTargetYaw+=e*.34),this.garageYaw+=(this.garageTargetYaw-this.garageYaw)*Math.min(1,e*6.5);let t=this.camera.aspect||1.6,n=t<.7?this.garageDist*1.62:t<1?this.garageDist*1.32:this.garageDist,i=Math.sin(this.garageYaw)*Math.cos(this.garagePitch)*n,r=Math.sin(this.garagePitch)*n+.82,o=Math.cos(this.garageYaw)*Math.cos(this.garagePitch)*n;this.camera.position.set(i,r,o),this.camera.lookAt(0,.62,.06),this.camera.fov=t<.7?56:t<1?50:42,this.camera.updateProjectionMatrix(),this.playerCar&&(this.playerCar.root.rotation.y=0,this.playerCar.root.position.y=Math.sin(this.time*1.6)*.008)}_updateRaceCamera(e,t){let n=Ko(this.playerS),i=Math.min(1,t/420),r=this.nitroLevel===2?18:this.nitroLevel===1?11:0,o=this.baseFov+i*11+r+(this.airborne?5:0);this.camFovCurrent+=(o-this.camFovCurrent)*Math.min(1,e*6.2),this.camera.fov=this.camFovCurrent,this.camera.updateProjectionMatrix(),this.camShake=Math.max(0,this.camShake-e*1.9);let a=(Math.random()-.5)*this.camShake*.44,l=(Math.random()-.5)*this.camShake*.3;if(this.camMode===2)this.camera.position.set(this.playerX+a*.4,this.playerY+1.18+l*.4,-.35),this.camera.lookAt(this.playerX+n*240,this.playerY+.96,-34),this.camera.rotation.z=-this.bodyRoll*.25,this.playerCar&&(this.playerCar.root.visible=!0);else if(this.camMode===3)this.camera.position.set(this.playerX+a*.4,this.playerY+.68+l*.4,-1.95),this.camera.lookAt(this.playerX+n*260,this.playerY+.72,-38),this.camera.rotation.z=-this.bodyRoll*.22,this.playerCar&&(this.playerCar.root.visible=!1);else{this.playerCar&&(this.playerCar.root.visible=!0);let c=this.nitroLevel===2?1.05:this.nitroLevel===1?.65:0,h=(this.camMode===0?6.2:8.1)+c,u=(this.camMode===0?2.4:3.45)+this.playerY*.62,d=this.playerX*.88-this.steerVisual*.45;this.camX+=(d-this.camX)*Math.min(1,e*8.5),this.camera.position.set(this.camX+a,u+l,h),this.camera.lookAt(this.playerX*.96+n*150,this.playerY*.5+.55,-24),this.camera.rotation.z=-this.bodyRoll*.36}}tick(e){let t=Math.min(e,.05);if(this.time+=t,this.quality==="auto"&&this.state==="racing"&&(this.fpsSamples.push(e>0?1/e:60),this.fpsSamples.length>=45)){let E=this.fpsSamples.reduce((M,y)=>M+y,0)/this.fpsSamples.length;this.fpsSamples.length=0,E<36&&this.adaptiveDpr>.9?(this.adaptiveDpr=Math.max(.85,this.adaptiveDpr-.15),this.renderer.setPixelRatio(this.adaptiveDpr)):E>56&&this.adaptiveDpr<Math.min(window.devicePixelRatio||1,1.4)&&(this.adaptiveDpr=Math.min(window.devicePixelRatio||1,1.4,this.adaptiveDpr+.1),this.renderer.setPixelRatio(this.adaptiveDpr))}if(this.state==="garage")return this._updateGarageCamera(t),this.renderer.render(this.scene,this.camera),null;if(this.state==="countdown"){this.countdownTimer-=t;let E=Math.ceil(this.countdownTimer);E<this.lastBeepStep&&E>=1&&(this.lastBeepStep=E,this.cb.onCountdown?.(E));let M=Math.max(this.input.gas,this.input.autoGas?.5:0);return this.rpmNorm=.22+M*.65*Math.abs(Math.sin(this.time*14)),this.countdownTimer<=0&&(this.state="racing",this.cb.onCountdown?.(0)),this._updateRaceCamera(t,0),this.renderer.render(this.scene,this.camera),this.getHudSnapshot()}if(this.state==="paused"||this.state==="gameover"||this.state==="victory")return this._updateParticles(t*.3),(this.state==="victory"||this.state==="gameover")&&(this.speedMs=Math.max(0,this.speedMs-14*t),this.playerS+=this.speedMs*t,this.world.update(this.playerS,this.finishS),this._syncTrafficVisuals()),this.renderer.render(this.scene,this.camera),this.getHudSnapshot();this.raceTime+=t;let n=this._getEffectivePhysics(),i=this.input.brake>.2?0:this.input.autoGas?1:this.input.gas,r=this.input.brake>.1&&!this.airborne;(r||this.nitro<=1.2)&&(this.shockwaveActive=!1),this.shockwaveActive?(this.nitroLevel=2,this.nitro=Math.max(0,this.nitro-n.nitroDrain*1.42*t),this.nitro<=.5&&(this.shockwaveActive=!1)):this.input.nitro&&this.nitro>1.5&&this.speedMs>12&&!r?(this.nitroLevel=1,this.nitro=Math.max(0,this.nitro-n.nitroDrain*t)):(this.nitroLevel=0,this.nitro=Math.min(this.nitroMax,this.nitro+n.nitroRegen*t));let o=this.nitroLevel===2?n.shockwavePower:this.nitroLevel===1?n.nitroPower:1,a=n.maxSpeedMs*o;if(r)this.speedMs-=n.brakeRate*this.input.brake*t;else if(i>.05||this.shockwaveActive){let E=Math.min(1,this.speedMs/a),M=this.nitroLevel===2?2.15:this.nitroLevel===1?1.58:1,y=n.accelRate*(1-E*.7)*M*Math.max(i,this.shockwaveActive?1:0);this.speedMs+=y*t}else this.speedMs-=(4.5+this.speedMs*.1)*t;this.speedMs=Math.max(0,Math.min(a,this.speedMs));let l=this.speedMs*3.6;this.maxSpeedKmh=Math.max(this.maxSpeedKmh,l);let c=this.input.steer,h=(this.airborne?.35:1)*(.45+.55*Math.min(1,this.speedMs/28)),u=this.airborne?0:Ko(this.playerS)*this.speedMs*this.speedMs*.22,d=c*n.steerSpeed*h,f=1-Math.exp(-(r?7.5:11.5)*n.grip*t);if(this.playerVx+=(d-this.playerVx)*f,this.playerX+=(this.playerVx-u)*t,this.playerS+=this.speedMs*t,this.airborne&&(this.airTime+=t,this.playerVy-=21.5*t,this.playerY+=this.playerVy*t,this.airSpinRate!==0&&(this.airSpinAngle+=this.airSpinRate*t,Math.abs(this.airSpinAngle)>=Math.PI*2&&(this.airSpinAngle=0,this.airSpinRate=0)),this.playerY<=0)){this.playerY=0,this.playerVy=0,this.airborne=!1,this.airSpinAngle=0,this.airSpinRate=0,this.camShake=Math.max(this.camShake,.36);let E=Math.round(350+this.airTime*420);this.score+=E,this.nitro=Math.min(this.nitroMax,this.nitro+16);for(let M=0;M<14;M++)this._spawnSpark(this.playerX+(Math.random()-.5)*1.6,.2,(Math.random()-.5)*2,(Math.random()-.5)*8,2+Math.random()*4,2,"#00f2ff");this.cb.onLanding?.({pts:E,airTime:this.airTime})}this.score+=this.speedMs*(this.nitroLevel===2?.85:this.nitroLevel===1?.55:.3)*t*(1+Math.min(this.combo,8)*.15),this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=0)),this.invulnTimer>0?(this.invulnTimer-=t,this.playerCar.root.visible=Math.floor(this.invulnTimer*18)%2===0):this.playerCar.root.visible=!0,this.steerVisual+=(c-this.steerVisual)*Math.min(1,t*11);let p=this.steerVisual*(.044+Math.min(.03,l/6500)),x=this.airborne?Math.max(-.24,Math.min(.32,this.playerVy*.028)):r?-.048:this.nitroLevel===2?.052:this.nitroLevel===1?.036:i*.015;this.bodyRoll+=(p-this.bodyRoll)*Math.min(1,t*10),this.bodyPitch+=(x-this.bodyPitch)*Math.min(1,t*9),this.playerCar.root.position.set(this.playerX,this.playerY,0),this.playerCar.root.rotation.y=-this.steerVisual*.13+this.airSpinAngle,this.playerCar.bodyTilt.rotation.set(this.bodyPitch,0,this.bodyRoll),this.playerCar.shadow.position.y=.015-this.playerY;let m=Math.max(.42,1-this.playerY*.14);if(this.playerCar.shadow.scale.set(m,m,1),this.playerCar.underglow.position.y=.025-this.playerY,this.playerCar.spinWheels(this.speedMs*t,-this.steerVisual*.34),this.playerCar.setNitro(this.nitroLevel,this.time),this.playerCar.setBraking(r),this.driftAmount=this.airborne?0:Math.max(0,(Math.abs(this.steerVisual)-.55)*1.45*(l/180)+(r&&l>120?.6:0)),this.driftAmount>.25&&Math.random()<this.driftAmount*.65)for(let E of[-1,1])this._spawnSmoke(this.playerX+E*.82,.18,1.4,-this.playerVx*.25,.8+Math.random()*.5,2);let g=n.gears,S=1;for(let E=1;E<g.length;E++)l>=g[E]*.94&&E<6&&(S=E+1);this.gear=S;let b=g[S-1]*.85,_=Math.max(b+10,g[S]*(this.nitroLevel>0?1.18:1.02));if(this.rpmNorm=Math.max(.14,Math.min(1,(l-b)/(_-b))),this._scheduleRampsAndBottles(),this._updateTraffic(t),this._updateRival(t),this._checkCollisionsAndNearMisses(t),this.world.update(this.playerS,this.finishS),this._syncTrafficVisuals(),this._syncRampsAndBottles(t),this._updateTaillightTrails(l),this._updateParticles(t),this._updateRaceCamera(t,l),this.mode==="duel"&&this.finishS!==null&&this.playerS>=this.finishS){let E=this.playerS>=this.rivalS;this.state="victory",this.cb.onFinish?.({won:E,reason:"finish",time:this.raceTime})}else this.mode==="duel"&&this.finishS!==null&&this.rivalS>=this.finishS&&(this.state="gameover",this.cb.onFinish?.({won:!1,reason:"rival_won",time:this.raceTime}));return this.renderer.render(this.scene,this.camera),this.getHudSnapshot()}getHudSnapshot(){let e=this.speedMs*3.6;return{state:this.state,mode:this.mode,speedKmh:e,gear:this.gear,rpmNorm:this.rpmNorm,nitro:this.nitro,nitroMax:this.nitroMax||100,nitroLevel:this.nitroLevel,shockwaveReady:!this.shockwaveActive&&this.nitro>=(this.nitroMax||100)*.65,score:Math.floor(this.score),distanceKm:this.playerS/1e3,combo:this.combo,nearMisses:this.nearMisses,knockdowns:this.knockdowns,lives:this.lives,maxSpeedKmh:Math.floor(this.maxSpeedKmh),driftAmount:this.driftAmount,throttle:this.input.autoGas?1:this.input.gas,inTunnel:Zo(this.playerS),airborne:this.airborne,countdownTimer:this.countdownTimer,duelGapM:this.mode==="duel"?this.playerS-this.rivalS:0,duelProgress:this.mode==="duel"?Math.min(1,this.playerS/Ku):0,rivalProgress:this.mode==="duel"?Math.min(1,this.rivalS/Ku):0,raceTime:this.raceTime}}};var Jo={v12:{idleHz:52,maxHz:295,bankRatio:1.5,subRatio:.5,harmonics:[0,.95,.72,.92,.45,.35,.58,.22,.18,.28,.12,.14],lowRes:190,midRes:980,highRes:2850,drive:2.2,turbo:0,flutter:0,crackle:.85},w16:{idleHz:38,maxHz:195,bankRatio:1.333,subRatio:.5,harmonics:[0,1,.85,.55,.72,.3,.42,.18,.25,.12,.14,.08],lowRes:135,midRes:640,highRes:1950,drive:2.8,turbo:.55,flutter:.45,crackle:.55},v8_flat:{idleHz:46,maxHz:255,bankRatio:1.25,subRatio:.5,harmonics:[0,.9,.95,.48,.82,.34,.52,.24,.32,.14,.18,.1],lowRes:175,midRes:860,highRes:2600,drive:2.7,turbo:.32,flutter:.35,crackle:.9},flat6:{idleHz:48,maxHz:278,bankRatio:1.5,subRatio:.5,harmonics:[0,.85,.62,1,.42,.55,.72,.28,.22,.36,.16,.18],lowRes:180,midRes:1080,highRes:3150,drive:2.5,turbo:0,flutter:0,crackle:.75},rb26:{idleHz:44,maxHz:245,bankRatio:1.498,subRatio:.502,harmonics:[0,.92,.68,.88,.38,.44,.6,.24,.18,.28,.12,.12],lowRes:165,midRes:820,highRes:2450,drive:2.4,turbo:.72,flutter:.88,crackle:.78},"2jz":{idleHz:39,maxHz:218,bankRatio:1.5,subRatio:.5,harmonics:[0,1,.74,.9,.36,.48,.54,.22,.16,.22,.1,.09],lowRes:145,midRes:720,highRes:2150,drive:2.9,turbo:.95,flutter:1,crackle:.92},rotary:{idleHz:56,maxHz:325,bankRatio:2,subRatio:.5,harmonics:[0,.8,.98,.65,.85,.48,.68,.38,.45,.28,.24,.2],lowRes:215,midRes:1220,highRes:3400,drive:3.1,turbo:.6,flutter:.75,crackle:1}};function x0(s=2.6){let t=new Float32Array(2048);for(let n=0;n<2048;n++){let i=n*2/2048-1,r=i+.08*i*i;t[n]=Math.tanh(r*s)}return t}var vc=class{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.initialized=!1,this.engineType="v12",this.waves={},this.lastGear=1,this.lastThrottle=0,this.shiftDip=0,this.burbleCooldown=0,this.inTunnel=!1}unlock(){if(!this.initialized){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-10,this.compressor.knee.value=14,this.compressor.ratio.value=5,this.compressor.attack.value=.004,this.compressor.release.value=.14,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.52,this.compressor.connect(this.master).connect(this.ctx.destination);for(let[u,d]of Object.entries(Jo)){let f=new Float32Array(d.harmonics.length),p=new Float32Array(d.harmonics);this.waves[u]=this.ctx.createPeriodicWave(f,p,{disableNormalization:!1})}let t=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);let n=this.noiseBuffer.getChannelData(0),i=0,r=0,o=0;for(let u=0;u<t;u++){let d=Math.random()*2-1;i=.997*i+d*.029,r=.985*r+d*.032,o=.95*o+d*.048,n[u]=Math.max(-1,Math.min(1,(i+r+o+d*.25)*1.4))}this.enginePreGain=this.ctx.createGain(),this.enginePreGain.gain.value=.65,this.shaper=this.ctx.createWaveShaper(),this.shaper.curve=x0(2.6),this.shaper.oversample="2x",this.fLow=this.ctx.createBiquadFilter(),this.fLow.type="peaking",this.fLow.frequency.value=180,this.fLow.Q.value=1.6,this.fLow.gain.value=7.5,this.fMid=this.ctx.createBiquadFilter(),this.fMid.type="bandpass",this.fMid.frequency.value=820,this.fMid.Q.value=1.1,this.fHigh=this.ctx.createBiquadFilter(),this.fHigh.type="bandpass",this.fHigh.frequency.value=2500,this.fHigh.Q.value=1.4,this.gLow=this.ctx.createGain(),this.gLow.gain.value=.72,this.gMid=this.ctx.createGain(),this.gMid.gain.value=.45,this.gHigh=this.ctx.createGain(),this.gHigh.gain.value=.22,this.toneLowpass=this.ctx.createBiquadFilter(),this.toneLowpass.type="lowpass",this.toneLowpass.frequency.value=2800,this.toneLowpass.Q.value=.9,this.engineOut=this.ctx.createGain(),this.engineOut.gain.value=0,this.tunnelDelay=this.ctx.createDelay(.25),this.tunnelDelay.delayTime.value=.058,this.tunnelFeedback=this.ctx.createGain(),this.tunnelFeedback.gain.value=.32,this.tunnelWet=this.ctx.createGain(),this.tunnelWet.gain.value=0,this.tunnelDelay.connect(this.tunnelFeedback).connect(this.tunnelDelay),this.enginePreGain.connect(this.shaper),this.shaper.connect(this.fLow).connect(this.gLow).connect(this.toneLowpass),this.shaper.connect(this.fMid).connect(this.gMid).connect(this.toneLowpass),this.shaper.connect(this.fHigh).connect(this.gHigh).connect(this.toneLowpass),this.toneLowpass.connect(this.engineOut),this.engineOut.connect(this.compressor),this.engineOut.connect(this.tunnelDelay),this.tunnelDelay.connect(this.tunnelWet).connect(this.compressor),this.oscMain=this.ctx.createOscillator(),this.oscBank=this.ctx.createOscillator(),this.oscSub=this.ctx.createOscillator(),this.oscSub.type="triangle",this.gMain=this.ctx.createGain(),this.gMain.gain.value=.48,this.gBank=this.ctx.createGain(),this.gBank.gain.value=.3,this.gSub=this.ctx.createGain(),this.gSub.gain.value=.34,this.oscMain.connect(this.gMain).connect(this.enginePreGain),this.oscBank.connect(this.gBank).connect(this.enginePreGain),this.oscSub.connect(this.gSub).connect(this.enginePreGain),this.oscMain.start(),this.oscBank.start(),this.oscSub.start();let a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0,this.gritFilter=this.ctx.createBiquadFilter(),this.gritFilter.type="bandpass",this.gritFilter.frequency.value=420,this.gritFilter.Q.value=1.2,this.gritGain=this.ctx.createGain(),this.gritGain.gain.value=.08,a.connect(this.gritFilter).connect(this.gritGain).connect(this.enginePreGain),a.start(),this.turboOsc=this.ctx.createOscillator(),this.turboOsc.type="sine",this.turboOsc.frequency.value=2100,this.turboGain=this.ctx.createGain(),this.turboGain.gain.value=0,this.turboOsc.connect(this.turboGain).connect(this.compressor),this.turboOsc.start();let l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=.7,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,l.connect(this.windFilter).connect(this.windGain).connect(this.compressor),l.start();let c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0,this.nitroFilter=this.ctx.createBiquadFilter(),this.nitroFilter.type="bandpass",this.nitroFilter.frequency.value=520,this.nitroFilter.Q.value=.85,this.nitroGain=this.ctx.createGain(),this.nitroGain.gain.value=0,c.connect(this.nitroFilter).connect(this.nitroGain).connect(this.compressor),c.start();let h=this.ctx.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1850,this.screechFilter.Q.value=7.2,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,h.connect(this.screechFilter).connect(this.screechGain).connect(this.compressor),h.start(),this.initialized=!0,this.setEngineType(this.engineType)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.52,this.ctx.currentTime,.04)}setEngineType(e){if(this.engineType=Jo[e]?e:"v12",!this.initialized)return;let t=Jo[this.engineType],n=this.waves[this.engineType];n&&(this.oscMain.setPeriodicWave(n),this.oscBank.setPeriodicWave(n)),this.shaper.curve=x0(t.drive),this.fLow.frequency.value=t.lowRes,this.fMid.frequency.value=t.midRes,this.fHigh.frequency.value=t.highRes}update({active:e,rpmNorm:t,throttle:n,gear:i,nitroLevel:r,driftAmount:o,speedKmh:a,inTunnel:l,airborne:c,dt:h}){if(!this.initialized||!this.ctx||this.ctx.state!=="running")return;let u=this.ctx.currentTime;if(!e){this.engineOut.gain.setTargetAtTime(0,u,.12),this.turboGain.gain.setTargetAtTime(0,u,.08),this.nitroGain.gain.setTargetAtTime(0,u,.08),this.screechGain.gain.setTargetAtTime(0,u,.08),this.windGain.gain.setTargetAtTime(0,u,.1);return}let d=Jo[this.engineType]||Jo.v12,f=r>0,p=r===2;i>this.lastGear&&t>.18?(this.shiftDip=.085,this.playExhaustPop(.18*d.crackle+.05),d.flutter>.1&&this.playTurboFlutter(.15*d.flutter)):i<this.lastGear&&a>65&&this.playExhaustPop(.11*d.crackle),this.lastThrottle>.65&&n<.2&&t>.48&&(d.flutter>.1&&this.playTurboFlutter(.13*d.flutter),this.playOverrunBurbles(d.crackle)),this.lastGear=i,this.lastThrottle=n,this.shiftDip=Math.max(0,this.shiftDip-h),this.burbleCooldown=Math.max(0,this.burbleCooldown-h);let x=Math.pow(Math.max(0,Math.min(1,t)),1.08),m=t<.22?Math.sin(u*(this.engineType==="rotary"?28:16))*(this.engineType==="rotary"?3.5:1.1):0,g=c?1.08:1,S=this.shiftDip>0?.84:1,b=(d.idleHz+x*(d.maxHz-d.idleHz)+m)*g*S;this.oscMain.frequency.setTargetAtTime(b,u,.028),this.oscBank.frequency.setTargetAtTime(b*d.bankRatio,u,.028),this.oscSub.frequency.setTargetAtTime(b*d.subRatio,u,.032);let _=Math.max(.15,n*.85+(f?.35:0));this.fMid.frequency.setTargetAtTime(d.midRes*(.75+t*.65),u,.04),this.fHigh.frequency.setTargetAtTime(d.highRes*(.8+t*.45),u,.04),this.gMid.gain.setTargetAtTime(.28+_*.42,u,.04),this.gHigh.gain.setTargetAtTime(.08+Math.pow(t,1.8)*.45*_,u,.04),this.toneLowpass.frequency.setTargetAtTime(1100+t*3600+_*1200+(f?1400:0),u,.04),this.gritFilter.frequency.setTargetAtTime(220+t*950,u,.04),this.gritGain.gain.setTargetAtTime(.05+_*.14*(.4+t*.7),u,.04),this.tunnelWet.gain.setTargetAtTime(l?.36:0,u,.14);let E=(.14+_*.18+t*.09)*(this.shiftDip>0?.55:1);if(this.engineOut.gain.setTargetAtTime(E,u,.035),d.turbo>0&&n>.25&&t>.24){let w=1650+t*3200+(f?850:0);this.turboOsc.frequency.setTargetAtTime(w,u,.05),this.turboGain.gain.setTargetAtTime(.034*d.turbo*t*n,u,.05)}else this.turboGain.gain.setTargetAtTime(0,u,.08);let M=Math.max(0,Math.min(1,(a-80)/340));this.windFilter.frequency.setTargetAtTime(260+M*1150,u,.08),this.windGain.gain.setTargetAtTime(M*M*.2,u,.08),f?(this.nitroFilter.frequency.setTargetAtTime(p?680+t*720:420+t*560,u,.05),this.nitroGain.gain.setTargetAtTime(p?.44:.28,u,.04)):this.nitroGain.gain.setTargetAtTime(0,u,.08);let y=c?0:Math.max(0,Math.min(.24,o*.24));this.screechFilter.frequency.setTargetAtTime(1500+o*620,u,.04),this.screechGain.gain.setTargetAtTime(y,u,.04)}playExhaustPop(e=.16){if(!this.initialized||!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(320,t),i.frequency.exponentialRampToValueAtTime(95,t+.085),i.Q.value=1.4;let r=this.ctx.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(.001,t+.09),n.connect(i).connect(r).connect(this.compressor),n.start(t),n.stop(t+.095)}playOverrunBurbles(e=.8){if(!this.initialized||!this.ctx||this.muted||this.burbleCooldown>0)return;this.burbleCooldown=.45;let t=3+Math.floor(Math.random()*2);for(let n=0;n<t;n++)setTimeout(()=>this.playExhaustPop((.08+Math.random()*.06)*e),n*(65+Math.random()*45))}playTurboFlutter(e=.14){if(!this.initialized||!this.ctx||this.muted)return;let t=this.ctx.currentTime;for(let n=0;n<4;n++){let i=t+n*.048,r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;let o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2600-n*310,i),o.Q.value=6;let a=this.ctx.createGain();a.gain.setValueAtTime(e*Math.pow(.74,n),i),a.gain.exponentialRampToValueAtTime(.001,i+.04),r.connect(o).connect(a).connect(this.compressor),r.start(i),r.stop(i+.044)}}playShockwaveBoom(){if(!this.initialized||!this.ctx||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(32,e+.45);let n=this.ctx.createGain();n.gain.setValueAtTime(.55,e),n.gain.exponentialRampToValueAtTime(.001,e+.48),t.connect(n).connect(this.compressor),t.start(e),t.stop(e+.5);let i=this.ctx.createOscillator();i.type="triangle",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(1180,e+.24);let r=this.ctx.createGain();r.gain.setValueAtTime(.2,e),r.gain.exponentialRampToValueAtTime(.001,e+.28),i.connect(r).connect(this.compressor),i.start(e),i.stop(e+.3)}playJumpLaunch(){if(!this.initialized||!this.ctx||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;let n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(1400,e+.26);let i=this.ctx.createGain();i.gain.setValueAtTime(.26,e),i.gain.exponentialRampToValueAtTime(.001,e+.28),t.connect(n).connect(i).connect(this.compressor),t.start(e),t.stop(e+.3)}playLandingThud(){if(!this.initialized||!this.ctx||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(36,e+.16);let n=this.ctx.createGain();n.gain.setValueAtTime(.36,e),n.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(n).connect(this.compressor),t.start(e),t.stop(e+.19)}playPickup(e=!1){if(!this.initialized||!this.ctx||this.muted)return;let t=this.ctx.currentTime;(e?[660,880,1320]:[587.33,880]).forEach((i,r)=>{let o=t+r*.055,a=this.ctx.createOscillator();a.type="triangle",a.frequency.value=i;let l=this.ctx.createGain();l.gain.setValueAtTime(.16,o),l.gain.exponentialRampToValueAtTime(.001,o+.14),a.connect(l).connect(this.compressor),a.start(o),a.stop(o+.15)})}playNearMiss(e=1){if(!this.initialized||!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1450,t),i.frequency.exponentialRampToValueAtTime(210,t+.24),i.Q.value=1.5;let r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.32,t+.04),r.gain.exponentialRampToValueAtTime(.001,t+.25),n.connect(i).connect(r).connect(this.compressor),n.start(t),n.stop(t+.26);let o=this.ctx.createOscillator();o.type="triangle";let a=Math.min(1150,480+e*65);o.frequency.setValueAtTime(a,t),o.frequency.exponentialRampToValueAtTime(a*1.48,t+.14);let l=this.ctx.createGain();l.gain.setValueAtTime(.15,t),l.gain.exponentialRampToValueAtTime(.001,t+.19),o.connect(l).connect(this.compressor),o.start(t),o.stop(t+.2)}playCrash(e=1){if(!this.initialized||!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(1650,t),i.frequency.exponentialRampToValueAtTime(150,t+.36);let r=this.ctx.createGain();r.gain.setValueAtTime(.42*Math.min(1,e),t),r.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(i).connect(r).connect(this.compressor),n.start(t),n.stop(t+.4);let o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(140,t),o.frequency.exponentialRampToValueAtTime(32,t+.26);let a=this.ctx.createGain();a.gain.setValueAtTime(.48*Math.min(1,e),t),a.gain.exponentialRampToValueAtTime(.001,t+.28),o.connect(a).connect(this.compressor),o.start(t),o.stop(t+.3)}playBeep(e=!1){if(!this.initialized||!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e?880:440;let i=this.ctx.createGain();i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+(e?.38:.16)),n.connect(i).connect(this.compressor),n.start(t),n.stop(t+(e?.4:.18))}playVictory(){if(!this.initialized||!this.ctx||this.muted)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,n)=>{let i=e+n*.11,r=this.ctx.createOscillator();r.type="triangle",r.frequency.value=t;let o=this.ctx.createGain();o.gain.setValueAtTime(.18,i),o.gain.exponentialRampToValueAtTime(.001,i+.35),r.connect(o).connect(this.compressor),r.start(i),r.stop(i+.36)})}playUiClick(){if(!this.initialized||!this.ctx||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(720,e),t.frequency.exponentialRampToValueAtTime(980,e+.045);let n=this.ctx.createGain();n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.05),t.connect(n).connect(this.compressor),t.start(e),t.stop(e+.055)}};var E0="midnight_apex_3d_v2";function Lv(){let s={credits:2e3,bestScore:0,bestDistKm:0,selectedCar:"aventador_svj",customs:{},settings:{...vd,showTouch:"auto"}};try{let e=localStorage.getItem(E0);if(!e)return s;let t=JSON.parse(e),n={...s,...t,settings:{...s.settings,...t.settings||{}},customs:t.customs||{}};return en.some(i=>i.id===n.selectedCar)||(n.selectedCar=en[0].id),n}catch{return s}}var Pe=Lv();function En(){try{localStorage.setItem(E0,JSON.stringify(Pe))}catch{}}function Rr(s){let e=en.find(t=>t.id===s)||en[0];if(!Pe.customs[s]){let t=rs.find(n=>n.id===e.defaultPaint)?.hex||"#ff5500";Pe.customs[s]={paintHex:t,rimStyle:e.defaultRim||"alloy",glowId:e.defaultGlow||"off",upgrades:{engine:0,turbo:0,handling:0,brakes:0}}}return Pe.customs[s]}var ce=s=>document.getElementById(s),Cr=ce("canvas-wrap"),A0=ce("garage-ui"),R0=ce("race-ui"),C0=ce("speed-lines"),_0=ce("damage-flash"),$u=ce("nitro-vignette"),Es=ce("countdown-banner"),$o=ce("popup-toast"),I0=ce("settings-modal"),As=ce("pause-modal"),ed=ce("result-modal"),Bv=ce("touch-controls"),Nv=ce("touch-steer-buttons"),P0=ce("touch-steer-slider"),td=ce("slider-knob"),Dv=ce("key-hint"),Zu=ce("btn-nitro"),Uv=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,M0=null,v0=null,S0=0;function Qn(s,e="#00f0ff",t=1150){$o.textContent=s,$o.style.color=e,$o.style.borderColor=e,$o.hidden=!1,clearTimeout(M0),M0=setTimeout(()=>{$o.hidden=!0},t)}var Ze=new vc;Ze.setMuted(!!Pe.settings.muted);var Le=new Mc(Cr,{onCountdown(s){Ze.unlock(),s>0?(Es.textContent=String(s),Es.hidden=!1,Ze.playBeep(!1)):(Es.textContent="GO!",Es.hidden=!1,Ze.playBeep(!0),setTimeout(()=>{Es.hidden=!0},650))},onNearMiss({pts:s,combo:e}){Ze.playNearMiss(e),Qn(`NEAR MISS +${s}  \xD7${e}`,e>=4?"#ff2ba6":"#00f0ff",1e3)},onShockwave(){Ze.playShockwaveBoom(),Qn("\u26A1 SHOCKWAVE! \u26A1","#f04bff",1200)},onKnockdown({count:s}){Ze.playCrash(.65),Qn(`\u{1F4A5} KNOCKDOWN! +500 (\xD7${s})`,"#ff5cf4",1100)},onJump(){Ze.playJumpLaunch(),Qn("\u{1F680} AIRTIME!","#00f2ff",900)},onLanding({pts:s,airTime:e}){Ze.playLandingThud(),Qn(`AIRTIME ${e.toFixed(1)}s  +${s}`,"#38ef7d",950)},onPickup({gold:s,add:e}){Ze.playPickup(s),Qn(s?`GOLD NITRO +${e}%`:`NITRO +${e}%`,s?"#ffd033":"#00f2ff",750)},onCrash(s){Ze.playCrash(s),_0.style.opacity=String(Math.min(.95,.35+s*.6)),clearTimeout(v0),v0=setTimeout(()=>{_0.style.opacity="0"},180)},onFinish({won:s,reason:e,time:t}){let n=Le.getHudSnapshot(),i=Math.max(150,Math.floor(n.score*.14+n.distanceKm*130+n.nearMisses*60+n.knockdowns*120+(s?1e3:0)));Pe.credits+=i;let r=n.score>Pe.bestScore;r&&(Pe.bestScore=n.score),n.distanceKm>Pe.bestDistKm&&(Pe.bestDistKm=n.distanceKm),En(),s&&Ze.playVictory(),ce("result-badge").hidden=!r,n.mode==="duel"?(ce("result-title").textContent=s?"VICTORY!":"DEFEAT",ce("result-sub").textContent=s?`Rival beaten in ${t.toFixed(1)}s!`:e==="rival_won"?"Rival crossed the finish first":"Run ended early"):(ce("result-title").textContent=e==="crash"?"TOTALED":"RUN COMPLETE",ce("result-sub").textContent=`${Le.playerCar.spec.name} \xB7 ${An[Le.themeId].name}`),ce("res-score").textContent=n.score.toLocaleString(),ce("res-dist").textContent=`${n.distanceKm.toFixed(2)} km`,ce("res-speed").textContent=`${n.maxSpeedKmh} km/h`,ce("res-near").textContent=`${n.nearMisses} / ${n.knockdowns} KD`,ce("res-reward").textContent=`+${i.toLocaleString()} CR`,ed.hidden=!1,Cs()}});Le.applyTheme(Pe.settings.theme);Le.setQuality(Pe.settings.quality);function nd(){let s=en.find(n=>n.id===Pe.selectedCar)||en[0],e=Rr(s.id),t=na.find(n=>n.id===e.glowId)?.hex||null;Le.setPlayerCar(s.id,{paintHex:e.paintHex,rimStyle:e.rimStyle,glowHex:t,upgrades:e.upgrades}),Ze.setEngineType(s.engineType),id(s,e)}function id(s,e){ce("car-badge").textContent=s.badge,ce("car-title").textContent=Le.playerCar?.spec?.name||s.name,ce("car-sub").textContent=s.subtitle;let t=e.upgrades,n=Math.min(100,s.stats.speed+t.engine*3),i=Math.min(100,s.stats.accel+t.engine*2+t.turbo*1),r=Math.min(100,s.stats.handling+t.handling*3),o=Math.min(100,s.stats.nitro+t.turbo*4);ce("stat-speed").style.width=`${n}%`,ce("stat-speed-val").textContent=n,ce("stat-accel").style.width=`${i}%`,ce("stat-accel-val").textContent=i,ce("stat-handling").style.width=`${r}%`,ce("stat-handling-val").textContent=r,ce("stat-nitro").style.width=`${o}%`,ce("stat-nitro-val").textContent=o,ce("garage-credits").textContent=`${Pe.credits.toLocaleString()} CR`}function jn(){let s=ce("car-strip");s.innerHTML="";for(let c of en){let h=Rr(c.id),u=document.createElement("button");u.className=`car-card ${Pe.selectedCar===c.id?"active":""}`,u.innerHTML=`
      <div class="cc-name"><span class="cc-dot" style="background:${h.paintHex}"></span>${c.name}</div>
      <div class="cc-meta">${c.badge} \xB7 ${c.physics.maxSpeedKmh} km/h</div>
    `,u.addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),Pe.selectedCar=c.id,En(),nd(),jn()}),s.appendChild(u)}let e=Rr(Pe.selectedCar),t=ce("paint-swatches");t.innerHTML="";for(let c of rs){let h=document.createElement("button");h.className=`swatch ${e.paintHex.toLowerCase()===c.hex.toLowerCase()?"active":""}`,h.style.background=c.hex,h.title=c.name,h.addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),e.paintHex=c.hex,En(),Le.playerCar?.setPaint(c.hex),jn()}),t.appendChild(h)}let n=ce("glow-swatches");n.innerHTML="";for(let c of na){let h=document.createElement("button");h.className=`swatch ${c.hex?"":"off"} ${e.glowId===c.id?"active":""}`,c.hex&&(h.style.background=c.hex),h.title=c.name,h.addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),e.glowId=c.id,En(),Le.playerCar?.setUnderglow(c.hex),jn()}),n.appendChild(h)}let i=ce("rim-chips");i.innerHTML="";for(let c of _d){let h=document.createElement("button");h.className=`chip ${e.rimStyle===c.id?"active":""}`,h.textContent=c.name,h.addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),e.rimStyle=c.id,En(),Le.playerCar?.setRim(c.id),jn()}),i.appendChild(h)}let r=ce("tune-grid");r.innerHTML="";for(let c of[{key:"engine",label:"ENGINE"},{key:"turbo",label:"TURBO / NOS"},{key:"handling",label:"HANDLING"},{key:"brakes",label:"BRAKES"}]){let h=e.upgrades[c.key]||0,u=h>=3,d=u?0:Md[h+1],f=document.createElement("div");f.className="tune-card",f.innerHTML=`
      <div class="tune-top"><span>${c.label}</span><span>LV ${h}/3</span></div>
      <div class="tune-pips">${[1,2,3].map(p=>`<i class="${p<=h?"on":""}"></i>`).join("")}</div>
      <button class="tune-btn" ${u||Pe.credits<d?"disabled":""}>
        ${u?"MAXED":`UPGRADE \xB7 ${d} CR`}
      </button>
    `,f.querySelector(".tune-btn").addEventListener("click",()=>{u||Pe.credits<d||(Ze.unlock(),Ze.playUiClick(),Pe.credits-=d,e.upgrades[c.key]=h+1,En(),id(en.find(p=>p.id===Pe.selectedCar),e),jn())}),r.appendChild(f)}let o=ce("mode-cards");o.innerHTML="";for(let c of ia){let h=document.createElement("button");h.className=`mode-card ${Pe.settings.mode===c.id?"active":""}`,h.innerHTML=`<b>${c.name}</b><span>${c.desc}</span>`,h.addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),Pe.settings.mode=c.id,En(),ce("race-mode-label").textContent=c.name,jn()}),o.appendChild(h)}let a=ia.find(c=>c.id===Pe.settings.mode)||ia[0];ce("race-mode-label").textContent=a.name;let l=ce("theme-chips");l.innerHTML='<span style="font-size:9px;font-weight:800;color:rgba(255,255,255,0.6);margin-right:4px">TRACK</span>';for(let c of Object.keys(An)){let h=An[c],u=document.createElement("button");u.className=`chip ${Pe.settings.theme===h.id?"active":""}`,u.textContent=h.name,u.addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),Pe.settings.theme=h.id,En(),Le.applyTheme(h.id),sd(),jn()}),l.appendChild(u)}}function sd(){let s={night:"\u{1F303}",sunset:"\u{1F334}",dawn:"\u{1F3D4}\uFE0F"};ce("btn-theme-quick").textContent=s[Pe.settings.theme]||"\u{1F303}"}function L0(){let s=Pe.settings.muted?"\u{1F507}":"\u{1F50A}";ce("btn-mute-garage").textContent=s,ce("btn-mute-race").textContent=s}document.querySelectorAll(".tab-btn").forEach(s=>{s.addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),document.querySelectorAll(".tab-btn").forEach(e=>e.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(e=>e.classList.remove("active")),s.classList.add("active"),ce(`panel-${s.dataset.tab}`).classList.add("active")})});ce("glb-input").addEventListener("change",async s=>{let e=s.target.files?.[0];if(e){Qn("Loading 3D model...","#ff2ba6",2500);try{let t=en.find(o=>o.id===Pe.selectedCar)||en[0],n=Rr(t.id),i=na.find(o=>o.id===n.glowId)?.hex||null,r=await g0(e,t,i);Le.setCustomGLBCar(r),ce("car-title").textContent=r.spec.name,ce("car-badge").textContent="CUSTOM .GLB",Qn("Custom car loaded!","#38ef7d",1800)}catch(t){console.error(t),Qn("Failed to load .GLB file","#ff3144",2200)}s.target.value=""}});ce("btn-theme-quick").addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick();let s=["night","sunset","dawn"],e=s[(s.indexOf(Pe.settings.theme)+1)%s.length];Pe.settings.theme=e,En(),Le.applyTheme(e),sd(),jn()});var rd=()=>{Ze.unlock(),Pe.settings.muted=!Pe.settings.muted,Ze.setMuted(Pe.settings.muted),En(),L0()};ce("btn-mute-garage").addEventListener("click",rd);ce("btn-mute-race").addEventListener("click",rd);ce("btn-fullscreen").addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick();let s=document.documentElement;document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):(s.requestFullscreen?.().catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{}))});function Rs(){document.querySelectorAll("#set-quality button").forEach(n=>{n.classList.toggle("active",n.dataset.val===Pe.settings.quality)}),document.querySelectorAll("#set-control button").forEach(n=>{n.classList.toggle("active",n.dataset.val===Pe.settings.control)});let s=ce("set-autogas");s.textContent=Pe.settings.autoGas?"ON":"OFF",s.classList.toggle("on",Pe.settings.autoGas);let e=ce("set-showtouch");e.textContent=Pe.settings.showTouch.toUpperCase(),e.classList.toggle("on",Pe.settings.showTouch==="on");let t=Pe.settings.showTouch==="on"||Pe.settings.showTouch==="auto"&&Uv;Bv.classList.toggle("visible",t),Dv.style.display=t?"none":"block",Nv.hidden=Pe.settings.control!=="buttons",P0.hidden=Pe.settings.control!=="slider",Le.input.autoGas=Pe.settings.autoGas}ce("btn-settings").addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),Rs(),I0.hidden=!1});ce("btn-close-settings").addEventListener("click",()=>{Ze.playUiClick(),I0.hidden=!0});document.querySelectorAll("#set-quality button").forEach(s=>{s.addEventListener("click",()=>{Pe.settings.quality=s.dataset.val,Le.setQuality(s.dataset.val),En(),Rs()})});document.querySelectorAll("#set-control button").forEach(s=>{s.addEventListener("click",()=>{Pe.settings.control=s.dataset.val,s.dataset.val==="tilt"&&typeof DeviceOrientationEvent?.requestPermission=="function"&&DeviceOrientationEvent.requestPermission().catch(()=>{}),En(),Rs()})});ce("set-autogas").addEventListener("click",()=>{Pe.settings.autoGas=!Pe.settings.autoGas,En(),Rs()});ce("set-showtouch").addEventListener("click",()=>{let s=["auto","on","off"];Pe.settings.showTouch=s[(s.indexOf(Pe.settings.showTouch)+1)%s.length],En(),Rs()});var od=!1,ju=0,Qu=0;Cr.addEventListener("pointerdown",s=>{Le.state==="garage"&&(od=!0,Le.garageAutoSpin=!1,ju=s.clientX,Qu=s.clientY,Cr.setPointerCapture?.(s.pointerId))});Cr.addEventListener("pointermove",s=>{if(!od||Le.state!=="garage")return;let e=s.clientX-ju,t=s.clientY-Qu;ju=s.clientX,Qu=s.clientY,Le.garageTargetYaw-=e*.009,Le.garagePitch=Math.max(.08,Math.min(.62,Le.garagePitch+t*.004))});var B0=()=>{od=!1};Cr.addEventListener("pointerup",B0);Cr.addEventListener("pointercancel",B0);function jo(){Ze.unlock(),Ze.playUiClick();let s=Rr(Pe.selectedCar);A0.classList.remove("active"),R0.classList.add("active"),ed.hidden=!0,As.hidden=!0,Es.hidden=!0,Rs(),Cs(),Le.startRace(Pe.settings.mode,s.upgrades),ce("duel-bar").hidden=Pe.settings.mode!=="duel",ce("hud-lives").style.display=Pe.settings.mode==="rush"?"flex":"none"}function ad(){Ze.unlock(),Ze.playUiClick(),Cs(),As.hidden=!0,ed.hidden=!0,Es.hidden=!0,R0.classList.remove("active"),A0.classList.add("active"),Le.enterGarage(),C0.style.opacity="0",$u.style.opacity="0",jn(),id(en.find(s=>s.id===Pe.selectedCar),Rr(Pe.selectedCar))}ce("btn-race").addEventListener("click",jo);ce("btn-replay").addEventListener("click",jo);ce("btn-restart-pause").addEventListener("click",jo);ce("btn-garage-pause").addEventListener("click",ad);ce("btn-garage-res").addEventListener("click",ad);ce("btn-cam").addEventListener("click",()=>{Ze.unlock(),Ze.playUiClick(),Qn(Le.cycleCamera(),"#00f0ff",900)});ce("btn-pause").addEventListener("click",()=>{(Le.state==="racing"||Le.state==="countdown")&&(Le.pause(),Cs(),As.hidden=!1)});ce("btn-resume").addEventListener("click",()=>{As.hidden=!0,Le.resume()});var bn=new Set,gi={left:new Set,right:new Set,gas:new Set,brake:new Set,nitro:new Set},wc=0,N0=0;function Cs(){bn.clear();for(let s of Object.keys(gi))gi[s].clear();wc=0,document.querySelectorAll(".t-btn.pressed").forEach(s=>s.classList.remove("pressed")),td.style.left="50%",Le.input.gas=0,Le.input.brake=0,Le.input.steer=0,Le.input.nitro=!1}function D0(){let s=performance.now();(s-S0<380||Le.nitro>=(Le.nitroMax||100)*.96)&&Le.triggerShockwaveAttempt(),S0=s}function Qo(s,e){let t=ce(s),n=r=>{r.preventDefault(),Ze.unlock(),gi[e].add(r.pointerId),t.classList.add("pressed"),t.setPointerCapture?.(r.pointerId),e==="nitro"&&D0()},i=r=>{gi[e].delete(r.pointerId),gi[e].size===0&&t.classList.remove("pressed")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}Qo("btn-left","left");Qo("btn-right","right");Qo("btn-gas","gas");Qo("btn-brake","brake");Qo("btn-nitro","nitro");var Sc=null,Ir=P0.querySelector(".slider-track"),U0=s=>{let e=Ir.getBoundingClientRect(),t=Math.max(-1,Math.min(1,(s-e.left)/e.width*2-1));wc=t,td.style.left=`${(t*.5+.5)*100}%`};Ir.addEventListener("pointerdown",s=>{s.preventDefault(),Ze.unlock(),Sc=s.pointerId,Ir.setPointerCapture?.(s.pointerId),U0(s.clientX)});Ir.addEventListener("pointermove",s=>{s.pointerId===Sc&&U0(s.clientX)});var F0=s=>{s.pointerId===Sc&&(Sc=null,wc=0,td.style.left="50%")};Ir.addEventListener("pointerup",F0);Ir.addEventListener("pointercancel",F0);window.addEventListener("deviceorientation",s=>{if(Pe.settings.control!=="tilt"||Le.state!=="racing")return;let t=window.innerWidth>window.innerHeight?s.beta||0:s.gamma||0,n=window.screen?.orientation?.angle===270?-1:1;N0=Math.max(-1,Math.min(1,t*n/22))});window.addEventListener("keydown",s=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),bn.add(s.code),!s.repeat&&(Ze.unlock(),s.code==="Space"||s.code==="ShiftLeft"||s.code==="ShiftRight"?D0():s.code==="KeyC"&&(Le.state==="racing"||Le.state==="countdown")?Qn(Le.cycleCamera(),"#00f0ff",900):(s.code==="KeyP"||s.code==="Escape")&&(Le.state==="racing"||Le.state==="countdown")?(Le.pause(),Cs(),As.hidden=!1):(s.code==="KeyP"||s.code==="Escape")&&Le.state==="paused"?(As.hidden=!0,Le.resume()):s.code==="KeyM"?rd():s.code==="KeyR"&&(Le.state==="racing"||Le.state==="paused"||Le.state==="gameover"||Le.state==="victory")&&jo())});window.addEventListener("keyup",s=>bn.delete(s.code));function Fv(){let s=bn.has("KeyW")||bn.has("ArrowUp"),e=bn.has("KeyS")||bn.has("ArrowDown"),t=bn.has("KeyA")||bn.has("ArrowLeft"),n=bn.has("KeyD")||bn.has("ArrowRight"),i=bn.has("Space")||bn.has("ShiftLeft")||bn.has("ShiftRight");Le.input.gas=s||gi.gas.size>0?1:0,Le.input.brake=e||gi.brake.size>0?1:0,Le.input.nitro=i||gi.nitro.size>0;let r=0;(t||gi.left.size>0)&&(r-=1),(n||gi.right.size>0)&&(r+=1),r===0&&Pe.settings.control==="slider"&&(r=wc),r===0&&Pe.settings.control==="tilt"&&(r=N0),Le.input.steer=r,Le.input.autoGas=Pe.settings.autoGas}document.addEventListener("visibilitychange",()=>{document.hidden&&(Cs(),(Le.state==="racing"||Le.state==="countdown")&&(Le.pause(),As.hidden=!1))});window.addEventListener("blur",Cs);window.addEventListener("resize",()=>Le.resize());var w0=ce("rpm-arc"),Ov=ce("hud-speed"),Hv=ce("hud-gear"),T0=ce("hud-nitro-fill"),kv=ce("hud-score"),zv=ce("hud-dist"),Ju=ce("combo-pill"),Gv=Array.from(document.querySelectorAll("#hud-lives .life"));function Vv(s){if(!s)return;Ov.textContent=String(Math.round(s.speedKmh)),Hv.textContent=String(s.gear),kv.textContent=s.score.toLocaleString(),zv.textContent=`${s.distanceKm.toFixed(2)} km`;let e=282*(1-Math.max(0,Math.min(1,s.rpmNorm)));w0.setAttribute("stroke-dashoffset",e.toFixed(1)),w0.setAttribute("stroke",s.nitroLevel===2?"#e240ff":s.nitroLevel===1?"#00f0ff":s.rpmNorm>.86?"#ff3144":"#38ef7d");let t=s.nitro/Math.max(1,s.nitroMax)*100;if(T0.style.width=`${Math.max(0,Math.min(100,t))}%`,T0.style.background=s.nitroLevel===2?"linear-gradient(90deg, #b829ff, #ff4df0)":s.shockwaveReady?"linear-gradient(90deg, #00e5ff, #e240ff)":"linear-gradient(90deg, #0088ff, #00f0ff)",Zu.classList.toggle("shock-ready",!!s.shockwaveReady),Zu.classList.toggle("shock-active",s.nitroLevel===2),Zu.textContent=s.nitroLevel===2?"WAVE":s.shockwaveReady?"2\xD7NOS":"NOS",Gv.forEach((i,r)=>i.classList.toggle("active",r<s.lives)),s.combo>1?(Ju.hidden=!1,Ju.textContent=`\xD7${s.combo} COMBO`):Ju.hidden=!0,s.mode==="duel"){let i=Math.round(s.duelGapM),r=ce("duel-gap");r.textContent=`${i>=0?"+":""}${i}m`,r.classList.toggle("behind",i<0),ce("duel-time").textContent=`${s.raceTime.toFixed(1)}s`,ce("duel-player-fill").style.width=`${(s.duelProgress*100).toFixed(1)}%`,ce("duel-player-dot").style.left=`${(s.duelProgress*100).toFixed(1)}%`,ce("duel-rival-dot").style.left=`${(s.rivalProgress*100).toFixed(1)}%`}let n=s.state==="racing"?Math.max(0,Math.min(.92,(s.speedKmh-205)/170+(s.nitroLevel===2?.55:s.nitroLevel===1?.3:0))):0;C0.style.opacity=n.toFixed(2),$u.classList.toggle("shockwave",s.nitroLevel===2),$u.style.opacity=s.nitroLevel>0&&s.state==="racing"?s.nitroLevel===2?"1":"0.82":"0"}var b0=performance.now();function O0(s){let e=Math.max(0,(s-b0)/1e3);b0=s,Fv();let t=Le.tick(e);Vv(t),Ze.update({active:Le.state==="racing"||Le.state==="countdown",rpmNorm:t?.rpmNorm||.14,throttle:t?.throttle||0,gear:t?.gear||1,nitroLevel:t?.nitroLevel||0,driftAmount:t?.driftAmount||0,speedKmh:t?.speedKmh||0,inTunnel:!!t?.inTunnel,airborne:!!t?.airborne,dt:Math.min(e,.05)}),requestAnimationFrame(O0)}nd();jn();sd();L0();Rs();Le.enterGarage();window.__APEX__={engine:Le,save:Pe,beginRace:jo,goGarage:ad,loadSelectedCar:nd,renderGarageControls:jn};requestAnimationFrame(O0);})();
