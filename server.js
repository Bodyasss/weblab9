const express = require('express');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/chat', (req, res) => {
    res.render('chat');
});

io.on('connection', socket => {

    socket.on('join', name => {
        socket.username = name;
        io.emit('message', {
            user: 'SYSTEM',
            text: name + ' подключился'
        });
    });

    socket.on('chat message', msg => {
        io.emit('message', {
            user: socket.username,
            text: msg
        });
    });

    socket.on('file send', file => {
        io.emit('file message', {
            user: socket.username,
            name: file.name,
            data: file.data
        });
    });

    socket.on('disconnect', () => {
        if(socket.username){
            io.emit('message', {
                user: 'SYSTEM',
                text: socket.username + ' отключился'
            });
        }
    });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log('Сервер запущен');
});