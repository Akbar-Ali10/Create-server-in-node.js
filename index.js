const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url == '/') {
        res.end('this is home page')
    }
    if (req.url == '/about') {
        res.end('this is about page')
    }
    if (req.url == '/blog') {
        res.end('this blog page')
    }
    if (req.url == '/contect') {
        res.end('this is contect page')
    }
})

server.listen(3000)