function horario(){
    let horario = new Date()
    document.getElementById('relogio').innerHTML = horario.toLocaleTimeString();
}
setInterval(horario, 1000);

function mudarTitulo(){
    document.getElementById('titulo').innerHTML = "Loading..."
}

