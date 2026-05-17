const form = document.getElementById('barber-form');
        const formContainer = document.getElementById('form-container');
        const successContainer = document.getElementById('success-container');
        const errorMessage = document.getElementById('error-message');
        const clientInfoFields = document.getElementById('client-info-fields');
        const checkboxes = document.querySelectorAll('input[name="service"]');
        const appointmentSummary = document.getElementById('appointment-summary');

        // Escuta os cliques em cada card de serviço
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                // Alterna cor de destaque do card ativo
                if (this.checked) {
                    this.parentElement.classList.add('selected');
                } else {
                    this.parentElement.classList.remove('selected');
                }

                // Verifica se tem pelo menos uma caixinha marcada ativa
                const anyChecked = document.querySelectorAll('input[name="service"]:checked').length > 0;
                
                if (anyChecked) {
                    clientInfoFields.classList.add('show'); // Abre a aba de dados
                    errorMessage.style.display = 'none'; // Limpa erros de seleção vazia
                } else {
                    clientInfoFields.classList.remove('show'); // Fecha a aba se desmarcar tudo
                }
            });
        });

        // Validação Inteligente ao submeter
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            // 1. Validação Primária: Checar se escolheu serviço
            const checkedBoxes = document.querySelectorAll('input[name="service"]:checked');
            if (checkedBoxes.length === 0) {
                errorMessage.textContent = 'Por favor, selecione pelo menos um serviço antes de confirmar.';
                errorMessage.style.display = 'block';
                return;
            }

            // Captura das variáveis de entrada
            const name = document.getElementById('client-name').value.trim();
            const date = document.getElementById('appointment-date').value;
            const time = document.getElementById('appointment-time').value;
            const phone = document.getElementById('client-phone').value.trim();

            // 2. Validação Secundária: Verificar dados pessoais em branco
            if (!name || !date || !time || !phone) {
                errorMessage.textContent = 'Atenção! Você precisa preencher Nome, Data, Horário e Telefone para concluir.';
                errorMessage.style.display = 'block';
                return;
            }

            // Agrupa os serviços em formato legível de texto
            let servicosEscolhidos = [];
            checkedBoxes.forEach(box => servicosEscolhidos.push(box.value));

            // Ajusta formatação da data do padrão HTML (AAAA-MM-DD) para o nacional (DD/MM/AAAA)
            const dataFormatada = date.split('-').reverse().join('/');

            // Alimenta a caixa que o Cabeleireiro vai receber de dados
            appointmentSummary.innerHTML = `
                <p><span class="summary-label">Nome do Cliente:</span> ${name}</p>
                <p><span class="summary-label">Telefone de Contato:</span> ${phone}</p>
                <p><span class="summary-label">Serviço(s) Marcado(s):</span> ${servicosEscolhidos.join(', ')}</p>
                <p><span class="summary-label">Data e Hora:</span> ${dataFormatada} às ${time}h</p>
            `;

            // Transiciona as telas ocultando os inputs e mostrando o sucesso limpo
            formContainer.style.display = 'none';
            successContainer.style.display = 'block';
        });