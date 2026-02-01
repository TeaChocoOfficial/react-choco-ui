//-Path: "react-choco-ui/script/install.ts"
import * as path from 'path';
import concurrently from 'concurrently';
import { execSync } from 'child_process';

execSync('pnpm i --save', { stdio: 'inherit' });

const datas = [
    {
        name: 'Libart',
        cwd: 'lib/ui',
        prefixColor: '#0000ff',
    },
    {
        name: 'View',
        cwd: 'view',
        prefixColor: '#ffff00',
    },
    {
        name: 'Base',
        cwd: 'lib/base',
        prefixColor: '#663300',
    },
    {
        name: 'Custom',
        cwd: 'lib/custom',
        prefixColor: '#ff7700',
    },
    {
        name: 'Dev',
        cwd: 'lib/dev',
        prefixColor: '#00ddff',
    },
    {
        name: 'Ui',
        cwd: 'lib/ui',
        prefixColor: '#aa11aa',
    },
];

const { result } = concurrently(
    datas.map((data) => ({
        name: data.name,
        command: 'pnpm i',
        prefixColor: data.prefixColor,
        cwd: path.join(__dirname, '..', data.cwd),
    })),
    {
        prefix: 'name',
    },
);

result.catch(() => process.exit(1));
