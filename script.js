// Banco de Dados das Perguntas 
    const quizData = [
        {
            question: "Qual dos seguintes elementos é tradicionalmente considerado um dos três fatores classicos na economia?",
            options: [
                "Inovação.",
                "Markinting.",
                "Tecnologia.",
                "Mão de obra (Trabalho)."
            ],
            correct: 3, // Letra D
            explanation: "O trabalho, ou Mão de Obra é um dos fatores clássicos, ao lado da Terra (recursos naturais) e do Capital (bens de capital e financeiros)"
        },
        {
            question: "No contexto da 'relação de convivência forçada' entre empresas e ativistas, qual é a principal contribuição que o texto atribui às empresas na busca por soluções para a COP30?",
            options: [
                "A urgência moral e a conexão com a realidade local..",
                "O financiamento de pesquisas acadêmicas independentes..",
                "O monitoramento legal e a vigilância sobre os ativistas..",
                "A capacidade de escala e inovação tecnológica.."
            ],
            correct: 3, // Letra D
            explanation: "O texto afirma que as empresas trazem a capacidade de escala e inovação, enquanto os ativistas trazem a urgência moral."
        },
        {
            question: "Qual estratégia digital é a mais eficaz para acabar com as fake news corporativas sobre mudanças climáticas?",
            options: [
                "Bloquear todas as contas corporativas que promovam produtos sustentáveis.",
                "Fazer campanhas usando somente argumentos emocionais e morais.",
                "Produzir conteúdos de alta qualidade e que tenham fontes verídicas e científicas.",
                "Não usar nenhum tipo de plataforma digital."
            ],
            correct: 2, // Letra C
            explanation: "Combater fake news é sempre melhor com informação verificada, acessível e clara, usando evidências científicas e dados confiáveis."
        },
        {
            question: "Como podemos aumentar o alcance de campanhas climáticas nas mídias digitais para milhares de pessoas?",
            options: [
                "Simplificar a linguagem e dialetos para que várias pessoas entendam.",
                "Traduzir todos os conteúdos para os seis idiomas oficiais da ONU.",
                "Investir em estratégias offline para contextos de baixa conectividade (SMS, impressos).",
                "Focar somente em plataformas que exigem internet de ponta."
            ],
            correct: 2, // Letra C
            explanation: "Para campanhas globais, é crucial adaptar o conteúdo para diferentes contextos tecnológicos, garantindo que a informação chegue a quem tem pouca conexão."
        },
        {
            question: "Qual tática é usada por Governos/Empresas para minar campanhas climáticas simulando um debate orgânico?",
            options: [
                "Simplesmente não comentar as postagens.",
                "Usar 'astroturfing' ou 'think tanks' para divulgar conteúdos céticos e desviar a atenção.",
                "Publicar relatórios de sustentabilidade extremamente longos.",
                "Fazer parceria com influenciadores contra políticas climáticas."
            ],
            correct: 1, // Letra B
            explanation: "Astroturfing e think tanks são ferramentas usadas para manipular a percepção pública, criando uma falsa sensação de controvérsia popular."
        },
        {
            question: "Qual fator converte engajamento (likes) em ação cívica real?",
            options: [
                "Focar apenas em dados climáticos globais.",
                "Contar com a divulgação de celebridades.",
                "Uma forte chamada à ação vinculada a uma petição ou política pública concreta e fácil de executar.",
                "Uso de gráficos esteticamente agradáveis."
            ],
            correct: 2, // Letra C
            explanation: "É crucial transformar cliques em ações tangíveis, fornecendo passos claros (como assinar uma petição relevante) que gerem impacto real."
        },
        {
            question: "Qual o principal contraste entre o ativismo digital e a mobilização eficaz?",
            options: [
                "O ativismo digital envolve ações de baixo esforço sem grande impacto, a mobilização eficaz liga o online ao offline/institucional.",
                "O ativismo digital só ocorre no Facebook, a mobilização no X.",
                "O ativismo digital usa hashtags, a mobilização não.",
                "O ativismo digital é comercial, a mobilização é altruísta."
            ],
            correct: 0, // Letra A
            explanation: "Ativismo de clique (slacktivism) exige pouco esforço. A mobilização eficaz usa a rede para organizar pressão real no mundo físico e político."
        },
        {
            question: "Qual característica do algoritmo das redes sociais tende a priorizar fake news climáticas?",
            options: [
                "A valorização de conteúdos que geram alto engajamento emocional e discussões.",
                "A desvalorização de conteúdos fora dos fusos horários ocidentais.",
                "A preferência por vídeos de alta resolução.",
                "A restrição de hashtags longas."
            ],
            correct: 0, // Letra A
            explanation: "Conteúdos polêmicos ou alarmistas (comuns em fake news) geram mais reações emocionais, o que o algoritmo interpreta como relevância, aumentando o alcance."
        },
        {
            question: "Como combater a percepção de que ativismo climático é 'coisa de gente louca'?",
            options: [
                "Produzindo memes sem dados.",
                "Usando dados confiáveis, histórias reais, combatendo fake news e envolvendo diferentes influenciadores.",
                "Evitando falar sobre mudanças climáticas.",
                "Criando polêmicas vazias."
            ],
            correct: 1, // Letra B
            explanation: "A tecnologia deve ser usada para informar com credibilidade, desconstruindo mitos e mostrando o ativismo como algo racional e necessário."
        },
        {
            question: "Qual é um dos maiores desafios enfrentados pelo ativismo digital em relação ao clima?",
            options: [
                "Excesso de apoio das empresas.",
                "Fake news ambientais e resistência de governos e empresas.",
                "Disponibilidade ilimitada de recursos naturais.",
                "Falta de acesso à internet no mundo inteiro."
            ],
            correct: 1, // Letra B
            explanation: "O desafio central é furar a bolha da desinformação financiada e a resistência política que tenta desacreditar a pauta ambiental."
        }
    ];

    const quizForm = document.getElementById('quiz-form');
    const resultContainer = document.getElementById('result-container');
    const submitBtn = document.getElementById('submit-btn');

    // Função para desenhar o Quiz
    function loadQuiz() {
        quizData.forEach((data, index) => {
            const questionBlock = document.createElement('div');
            questionBlock.classList.add('question-block');

            questionBlock.innerHTML = `
                <div class="q-number">${index + 1}</div>
                <div class="q-content">
                    <div class="q-text">${data.question}</div>
                    <div class="options">
                        ${data.options.map((option, i) => `
                            <label id="label-${index}-${i}">
                                <input type="radio" name="question${index}" value="${i}">
                                ${option}
                            </label>
                        `).join('')}
                    </div>
                    <div class="explanation" id="explanation-${index}">
                        <strong>Resolução:</strong><br>
                        ${data.explanation}
                    </div>
                </div>
            `;
            quizForm.appendChild(questionBlock);
        });
    }

    // Função para checar as respostas
    submitBtn.addEventListener('click', () => {
        let score = 0;
        let answeredCount = 0;

        // Verifica se o usuário respondeu pelo menos uma pergunta para evitar clique acidental
        // (Opcional, mas removi a trava para ser igual ao vídeo, mostra erro se não responder)

        quizData.forEach((data, index) => {
            const selectedOption = document.querySelector(`input[name="question${index}"]:checked`);
            
            // Limpa cores anteriores
            data.options.forEach((_, i) => {
                const lbl = document.getElementById(`label-${index}-${i}`);
                lbl.classList.remove('correct-answer', 'wrong-answer');
            });

            if (selectedOption) {
                answeredCount++;
                const answerIndex = parseInt(selectedOption.value);
                
                if (answerIndex === data.correct) {
                    score++;
                } else {
                    // Marca a errada de vermelho
                    selectedOption.parentElement.classList.add('wrong-answer');
                }
            }

            // Sempre mostra a correta (verde) e a explicação
            document.getElementById(`label-${index}-${data.correct}`).classList.add('correct-answer');
            document.getElementById(`explanation-${index}`).style.display = 'block';
        });

        // Mostra o resultado no topo
        const percentage = Math.round((score / quizData.length) * 100);
        resultContainer.innerHTML = `Você acertou <strong>${score}</strong> de ${quizData.length} perguntas (${percentage}%)`;
        resultContainer.style.display = 'block';
        
        // Se acertou mais da metade, fica verde, senão amarelo/vermelho
        if(percentage >= 50) {
            resultContainer.style.backgroundColor = "#dff0d8";
            resultContainer.style.color = "#3c763d";
            resultContainer.style.borderColor = "#d6e9c6";
        } else {
            resultContainer.style.backgroundColor = "#fcf8e3";
            resultContainer.style.color = "#8a6d3b";
            resultContainer.style.borderColor = "#faebcc";
        }

        // Rola a página para ver o resultado
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // Inicia o quiz
    loadQuiz();