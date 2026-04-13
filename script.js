/**
 * Lista de projetos para renderização dinâmica
 */
const projetos = [
    {
        titulo: "FarmaViva",
        descricao: "Solução tecnológica voltada para a área farmacêutica, facilitando o acesso à informação e melhorando a organização de serviços relacionados à saúde.",
        link: "https://github.com/josielsilva10/FarmaViva"
    },
    {
        titulo: "Sistema de Gestão de Tarefas",
        descricao: "Uma aplicação web intuitiva para organizar suas atividades diárias, com armazenamento local no navegador.",
        link: "https://github.com/",
        emDesenvolvimento: true
    },
    {
        titulo: "Calculadora de IMC",
        descricao: "Calculadora de Índice de Massa Corporal - Ferramenta para calcular e avaliar seu índice de massa corporal.",
        link: "https://github.com/josielsilva10/calculadoraIMC"
    }
];

/**
 * Função para criar e adicionar os cards de projeto ao HTML
 */
function renderizarProjetos() {
    const listaProjetos = document.getElementById('lista-projetos');
    
    // Limpa o container antes de renderizar (boa prática)
    listaProjetos.innerHTML = '';
    
    projetos.forEach(projeto => {
        // Criação do elemento card
        const card = document.createElement('div');
        card.className = 'card-projeto';
        
        // Estrutura interna do card usando template strings
        card.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <a href="${projeto.link}" class="glow-on-hover" target="_blank" rel="noopener noreferrer">Ver no GitHub</a>
        `;
        
        // Se o projeto está em desenvolvimento, adiciona comportamento customizado
        if (projeto.emDesenvolvimento) {
            const link = card.querySelector('a');
            link.removeAttribute('target');
            link.removeAttribute('rel');
            link.href = '#';
            link.addEventListener('click', (e) => {
                e.preventDefault();
                alert('🚀 Projeto em desenvolvimento. Em breve disponível!');
            });
        }
        
        // Adiciona o card à lista
        listaProjetos.appendChild(card);
    });
}

// Inicializa a renderização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfólio carregado. Iniciando renderização dos projetos...");
    renderizarProjetos();
});
