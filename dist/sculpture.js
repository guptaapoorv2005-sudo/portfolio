(() => {
  const canvas = document.querySelector('#knot');
  const poster = document.querySelector('.knot-static');
  const hint = document.querySelector('.hint');
  const button = document.querySelector('.motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl', {alpha:true, antialias:true, premultipliedAlpha:false});
  const staticView = () => {
    canvas.hidden = true;
    poster.hidden = false;
    button.hidden = true;
    hint.textContent = 'Trefoil curve';
  };
  if (!gl) { staticView(); return; }
  const vertex = `
    attribute vec3 position, normal;
    uniform float yaw, pitch, aspect;
    varying vec3 n;
    vec3 rotate(vec3 p) {
      float c = cos(yaw), s = sin(yaw);
      p = vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
      c=cos(pitch); s=sin(pitch);
      return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);
    }
    void main() {
      vec3 p=rotate(position);
      n=rotate(normal);
      float scale=min(0.305,0.34*aspect);
      gl_Position=vec4(p.x*scale/aspect,p.y*scale+0.055,-p.z*0.12,1.);
    }`;
  const fragment = `
    precision mediump float;
    varying vec3 n;
    void main() {
      vec3 m=normalize(n);
      float v=dot(m,normalize(vec3(-0.42,0.72,0.65)));
      float diffuse=clamp(v*0.55+0.53,0.,1.);
      float reflection=smoothstep(-0.22,0.16,m.y+0.46*m.x);
      vec3 color=mix(vec3(.10,.13,.22),vec3(.78,.83,.91),diffuse);
      color=mix(color,vec3(.96,.98,1.),reflection*0.75);
      float highlight=pow(max(0.,dot(m,normalize(vec3(-.32,.61,.73)))),10.);
      gl_FragColor=vec4(color+vec3(.21)*highlight,1.);
    }`;
  function compile(type,source){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error('Shader compilation failed');
    return shader;
  }
  const program=gl.createProgram();
  try {
    gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));
    gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error('Program link failed');
  } catch { staticView(); return; }
  gl.useProgram(program);
  const unit = a => {const len=Math.hypot(...a);return a.map(v=>v/len)};
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const center=t=>[Math.sin(t)+1.8*Math.sin(2*t),Math.cos(t)-1.8*Math.cos(2*t),-.98*Math.sin(3*t)];
  // Each rib is a beveled metal disc perpendicular to the trefoil's tangent.
  const vertices=[], indices=[], segments=40, ribs=112;
  const rings=[[-.046,.44,-1,0],[-.045,.50,-.8,.6],[-.021,.525,-.3,.95],[.021,.525,.3,.95],[.045,.50,.8,.6],[.046,.44,1,0]];
  for(let i=0;i<ribs;i++){
    const t=i/ribs*Math.PI*2, p=center(t), next=center(t+.001), prev=center(t-.001);
    const tangent=unit(next.map((v,k)=>v-prev[k]));
    const u=unit(cross(tangent,[0,0,1])), v=cross(tangent,u);
    const start=vertices.length/6;
    for(const [offset,radius,axial,radial] of rings){
      for(let j=0;j<segments;j++){
        const angle=j/segments*2*Math.PI, r=u.map((v0,k)=>v0*Math.cos(angle)+v[k]*Math.sin(angle));
        vertices.push(...p.map((v0,k)=>v0+offset*tangent[k]+radius*r[k]),...tangent.map((v0,k)=>axial*v0+radial*r[k]));
      }
    }
    for(let k=0;k<rings.length-1;k++)for(let j=0;j<segments;j++){
      const a=start+k*segments+j,b=start+k*segments+(j+1)%segments;
      indices.push(a,b,a+segments,b,b+segments,a+segments);
    }
    for(let j=1;j<segments-1;j++){
      const last=start+(rings.length-1)*segments;
      indices.push(start,start+j,start+j+1,last,last+j+1,last+j);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  for(const [name,offset] of [['position',0],['normal',12]]){
    const id=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,3,gl.FLOAT,false,24,offset);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  const uniforms=Object.fromEntries(['yaw','pitch','aspect'].map(k=>[k,gl.getUniformLocation(program,k)]));
  let yaw=-.30,pitch=.32,playing=!reduced.matches,visible=true,drag=null,frame=0,lastTime=0;
  function draw(){
    const ratio=Math.min(devicePixelRatio||1,1.8);
    const w=Math.max(1,Math.round(canvas.clientWidth*ratio)),h=Math.max(1,Math.round(canvas.clientHeight*ratio));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(uniforms.yaw,yaw);gl.uniform1f(uniforms.pitch,pitch);gl.uniform1f(uniforms.aspect,w/h);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
  }
  function loop(time){
    frame=0;
    if(!visible||!playing||document.hidden||drag)return;
    if(time-lastTime>=32){yaw+=Math.min(time-lastTime,80)*.000085;lastTime=time;draw()}
    frame=requestAnimationFrame(loop);
  }
  function sync(){
    cancelAnimationFrame(frame);frame=0;lastTime=performance.now();
    button.textContent=playing?'Ⅱ':'▷';button.title=button.ariaLabel=playing?'Pause rotation':'Play rotation';
    if(playing&&visible&&!drag&&!document.hidden)frame=requestAnimationFrame(loop);
  }
  canvas.hidden=false;poster.hidden=true;button.hidden=false;
  hint.querySelector('span').textContent='Drag to rotate';
  draw();sync();
  button.addEventListener('click',()=>{playing=!playing;sync()});
  canvas.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);sync()});
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    yaw+=(e.clientX-drag.x)*.009;pitch=Math.max(-1.4,Math.min(1.4,pitch+(e.clientY-drag.y)*.008));
    drag.x=e.clientX;drag.y=e.clientY;draw();
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;sync()});
  canvas.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();yaw+=e.key==='ArrowLeft'?-.15:.15;draw();
  });
  reduced.addEventListener('change',()=>{playing=!reduced.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  new ResizeObserver(draw).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  canvas.addEventListener('webglcontextlost',()=>{playing=false;sync();staticView()});
})();
