export type NeuralNode = { x: number; y: number; z: number };
export type NeuralEdge = readonly [number, number];
export type NeuralTopology = {
  nodes: NeuralNode[];
  edges: NeuralEdge[];
  neighbors: number[][];
};

// Deterministic geometry keeps the server-rendered study and canvas identical.
export function createNeuralTopology(
  count: number,
  connections = 5,
): NeuralTopology {
  const nodes = Array.from({ length: count }, (_, index) => {
    const y = 1 - (2 * (index + 0.5)) / count;
    const angle = index * Math.PI * (3 - Math.sqrt(5));
    const radius = Math.sqrt(1 - y * y);
    const organic = 1 + 0.1 * Math.sin(angle * 3) * (1 - y * y);
    return {
      x: Math.cos(angle) * radius * organic,
      y: y * 1.12,
      z: Math.sin(angle) * radius * organic * 0.92,
    };
  });
  const edges: NeuralEdge[] = [];
  const neighbors: number[][] = Array.from({ length: count }, () => []);
  const seen = new Set<string>();
  for (let index = 0; index < count; index++) {
    const nearest = nodes
      .map((node, other) => ({
        other,
        distance:
          (node.x - nodes[index].x) ** 2 +
          (node.y - nodes[index].y) ** 2 +
          (node.z - nodes[index].z) ** 2,
      }))
      .filter(({ other }) => other !== index)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, connections);
    for (const { other } of nearest) {
      const a = Math.min(index, other);
      const b = Math.max(index, other);
      const key = `${a}:${b}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([a, b]);
      neighbors[a].push(b);
      neighbors[b].push(a);
    }
  }
  return { nodes, edges, neighbors };
}

export function projectNeuralNodes(
  nodes: NeuralNode[],
  width: number,
  height: number,
  rotation = -0.35,
  pitch = -0.16,
) {
  const scale = Math.min(width, height) * 0.36;
  const cy = Math.cos(rotation);
  const sy = Math.sin(rotation);
  const cx = Math.cos(pitch);
  const sx = Math.sin(pitch);
  return nodes.map((node) => {
    const x = node.x * cy + node.z * sy;
    const z = node.z * cy - node.x * sy;
    const y = node.y * cx - z * sx;
    const depth = node.y * sx + z * cx;
    const perspective = 4 / (4 - depth);
    return {
      x: width / 2 + x * scale * perspective,
      y: height / 2 + y * scale * perspective,
      z: depth,
    };
  });
}

// A breadth-first wave follows graph connections rather than screen distance.
export function traceNeuralSignal(neighbors: number[][], origin: number) {
  const distances = new Array<number>(neighbors.length).fill(-1);
  const queue = [origin];
  distances[origin] = 0;
  for (let head = 0; head < queue.length; head++) {
    const current = queue[head];
    for (const next of neighbors[current]) {
      if (distances[next] !== -1) continue;
      distances[next] = distances[current] + 1;
      queue.push(next);
    }
  }
  const maximum = Math.max(1, ...distances);
  return distances.map((distance) => distance / maximum);
}
