const dns = require('dns');

const hostnames = [
    'gpuqywgedspnlltlwutj.supabase.co',
    'aws-0-us-east-1.pooler.supabase.com',
    'db.gpuqywgedspnlltlwutj.supabase.co'
];

hostnames.forEach(host => {
    dns.lookup(host, (err, address, family) => {
        console.log(`${host}: ${address || 'Not found'} (${err ? err.code : 'OK'})`);
    });
});
