import {  createElement, adicionarFilho } from '../scripts/utils.js'

async function getProjetos(){
    const response = await fetch('../data/projects_general.json')
    const data = await response.json()
    if(!data) return

    const divTodosProjetos = document.getElementById('todos-projetos')
    data.forEach(projeto => {
        const divCardProjeto = createElement('div')
        divCardProjeto.classList.add('card-projeto')

        const imagemProjeto = createElement('img')
        imagemProjeto.src = projeto.imagemCapa

        adicionarFilho(divCardProjeto, imagemProjeto)

        const divOverlayProjeto = createElement('div')
        divOverlayProjeto.classList.add('overlay-projeto')

        const tituloProjeto = createElement('h3')
        tituloProjeto.textContent = projeto.nomeProjeto

        const descricaoProjeto = createElement('p')
        descricaoProjeto.textContent = projeto.descricaoProjeto

        adicionarFilho(divOverlayProjeto, tituloProjeto)
        adicionarFilho(divOverlayProjeto, descricaoProjeto)

        const divLinksProjeto = createElement('div')
        divLinksProjeto.classList.add('links-projeto')

        adicionarFilho(divOverlayProjeto, divLinksProjeto)
        adicionarFilho(divCardProjeto, divOverlayProjeto)

        adicionarFilho(divTodosProjetos, divCardProjeto)
    });

    return data;
}

document.addEventListener("DOMContentLoaded", ()=>{
    getProjetos()
})