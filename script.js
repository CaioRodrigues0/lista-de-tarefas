let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []
let filtroAtual = 'todas'

function salvarLocalStorage() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

function adicionarTarefa() {
  const input = document.getElementById('tarefa')
  const texto = input.value.trim()

  if (texto === '') return

  tarefas.push({
    texto,
    concluida: false,
    editando: false
  })

  input.value = ''
  salvarLocalStorage()
  renderizar()
}

function setFiltro(filtro) {
  filtroAtual = filtro
  renderizar()
}

function renderizar() {
  const lista = document.getElementById('lista')
  const contador = document.getElementById('contador')
  lista.innerHTML = ''

  let tarefasFiltradas = tarefas.filter(t => {
    if (filtroAtual === 'pendentes') return !t.concluida
    if (filtroAtual === 'concluidas') return t.concluida
    return true
  })

  tarefasFiltradas.sort((a, b) => a.concluida - b.concluida)

  contador.innerText = `Total: ${tarefas.length} | Pendentes: ${tarefas.filter(t => !t.concluida).length}`

  for (let i = 0; i < tarefasFiltradas.length; i++) {
    const tarefa = tarefasFiltradas[i]
    const li = document.createElement('li')
    if (tarefa.concluida) li.classList.add('concluida')

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = tarefa.concluida
    checkbox.onchange = () => {
      tarefa.concluida = checkbox.checked
      salvarLocalStorage()
      renderizar()
    }

    li.appendChild(checkbox)

    if (tarefa.editando) {
      const inputEdit = document.createElement('input')
      inputEdit.value = tarefa.texto
      inputEdit.className = 'editar-input'

      inputEdit.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          tarefa.texto = inputEdit.value.trim()
          tarefa.editando = false
          salvarLocalStorage()
          renderizar()
        }
      })

      li.appendChild(inputEdit)
    } else {
      const span = document.createElement('span')
      span.innerText = tarefa.texto
      li.appendChild(span)
    }

    const btnEditar = document.createElement('button')
    btnEditar.innerText = 'Editar'
    btnEditar.onclick = () => {
      tarefa.editando = true
      renderizar()
    }

    const btnRemover = document.createElement('button')
    btnRemover.innerText = 'X'
    btnRemover.onclick = () => {
      tarefas = tarefas.filter(t => t !== tarefa)
      salvarLocalStorage()
      renderizar()
    }

    li.appendChild(btnEditar)
    li.appendChild(btnRemover)
    lista.appendChild(li)
  }
}

renderizar()

const inputTarefa = document.getElementById('tarefa')

inputTarefa.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    adicionarTarefa()
  }
})
