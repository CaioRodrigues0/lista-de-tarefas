let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []
let filtroAtual = 'todas'

function validarLista(texto) {
    const tarefaVal = texto.trim()

    if (tarefaVal === '') {
        return { sucesso: false, erro: 'Campo vazio' }
    }

    return { sucesso: true, valor: tarefaVal }
}

function clicou() {
    const tarefaEl = document.getElementById('tarefa')
    const resEl = document.getElementById('res')

    const resultado = validarLista(tarefaEl.value)

    if (!resultado.sucesso) {
        resEl.innerText = resultado.erro
        return
    }

    tarefas.push({
        texto: resultado.valor,
        concluida: false
    })

    salvarTarefas()
    listarTarefas()

    resEl.innerText = 'Tarefa adicionada com sucesso!'
    tarefaEl.value = ''
}

function mudarFiltro(filtro) {
    filtroAtual = filtro
    listarTarefas()
}

function tarefasFiltradas() {
    if (filtroAtual === 'pendentes') {
        return tarefas.filter(t => !t.concluida)
    }

    if (filtroAtual === 'concluidas') {
        return tarefas.filter(t => t.concluida)
    }

    return tarefas
}

function listarTarefas() {
    const listaEl = document.getElementById('lista')
    listaEl.innerHTML = ''

    const lista = tarefasFiltradas()

    for (let i = 0; i < lista.length; i++) {
        const tarefa = lista[i]
        const li = document.createElement('li')

        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = tarefa.concluida

        checkbox.addEventListener('change', () => {
            tarefa.concluida = checkbox.checked
            salvarTarefas()
            listarTarefas()
        })

        const texto = document.createElement('span')
        texto.innerText = tarefa.texto

        if (tarefa.concluida) {
            texto.style.textDecoration = 'line-through'
        }

        const btnEditar = document.createElement('button')
        btnEditar.innerText = 'Editar'
        btnEditar.onclick = () => editarTarefa(tarefa)

        const btnRemover = document.createElement('button')
        btnRemover.innerText = 'Remover'
        btnRemover.onclick = () => removerTarefa(tarefa)

        li.appendChild(checkbox)
        li.appendChild(texto)
        li.appendChild(btnEditar)
        li.appendChild(btnRemover)

        listaEl.appendChild(li)
    }

    atualizarContador()
}

function editarTarefa(tarefa) {
    const novoTexto = prompt('Editar tarefa:', tarefa.texto)

    if (novoTexto && novoTexto.trim() !== '') {
        tarefa.texto = novoTexto.trim()
        salvarTarefas()
        listarTarefas()
    }
}

function removerTarefa(tarefa) {
    tarefas = tarefas.filter(t => t !== tarefa)
    salvarTarefas()
    listarTarefas()
}

function atualizarContador() {
    const total = tarefas.length
    const concluidas = tarefas.filter(t => t.concluida).length
    const pendentes = total - concluidas

    document.getElementById('contador').innerText =
        `Total: ${total} | Pendentes: ${pendentes} | Concluídas: ${concluidas}`
}

function salvarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

listarTarefas()
