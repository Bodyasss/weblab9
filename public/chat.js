const socket = io();

function join(){
    const name = document.getElementById('name').value;
    socket.emit('join', name);
}

function send(){
    const msg = document.getElementById('msg').value;
    socket.emit('chat message', msg);
    msg.value = '';
}

function sendFile(){

    const fileInput = document.getElementById('file');
    const file = fileInput.files[0];

    const reader = new FileReader();

    reader.onload = function(){
        socket.emit('file send', {
            name:file.name,
            data:reader.result
        });
    }

    reader.readAsDataURL(file);
}

socket.on('message', data => {

    document.getElementById('messages').innerHTML += `
    <div class="msg">
    <b>${data.user}:</b> ${data.text}
    </div>
    `;

});

socket.on('file message', data => {

    document.getElementById('messages').innerHTML += `
    <div class="msg">
    <b>${data.user} отправил файл:</b><br>
    <a href="${data.data}" download="${data.name}">
    ${data.name}
    </a>
    </div>
    `;

});