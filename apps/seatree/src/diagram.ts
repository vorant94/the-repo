import { sankey } from "d3-sankey";
import type { Election, Result } from "./history/elections.ts";

export const columnWidth = 280;
export type Relationship =
  | "continuity"
  | "split"
  | "allianceMerger"
  | "splitAllianceMerger"
  | "successorRename";

export interface DiagramNode extends Result {
  id: string;
  column: number;
  election: Election;
  fixedValue: number;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export function createDiagram(elections: Array<Election>, direction?: "rtl") {
  const width =
    leftMargin + (elections.length - 1) * columnWidth + nodeWidth + rightMargin;
  const nodes = elections.flatMap((election, column) =>
    election.results.map(
      (result): DiagramNode => ({
        ...result,
        id: `${election.number}-${result.party}`,
        column,
        election,
        fixedValue: result.seats,
        x0: 0,
        x1: 0,
        y0: 0,
        y1: 0,
      }),
    ),
  );
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const links: Array<DiagramLink> = [];
  for (const target of nodes) {
    const previous = elections[target.column - 1];
    if (!previous) {
      continue;
    }
    for (const party of target.from ?? [target.party]) {
      const source = nodeById.get(`${previous.number}-${party}`);
      if (!source) {
        if (target.from) {
          throw new Error(`Missing predecessor ${party} for ${target.id}`);
        }
        continue;
      }
      links.push({
        source,
        target,
        value: Math.min(source.seats, target.seats),
      });
    }
  }
  // Weights guide D3's ordering; they are not historical seat transfers.
  for (const link of links) {
    const outgoing = links.filter(
      (candidate) => candidate.source === link.source,
    ).length;
    const incoming = links.filter(
      (candidate) => candidate.target === link.target,
    ).length;
    link.value = Math.min(
      link.source.seats / outgoing,
      link.target.seats / incoming,
    );
  }
  sankey<DiagramNode, DiagramLink>()
    .nodeId((node) => node.id)
    .nodeAlign((node) => node.column)
    .nodeWidth(nodeWidth)
    .nodePadding(22)
    .extent([
      [leftMargin, 24],
      [width - rightMargin, height - 32],
    ])
    .iterations(32)({ nodes, links });

  if (direction === "rtl") {
    for (const node of nodes) {
      const x0 = width - node.x1;
      const x1 = width - node.x0;
      node.x0 = x0;
      node.x1 = x1;
    }
  }

  const ribbons = links.map((link) => {
    const outgoing = links
      .filter((candidate) => candidate.source === link.source)
      .sort((a, b) => a.target.y0 - b.target.y0);
    const incoming = links
      .filter((candidate) => candidate.target === link.target)
      .sort((a, b) => a.source.y0 - b.source.y0);
    const sourceTotal = outgoing.reduce(
      (total, candidate) => total + candidate.target.seats,
      0,
    );
    const targetTotal = incoming.reduce(
      (total, candidate) => total + candidate.source.seats,
      0,
    );
    const sourceOffset = outgoing
      .slice(0, outgoing.indexOf(link))
      .reduce((total, candidate) => total + candidate.target.seats, 0);
    const targetOffset = incoming
      .slice(0, incoming.indexOf(link))
      .reduce((total, candidate) => total + candidate.source.seats, 0);
    const sourceScale = (link.source.y1 - link.source.y0) / sourceTotal;
    const targetScale = (link.target.y1 - link.target.y0) / targetTotal;
    const sourceTop = link.source.y0 + sourceOffset * sourceScale;
    const sourceBottom = sourceTop + link.target.seats * sourceScale;
    const targetTop = link.target.y0 + targetOffset * targetScale;
    const targetBottom = targetTop + link.source.seats * targetScale;
    const sourceX = direction === "rtl" ? link.source.x0 : link.source.x1;
    const targetX = direction === "rtl" ? link.target.x1 : link.target.x0;
    const middleX = (sourceX + targetX) / 2;
    const path = `M${sourceX},${sourceTop} C${middleX},${sourceTop} ${middleX},${targetTop} ${targetX},${targetTop} L${targetX},${targetBottom} C${middleX},${targetBottom} ${middleX},${sourceBottom} ${sourceX},${sourceBottom} Z`;
    let relationship: Relationship = "continuity";
    if (outgoing.length > 1 && incoming.length > 1) {
      relationship = "splitAllianceMerger";
    } else if (outgoing.length > 1) {
      relationship = "split";
    } else if (incoming.length > 1) {
      relationship = "allianceMerger";
    } else if (link.source.party !== link.target.party) {
      relationship = "successorRename";
    }
    return {
      ...link,
      id: `${link.source.id}-${link.target.id}`,
      sourceTop,
      sourceBottom,
      targetTop,
      targetBottom,
      path,
      relationship,
    };
  });
  return { nodes, ribbons, width, height };
}

const nodeWidth = 12;
const leftMargin = 30;
const rightMargin = 230;
const height = 1120;

interface DiagramLink {
  source: DiagramNode;
  target: DiagramNode;
  value: number;
}
