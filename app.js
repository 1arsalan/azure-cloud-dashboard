
const http = require('node:http');
const os = require('node:os');

const PORT = 3001;

const server = http.createServer((req, res) => {
    const uptime = Math.floor(os.uptime() / 60);
    const totalRAM = os.totalmem() / 1024 ** 3;
    const freeRAM = os.freemem() / 1024 ** 3;
    const usedRAM = totalRAM - freeRAM;

    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1">
            <title>Azure Cloud Dashboard</title>
            <style>
                * { box-sizing: border-box; }
                body {
                    font-family: Arial, sans-serif;
                    background: #f1f5f9;
                    color: #1e293b;
                    margin: 0;
                    padding: 40px 20px;
                }
                main {
                    max-width: 850px;
                    margin: auto;
                }
                h1 { color: #0078d4; }
                .grid {
                    display: grid;
                    grid-template-columns:
                        repeat(auto-fit, minmax(200px, 1fr));
                    gap: 16px;
                }
                .card {
                    background: white;
                    padding: 24px;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                }
                .value {
                    font-size: 26px;
                    font-weight: bold;
                    margin-top: 12px;
                }
                .status { color: #15803d; }
                footer {
                    margin-top: 30px;
                    color: #64748b;
                }
            </style>
        </head>
        <body>
            <main>
                <h1>Azure Cloud Dashboard</h1>
                <p>Cloud Computing | Day 2 Practical</p>

                <div class="grid">
                    <div class="card">
                        Application Status
                        <div class="value status">Online</div>
                    </div>
                    <div class="card">
                        Application Port
                        <div class="value">3001</div>
                    </div>
                    <div class="card">
                        Server Hostname
                        <div class="value">${os.hostname()}</div>
                    </div>
                    <div class="card">
                        CPU Cores
                        <div class="value">${os.cpus().length}</div>
                    </div>
                    <div class="card">
                        Memory Usage
                        <div class="value">
                            ${usedRAM.toFixed(2)} GB
                        </div>
                    </div>
                    <div class="card">
                        Server Uptime
                        <div class="value">${uptime} min</div>
                    </div>
                </div>

                <footer>
                    Developed by Arsalan Ali |
                    Microsoft Azure Learning Lab
                </footer>
            </main>
        </body>
        </html>
    `);
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Dashboard running on port ${PORT}`);
});
