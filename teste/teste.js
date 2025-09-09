document.addEventListener('DOMContentLoaded', () => {
    const formContato = document.getElementById('formContato');
    const contatoSection = document.querySelector('.contato');

    formContato.addEventListener('submit', (event) => {
        // Evita que a página recarregue ao enviar o formulário
        event.preventDefault();

        //  Cria a mensagem de sucesso
        const mensagemSucesso = document.createElement('div');
        mensagemSucesso.textContent = 'Mensagem enviada com sucesso!';
        mensagemSucesso.classList.add('mensagem-sucesso');

        //  Remove qualquer mensagem anterior para evitar duplicidade
        const mensagemExistente = document.querySelector('.mensagem-sucesso');
        if (mensagemExistente) {
            mensagemExistente.remove();
        }

        //  Adiciona a mensagem à seção de contato
        contatoSection.prepend(mensagemSucesso);

        //  Limpa os campos do formulário
        formContato.reset();

        //  Remove a mensagem automaticamente após 3 segundos
        setTimeout(() => {
            mensagemSucesso.remove();
        }, 3000); //  3 segundos
    });
});