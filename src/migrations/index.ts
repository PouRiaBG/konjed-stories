import * as migration_20260728_174218_initial from './20260728_174218_initial';
import * as migration_20261209_205932_payload_security_upgrade from './20261209_205932_payload_security_upgrade';

export const migrations = [
  {
    up: migration_20260728_174218_initial.up,
    down: migration_20260728_174218_initial.down,
    name: '20260728_174218_initial',
  },
  {
    up: migration_20261209_205932_payload_security_upgrade.up,
    down: migration_20261209_205932_payload_security_upgrade.down,
    name: '20261209_205932_payload_security_upgrade'
  },
];
