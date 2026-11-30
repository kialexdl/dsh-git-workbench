import { CommitNode } from '../types/git';

export interface DagEdge {
  fromRow: number;
  fromLane: number;
  toRow: number;
  toLane: number;
  color: string;
}

export interface DagLayoutRow {
  commit: CommitNode;
  rowIndex: number;
  lane: number;
  color: string;
  activeLanes: (string | null)[];
  edgesToParents: DagEdge[];
}

const LANE_PALETTE = [
  '#3574F0', // JetBrains Blue (mainline)
  '#57965C', // Semantic Green
  '#C77D55', // Warm Copper
  '#9876AA', // Soft Violet
  '#4EA9B0', // Teal
  '#E0A545', // Amber
];

/**
 * Computes deterministic swimlane indices and parent connector edges for a
 * topological list of commits (newest first), matching PyCharm Git Log DAG rails.
 */
export function computeDagLayout(commits: CommitNode[]): {
  rows: DagLayoutRow[];
  maxLanes: number;
} {
  const hashToRow = new Map<string, number>();
  commits.forEach((c, idx) => hashToRow.set(c.hash, idx));

  const activeBranches: (string | null)[] = [];
  const laneColorMap = new Map<number, string>();
  let maxLanes = 1;

  const getLaneColor = (lane: number) => {
    if (!laneColorMap.has(lane)) {
      laneColorMap.set(lane, LANE_PALETTE[lane % LANE_PALETTE.length]);
    }
    return laneColorMap.get(lane)!;
  };

  const rows: DagLayoutRow[] = commits.map((commit, rowIndex) => {
    // Find if an active lane expects this commit hash
    let lane = activeBranches.indexOf(commit.hash);
    if (lane === -1) {
      // Allocate first free lane or push a new one
      const freeIdx = activeBranches.indexOf(null);
      if (freeIdx !== -1) {
        lane = freeIdx;
        activeBranches[lane] = commit.hash;
      } else {
        lane = activeBranches.length;
        activeBranches.push(commit.hash);
      }
    }

    const color = getLaneColor(lane);
    const snapshotLanes = [...activeBranches];

    // Collapse any duplicate lanes waiting on this same commit (merge convergence)
    for (let i = 0; i < activeBranches.length; i++) {
      if (i !== lane && activeBranches[i] === commit.hash) {
        activeBranches[i] = null;
      }
    }

    // Replace current lane expectation with primary parent, and allocate lanes for merge parents
    const [firstParent, ...otherParents] = commit.parents;
    if (firstParent && hashToRow.has(firstParent)) {
      activeBranches[lane] = firstParent;
    } else {
      activeBranches[lane] = null;
    }

    const parentTargets: { parentHash: string; lane: number; color: string }[] = [];
    if (firstParent && hashToRow.has(firstParent)) {
      parentTargets.push({ parentHash: firstParent, lane, color });
    }

    otherParents.forEach((parentHash) => {
      if (!hashToRow.has(parentHash)) return;
      let pLane = activeBranches.indexOf(parentHash);
      if (pLane === -1) {
        const freeIdx = activeBranches.indexOf(null);
        if (freeIdx !== -1) {
          pLane = freeIdx;
          activeBranches[pLane] = parentHash;
        } else {
          pLane = activeBranches.length;
          activeBranches.push(parentHash);
        }
      }
      parentTargets.push({
        parentHash,
        lane: pLane,
        color: getLaneColor(pLane),
      });
    });

    // Trim trailing nulls to keep rail width compact
    while (activeBranches.length > 1 && activeBranches[activeBranches.length - 1] === null) {
      activeBranches.pop();
    }

    maxLanes = Math.max(maxLanes, snapshotLanes.length, activeBranches.length);

    return {
      commit,
      rowIndex,
      lane,
      color,
      activeLanes: snapshotLanes,
      edgesToParents: parentTargets.map((pt) => ({
        fromRow: rowIndex,
        fromLane: lane,
        toRow: hashToRow.get(pt.parentHash)!,
        toLane: pt.lane,
        color: pt.color,
      })),
    };
  });

  return { rows, maxLanes };
}
