import { spawnSync } from 'node:child_process';
import expect from 'expect.js';

describe('Package CommonJS entry', () => {
  it('exposes the SDK object through require("auth0-js")', () => {
    const probe = spawnSync(
      process.execPath,
      [
        '-e',
        [
          'const sdk = require("auth0-js");',
          'process.stdout.write(JSON.stringify({',
          '  isObject: typeof sdk === "object" && sdk !== null,',
          '  version: typeof sdk.version,',
          '  webAuth: typeof sdk.WebAuth,',
          '  authentication: typeof sdk.Authentication,',
          '  management: typeof sdk.Management',
          '}));'
        ].join('\n')
      ],
      { cwd: process.cwd(), encoding: 'utf8' }
    );

    expect(probe.status).to.be(0);
    const result = JSON.parse(probe.stdout);
    expect(result.isObject).to.be(true);
    expect(result.version).not.to.be('undefined');
    expect(result.webAuth).to.be('function');
    expect(result.authentication).to.be('function');
    expect(result.management).to.be('function');
  });
});