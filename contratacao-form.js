document.getElementById("contratacao-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const seuNumeroWhatsApp = "5581999999999"; // Número de destino (limpo, sem '+' ou '-')

    // 1. Coleta de dados do formulário
    const artistaSelecionado = document.getElementById("artista_selecionado").options[document.getElementById("artista_selecionado").selectedIndex].text; // Pega o texto visível
    const nomeEvento = document.getElementById("nome_evento_titulo").value;
    const local = document.getElementById("local").value;
    const responsavel = document.getElementById("responsavel").value;
    const email = document.getElementById("email").value;
    const dataEvento = document.getElementById("data-evento").value;
    const descricao = document.getElementById("descricao").value;
    const cargaHoraria = document.getElementById("carga_horaria").value;

    // 2. Coleta e validação de Horários
    let horarios = [];
    document.querySelectorAll("input[name='horario[]']:checked").forEach(function (checkbox) {
        horarios.push(checkbox.value);
    });
    const horariosStr = horarios.length > 0 ? horarios.join(', ') : 'Não Especificado';

    // Validação simples: se nenhum horário foi marcado, avisa o usuário (melhor prática)
    if (horarios.length === 0) {
        alert("Por favor, selecione pelo menos um horário de interesse para o show.");
        return; // Interrompe o envio
    }

    const tipoPessoa = document.querySelector("input[name='tipo_pessoa']:checked") ?
        document.querySelector("input[name='tipo_pessoa']:checked").value :
        'Não especificado';

    // 3. Limpeza do número de WhatsApp do contratante (para inclusão na mensagem)
    const whatsappContatoBruto = document.getElementById("whatsapp").value;
    const whatsappContatoLimpo = whatsappContatoBruto.replace(/\D/g, ''); // Remove todos os não-dígitos

    // 4. Criação da Mensagem
    const mensagem = `
*Nova Proposta de Contratação*

*Artista/Grupo Solicitado:* ${artistaSelecionado}
*Nome/Título do Evento:* ${nomeEvento}
*Local do Evento:* ${local}
*Data do Evento:* ${dataEvento}
*Carga Horária Estimada:* ${cargaHoraria}
*Horários de Interesse:* ${horariosStr}

*Tipo de Contratante:* ${tipoPessoa}
*Responsável:* ${responsavel}
*WhatsApp para Contato:* ${whatsappContatoBruto} (${whatsappContatoLimpo})
*Email para Contato:* ${email}

*Descrição Detalhada:*
${descricao}
`.trim();

    // 5. Geração e abertura do link
    const linkWhatsApp = `https://wa.me/${seuNumeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    window.open(linkWhatsApp, '_blank');
});