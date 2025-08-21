import fs from 'fs';
import {yarg} from './config/plugins/yargs.plugin';

const {b:base, l:limit, s:showTable} = yarg;

let outputMessage: string = `
==========================
    Tabla del ${base}
==========================
\n`;

for (let i = 1; i <=limit; i++) {
    outputMessage += `${base} X ${i} = ${base * i}\n`;
}

if (showTable)
    console.log(outputMessage);

const outputPath: string = `outputs`;

fs.mkdirSync(outputPath, {recursive: true});

fs.writeFileSync(`${outputPath}/tabla-${base}.txt`, outputMessage);

console.log('File created!');

