// Rest coordinates use the artwork's pixel space. Pin the shoulder seam and
// the part of the cloak resting against the torso. Only the trailing silk is free.
export function createCloth(nx = 32, ny = 26) {
  const count = (nx+1)*(ny+1);
  const rest = new Float32Array(count*3), prev = new Float32Array(count*3);
  const weight = new Float32Array(count), faces = [], edges = [];
  const row = nx+1;
  function connect(i,j,k) {
    const a = i*3, b = j*3;
    edges.push([a,b,Math.hypot(rest[a]-rest[b],rest[a+1]-rest[b+1]),k]);
  }
  for (let j=0;j<=ny;j++) for (let i=0;i<=nx;i++) {
    const n = j*row+i, x = 226+i/nx*131, y = 157+j/ny*157;
    rest[n*3]=x; rest[n*3+1]=y;
    weight[n]= Math.min(1, Math.max(0,(x-245)/96)**1.36) * Math.min(1, Math.max(0,(y-180)/54));
    if(i) connect(n,n-1,0.73);
    if(j) connect(n,n-row,0.73);
    if(i&&j) {
      connect(n,n-row-1,0.34);connect(n-1,n-row,0.34);
      faces.push(n-row-1,n-1,n,n-row-1,n,n-row);
    }
  }
  const pos = rest.slice();prev.set(pos);
  function step(t) {
    for(let i=0;i<count;i++) {
      const w = weight[i], a = i*3;
      if(w===0)continue;
      const x=rest[a], y=rest[a+1], wave=t*2.24-(x-245)*.059-(y-245)*.026;
      const breeze=Math.sin(wave)+.28*Math.sin(1.83*wave+.2*t);
      const gust=.82+.27*Math.sin(.97*t);
      const windX=w*(2.2+4.8*Math.cos(wave*.73))*gust;
      const windY=w*(11*breeze*gust+3*Math.sin(t*1.27-y*.092)-2.5);
      const billow=w*(8*Math.cos(wave)+3*Math.sin(wave*1.38+y*.14));
      for(let d=0;d<3;d++){
        const k=a+d,old=pos[k],vel=(old-prev[k])*.88;
        const force=d===0?windX:d===1?windY:billow;
        pos[k]=old+vel+(rest[k]+force-old)*.105+(d===1?.21*w:0);
        prev[k]=old;
      }
    }
    for(let pass=0;pass<2;pass++) for(const [a,b,len,k] of edges) {
      const wa=weight[a/3],wb=weight[b/3];
      if(wa+wb===0)continue;
      const dx=pos[a]-pos[b],dy=pos[a+1]-pos[b+1],dz=pos[a+2]-pos[b+2];
      const f=(1-len/Math.max(.001,Math.sqrt(dx*dx+dy*dy+dz*dz)))*k/(wa+wb);
      pos[a]-=dx*wa*f;pos[a+1]-=dy*wa*f;pos[a+2]-=dz*wa*f;
      pos[b]+=dx*wb*f;pos[b+1]+=dy*wb*f;pos[b+2]+=dz*wb*f;
    }
  }
  return {pos,rest,faces,weight,step};
}
