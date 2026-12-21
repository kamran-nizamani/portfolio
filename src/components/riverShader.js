export const waterShader = /* glsl */ `
uniform sampler2D sky, skiff, grain;
uniform vec2 size, shift, moon;
uniform vec3 splash;
uniform float day;
uniform vec4 boat, leap;
uniform float time, dark, shore, mobile, direction;
varying vec2 screen;

float noiseAt(vec2 p) { return texture2D(grain, p / 256.).r; }
float hash(vec2 v){
  vec3 q=fract(v.xyx * vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float stars(vec2 px,float spacing,float scale){
  vec2 cell=floor(px/spacing);
  vec2 id=cell+spacing;
  float seed=hash(id);
  vec2 diff=(fract(px/spacing)-vec2(.12+.76*hash(id+1.),.12+.76*hash(id+4.)))*spacing;
  float d=dot(diff,diff)/(scale*scale);
  float wave=.68+.24*sin(80.*seed+time*(1.25+seed))+.08*sin(3.1*time+seed*100.);
  return (1.3*exp(-d*1.7)+.08*exp(-d*.072))*wave*smoothstep(.36,.98,seed);
}
vec3 moonlight(vec2 dr,vec3 col,float radius){
  vec2 p=dr/radius;
  float r=length(p), edge=1.1/radius;
  col+=vec3(.71,.84,1.)*(.14*exp(-r*.45)+.17*exp(-abs(r-1.)*2.1)*(.8+.48*p.x))*(.7+.3*dark);
  if(r<1.+edge){
    vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
    float x=dot(n,vec3(.947,.317,.012))+(.064*noiseAt(42.*p)-.032)*n.z;
    float craters=.54*noiseAt(p*4.)+.29*noiseAt(14.*p)+.17*noiseAt(35.*p);
    float maria=smoothstep(.42,.68,noiseAt(p*2.+vec2(12.,9.))*.55+.45*craters);
    vec3 rock=vec3(1.,.972,.91)*(.625+.33*pow(max(0.,x),.31)+.255*craters-.176*maria);
    rock+=.052*smoothstep(.94,.993,r);
    vec3 shade=mix(col*vec3(.59,.75,.81),vec3(.13,.195,.27),.36)+.032*(craters-.5);
    col=mix(col,mix(shade,rock,smoothstep(-edge,edge,x)),1.-smoothstep(1.-edge,1.+edge,r));
  }
  return col;
}
float wake(vec2 pos,float age,float a) {
  if(age<0. || age>2.2) return 0.;
  float dist=length(pos*vec2(1.,4.25));
  float x=dist-.42*sqrt(age+.01)+a*.026;
  float foam=exp(-dist*dist*25.-5.*age)*(.52+a);
  float crest=exp(-x*x*310.)+.53*exp(-pow(abs(x+.12),2.)*435.);
  return (foam+crest*.42*(.86+a))*(1.-smoothstep(.12,2.2,age));
}
void main() {
  vec2 px=screen*size;
  vec2 normalized=(px-shift)/size;
  float depth=(normalized.y-shore)/(1.-shore);
  float f=clamp(depth,0.,1.);
  vec2 plate=vec2(mix(.5,.676,mobile)+(normalized.x-.5)*mix(.976,.625,mobile),
    .592+min(0.,depth)*(.576*(1.-shore)/shore)+f*.398);
  vec2 lunar=moon+shift*.32;
  float radius=mix(min(size.y*.043,size.x*.028),size.x*.049,mobile);
  float ripple=0., chop=0., sheen=0.;
  if(depth>0.) {
    float perspective=1./(.42+f);
    vec2 q=vec2((normalized.x-.65)*size.x/size.y*33.*perspective,log(.42+f)*68.);
    float a=noiseAt(q*vec2(.41,.51)+time*vec2(.46,-.66))-.5;
    float b=noiseAt(q+time*vec2(-.72,-1.22))-.5;
    float c=noiseAt(q*vec2(1.71,2.42)+time*vec2(.84,-2.1))-.5;
    chop=(b*.74+a*.64+c*.46)*smoothstep(.0,.14,f);
    ripple=chop*(.32+f*1.7);
    plate+=vec2(.007*b,.0065*ripple)*smoothstep(.0,.14,f);
    sheen=(b*.9+c*.47)*(.45+f);
  }
  vec3 col=texture2D(sky,plate).rgb;
  float value=dot(col,vec3(.25,.65,.1));
  vec3 night=vec3(.004,.014,.046)+vec3(.142,.34,.544)*value;
  night*=.66+.34*smoothstep(-.08,.42,abs(depth));
  // Keep the sunset as the default. In daylight the original cloud texture
  // still defines the sky, and the river borrows its blue-green light.
  if(day>.001){
    vec3 blue=mix(vec3(.035,.34,.57),vec3(.70,.867,.91),smoothstep(0.,shore,normalized.y));
    vec3 clouds=blue*(.91+.20*value)+vec3(.32,.22,.13)*max(0.,col.r-col.b*.65);
    float openSky=1.-smoothstep(shore-.12,shore-.065,normalized.y);
    vec3 clearSky=mix(col*.69,clouds,max(openSky,smoothstep(.061,.15,value)));
    vec3 waterDay=vec3(.014,.054,.064)+vec3(.71,1.06,1.18)*value;
    col=mix(col,depth<0.?clearSky:waterDay,day);
  }
  col=mix(col,night,dark);
  if(depth<0.) {
    vec2 field=px-shift*.48+vec2(0.12*time,0.);
    float points=stars(field,39.,1.04)+stars(field,19.,.64)*.49+stars(field,89.,1.51);
    col+=smoothstep(radius,radius+1.,length(px-lunar))*points*vec3(.8,.92,1.)*(.85+.9*dark)*(1.-day)*(1.-smoothstep(.14,.94,normalized.y/shore));
    col=moonlight(px-lunar,col,radius);
  } else {
    float skyPath=abs(px.x-lunar.x+chop*size.x*.095)/size.x;
    float waveLight=exp(-skyPath/(.008+.036*f))*smoothstep(-.08,.39,sheen);
    col+=dark*vec3(.6,.79,1.)*waveLight*(.47-.17*f);
    col+=vec3(.65,.86,1.)*sheen*.068;
    vec2 water=(px-leap.xy)/leap.z;
    water.x*=direction;
    float rings=wake(water+vec2(.78,0.),leap.w+.64,chop)+wake(water-vec2(.78,0.),leap.w-.64,chop);
    float age=time-splash.z;
    if(age>=0. && age<1.4){
      vec2 offset=(px-splash.xy)/min(size.x,size.y);
      rings+=wake(offset*4.9,age*1.5,chop);
    }
    col+=vec3(.55,.72,.84)*rings*(.87-.37*dark);
  }

  // Rotate the rigid hull about its centre of buoyancy. Only its mirror ripples.
  float cs=cos(boat.w),sn=sin(boat.w);
  vec2 local=mat2(cs,-sn,sn,cs)*(px-boat.xy)/boat.z;
  vec2 st=vec2(local.x+.5,local.y*3.+.801);
  float waterLine=local.y+.005*chop;
  if(st.x>-.05 && st.x<1.05 && st.y>.12){
    float under=max(0.,waterLine);
    float spread=under*7.+.098;
    vec2 mirror=vec2(st.x+ripple*.054*spread,.796-under*2.72+chop*.115*spread);
    vec4 refl=texture2D(skiff,clamp(mirror,0.,1.));
    float shadow=(1.-smoothstep(.33,.48,abs(local.x)))*exp(-abs(waterLine)*42.);
    col*=1.-.56*shadow;
    col=mix(col,refl.rgb*vec3(.56,.65,.8),refl.a*smoothstep(-.007,.006,waterLine)*exp(-under*7.)*.87);
    vec4 paint=texture2D(skiff,clamp(st,0.,1.));
    paint.rgb*=1.+day*.25;
    paint.rgb*=mix(vec3(.93,.96,1.),vec3(.64,.78,.92),dark);
    col=mix(col,paint.rgb,paint.a*(1.-smoothstep(-.005,.003,waterLine)));
    col+=vec3(.52,.78,.9)*.28*shadow*exp(-abs(waterLine)*335.)*smoothstep(.02,.41,chop);
  }
  float flame=(1.-day*.68)*(.98+.067*sin(time*5.)+.053*sin(time*10.87)+.084*sin(time*3.38));
  vec2 lamp=local-vec2(.218,-.123);
  float d=length(lamp);
  vec3 gold=vec3(1.,.471,.126);
  col+=flame*(gold*(.56*exp(-35.*d)+.13*exp(-11.*d))+vec3(1.,.78,.44)*exp(-128.*d));
  if(waterLine>-.01) {
    float w=max(.0,waterLine);
    float x=abs(lamp.x+chop*(.037+w*.49));
    float track=exp(-x/(.014+w*.12));
    float brightness=smoothstep(.0,.015,waterLine)*exp(-w*3.6);
    col+=gold*flame*brightness*(track*(.27+2.45*smoothstep(.0,.38,sheen+.09))+.18*exp(-x*12.));
  }
  col*=1.-day*(1.-mobile)*.42*(1.-smoothstep(.43,.635,screen.x));
  gl_FragColor=vec4(col,1.);
}
`;
