// Aspecto de los mundos 3D: texturas de piedra, materiales, cielo, lava, fuego, niebla y el revelado final de la imagen.
// No hay imágenes para bajar: las texturas se dibujan una sola vez en la placa de video al abrir el primer mundo.
// motor.js lo usa así: const A = FQ.aspecto(THREE, renderizador).
FQ.aspecto = (T, ren) => {
  const col = c => new T.Color(c).convertSRGBToLinear(), reloj = { value: 0 };
  const SALIDA = '\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n';

  // ---------- pasadas a pantalla completa (texturas y revelado) ----------
  const escP = new T.Scene(), camP = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), tri = new T.Mesh(new T.BufferGeometry(), null);
  tri.geometry.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); tri.frustumCulled = false; escP.add(tri);
  const pasada = (frag, uniforms = {}, extra = {}) => new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 uv0;void main(){uv0=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 uv0;' + frag, ...extra });
  const pasar = (mat, a) => { tri.material = mat; ren.setRenderTarget(a); ren.render(escP, camP) };

  // ---------- texturas que se repiten sin costura ----------
  const BASE = `
    float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    vec2 h2(vec2 p){return vec2(h1(p),h1(p+47.3));}
    float no(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
    float fb(vec2 u,float n){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*no(u*n+float(i)*17.,n);n*=2.;a*=.5;}return s;}
    // celdas: x = distancia al borde, yz = identidad de la celda, w = altura de su cara inclinada
    vec4 ce(vec2 p,vec2 n,float j){vec2 i=floor(p),f=fract(p),mr,mg,id;float m=9.;
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;mr=r;mg=g;id=c;}}
      float b=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=mg+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;if(dot(mr-r,mr-r)>.0001)b=min(b,dot(.5*(mr+r),normalize(r-mr)));}
      return vec4(b,id,dot(mr,h2(id+9.)-.5)+h1(id+3.)*.5);}`;
  let puede = ren.capabilities.isWebGL2 && !!(ren.extensions.get('EXT_color_buffer_float') || ren.extensions.get('EXT_color_buffer_half_float')); // ¿hay texturas de media precisión?
  const hornear = (cuerpo, lado, fuerza) => {
    const o = new T.WebGLRenderTarget(lado, lado, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, depthBuffer: false });
    o.texture.anisotropy = Math.min(4, ren.capabilities.getMaxAnisotropy()); const m = pasada(BASE + cuerpo + (fuerza ? 'void main(){vec2 a=al(uv0);gl_FragColor=vec4(a,0.,1.);}' : ''));
    if (!fuerza) pasar(m, o); else { // primero la altura y después su inclinación: compila mucho más rápido que todo junto
      const h = new T.WebGLRenderTarget(lado, lado, { type: puede ? T.HalfFloatType : T.UnsignedByteType, minFilter: T.NearestFilter, magFilter: T.NearestFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, depthBuffer: false }); pasar(m, h);
      const n = pasada('uniform sampler2D a;uniform float e,k;void main(){vec2 c=texture2D(a,uv0).xy,d=vec2(texture2D(a,uv0+vec2(e,0.)).x,texture2D(a,uv0+vec2(0.,e)).x)-c.x;gl_FragColor=vec4(clamp(-d*k+.5,0.,1.),c);}', { a: { value: h.texture }, e: { value: 1 / lado }, k: { value: fuerza } }); pasar(n, o); n.dispose(); h.dispose() }
    m.dispose(); return { value: o.texture };
  };
  // todas guardan: rg = inclinación, b = altura, a = grietas o juntas
  const tonoAnt = ren.toneMapping, codAnt = ren.outputEncoding; ren.toneMapping = T.NoToneMapping; ren.outputEncoding = T.LinearEncoding;
  const tR = hornear(`vec2 al(vec2 u){vec2 w=vec2(fb(u+.3,4.),fb(u+.7,4.))-.5;vec4 a=ce(u*7.+w*1.5,vec2(7.),.95),b=ce(u*19.+w*2.,vec2(19.),.9);float gr=smoothstep(.055,.0,ce(u*5.+w*2.2,vec2(5.),.95).x);
    return vec2(clamp(.24+a.w*.34+b.w*.16+(fb(u,10.)-.5)*.62+(no(u*240.,240.)-.5)*.05-gr*.3,0.,1.),gr);}`, 1024, 55);
  const tL = hornear(`vec2 al(vec2 u){vec2 w=(vec2(fb(u+.2,6.),fb(u+.6,6.))-.5)*.34;vec4 a=ce(u*vec2(3.,4.)+w,vec2(3.,4.),.62);float j=smoothstep(.05,.022,a.x);
    return vec2(clamp((.34+a.w*.2+h1(a.yz+5.)*.16)*smoothstep(.015,.1,a.x)+(fb(u,16.)-.5)*.2,0.,1.),j);}`, 1024, 38);
  const tF = hornear(`void main(){vec2 u=uv0,w=vec2(fb(u+.1,5.),fb(u+.5,5.))-.5;vec4 c=ce(u*9.+w*2.6,vec2(9.),.95);gl_FragColor=vec4(fb(u+w*.25,4.),clamp(c.x*2.,0.,1.),fb(u+.37,7.),h1(c.yz));}`, 512);
  ren.setRenderTarget(null); ren.toneMapping = tonoAnt; ren.outputEncoding = codAnt;

  // ---------- piedra y metal ----------
  // Atributos por vértice: luz (fuego cercano, ya calculado), ocl (rincones oscuros) y met (1 = metal).
  const VERT = m => s => {
    Object.assign(s.uniforms, { tR, tL, tF, t: reloj, ...m });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 luz;attribute float ocl,met;varying vec3 vW,vN,vLz;varying vec2 vU;varying float vOc,vMe;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vN=normal;vLz=luz;vOc=ocl;vMe=met;vU=uv;');
  };
  const CAB = `#include <common>
    varying vec3 vW,vN,vLz;varying vec2 vU;varying float vOc,vMe;uniform sampler2D tR,tL,tF;uniform float t;
    vec4 tri(vec3 p,vec3 n,float e,float v,out vec3 g){vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;vec4 a=texture2D(tR,p.zy*vec2(e,e*v)),b=texture2D(tR,p.xz*e),c=texture2D(tR,p.xy*vec2(e,e*v));
      vec2 x=a.xy*2.-1.,y=b.xy*2.-1.,z=c.xy*2.-1.;g=vec3(0.,x.y,x.x)*w.x+vec3(y.x,0.,y.y)*w.y+vec3(z.xy,0.)*w.z;return a*w.x+b*w.y+c*w.z;}`;
  const FUEGO = `#include <aomap_fragment>
    float viv=.9+.1*sin(t*6.3+vW.x*1.7)*sin(t*2.9+vW.z);reflectedLight.indirectDiffuse+=vLz*viv*(diffuseColor.rgb*1.15+.012)*(1.-.5*metalnessFactor);reflectedLight.indirectSpecular+=vLz*viv*material.specularColor*.5;
    reflectedLight.indirectDiffuse*=1.-vOc*.85;reflectedLight.indirectSpecular*=1.-vOc*.95;reflectedLight.directDiffuse*=1.-vOc*.4;`;
  const fragP = (s, partes) => { s.fragmentShader = s.fragmentShader.replace('#include <common>', CAB + (partes.antes || '')).replace('#include <aomap_fragment>', FUEGO); for (const [k, v] of Object.entries(partes)) if (k !== 'antes') s.fragmentShader = s.fragmentShader.replace(`#include <${k}>`, `#include <${k}>\n${v}`) };

  function piedra(m, volcan) {
    const u = volcan ? { uV: { value: new T.Vector4(...volcan) } } : {};
    m.onBeforeCompile = s => { VERT(u)(s); fragP(s, {
      antes: volcan ? 'uniform vec4 uV;' : '',
      color_fragment: `vec3 gp;vec4 g0=tri(vW,normalize(vN),${volcan ? '.11' : '.36'},1.,gp);diffuseColor.rgb*=mix(.35+1.25*g0.b,.85+.3*g0.b,vMe);`,
      roughnessmap_fragment: 'roughnessFactor=mix(.92-.5*g0.b,.3+.25*g0.b,vMe);', metalnessmap_fragment: 'metalnessFactor=vMe;',
      normal_fragment_maps: 'normal=normalize(normal+(viewMatrix*vec4(gp,0.)).xyz*mix(1.15,.22,vMe));',
      // coladas: bajan del cráter por los surcos y se apagan al enfriarse
      emissivemap_fragment: volcan ? `vec2 vd=vW.xz-uV.xy;float vk=(vW.y-uV.w)/uV.z,va=atan(vd.x,vd.y)/6.2832;vec4 f1=texture2D(tF,vec2(va*3.,vk*.55+.1)),f2=texture2D(tF,vec2(va*9.,vk*2.-t*.02));
        float cv=abs(f1.r-.5+(f2.r-.5)*.1),an=.012+.02*vk;float col1=smoothstep(an,an*.25,cv)*smoothstep(.02,.5,vk);totalEmissiveRadiance+=mix(vec3(1.5,.16,.01),vec3(5.5,1.7,.25),col1*smoothstep(.1,.9,vk+f2.b*.3))*col1*(.5+f2.b);
        totalEmissiveRadiance+=vec3(.9,.11,.01)*(smoothstep(an*5.,0.,cv)*.35*smoothstep(.1,.7,vk)+smoothstep(.82,1.02,vk)*.9);` : ''
    }) };
    m.customProgramCacheKey = () => 'piedra' + (volcan ? 'V' : ''); return m;
  }

  // suelo: ceniza en lo plano, basalto en columnas en los cortes y brasas en las grietas
  function terreno(I) {
    const m = new T.MeshStandardMaterial({ roughness: 1 }), cs = Object.fromEntries(I.suelo.map((c, i) => ['s' + i, { value: col(c) }]));
    m.onBeforeCompile = s => { VERT(cs)(s); fragP(s, {
      antes: 'uniform vec3 s0,s1,s2,s3,s4;',
      color_fragment: `vec3 n0=normalize(vN),gA,gB;vec4 a0=tri(vW,n0,.15,.3,gA),b0=tri(vW+3.7,n0,.47,.55,gB);float g0=a0.b*.6+b0.b*.4,plano=smoothstep(.66,.9,n0.y+(g0-.45)*.35);
        float mancha=texture2D(tF,vW.xz*.045).r;vec3 piso=mix(s0,s1,smoothstep(.38,.62,mancha+(g0-.45)*.5)),roca=mix(s2,s3,g0);
        diffuseColor.rgb=mix(roca,piso,plano)*(.35+1.3*g0);diffuseColor.rgb=mix(s4,diffuseColor.rgb,smoothstep(-.1,.6,vW.y));`,
      roughnessmap_fragment: 'roughnessFactor=mix(.5,.95,plano)-.28*g0*(1.-plano*.5);',
      normal_fragment_maps: 'normal=normalize(normal+(viewMatrix*vec4(gA*1.2+gB*.6,0.)).xyz);',
      emissivemap_fragment: I.lava ? `float zona=smoothstep(.53,.68,texture2D(tF,vW.xz*.037+.31).b)*plano,pul=.7+.3*sin(t*1.1+vW.x+vW.z*.7);totalEmissiveRadiance+=vec3(2.6,.42,.03)*pow(a0.a,2.)*zona*pul+vec3(.3,.035,.002)*a0.a*zona;
        float baja=smoothstep(1.,-.35,vW.y);totalEmissiveRadiance+=vec3(1.15,.13,.008)*baja*baja*(.35+g0)+vec3(3.,.55,.05)*pow(smoothstep(.34,-.12,vW.y),2.)*(.5+g0);` : ''
    }) };
    m.customProgramCacheKey = () => 'terreno'; return m;
  }

  // camino: losas negras; en el tramo ganado las juntas se llenan de oro
  function camino(c) {
    const uS = { value: 0 }, m = new T.MeshStandardMaterial({ color: col(c), roughness: .6, side: T.DoubleSide, alphaToCoverage: true });
    m.onBeforeCompile = s => { VERT({ uS })(s); fragP(s, {
      antes: 'uniform float uS;',
      color_fragment: `vec4 l0=texture2D(tL,vU);float bor=abs(vU.x-.5)*2.;float fil=.84+.3*(texture2D(tF,vU*vec2(.3,.22)).r-.35)+.1*l0.b-bor;diffuseColor.a=clamp(fil/max(fwidth(bor),.001)+.5,0.,1.);if(diffuseColor.a<.04)discard;float gan=smoothstep(.12,-.05,vU.y*1.3-uS),oro=l0.a*gan;
        diffuseColor.rgb*=.25+1.5*l0.b;diffuseColor.rgb*=1.-.75*l0.a*(1.-gan);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.56,.14),oro);`,
      roughnessmap_fragment: 'roughnessFactor=mix(.98-.3*l0.b,.3,oro);', metalnessmap_fragment: 'metalnessFactor=oro;', lights_physical_fragment: 'material.specularColor*=mix(.3,1.,oro);',
      normal_fragment_maps: 'vec2 ln=(l0.xy*2.-1.)*(1.-oro);normal=normalize(normal+(viewMatrix*vec4(ln.x,0.,ln.y,0.)).xyz*.9);',
      emissivemap_fragment: 'float pulso=pow(.5+.5*sin(vU.y*1.1-t*1.3),12.);totalEmissiveRadiance+=vec3(1.5,.66,.11)*oro*(.62+1.5*pulso);'
    }) };
    m.customProgramCacheKey = () => 'camino'; m.uS = uS; return m;
  }

  // ---------- lava ----------
  const lava = (u) => new T.ShaderMaterial({ uniforms: { ...u, tF, t: reloj }, vertexShader: 'attribute float hondo;varying float vH,vF;varying vec2 vP;void main(){vH=hondo;vP=position.xz;vec4 m=modelViewMatrix*vec4(position,1.);vF=-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader: `varying float vH,vF;varying vec2 vP;uniform sampler2D tF;uniform float t,fn,ff;uniform vec3 a,fc;
    void main(){vec2 p=vP*.05+vec2(t*.0022,t*.0036),w=(vec2(texture2D(tF,p*.9+t*.0015).r,texture2D(tF,p*.9+.4-t*.0012).b)-.5)*.34;
      vec4 c=texture2D(tF,p*1.35+w),d=texture2D(tF,p*4.1-w*1.4+t*.002);float gran=texture2D(tF,p*.35+.2).r,orilla=smoothstep(-1.35,-.25,vH);
      float cal=smoothstep(.3,.02,c.g+(d.r-.5)*.34)*.8+smoothstep(.5,.72,gran+(d.b-.5)*.2)*.75+orilla*.6+(c.a-.5)*.22;cal=clamp(cal-.06,0.,1.25);
      float piel=smoothstep(.25,.75,d.r)*(.5+.5*d.g);vec3 costra=a*(.35+1.5*piel);
      vec3 q=costra+vec3(1.5,.13,.006)*pow(cal,1.7)+vec3(2.7,.9,.1)*pow(max(cal-.28,0.),2.4);q=mix(q,fc,smoothstep(fn,ff,vF));gl_FragColor=vec4(q,1.);${SALIDA}}` });

  // ---------- cielo: noche azul, resplandor en el horizonte, humo alto y estrellas ----------
  const cieloF = `varying vec3 vD;uniform vec3 c0,c1,c2,c3;uniform sampler2D tF;uniform float t,piso;
    void main(){vec3 d=normalize(vD);float y=d.y;vec3 c=mix(c2,c1,smoothstep(.0,.2,y));c=mix(c,c0,smoothstep(.12,.7,y));
      float br=pow(max(0.,dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(.1,0.,-1.)))),14.);c=mix(c,c3*.42,br*exp(-max(y,0.)*7.)*.6*smoothstep(-.04,.09,y));
      vec2 u=d.xz/(abs(y)+.22);float h=texture2D(tF,u*.07+t*.0006).r*.65+texture2D(tF,u*.19-t*.0009).b*.35;float nu=smoothstep(.42,.72,h)*smoothstep(.02,.25,y);c=mix(c,mix(c1*.55,c3*.3,br*exp(-y*5.)*.8),nu*.75);
      vec2 k=floor(u*70.);float es=fract(sin(dot(k,vec2(12.9898,78.233)))*43758.5);c+=vec3(.75,.85,1.)*step(.9965,es)*smoothstep(.45,.1,length(fract(u*70.)-.5))*smoothstep(.08,.3,y)*(1.-nu);
      c=mix(c,mix(c2,c3*.34+c1*.35,piso),smoothstep(.0,-.25,y)*piso);gl_FragColor=vec4(c,1.);${SALIDA}}`;
  function cielo(I) {
    const u = { tF, t: reloj, piso: { value: 1 } }; I.cielo.forEach((c, i) => u['c' + i] = { value: col(c) });
    const m = new T.Mesh(new T.SphereGeometry(140, 40, 24), new T.ShaderMaterial({ uniforms: u, side: T.BackSide, depthWrite: false, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}', fragmentShader: cieloF }));
    m.frustumCulled = false;
    // el mismo cielo ilumina y se refleja en la piedra y el metal
    const e = new T.Scene(); e.add(m); const g = new T.PMREMGenerator(ren), r = g.fromScene(e, .03, 1, 200); g.dispose(); e.remove(m); u.piso.value = 0;
    return { malla: m, entorno: r.texture };
  }

  // ---------- fuego y niebla: cuadros que miran a la cámara ----------
  function cuadros(lista, frag, mezclaA) {
    const n = lista.length, g = new T.BufferGeometry(), c = new Float32Array(n * 16), e = new Float32Array(n * 8), k = new Float32Array(n * 16), ix = [];
    lista.forEach((q, i) => { for (let j = 0; j < 4; j++) { c.set([q.x, q.y, q.z, i * 1.37], (i * 4 + j) * 4); e.set([j & 1 ? 1 : -1, j & 2 ? 1 : -1], (i * 4 + j) * 2); k.set([q.w, q.h, q.a ?? 1, q.c ?? 0], (i * 4 + j) * 4) } ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3) });
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 12), 3)); g.setAttribute('cen', new T.BufferAttribute(c, 4)); g.setAttribute('esq', new T.BufferAttribute(e, 2)); g.setAttribute('med', new T.BufferAttribute(k, 4)); g.setIndex(ix);
    const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { tF, t: reloj }, transparent: true, depthWrite: false, blending: mezclaA, side: T.DoubleSide,
      vertexShader: 'attribute vec4 cen,med;attribute vec2 esq;varying vec2 q;varying vec4 k;void main(){q=esq;k=vec4(cen.w,med.z,med.w,0.);vec4 m=modelViewMatrix*vec4(cen.xyz,1.);m.xy+=esq*med.xy*.5;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec2 q;varying vec4 k;uniform sampler2D tF;uniform float t;' + frag }));
    m.frustumCulled = false; return m;
  }
  const llamas = L => cuadros(L, `void main(){float y=q.y*.5+.5;vec2 u=vec2(q.x*.16+k.x*.31,y*.2-t*.42+k.x);float n=texture2D(tF,u).r-.47,m=texture2D(tF,u*2.3+.3).b-.47;float x=q.x+(n*1.5+m*.6)*y*1.5;
    float an=.62*pow(max(1.-y,0.),.75)*smoothstep(-.02,.16,y);float d=1.-abs(x)/max(an,.001)+m*.5;float f=smoothstep(0.,.55,d)*smoothstep(1.,.55,y),c=smoothstep(.45,1.1,d)*smoothstep(.75,.05,y);gl_FragColor=vec4((vec3(2.4,.38,.03)*f+vec3(3.2,1.9,.5)*c)*k.y,1.);${SALIDA}}`, T.AdditiveBlending);
  const niebla = (L, c, cal) => { const m = cuadros(L, `uniform vec3 cA,cB;void main(){float r=length(q);vec2 u=q*.13+k.x*.37+vec2(t*.004,0.);float n=texture2D(tF,u).r*.65+texture2D(tF,u*2.4-t*.006).b*.35;float a=smoothstep(1.,.15,r)*smoothstep(.3,.68,n+.22*(1.-r));gl_FragColor=vec4(mix(cA,cB,smoothstep(.3,-.8,q.y)*k.z),a*k.y);${SALIDA}}`, T.NormalBlending); m.material.uniforms.cA = { value: col(c) }; m.material.uniforms.cB = { value: col(cal) }; return m };

  // ---------- revelado: luz que desborda, foco de maqueta, contraste y color ----------
  // Necesita texturas de media precisión; si el teléfono no las tiene, se dibuja directo.
  let R = null;
  const tm = (w, h) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false });
  const uT = () => ({ a: { value: null }, b: { value: null }, p: { value: new T.Vector2() }, k: { value: 1 } });
  const mB = pasada('uniform sampler2D a;uniform vec2 p;uniform float k;vec3 s(float x,float y){return min(texture2D(a,uv0+p*vec2(x,y)).rgb,vec3(12.));}void main(){vec3 c=s(0.,0.)*4.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);c/=8.;float l=max(c.r,max(c.g,c.b));if(k>0.)c*=smoothstep(k,k*2.6,l);gl_FragColor=vec4(c,1.);}', uT());
  const mS = pasada('uniform sampler2D a,b;uniform vec2 p;uniform float k;vec3 s(float x,float y){return texture2D(a,uv0+p*vec2(x,y)).rgb;}void main(){vec3 c=(s(-2.,0.)+s(2.,0.)+s(0.,2.)+s(0.,-2.)+2.*(s(-1.,1.)+s(1.,1.)+s(1.,-1.)+s(-1.,-1.)))/12.;gl_FragColor=vec4(texture2D(b,uv0).rgb+c*k,1.);}', uT());
  const mF = pasada(`uniform sampler2D a,b,d;uniform float foco,t,exp0;uniform vec2 p;
    vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 x=v*(v+.0245786)-.000090537,y=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(x/y),0.,1.);}
    void main(){vec3 c=texture2D(a,uv0).rgb;float dy=uv0.y-foco;float f=smoothstep(.3,.62,dy)*.85+smoothstep(.24,.5,-dy)*.7;c=mix(c,texture2D(d,uv0).rgb,f);c+=texture2D(b,uv0).rgb*.085;
      vec2 v=uv0-.5;c*=1.-dot(v,v)*.75;c=aces(c*exp0);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.06);c+=vec3(-.004,.001,.012)*(1.-l);
      c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.016;gl_FragColor=vec4(c,1.);}`, { a: { value: null }, b: { value: null }, d: { value: null }, foco: { value: .5 }, t: reloj, exp0: { value: 1.5 }, p: { value: new T.Vector2() } });

  function medida(w, h, muestras) {
    if (!puede) return; if (R) { if (R.w === w && R.h === h && R.ms === muestras) return; R.esc.dispose(); R.n.forEach(x => x.dispose()); R.s.forEach(x => x.dispose()) }
    const e = muestras ? new T.WebGLMultisampleRenderTarget(w, h, { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter }) : Object.assign(tm(w, h), { depthBuffer: true }); if (muestras) e.samples = muestras;
    const n = [], s = []; for (let i = 1; i <= 6; i++) n.push(tm(Math.max(2, w >> i), Math.max(2, h >> i))); for (let i = 2; i <= 4; i++) s.push(tm(Math.max(2, w >> i), Math.max(2, h >> i)));
    R = { w, h, ms: muestras, esc: e, n, s };
  }
  function dibujar(esc, cam, foco) {
    if (!puede || !R) { ren.render(esc, cam); return }
    const tono = ren.toneMapping, cod = ren.outputEncoding; ren.toneMapping = T.NoToneMapping; ren.outputEncoding = T.LinearEncoding;
    ren.setRenderTarget(R.esc); ren.render(esc, cam);
    if (!R.visto) { R.visto = true; const g = ren.getContext(); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) { puede = false; ren.setRenderTarget(null); ren.toneMapping = tono; ren.outputEncoding = cod; esc.traverse(o => { if (o.material) o.material.needsUpdate = true }); ren.render(esc, cam); return } }
    const baja = (de, a, w, h, k) => { const u = mB.uniforms; u.a.value = de.texture; u.p.value.set(1 / w, 1 / h); u.k.value = k; pasar(mB, a) };
    const { n, s, w, h } = R; baja(R.esc, n[0], w, h, 0); baja(n[0], n[1], w >> 1, h >> 1, 0); baja(n[1], n[2], w >> 2, h >> 2, .75); for (let i = 3; i < 6; i++) baja(n[i - 1], n[i], w >> i, h >> i, 0);
    // de chico a grande, sumando cada tamaño
    const sube = (de, mas, a, k) => { const u = mS.uniforms; u.a.value = de.texture; u.b.value = mas.texture; u.p.value.set(1 / de.width, 1 / de.height); u.k.value = k; pasar(mS, a) };
    sube(n[5], n[4], s[2], 1.25); sube(s[2], n[3], s[1], 1.15); sube(s[1], n[2], s[0], 1.05);
    const u = mF.uniforms; u.a.value = R.esc.texture; u.b.value = s[0].texture; u.d.value = n[1].texture; u.foco.value = foco; pasar(mF, null);
    ren.toneMapping = tono; ren.outputEncoding = cod;
  }

  // luz del fuego y rincones oscuros, calculados una vez por vértice
  // luces: [x, y, z, alcance, [r, g, b]] · suelo(x, z): altura aproximada del terreno
  function iluminar(g, luces, suelo, extra) {
    const p = g.attributes.position, n = g.attributes.normal, N = p.count, L = new Float32Array(N * 3), O = new Float32Array(N);
    const C = new Map(), celda = 3; luces.forEach(l => { const r = l[3]; for (let a = Math.floor((l[0] - r) / celda); a <= (l[0] + r) / celda; a++) for (let b = Math.floor((l[2] - r) / celda); b <= (l[2] + r) / celda; b++) { const k = a * 1000 + b; (C.get(k) || C.set(k, []).get(k)).push(l) } });
    for (let i = 0; i < N; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = n.getX(i), ny = n.getY(i), nz = n.getZ(i);
      for (const l of C.get(Math.floor(x / celda) * 1000 + Math.floor(z / celda)) || []) { const dx = l[0] - x, dy = l[1] - y, dz = l[2] - z, d = Math.sqrt(dx * dx + dy * dy + dz * dz), r = l[3]; if (d >= r) continue; const c = (nx * dx + ny * dy + nz * dz) / (d + .001), q = (1 - d / r) ** 2 * Math.max(0, c * .78 + .22) / (1 + d * d * .35) * 4; L[i * 3] += l[4][0] * q; L[i * 3 + 1] += l[4][1] * q; L[i * 3 + 2] += l[4][2] * q }
      O[i] = extra ? extra[i] : suelo ? Math.max(0, .62 * (1 - (y - suelo(x, z)) / .55)) * (1 - Math.max(0, ny) * .5) : 0; if (O[i] > .8) O[i] = .8;
    }
    g.setAttribute('luz', new T.BufferAttribute(L, 3)); g.setAttribute('ocl', new T.BufferAttribute(O, 1));
  }

  return { reloj, piedra, terreno, camino, lava, cielo, llamas, niebla, medida, dibujar, iluminar, SALIDA, revela: () => puede };
};
