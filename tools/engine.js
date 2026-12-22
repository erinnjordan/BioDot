// Loads the game rules from src/engine.js for use in Node.
const fs = require('fs'), path = require('path');
const names = 'C N LAST NB BIOMES biomeOf hash ground field2 makeLevel genLevel routes patches plan play stars pathCost reachOf twist TUNED';
module.exports = new Function(fs.readFileSync(path.join(__dirname, '../src/engine.js'), 'utf8') + `;return {${names.split(' ').join(',')}}`)();
