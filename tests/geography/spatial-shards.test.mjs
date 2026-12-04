import test from "node:test";
import assert from "node:assert/strict";
import {
  getSpatialCellId,
  getSpatialCellBounds,
  getSpatialCellCenter,
  getSpatialCellRadiusKm,
  getSpatialCellLowerBoundKm
} from "../../scripts/geography/spatial-shards.mjs";
import {haversineKm} from "../../scripts/geography/generate-relations.mjs";

test("spatial cell IDs cover valid coordinates including the outer edges", () => {
  assert.equal(getSpatialCellId({lat: 50.0, lon: 16.0}), "140-196");
  assert.equal(getSpatialCellId({lat: 90, lon: 180}), "179-359");
  assert.equal(getSpatialCellId({lat: -90, lon: -180}), "0-0");
});

test("spatial cell bounds are one degree and stay within the globe", () => {
  assert.deepEqual(getSpatialCellBounds("140-196"), {
    minLat: 50,
    maxLat: 51,
    minLon: 16,
    maxLon: 17
  });
  assert.deepEqual(getSpatialCellBounds("179-359"), {
    minLat: 89,
    maxLat: 90,
    minLon: 179,
    maxLon: 180
  });
  assert.throws(() => getSpatialCellBounds("180-359"), /outside the supported grid/);
});

test("cell radius contains every corner and the centre", () => {
  for (const cellId of ["0-0", "50-190", "140-196", "179-359"]) {
    const bounds = getSpatialCellBounds(cellId);
    const center = getSpatialCellCenter(cellId);
    const radius = getSpatialCellRadiusKm(cellId);
    for (const point of [
      {lat: bounds.minLat, lon: bounds.minLon},
      {lat: bounds.minLat, lon: bounds.maxLon},
      {lat: bounds.maxLat, lon: bounds.minLon},
      {lat: bounds.maxLat, lon: bounds.maxLon},
      center
    ]) {
      assert.ok(haversineKm(center, point) <= radius + 1e-9, cellId);
    }
  }
});

test("cell lower bound never exceeds tested point distances", () => {
  const cases = [
    {origin: {lat: 50.0, lon: 16.0}, cellId: "141-197"},
    {origin: {lat: 50.0, lon: 179.8}, cellId: "140-0"},
    {origin: {lat: 89.5, lon: 0.2}, cellId: "179-180"},
    {origin: {lat: -40.0, lon: -70.0}, cellId: "49-109"}
  ];

  for (const {origin, cellId} of cases) {
    const bounds = getSpatialCellBounds(cellId);
    const lowerBound = getSpatialCellLowerBoundKm(origin, cellId);
    const samples = [
      {lat: bounds.minLat, lon: bounds.minLon},
      {lat: bounds.minLat, lon: bounds.maxLon},
      {lat: bounds.maxLat, lon: bounds.minLon},
      {lat: bounds.maxLat, lon: bounds.maxLon},
      getSpatialCellCenter(cellId)
    ];
    for (const point of samples) {
      assert.ok(lowerBound <= haversineKm(origin, point) + 1e-8, cellId);
    }
  }
});

test("invalid coordinates and malformed cell IDs are rejected", () => {
  assert.throws(() => getSpatialCellId({lat: 91, lon: 0}), /Latitude/);
  assert.throws(() => getSpatialCellId({lat: 0, lon: 181}), /Longitude/);
  assert.throws(() => getSpatialCellBounds("140_196"), /Invalid spatial cell ID/);
});
