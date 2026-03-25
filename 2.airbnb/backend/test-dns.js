const dns = require('dns');
dns.resolveSrv('_mongodb._tcp.cluster0.lw4qsx7.mongodb.net', (err, addresses) => {
  if (err) {
    console.error('SRV lookup failed with default DNS:', err.message);
    dns.setServers(['8.8.8.8', '8.8.4.4']);
    dns.resolveSrv('_mongodb._tcp.cluster0.lw4qsx7.mongodb.net', (err2, addresses2) => {
      if (err2) {
        console.error('SRV lookup failed with Google DNS:', err2.message);
      } else {
        console.log('Nodes (via Google DNS):', addresses2.map(a => a.name + ':' + a.port).join(','));
      }
    });
  } else {
    console.log('Nodes (via default DNS):', addresses.map(a => a.name + ':' + a.port).join(','));
  }
});
