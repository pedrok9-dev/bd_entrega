let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e)=>{
    e.preventDefault()
    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/entrega/${id}`)
    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ` `
        resposta.innerHTML += `<p>Carga: ${dados.carga}</p>`
        resposta.innerHTML += `<p>desc. carga: ${dados.descCarga}</p>`
        resposta.innerHTML += `<p>peso: ${dados.peso}</p>`
        resposta.innerHTML += `<p>distancia: ${dados.distancia}</p>`
        resposta.innerHTML += `<p>prioridade: ${dados.prioridade}</p>`
        resposta.innerHTML += `<p>custo: ${dados.custo}</p>`
        document.querySelector('form').reset()
    })
    .catch((err)=>{
        console.error('erro ao consultar a entrega',err)
    })
})