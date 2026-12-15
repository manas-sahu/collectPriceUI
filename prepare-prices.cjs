const fs = require('node:fs');
const path = require('node:path');

const input = process.env.PRICE_DATA_FILE || path.join(__dirname, '../collectPrices/data.json');
const rows = process.env.PRICE_DATA_FILE || fs.existsSync(input)
  ? JSON.parse(fs.readFileSync(input, 'utf8'))
  : [];
if (!Array.isArray(rows)) throw new TypeError('Expected an array of price records');
fs.writeFileSync(path.join(__dirname, 'src/prices.json'), JSON.stringify(rows));
