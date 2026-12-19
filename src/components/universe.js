// Coordinates are in a 600-unit square. Project the orbit inclinations and
// depth on the CPU so small GPUs can also show the detailed scenes offline.
const TAU = 2 * Math.PI;
const {sin, cos, sqrt, pow, abs, floor, max, min, exp, atan2, hypot} = Math;
const mint = '#70f9d5', ice = '#93dfff', warm = '#ffcc86', white = '#efffff', lilac = '#bdabff';
const clamp = x => max(0, min(1, x));
function randomStream(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function buffer(w,h=w) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
const lattice = (() => {
  const rnd = randomStream(8314);
  return Float32Array.from({length:65536}, () => rnd());
})();
function noise(x,y) {
  let i=floor(x), j=floor(y);
  x-=i; y-=j;
  x=x*x*(3-2*x); y=y*y*(3-2*y);
  const a=(i+j*256)&65535, b=(a+256)&65535;
  return (lattice[a]*(1-x)+lattice[(a+1)&65535]*x)*(1-y)
    +(lattice[b]*(1-x)+lattice[(b+1)&65535]*x)*y;
}
function terrain(x,y) {
  return noise(x,y)*.48 + noise(2.15*x,2.15*y)*.28 + noise(5*x,5*y)*.14 + noise(13*x,13*y)*.07 + noise(34*x,34*y)*.03;
}

// Cache a sphere rasterized from surface normals, an adjustable sun vector
// and procedural gas bands, rocky terrain, emission or cloud cover.
function sphere(style,phase,side) {
  const canvas=buffer(side), c=canvas.getContext('2d');
  const data=c.createImageData(side,side), pixels=data.data;
  const sx=-sin(phase), sz=cos(phase), sy=-.38;
  for(let j=0;j<side;j++) for(let i=0;i<side;i++) {
    const x=(2*i+1)/side-1, y=(2*j+1)/side-1;
    const z2=1-x*x-y*y;
    if(z2<=0) continue;
    const z=sqrt(z2), a=atan2(x,z), b=Math.asin(y);
    let f=terrain(a*4+5,b*4+10), light=x*sx+y*sy+z*sz;
    let color, shine=0, air=[50,160,174];
    if(style==='gas'){
      const py=b*10+1.2*(f-.5)+.25*sin(a*3+b*13)+.15*sin(a*6);
      const u=terrain(a*1.6+9,py*3)+.075*sin(py*22)+.04*sin(py*80+f*6);
      const v=clamp(2.2*u-.52);
      color=[18+166*v*v,80+140*v,102+121*v];
      air=[68,210,193];
    }else if(style==='terra'||style==='jade'){
      const ocean=style==='terra';
      const rock=clamp((f-.46)*18);
      const cloud=clamp((terrain(8*a+f*3+22,b*11+f*2)-.47)*4);
      color=[14+48*rock+157*cloud,72+67*rock+128*cloud,126-18*rock+103*cloud];
      if(!ocean)color=[color[0]*.9,color[1]*1.33,color[2]*.91];
      air=ocean?[56,152,255]:[36,235,162];
      shine=light<0&&rock>.3?pow(noise(a*148,b*134),17)*195:0;
    }else if(style==='sun'){
      const v=terrain(a*10+4*f,b*9+2*f);
      color=[255,137+110*v,46+153*pow(v,3)];
      air=[255,132,47];light=1;
    }else {
      const k=clamp(f*1.3-.1+noise(65*a,65*b)*.13);
      color=style==='copper'?[225*k,143*k,100*k]:[194*k,207*k,213*k];
      air=style==='copper'?[255,161,94]:[100,161,183];
      light+=(terrain(19*a,19*b)-.5)*.19;
    }
    const l=.035+pow(clamp(light),.76)*1.15;
    const rim=pow(1-z,2.8)*(.25+1.36*clamp(light+.33));
    const offset=(j*side+i)*4;
    for(let k=0;k<3;k++)pixels[offset+k]=[2,8,15][k]+color[k]*l+air[k]*rim+shine*[1,.75,.36][k];
    pixels[offset+3]=255*clamp(z2*side*.28);
  }
  c.putImageData(data,0,0);
  return canvas;
}

export function createUniverse(canvas,world) {
  const c=canvas.getContext('2d',{alpha:true});
  const maps=new Map(), rnd=randomStream(9017+world.length);
  const particles=Array.from({length:650},()=>[rnd(),rnd(),rnd(),rnd()]);
  const cache=(name,build)=>{
    if(!maps.has(name))maps.set(name,build());
    return maps.get(name);
  };
  const colors=[mint,ice,white,warm,lilac];
  let time=0;
  const dot=(x,y,r,color,opacity=1)=>{
    if(r<=0||opacity<=0)return;
    c.globalAlpha=clamp(opacity);c.fillStyle=color;
    if(r<1.5){
      const d=1.77*r;
      c.fillRect(x-d/2,y-d/2,d,d);
      c.globalAlpha=1;
      return;
    }
    c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.globalAlpha=1;
  };
  function glow(x,y,r,color,opacity=1){
    if(r<=0||opacity<=0)return;
    const sprite=cache('glow'+color,()=>{
      const s=buffer(128),g=s.getContext('2d');
      const grad=g.createRadialGradient(64,64,0,64,64,64);
      grad.addColorStop(0,color);grad.addColorStop(.2,color+'a0');
      grad.addColorStop(.55,color+'33');grad.addColorStop(1,color+'00');
      g.fillStyle=grad;g.fillRect(0,0,128,128);return s;
    });
    c.globalCompositeOperation='lighter';c.globalAlpha=clamp(opacity);
    c.drawImage(sprite,x-r,y-r,r*2,r*2);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  }
  function stroke(color,width=1,opacity=.5){
    c.strokeStyle=color;c.lineWidth=width;c.globalAlpha=clamp(opacity);c.stroke();c.globalAlpha=1;
  }
  function line(x,y,X,Y,color=mint,width=1,opacity=.5){
    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);stroke(color,width,opacity);
  }
  function ellipse(x,y,a,b,angle=0,color=mint,width=1,opacity=.48,start=0,end=TAU){
    c.beginPath();c.ellipse(x,y,a,b,angle,start,end);stroke(color,width,opacity);
  }
  function point(a,rx,ry,angle=0,x=0,y=0){
    const u=rx*cos(a),v=ry*sin(a);
    return [x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle)];
  }
  function trail(a,rx,ry,angle,color,length=.8,x=0,y=0,width=2){
    for(let i=0;i<19;i++){
      const u=a-length*i/19;
      ellipse(x,y,rx,ry,angle,color,width*(1-i/24),.9*(1-i/19),u-length/19-.002,u);
    }
  }
  function star(x,y,r,color=ice,spikes=true){
    if (r<=0) return;
    glow(x,y,11*r,color,.34);glow(x,y,4*r,color,.92);
    if(spikes) {
      c.save();c.translate(x,y);
      for(let i=0;i<4;i++){
        c.rotate(Math.PI*.5);c.fillStyle='#e4fffde9';c.beginPath();c.moveTo(-r*.32,0);
        c.lineTo(0,r*(i%2?4:8));c.lineTo(r*.32,0);c.fill();
      }
      c.restore();
    }
    dot(x,y,r,white);
  }
  function planet(x,y,r,style='moon',phase=1.17,angle=0) {
    const side=r<21?64:r<65?150:r>210?660:408;
    const surface=cache(style+phase+'/'+side,()=>sphere(style,phase,side));
    const light=style==='sun'?warm:style==='copper'?'#fb955f':style==='terra'?ice:mint;
    glow(x,y,r*1.42,light,style==='sun'?.86:.25);
    c.save();c.translate(x,y);c.rotate(angle);c.drawImage(surface,-r,-r,r*2,r*2);
    if(r>28)ellipse(0,0,r-.5,r-.5,0,light,1.2,.62,Math.PI*.81,Math.PI*1.58);
    c.restore();
  }
  function sky(){
    glow(0,0,285,'#0e756f',.19);
    for(let i=0;i<380;i++){
      const [a,b,v,u]=particles[i],x=(a-.5)*590,y=(b-.5)*560;
      const k=clamp((280-hypot(x,y))/100);
      const f=.68+.32*sin(1.1*time+i*11);
      if(i%53===0)glow(x,y,50+v*36,i%2?ice:mint,.037*k);
      if(i%49===0&&k>.3)star(x,y,k*(1.4+f),ice);
      else dot(x,y,.35+v*v*1.05,colors[i%3],k*f*(.27+.5*u));
    }
  }

  function rings() {
    const tilt=-.34+.052*sin(time*.48), depth=.282+.049*cos(time*.49);
    const belt=front=>{
      // Only the inclination changes. Cache the 91 concentric strokes on
      // each side, then project the two strips around the moving moons.
      const band=cache(front?'nearBelt':'farBelt',()=>{
        const bitmap=buffer(960,164), brush=bitmap.getContext('2d');
        const a=front?0:Math.PI;
        brush.translate(480,front?4:160);
        brush.scale(2,2);
        brush.lineWidth=1.3;
        for(let i=0;i<91;i++){
          const r=140+i, n=noise(i*.37,5);
          const gaps=i<6||i>48&&i<55||i>80 ? .16 : 1;
          brush.beginPath();
          brush.ellipse(0,0,r,r*.33,0,a,a+Math.PI);
          brush.strokeStyle=i%5===0?warm:i<59?'#9dfce2':'#a8cddf';
          brush.globalAlpha=(.16+.57*n)*gaps;
          brush.stroke();
        }
        return bitmap;
      });
      c.save();
      c.rotate(tilt);
      c.scale(1,depth/.33);
      c.drawImage(band,-240,front?-2:-80,480,82);
      c.restore();
      for(const [u,v,w] of particles){
        const r=139+v*103, angle=u*TAU+time*.31*pow(180/r,1.5);
        if((sin(angle)>0)!==front)continue;
        const [x,y]=point(angle,r,r*depth,tilt);dot(x,y,w*1.45,white,.35+.55*w);
      }
      for(const [i,r] of [245,261].entries()){
        const a=time*(i?.29:.46)+i*3.24+.55;
        if((sin(a)>0)!==front)continue;
        const [x,y]=point(a,r,r*depth,tilt);trail(a,r,r*depth,tilt,i?ice:mint,.63);
        planet(x,y,i?10:15,'moon',.96,tilt);glow(x-5,y-4,10,ice,.43);
      }
    };
    glow(-52,-49,173,mint,.4);belt(false);
    planet(0,0,117,'gas',1.18,tilt+.04);
    belt(true);star(-75,-89,3+.38*sin(time*1.2),mint);
    const a=time*.21+3.25;
    planet(157*cos(a),141*sin(a),22,'moon',1.27,-.5);
  }

  function spiral(){
    // A galaxy of depth-sorted rotating arms and a diffuse stellar bulge.
    const disk=cache('spiral',()=>{
      const s=buffer(1000),g=s.getContext('2d'),prng=randomStream(112);
      g.translate(500,500);g.globalCompositeOperation='lighter';
      for(let i=0;i<19800;i++){
        const f=pow(prng(),1.4),r=f*445;
        const spread=(prng()+prng()+prng()-1.5);
        const a=(i%4)*TAU/4+f*5.4+spread*(i%2===0?.35:.57)+sin(f*19)*.075;
        const x=r*cos(a)+18*(prng()-.5),y=r*sin(a)+18*(prng()-.5);
        g.fillStyle=i%17===0?warm:i%6===0?white:i%3?mint:'#619bff';
        const size=prng();
        g.globalAlpha=(1-f*f)*(size>.91?.8:.28);
        g.fillRect(x,y,1+size*2,1+size*2);
        if(i%9===0){
          g.globalAlpha=.022*(1-f)*min(1,5*f);
          g.beginPath();g.arc(x,y,6+20*size,0,TAU);g.fill();
        }
      }
      return s;
    });
    c.save();c.rotate(-.39+.07*sin(time*.42));c.scale(1,.63+.08*sin(time*.46));c.rotate(time*.205);
    c.globalCompositeOperation='lighter';c.drawImage(disk,-299,-299,598,598);c.restore();
    glow(0,0,125,ice,.49);glow(0,0,74,warm,.88);star(0,0,7+sin(time*2)*.64,white);
    for(let i=0;i<115;i++){
      const [a,b,u]=particles[i],v=time*(.6-.37*b)+a*TAU,r=14+210*b;
      const [x,y]=point(v,r,r*.65,-.38);
      if(i%14===0)star(x,y,u*2+.6,i%3?mint:warm);else dot(x,y,u*1.9+.4,white,.76);
    }
  }

  function comet(){
    const at=(p)=>[-225+p*452,114-244*p+35*sin(5*p+time*.62)];
    const head=-.08+((.57+time*.178)%1.21);
    for(let i=0;i<90;i++)line(...at(i/90),...at((i+1)/90),ice,1,.4);
    for(let i=0;i<6;i++){
      const [x,y]=at(.06+i*.18);
      ellipse(x,y,8,8,0,mint,1,.8);
      star(x,y,2.5,mint,false);
    }
    for(let i=0;i<600;i++){
      const [a,b,v,w]=particles[i],age=(a+time*(.42+w*.29))%1;
      const [x,y]=at(head-age*.66);
      const yy=y+(v-.5)*age*122, k=(1-age)*clamp((x+259)/50)*clamp((1.14-head)*5);
      line(x,yy,x+11*b,yy-6*b,i%4?ice:mint,w*2+.6,k*.84);
    }
    for(let i=0;i<50;i++){
      const [x,y]=at(head-i*.013);glow(x,y,20+i*.61,i<9?white:mint,(1-i/50)*.15*clamp((1.14-head)*5));
    }
    const [x,y]=at(head);
    const k=clamp((1.12-head)*8)*clamp((head+.07)*8);
    glow(x,y,94,ice,.56*k);star(x,y,(6.8+.9*sin(time*2))*k,warm);
    planet(101,92,52,'copper',1.35,-.26);
    planet(158+20*cos(time*.5),53+18*sin(time*.5),9,'moon',1);
  }

  function constellation() {
    const nodes=[[-209,-9],[-133,-80],[-113,72],[-28,-130],[20,-23],[13,132],[94,58],[123,-91],[211,-19],[164,123],[-98,155]];
    const pts=nodes.map(([x,y],i)=>[x+9*cos(.41*time+i),y+12*sin(.69*time+i*7)]);
    const edges=[[0,1],[0,2],[1,3],[1,4],[2,4],[3,7],[4,6],[5,6],[6,8],[7,8],[6,9],[2,10],[10,5],[2,5],[4,7]];
    for(const [i,[a,b]] of edges.entries()){
      const [x,y]=pts[a],[X,Y]=pts[b];
      line(x,y,X,Y,ice,1.25,.57);
      if(i%3===0)continue;
      const p=(time*.44+i*.154)%1;
      const px=x+(X-x)*p, py=y+(Y-y)*p;
      line(px,py,px-(X-x)*.1,py-(Y-y)*.1,mint,2.2,.61);
      star(px,py,1.85,mint,false);
    }
    pts.forEach(([x,y],i)=>{
      const size=(i===4?6.6:3.9)+sin(time*1.6+i)*.9;
      if(i===0||i===8||i===4){
        const r=(time*.48+i*.07)%1;
        ellipse(x,y,14+43*r,14+43*r,0,mint,1.4,.75*(1-r));
      }
      glow(x,y,52,mint,.22);star(x,y,size,i===4?warm:i%3?mint:ice);
    });
  }

  function orbits(){
    for(const front of [false,true]){
      for(let i=0;i<3;i++){
        const theta=i*Math.PI/3+time*.075-.4;
        const a=time*(.75+i*.15)+i*2.12;
        const rx=210,ry=60+sin(time*.54+i)*14;
        if(!front)ellipse(0,0,rx,ry,theta,colors[i],1.8,.55);
        if((sin(a)>0)!==front)continue;
        trail(a,rx,ry,theta,colors[i],1.32,0,0,3.4);
        const [x,y]=point(a,rx,ry,theta);
        star(x,y,5,colors[i]);glow(x,y,33,colors[i],.82);
        for(let j=0;j<32;j++) {
          const [x,y]=point(a-j*.043,rx,ry,theta);
          dot(x+4*cos(j),y+5*sin(j),1.45,white,1-j/32);
        }
      }
      if(!front){
        glow(0,0,117,mint,.58);
        planet(0,0,58,'gas',.72,time*.16);
        star(-39,-42,3.25,white);
      }
    }
  }

  function phases(){
    const a=time*.32;
    const radius=173;
    glow(-27,-20,122,ice,.32);
    planet(0,0,84,'moon',1.25,-.23+sin(a)*.32);
    ellipse(0,0,radius,radius,0,ice,1,.4);
    for(let i=0;i<8;i++){
      const angle=a+TAU*i/8;
      const [x,y]=point(angle,radius,radius);
      const k=(i-4)*Math.PI/4;
      planet(x,y,23.5,'moon',k,-.32);
      if(i===4)star(x-9,y-23,2.1,ice);
      const [u,v]=point(angle+.41,radius,radius);
      dot(u,v,2,mint);
    }
    trail(a+1.37,201,201,0,mint,.78);
    star(...point(a+1.37,201,201),3.4,mint);
  }

  function transmission(){
    const y=65;
    glow(0,y,185,ice,.36);
    for(let i=0;i<5;i++){
      const v=(i*.2+time*.24)%1,r=16+219*v;
      const k=sin(Math.PI*v);
      ellipse(0,y,r,r,0,mint,1.5+1.8*k,k*.87,Math.PI*1.14,Math.PI*1.86);
      ellipse(0,y,r+6,r+6,0,ice,1,k*.47,Math.PI*1.23,Math.PI*1.77);
      for(const sign of [-1,1]){const a=-Math.PI/2+sign*1.11;star(r*cos(a),y+r*sin(a),1.7*k+.32,ice,false);}
    }
    planet(0,370,294,'terra',.92,.98);
    ellipse(0,370,295,295,0,ice,2,.91,3.91,5.51);
    ellipse(0,y+14,51,10,0,mint,1.4,.7);
    glow(0,y,62,ice,.84);star(0,y,6.8+sin(time*5)*.92,mint);
    const x=143*cos(time*.53),h=-103+23*sin(time*.53);
    star(x,h,3.3,warm);trail(time*.53,143,23,0,warm,.55,0,-103,1.2);
  }

  function launch(){
    // A small swept-wing craft under power, viewed along its flight path.
    planet(-110,387,285,'terra',.95,1.13);
    c.save();c.translate(30*sin(time*.62),-39+14*cos(time*.83));c.rotate(.49+.065*sin(time*.83));
    const hull=c.createLinearGradient(-31,0,31,0);
    [[0,'#488a9d'],[.32,'#ecffff'],[.52,'#a5d9dc'],[.54,'#44878f'],[1,'#112634']].forEach(([s,col])=>hull.addColorStop(s,col));
    for(const [a,b,u,v] of particles){
      const progress=(a+time*(.42+.47*v))%1;
      const y=62+progress*214,x=(b-.5)*(17+progress*77);
      line(x,y,x,y+v*17,u>.68?ice:mint,1.3,(1-progress)*.65);
    }
    glow(0,102,81,mint,.46);
    for(let i=0;i<18;i++)glow(0,59+4*i,23-i*.8,i<6?white:ice,(1-i/18)*.5);
    for(const sign of [-1,1]){
      c.save();c.scale(sign,1);
      c.beginPath();c.moveTo(15,-8);c.lineTo(45,45);c.lineTo(47,70);c.lineTo(11,43);c.closePath();
      c.fillStyle='#20556a';c.fill();stroke(mint,1.35,.87);
      line(24,17,41,52,ice,2,.75);c.restore();
    }
    c.beginPath();c.moveTo(0,-111);c.bezierCurveTo(29,-72,27,14,14,54);
    c.lineTo(-14,54);c.bezierCurveTo(-27,14,-29,-72,0,-111);
    c.fillStyle=hull;c.fill();stroke(white,1,.76);
    dot(0,-39,14,'#133448');ellipse(0,-39,14,14,0,mint,2,.87);glow(-5,-44,10,ice,.77);
    line(-21,12,21,12,'#0f535b',5,.96);line(-14,52,14,52,'#083643',10,1);
    star(0,61,5.6,ice);c.restore();
  }

  function ticks(r,n,angle,color,span=TAU){
    for(let i=0;i<n;i++){
      const a=angle+i*span/n,len=i%5===0?11:4;
      line(...point(a,r,r),...point(a,r+len,r+len),color,i%5===0?1.7:1,.67);
    }
  }
  function compass(){
    const a=time*.17;
    for(const r of [59,102,153,185])ellipse(0,0,r,r,0,r===153?warm:mint,1.3,.66);
    ticks(160,120,a,warm);
    for(let i=0;i<12;i++){
      const theta=a+i*TAU/12;
      star(...point(theta,185,185),i%3===0?3.2:1.7,i%3===0?warm:ice,false);
    }
    c.save();c.rotate(.42+.24*sin(time*.71));
    for(let i=0;i<8;i++){
      c.rotate(Math.PI/4);
      for(const side of [-1,1]){
        c.beginPath();c.moveTo(0,i%2?-147:-85);c.lineTo(27*side,-26);c.lineTo(0,0);c.closePath();
        c.fillStyle=side>0?'#0b2d36':i%2?'#9de6d6':'#977955';c.fill();stroke(i%2?mint:warm,1.2,.76);
      }
    }
    c.restore();dot(0,0,27,'#0b202a');ellipse(0,0,27,27,0,warm,1.7,.95);star(0,0,4.6,warm);
    trail(-a*3,209,209,0,mint,1.35);star(...point(-a*3,209,209),3.2,mint);
  }

  function neurons(){
    const points=[];
    for(let i=0;i<68;i++){
      const h=1-(i+.5)/34, r=sqrt(1-h*h),a=2.399963*i+time*.237;
      const x=r*cos(a),z=r*sin(a),y=h*cos(.31)-z*sin(.31);
      points.push([x*175,y*175,(h*sin(.31)+z*cos(.31))*175]);
    }
    glow(0,0,229,mint,.31);
    for(let i=0;i<points.length;i++){
      const [x,y,z]=points[i];
      for(let j=i+1;j<points.length;j++){
        const [X,Y,Z]=points[j];
        if(hypot(x-X,y-Y,z-Z)>93)continue;
        line(x,y,X,Y,z>0?mint:ice,1.1,.33+.00145*z);
        if(j%7===0){
          const k=(time*.58+i*.21)%1;
          dot(x+(X-x)*k,y+(Y-y)*k,2.25,white,.88);
        }
      }
      star(x,y,1.5+(z+175)/211+.6*sin(i+time*1.7),i%7===0?white:mint,false);
    }
    glow(0,0,85,ice,.48);star(0,0,5.9,white);
  }

  function slingshot(){
    const t=time*.69;
    const pos=a=>[188*sin(a),-83*sin(2*a)-37*sin(a)];
    for(let i=0;i<150;i++)line(...pos(i*TAU/150),...pos((i+1)*TAU/150),ice,1,.58);
    planet(-104,29,67,'gas',1.13,.3);
    planet(107,-24,49,'copper',.98,.35);
    for(let i=0;i<60;i++){
      const a=t-.019*i;
      line(...pos(a),...pos(a-.02),mint,3*(1-i/66),1-i/60);
    }
    const [x,y]=pos(t);star(x,y,5.1,mint);
    c.save();c.translate(x,y);c.rotate(atan2(-166*cos(2*t)-37*cos(t),188*cos(t)));
    c.beginPath();c.moveTo(17,0);c.lineTo(-13,-8);c.lineTo(-8,0);c.lineTo(-13,8);c.closePath();
    c.fillStyle=white;c.fill();c.restore();
  }

  function singularity(){
    c.save();c.rotate(-.24+.036*sin(time*.5));
    glow(0,0,202,'#3ac6f7',.48);glow(-45,0,140,warm,.35);
    for(let i=0;i<77;i++){
      const r=89+i*.82,f=exp(-i*.053);
      ellipse(0,0,r,r,0,i<12?white:ice,1.4,f*(.34+noise(i*.8,time*.26)));
    }
    dot(0,0,88,'#01040a');ellipse(0,0,89,89,0,white,2,.95);
    for(let i=0;i<95;i++){
      const r=125+i*1.28;
      const v=(1-i/96)*(.19+noise(i*.41,time*.6)*.66);
      ellipse(0,0,r,r*.16,0,i<29?'#ffdda1':ice,1,v);
    }
    for(const [a,b,u,v] of particles){
      const r=122+b*129, theta=a*TAU+time*pow(159/r,1.5);
      ellipse(0,0,r,r*.16,0,u>.59?warm:ice,v+1,.7*(1-b),theta,theta+.17*v);
    }
    glow(-96,-5,52,warm,.73);glow(105,0,39,ice,.68);
    c.restore();
  }

  function station(){
    c.save();c.rotate(-.37);
    const offset=time*.31;
    for(const front of [false,true]){
      for(let i=0;i<52;i++){
        const a=offset+i*TAU/52;
        if((sin(a)>0)!==front)continue;
        for(let j=0;j<3;j++){
          ellipse(0,j*6,199,76,0,j===2?'#144355':j===1?'#31858c':'#91d3da',16,.95,a-.05,a+.05);
        }
        ellipse(0,0,199,76,0,i%4?mint:warm,3,.92,a-.047,a+.047);
        if(i%4===0)star(...point(a,199,76),2.45,mint,false);
      }
      if(!front) {
        planet(0,0,103,'terra',1.01,.58);glow(0,0,120,mint,.12);
        ellipse(0,0,131,131,0,ice,1,.45);ticks(133,96,-offset,ice);
      }
    }
    c.restore();
  }

  function shield(){
    planet(0,0,128,'jade',.86,-.47);
    const off=.12*sin(time*.8);
    for(let j=0;j<3;j++){
      c.beginPath();
      for(let k=0;k<7;k++){
        const a=k*TAU/6-Math.PI/2+off+j*.022,r=171+j*8;
        c.lineTo(...point(a,r*1.08,r));
      }
      stroke(j===0?white:mint,j?1.3:2,.79-j*.17);
    }
    for(let i=0;i<6;i++){
      const a=i*TAU/6-Math.PI/2+off;
      star(...point(a,185,171),3.4+sin(time*2-i),mint);
      const k=(time*.54)%1;
      const [x,y]=point(a,185,171),[X,Y]=point(a+TAU/6,185,171);
      dot(x+(X-x)*k,y+(Y-y)*k,2.3,white);
    }
    const y=93*sin(time*1.15),w=sqrt(125*125-y*y);
    const g=c.createLinearGradient(0,y-33,0,y);
    g.addColorStop(0,'#56ffdb00');g.addColorStop(1,'#56ffdb73');
    c.save();c.beginPath();c.arc(0,0,126,0,TAU);c.clip();
    c.fillStyle=g;c.fillRect(-128,y-33,256,33);line(-w,y,w,y,mint,2.4,1);c.restore();
  }

  function pulsar(){
    const p=(time*.71)%1;
    for(let i=0;i<5;i++){
      const a=(i+p)/5;ellipse(0,0,200*a,200*a,0,ice,1.8,(1-a)*.8);
    }
    glow(0,0,156,ice,.39);
    for(const sign of [-1,1]){
      const theta=-1.24+.27*cos(time*1.53)+(sign===1?0:Math.PI);
      for(let i=0;i<50;i++){
        const r=36+i*3.4;
        glow(r*cos(theta),r*sin(theta),3+i*.49,ice,(1-i/50)*.32);
      }
    }
    planet(0,0,44,'sun',.5,.2);glow(0,0,85,white,.75);
    c.beginPath();
    for(let i=0;i<430;i++){
      const x=i-215,f=x*.08-time*3,h=sin(f)*6+pow(abs(sin(f*.57)),18)*sin(4*f)*46;
      c.lineTo(x,h);
    }
    stroke(mint,1.8,.97);star(430*p-215,0,2.9,white,false);
  }

  function radar(){
    const a=time*.84;
    const g=c.createRadialGradient(0,0,8,0,0,172);
    g.addColorStop(0,'#155560');g.addColorStop(1,'#07242c');
    c.fillStyle=g;c.beginPath();c.arc(0,0,171,0,TAU);c.fill();
    for(const r of [42,85,128,171])ellipse(0,0,r,r,0,mint,1.1,.37);
    ticks(178,96,-.16*time,ice);
    for(let i=0;i<8;i++)line(0,0,...point(i*TAU/8,171,171),mint,1,.35);
    for(let i=0;i<83;i++){
      const sweep=a-i*.015;
      c.beginPath();c.moveTo(0,0);c.arc(0,0,170,sweep-.016,sweep);c.fillStyle='rgba(65,245,210,'+.51*(1-i/83)+')';c.fill();
    }
    line(0,0,...point(a,171,171),white,1.7,.95);
    for(let i=0;i<19;i++){
      const [u,v]=particles[i],theta=u*TAU;
      const [x,y]=point(theta,35+v*125,35+v*125);
      const age=((a-theta+TAU)%TAU);
      const k=exp(-age*.72);
      const col=i%4?mint:warm;star(x,y,1.2+3*k,col,false);
      if(k>.32)ellipse(x,y,6+age*11,6+age*11,0,col,1.5,k);
    }
    star(0,0,3,white);
  }

  function atlas(){
    const tilt=.32*sin(time*.39);
    for(let i=2;i>=0;i--){
      const y=84*i-82+sin(time+i)*8;
      c.save();c.translate(0,y);c.scale(1,.46);c.rotate(Math.PI/4+tilt);
      c.fillStyle=['#0c3c4edb','#0b3148db','#08293de6'][i];
      c.beginPath();c.rect(-143,-143,286,286);c.fill();stroke(i===0?mint:ice,2.7,.83);
      for(let j=-5;j<=5;j++){
        line(-143,j*24,143,j*24,ice,1,.21);line(j*24,-143,j*24,143,ice,1,.21);
      }
      for(let j=0;j<7;j++){
        const u=particles[8*i+j],v=particles[8*i+j+1];
        line((u[0]-.5)*240,(u[1]-.5)*240,(v[0]-.5)*240,(v[1]-.5)*240,mint,2.2,.85);
        star((u[0]-.5)*240,(u[1]-.5)*240,4.8,j%2?mint:warm,false);
      }
      c.restore();
    }
    for(let i=-1;i<2;i++){
      const x=i*79;line(x,-173,x,122,ice,1,.52);star(x,-173+295*((time*.33+i*.31+1)%1),3.7,mint);
    }
  }

  function binary(){
    const a=time*.4;
    const [x,y]=point(a,134,68,-.4);
    const bodies=[[x,y,49,'sun',warm],[-x,-y,41,'gas',ice]];
    for(let i=0;i<600;i++){
      const [u,v,b]=particles[i],k=i%2;
      const [cx,cy,,,col]=bodies[k];
      const theta=a+u*7+time*.48+(k?0:Math.PI),r=65+v*63;
      const px=cx+r*cos(theta),py=cy+sin(theta)*r*.57;
      dot(px,py,b*1.8+.4,col,.22+.74*(1-v));
    }
    for(const [px,py,r,s,col] of bodies){
      glow(px,py,137,col,.6);planet(px,py,r,s,.42,time*.19);glow(px-10,py-18,r,col,.5);
    }
    star(0,0,3.1+1.4*sin(time*2.5),white);
  }

  function helix(){
    c.save();c.rotate(.59);
    const helixPoint=(a,y)=>[sin(a)*(.9+.14*cos(y*.015))*91,y];
    for(let i=0;i<156;i++){
      const y=i*2.43-190,angle=y*.036-time*1.18;
      const brightness=clamp((193-abs(y))/49);
      const a=helixPoint(angle,y),b=helixPoint(angle+Math.PI,y);
      if(i%6===0)line(...a,...b,ice,1.6,.52*brightness);
      for(const [j,p] of [a,b].entries()){
        const z=.62+.38*cos(angle+Math.PI*j);
        const color=j?lilac:mint;
        dot(...p,(1.4+z*2.1)*brightness,color,.92);
        glow(...p,18,color,z*.26*brightness);
        if(i%12===0)star(...p,brightness*(1.7+z),color,false);
      }
    }
    c.restore();
  }
  function eclipse(){
    const a=time*.32;
    glow(0,0,217,warm,.74);dot(0,0,125,'#020d16');
    ellipse(0,0,126,126,0,warm,2.2,.94);
    star(...point(a,127,127),6,warm);
    trail(a,126,126,0,warm,.74,0,0,4);
  }
  const scenes={rings,spiral,comet,constellation,orbits,phases,transmission,launch,compass,
    neurons,slingshot,singularity,station,shield,pulsar,radar,atlas,binary,helix,eclipse};
  return {
    draw(seconds,dx,dy){
      time=seconds;
      c.setTransform(canvas.width/600,0,0,canvas.height/600,0,0);
      c.clearRect(0,0,600,600);
      c.save();c.translate(300+dx*5,300+dy*5);sky();
      c.translate(8*dx,8*dy);c.lineCap='round';
      scenes[world]();c.restore();
    },
    dispose(){maps.clear();}
  };
}
