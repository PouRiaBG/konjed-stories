import * as migration_20260728_174218_initial from './20260728_174218_initial';

export const migrations = [
  {
    up: migration_20260728_174218_initial.up,
    down: migration_20260728_174218_initial.down,
    name: '20260728_174218_initial'
  },
];
