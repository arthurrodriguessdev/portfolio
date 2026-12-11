async function getProjetos(){
    const response = await fetch('../data/projects_general.json')
    const data = await response.json()
    if(!data) return

    const divTodosProjetos = document.getElementById('todos-projetos')
    data.forEach(element => {
        const divCardProjeto = document.createElement('div')
        divCardProjeto.classList.add('card-projeto')

        const divOverlayProjeto = document.createElement('div')
        divOverlayProjeto.classList.add('overlay-projeto')
        

        const divLinksProjeto = document.createElement('div')
        divLinksProjeto.classList.add('links-projeto')

        divOverlayProjeto.appendChild(divLinksProjeto)
        divCardProjeto.appendChild(divOverlayProjeto)

        console.log(element.descricaoProjeto);
    });

    return data;
}

document.addEventListener("DOMContentLoaded", ()=>{
    getProjetos()
})