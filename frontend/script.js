let convidadoSelecionado = null;

const busca = document.getElementById('busca');
const resultados = document.getElementById('resultados');

busca.addEventListener('input', async () => {

    const nome = busca.value;

    const resposta = await fetch(
        `http://localhost:3000/convidados/buscar?nome=${nome}`
    );

    const dados = await resposta.json();

    resultados.innerHTML = '';

    dados.forEach(convidado => {

        const div = document.createElement('div');

        div.innerText = convidado.nome;

        div.onclick = () => selecionar(convidado);

        resultados.appendChild(div);
    });
});

function selecionar(convidado) {

    convidadoSelecionado = convidado;

    document.getElementById('nomeSelecionado')
        .innerText = convidado.nome;

    document.getElementById('confirmado')
        .checked = convidado.confirmado;

    document.getElementById('acompanhantes')
        .value = convidado.acompanhantes;

    resultados.innerHTML = '';
}

async function salvar() {

    if (!convidadoSelecionado) {
        alert('Selecione um convidado');
        return;
    }

    const acompanhantes = Number(
        document.getElementById('acompanhantes').value
    );

    if (acompanhantes < 0) {
        alert('Valor inválido');
        return;
    }

    await fetch(
        'http://localhost:3000/convidados/confirmar',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome: convidadoSelecionado.nome,
                confirmado: document.getElementById('confirmado').checked,
                acompanhantes
            })
        }
    );

    carregarEstatisticas();

    alert('Salvo');
}

async function carregarEstatisticas() {

    const resposta = await fetch(
        'http://localhost:3000/convidados/estatisticas'
    );

    const dados = await resposta.json();

    document.getElementById('estatisticas').innerHTML = `
        <p>Total: ${dados.total}</p>
        <p>Confirmados: ${dados.confirmados}</p>
        <p>Ausentes: ${dados.ausentes}</p>
        <p>Acompanhantes: ${dados.acompanhantes}</p>
    `;
}

carregarEstatisticas();