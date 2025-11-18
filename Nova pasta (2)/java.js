document.getElementById('fromContato').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página

    // Pegue os valores dos inputs
    let nome = document.getElementById('nome').value;
    let telefone = document.getElementById('telefone').value;

    // Verifique se os valores estão preenchidos e são válidos
    if (nome && telefone) {
        // Adicione o contato na tabela ou na lista
        let tabelaContatos = document.getElementById('fromContato');
        let novaLinha = tabelaContatos.insertRow();
        let celulaNome = novaLinha.insertCell(0);
        let celulaTelefone = novaLinha.insertCell(1);

        celulaNome.innerText = nome;
        celulaTelefone.innerText = telefone;

        // Limpe os inputs para novos dados
        document.getElementById('nome').value = '';
        document.getElementById('telefone').value = '';
    } else {
        alert("Por favor, insira um nome e um telefone válidos.");
    }
});