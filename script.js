/**
 * Constantes e Dados do Site (Extraídos do Schema JSON)
 */
const CONFIG = {
    // Endpoints e IDs
    FORM_ENDPOINT: "https://formspree.io/f/meoyvdod",
    WHATSAPP_NUMBER: "5514996789947",
    INSTAGRAM_HANDLE: "gabriel.araujo_psi", 
    
    // URLs de Imagem
    HERO_IMAGE_URL: "https://i.imgur.com/iOSOAfH.png",
    PROFILE_IMAGE_URL: "https://i.imgur.com/iOSOAfH.png", // Sincronizado com a HERO_IMAGE_URL
    
    // Conteúdo das Seções (Extraído do JSON)
    IDENTIFICACAO: {
        title: "O descompasso entre seu sucesso profissional e sua vida íntima",
        items: [
            { icon: "activity", title: "Instabilidade", desc: "Dificuldade em manter ereção mesmo quando há desejo. O corpo e a mente perdem sincronização no momento decisivo." },
            { icon: "brain", title: "Ansiedade de Performance", desc: "A mente fica em modo 'alerta' e interrompe o fluxo. Pensamentos antecipatórios e autocrítica impedem a presença." },
            { icon: "clock", title: "Precipitação", desc: "Falha de controle ejaculatório que gera frustração e evitação." },
            { icon: "shield-alert", title: "Fuga", desc: "Uso de pornografia como substituto à intimidade, reforçando padrões disfuncionais." },
            { icon: "message-square-off", title: "Silêncio", desc: "Vergonha e medo do julgamento que impedem pedir ajuda." }
        ]
    },
    PROTOCOLO: {
        title: "Um protocolo estruturado — não apenas conversa solta.",
        columns: [
            { title: "Mapeamento Funcional", bullets: ["Entrevista dirigida", "Questionários objetivos", "Definição de metas"] },
            { title: "Regulação Psicoemocional", bullets: ["Técnicas de redução de ativação", "Exercícios de atenção corporal", "Intervenções CBT"] },
            { title: "Consolidação da Performance", bullets: ["Exposição progressiva", "Sensate focus adaptado", "Treinos de comunicação"] }
        ]
    },
    FAQ: [
        { q: "Preciso fazer terapia por anos?", a: "Depende... muitos relatam mudanças já nas primeiras semanas." },
        { q: "Funciona online?", a: "Sim; atendimento online é eficaz e sigiloso." },
        { q: "Sou um homem LGBTQIAPN+, o tratamento é para mim?", a: "Absolutamente sim. O foco da terapia é a performance e a saúde íntima, baseada em protocolos clínicos. A abordagem é integrativa e acolhe todas as orientações sexuais e identidades de gênero masculinas, tratando a função, a ansiedade e a segurança emocional sem distinção." },
        { q: "Aceita convênio?", a: "Não trabalho com convênios. Forneço recibo e nota fiscal para solicitação de reembolso junto à operadora, conforme regras do seu plano." },
        { q: "Qual o valor das consultas?", a: "Entre em contato comigo pelo WhatsApp e receberá imediatamente informações sobre os valores, agenda e detalhes completos sobre como funcionam as consultas de terapia sexual." }
    ]
};

/**
 * UTILS - Funções Auxiliares
 */

// Cria um elemento de ícone Lucide
function createIcon(name, classes = 'icon') {
    return `<i data-lucide="${name}" class="${classes}"></i>`;
}

// Garante que o scroll seja suave em todos os links internos
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Evita o scroll suave se for um link de FAQ ou CTA#form
            if (this.closest('.faq-item') || this.href.endsWith('#form')) {
                return; 
            }
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

/**
 * 1. LÓGICA DE NAVEGAÇÃO E SCROLL
 */
function handleNavigation() {
    const header = document.getElementById('nav');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link, .mobile-cta');

    // Comportamento do Header (Fixação e Mudança de Estilo no Scroll)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Toggle do Menu Mobile
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        document.getElementById('menu-icon-open').classList.toggle('hidden');
        document.getElementById('menu-icon-close').classList.toggle('hidden');
    });

    // Fechar Menu Mobile ao Clicar em um Link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                document.getElementById('menu-icon-open').classList.remove('hidden');
                document.getElementById('menu-icon-close').classList.add('hidden');
            }
        });
    });
}


/**
 * 2. CARREGAMENTO DE CONTEÚDO DINÂMICO
 */
function renderContent() {
    // 2.1. Renderizar Imagens (Hero e About)
    document.getElementById('hero-image').innerHTML = `<img src="${CONFIG.HERO_IMAGE_URL}" alt="Gabriel Araújo, Psicólogo Clínico">`;
    document.getElementById('about-image').innerHTML = `<img src="${CONFIG.PROFILE_IMAGE_URL}" alt="Gabriel Araújo, Psicólogo Clínico">`;

    // 2.2. Renderizar Links de Contato
    const whatsappLink = `https://api.whatsapp.com/send?phone=${CONFIG.WHATSAPP_NUMBER}&text=${encodeURIComponent("Olá, Gabriel! Gostaria de agendar minha avaliação inicial após visitar seu site.")}`;
    
    document.getElementById('floating-whatsapp').href = whatsappLink;
    document.getElementById('whatsapp-link-contact').href = whatsappLink;
    document.getElementById('instagram-link-contact').href = `https://instagram.com/${CONFIG.INSTAGRAM_HANDLE}`;

    // 2.3. Renderizar Seção Identificação (Cards)
    const identificacaoGrid = document.getElementById('identificacao-grid');
    identificacaoGrid.innerHTML = CONFIG.IDENTIFICACAO.items.map(item => `
        <div class="card-item">
            <div class="card-icon">${createIcon(item.icon, 'icon-accent')}</div>
            <h3 class="card-title">${item.title}</h3>
            <p class="muted-text text-sm">${item.desc}</p>
        </div>
    `).join('');

    // 2.4. Renderizar Seção Protocolo (Colunas)
    const protocoloGrid = document.getElementById('protocolo-grid');
    protocoloGrid.innerHTML = CONFIG.PROTOCOLO.columns.map((column, index) => `
        <div class="protocol-step">
            <div class="step-number">${index + 1 < 10 ? '0' : ''}${index + 1}</div>
            <h3 class="step-title">${column.title}</h3>
            <ul class="step-bullets">
                ${column.bullets.map(bullet => `
                    <li>${createIcon('check-circle-2')}<span>${bullet}</span></li>
                `).join('')}
            </ul>
        </div>
    `).join('');

    // 2.5. Renderizar Seção FAQ (Acordeão)
    const faqAccordion = document.getElementById('faq-accordion');
    faqAccordion.innerHTML = CONFIG.FAQ.map((item, index) => `
        <div class="faq-item">
            <button class="faq-question ${index === 0 ? 'active' : ''}" data-index="${index}">
                <span>${item.q}</span>
                ${createIcon(index === 0 ? 'chevron-up' : 'chevron-down')}
            </button>
            <div class="faq-answer" style="max-height: ${index === 0 ? '100px' : '0'}; padding: ${index === 0 ? '0 1.5rem 1.5rem' : '0 1.5rem'}">
                <p>${item.a}</p>
            </div>
        </div>
    `).join('');

    // Re-cria os ícones Lucide injetados dinamicamente
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

/**
 * 3. LÓGICA DO ACORDEÃO (FAQ)
 */
function setupAccordion() {
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');
            const isActive = this.classList.contains('active');

            // Fechar todos
            document.querySelectorAll('.faq-question').forEach(btn => {
                const ans = btn.nextElementSibling;
                const ico = btn.querySelector('i');
                btn.classList.remove('active');
                ico.setAttribute('data-lucide', 'chevron-down');
                ans.style.maxHeight = 0;
                ans.style.padding = '0 1.5rem';
            });
            
            // Abrir/Fechar o atual
            if (!isActive) {
                this.classList.add('active');
                icon.setAttribute('data-lucide', 'chevron-up');
                // Calcula a altura do conteúdo para transição suave
                const contentHeight = answer.querySelector('p').offsetHeight;
                answer.style.maxHeight = `${contentHeight + 30}px`; // + padding
                answer.style.padding = '0 1.5rem 1.5rem';
            }

            // Re-renderiza os ícones Lucide para animação
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    });
}

/**
 * 4. LÓGICA DO FORMULÁRIO (Formspree)
 */
function setupFormSubmission() {
    const form = document.getElementById('contact-form');
    const feedbackDiv = document.getElementById('form-feedback');
    const submitButton = document.getElementById('submit-button');
    const originalButtonText = submitButton.innerHTML;

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        feedbackDiv.classList.add('hidden');
        submitButton.disabled = true;
        submitButton.innerHTML = `<i data-lucide="loader-2" class="icon spin"></i> Enviando...`;
        
        // Re-renderiza o ícone de loading
        if (typeof lucide !== 'undefined') { lucide.createIcons(); }

        const data = new FormData(e.target);
        
        try {
            const response = await fetch(e.target.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                feedbackDiv.className = 'form-feedback success';
                feedbackDiv.innerHTML = 'Solicitação enviada com sucesso! Em breve entraremos em contato.';
                form.reset();
            } else {
                feedbackDiv.className = 'form-feedback error';
                feedbackDiv.innerHTML = 'Erro ao enviar. Por favor, tente novamente ou use o WhatsApp.';
            }
        } catch (error) {
            feedbackDiv.className = 'form-feedback error';
            feedbackDiv.innerHTML = 'Erro de conexão. Por favor, tente novamente mais tarde.';
            console.error('Erro de envio:', error);
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
            feedbackDiv.classList.remove('hidden');
            if (typeof lucide !== 'undefined') { lucide.createIcons(); }
        }
    });
}

/**
 * INICIALIZAÇÃO DO SITE
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Renderiza o conteúdo (popula as seções com dados)
    renderContent();
    
    // 2. Configura a navegação e o menu mobile
    handleNavigation();

    // 3. Configura o scroll suave para links internos
    setupSmoothScroll();
    
    // 4. Configura a lógica do acordeão FAQ
    setupAccordion();
    
    // 5. Configura a lógica do formulário
    setupFormSubmission();
});

// Adiciona o estilo de animação de giro para o ícone de loading
const style = document.createElement('style');
style.innerHTML = `
    .spin {
        animation: spin 1s linear infinite;
    }
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);