import * as migration_20261127_050502 from './20261127_050502';

export const migrations = [
  {
    up: migration_20261127_050502.up,
    down: migration_20261127_050502.down,
    name: '20261127_050502'
  },
];
