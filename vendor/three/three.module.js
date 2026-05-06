// Minimal offline-compatible subset of Three.js API used by this demo.
export class Scene { constructor(){ this.children=[]; } add(obj){ this.children.push(obj);} }
export class PerspectiveCamera { constructor(){ this.position=new Vector3(); this.aspect=1; } updateProjectionMatrix(){} }
export class Vector3 { constructor(x=0,y=0,z=0){ this.set(x,y,z);} set(x,y,z){this.x=x;this.y=y;this.z=z;} }
export class AmbientLight { constructor(color,intensity){ this.color=color; this.intensity=intensity; } }
export class DirectionalLight { constructor(color,intensity){ this.color=color; this.intensity=intensity; this.position=new Vector3(); } }
export class MeshStandardMaterial { constructor(params={}){ this.params=params; } }
export class TorusKnotGeometry { constructor(radius=.65,tube=.18){ this.radius=radius; this.tube=tube; } }
export class Mesh {
  constructor(geometry, material){ this.geometry=geometry; this.material=material; this.position=new Vector3(); this.rotation=new Vector3(); this.scale={v:1,setScalar:(v)=>this.scale.v=v}; }
}
export class WebGLRenderer {
  constructor({canvas,alpha=true}={}){ this.canvas=canvas || document.createElement('canvas'); this.ctx=this.canvas.getContext('2d'); this.alpha=alpha; }
  setSize(w,h){ this.canvas.width=w; this.canvas.height=h; }
  render(scene,camera){
    const ctx=this.ctx; if(!ctx) return;
    ctx.clearRect(0,0,this.canvas.width,this.canvas.height);
    if(this.alpha!==true){ ctx.fillStyle='#111'; ctx.fillRect(0,0,this.canvas.width,this.canvas.height); }
    scene.children.filter(c=>c.geometry instanceof TorusKnotGeometry).forEach((m,i)=>{
      const z = Math.max(0.2, 1 - ((m.position.z||0)+10)/20);
      const x=(this.canvas.width/2)+(m.position.x||0)*40;
      const y=(this.canvas.height/2)+(m.position.y||0)*40;
      const r=(m.geometry.radius*32*m.scale.v)*z;
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate((m.rotation.y||0));
      const g=ctx.createRadialGradient(0,0,2,0,0,r);
      g.addColorStop(0,'#f0cf9b'); g.addColorStop(1,'#8a5a2c');
      ctx.fillStyle=g;
      ctx.beginPath();
      ctx.ellipse(0,0,r*1.2,r*0.75,0,0,Math.PI*2);
      ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.15)'; ctx.stroke();
      ctx.restore();
    });
  }
}
