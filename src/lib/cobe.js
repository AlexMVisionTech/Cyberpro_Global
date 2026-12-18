/*
 * Globe engine vendored from cyberproglobal.com (their custom fork of cobe,
 * https://github.com/pmndrs/cobe — The MIT License).
 * Adds arcs (attack paths), per-marker anchor divs and visibility CSS vars
 * (CSS anchor positioning), and a marker id pass-through used by the
 * hero beacons. Extracted as-is from their production bundle.
 *
 * createGlobe(canvas, config) -> { update(config), destroy() }
 * config: { devicePixelRatio, width, height, phi, theta, dark, diffuse, scale,
 *   mapSamples, mapBrightness, baseColor, markerColor, glowColor,
 *   markers: [{ id, location: [lat, lng], size, color }],
 *   arcs: [{ id, from: [lat,lng], to: [lat,lng], color }],
 *   arcColor, arcWidth, arcHeight, markerElevation }
 * update() writes anchor divs (--cobe-<id>) plus --cobe-visible-<id> /
 * --cobe-visible-arc-<id> root CSS variables consumed by .cobe-beacon labels.
 */

function Pi(e, t, n) {
  let r = e.createShader(t);
  return (
    e.shaderSource(r, n),
    e.compileShader(r),
    e.getShaderParameter(r, e.COMPILE_STATUS) ? r : (e.deleteShader(r), null)
  );
}
function Fi(e, t, n) {
  let r = Pi(e, e.VERTEX_SHADER, t),
    i = Pi(e, e.FRAGMENT_SHADER, n);
  if (!r || !i) return null;
  let a = e.createProgram();
  return (
    e.attachShader(a, r),
    e.attachShader(a, i),
    e.linkProgram(a),
    e.getProgramParameter(a, e.LINK_STATUS)
      ? (e.deleteShader(r), e.deleteShader(i), a)
      : (e.deleteProgram(a), null)
  );
}
function Ii(e, t, n) {
  let r = {};
  for (let i of n) r[i] = e.getUniformLocation(t, i);
  return r;
}
function Li(e, t, n) {
  let r = {};
  for (let i of n) r[i] = e.getAttribLocation(t, i);
  return r;
}
function Ri(e) {
  let t = {},
    n = {},
    r = {},
    i = document.createElement(`style`);
  function a(t, n, r, i) {
    let a = t[n];
    (a ||
      ((a = document.createElement(`div`)),
      (a.style.cssText =
        `position:absolute;width:1px;height:1px;pointer-events:none;anchor-name:` + r),
      e.append(a),
      (t[n] = a)),
      (a.style.left = 100 * i.x + `%`),
      (a.style.top = 100 * i.y + `%`));
  }
  return (
    document.head.append(i),
    {
      m: function (e, n) {
        let i = {};
        for (let o of e) {
          let e = o.id;
          if (!e) continue;
          let s = n(o.location);
          ((i[e] = 1),
            a(t, e, `--cobe-` + e, s),
            s.visible ? (r[`--cobe-visible-` + e] = `N`) : delete r[`--cobe-visible-` + e]);
        }
        for (let e in t) i[e] || (t[e].remove(), delete t[e], delete r[`--cobe-visible-` + e]);
      },
      a: function (e, t) {
        let i = {};
        for (let o of e) {
          let e = o.id;
          if (!e) continue;
          let s = t(o);
          ((i[e] = 1),
            a(n, e, `--cobe-arc-` + e, s),
            s.visible ? (r[`--cobe-visible-arc-` + e] = `N`) : delete r[`--cobe-visible-arc-` + e]);
        }
        for (let e in n) i[e] || (n[e].remove(), delete n[e], delete r[`--cobe-visible-arc-` + e]);
      },
      r: function () {
        for (let e in t) t[e].remove();
        for (let e in n) n[e].remove();
        i.remove();
      },
      s: function () {
        let e = ``;
        for (let t in r) e += t + `:` + r[t] + `;`;
        i.textContent = `:root{` + e + `}`;
      },
    }
  );
}
var { PI: zi, sin: Bi, cos: Vi } = Math,
  Hi = `attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}`,
  Ui = `precision highp float;uniform vec2 t,v,s;uniform vec3 F,w;uniform vec4 n;uniform float k,x,y;uniform sampler2D z;float u;mat3 A(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}vec3 B(vec3 c,out float G){c=c.xzy;float q=max(2.,floor(log2(2.236068*k*3.141593*(1.-c.z*c.z))*.72021));vec2 g=floor(pow(1.618034,q)/2.236068*vec2(1,1.618034)+.5),d=fract((g+1.)*.618034)*6.283185-3.883222,e=-2.*g,f=vec2(atan(c.y,c.x),c.z-1.),r=floor(vec2(e.y*f.x-d.y*(f.y*k+1.),-e.x*f.x+d.x*(f.y*k+1.))/(d.x*e.y-e.x*d.y));float o=3.141593;vec3 C;for(float h=0.;h<4.;h+=1.){vec2 D=vec2(mod(h,2.),floor(h*.5));float j=dot(g,r+D);if(j>k)continue;float a=j,b=0.;a>=16384.?(a-=16384.,b+=.868872):0.,a>=8192.?(a-=8192.,b+=.934436):0.,a>=4096.?(a-=4096.,b+=.467218):0.,a>=2048.?(a-=2048.,b+=.733609):0.,a>=1024.?(a-=1024.,b+=.866804):0.,a>=512.?(a-=512.,b+=.433402):0.,a>=256.?(a-=256.,b+=.216701):0.,a>=128.?(a-=128.,b+=.108351):0.,a>=64.?(a-=64.,b+=.554175):0.,a>=32.?(a-=32.,b+=.777088):0.,a>=16.?(a-=16.,b+=.888544):0.,a>=8.?(a-=8.,b+=.944272):0.,a>=4.?(a-=4.,b+=.472136):0.,a>=2.?(a-=2.,b+=.236068):0.,a>=1.?(a-=1.,b+=.618034):0.;float l=fract(b)*6.283185,i=1.-2.*j*u,m=sqrt(1.-i*i);vec3 p=vec3(cos(l)*m,sin(l)*m,i);float E=length(c-p);if(E<o)o=E,C=p;}G=o;return C.xzy;}void main(){u=1./k;vec2 c=1./t,b=(gl_FragCoord.xy*c*2.-1.)/x-v*vec2(1,-1)*c;b.x*=t.x*c.y;float a=dot(b,b),f=0.;vec4 l=vec4(0);if(a<=.64){float g;vec4 m=vec4(0);vec3 h=normalize(vec3(b,sqrt(.64-a)));mat3 o=A(s.y,s.x);float i=h.z;vec3 d=B(h*o,g);float j=asin(d.y),e=acos(-d.x/cos(j));e=d.z<0.?-e:e;float p=max(texture2D(z,vec2(e*.5/3.141593,-(j/3.141593+.5))).x,y),q=p*smoothstep(8e-3,0.,g)*pow(i,n.y)*n.x;m+=vec4(F*(mix((1.-q)*pow(i,.4),q,n.z)+.1)+pow(1.-i,4.)*w,1),l+=m*(1.+n.w)*.5,f=(1.-a)*(1.-a)*smoothstep(0.,1.,.2/(a-.64));}else{float r=sqrt(.2/(a-.64));f=smoothstep(.5,1.,r/(r+1.));}gl_FragColor=l+vec4(f*w,f);}`,
  Wi = `varying vec2 m;varying vec3 g;varying float h;attribute vec2 n;attribute vec3 p,w;attribute float q,x;uniform vec2 b,r;uniform float i,j,k,s;void main(){float c=cos(j),d=sin(j),e=cos(i),f=sin(i);vec3 a=p*(.8+s),l=vec3(e*a.x+f*a.z,f*d*a.x+c*a.y-e*d*a.z,-f*c*a.x+d*a.y+e*c*a.z);if(l.z<0.&&length(l.xy)<.8){gl_Position=vec4(2,2,0,1);return;}float t=b.y/b.x;vec2 y=(l.xy+n*q*2.)*vec2(t,1)*k+r*vec2(1,-1)*k/b;gl_Position=vec4(y,0,1),m=n,g=w,h=x;}`,
  Gi = `precision highp float;varying vec2 m;varying vec3 g;varying float h;uniform vec3 v;void main(){if(length(m)>.25)discard;vec3 a=h>.5?g:v;gl_FragColor=vec4(a,1);}`,
  Ki = `varying vec3 i;varying float j,s,t;attribute vec2 k;attribute vec3 l,m,N;attribute float v,w,O;uniform vec2 g,x;uniform float y,z,h,A;mat3 B(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}vec3 C(vec3 c,vec3 d,vec3 e,float a){float b=1.-a;return b*b*c+2.*b*a*d+a*a*e;}vec3 D(vec3 c,vec3 b,vec3 d,float a){float e=1.-a;return 2.*e*(b-c)+2.*a*(d-b);}void main(){mat3 b=B(z,y);float c=.8+A;vec3 d=l*c,e=m*c,f=l+m;float n=length(f);vec3 E=n>1e-3?f/n:vec3(0,1,0),o=E*(.8+v);float p=k.x;vec3 F=C(d,o,e,p),q=b*F,G=D(d,o,e,p),H=b*G;vec2 a=H.xy;float r=length(a);vec2 I=r>1e-3?vec2(-a.y,a.x)/r:vec2(1,0);float J=g.x/g.y;vec2 K=q.xy*vec2(1./J,1)*h+x*vec2(1,-1)*h/g,P=K+I*w*k.y*h;gl_Position=vec4(P,0,1),i=N,j=O,s=q.z,t=length(q.xy);}`,
  qi = `precision highp float;varying vec3 i;varying float j,s,t;uniform vec3 M;void main(){if(s<0.&&t<.8)discard;vec3 a=j>.5?i:M;gl_FragColor=vec4(a,1);}`,
  Ji = 0.8;
function Yi([e, t]) {
  let n = (e * zi) / 180,
    r = (t * zi) / 180 - zi,
    i = Vi(n);
  return [-i * Vi(r), Bi(n), i * Bi(r)];
}
var Xi = (e, t) => {
  let n = {
      alpha: !0,
      stencil: !1,
      antialias: !0,
      depth: !1,
      preserveDrawingBuffer: !1,
      ...t.context,
    },
    r = e.getContext(`webgl2`, n),
    i = !!r;
  if (((r ||= e.getContext(`webgl`, n)), !r)) return { destroy: () => {}, update: () => {} };
  let a = i ? null : r.getExtension(`ANGLE_instanced_arrays`),
    o = t.devicePixelRatio || 1;
  ((e.width = t.width * o), (e.height = t.height * o));
  let s = t.phi || 0,
    c = t.theta || 0,
    l = t.markers || [],
    u = t.arcs || [],
    d = t.mapSamples || 1e4,
    f = t.mapBrightness || 1,
    p = t.mapBaseBrightness || 0,
    m = t.baseColor || [1, 1, 1],
    h = t.markerColor || [1, 0.5, 0],
    g = t.glowColor || [1, 1, 1],
    _ = t.arcColor || [0.3, 0.6, 1],
    v = t.arcWidth ?? 1,
    y = t.arcHeight ?? 0.2,
    b = t.diffuse || 1,
    x = t.dark || 0,
    S = t.opacity ?? 1,
    C = t.offset || [0, 0],
    w = t.scale || 1,
    T = t.markerElevation ?? 0.05,
    ee = Fi(r, Hi, Ui),
    te = Fi(r, Wi, Gi),
    E = Fi(r, Ki, qi);
  if (!ee) return { destroy: () => {}, update: () => {} };
  let ne = r.createBuffer();
  (r.bindBuffer(r.ARRAY_BUFFER, ne),
    r.bufferData(
      r.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      r.STATIC_DRAW,
    ));
  let re = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, re);
  let ie = [];
  for (let e = 0; e <= 32; e++) {
    let t = e / 32;
    ie.push(t, -1, t, 1);
  }
  r.bufferData(r.ARRAY_BUFFER, new Float32Array(ie), r.STATIC_DRAW);
  let ae = r.createBuffer(),
    D = r.createBuffer(),
    O = Ii(r, ee, [`t`, `s`, `k`, `x`, `v`, `F`, `w`, `n`, `y`, `z`]),
    k = Ii(r, te, [`i`, `j`, `b`, `k`, `r`, `v`, `s`]),
    A = Li(r, te, [`n`, `p`, `q`, `w`, `x`]),
    j = Ii(r, E, [`y`, `z`, `g`, `h`, `x`, `M`, `A`]),
    oe = Li(r, E, [`k`, `l`, `m`, `v`, `w`, `N`, `O`]),
    se = r.getAttribLocation(ee, `a`),
    ce = r.createTexture();
  (r.bindTexture(r.TEXTURE_2D, ce),
    r.texImage2D(
      r.TEXTURE_2D,
      0,
      r.RGB,
      1,
      1,
      0,
      r.RGB,
      r.UNSIGNED_BYTE,
      new Uint8Array([0, 0, 0]),
    ),
    r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.NEAREST),
    r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.NEAREST));
  let M = new Image();
  ((M.onload = () => {
    (r.bindTexture(r.TEXTURE_2D, ce),
      r.texImage2D(r.TEXTURE_2D, 0, r.RGB, r.RGB, r.UNSIGNED_BYTE, M),
      r.generateMipmap(r.TEXTURE_2D),
      r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.NEAREST),
      r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.NEAREST),
      r.activeTexture(r.TEXTURE0),
      r.bindTexture(r.TEXTURE_2D, ce));
  }),
    (M.src = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACAAQAAAADMzoqnAAAECklEQVR42u3VsW4jRRzH8d94gzfF4Q0VQaC4vBLTRTp0mze4ggfAPAE5XQEFsGNAVIjwBrmW7h7gJE+giKjyABTZE4g06LKJETdRJvtD65kdz6yduKABiW+TVfzRf2bXYxtcE/59YJCz6YdbgQF6ACSRrwYKYImmh5PbwOewlV3wlQNbAN6SEExjUOO+BU0aCSnxReHABUlK4YFQeJeUT3da8IIkZ6NGoSnFY5KsMoVzMKfECUnqxgPYRArarmUCndHwzIEaQEpg5xVdBXROl8mpAQx5dUgPiHoYAAkg5w3JABR06byGAVgcRGAz5bznj6phBQNRFwyqgdxebH6gshJAesWoFhgYpApAFoG8BIZ/fEhSox5jDjQXmV0Ar5XJfAIrALi3URVs09gHIL4XJCkLC5LH9JWiArABFCSrQjdgkBzRJ0WJeUOSNyQAfJJwUSWUBRlJQ8oGHATACGlBynnzy2kEYLNjrxouigD8BZcgOeVPqh12RtufaCN5wCPVDpvQ9lsIrqndsJtDcWqBCpf4hWN7OdWHBw58FwIaNOU/n1TpMW2DFaD48cmr4185T8NHkpUFX749pQPVdgRKC/DGoQPVeAEKv+WHvY8OOWNTPRp5kHuwSf8wzXtVBKR7YwEH9H3lQUaypUfSATOALyVNu5vZJW31Bnx98nkLfDUWJaz6ixvm+RIQRdl3kmRxxiaDoGnZW4CpPfkaQadlcPim1xOSvETQo7Lv75enVAXJ3xGUlony4KQBBWUM1NiDc6qhyS8RgQs18OCMMtPDaAUIyg0PZkRWDqs+wnKJBTDI1Js6BolegOsKmUxNDBAAKqQyMQmidhegBlLZ+wwKYdv5M/8x1khkb1cgKqP2H+MKyV5vS+whrE8DQDgAlUAoRBX056EElJCjJVACeJBZgNfVp+iCCm4RBWCgKsRxASSA9KgDhDtCiTuMyfHsKXzhC6wNAIjjWb8LKAOA2ctk3FmCOlgKFy8f1N0JJtgsxinYnVAHt4t3gPzZXSCTyCWCQmBT91QE3B5yarSN40dNHYPka4TlDhTUI8zLvl0JSL3vZn6DsCFZOeB2yROEpR68sECQQA++xIGCR2X7DwlEoLRgUrZrqlUg50S1uy43YqDcN6UFBVkhAjWiCV2Q0jgQPdplMKxvBXodcOfAwJYvgdL+1etA1YJJfBcZlQV7sO1i2gHoNiyxtQ5sBsCgWyoxCHiFFd2L5nUTCqMAqGUgsQ9f5kCcCiZgRYkMgMTd5WsB1rTzj0Em14BE4r+QxN1lCEsVur2PoF5Wbg8RJXR4djgvBgauhLywoEZQrt1KKRdVS4CdlJ8qafyP+9KIj/nE/d7kKwH9jgS72e9DV+kvfTWgct4ZyP8Byb8BPG7MaaIIkAQAAAAASUVORK5CYII=`));
  let N = 0;
  function P(t) {
    let n = Math.cos(c),
      r = Math.cos(s),
      i = Math.sin(c),
      a = Math.sin(s),
      l = r * t[0] + a * t[2],
      u = a * i * t[0] + n * t[1] - r * i * t[2];
    return [
      ((l / (e.width / e.height)) * w + (C[0] * w * o) / e.width + 1) / 2,
      (-u * w + (C[1] * w * o) / e.height + 1) / 2,
      -a * n * t[0] + i * t[1] + r * n * t[2] >= 0 || l * l + u * u >= 0.64,
    ];
  }
  function le(e) {
    let t = Yi(e),
      n = Ji + T,
      r = P([t[0] * n, t[1] * n, t[2] * n]);
    return { x: r[0], y: r[1], visible: r[2] };
  }
  function ue(e) {
    let t = Yi(e.from),
      n = Yi(e.to),
      r = [t[0] + n[0], t[1] + n[1], t[2] + n[2]],
      i = (r[0] ** 2 + r[1] ** 2 + r[2] ** 2) ** 0.5;
    if (i < 0.001) return null;
    let a = 0.25 * (Ji + T) + (0.5 * (Ji + y + T)) / i,
      o = P([r[0] * a, r[1] * a, r[2] * a]);
    return { x: o[0], y: o[1], visible: o[2] };
  }
  function de(e, t, n, o, s) {
    e < 0 ||
      (r.enableVertexAttribArray(e),
      r.vertexAttribPointer(e, t, r.FLOAT, !1, n, o),
      i ? r.vertexAttribDivisor(e, s) : a && a.vertexAttribDivisorANGLE(e, s));
  }
  let F,
    fe = document.createElement(`div`);
  ((fe.style.cssText = `position:relative;width:100%;height:100%`),
    e.parentElement?.insertBefore(fe, e),
    fe.append(e));
  let pe = Ri(fe);
  function me(t) {
    if (
      (t.phi != F && (s = t.phi),
      t.theta != F && (c = t.theta),
      t.markers &&
        (function (e) {
          l = e;
          let t = new Float32Array(8 * l.length);
          (l.forEach((e, n) => {
            t.set([...Yi(e.location), e.size, ...(e.color || [0, 0, 0]), +!!e.color], 8 * n);
          }),
            r.bindBuffer(r.ARRAY_BUFFER, ae),
            r.bufferData(r.ARRAY_BUFFER, t, r.DYNAMIC_DRAW));
        })(t.markers),
      t.arcs &&
        (function (e) {
          ((u = e), (N = u.length));
          let t = new Float32Array(12 * u.length);
          (u.forEach((e, n) => {
            t.set(
              [...Yi(e.from), ...Yi(e.to), y + T, 0.005 * v, ...(e.color || [0, 0, 0]), +!!e.color],
              12 * n,
            );
          }),
            r.bindBuffer(r.ARRAY_BUFFER, D),
            r.bufferData(r.ARRAY_BUFFER, t, r.DYNAMIC_DRAW));
        })(t.arcs),
      t.width && t.height && ((e.width = t.width * o), (e.height = t.height * o)),
      t.mapSamples != F && (d = t.mapSamples),
      t.mapBrightness != F && (f = t.mapBrightness),
      t.mapBaseBrightness != F && (p = t.mapBaseBrightness),
      t.baseColor != F && (m = t.baseColor),
      t.markerColor != F && (h = t.markerColor),
      t.glowColor != F && (g = t.glowColor),
      t.arcColor != F && (_ = t.arcColor),
      t.arcWidth != F && (v = t.arcWidth),
      t.arcHeight != F && (y = t.arcHeight),
      t.diffuse != F && (b = t.diffuse),
      t.dark != F && (x = t.dark),
      t.opacity != F && (S = t.opacity),
      t.offset != F && (C = t.offset),
      t.scale != F && (w = t.scale),
      t.markerElevation != F && (T = t.markerElevation),
      pe.m(l, le),
      pe.a(u, ue),
      pe.s(),
      r.viewport(0, 0, e.width, e.height),
      r.clearColor(0, 0, 0, 0),
      r.clear(r.COLOR_BUFFER_BIT),
      r.enable(r.BLEND),
      r.blendFunc(r.SRC_ALPHA, r.ONE_MINUS_SRC_ALPHA),
      r.useProgram(ee),
      r.bindBuffer(r.ARRAY_BUFFER, ne),
      r.enableVertexAttribArray(se),
      r.vertexAttribPointer(se, 2, r.FLOAT, !1, 0, 0),
      i ? r.vertexAttribDivisor(se, 0) : a && a.vertexAttribDivisorANGLE(se, 0),
      r.uniform2f(O.t, e.width, e.height),
      r.uniform2f(O.s, s, c),
      r.uniform1f(O.k, d),
      r.uniform1f(O.x, w),
      r.uniform2f(O.v, C[0] * o, C[1] * o),
      r.uniform3fv(O.F, m),
      r.uniform3fv(O.w, g),
      r.uniform4f(O.n, f, b, x, S),
      r.uniform1f(O.y, p),
      r.uniform1i(O.z, 0),
      r.activeTexture(r.TEXTURE0),
      r.bindTexture(r.TEXTURE_2D, ce),
      r.drawArrays(r.TRIANGLES, 0, 6),
      E && N > 0)
    )
      if (
        (r.useProgram(E),
        r.bindBuffer(r.ARRAY_BUFFER, re),
        oe.k >= 0 &&
          (r.enableVertexAttribArray(oe.k),
          r.vertexAttribPointer(oe.k, 2, r.FLOAT, !1, 0, 0),
          i ? r.vertexAttribDivisor(oe.k, 0) : a && a.vertexAttribDivisorANGLE(oe.k, 0)),
        r.bindBuffer(r.ARRAY_BUFFER, D),
        de(oe.l, 3, 48, 0, 1),
        de(oe.m, 3, 48, 12, 1),
        de(oe.v, 1, 48, 24, 1),
        de(oe.w, 1, 48, 28, 1),
        de(oe.N, 3, 48, 32, 1),
        de(oe.O, 1, 48, 44, 1),
        r.uniform1f(j.y, s),
        r.uniform1f(j.z, c),
        r.uniform2f(j.g, e.width, e.height),
        r.uniform1f(j.h, w),
        r.uniform2f(j.x, C[0] * o, C[1] * o),
        r.uniform3fv(j.M, _),
        r.uniform1f(j.A, T),
        i)
      )
        r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 66, N);
      else if (a) a.drawArraysInstancedANGLE(r.TRIANGLE_STRIP, 0, 66, N);
      else for (let e = 0; e < N; e++) r.drawArrays(r.TRIANGLE_STRIP, 0, 66);
    te &&
      l.length > 0 &&
      (r.useProgram(te),
      r.bindBuffer(r.ARRAY_BUFFER, ne),
      A.n >= 0 &&
        (r.enableVertexAttribArray(A.n),
        r.vertexAttribPointer(A.n, 2, r.FLOAT, !1, 0, 0),
        i ? r.vertexAttribDivisor(A.n, 0) : a && a.vertexAttribDivisorANGLE(A.n, 0)),
      r.bindBuffer(r.ARRAY_BUFFER, ae),
      de(A.p, 3, 32, 0, 1),
      de(A.q, 1, 32, 12, 1),
      de(A.w, 3, 32, 16, 1),
      de(A.x, 1, 32, 28, 1),
      r.uniform1f(k.i, s),
      r.uniform1f(k.j, c),
      r.uniform2f(k.b, e.width, e.height),
      r.uniform1f(k.k, w),
      r.uniform2f(k.r, C[0] * o, C[1] * o),
      r.uniform3fv(k.v, h),
      r.uniform1f(k.s, T),
      (function (e) {
        if (i) r.drawArraysInstanced(r.TRIANGLES, 0, 6, e);
        else if (a) a.drawArraysInstancedANGLE(r.TRIANGLES, 0, 6, e);
        else for (let t = 0; t < e; t++) r.drawArrays(r.TRIANGLES, 0, 6);
      })(l.length));
  }
  return (
    me({ markers: l, arcs: u }),
    {
      update: me,
      destroy: () => {
        (r.deleteBuffer(ne),
          r.deleteBuffer(re),
          r.deleteBuffer(ae),
          r.deleteBuffer(D),
          r.deleteProgram(ee),
          te && r.deleteProgram(te),
          E && r.deleteProgram(E),
          pe.r());
      },
    }
  );
};

export { Xi as createGlobe };
