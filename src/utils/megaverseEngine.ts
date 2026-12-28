import { MegaverseSave, MegaverseTagKey } from '../data/megaverse';
import { GraphNode, SectionGraph } from '../data/megaverseGraph';

/**
 * Computes which nodes in a section graph are currently reachable via BFS.
 * Villains and unpaid Gates are reachable themselves, but block paths behind them
 * until their id is present in save.completedBtns.
 */
export function computeReachableNodeIds(
  graph: SectionGraph,
  completedBtns: Set<string>,
): Set<string> {
  const adj = new Map<string, string[]>();
  for (const [a, b] of graph.edges) {
    if (!adj.has(a)) adj.set(a, []);
    if (!adj.has(b)) adj.set(b, []);
    adj.get(a)!.push(b);
    adj.get(b)!.push(a);
  }

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  const activeExclusiveChoices = new Map<string, string>();
  for (const n of graph.nodes) {
    if (n.exclusiveGroup && completedBtns.has(n.id)) {
      activeExclusiveChoices.set(n.exclusiveGroup, n.id);
    }
  }
  const isBlockedByExclusive = (node: GraphNode) =>
    Boolean(
      node.exclusiveGroup &&
        activeExclusiveChoices.has(node.exclusiveGroup) &&
        activeExclusiveChoices.get(node.exclusiveGroup) !== node.id,
    );

  const visited = new Set<string>();
  const queue: string[] = [];

  for (const n of graph.nodes) {
    if (
      !isBlockedByExclusive(n) &&
      (n.type === 'start' ||
        (graph.startsUnlocked === false && n.id.endsWith('-star-gate')))
    ) {
      visited.add(n.id);
      queue.push(n.id);
    }
  }

  while (queue.length > 0) {
    const currId = queue.shift()!;
    const curr = nodeMap.get(currId);
    if (!curr || isBlockedByExclusive(curr)) continue;

    // Uncompleted villains and unpaid gates block outgoing paths
    if (
      (curr.type === 'villain' || curr.type === 'gate') &&
      !completedBtns.has(curr.id)
    ) {
      continue;
    }

    for (const nextId of adj.get(currId) ?? []) {
      const nextNode = nodeMap.get(nextId);
      if (nextNode && !isBlockedByExclusive(nextNode) && !visited.has(nextId)) {
        visited.add(nextId);
        queue.push(nextId);
      }
    }
  }

  return visited;
}

/**
 * Checks whether the player has enough tags in save.tags to pay a gate's cost.
 */
export function canAffordGate(
  node: GraphNode,
  save: MegaverseSave,
): boolean {
  if (!node.gateCost) return true;
  return (Object.entries(node.gateCost) as Array<[MegaverseTagKey, number]>).every(
    ([tag, cost]) => (save.tags[tag] ?? 0) >= cost,
  );
}

/**
 * Applies a gate unlock: deducts gateCost from save.tags and marks gate id in completedBtns.
 */
export function applyGateUnlock(
  node: GraphNode,
  save: MegaverseSave,
): MegaverseSave {
  if (save.completedBtns.includes(node.id) || !canAffordGate(node, save)) {
    return save;
  }
  const nextTags = { ...save.tags };
  for (const [tag, cost] of Object.entries(node.gateCost ?? {}) as Array<
    [MegaverseTagKey, number]
  >) {
    nextTags[tag] = Math.max(0, (nextTags[tag] ?? 0) - cost);
  }
  return {
    ...save,
    tags: nextTags,
    completedBtns: [...save.completedBtns, node.id],
  };
}

/**
 * Applies automatic rewards when defeating a villain node (or unlocking a hero node):
 * grants tags, portals, action tokens, and new heroes without duplicating completedBtns.
 */
export function applyNodeRewards(
  node: GraphNode,
  save: MegaverseSave,
): MegaverseSave {
  if (save.completedBtns.includes(node.id)) {
    return save;
  }
  const reward = node.autoReward;
  const nextTags = { ...save.tags };
  for (const [tag, amt] of Object.entries(reward?.tags ?? {}) as Array<
    [MegaverseTagKey, number]
  >) {
    nextTags[tag] = (nextTags[tag] ?? 0) + amt;
  }

  const nextActionTokens = { ...save.actionTokens };
  for (const [tk, amt] of Object.entries(reward?.actionTokens ?? {})) {
    nextActionTokens[tk] = (nextActionTokens[tk] ?? 0) + (amt ?? 0);
  }

  const nextSpecialRewards = { ...save.specialRewards };
  if (reward?.portals) {
    nextSpecialRewards.PORTAL =
      (nextSpecialRewards.PORTAL ?? 0) + reward.portals;
  }

  const nextHeroes = { ...save.heroes };
  for (const h of reward?.heroKeys ?? []) {
    if (!nextHeroes[h.key]) {
      nextHeroes[h.key] = {
        dead: false,
        crossover: false,
        cooldown: 0,
        area: h.area,
      };
    }
  }

  return {
    ...save,
    tags: nextTags,
    actionTokens: nextActionTokens,
    specialRewards: nextSpecialRewards,
    heroes: nextHeroes,
    completedBtns: [...save.completedBtns, node.id],
  };
}
