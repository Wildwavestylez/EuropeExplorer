import {haversineKm} from "./generate-relations.mjs";

const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

export function getSpatialCellId({lat, lon}) {
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
    throw new Error("Latitude must be a finite value between -90 and 90.");
  }
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
    throw new Error("Longitude must be a finite value between -180 and 180.");
  }

  const latCell = clamp(Math.floor(lat + 90), 0, 179);
  const lonCell = clamp(Math.floor(lon + 180), 0, 359);
  return latCell + "-" + lonCell;
}

export function getSpatialCellBounds(cellId) {
  const match = /^(\d{1,3})-(\d{1,3})$/.exec(cellId);
  if (!match) throw new Error("Invalid spatial cell ID: " + cellId);

  const latCell = Number(match[1]);
  const lonCell = Number(match[2]);
  if (latCell > 179 || lonCell > 359) {
    throw new Error("Spatial cell ID is outside the supported grid: " + cellId);
  }

  return {
    minLat: latCell - 90,
    maxLat: Math.min(90, latCell - 89),
    minLon: lonCell - 180,
    maxLon: Math.min(180, lonCell - 179)
  };
}

export function getSpatialCellCenter(cellId) {
  const bounds = getSpatialCellBounds(cellId);
  return {
    lat: (bounds.minLat + bounds.maxLat) / 2,
    lon: (bounds.minLon + bounds.maxLon) / 2
  };
}

/**
 * Conservative radius around a cell centre. Every point in the cell is no
 * farther from its centre than this value, so triangle inequality gives a
 * safe lower bound for distance from an external source to any cell member.
 */
export function getSpatialCellRadiusKm(cellId) {
  const bounds = getSpatialCellBounds(cellId);
  const center = getSpatialCellCenter(cellId);
  const corners = [
    {lat: bounds.minLat, lon: bounds.minLon},
    {lat: bounds.minLat, lon: bounds.maxLon},
    {lat: bounds.maxLat, lon: bounds.minLon},
    {lat: bounds.maxLat, lon: bounds.maxLon}
  ];

  return Math.max(...corners.map(corner => haversineKm(center, corner)));
}

export function getSpatialCellLowerBoundKm(origin, cellId) {
  const centerDistance = haversineKm(origin, getSpatialCellCenter(cellId));
  // Floating-point round-off must never turn this conservative lower bound
  // into a tiny overestimate that prunes a true nearest-neighbour candidate.
  const numericalSafetyMarginKm = 1e-9;
  return Math.max(0, centerDistance - getSpatialCellRadiusKm(cellId) - numericalSafetyMarginKm);
}
