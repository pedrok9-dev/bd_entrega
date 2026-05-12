let resposta = document.getElementById('resposta')
console.log(resposta)
let btn_listar = document.getElementById('btn_listar')
console.log(btn_listar)

btn_listar.addEventListener('click', (e)=>{
    e.preventDefault()

    fetch('http://localhost:3000/entregas')
    .then(res => res.json())
    .then(dados =>{
        console.log(dados)
        resposta.innerHTML = ''
        resposta.innerHTML += `
            <table>
                ${thead()}
                ${tbody(dados)}
            </table>
        `
    })
    .catch((err)=>{
        console.error('erro ao listar a entrega',err)
    })
})

function thead(){
    let cabTabela = `
    <thead>
        <tr>
            <th>código</th>
            <th>carga</th>
            <th>desc. carga</th>
            <th>peso(Kg)</th>
            <th>distância(Km)</th>
            <th>prioridade</th>
            <th>Custo</th>
        </tr>
    </thead>
    `
    return cabTabela
}

function tbody(dados){
    let tabela = `<tbody>`
    dados.forEach(el =>{
        tabela += ` 
        <tr>
            <td>${el.codEntrega}</td>
            <td>${el.carga}</td>
            <td>${el.descCarga}</td>
            <td>${el.peso}</td>
            <td>${el.distancia}</td>
            <td>${el.prioridade}</td>
            <td>${el.custo}</td>
        </tr>
        `
    })
    tabela += `</tbody>`
    return tabela
}