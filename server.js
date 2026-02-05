const http = require('http');

const port = process.env.PORT || 8080;
const hostname = process.env.HOSTNAME || '0.0.0.0';

const server = http.createServer((req, res) => {

  // ROTA POST /wifi-info
  if (req.method === 'POST' && req.url === '/wifi-info') {

    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        console.log('Dados recebidos:', data);

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');

        res.end(JSON.stringify({
          success: true,
          message: 'Wifi info recebida com sucesso',
          received: data
        }));

      } catch (error) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');

        res.end(JSON.stringify({
          success: false,
          message: 'JSON inválido'
        }));
      }
    });

    return;
  }

  // ROTA PADRÃO
  res.statusCode = 404;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ message: 'Rota não encontrada' }));
});

server.listen(port, hostname, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
