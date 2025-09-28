import { NextRequest } from 'next/server';
import palettesData from '@/data/palettes.json';

type RGB = [number,number,number];
type LAB = [number,number,number];

interface Palette {
  brand: string;
  line: string;
  code: string;
  name: string;
  L: number;
  a: number;
  b: number;
  hex: string;
  product_url?: string;
}

const palettes: Palette[] = palettesData as Palette[];

function srgbToLinear(c:number){ c/=255; return c<=0.04045? c/12.92 : Math.pow((c+0.055)/1.055,2.4); }
function rgbToXyz([r,g,b]:RGB){
  const R=srgbToLinear(r), G=srgbToLinear(g), B=srgbToLinear(b);
  const x = R*0.4124564 + G*0.3575761 + B*0.1804375;
  const y = R*0.2126729 + G*0.7151522 + B*0.0721750;
  const z = R*0.0193339 + G*0.1191920 + B*0.9503041;
  return [x,y,z];
}
function xyzToLab([x,y,z]:[number,number,number]):[number,number,number]{
  const Xn=0.95047, Yn=1.00000, Zn=1.08883;
  const fx = f(x/Xn), fy = f(y/Yn), fz = f(z/Zn);
  return [116*fy - 16, 500*(fx-fy), 200*(fy-fz)];
  function f(t:number){ return t>Math.pow(6/29,3) ? Math.cbrt(t) : (t*(29/6)*(29/6)/3 + 4/29); }
}
function rgbToLab(rgb:RGB):LAB{ return xyzToLab(rgbToXyz(rgb) as [number,number,number]) as LAB; }

function deltaE2000(lab1:LAB, lab2:LAB){
  const [L1,a1,b1]=lab1, [L2,a2,b2]=lab2;
  const kL=1, kC=1, kH=1;
  const C1 = Math.hypot(a1,b1);
  const C2 = Math.hypot(a2,b2);
  const Cbar = (C1+C2)/2;
  const G = 0.5*(1-Math.sqrt(Math.pow(Cbar,7)/(Math.pow(Cbar,7)+Math.pow(25,7))));
  const a1p = (1+G)*a1;
  const a2p = (1+G)*a2;
  const C1p = Math.hypot(a1p,b1);
  const C2p = Math.hypot(a2p,b2);
  const h1p = hp(a1p,b1);
  const h2p = hp(a2p,b2);
  const dLp = L2-L1;
  const dCp = C2p-C1p;
  let dhp = h2p - h1p;
  if (isNaN(h1p) || isNaN(h2p)) dhp = 0;
  else {
    if (dhp > 180) dhp -= 360;
    if (dhp < -180) dhp += 360;
  }
  const dHp = 2*Math.sqrt(C1p*C2p)*Math.sin(deg2rad(dhp/2));
  const Lbar = (L1+L2)/2;
  const Cbarp = (C1p+C2p)/2;
  let hbarp = 0;
  if (isNaN(h1p) && isNaN(h2p)) hbarp = 0;
  else if (Math.abs(h1p - h2p) > 180) hbarp = (h1p + h2p + 360)/2;
  else hbarp = (h1p + h2p)/2;
  const T = 1 - 0.17*Math.cos(deg2rad(hbarp-30)) + 0.24*Math.cos(deg2rad(2*hbarp)) + 0.32*Math.cos(deg2rad(3*hbarp+6)) - 0.20*Math.cos(deg2rad(4*hbarp-63));
  const Sl = 1 + (0.015*Math.pow(Lbar-50,2))/Math.sqrt(20+Math.pow(Lbar-50,2));
  const Sc = 1 + 0.045*Cbarp;
  const Sh = 1 + 0.015*Cbarp*T;
  const dtheta = 30 * Math.exp(-Math.pow((hbarp-275)/25,2));
  const Rc = 2*Math.sqrt(Math.pow(Cbarp,7)/(Math.pow(Cbarp,7)+Math.pow(25,7)));
  const Rt = -Rc * Math.sin(deg2rad(2*dtheta));
  return Math.sqrt(Math.pow(dLp/(kL*Sl),2) + Math.pow(dCp/(kC*Sc),2) + Math.pow(dHp/(kH*Sh),2) + Rt*(dCp/(kC*Sc))*(dHp/(kH*Sh)));
  function hp(a:number,b:number){ if (a===0 && b===0) return NaN; const h = rad2deg(Math.atan2(b,a)); return (h+360)%360; }
  function deg2rad(d:number){return d*Math.PI/180}
  function rad2deg(r:number){return r*180/Math.PI}
}

export async function POST(req: NextRequest){
  const body = await req.json() as { rgb: RGB };
  const pickedLab = rgbToLab(body.rgb);
  const results = palettes
    .map((p:Palette)=>({
      ...p,
      deltaE: deltaE2000(pickedLab,[p.L,p.a,p.b])
    }))
    .sort((a,b)=>a.deltaE-b.deltaE)
    .slice(0,5);
  return new Response(JSON.stringify({ picked:{ lab:pickedLab }, results }), { headers:{'Content-Type':'application/json'} });
}
