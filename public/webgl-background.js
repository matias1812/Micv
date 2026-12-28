(() => {
  const canvas = document.getElementById('webgl-background');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let gl;
  try {gl=canvas.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power'});}catch{return;}
  if(!gl)return;
  const vertex=`
    attribute vec3 a;
    uniform float t;
    uniform float ratio;
    uniform float scale;
    uniform float mode;
    varying float v;
    void main(){
      float angle=a.x+t*(0.025+0.012*a.z);
      float rad=a.y;
      vec2 p=vec2(cos(angle)*rad,sin(angle)*rad);
      p.x+=sin(a.z*8.0+t*0.10)*0.15;
      p.y+=0.075*sin(angle*3.0+t*0.21);
      p.x=p.x/max(1.0,ratio*0.63)+0.22;
      p.y+=-0.10;
      if(mode>.5){
        float spin=a.x+t*(.15+.2*a.z);
        float r=.20+pow(a.z,.7)*.45+(a.y-.9)*.12;
        vec2 swirl=vec2(cos(spin)*r,sin(spin)*r*.80);
        swirl.x/=max(.70,ratio);
        float center=mode>1.5&&ratio>1.18?.52:0.;
        float vertical=mode>1.5?(ratio>1.18?0.:.30):.14;
        p=swirl+vec2(center,vertical);
      }
      gl_Position=vec4(p,0.0,1.0);
      gl_PointSize=(mode>.5?2.2+a.z*3.:1.8+a.z*1.9)*scale;
      v=a.z;
    }
  `;
  const fragment=`
    precision mediump float;
    varying float v;
    uniform float dark;
    void main(){
      float d=length(gl_PointCoord-vec2(.5));
      float alpha=(1.0-smoothstep(.15,.5,d))*(.10+v*.32);
      vec3 color=mix(vec3(.17,.57,.60),vec3(.40,.39,.82),v);
      if(dark>.5) color=mix(vec3(.28,.84,.82),vec3(.55,.50,.97),v);
      gl_FragColor=vec4(color,alpha);
    }
  `;
  function shader(type,src){
    const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;
  }
  const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);
  if(!vs||!fs)return;
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  gl.deleteShader(vs);gl.deleteShader(fs);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
  gl.useProgram(program);
  const points=650, data=new Float32Array(points*3);
  let seed=42;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<points;i++){data[i*3]=rnd()*Math.PI*2;data[i*3+1]=0.3+Math.sqrt(rnd())*1.45;data[i*3+2]=rnd();}
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0);
  const t=gl.getUniformLocation(program,'t'), ratio=gl.getUniformLocation(program,'ratio'),scale=gl.getUniformLocation(program,'scale'),dark=gl.getUniformLocation(program,'dark'),mode=gl.getUniformLocation(program,'mode');
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let id=0,last=0,alive=true;
  function resize(){const dpr=Math.min(devicePixelRatio||1,1.25);canvas.width=Math.max(1,Math.round(innerWidth*dpr));canvas.height=Math.max(1,Math.round(innerHeight*dpr));gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(ratio,canvas.width/canvas.height);gl.uniform1f(scale,dpr);}
  function frame(now){
    if(!alive||document.hidden||motion.matches){id=0;return;}
    if(now-last>=40){last=now;gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(t,now*.001);gl.uniform1f(dark,document.documentElement.dataset.theme==='dark'?1:0);const kind=document.documentElement.dataset.portfolioLoading==='true'?1:document.body.dataset.page==='error'?2:0;gl.uniform1f(mode,kind);canvas.dataset.scene=kind===1?'loading':kind===2?'error':'background';gl.drawArrays(gl.POINTS,0,points);}
    id=requestAnimationFrame(frame);
  }
  function sync(){if(!alive||document.hidden||motion.matches){if(id)cancelAnimationFrame(id);id=0;}else if(!id)id=requestAnimationFrame(frame);}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();alive=false;if(id)cancelAnimationFrame(id);id=0;canvas.style.display='none';},{once:true});
  addEventListener('resize',()=>{if(alive)resize()},{passive:true});document.addEventListener('visibilitychange',sync);motion.addEventListener?.('change',sync);
  resize();canvas.dataset.renderer='webgl';sync();
})();
