export function createElement(tag){
    return document.createElement(tag)
}

export function adicionarFilho(elementoPai, elementoFilho){
    elementoPai.appendChild(elementoFilho)
}