const { parentPort, workerData } = require('node:worker_threads');
const { buildWikiIndex } = require('./wikiIndexer');
const { compactIndexForRuntime } = require('./indexPayload');

try {
  const index = buildWikiIndex(workerData.wikiPath);
  parentPort.postMessage({ ok: true, index: compactIndexForRuntime(index) });
} catch (error) {
  parentPort.postMessage({
    ok: false,
    error: {
      message: error?.message || String(error),
      stack: error?.stack || '',
    },
  });
}
