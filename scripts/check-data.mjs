// Validates static/*.json, which DefiLlama adapters read straight from the main branch.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'static';
const ADDRESS = /^0x[0-9a-fA-F]{40}$/;
const CHAINS = ['ethereum', 'arbitrum', 'bsc', 'polygon', 'sei'];
// Files with external readers: top-level keys must keep this shape.
const REQUIRED_KEYS = {
  'vaults.json': ['ethereum', 'arbitrum', 'bsc', 'polygon'],
  'contracts_tokens_for_defillama_fees.json': ['tokens', 'ethereum', 'arbitrum'],
  'contracts_tokens_for_defillama_premium.json': ['tokens', 'ethereum', 'arbitrum'],
};

// Lists that pair up index-by-index with another list, so repeated entries are expected.
const PARALLEL_LISTS = ['crvtokens'];

const errors = [];

function walk(file, value, path) {
  if (typeof value === 'string') {
    if (!ADDRESS.test(value)) errors.push(`${file}: ${path} is not an address: "${value}"`);
  } else if (Array.isArray(value)) {
    const allowRepeats = PARALLEL_LISTS.includes(path.split('.').pop());
    const seen = new Set();
    value.forEach((item, i) => {
      walk(file, item, `${path}[${i}]`);
      const key = String(item).toLowerCase();
      if (!allowRepeats && seen.has(key)) errors.push(`${file}: ${path} lists ${item} twice`);
      seen.add(key);
    });
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) walk(file, child, path ? `${path}.${key}` : key);
  } else {
    errors.push(`${file}: ${path} has unexpected value ${JSON.stringify(value)}`);
  }
}

for (const file of readdirSync(DIR).filter((name) => name.endsWith('.json'))) {
  let data;
  try {
    data = JSON.parse(readFileSync(join(DIR, file), 'utf8'));
  } catch (error) {
    errors.push(`${file}: invalid JSON (${error.message})`);
    continue;
  }
  walk(file, data, '');
  for (const key of REQUIRED_KEYS[file] ?? []) {
    if (!(key in data)) errors.push(`${file}: required top-level key "${key}" is missing`);
  }
  for (const key of Object.keys(data)) {
    const chainKeyed = file !== 'staking.json';
    if (chainKeyed && key !== 'tokens' && !CHAINS.includes(key)) errors.push(`${file}: unknown chain "${key}"`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('static/*.json OK');
