import { EPOCHS_PART_1 } from "./epochsPart1";
import { EPOCHS_PART_2 } from "./epochsPart2";
import type { EpochData } from "./types";

export const EPOCHS: EpochData[] = [...EPOCHS_PART_1, ...EPOCHS_PART_2];

export const EPOCH_BY_SLUG: ReadonlyMap<string, EpochData> = new Map(
  EPOCHS.map((epoch) => [epoch.slug, epoch])
);

export const EPOCH_BY_ID: ReadonlyMap<string, EpochData> = new Map(
  EPOCHS.map((epoch) => [epoch.id, epoch])
);

export const TOTAL_INVENTIONS_COUNT = EPOCHS.reduce(
  (sum, ep) => sum + ep.inventions.length,
  0
);

export const TOTAL_EVENTS_COUNT = EPOCHS.reduce(
  (sum, ep) => sum + ep.events.length,
  0
);

export const TOTAL_POLISH_TRACES_COUNT = EPOCHS.reduce(
  (sum, ep) =>
    sum +
    ep.events.filter((ev) => ev.polishTrace).length +
    ep.inventions.filter((inv) => inv.polishTrace).length,
  0
);
