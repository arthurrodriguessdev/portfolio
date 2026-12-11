import { createElement, adicionarFilho } from '../scripts/utils.js'

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/'

function criarCardTecnologia(tecnologia) {
    const details = createElement('details')
    details.classList.add('icone-mais-nome')

    const summary = createElement('summary')

    const icone = createElement('img')
    icone.src = `${DEVICON_BASE}${tecnologia.icone}`
    icone.alt = ''
    icone.loading = 'lazy'

    const nome = createElement('p')
    nome.classList.add('nome-tecnologia')
    nome.textContent = tecnologia.nome

    adicionarFilho(summary, icone)
    adicionarFilho(summary, nome)

    const overlay = createElement('div')
    overlay.classList.add('overlay-tecnologia')

    const titulo = createElement('h3')
    titulo.textContent = tecnologia.nome

    const descricao = createElement('p')
    descricao.textContent = tecnologia.descricao

    adicionarFilho(overlay, titulo)
    adicionarFilho(overlay, descricao)

    adicionarFilho(details, summary)
    adicionarFilho(details, overlay)

    return details
}

function criarCardCategoria(categoria) {
    const card = createElement('div')
    card.classList.add('card-tecnologias')
    card.id = categoria.id

    const cabecalho = createElement('div')
    cabecalho.classList.add('card-tecnologia-especifica')

    const titulo = createElement('h3')
    titulo.classList.add('titulo-card-tecnologias')
    titulo.textContent = categoria.titulo

    const subtitulo = createElement('p')
    subtitulo.classList.add('subtitulo-card-tecnologias')
    subtitulo.textContent = categoria.descricao

    adicionarFilho(cabecalho, titulo)
    adicionarFilho(cabecalho, subtitulo)

    const listaIcones = createElement('div')
    listaIcones.classList.add('card-icones-tecnologia')

    categoria.tecnologias.forEach(tecnologia => {
        adicionarFilho(listaIcones, criarCardTecnologia(tecnologia))
    })

    adicionarFilho(card, cabecalho)
    adicionarFilho(card, listaIcones)

    return card
}

async function getTecnologias() {
    const secaoTecnologias = document.getElementById('tecnologias')
    if(!secaoTecnologias) return

    try{
        const response = await fetch('../data/tecnologias.json')
        if(!response.ok) throw new Error(`HTTP ${response.status}`)

        const categorias = await response.json()
        categorias.forEach(categoria => {
            adicionarFilho(secaoTecnologias, criarCardCategoria(categoria))
        })
    } catch(error) {
        console.error('Erro ao carregar tecnologias:', error)
    }
}

document.addEventListener('DOMContentLoaded', ()=>{
    getTecnologias()
})