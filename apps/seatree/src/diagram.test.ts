import { assert, test } from "vitest";
import { createDiagram } from "./diagram.ts";
import { type Election, elections } from "./history/elections.ts";

test("every historical election allocates exactly 120 seats", () => {
  const expected = [
    120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120,
    120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120,
  ];
  assert.deepEqual(
    elections.map((election) =>
      election.results.reduce((sum, result) => sum + result.seats, 0),
    ),
    expected,
  );
});

test("the history has distinct election dates, unique lists, and positive integer seats", () => {
  const invalid = elections.filter(
    (election) =>
      election.results.some(
        (result) => !Number.isInteger(result.seats) || result.seats < 1,
      ) ||
      new Set(election.results.map((result) => result.party)).size !==
        election.results.length,
  );
  const expected = {
    invalid: [],
    dates: 26,
    includesPrimeMinisterOnlyElection: false,
  };
  assert.deepEqual(
    {
      invalid,
      dates: new Set(elections.map((election) => election.date)).size,
      includesPrimeMinisterOnlyElection: elections.some((election) =>
        election.date.startsWith("2001"),
      ),
    },
    expected,
  );
});

test("a 20-seat party can split into two 15-seat successors without inflating its starting node", () => {
  const fixture: Array<Election> = [
    {
      number: 1,
      date: "1949-01-25",
      early: false,
      source: "https://example.com/1",
      results: [
        { party: "mapai", seats: 20 },
        { party: "herut", seats: 100 },
      ],
    },
    {
      number: 2,
      date: "1951-07-30",
      early: true,
      source: "https://example.com/2",
      results: [
        { party: "mapam", seats: 15, from: ["mapai"] },
        { party: "rafi", seats: 15, from: ["mapai"] },
        { party: "herut", seats: 90 },
      ],
    },
  ];
  const diagram = createDiagram(fixture);
  const branches = diagram.ribbons.filter(
    (ribbon) => ribbon.source.party === "mapai",
  );
  const parent = branches[0]?.source;
  assert.isDefined(parent);
  const scale = (parent.y1 - parent.y0) / parent.seats;
  const expected = { startSeats: 20, endSeats: 30, branches: 2 };
  assert.deepEqual(
    {
      startSeats: Math.round(
        branches.reduce(
          (sum, ribbon) => sum + ribbon.sourceBottom - ribbon.sourceTop,
          0,
        ) / scale,
      ),
      endSeats: Math.round(
        branches.reduce(
          (sum, ribbon) => sum + ribbon.targetBottom - ribbon.targetTop,
          0,
        ) / scale,
      ),
      branches: branches.length,
    },
    expected,
  );
});

test("two 15-seat predecessors can merge into a 20-seat successor", () => {
  const fixture: Array<Election> = [
    {
      number: 1,
      date: "1949-01-25",
      early: false,
      source: "https://example.com/1",
      results: [
        { party: "mapam", seats: 15 },
        { party: "rafi", seats: 15 },
        { party: "herut", seats: 90 },
      ],
    },
    {
      number: 2,
      date: "1951-07-30",
      early: true,
      source: "https://example.com/2",
      results: [
        { party: "mapai", seats: 20, from: ["mapam", "rafi"] },
        { party: "herut", seats: 100 },
      ],
    },
  ];
  const diagram = createDiagram(fixture);
  const branches = diagram.ribbons.filter(
    (ribbon) => ribbon.target.party === "mapai",
  );
  const successor = branches[0]?.target;
  assert.isDefined(successor);
  const scale = (successor.y1 - successor.y0) / successor.seats;
  const expected = { startSeats: 30, endSeats: 20 };
  assert.deepEqual(
    {
      startSeats: Math.round(
        branches.reduce(
          (sum, ribbon) => sum + ribbon.sourceBottom - ribbon.sourceTop,
          0,
        ) / scale,
      ),
      endSeats: Math.round(
        branches.reduce(
          (sum, ribbon) => sum + ribbon.targetBottom - ribbon.targetTop,
          0,
        ) / scale,
      ),
    },
    expected,
  );
});

test("the complete layout preserves election columns, seat scale, and source records", () => {
  const original = structuredClone(elections);
  const diagram = createDiagram(elections);
  const firstNode = diagram.nodes[0];
  assert.isDefined(firstNode);
  const scale = (firstNode.y1 - firstNode.y0) / firstNode.seats;
  const invalid = diagram.nodes.filter(
    (node) =>
      !Number.isFinite(node.x0 + node.y0 + node.y1) ||
      Math.abs((node.y1 - node.y0) / node.seats - scale) > 0.00001 ||
      node.x0 !== 30 + node.column * 280,
  );
  const nonAdjacent = diagram.ribbons.filter(
    (ribbon) => ribbon.target.column - ribbon.source.column !== 1,
  );
  const expected = { invalid: [], nonAdjacent: [], history: original };
  assert.deepEqual({ invalid, nonAdjacent, history: elections }, expected);
  assert.isTrue(
    diagram.nodes.every((node) => node.y0 >= 0 && node.y1 <= diagram.height),
  );
});

test("RTL chronology places the latest election to the left and connects the facing node edges", () => {
  const fixture: Array<Election> = [
    {
      number: 1,
      date: "1949-01-25",
      early: false,
      source: "https://example.com/1",
      results: [{ party: "mapai", seats: 120 }],
    },
    {
      number: 2,
      date: "1951-07-30",
      early: true,
      source: "https://example.com/2",
      results: [{ party: "mapai", seats: 120 }],
    },
  ];
  const diagram = createDiagram(fixture, "rtl");
  const older = diagram.nodes[0];
  const latest = diagram.nodes[1];
  const ribbon = diagram.ribbons[0];
  assert.isDefined(older);
  assert.isDefined(latest);
  assert.isDefined(ribbon);
  const expected = {
    olderX: 510,
    latestX: 230,
    startsAtOlderLeftEdge: true,
    endsAtLatestRightEdge: true,
  };
  assert.deepEqual(
    {
      olderX: older.x0,
      latestX: latest.x0,
      startsAtOlderLeftEdge: ribbon.path.startsWith(`M${older.x0},`),
      endsAtLatestRightEdge: ribbon.path.includes(` L${latest.x1},`),
    },
    expected,
  );
});

test("mirroring the full history preserves seat heights and lineage", () => {
  const ltr = createDiagram(elections);
  const rtl = createDiagram(elections, "rtl");
  const expected = ltr.nodes.map((node) => ({
    id: node.id,
    x0: ltr.width - node.x1,
    x1: ltr.width - node.x0,
    y0: node.y0,
    y1: node.y1,
    seats: node.seats,
  }));
  assert.deepEqual(
    rtl.nodes.map((node) => ({
      id: node.id,
      x0: node.x0,
      x1: node.x1,
      y0: node.y0,
      y1: node.y1,
      seats: node.seats,
    })),
    expected,
  );
  const expectedConnections = ltr.ribbons.map((ribbon) => ribbon.id);
  assert.deepEqual(
    rtl.ribbons.map((ribbon) => ribbon.id),
    expectedConnections,
  );
});
