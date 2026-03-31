const main = document.getElementById("mainPrincipal")
const btnListar = document.getElementById("btnListar")
const btnAdicionar = document.getElementById("btnAdicionar")
const inputNome = document.getElementById("inputNome") 
const inputIdade = document.getElementById("inputIdade")

let usuarios = [
    {
        nome: "Gabriel",
        idade: 22,
        id: 7
    },
    {
        nome: "Marck",
        idade: 20,
        id: 1
    },
    {
        nome: "Suelem",
        idade: 40,
        id: 2
    },
    {
        nome: "Matheus",
        idade: 15,
        id: 13
    }
]

function gerarId() {
    if(usuarios.length === 0) return 1
    
    let maiorId = usuarios[0].id
    
    usuarios.forEach((usuario) => {
        if (usuario.id > maiorId) {
            maiorId = usuario.id
        }
    })
    
    return maiorId + 1
}

function gerarUsuario() {
    const nomeUsuario = inputNome.value.trim()
    const idadeUsuario = Number(inputIdade.value)
    
    if(nomeUsuario === "" || isNaN(idadeUsuario) || idadeUsuario <= 0) {
        alert("Preecha os dados corretamente")
        return null
    }
    
    return {
        nome: nomeUsuario,
        idade: idadeUsuario,
        id: gerarId()
    }
}

function editarUsuario(div, idUsuario) {
    const nomeNovo = div.querySelector(".nomeNovo").value.trim()
    const idadeNovo = Number(div.querySelector(".idadeNovo").value)

    if(nomeNovo === "" || idadeNovo <= 0 || isNaN(idadeNovo)) {
        alert("Preencha os dados corretamente")
        return null
    }

    const indice = usuarios.findIndex(usuario => usuario.id == idUsuario)

    if(indice === -1) return

    console.log(indice)

    usuarios[indice].nome = nomeNovo
    usuarios[indice].idade = idadeNovo

    listarUsuarios()
}

function criarElementosEditar(div, id) {
    const inputIdadeNovo = document.createElement("input")
    const inputNomeNovo = document.createElement("input")
    const btnSalvar = document.createElement("button")

    inputIdadeNovo.className = "idadeNovo"
    inputNomeNovo.className = "nomeNovo"
    btnSalvar.className = "btnSalvar"

    btnSalvar.type = "button"
    inputIdadeNovo.type = "number"

    btnSalvar.textContent = "Salvar"

    inputNomeNovo.value = div.querySelector(".nome").textContent.replace("Nome: ", "")
    inputIdadeNovo.value = div.querySelector(".idade").textContent.replace("Idade: ", "")

    btnSalvar.addEventListener("click", function() {
        editarUsuario(div, id)
    })

    div.appendChild(inputNomeNovo)
    div.appendChild(inputIdadeNovo)
    div.appendChild(btnSalvar)
}

function criarElementos(usuario) {
    const div = document.createElement("div")
    const nome = document.createElement("p")
    const idade = document.createElement("p")
    const id = document.createElement("p")
    
    nome.className = "nome"
    idade.className = "idade"
    id.className = "id"

    const btnExcluir = document.createElement("button")
    const btnEditar = document.createElement("button")

    btnExcluir.textContent = 'Excluir'
    btnEditar.textContent = 'Editar'

    btnExcluir.addEventListener("click", function() {
        excluirUsuario(usuario.id)
    })

    btnEditar.addEventListener("click", function() {
        if(document.querySelector(".btnSalvar")) return
        criarElementosEditar(div, usuario.id)
    })

    div.appendChild(nome)
    div.appendChild(idade)
    div.appendChild(id)
    div.appendChild(btnEditar) 
    div.appendChild(btnExcluir)
    
    nome.textContent = `Nome: ${usuario.nome}`
    idade.textContent = `Idade: ${usuario.idade}`
    id.textContent = `Id: ${usuario.id}`
    
    return div
}

function listarUsuarios() {
    main.innerHTML = ''
    
    usuarios.forEach((usuario) => {
        const elemento = criarElementos(usuario)
        main.appendChild(elemento)
    })
}

function adicionarUsuario() {
    const usuario = gerarUsuario()
    
    if(usuario === null) return

    usuarios.push(usuario)
    listarUsuarios()
    
    inputNome.value = ''
    inputIdade.value = ''
}

function excluirUsuario(id) {
    usuarios = usuarios.filter(user => user.id !== id)
    console.log("usuario excluido")
    listarUsuarios()
}

btnListar.addEventListener("click", listarUsuarios)
btnAdicionar.addEventListener("click", adicionarUsuario)
