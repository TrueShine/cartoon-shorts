/* Each miniature is an original six-second loop in 480 × 640 design coordinates. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const sin = Math.sin, cos = Math.cos;
  function ease(t, a, b) {
    const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return u * u * (3 - 2 * u);
  }
  const beat = (t, a, b, c, d) => ease(t, a, b) * (1 - ease(t, c, d));
  const hop = (t, a, b) => sin(Math.PI * Math.max(0, Math.min(1, (t-a)/(b-a))));

  function art(g) {
    function shape(d, fill, stroke = null, w = 3) {
      const p = new Path2D(d);
      if (fill) { g.fillStyle = fill; g.fill(p); }
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(p); }
    }
    function ellipse(x, y, rx, ry, fill, stroke = null, w = 3) {
      g.beginPath(); g.ellipse(x,y,rx,ry,0,0,TAU);
      if (fill) { g.fillStyle=fill; g.fill(); }
      if (stroke) { g.lineWidth=w; g.strokeStyle=stroke; g.stroke(); }
    }
    function rect(x,y,w,h,c) { g.fillStyle=c; g.fillRect(x,y,w,h); }
    function group(x,y,angle,sx,sy,fn) {
      g.save(); g.translate(x,y); g.rotate(angle); g.scale(sx,sy); fn(); g.restore();
    }
    function line(d,c,w=3) { shape(d,null,c,w); }
    function star(x,y,r,c) {
      group(x,y,0,r,r,()=>shape('M0 -1 Q.12 -.12 1 0 Q.12 .12 0 1 Q-.12 .12 -1 0 Q-.12 -.12 0 -1Z',c));
    }
    return {g,shape,ellipse,rect,group,line,star};
  }

  function chase({shape,ellipse,rect,group,line},t) {
    const ink='#422e32', coat='#d76d3b', bib='#fff0cb';
    rect(0,0,480,640,'#f5dba0');
    shape('M0 0H95L0 320Z M147 0H235L0 503V305Z','#ffeabd');
    rect(330,60,150,275,'#bf9467'); rect(342,72,138,251,'#85a8a1');
    line('M391 73V319 M342 189H480','#e7c99a',12);
    rect(0,452,480,188,'#cb8e66'); line('M0 461H480 M0 553H480','#b77958',4);
    const spring=hop(t,1.4,3.3), crouch=beat(t,.3,1.1,1.3,1.8), startle=beat(t,2.85,3.2,4.3,5.2);
    ellipse(203,484,85-22*spring,13,'#a86d55');
    group(198+54*spring,476-93*spring, -.17*spring,1+.1*crouch,1-.19*crouch,()=>{
      shape('M-32 -39 Q-105 -2 -126 -47 Q-141 -75 -167 -51 Q-142 -75 -109 -90 Q-96 -46 -46 -68Z',coat,ink,5);
      shape('M-148 -60 Q-131 -82 -109 -90 L-113 -69 -124 -73 -127 -60Z',bib);
      shape('M-35 -125 Q-69 -99 -54 -35 Q-43 -12 -26 -13 L-43 -3 Q-85 10 -78 -7 L-65 -20 Q-81 -84 -62 -128Z',coat,ink,5);
      shape('M-57 -143 Q-6 -174 35 -128 Q62 -85 42 -30 L67 -10 Q89 3 67 7 H29 Q20 4 18 -10 L-2 -54 Q-58 -41 -62 -95Z',coat,ink,5);
      shape('M-32 -130 Q2 -153 30 -126 Q52 -104 35 -82 Q4 -72 -13 -84Z',bib);
      shape('M-38 -150 L-68 -235 Q-65 -248 -57 -238 L-5 -191 Q21 -208 44 -196 L60 -242 Q66 -246 70 -236 L72 -174 Q94 -148 143 -153 Q136 -124 109 -115 Q67 -86 21 -115 Q-20 -116 -38 -150Z',coat,ink,5);
      shape('M-45 -166 Q-15 -137 22 -152 Q63 -137 142 -151 Q128 -106 67 -111 Q9 -105 -45 -166Z',bib);
      ellipse(65,-164,16,22+4*startle,'#fff9db',ink,3); ellipse(70,-161,5,10,ink);
      ellipse(137,-153,11,8,ink);
      line('M73 -129 Q97 -120 115 -135',ink,3);
      group(14,-104,-.7*spring,1,1,()=>shape('M-14 -7 Q-18 21 8 33 L55 41 Q70 40 67 26 L17 7 L12 -10Z',coat,ink,4));
    });
    const arc=hop(t,1.12,3.37);
    group(334+66*arc,413-123*arc, .12*sin(t*TAU/6),1,1,()=>{
      ellipse(0,17,27,19,'#77513d',ink,3); ellipse(16,5,14,16,'#a37555',ink,3);
      ellipse(12,-7,8,9,'#d4a18e',ink,2); ellipse(24,3,2,3,ink);
      line('M-21 19 Q-46 11 -42 34 Q-36 44 -27 38',ink,3);
    });
  }

  function pop({rect,shape,line,ellipse,group,star},t) {
    const k='#23182c',flight=hop(t,1.35,3.4), pose=beat(t,.65,1.3,1.4,1.75);
    rect(0,0,480,640,'#ffa3bb'); ellipse(391,109,70,70,'#ffdc87');
    [0,58,106,179,238,315,379,443].forEach((x,i)=>{
      const y=240+(i*51)%118; rect(x,y,55,350,'#ce6497');
      rect(x+10,y+17,7,14,'#ffd29e'); rect(x+31,y+47,7,14,'#ffd29e');
    });
    shape('M0 487L480 408V640H0Z','#484477'); shape('M0 483L480 403V417L0 498Z',k);
    const x=196+121*flight, y=365-161*flight+17*pose;
    group(x,y,.14-.55*flight,1,1,()=>{
      if(flight>.01) shape('M-67 0 L-141 240 L-39 107 L-57 166 L23 42Z','#ffe76b');
      shape('M-51 56 L-63 111 -40 117 -13 73 M15 65 L39 109 64 97 45 47','#84e4e0',k,7);
      shape('M-47 0H47L60 62Q5 81 -55 65Z','#f06665',k,7);
      shape('M-43 6 L-83 25 -86 5 -56 -26 M36 -15L65 -59 89 -46 62 10','#7de3e2',k,7);
      shape('M-89 -107 Q-85 -126 -59 -126 H53 L91 -94 V-15 Q91 7 68 13 H-69 Q-91 9 -91 -10Z','#7de3e2',k,8);
      shape('M54 -125V-92H89','#fff195',k,6);
      for(const ex of [-43,32]) {
        ellipse(ex,-55,27,34,'#fff5e6',k,5); ellipse(ex+5,-52,16,25,'#fb7375',k,4);
        ellipse(ex+8,-56,7,14,k); ellipse(ex+11,-64,4,5,'white');
      }
      line('M-7 -12 Q3 -3 14 -13',k,5);
      shape('M-18 26H22V51H-18Z','#fff09a',k,3); line('M-18 26L2 39 22 26',k,3);
    });
    const wink=beat(t,3.15,3.45,4.0,4.5);
    if(wink>.01) star(343,331,26*wink,'#fff59b');
  }

  function sea({rect,shape,line,ellipse,group},t) {
    const k='#285558', sn='#91d5a8', react=beat(t,2.5,2.87,4.18,4.85);
    rect(0,0,480,640,'#f2a68d');
    for(let i=0;i<5;i++) line('M0 '+(76*i+21)+' Q225 '+(76*i+37)+' 480 '+(76*i+16),'#df8c7e',3);
    ellipse(358,143,68,69,'#d8bb80',k,5); ellipse(358,143,53,54,'#7ec8c4',k,4);
    for(let i=0;i<6;i++) ellipse(358+60*cos(i*TAU/6),143+60*sin(i*TAU/6),3,3,k);
    for(let i=0;i<4;i++) ellipse(340+i*11,151-i*8,4+i,4+i,null,'#d6e9d6',2);
    rect(0,449,480,191,'#e6c37d'); line('M0 466H480',k,5);
    group(201,400,.045*react,1,1,()=>{
      ellipse(-43,-32,85,77,'#d48ac1',k,5);
      line('M-94 -31 Q-89 -89 -41 -86 Q10 -79 0 -34 Q-9 -4 -41 -14 Q-67 -23 -53 -42 Q-40 -54 -29 -40', '#8e5689',6);
      shape('M-106 25 Q-78 50 2 21 Q19 7 18 -58 Q17 -94 45 -91 Q82 -87 83 -47 Q112 -38 111 -13 Q104 25 72 25 Q50 64 -52 59 Q-96 59 -112 49Z',sn,k,5);
      shape('M5 7 Q42 24 66 14 L56 51 Q22 66 -4 57Z','#fff3cf',k,3);
      for(const ex of [32,68]) {
        line('M'+ex+' -70 q-7 -35 -2 -57',k,12); line('M'+ex+' -70 q-7 -35 -2 -57',sn,7);
        ellipse(ex-2,-126,14,20+6*react,'#fff9d8',k,3);
        ellipse(ex+3,-123,5,7,k);
      }
      if(react>.45) ellipse(83,-14,8,13,k); else line('M63 -13 Q78 0 92 -14',k,3);
    });
    shape('M284 422 Q345 446 421 419 Q405 487 356 486 Q306 485 284 422Z','#699fba',k,5);
    ellipse(352,422,68,12,'#ed9957',k,4);
    const drop=ease(t,1.2,2.55), fade=1-ease(t,2.5,2.72);
    if(fade>0) group(349,231+184*drop,.65,fade,fade,()=>rect(-5,-5,10,10,'#fff7d0'));
    if(react>.02) {
      group(351,415,0,react,react,()=>line('M-32 -1 Q-46 -16 -38 -31 M-7 -7 Q-9 -28 -3 -44 M18 -6 Q36 -30 42 -24','#fff0ad',4));
    }
  }

  function rubber({rect,shape,line,ellipse,group},t) {
    const k='#302e2c', milk='#f7eccb', swing=sin(t*TAU/3), jump=hop(t,2.4,3.58);
    rect(0,0,480,640,'#d8ccac'); rect(32,30,416,545,'#ebe0bd');
    for(let i=0;i<5;i++) {
      line('M'+(45+i*81)+' 78q15 -28 29 -7q-27 7 -10 28','#baad8e',2);
      ellipse(46+i*87,548,3,3,'#afa486');
    }
    shape('M0 486 Q260 468 480 485 V640H0Z','#a79a7d');
    for(let i=0;i<8;i++) rect(i*65-10,501,35,10,milk);
    ellipse(238,492,83-23*jump,12,'#847967');
    group(237+14*swing,359-61*jump,.11*swing,1,1,()=>{
      for(const side of [-1,1]) {
        group(31*side,51,-side*.24*swing,1,1,()=>{
          line('M0 0Q-17 26 4 44Q28 65 2 79',k,12);
          ellipse(3+7*side,80,24,9,k);
        });
        group(side*48,0,side*(.17+.35*swing),side,1,()=>{
          line('M0 0 Q48 -2 39 -37 Q31 -62 63 -50',k,11);
          ellipse(68,-52,15,13,milk,k,3);
        });
      }
      shape('M-51 35 Q-73 -4 -34 -51 Q-14 -77 -17 -102 Q3 -118 23 -99 Q24 -69 48 -39 Q91 18 57 48 Q4 81 -51 35Z',k,k,5);
      shape('M2 -106Q-9 -143 11 -151Q13 -121 2 -106Z',k);
      ellipse(0,-11,44,44,milk);
      for(const x of [-17,15]) {
        ellipse(x,-20,9,16,k);
        shape('M'+x+' -21 l11 -7 v10Z',milk);
      }
      ellipse(0,-1,8,5,k); shape('M-22 12 Q0 26 24 8 Q17 42 -5 34 Q-17 32 -22 12Z',k);
    });
    [[65,257],[365,279],[396,204]].forEach(([x,y],i)=>group(x,y+7*sin(t*TAU/3+i),-.12,1,1,()=>{
      ellipse(0,0,9,6,k); line('M7 0v-34q20 5 16 17',k,5);
    }));
  }

  function lab({rect,shape,line,ellipse,group,star},t) {
    const k='#24273f', flash=beat(t,2.02,2.19,2.65,3.38), lean=beat(t,.82,1.72,2.3,3.58);
    rect(0,0,480,640,'#75acae'); shape('M0 0H480V68L0 179Z','#a9c9b8');
    rect(35,113,196,152,'#466d87'); rect(46,125,174,124,'#9acac4');
    line('M56 198H80L93 160 105 211 129 177 141 192 166 192 184 152 207 193','#386b70',5);
    shape('M287 0H315V66L371 84V161H350V100L287 79Z','#b9d6c4',k,4);
    shape('M0 464L480 397V640H0Z','#4a6184'); line('M0 476L480 409',k,6);
    group(169,384+.9*lean, .10*lean,1,1,()=>{
      shape('M-51 47L-45 119 -16 121 -10 66 M8 62L18 119 45 113 39 46',k);
      shape('M-58 -32L21 -52 70 60 -71 78Z','#faf2cd',k,5);
      shape('M-23 -31L2 11 15 -40', '#83ccc0',k,3);
      shape('M32 -24L73 9 105 -25 117 -11 82 38 44 25Z','#f4ecca',k,4);
      shape('M95 -20L104 -40 117 -39 112 -28 130 -33 132 -18 114 -7Z','#ce7648',k,4);
      shape('M-77 -119L31 -154 68 -74 50 -34 -29 -22 -76 -60Z','#efab77',k,5);
      shape('M-81 -102L-96 -134 -73 -129 -73 -159 -41 -150 -27 -177 -9 -158 25 -172 17 -132Z','#bb5145',k,5);
      shape('M-67 -98L-12 -110 -4 -68 -54 -52Z M0 -115L49 -122 58 -89 17 -72Z','#d5f7d3',k,7);
      line('M-12 -95L8 -101',k,6); line('M-43 -70l14 -26 M24 -91l14 -24','#fff9cc',4);
      line('M12 -44l24 -6',k,4);
    });
    shape('M296 417L303 396 385 388 401 407Z','#e3b55f',k,5);
    shape('M318 394L333 310H356L378 390Z','#88d4ce',k,5);
    ellipse(344,300,31,32,'#c2f6d9',k,5);
    if(flash>.01) group(344,289,0,flash,flash,()=>{
      star(0,0,68,'#eaff94'); line('M-55 -12l-18 -18 M46 -26l15 -25 M3 -54l-3 -26','#eaff94',5);
    });
  }

  function candy({rect,ellipse,group,shape,line,star},t) {
    const k='#504054', jump=hop(t,1.2,3.25), wave=beat(t,3.25,3.7,4.5,5.35);
    rect(0,0,480,640,'#a5dedf'); ellipse(366,99,52,52,'#fff0a4');
    for(const [x,y] of [[66,140],[305,179]]) {
      ellipse(x,y,38,13,'#e8f2db'); ellipse(x+14,y-8,18,15,'#e8f2db');
    }
    shape('M0 370Q86 249 184 329T480 283V640H0Z','#afbcca');
    shape('M0 397Q83 345 203 385T480 320V640H0Z','#a8cf91');
    shape('M0 435Q159 371 286 428Q395 460 480 416V640H0Z','#71b68c');
    shape('M0 552Q131 469 252 466T480 523L480 595Q320 509 190 532T0 604Z','#f1ce92');
    for(const [x,y] of [[42,450],[343,481],[400,399],[95,531],[415,551]]) {
      line('M'+x+' '+y+'q-3 -11 -10 -10 m10 10q2 -9 8 -12','#4c986d',3);
    }
    group(215+59*jump,397-107*jump,.12*jump,1,1,()=>{
      line('M-25 -1Q-48 3 -51 24 M23 -8Q53 -13 47 -32',k,7);
      for(const s of [-1,1]) group(s*13,28,s*.35*jump,1,1,()=>{
        line('M0 0q3 15 -3 29',k,6); ellipse(-4,29,9,4,k);
      });
      shape('M-43 -47L-37 -85 -18 -74 Q4 -84 23 -72 L40 -85 46 -43 41 20 Q32 44 1 44 Q-39 44 -44 20Z','#e87cab',k,4);
      ellipse(0,-29,34,28,'#ffdbb5',k,3);
      ellipse(-15,-29,3,5,k); ellipse(14,-29,3,5,k);
      line('M-7 -18Q0 -11 8 -20',k,3);
      line('M-41 7L33 -9','#eac76f',9); rect(4,-4,25,20,'#996c71');
      group(49,-27,-.20-.55*wave,1,1,()=>{
        line('M0 21V-31','#a07f55',6); star(0,-35,17,'#ffe89d');
      });
    });
  }

  function paper({rect,shape,ellipse,group,line},t) {
    const step=hop(t,.95,2.33), toss=hop(t,1.8,3.77), surprise=beat(t,3.29,3.73,4.65,5.35);
    rect(0,0,480,640,'#aec7da');
    shape('M0 278L87 157 137 200 209 102 328 240 408 170 480 246V378H0Z','#91a8be');
    shape('M124 210L209 102 255 162 231 154 219 168 198 152 177 178 172 164Z','#eae7d9');
    shape('M0 352L110 333 229 356 357 319 480 346V640H0Z','#eee9da');
    for(const [x,y,s] of [[28,322,.7],[438,333,1],[364,300,.52]]) {
      group(x,y,0,s,s,()=>{rect(-4,-3,10,49,'#685846');shape('M0 -136L-31 -75 -17 -77 -48 -21 -30 -24 -56 7 49 10 28 -19 44 -14 18 -74 32 -68Z','#638478');});
    }
    function kid(x,y,scale,coat,cap,look) {
      group(x,y,look*.06*surprise,scale,scale,()=>{
        ellipse(2,72,51,8,'#d2cfc4'); rect(-31,49,23,24,'#4c5061'); rect(7,47,24,26,'#4c5061');
        shape('M-35 62L-7 65 -7 73 -40 74Z M8 66L30 61 40 72 8 74Z','#483d3c');
        shape('M-31 -13L34 -15 48 55 25 61 -40 58Z','#c6b7a7');
        shape('M-34 -17L33 -18 45 53 22 58 -43 56Z',coat);
        line('M0 -6L1 52','#575365',2); ellipse(9,19,2,2,'#e8d8ab');
        for(const sign of [-1,1]) group(34*sign,1,sign*(-.42-.4*surprise),1,1,()=>{
          rect(-9,-3,19,43,coat); ellipse(0,41,13,11,cap);
        });
        ellipse(2,-44,52,44,'#b3a89b'); ellipse(0,-48,52,44,'#edbb8f');
        shape('M-52 -55 Q-53 -105 -3 -108 Q47 -108 52 -62 L44 -55 36 -62 Q-3 -77 -48 -55Z',cap);
        ellipse(-3,-108,12,11,cap);
        ellipse(-12,-46,11,14,'#fbf5df'); ellipse(7,-46,11,14,'#fbf5df');
        ellipse(-12+look*3,-45,2.5,3,'#383944'); ellipse(7+look*3,-45,2.5,3,'#383944');
        if(surprise>.55&&look<0) ellipse(0,-24,5,7,'#66504e'); else line('M-8 -25l13 2','#76594e',2);
        shape('M-40 -15Q0 -4 34 -17L30 -7 -35 -3Z',cap);
      });
    }
    kid(144+13*step,405-8*step,1,'#bd6a4e','#3b727b',1);
    kid(339,408,1.05,'#577b90','#c39354',-1);
    const go=ease(t,1.8,3.77), vis=1-ease(t,3.58,3.9);
    if(vis>.01) ellipse(175+141*go,410-36*go-91*toss,10*vis,10*vis,'#fffdf0','#c5cccf',2);
    if(surprise>.02) for(let i=0;i<6;i++) ellipse(319+cos(i)*19*surprise,362+sin(i)*15*surprise,3,3,'#fffdf0');
    for(let i=0;i<28;i++) {const xx=(i*79+30)%480, yy=(i*109)%615+5*sin(t*TAU/6+i); ellipse(xx,yy,2,2,'#fffdf0');}
  }

  function noir({rect,shape,line,ellipse,group},t) {
    const k='#172337', beam=beat(t,.8,2.1,3.8,5.5), cape=sin(t*TAU/3);
    rect(0,0,480,640,'#283a51'); ellipse(341,149,73,73,'#e1ba81');
    shape('M0 248L106 212 182 239 258 161 337 221 480 196V640H0Z','#354761');
    [[0,228,79],[59,321,75],[128,275,65],[217,259,61],[299,317,89],[401,211,83]].forEach(([x,y,w],i)=>{
      rect(x,y,w,460,'#1a2a42'); rect(x+5,y-11,w-12,12,'#223249');
      for(let j=0;j<6;j++) rect(x+12+(j%2)*24,y+24+Math.floor(j/2)*31,6,13,(i+j)%3?'#586077':'#c59965');
    });
    group(480,391,-.14-.55*beam,1,1,()=>shape('M0 0L-433 -78 -401 -151Z','rgba(245,217,158,.19)'));
    shape('M0 435L321 407 480 461V640H0Z','#101c2c');
    shape('M0 435L321 407 480 461 480 473 318 421 0 452Z','#586176');
    group(208,419,0,1,1,()=>{
      shape('M-12 -171 Q-50 -131 -61 -72 Q-89 '+(-21-8*cape)+' -146 '+(-6-11*cape)+' L-107 -7 -96 -20 -81 -11 -62 -26 -55 -17 -23 -40 18 -89Z','#34475f',k,5);
      shape('M-25 -92L-28 -47 -47 -5 -37 2 -5 -5 9 -51 21 -4 46 -1 49 -7 36 -16 40 -67 21 -114Z','#283545',k,5);
      shape('M-29 -152L12 -171 43 -137 33 -88 -14 -75 -34 -105Z','#4a5365',k,5);
      shape('M-32 -150L-8 -155 -8 -101 -27 -69 -49 -70 -51 -83 -36 -107Z','#243245',k,4);
      shape('M-17 -197 L-31 -220 -5 -215 16 -223 31 -207 44 -207 33 -190 28 -159 -1 -151 -16 -168Z','#1a273d',k,4);
      shape('M-5 -176L28 -186 31 -171 19 -156 4 -158Z','#bc8d70');
      shape('M-13 -191L4 -188 -4 -183Z M14 -192L29 -201 26 -191Z','#e6d9a4');
      shape('M-12 -85L33 -95 35 -87 -13 -76Z','#bc9567');
      line('M9 -163l10 -3',k,2);
    });
    shape('M0 561L277 530 480 573V640H0Z','#172235');
    line('M0 562L277 532 480 574','#475266',4);
  }

  function mystery({rect,shape,line,ellipse,group,star},t) {
    const k='#4d3933', glow=beat(t,1.2,2.25,3.8,5.15), wind=sin(t*TAU/6);
    rect(0,0,480,640,'#e0b679'); ellipse(339,140,42,42,'#ffdc8d');
    shape('M0 273L103 195 180 249 251 169 361 233 420 179 480 226V502H0Z','#9a997c');
    function pine(x,y,h,c) {shape('M'+x+' '+(y-h)+'l'+(-h*.19)+' '+(h*.49)+' '+(h*.10)+' '+(-h*.03)+' '+(-h*.20)+' '+(h*.37)+' '+(h*.12)+' '+(-h*.03)+' '+(-h*.15)+' '+(h*.23)+'h'+(h*.62)+'l'+(-h*.15)+' '+(-h*.23)+' '+(h*.09)+' '+(h*.03)+' '+(-h*.19)+' '+(-h*.37)+' '+(h*.10)+' '+(h*.03)+'Z',c);}
    for(let i=0;i<11;i++) pine(i*50-8,389+i%3*8,105+(i*47)%124,'#717e68');
    pine(47,449,236,'#4c695c'); pine(434,439,263,'#4c695c');
    shape('M0 429Q166 379 288 429T480 427V640H0Z','#69795e');
    shape('M0 596Q162 470 349 458Q241 487 184 640H0Z','#b39972');
    group(201,446,.035*wind,1,1,()=>{
      shape('M-34 -28H26L33 54 15 57 -2 0 -14 60 -34 58Z','#5f6672',k,4);
      shape('M-35 51H-11L-13 65 -46 65Z M12 51L32 48 47 60 46 65H11Z','#594337',k,4);
      shape('M-33 -111L12 -116 46 -36 32 -19 -43 -17 -48 -71Z','#cf8959',k,4);
      line('M-29 -110L-9 -27','#535d4c',10);
      shape('M-37 -102L-65 -85 -62 -29 -46 -23 -37 -48Z','#788671',k,4);
      shape('M21 -105 L46 -76 71 -81 75 -65 40 -55 17 -73Z','#ce8a5a',k,4);
      ellipse(76,-74,10,9,'#e8bb89',k,3);
      shape('M-33 -172Q-2 -199 28 -171L35 -147 47 -138 38 -132 35 -115 Q12 -98 -12 -111L-35 -134Z','#ebbe8c',k,4);
      shape('M-43 -153Q-51 -197 -17 -205Q6 -214 26 -194L40 -170 10 -162 -1 -149 -6 -159 -19 -142 -18 -156 -32 -140Z','#794a37',k,4);
      shape('M-44 -172Q-51 -207 -22 -219Q12 -222 27 -193L47 -189 49 -180Q0 -191 -44 -172Z','#859873',k,4);
      ellipse(20,-151,3,5,k); ellipse(33,-151,2,4,k); line('M17 -126q8 4 14 0',k,2);
      group(81,-70,.08*wind+.13*glow,1,1,()=>{
        if(glow>.01) ellipse(0,34,38+12*glow,40+12*glow,'rgba(255,218,128,'+(.19*glow)+')');
        line('M-10 12Q-12 -9 0 -12Q11 -9 10 12',k,3);
        shape('M-17 14H16L21 50H-20Z','#ffda80',k,4); rect(-21,48,43,6,'#555849'); rect(-16,10,34,6,'#555849');
      });
    });
    for(let i=0;i<5;i++){
      const a=t*TAU/6+i; star(309+i*18+6*cos(a),378-(i%3)*25+5*sin(a),2+5*glow,'#ffe7a0');
    }
  }

  function strip({rect,shape,line,ellipse,group},t) {
    const k='#4d443c', nose=hop(t,1.35,3.08), shrug=beat(t,3.1,3.5,4.5,5.2);
    rect(0,0,480,640,'#f9eedc'); ellipse(368,161,30,30,'#edbc80');
    line('M54 200q18 -9 31 -5q12 -15 26 -1q14 -6 23 1 M316 255q12 -8 22 -5q7 -8 18 -1','#baa996',2);
    shape('M0 454Q81 458 161 451Q242 444 327 454T480 453V640H0Z','#e0d9b0');
    line('M0 454Q81 458 161 451Q242 444 327 454T480 453','#817d68',2);
    for(const [x,y] of [[41,472],[109,492],[260,468],[407,491],[357,517]]) line('M'+x+' '+y+'l3 -7 3 6 5 -4','#88856c',2);
    group(162,443,0,1,1,()=>{
      line('M-19 -31l-3 36m36 -36l4 36',k,4);
      ellipse(-27,6,13,5,'#807060',k,2); ellipse(21,6,12,5,'#807060',k,2);
      shape('M-23 -105 Q0 -114 22 -101 L33 -43 Q8 -32 -30 -40Z','#db9273',k,3);
      shape('M-28 -45Q4 -37 30 -47L27 -23 -1 -21 -4 -29 -9 -22 -27 -25Z','#75878a',k,3);
      group(17,-90,-.5*shrug,1,1,()=>line('M0 0q18 14 22 31q3 6 9 0m-9 0l0 7',k,3));
      line('M-25 -84q-11 18 -7 35',k,3);
      shape('M-38 -128Q-46 -157 -24 -172Q-5 -188 19 -173Q43 -157 36 -137Q49 -135 42 -127L32 -124Q25 -99 0 -99Q-25 -96 -38 -128Z','#f1c3a2',k,3);
      line('M-31 -160q-14 -14 -12 -21m7 18q-6 -18 3 -29m2 14q2 -15 11 -15',k,2);
      ellipse(13,-139,2,3,k); ellipse(29,-139,2,3,k); line('M13 -117q6 3 12 0',k,2);
    });
    group(309,446-22*nose,-.08*nose,1,1,()=>{
      line('M-29 -12Q-55 -18 -51 -44Q-36 -33 -28 -27',k,3);
      shape('M-32 -16Q-31 -47 -6 -45Q17 -50 26 -33L26 -6 16 -3 12 -19 -10 -16 -16 -3 -28 -2Z','#f9e9bc',k,3);
      group(18,-42,-.46*nose,1,1,()=>{
        shape('M-18 -19Q-25 -49 -3 -57Q22 -65 25 -40L47 -35Q58 -28 49 -19Q35 -10 15 -13Q6 1 -12 -4Z','#f9e9bc',k,3);
        shape('M-11 -50Q-26 -49 -25 -23Q-24 -6 -14 -7Q-7 -16 -6 -45Z','#9e765a',k,3);
        ellipse(46,-32,7,5,k); ellipse(17,-41,2,3,k);
      });
    });
    group(364+13*cos(t*TAU/6),343-18*nose,0,1,1,()=>{
      ellipse(-5,-3,6,3,'#d7b46c',k,1.5); ellipse(3,-6,4,5,'#eee4ba',k,1.5);
    });
  }

  function suburb({rect,shape,line,ellipse,group},t) {
    const k='#40324a', reach=beat(t,.55,1.6,2.85,4.15), pop=hop(t,2.0,3.6), stare=beat(t,2.25,2.57,3.8,4.85);
    rect(0,0,480,640,'#f3b893');
    rect(45,79,147,107,'#996d59'); rect(51,85,135,95,'#e8d4a0'); rect(58,93,120,80,'#8ebcc1');
    shape('M58 150L85 127 114 148 145 113 178 140V173H58Z','#7da184');
    rect(0,453,480,187,'#899ca4'); ellipse(235,529,203,61,'#ca988d'); ellipse(235,529,174,39,'#dfb398');
    line('M396 335V193',k,7); shape('M364 205L373 142H418L436 205Z','#f4cd6e',k,4);
    shape('M36 429V318Q36 294 69 294H329Q351 294 354 319V428Z','#8ab7a0',k,5);
    line('M190 311V398 M67 386H328','#649783',3);
    shape('M30 381Q28 354 50 355Q70 356 71 383L75 414H324L329 384Q333 357 355 359Q376 360 373 388L365 469H42Z','#78ab98',k,5);
    rect(48,468,12,16,'#775b4d'); rect(346,467,12,16,'#775b4d');
    group(205,351,.04*reach,1,1,()=>{
      shape('M-55 34Q-12 44 18 29L59 25L88 84 72 93 31 55Q-9 77 -41 64Z','#667c98',k,5);
      shape('M70 84L89 79Q108 82 109 98L75 101Z','#945d48',k,4);
      shape('M-67 22Q-64 -58 -37 -83Q-3 -100 22 -79Q47 -57 49 1L56 38Q2 60 -59 46Z','#e89852',k,5);
      shape('M-40 -78L-20 -56 -8 -74 6 -61 19 -83Z','#f3c079',k,3);
      shape('M-51 -134Q-62 -173 -27 -186Q10 -199 27 -172Q43 -164 39 -142L56 -134Q61 -123 45 -122L39 -96Q15 -73 -22 -89L-44 -103Z','#db9d74',k,5);
      shape('M-57 -127Q-77 -137 -64 -156Q-73 -173 -52 -177Q-48 -199 -29 -194Q-11 -208 0 -193Q21 -201 26 -182Q-1 -185 -10 -164L-28 -169 -32 -132Z','#58434c',k,4);
      ellipse(2,-142,12,14+4*stare,'#fff1dc',k,3); ellipse(24,-144,11,13+4*stare,'#fff1dc',k,3);
      ellipse(7,-142-4*stare,3,4,k); ellipse(29,-144-4*stare,3,4,k);
      line('M9 -106Q20 -102 33 -109',k,3);
      group(19,-59,-.48*reach,1,1,()=>{
        shape('M-9 -3Q5 -13 15 -1L35 18 66 15 69 28 35 37Q17 29 -2 16Z','#dc9f77',k,4);
        shape('M53 8L77 1 85 19 61 26Z','#535767',k,3);
        ellipse(73,9,3,3,'#f3ac79');
      });
    });
    shape('M318 446L367 443 389 515 377 519 358 471 325 475 311 518 298 516Z','#b67c5d',k,4);
    ellipse(344,441,58,10,'#d39a6e',k,4);
    shape('M322 410Q344 417 367 410Q366 437 344 439Q325 435 322 410Z','#9a81a7',k,3);
    group(346-55*pop,408-71*pop,.7*pop,1,1,()=>{
      shape('M-10 2Q-17 -5 -8 -9Q-5 -20 2 -12Q12 -15 12 -5Q18 3 9 6Q0 12 -10 2Z','#ffe2a0',k,2);
    });
  }

  function pink({rect,shape,line,ellipse,group},t) {
    const k='#503647', neck='#cb7495', tiptoe=beat(t,.7,1.6,2.6,3.7), alarm=beat(t,2.5,2.83,3.65,4.52), nod=sin(t*TAU/6);
    rect(0,0,480,640,'#f8e8c8');
    shape('M343 0H480V640H392L340 422Z','#eed5a6');
    shape('M0 476L340 422 480 501V640H0Z','#e4c4a4');
    line('M0 476L340 422 480 501','#ad9390',2);
    shape('M58 256L57 143 165 110 163 225Z','#dba7a2');
    shape('M70 239L73 154 151 131 149 217Z','#f1dcaf');
    ellipse(105,178,15,16,'#bd8191');
    shape('M92 214L128 156 135 200Z','#697c78');
    group(239+22*tiptoe,418,-.025*tiptoe,1,1,()=>{
      line('M-9 -17L-13 38 -36 55 -56 54',k,4);
      group(9,-15,-.5*tiptoe,1,1,()=>line('M0 0L9 39 3 59 -19 59',k,4));
      shape('M-55 -70Q-18 -53 4 -60Q19 -85 35 -76Q46 -60 24 -24Q2 -1 -29 -20Q-47 -34 -55 -70Z',neck,k,3);
      shape('M-62 -68Q-39 -72 -8 -49Q-29 -41 -51 -54Z','#b36084',k,3);
      group(18,-59,-.17*alarm,1,1,()=>{
        shape('M-2 15Q37 -36 14 -77Q-7 -114 23 -147Q46 -173 62 -148L52 -137Q34 -150 23 -124Q16 -109 31 -81Q54 -24 14 16Z',neck,k,3);
        shape('M39 -159Q51 -187 70 -175Q85 -170 81 -151L72 -140 48 -141Z','#d788a4',k,3);
        shape('M74 -156L129 -149 78 -144Z','#b77849',k,2);
        line('M43 -168Q34 -182 22 -185 M48 -169Q43 -189 34 -198',k,2);
        ellipse(64,-161,8,10,'#fff3d0',k,2);
        ellipse(68,-161+2*nod,2.5,4,k);
      });
    });
    const wobble=sin((t-2.45)*17)*beat(t,2.45,2.65,3.2,4.45);
    rect(325,371,74,6,'#856c78'); rect(361,377,3,70,'#856c78');
    group(361,370,.24*wobble,1,1,()=>{
      shape('M-11 -58Q-14 -44 -13 -39Q-36 -16 -16 -2H17Q34 -16 12 -39L14 -58Z','#81a6a2',k,3);
      line('M-2 -55Q-8 -82 -25 -91','#6c8273',3);
      ellipse(-27,-91,9,5,'#be7f88');
    });
  }

  const scenes = {
    'elastic-chase': chase, 'graphic-pop': pop, 'absurd-sitcom': sea,
    'rubber-hose': rubber, 'atomic-lab': lab, 'candy-quest': candy,
    'paper-cutout': paper, 'noir-deco': noir, 'mystery-pines': mystery,
    'pastel-strip': strip, 'suburban-satire': suburb, 'pink-pantomime': pink
  };
  window.CartoonScenes = {
    draw(ctx,id,t,width,height) {
      const scene=scenes[id];
      if(typeof scene!=='function') throw new Error('Unknown cartoon scene: '+id);
      ctx.save();
      try {
        const scale=Math.min(width/480,height/640);
        ctx.translate((width-480*scale)/2,(height-640*scale)/2);
        ctx.scale(scale,scale);
        ctx.beginPath(); ctx.rect(0,0,480,640); ctx.clip();
        ctx.lineCap='round'; ctx.lineJoin='round';
        scene(art(ctx), ((t%6)+6)%6);
      } finally {ctx.restore();}
    }
  };
})();
