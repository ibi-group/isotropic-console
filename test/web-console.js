import _chai from 'isotropic-dev-dependencies/lib/chai.js';
import _console from 'node:console';
import _test from 'node:test';
import _webConsole from '../lib/web-console.js';

_test.describe('web-console', () => {
    _test.it('should be the global console', () => {
        _chai.expect(_webConsole).to.equal(_console);
    });
});
