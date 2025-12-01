// Animações de Scroll
document.addEventListener('DOMContentLoaded', function() {
    
    // Intersection Observer para animações ao rolar
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar todos os elementos com classe fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Observar cards de técnicas
    const techniqueCards = document.querySelectorAll('.technique-card');
    techniqueCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        card.style.transitionDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
        observer.observe(card);
    });

    // Observar cards de reserva
    const bookingCards = document.querySelectorAll('.booking-card');
    bookingCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        card.style.transitionDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
        observer.observe(card);
    });

    // Observar cards de galeria
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('fade-in');
        observer.observe(item);
    });

    // Observar cards de Why Trust
    const whyTrustCards = document.querySelectorAll('.why-trust-card');
    whyTrustCards.forEach((card, index) => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.style.transitionDelay = `${index * 0.15}s`;
        card.classList.add('visible');
        observer.observe(card);
    });

    // Observar logos de certificações
    const certificationLogos = document.querySelectorAll('.certification-logo');
    certificationLogos.forEach((logo, index) => {
        logo.style.opacity = '0';
        logo.style.transform = 'translateY(30px) scale(0.9)';
        logo.style.transition = 'all 0.8s ease';
        logo.style.transitionDelay = `${index * 0.12}s`;
        logo.classList.add('fade-in');
        observer.observe(logo);
    });

    // Smooth scroll para links de navegação
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Efeito parallax suave no hero (desabilitado para manter fidelidade ao design)
    // window.addEventListener('scroll', function() {
    //     const scrolled = window.pageYOffset;
    //     const hero = document.querySelector('.hero');
    //     
    //     if (hero) {
    //         hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    //     }
    // });

    // Animação de contador para números (pode ser usado futuramente)
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    // Efeito de hover nos cards
    const cards = document.querySelectorAll('.feature-card, .technique-card, .advantage-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

    // Header fixo com mudança de estilo ao rolar
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 4px 20px rgba(255, 20, 147, 0.3)';
        } else {
            header.style.padding = '15px 0';
            header.style.boxShadow = '0 2px 10px rgba(255, 20, 147, 0.2)';
        }
        
        lastScroll = currentScroll;
    });

    // Animação de carregamento
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
            
            // Garantir visibilidade da seção why-trust
            const whyTrustSection = document.querySelector('.why-trust');
            if (whyTrustSection) {
                whyTrustSection.style.display = 'block';
                whyTrustSection.style.visibility = 'visible';
                whyTrustSection.style.opacity = '1';
                
                const whyTrustCards = whyTrustSection.querySelectorAll('.why-trust-card');
                whyTrustCards.forEach(card => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                    card.classList.add('visible');
                });
            }
        }, 100);
    });

});

// ========================================
// PREPARAÇÃO PARA INTEGRAÇÃO COM API
// ========================================

/**
 * Estrutura preparada para integração futura com API de agendamento
 * Este código será expandido em outro arquivo conforme solicitado
 */

// Objeto global para gerenciar dados da API
const AppointmentManager = {
    apiEndpoint: '', // Será configurado posteriormente
    
    /**
     * Função placeholder para buscar horários disponíveis
     * @param {Date} date - Data selecionada
     * @returns {Promise} - Promise com horários disponíveis
     */
    async fetchAvailableTimes(date) {
        // Implementação futura
        console.log('Buscando horários para:', date);
        return [];
    },
    
    /**
     * Função placeholder para criar agendamento
     * @param {Object} appointmentData - Dados do agendamento
     * @returns {Promise} - Promise com resultado do agendamento
     */
    async createAppointment(appointmentData) {
        // Implementação futura
        console.log('Criando agendamento:', appointmentData);
        return {};
    },
    
    /**
     * Função placeholder para validar dados do formulário
     * @param {Object} formData - Dados do formulário
     * @returns {Boolean} - Se os dados são válidos
     */
    validateFormData(formData) {
        // Implementação futura
        return true;
    }
};

// Event listeners para formulários de contato/agendamento
// (Será implementado quando o formulário for adicionado)
document.addEventListener('DOMContentLoaded', function() {
    // Código para inicializar formulários de agendamento
    // Será expandido conforme necessário
});

// Funções auxiliares para formatação de dados
const Utils = {
    /**
     * Formata data para padrão brasileiro
     * @param {Date} date - Data a ser formatada
     * @returns {String} - Data formatada
     */
    formatDate(date) {
        return new Intl.DateTimeFormat('pt-BR').format(date);
    },
    
    /**
     * Formata telefone para padrão brasileiro
     * @param {String} phone - Telefone a ser formatado
     * @returns {String} - Telefone formatado
     */
    formatPhone(phone) {
        return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    },
    
    /**
     * Valida email
     * @param {String} email - Email a ser validado
     * @returns {Boolean} - Se o email é válido
     */
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
};

// MODAL DE AGENDAMENTO - VERSÃO SIMPLES E FUNCIONAL
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Inicializando modal de agendamento...');
    
    // Função para abrir o modal
    function abrirModal(tecnica, preco) {
        console.log('Abrindo modal para:', tecnica, preco);
        const modal = document.getElementById('bookingModal');
        if (modal) {
            // Atualizar informações no modal
            const nomeEl = document.querySelector('.technique-name');
            const precoEl = document.querySelector('.technique-price');
            
            if (nomeEl) nomeEl.textContent = tecnica;
            if (precoEl) precoEl.innerHTML = `R$ ${preco}<br><small>(1h 30min)</small>`;
            
            // Mostrar modal
            modal.classList.add('active');
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            console.log('✅ Modal aberto com sucesso!');
        } else {
            console.error('❌ Modal não encontrado!');
        }
    }
    
    // Função para fechar o modal
    function fecharModal() {
        console.log('Fechando modal...');
        const modal = document.getElementById('bookingModal');
        if (modal) {
            modal.classList.remove('active');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            console.log('✅ Modal fechado!');
        }
    }
    
    // Adicionar eventos aos botões de reserva
    const botoesReserva = document.querySelectorAll('.btn-reservar');
    console.log('Botões encontrados:', botoesReserva.length);
    
    botoesReserva.forEach((botao, index) => {
        console.log(`Configurando botão ${index + 1}`);
        
        // Remover listeners antigos e adicionar novo
        botao.onclick = function(e) {
            e.preventDefault();
            console.log(`🎯 Clicou no botão ${index + 1}`);
            
            const tecnica = this.getAttribute('data-technique') || 'Técnica';
            const elementoPreco = this.parentElement.querySelector('.price');
            const preco = elementoPreco ? elementoPreco.textContent : '0.00';
            
            console.log('Dados capturados:', { tecnica, preco });
            abrirModal(tecnica, preco);
            
            return false;
        };
    });
    
    // Configurar botões de fechar
    const botaoFechar = document.querySelector('.booking-modal-close');
    const overlay = document.querySelector('.booking-modal-overlay');
    
    if (botaoFechar) {
        botaoFechar.onclick = fecharModal;
        console.log('✅ Botão fechar configurado');
    }
    
    if (overlay) {
        overlay.onclick = fecharModal;
        console.log('✅ Overlay configurado');
    }
    
    // Fechar com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            fecharModal();
        }
    });
    
    console.log('✅ Modal configurado com sucesso!');
});
    
    let selectedTechnique = '';
    let selectedPrice = '';
    let selectedDate = '';
    let selectedTime = '';
    
    // Abrir modal ao clicar em RESERVAR
    btnReservar.forEach((btn, index) => {
        console.log(`Adicionando listener ao botão ${index + 1}:`, btn);
        
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🔘 Botão RESERVAR clicado!');
            
            try {
                selectedTechnique = this.getAttribute('data-technique');
                const priceElement = this.parentElement.querySelector('.price');
                selectedPrice = priceElement ? priceElement.textContent : '0.00';
                
                console.log('Dados capturados:', { selectedTechnique, selectedPrice });
                
                // Atualizar informações no modal
                const techniqueNameEl = document.querySelector('.technique-name');
                const techniquePriceEl = document.querySelector('.technique-price');
                
                if (techniqueNameEl) {
                    techniqueNameEl.textContent = selectedTechnique;
                } else {
                    console.warn('Elemento .technique-name não encontrado');
                }
                
                if (techniquePriceEl) {
                    techniquePriceEl.innerHTML = `R$ ${selectedPrice}<br><small>(1h 30min)</small>`;
                } else {
                    console.warn('Elemento .technique-price não encontrado');
                }
                
                // Abrir modal na primeira etapa
                console.log('Abrindo modal...');
                openModal();
                showStep(1);
                
                console.log('✅ Modal aberto com sucesso!');
                
            } catch (error) {
                console.error('❌ Erro ao abrir modal:', error);
            }
        });
    });
    
    // Fechar modal
    function closeModal() {
        console.log('Fechando modal...');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        console.log('Modal fechado');
    }
    
    function openModal() {
        console.log('Tentando abrir modal...');
        modal.classList.add('active');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        console.log('Modal classes:', modal.classList.toString());
        console.log('Modal display:', window.getComputedStyle(modal).display);
    }
    
    // Event listeners para fechar modal
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
        console.log('Listener adicionado ao botão fechar');
    } else {
        console.warn('Botão fechar não encontrado');
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeModal);
        console.log('Listener adicionado ao overlay');
    } else {
        console.warn('Overlay não encontrado');
    }
    
    // Navegação entre etapas
    function showStep(stepNumber) {
        document.querySelectorAll('.booking-step').forEach(step => {
            step.classList.remove('active');
        });
        document.getElementById(`step${stepNumber}`).classList.add('active');
    }
    

    
    // Botão Continuar (Etapa 1 -> Etapa 2)
    btnContinue.addEventListener('click', function() {
        if (!selectedDate) {
            alert('Por favor, selecione uma data.');
            return;
        }
        if (!selectedTime) {
            alert('Por favor, selecione um horário.');
            return;
        }
        
        // Atualizar informações na tela de confirmação
        document.querySelector('.service-name').textContent = selectedTechnique;
        document.querySelector('.service-price').innerHTML = `R$ ${selectedPrice}<br><small>(1h30min)</small>`;
        
        showStep(2);
    });
    
    // Botão Voltar (Etapa 2 -> Etapa 1)
    backBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const currentStep = this.closest('.booking-step');
            if (currentStep.id === 'step2') {
                showStep(1);
            }
        });
    });
    
    // Botão Confirmar e Reservar (Etapa 2 -> Etapa 3)
    btnConfirm.addEventListener('click', async function() {
        const btn = this;
        const originalText = btn.textContent;
        
        try {
            // Mostrar loading
            btn.textContent = 'PROCESSANDO...';
            btn.disabled = true;
            
            // Mostrar modal de dados do cliente
            showClientDataModal();
            
        } catch (error) {
            console.error('Erro ao processar agendamento:', error);
            alert('Erro ao processar agendamento. Tente novamente.');
            
            // Restaurar botão
            btn.textContent = originalText;
            btn.disabled = false;
        }
    });
    
    // Botão Fechar na tela de sucesso
    btnCloseModal.addEventListener('click', closeModal);
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // ================================
    // MODAL DE DADOS DO CLIENTE
    // ================================
    
    function showClientDataModal() {
        const clientData = prompt(`Para finalizar seu agendamento, precisamos de algumas informações:
        
Digite seus dados no formato:
Nome Completo | Telefone | Email

Exemplo: Maria Silva | (11) 99999-9999 | maria@email.com`);
        
        if (clientData) {
            const [nome, telefone, email] = clientData.split('|').map(item => item.trim());
            
            if (nome && telefone && email) {
                processAppointment({ nome, telefone, email });
            } else {
                alert('Por favor, preencha todos os dados no formato correto.');
                showClientDataModal(); // Tentar novamente
            }
        } else {
            // Restaurar botão se cancelou
            btnConfirm.textContent = 'CONFIRMAR E RESERVAR';
            btnConfirm.disabled = false;
        }
    }
    
    async function processAppointment(clientData) {
        try {
            // Preparar data do agendamento
            const currentYear = new Date().getFullYear();
            const appointmentDate = `${currentYear}-10-${selectedDate.padStart(2, '0')}`;
            
            const appointmentData = {
                cliente: clientData,
                servico: selectedTechnique,
                data: appointmentDate,
                horario: selectedTime + ':00',
                observacoes: `Agendamento realizado via site. Serviço: ${selectedTechnique}, Valor: R$ ${selectedPrice}`
            };
            
            // Verificar se o appointmentManager está disponível
            if (typeof appointmentManager !== 'undefined') {
                const result = await appointmentManager.createAppointment(appointmentData);
                
                if (result.status) {
                    // Sucesso - mostrar tela de confirmação
                    updateSuccessStep(appointmentData);
                    showStep(3);
                } else {
                    throw new Error(result.message || 'Erro ao criar agendamento');
                }
            } else {
                // Fallback se API não estiver disponível
                console.log('API não disponível, simulando agendamento:', appointmentData);
                updateSuccessStep(appointmentData);
                showStep(3);
            }
            
        } catch (error) {
            console.error('Erro ao processar agendamento:', error);
            alert('Erro ao processar agendamento: ' + error.message);
            
            // Restaurar botão
            btnConfirm.textContent = 'CONFIRMAR E RESERVAR';
            btnConfirm.disabled = false;
        }
    }
    
    function updateSuccessStep(appointmentData) {
        // Atualizar informações na tela de sucesso
        const successDate = document.querySelector('#step3 p:nth-of-type(1)');
        if (successDate) {
            successDate.textContent = `Data: ${selectedDate} de Out. 2025, ${selectedTime}`;
        }
        
        // Restaurar botão para próximo uso
        btnConfirm.textContent = 'CONFIRMAR E RESERVAR';
        btnConfirm.disabled = false;
    }
});

// Debug: Verificar seção why-trust e modal
setTimeout(() => {
    // Verificar seção why-trust
    const whyTrustSection = document.querySelector('.why-trust');
    const whyTrustCards = document.querySelectorAll('.why-trust-card');
    
    if (whyTrustSection) {
        console.log('✅ Seção why-trust encontrada');
        console.log('Cards encontrados:', whyTrustCards.length);
        
        // Forçar visibilidade
        whyTrustSection.style.display = 'block';
        whyTrustSection.style.visibility = 'visible';
        whyTrustSection.style.opacity = '1';
        
        whyTrustCards.forEach((card, index) => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.visibility = 'visible';
            card.style.display = 'block';
            card.classList.add('visible');
            console.log(`Card ${index + 1} forçado para visível`);
        });
    } else {
        console.error('❌ Seção why-trust NÃO encontrada!');
    }
    
    // Verificar modal
    const testModal = document.getElementById('bookingModal');
    const testBtns = document.querySelectorAll('.btn-reservar');
    
    console.log('🔍 Teste final do modal:');
    console.log('Modal existe:', !!testModal);
    console.log('Botões reservar:', testBtns.length);
    
    if (testModal && testBtns.length > 0) {
        console.log('✅️ Modal e botões prontos para uso!');
        
        // Teste adicional: adicionar classe visible ao modal
        testModal.style.visibility = 'visible';
        
        // Verificar se os botões têm data-technique
        testBtns.forEach((btn, i) => {
            const technique = btn.getAttribute('data-technique');
            console.log(`Botão ${i + 1} - Técnica:`, technique);
        });
    } else {
        console.error('❌ Problema com modal ou botões!');
    }
}, 2000);

// Console log para confirmar que o script foi carregado
// Fallback adicional para garantir funcionamento do modal
window.addEventListener('load', function() {
    setTimeout(() => {
        const fallbackBtns = document.querySelectorAll('.btn-reservar');
        const fallbackModal = document.getElementById('bookingModal');
        
        console.log('🔧 Configurando fallback do modal...');
        
        if (fallbackModal && fallbackBtns.length > 0) {
            // Função simples para abrir modal
            window.openBookingModal = function(technique, price) {
                console.log('📱 Abrindo modal via fallback:', technique, price);
                fallbackModal.classList.add('active');
                fallbackModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            };
            
            // Adicionar listeners adicionais
            fallbackBtns.forEach((btn, i) => {
                btn.onclick = function(e) {
                    e.preventDefault();
                    console.log(`🎯 Clique direto no botão ${i + 1}`);
                    
                    const technique = this.getAttribute('data-technique') || 'Técnica';
                    const priceEl = this.parentElement.querySelector('.price');
                    const price = priceEl ? priceEl.textContent : '0.00';
                    
                    window.openBookingModal(technique, price);
                    return false;
                };
            });
            
            console.log('✅ Fallback configurado com sucesso!');
        }
    }, 1000);
});

console.log('Real Beleza - Landing Page carregada com sucesso!');
console.log('Sistema preparado para integração com API de agendamento.');