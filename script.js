document.addEventListener('DOMContentLoaded', () => {
    // 1. Variáveis do Modal
    const modal = document.getElementById("projectModal");
    const closeBtn = document.getElementsByClassName("close-button")[0];
    const projectButtons = document.querySelectorAll(".project-card .open-modal");
    
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const modalImage = document.getElementById("modal-image");
    const modalLink = document.getElementById("modal-link");


    // 2. ABRIR MODAL: Adiciona listener a todos os botões "Ver projeto"
    projectButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Encontra o card do projeto pai
            const card = event.target.closest('.project-card');
            
            // Pega os dados do projeto a partir dos data-attributes
            const title = card.getAttribute('data-title');
            const description = card.getAttribute('data-description');
            const imageSrc = card.getAttribute('data-image');
            const projectLink = card.getAttribute('data-link');

            // Preenche o conteúdo do modal
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modalImage.src = imageSrc;
            modalLink.href = projectLink;
            
            // Torna o link do botão invisível se não houver link
            if (projectLink && projectLink.startsWith('[LINK')) {
                modalLink.style.display = 'none'; // Esconde o botão se for o placeholder
            } else {
                modalLink.style.display = 'inline-block';
            }

            // Exibe o modal
            modal.style.display = "block";
        });
    });

    // 3. FECHAR MODAL: No clique do 'X'
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }

    // 4. FECHAR MODAL: No clique fora do modal
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});