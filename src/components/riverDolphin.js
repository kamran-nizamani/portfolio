import * as THREE from 'three';

// Each station describes a cross-section of the body or of one of the fins.
// The mesh is built once. Bending, banking and reflection all share one pose.
function makeBody() {
  const xyz = [], tones = [], indices = [];
  const segments = 24;
  function sweep(sections, sectionPoint) {
    const start = xyz.length / 3;
    sections.forEach((section, j) => {
      for (let k=0; k<segments; k++) {
        const a = Math.PI * 2 * k / segments;
        const [x,y,z,tone] = sectionPoint(...section, Math.cos(a), Math.sin(a));
        xyz.push(x,y,z);
        tones.push(tone);
        if (j) {
          const i=start+(j-1)*segments+k, next=start+(j-1)*segments+(k+1)%segments;
          indices.push(i,next,i+segments, next,next+segments,i+segments);
        }
      }
    });
  }
  sweep([
    [.517,-.024,.001,.001],[.512,-.023,.011,.013],[.492,-.022,.015,.018],
    [.417,-.022,.020,.025],[.393,-.019,.026,.032],[.381,-.009,.042,.043],
    [.36,.001,.056,.054],[.334,.007,.069,.063],[.295,.009,.078,.074],
    [.235,.009,.087,.086],[.173,.006,.094,.093],[.08,.004,.098,.095],
    [-.022,0,.093,.088],[-.135,-.002,.079,.07],[-.238,-.003,.059,.045],
    [-.328,-.009,.038,.023],[-.401,-.013,.023,.014],[-.451,-.012,.015,.018],[-.47,-.014,.004,.001],
  ],(x,y,r,z,c,s) => [x,y+r*c,z*s,Math.max(0,Math.min(1,(.05-c)*1.52))]);
  sweep([[.052,.081,.093,.022],[.043,.104,.066,.017],[.026,.132,.04,.012],
    [.002,.159,.026,.008],[-.02,.175,.014,.005],[-.044,.183,.001,.001]],
    (x,y,r,d,c,s)=>[x+c*r,y,s*d,.02]);
  for (const side of [-1,1]) {
    sweep([[.207,-.018,.057,.055,.018],[.18,-.051,.101,.049,.014],
      [.145,-.092,.147,.04,.011],[.105,-.118,.17,.026,.007],[.069,-.132,.175,.002,.001]],
      (x,y,z,r,d,c,s)=>[x+c*r,y+s*d,z*side,.22]);
    sweep([[-.426,.0,.041,.012],[-.441,.047,.057,.016],[-.47,.087,.044,.013],
      [-.501,.126,.028,.009],[-.537,.156,.001,.001]],
      (x,z,r,d,c,s)=>[x+c*r,-.016+s*d-z*.09,z*side,.1]);
    sweep([[-.006,.001],[0,.0065],[.006,.001]],
      (h,r,c,s)=>[.326+c*r,-.006+h,(.066+s*r)*side,-1]);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geo.setAttribute('tone',new THREE.Float32BufferAttribute(tones,1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const common = `
  uniform vec2 size;
  uniform vec4 leap;
  uniform float dark, direction;
`;
const vertexShader = common + `
  attribute float tone;
  uniform float mirror;
  varying vec3 world, skin;
  varying float height, belly;
  void main() {
    float t=leap.w;
    float x=position.x;
    float ang=-atan(1.6*t);
    float tail=smoothstep(.1,.5,-x);
    float flex=sin(7.*t+4.*x)*tail*.085;
    float bank=.12+.16*cos(t*2.4);
    mat2 roll=mat2(cos(bank),sin(bank),-sin(bank),cos(bank));
    mat2 pitch=mat2(cos(ang),sin(ang),-sin(ang),cos(ang));
    vec3 p=position;
    p.yz=roll*p.yz;
    p.y+=flex-.59*x*x;
    p.xy=pitch*p.xy;
    p.xy+=vec2(1.22*t,.415-t*t*.998);
    p.x*=direction;
    vec3 n=normal;
    n.yz=roll*n.yz;
    n.x+=n.y*x*1.1;
    n.xy=pitch*n.xy;
    n.x*=direction;
    skin=n;
    belly=tone;
    height=p.y;
    world=p;
    vec2 pt=leap.xy+vec2(p.x,-p.y*mirror)*leap.z;
    gl_Position=vec4((pt/size*2.-1.)*vec2(1.,-1.),-.7*p.z,1.);
  }
`;
const fragmentShader = common + `
  uniform float mirror, time;
  varying vec3 world, skin;
  varying float height, belly;
  void main() {
    if(height<0.) discard;
    if(mirror<0.) {
      float chop=.5+.5*sin(gl_FragCoord.y*1.2+time*5.+world.x*4.);
      gl_FragColor=vec4(.015,.055,.079,(.12+.5*chop)*exp(-height*3.2));
      return;
    }
    vec3 n=normalize(skin);
    if(n.z<0.) n=-n;
    vec3 l=normalize(vec3(.57,.87,-.3));
    float diffuse=.245+.35*max(.0,n.y)+.29*max(.0,dot(n,l));
    vec3 base=mix(vec3(.20,.355,.48),vec3(.74,.82,.82),max(.0,belly));
    if(belly<-.5)base=vec3(.008,.017,.021);
    vec3 color=base*(diffuse+.16*max(.0,belly))+vec3(.018,.025,.037);
    float spec=max(0.,dot(n,normalize(l+vec3(0.,0.,1.))));
    float rim=pow(1.-abs(n.z),2.)*max(0.,dot(n,l));
    vec3 light=mix(vec3(1.,.77,.53),vec3(.61,.84,1.),dark);
    color*=1.-dark*.39;
    color+=light*(.45*pow(spec,32.)+.5*rim);
    color+=vec3(.155,.26,.32)*max(0.,n.y)*max(0.,n.y);
    color+=vec3(.42,.56,.57)*exp(-height*160.);
    gl_FragColor=vec4(color,1.);
  }
`;

export function addDolphin(scene, uniforms) {
  const model=makeBody();
  const parts=[];
  for (const mirror of [-.63,1]) {
    const material=new THREE.ShaderMaterial({
      uniforms:{...uniforms,mirror:{value:mirror}},vertexShader,fragmentShader,
      side:THREE.DoubleSide,transparent:mirror<0,depthWrite:mirror>0,
    });
    const dolphin=new THREE.Mesh(model,material);
    dolphin.frustumCulled=false;
    dolphin.renderOrder=mirror<0?1:2;
    parts.push(dolphin);
    scene.add(dolphin);
  }
  const drops=new THREE.BufferGeometry();
  const seed=[];
  for(let k=0;k<160;k++) seed.push((k*.61803)%1,(k*.4371)%1,(k*.7153)%1);
  drops.setAttribute('position',new THREE.Float32BufferAttribute(seed,3));
  const splash=new THREE.Points(drops,new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,depthTest:false,
    vertexShader:common+`
      varying float opacity;
      uniform float pixelScale;
      void main(){
        float side=position.x>.5?1.:-1.;
        float dt=leap.w-.64*side-position.z*.24+.11;
        float y=dt*(.28+position.y*1.32)-dt*dt*2.81;
        float x=.78*side+(fract(position.x*2.)-.5)*(.15+dt*1.41);
        vec2 p=leap.xy+vec2(direction*x,-y)*leap.z;
        gl_Position=vec4((p/size*2.-1.)*vec2(1.,-1.),0.,1.);
        opacity=dt>0. && y>.0 ? .84*(1.-smoothstep(.05,.57,dt)):0.;
        gl_PointSize=(.85+position.z*1.6)*pixelScale;
      }
    `,
    fragmentShader:common+`
      varying float opacity;
      void main(){
        gl_FragColor=vec4(vec3(.91,.97,1.),opacity*(1.-.45*dark)*(1.-smoothstep(.14,.5,length(gl_PointCoord-.5))));
      }
    `,
  }));
  splash.frustumCulled=false;
  splash.renderOrder=3;
  scene.add(splash);
  parts.push(splash);
  return {
    show(value){ for(const obj of parts) obj.visible=value; },
    dispose(){model.dispose();drops.dispose();for(const obj of parts)obj.material.dispose();},
  };
}
