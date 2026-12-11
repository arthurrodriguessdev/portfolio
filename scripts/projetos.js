import { createElement, adicionarFilho } from '../scripts/utils.js'

async function getProjetos() {
    const divTodosProjetos = document.getElementById('todos-projetos')
    if(!divTodosProjetos) return

    try{
        const response = await fetch('../data/projects_general.json')
        if(!response.ok) throw new Error(`HTTP ${response.status}`)

        const data = await response.json()
        data.forEach(projeto => {
            const divCardProjeto = createElement('div')
            divCardProjeto.classList.add('card-projeto')

            const imagemProjeto = createElement('img')
            imagemProjeto.src = projeto.imagemCapa
            imagemProjeto.alt = `Capa do projeto ${projeto.nomeProjeto}`
            imagemProjeto.loading = 'lazy'
            imagemProjeto.decoding = 'async'

            const conteudoProjeto = createElement('div')
            conteudoProjeto.classList.add('conteudo-projeto')

            const tituloProjeto = createElement('h3')
            tituloProjeto.textContent = projeto.nomeProjeto

            const descricaoProjeto = createElement('p')
            descricaoProjeto.textContent = projeto.descricaoProjeto

            adicionarFilho(conteudoProjeto, tituloProjeto)
            adicionarFilho(conteudoProjeto, descricaoProjeto)

            if (projeto.repositorio) {
                const divLinksProjeto = createElement('div')
                divLinksProjeto.classList.add('links-projeto')

                const linkRepositorio = createElement('a')
                linkRepositorio.href = projeto.repositorio
                linkRepositorio.target = '_blank'
                linkRepositorio.textContent = 'Ver repositório'

                adicionarFilho(divLinksProjeto, linkRepositorio)
                adicionarFilho(conteudoProjeto, divLinksProjeto)
            }

            adicionarFilho(divCardProjeto, imagemProjeto)
            adicionarFilho(divCardProjeto, conteudoProjeto)
            adicionarFilho(divTodosProjetos, divCardProjeto)
        })

    } catch(error){
        console.error('Erro ao carregar projetos:', error)
    }
}

document.addEventListener('DOMContentLoaded', () => {
    getProjetos()
    initializeCursorEffect()
})