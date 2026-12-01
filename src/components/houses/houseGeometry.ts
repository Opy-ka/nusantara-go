import * as THREE from "three";

const geometryCache = new Map<string, THREE.BufferGeometry>();

function cachedGeometry(
  key: string,
  factory: () => THREE.BufferGeometry
): THREE.BufferGeometry {
  const existing = geometryCache.get(key);
  if (existing) return existing;
  const geo = factory();
  geometryCache.set(key, geo);
  return geo;
}

export interface SaddleRoofOptions {
  /** Length along ridge axis (Z) */
  length: number;
  /** Width across eaves (X) */
  width: number;
  /** Center ridge height above base y=0 */
  ridgeY: number;
  /** Eave height above base y=0 */
  eaveY?: number;
  /** How high both ridge ends curve upward */
  endRise: number;
  /** Extra outward flare at eaves toward the ends (0..0.5) */
  eaveFlare?: number;
  /** How far ridge prow overhangs past the eaves along Z */
  overhangEnds?: number;
  /** Exponential curve power for upward sweep (1.5..2.8) */
  curvePower?: number;
  /** Roof shell thickness */
  thickness?: number;
  /** Slope concavity (<1 = gentle sag, 1 = straight) */
  slopeConcavity?: number;
  segL?: number;
  segW?: number;
}

/**
 * Generates a closed, sharp-creased concave saddle roof oriented along the Z axis
 * (ridge sweeps upward at +Z front and -Z back), matching Tongkonan, Bolon, Kajang Leko, and Gonjong bays.
 */
export function getSaddleRoofGeometry(
  opts: SaddleRoofOptions
): THREE.BufferGeometry {
  const {
    length,
    width,
    ridgeY,
    eaveY = 0,
    endRise,
    eaveFlare = 0.14,
    overhangEnds = 0.24,
    curvePower = 2.0,
    thickness = 0.045,
    slopeConcavity = 0.86,
    segL = 16,
    segW = 10,
  } = opts;

  const key = `saddle:${length}:${width}:${ridgeY}:${eaveY}:${endRise}:${eaveFlare}:${overhangEnds}:${curvePower}:${thickness}:${slopeConcavity}:${segL}:${segW}`;
  return cachedGeometry(key, () => {
    const halfL = length / 2;
    const halfW = width / 2;
    const cols = segW + 1;
    const rows = segL + 1;

    const topPts: THREE.Vector3[] = [];
    const botPts: THREE.Vector3[] = [];

    for (let i = 0; i < rows; i++) {
      const u = -1 + (2 * i) / segL;
      const absU = Math.abs(u);
      const prowFactor = Math.pow(absU, curvePower);
      const yCrest = ridgeY + endRise * prowFactor;
      const wFactor = 1 + eaveFlare * Math.pow(absU, 2.2);

      for (let j = 0; j < cols; j++) {
        const v = -1 + (2 * j) / segW;
        const absV = Math.abs(v);
        const x = v * halfW * wFactor;
        const z = u * (halfL + overhangEnds * (1 - absV));
        const tSlope = Math.pow(absV, slopeConcavity);
        const y = THREE.MathUtils.lerp(yCrest, eaveY, tSlope);
        topPts.push(new THREE.Vector3(x, y, z));
        botPts.push(new THREE.Vector3(x, y - thickness, z));
      }
    }

    const positions: number[] = [];
    const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    };

    const idx = (i: number, j: number) => i * cols + j;

    for (let i = 0; i < segL; i++) {
      for (let j = 0; j < segW; j++) {
        const a = idx(i, j);
        const b = idx(i, j + 1);
        const c = idx(i + 1, j);
        const d = idx(i + 1, j + 1);
        // Top surface (+Y outward)
        pushTri(topPts[a], topPts[b], topPts[d]);
        pushTri(topPts[a], topPts[d], topPts[c]);
        // Bottom soffit (-Y outward)
        pushTri(botPts[a], botPts[d], botPts[b]);
        pushTri(botPts[a], botPts[c], botPts[d]);
      }
    }

    // Stitch perimeter fascia thickness
    for (let i = 0; i < segL; i++) {
      // Left eave (j=0)
      pushTri(topPts[idx(i, 0)], topPts[idx(i + 1, 0)], botPts[idx(i + 1, 0)]);
      pushTri(topPts[idx(i, 0)], botPts[idx(i + 1, 0)], botPts[idx(i, 0)]);
      // Right eave (j=segW)
      pushTri(
        topPts[idx(i, segW)],
        botPts[idx(i + 1, segW)],
        topPts[idx(i + 1, segW)]
      );
      pushTri(
        topPts[idx(i, segW)],
        botPts[idx(i, segW)],
        botPts[idx(i + 1, segW)]
      );
    }
    for (let j = 0; j < segW; j++) {
      // Rear edge (i=0)
      pushTri(topPts[idx(0, j)], botPts[idx(0, j + 1)], topPts[idx(0, j + 1)]);
      pushTri(topPts[idx(0, j)], botPts[idx(0, j)], botPts[idx(0, j + 1)]);
      // Front edge (i=segL)
      pushTri(
        topPts[idx(segL, j)],
        topPts[idx(segL, j + 1)],
        botPts[idx(segL, j + 1)]
      );
      pushTri(
        topPts[idx(segL, j)],
        botPts[idx(segL, j + 1)],
        botPts[idx(segL, j)]
      );
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    geo.computeVertexNormals();
    return geo;
  });
}

/**
 * Generates a crisp 4-slope trapezoidal hip roof centered at X=0, Z=0, base at y=0, ridge at y=height.
 */
export function getHipRoofGeometry(
  bottomW: number,
  bottomD: number,
  topRidgeLen: number,
  height: number,
  ridgeAlongX = true
): THREE.BufferGeometry {
  const key = `hip:${bottomW}:${bottomD}:${topRidgeLen}:${height}:${ridgeAlongX}`;
  return cachedGeometry(key, () => {
    const hw = bottomW / 2;
    const hd = bottomD / 2;
    const hr = Math.max(0.02, topRidgeLen / 2);

    const fl = new THREE.Vector3(-hw, 0, hd);
    const fr = new THREE.Vector3(hw, 0, hd);
    const br = new THREE.Vector3(hw, 0, -hd);
    const bl = new THREE.Vector3(-hw, 0, -hd);

    const r1 = ridgeAlongX
      ? new THREE.Vector3(-hr, height, 0)
      : new THREE.Vector3(0, height, -hr);
    const r2 = ridgeAlongX
      ? new THREE.Vector3(hr, height, 0)
      : new THREE.Vector3(0, height, hr);

    const positions: number[] = [];
    const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    };

    if (ridgeAlongX) {
      // Front trapezoidal slope (+Z)
      pushTri(fl, fr, r2);
      pushTri(fl, r2, r1);
      // Back trapezoidal slope (-Z)
      pushTri(br, bl, r1);
      pushTri(br, r1, r2);
      // Left hip (-X)
      pushTri(bl, fl, r1);
      // Right hip (+X)
      pushTri(fr, br, r2);
    } else {
      // Ridge runs along Z: r1=(-Z), r2=(+Z)
      // Left trapezoidal slope (-X)
      pushTri(bl, fl, r2);
      pushTri(bl, r2, r1);
      // Right trapezoidal slope (+X)
      pushTri(fr, br, r1);
      pushTri(fr, r1, r2);
      // Front hip (+Z)
      pushTri(fl, fr, r2);
      // Back hip (-Z)
      pushTri(br, bl, r1);
    }
    // Underside base
    pushTri(fl, bl, br);
    pushTri(fl, br, fr);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    geo.computeVertexNormals();
    return geo;
  });
}

/**
 * Builds a clean, closed, sharp-creased extruded 3D prism from a 2D polygon
 * centered along Z (-depth/2 .. +depth/2) with guaranteed solid front & back caps.
 */
export function createExtrudedPrismGeometry(
  rawPoints: THREE.Vector2[],
  depth: number
): THREE.BufferGeometry {
  // Ensure CCW winding for outward front/side normals
  const pts = THREE.ShapeUtils.isClockWise(rawPoints)
    ? [...rawPoints].reverse()
    : [...rawPoints];

  // Avoid duplicate closing vertex
  if (
    pts.length > 2 &&
    pts[0].distanceToSquared(pts[pts.length - 1]) < 1e-8
  ) {
    pts.pop();
  }

  const faces = THREE.ShapeUtils.triangulateShape(pts, []);
  const hz = depth / 2;
  const positions: number[] = [];
  const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };

  // Front cap (+Z, normal +Z for CCW pts) and Back cap (-Z, normal -Z)
  for (const [i0, i1, i2] of faces) {
    const p0 = pts[i0];
    const p1 = pts[i1];
    const p2 = pts[i2];
    pushTri(
      new THREE.Vector3(p0.x, p0.y, hz),
      new THREE.Vector3(p1.x, p1.y, hz),
      new THREE.Vector3(p2.x, p2.y, hz)
    );
    pushTri(
      new THREE.Vector3(p0.x, p0.y, -hz),
      new THREE.Vector3(p2.x, p2.y, -hz),
      new THREE.Vector3(p1.x, p1.y, -hz)
    );
  }

  // Side walls (outward normals for CCW perimeter)
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const af = new THREE.Vector3(a.x, a.y, hz);
    const bf = new THREE.Vector3(b.x, b.y, hz);
    const ab = new THREE.Vector3(a.x, a.y, -hz);
    const bb = new THREE.Vector3(b.x, b.y, -hz);
    pushTri(af, ab, bb);
    pushTri(af, bb, bf);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a pitched triangular gable roof block centered at X=0, Z=0, base at y=0, apex at y=height.
 */
export function getGableRoofGeometry(
  spanW: number,
  lengthD: number,
  height: number,
  ridgeAlongZ = false
): THREE.BufferGeometry {
  const key = `gable:${spanW}:${lengthD}:${height}:${ridgeAlongZ}`;
  return cachedGeometry(key, () => {
    const halfSpan = spanW / 2;
    const pts = [
      new THREE.Vector2(-halfSpan, 0),
      new THREE.Vector2(halfSpan, 0),
      new THREE.Vector2(0, height),
    ];
    const geo = createExtrudedPrismGeometry(pts, lengthD);
    if (!ridgeAlongZ) {
      geo.rotateY(Math.PI / 2);
      geo.computeVertexNormals();
    }
    return geo;
  });
}

/**
 * Parabolic horseshoe arch roof (Sasak Bale Lumbung silhouette).
 */
export function getLumbungRoofGeometry(
  width: number,
  depth: number,
  height: number
): THREE.BufferGeometry {
  const key = `lumbung:${width}:${depth}:${height}`;
  return cachedGeometry(key, () => {
    const hw = width / 2;
    const shape = new THREE.Shape();
    shape.moveTo(-hw, 0);
    shape.bezierCurveTo(
      -hw * 0.96,
      height * 0.62,
      -hw * 0.42,
      height * 0.98,
      0,
      height
    );
    shape.bezierCurveTo(
      hw * 0.42,
      height * 0.98,
      hw * 0.96,
      height * 0.62,
      hw,
      0
    );
    const pts = shape.getPoints(16);
    return createExtrudedPrismGeometry(pts, depth);
  });
}

/**
 * Generates curved conical/domed thatch roofs (Wae Rebo Mbaru Niang, Honai, Kariwari spire).
 * curvature > 1 gives rounded dome (Honai); curvature < 1 gives flared bell cone (Mbaru Niang / Kariwari).
 */
export function getBellDomeGeometry(
  bottomR: number,
  height: number,
  curvature = 0.78,
  radialSegs = 20
): THREE.BufferGeometry {
  const key = `bell:${bottomR}:${height}:${curvature}:${radialSegs}`;
  return cachedGeometry(key, () => {
    const pts: THREE.Vector2[] = [];
    pts.push(new THREE.Vector2(0, height));
    const steps = 12;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps; // 0 = apex, 1 = bottom rim
      const r = bottomR * Math.pow(t, curvature);
      const y = height * (1 - t);
      pts.push(new THREE.Vector2(r, y));
    }
    pts.push(new THREE.Vector2(0, 0));
    const geo = new THREE.LatheGeometry(pts, radialSegs);
    if (radialSegs <= 10) {
      const nonIdx = geo.toNonIndexed();
      geo.dispose();
      nonIdx.computeVertexNormals();
      return nonIdx;
    }
    geo.computeVertexNormals();
    return geo;
  });
}

/**
 * Generates one side of a stepped Balinese Candi Bentar split gate.
 */
export function getCandiBentarHalfGeometry(
  width: number,
  height: number,
  depth: number
): THREE.BufferGeometry {
  const key = `candi:${width}:${height}:${depth}`;
  return cachedGeometry(key, () => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(width, 0),
      new THREE.Vector2(width * 0.94, height * 0.22),
      new THREE.Vector2(width * 0.78, height * 0.24),
      new THREE.Vector2(width * 0.74, height * 0.48),
      new THREE.Vector2(width * 0.56, height * 0.5),
      new THREE.Vector2(width * 0.52, height * 0.74),
      new THREE.Vector2(width * 0.34, height * 0.76),
      new THREE.Vector2(width * 0.22, height),
      new THREE.Vector2(0, height),
    ];
    return createExtrudedPrismGeometry(pts, depth);
  });
}
