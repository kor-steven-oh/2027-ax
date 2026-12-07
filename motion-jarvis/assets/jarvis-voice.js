// A blob worker also runs when index.html is opened directly from disk.
const synthesizeJarvisVoice = (() => {
  async function voiceWorker() {
    const runtime = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/';
    const model = 'https://huggingface.co/jgkawell/jarvis/resolve/37f8763122312665f091d1fc760abaf1f79b02cc/en/en_GB/jarvis/high/jarvis-high.onnx';
    async function load() {
      const [ort, { phonemize }, configResponse] = await Promise.all([
        import(runtime + 'ort.wasm.min.mjs'),
        import('https://cdn.jsdelivr.net/npm/phonemizer@1.2.1/dist/phonemizer.js'),
        fetch(model + '.json')
      ]);
      if (!configResponse.ok) throw Error('Could not load voice configuration');
      ort.env.wasm.numThreads = 1;
      ort.env.wasm.wasmPaths = runtime;
      const config = await configResponse.json();
      const session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'] });
      return { ort, phonemize, config, session };
    }

    let engine;
    let latest;
    let previous = Promise.resolve();
    self.onmessage = ({ data: { id, text } }) => {
      latest = id;
      previous = previous.then(async () => {
        engine ??= load().catch(error => {
          engine = null;
          throw error;
        });
        const { ort, phonemize, config, session } = await engine;
        if (id !== latest) return;
        const clauses = await phonemize(text, config.espeak.voice);
        const phones = config.phoneme_id_map;
        const ids = [...phones['^'], ...phones['_']];
        for (const phone of clauses.join(', ')) {
          if (phones[phone]) ids.push(...phones[phone], ...phones['_']);
        }
        ids.push(...phones['$']);
        const { noise_scale, length_scale, noise_w } = config.inference;
        const result = await session.run({
          input: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]),
          input_lengths: new ort.Tensor('int64', BigInt64Array.of(BigInt(ids.length)), [1]),
          scales: new ort.Tensor('float32', Float32Array.of(noise_scale, length_scale, noise_w), [3])
        });
        const samples = result[session.outputNames[0]].data;
        self.postMessage({ id, samples, rate: config.audio.sample_rate }, [samples.buffer]);
      }).catch(error => self.postMessage({ id, error: String(error) }));
    };
  }

  let worker;
  let request = 0;
  let pending;
  let timeout;
  return text => new Promise((resolve, reject) => {
    if (!worker) {
      const url = URL.createObjectURL(new Blob(['(', voiceWorker.toString(), ')()'], { type: 'text/javascript' }));
      try { worker = new Worker(url); }
      finally { URL.revokeObjectURL(url); }
    }
    clearTimeout(timeout);
    pending?.reject(Error('Superseded'));
    pending = { reject };
    const id = ++request;
    worker.onmessage = ({ data }) => {
      if (data.id !== id) return;
      clearTimeout(timeout);
      pending = null;
      if (data.error) reject(Error(data.error));
      else resolve(data);
    };
    const fail = message => {
      clearTimeout(timeout);
      pending = null;
      worker.terminate();
      worker = null;
      reject(Error(message));
    };
    worker.onerror = event => fail(event.message || 'Speech worker unavailable');
    timeout = setTimeout(() => fail('Speech synthesis timed out'), 60000);
    worker.postMessage({ id, text });
  });
})();
