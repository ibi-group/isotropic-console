// The console of a browser can't be configured. It already shows whole objects and lets the user expand them.
export default globalThis.console; // eslint-disable-line isotropic/node/prefer-global/console -- There is no node:console module in a browser.
