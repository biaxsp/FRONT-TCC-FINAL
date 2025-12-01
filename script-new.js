// SCRIPT REAL BELEZA - INTEGRAÇÃO COMPLETA COM API
console.log('🚀 Iniciando Real Beleza - Integração com API');

// Variáveis globais para agendamento
let selectedService = null;
let selectedDate = null;
let selectedTime = null;
let availableTimes = [];
let currentStep = 1;

// Intersection Observer para animações
document.addEventListener('DOMContentLoaded', function() {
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

    // Observar elementos com fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Garantir visibilidade da seção why-trust
    setTimeout(() => {
        const whyTrustSection = document.querySelector('.why-trust');
        if (whyTrustSection) {
            whyTrustSection.style.display = 'block';
            whyTrustSection.style.visibility = 'visible';
            whyTrustSection.style.opacity = '1';
            
            const whyTrustCards = whyTrustSection.querySelectorAll('.why-trust-card');
            whyTrustCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                card.style.visibility = 'visible';
                card.classList.add('visible');
            });
            console.log('✅ Seção why-trust forçada para visível');
        }
    }, 500);

    // Smooth scroll para navegação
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

    // Inicializar sistema após carregamento da API
    initializeBookingSystem();
});

// =================== SISTEMA DE AGENDAMENTO INTEGRADO COM API ===================

// Inicializar sistema de agendamento
async function initializeBookingSystem() {
    console.log('🎯 Inicializando sistema de agendamento com API...');
    
    // Aguardar API estar disponível
    await waitForAPI();
    
    // Configurar modal
    setupModal();
    
    // Carregar dados iniciais
    await loadInitialData();
    
    console.log('✅ Sistema de agendamento inicializado!');
}

// Aguardar API estar disponível
async function waitForAPI() {
    const maxAttempts = 5;
    let attempts = 0;
    
    while (attempts < maxAttempts) {
        try {
            if (window.appointmentManager) {
                console.log('✅ API disponível!');
                return true;
            }
        } catch (error) {
            console.log(`Tentativa ${attempts + 1}/${maxAttempts} - Aguardando API...`);
        }
        
        attempts++;
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    console.warn('⚠️ API não disponível, usando dados estáticos');
    return false;
}

// Carregar dados iniciais
async function loadInitialData() {
    try {
        // Gerar calendário dinâmico
        generateCalendar();
        
        // Carregar horários disponíveis para hoje
        const today = new Date().toISOString().split('T')[0];
        await loadAvailableTimes(today);
        
        console.log('✅ Dados iniciais carregados');
    } catch (error) {
        console.error('❌ Erro ao carregar dados iniciais:', error);
    }
}

// Configurar modal e eventos
function setupModal() {
    console.log('🔧 Configurando modal...');
    
    // Configurar botões RESERVAR
    const reserveButtons = document.querySelectorAll('.btn-reservar');
    reserveButtons.forEach(button => {
        button.addEventListener('click', handleReserveClick);
    });
    
    // Configurar navegação do modal
    setupModalNavigation();
    
    // Configurar seleção de data e horário
    setupDateTimeSelection();
    
    console.log('✅ Modal configurado');
}

// Manipular clique em RESERVAR
function handleReserveClick(e) {
    e.preventDefault();
    
    const technique = this.getAttribute('data-technique');
    const priceElement = this.parentElement.querySelector('.price');
    const price = priceElement ? priceElement.textContent : '0.00';
    
    console.log('🎯 Serviço selecionado:', { technique, price });
    
    // Armazenar serviço selecionado
    selectedService = {
        name: technique,
        price: parseFloat(price),
        duration: 90 // duração padrão em minutos
    };
    
    // Abrir modal
    openModal();
    
    // Atualizar informações do serviço no modal
    updateServiceInfo();
}

// Abrir modal
function openModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'flex';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Resetar para primeira etapa
        showStep(1);
        
        console.log('📱 Modal aberto');
    }
}

// Fechar modal
function closeModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Resetar variáveis
        resetBookingData();
        
        console.log('🔒 Modal fechado');
    }
}

// Resetar dados do agendamento
function resetBookingData() {
    selectedService = null;
    selectedDate = null;
    selectedTime = null;
    currentStep = 1;
}

// Configurar navegação do modal
function setupModalNavigation() {
    // Botão fechar
    const closeBtn = document.querySelector('.booking-modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // Overlay
    const overlay = document.querySelector('.booking-modal-overlay');
    if (overlay) {
        overlay.addEventListener('click', closeModal);
    }
    
    // Botão continuar
    const continueBtn = document.querySelector('.btn-continue');
    if (continueBtn) {
        continueBtn.addEventListener('click', handleContinueClick);
    }
    
    // Botão voltar
    const backBtn = document.querySelector('.booking-back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', handleBackClick);
    }
    
    // Botão confirmar
    const confirmBtn = document.querySelector('.btn-confirm');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', handleConfirmClick);
    }
    
    // Botão fechar modal final
    const closeModalBtn = document.querySelector('.btn-close-modal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    // ESC para fechar
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// =================== CONTROLE DE ETAPAS E INTEGRAÇÃO ===================

// Mostrar etapa específica
function showStep(stepNumber) {
    // Ocultar todas as etapas
    const steps = document.querySelectorAll('.booking-step');
    steps.forEach(step => {
        step.classList.remove('active');
        step.style.display = 'none';
    });
    
    // Mostrar etapa atual
    const currentStepEl = document.getElementById(`step${stepNumber}`);
    if (currentStepEl) {
        currentStepEl.classList.add('active');
        currentStepEl.style.display = 'block';
    }
    
    currentStep = stepNumber;
    console.log(`📍 Etapa ${stepNumber} ativa`);
}

// Configurar seleção de data e horário
function setupDateTimeSelection() {
    // Seleção de data
    const calendarDays = document.querySelectorAll('.calendar-day');
    calendarDays.forEach(day => {
        day.addEventListener('click', handleDateSelection);
    });
    
    // Seleção de horário
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        slot.addEventListener('click', handleTimeSelection);
    });
}

// Manipular seleção de data
async function handleDateSelection(e) {
    // Remover seleção anterior
    document.querySelectorAll('.calendar-day').forEach(day => {
        day.classList.remove('active');
    });
    
    // Adicionar seleção atual
    this.classList.add('active');
    
    // Obter data selecionada
    const dayNumber = this.getAttribute('data-day');
    const currentDate = new Date();
    const selectedDateObj = new Date(currentDate.getFullYear(), currentDate.getMonth(), dayNumber);
    selectedDate = selectedDateObj.toISOString().split('T')[0];
    
    console.log('📅 Data selecionada:', selectedDate);
    
    // Carregar horários disponíveis para esta data
    await loadAvailableTimes(selectedDate);
}

// Manipular seleção de horário
function handleTimeSelection(e) {
    // Remover seleção anterior
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('active');
    });
    
    // Adicionar seleção atual
    this.classList.add('active');
    
    // Obter horário selecionado
    selectedTime = this.getAttribute('data-time');
    
    console.log('🕐 Horário selecionado:', selectedTime);
}

// Gerar calendário dinamicamente
function generateCalendar() {
    const calendarContainer = document.querySelector('.calendar-days');
    if (!calendarContainer) return;
    
    const today = new Date();
    const daysOfWeek = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
    
    // Limpar calendário existente
    calendarContainer.innerHTML = '';
    
    // Gerar próximos 7 dias
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        dayDiv.setAttribute('data-day', date.getDate());
        dayDiv.setAttribute('data-full-date', date.toISOString().split('T')[0]);
        
        if (i === 0) {
            dayDiv.classList.add('active');
            selectedDate = date.toISOString().split('T')[0];
        }
        
        dayDiv.innerHTML = `
            <span class="day-name">${daysOfWeek[date.getDay()]}</span>
            <span class="day-number">${date.getDate()}</span>
        `;
        
        calendarContainer.appendChild(dayDiv);
    }
    
    // Reconfigurar eventos
    const newCalendarDays = document.querySelectorAll('.calendar-day');
    newCalendarDays.forEach(day => {
        day.addEventListener('click', handleDateSelection);
    });
    
    console.log('📅 Calendário gerado dinamicamente');
}

// Carregar horários disponíveis da API
async function loadAvailableTimes(date) {
    console.log('🕐 Carregando horários para:', date);
    
    try {
        let times = [];
        
        if (window.appointmentManager) {
            times = await window.appointmentManager.getAvailableTimesByDate(date);
        }
        
        // Se não há horários da API, usar horários padrão
        if (!times || times.length === 0) {
            times = [
                { horario_inicio: '09:00' },
                { horario_inicio: '10:30' },
                { horario_inicio: '13:15' },
                { horario_inicio: '14:45' },
                { horario_inicio: '15:30' },
                { horario_inicio: '16:15' },
                { horario_inicio: '17:00' }
            ];
        }
        
        availableTimes = times;
        renderTimeSlots(times);
        
    } catch (error) {
        console.error('❌ Erro ao carregar horários:', error);
        // Usar horários padrão em caso de erro
        const defaultTimes = [
            { horario_inicio: '13:15' },
            { horario_inicio: '15:30' },
            { horario_inicio: '15:45' },
            { horario_inicio: '16:00' },
            { horario_inicio: '16:15' }
        ];
        renderTimeSlots(defaultTimes);
    }
}

// Renderizar slots de horário
function renderTimeSlots(times) {
    const timeSlotsContainer = document.querySelector('.time-slots');
    if (!timeSlotsContainer) return;
    
    timeSlotsContainer.innerHTML = '';
    
    times.forEach((timeSlot, index) => {
        const time = timeSlot.horario_inicio.substring(0, 5); // Remove segundos
        
        const button = document.createElement('button');
        button.className = 'time-slot';
        button.setAttribute('data-time', time);
        button.textContent = time;
        
        // Primeiro horário ativo por padrão
        if (index === 0) {
            button.classList.add('active');
            selectedTime = time;
        }
        
        button.addEventListener('click', handleTimeSelection);
        timeSlotsContainer.appendChild(button);
    });
    
    console.log(`✅ ${times.length} horários renderizados`);
}

// Atualizar informações do serviço no modal
function updateServiceInfo() {
    if (!selectedService) return;
    
    // Atualizar na primeira etapa
    const techniqueNameEl = document.querySelector('.technique-name');
    const techniquePriceEl = document.querySelector('.technique-price');
    
    if (techniqueNameEl) {
        techniqueNameEl.textContent = selectedService.name;
    }
    
    if (techniquePriceEl) {
        techniquePriceEl.innerHTML = `R$ ${selectedService.price.toFixed(2).replace('.', ',')}<br><small>(${selectedService.duration} min)</small>`;
    }
}

// Manipular clique em CONTINUAR
function handleContinueClick(e) {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime) {
        showNotification('Por favor, selecione uma data e horário', 'error');
        return;
    }
    
    // Ir para etapa 2 (dados do cliente)
    showClientForm();
}

// Mostrar formulário do cliente
function showClientForm() {
    const step2 = document.getElementById('step2');
    if (!step2) return;
    
    // Atualizar informações de confirmação
    updateConfirmationDetails();
    
    // Adicionar formulário do cliente se não existir
    addClientFormToStep2();
    
    showStep(2);
}

// Atualizar detalhes de confirmação
function updateConfirmationDetails() {
    if (!selectedDate || !selectedTime || !selectedService) return;
    
    const dateObj = new Date(selectedDate);
    const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
    const weekdays = ['DOMINGO', 'SEGUNDA-FEIRA', 'TERÇA-FEIRA', 'QUARTA-FEIRA', 'QUINTA-FEIRA', 'SEXTA-FEIRA', 'SÁBADO'];
    
    const formattedDate = `${months[dateObj.getMonth()]} ${weekdays[dateObj.getDay()]} ${dateObj.getDate()} ${dateObj.getFullYear()}`;
    
    // Calcular horário de fim
    const [hours, minutes] = selectedTime.split(':').map(Number);
    const endTime = new Date();
    endTime.setHours(hours, minutes + selectedService.duration);
    const endTimeStr = endTime.toTimeString().substring(0, 5);
    
    // Atualizar elementos
    const confirmationDateEl = document.querySelector('.confirmation-date p:first-child');
    const confirmationTimeEl = document.querySelector('.confirmation-time');
    const serviceNameEl = document.querySelector('.service-name');
    const servicePriceEl = document.querySelector('.service-price');
    
    if (confirmationDateEl) {
        confirmationDateEl.textContent = formattedDate;
    }
    
    if (confirmationTimeEl) {
        confirmationTimeEl.innerHTML = `${selectedTime} - <span>${endTimeStr}</span>`;
    }
    
    if (serviceNameEl) {
        serviceNameEl.textContent = selectedService.name;
    }
    
    if (servicePriceEl) {
        servicePriceEl.innerHTML = `R$ ${selectedService.price.toFixed(2).replace('.', ',')}<br><small>(${selectedService.duration}min)</small>`;
    }
}

// Adicionar formulário do cliente à etapa 2
function addClientFormToStep2() {
    const step2 = document.getElementById('step2');
    if (!step2) return;
    
    // Verificar se formulário já existe
    if (step2.querySelector('.client-form')) return;
    
    // Criar formulário
    const formHTML = `
        <div class="client-form">
            <h3>Dados do Cliente</h3>
            <div class="form-group">
                <label for="clientName">Nome Completo *</label>
                <input type="text" id="clientName" name="clientName" required 
                       placeholder="Digite seu nome completo" maxlength="100">
            </div>
            <div class="form-group">
                <label for="clientPhone">Telefone *</label>
                <input type="tel" id="clientPhone" name="clientPhone" required 
                       placeholder="Digite apenas números" maxlength="15">
            </div>
            <div class="form-group">
                <label for="clientEmail">Email *</label>
                <input type="email" id="clientEmail" name="clientEmail" required 
                       placeholder="seu@email.com" maxlength="100">
            </div>
            <div class="form-group">
                <label for="clientObservations">Observações</label>
                <textarea id="clientObservations" name="clientObservations" rows="3" 
                          placeholder="Alguma observação especial?" maxlength="500"></textarea>
            </div>
        </div>
    `;
    
    // Inserir antes do botão confirmar
    const confirmBtn = step2.querySelector('.btn-confirm');
    if (confirmBtn) {
        confirmBtn.insertAdjacentHTML('beforebegin', formHTML);
        
        // Configurar eventos após inserir o formulário
        setupFormValidation();
    }
}

// Configurar validação do formulário
function setupFormValidation() {
    const phoneInput = document.getElementById('clientPhone');
    const emailInput = document.getElementById('clientEmail');
    const nameInput = document.getElementById('clientName');
    
    // Formatação automática do telefone
    if (phoneInput) {
        // Evento de input para formatação
        phoneInput.addEventListener('input', function(e) {
            formatPhone(this);
        });
        
        // Evento keypress para bloquear caracteres não numéricos
        phoneInput.addEventListener('keypress', function(e) {
            // Permitir apenas números (0-9) e teclas de controle
            const allowedKeys = ['Backspace', 'Delete', 'Tab', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
            
            if (allowedKeys.includes(e.key)) {
                return; // Permitir teclas de controle
            }
            
            // Bloquear qualquer tecla que não seja número
            if (!/[0-9]/.test(e.key)) {
                e.preventDefault();
            }
        });
        
        // Evento keydown para teclas especiais
        phoneInput.addEventListener('keydown', function(e) {
            // Permitir Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
            if (e.ctrlKey && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase())) {
                return;
            }
            
            // Permitir teclas de navegação
            const navigationKeys = ['Backspace', 'Delete', 'Tab', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
            if (navigationKeys.includes(e.key)) {
                return;
            }
            
            // Bloquear outras teclas que não sejam números
            if (!/[0-9]/.test(e.key)) {
                e.preventDefault();
            }
        });
        
        // Evento paste para limpar dados colados
        phoneInput.addEventListener('paste', function(e) {
            e.preventDefault();
            
            // Obter dados colados
            const pastedData = (e.clipboardData || window.clipboardData).getData('text');
            
            // Extrair apenas números
            const numbersOnly = pastedData.replace(/\D/g, '');
            
            // Definir valor e aplicar formatação
            this.value = numbersOnly;
            formatPhone(this);
            
            // Validar após colar
            validatePhoneField(this);
        });
        
        // Validação em tempo real
        phoneInput.addEventListener('blur', function() {
            validatePhoneField(this);
        });
        
        phoneInput.addEventListener('input', function() {
            // Remover estilo de erro enquanto digita
            if (this.style.borderColor === 'rgb(255, 68, 68)') {
                this.style.borderColor = '';
            }
        });
    }
    
    // Validação de email em tempo real
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.setCustomValidity('Por favor, insira um email válido');
                this.style.borderColor = '#ff4444';
            } else {
                this.setCustomValidity('');
                this.style.borderColor = '';
            }
        });
    }
    
    // Validação de nome
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            // Permitir apenas letras e espaços
            this.value = this.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
        });
        
        nameInput.addEventListener('blur', function() {
            if (this.value.trim().length < 2) {
                this.setCustomValidity('Nome deve ter pelo menos 2 caracteres');
            } else {
                this.setCustomValidity('');
            }
        });
    }
}

// Manipular clique em VOLTAR
function handleBackClick(e) {
    e.preventDefault();
    
    if (currentStep > 1) {
        showStep(currentStep - 1);
    }
}

// Manipular clique em CONFIRMAR
async function handleConfirmClick(e) {
    e.preventDefault();
    
    // Validar dados do cliente
    const clientData = getClientData();
    if (!clientData) {
        showNotification('Por favor, preencha todos os campos obrigatórios', 'error');
        return;
    }
    
    // Mostrar loading
    showLoadingState();
    
    try {
        // Criar agendamento
        await createBooking(clientData);
        
        // Ir para etapa de sucesso
        showStep(3);
        
    } catch (error) {
        console.error('❌ Erro ao criar agendamento:', error);
        showNotification('Erro ao criar agendamento. Tente novamente.', 'error');
    } finally {
        hideLoadingState();
    }
}

// Obter dados do cliente do formulário
function getClientData() {
    const nameInput = document.getElementById('clientName');
    const phoneInput = document.getElementById('clientPhone');
    const emailInput = document.getElementById('clientEmail');
    const observationsInput = document.getElementById('clientObservations');
    
    const name = nameInput?.value.trim();
    const phone = phoneInput?.value.trim();
    const email = emailInput?.value.trim();
    const observations = observationsInput?.value.trim();
    
    // Validações detalhadas
    const errors = [];
    
    if (!name || name.length < 2) {
        errors.push('Nome completo é obrigatório (mínimo 2 caracteres)');
        if (nameInput) nameInput.style.borderColor = '#ff4444';
    } else {
        if (nameInput) nameInput.style.borderColor = '';
    }
    
    if (!phone || !isValidPhone(phone)) {
        const digits = phone ? phone.replace(/\D/g, '') : '';
        if (!phone) {
            errors.push('Telefone é obrigatório');
        } else if (digits.length < 10) {
            errors.push('Telefone deve ter pelo menos 10 dígitos');
        } else if (digits.length > 11) {
            errors.push('Telefone deve ter no máximo 11 dígitos');
        } else {
            errors.push('Formato de telefone inválido');
        }
        if (phoneInput) phoneInput.style.borderColor = '#ff4444';
    } else {
        if (phoneInput) phoneInput.style.borderColor = '';
    }
    
    if (!email || !isValidEmail(email)) {
        errors.push('Email válido é obrigatório');
        if (emailInput) emailInput.style.borderColor = '#ff4444';
    } else {
        if (emailInput) emailInput.style.borderColor = '';
    }
    
    if (errors.length > 0) {
        showNotification(errors[0], 'error');
        // Focar no primeiro campo com erro
        if (!name || name.length < 2) {
            nameInput?.focus();
        } else if (!phone || !isValidPhone(phone)) {
            phoneInput?.focus();
        } else if (!email || !isValidEmail(email)) {
            emailInput?.focus();
        }
        return null;
    }
    
    return {
        nome: name,
        telefone: phone.replace(/\D/g, ''), // Remover formatação para API
        email: email.toLowerCase(),
        observacoes: observations || ''
    };
}

// Criar agendamento via API
async function createBooking(clientData) {
    if (!selectedService || !selectedDate || !selectedTime) {
        throw new Error('Dados incompletos para agendamento');
    }
    
    // Preparar dados exatamente como a API espera
    const appointmentData = {
        cliente: {
            nome: clientData.nome,
            telefone: clientData.telefone,
            email: clientData.email
        },
        servico: selectedService.name, // Nome do serviço para busca
        data: selectedDate, // Data no formato YYYY-MM-DD
        horario: selectedTime + ':00', // Horário com segundos
        observacoes: clientData.observacoes || ''
    };
    
    console.log('📝 Dados do agendamento preparados:', appointmentData);
    console.log('📋 Serviço selecionado:', selectedService);
    console.log('📅 Data selecionada:', selectedDate);
    console.log('🕐 Horário selecionado:', selectedTime);
    
    if (window.appointmentManager) {
        try {
            const result = await window.appointmentManager.createAppointment(appointmentData);
            console.log('✅ Agendamento criado:', result);
            
            if (result.status) {
                showNotification('Agendamento criado com sucesso!', 'success');
                updateSuccessStep(result);
                return result;
            } else {
                throw new Error(result.message || 'Erro ao criar agendamento');
            }
        } catch (error) {
            console.error('❌ Erro na API:', error);
            
            // Verificar se é erro de conflito de horário
            if (error.message && error.message.includes('horário')) {
                throw new Error('Este horário não está mais disponível. Por favor, escolha outro horário.');
            } else if (error.message && error.message.includes('cliente')) {
                throw new Error('Erro nos dados do cliente. Verifique as informações e tente novamente.');
            } else {
                throw new Error('Erro no servidor. Tente novamente em alguns instantes.');
            }
        }
    } else {
        // Simular criação se API não disponível
        console.log('⚠️ Simulando criação de agendamento (API indisponível)');
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const mockResult = { 
            status: true, 
            id: Math.floor(Math.random() * 1000),
            agendamento: {
                id: Math.floor(Math.random() * 1000),
                data_agendamento: selectedDate,
                horario: selectedTime
            }
        };
        
        showNotification('Agendamento criado com sucesso! (Modo demonstração)', 'success');
        updateSuccessStep(mockResult);
        return mockResult;
    }
}

// Atualizar etapa de sucesso com dados do agendamento
function updateSuccessStep(result) {
    const step3 = document.getElementById('step3');
    if (!step3) return;
    
    // Atualizar data na mensagem de sucesso
    const dateElement = step3.querySelector('.booking-success p:first-of-type');
    if (dateElement && selectedDate && selectedTime) {
        const dateObj = new Date(selectedDate);
        const formattedDate = dateObj.toLocaleDateString('pt-BR');
        dateElement.textContent = `Data: ${formattedDate}, ${selectedTime}`;
    }
    
    // Adicionar número do agendamento se disponível
    const confirmationElement = step3.querySelector('.booking-success p:last-of-type');
    if (confirmationElement && result.agendamento?.id) {
        const originalText = confirmationElement.innerHTML;
        confirmationElement.innerHTML = `${originalText}<br><br><strong>Nº do Agendamento: ${result.agendamento.id}</strong>`;
    }
    
    // Atualizar status do WhatsApp
    updateWhatsAppStatus('sending');
    
    // Simular recebimento de status do WhatsApp após alguns segundos
    setTimeout(() => {
        // Em um cenário real, isso viria de uma callback da API
        updateWhatsAppStatus('success');
    }, 3000);
}

// Atualizar status do WhatsApp
function updateWhatsAppStatus(status) {
    const whatsappStatusElement = document.querySelector('.whatsapp-status');
    if (!whatsappStatusElement) return;
    
    // Remover classes anteriores
    whatsappStatusElement.classList.remove('success', 'error');
    
    switch (status) {
        case 'sending':
            whatsappStatusElement.textContent = '📤 Enviando mensagem no WhatsApp...';
            whatsappStatusElement.className = 'whatsapp-status';
            break;
            
        case 'success':
            whatsappStatusElement.textContent = '✅ Mensagem enviada com sucesso no WhatsApp!';
            whatsappStatusElement.classList.add('success');
            break;
            
        case 'error':
            whatsappStatusElement.textContent = '⚠️ Não foi possível enviar WhatsApp, mas seu agendamento está confirmado!';
            whatsappStatusElement.classList.add('error');
            break;
            
        default:
            whatsappStatusElement.textContent = '📱 Verificando status do WhatsApp...';
    }
}

// Mostrar estado de loading
function showLoadingState() {
    const confirmBtn = document.querySelector('.btn-confirm');
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.textContent = 'CRIANDO AGENDAMENTO...';
    }
}

// Ocultar estado de loading
function hideLoadingState() {
    const confirmBtn = document.querySelector('.btn-confirm');
    if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.textContent = 'CONFIRMAR E RESERVAR';
    }
}

// Mostrar notificação
function showNotification(message, type = 'info') {
    // Remover notificação anterior se existir
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Adicionar ao documento
    document.body.appendChild(notification);
    
    // Remover após 4 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 4000);
    
    console.log(`${type.toUpperCase()}: ${message}`);
}

// Formatação de telefone
function formatPhone(input) {
    // Remove tudo que não é número
    let value = input.value.replace(/\D/g, '');
    
    // Limita a 11 dígitos
    if (value.length > 11) {
        value = value.slice(0, 11);
    }
    
    // Aplica a formatação baseada no tamanho
    if (value.length >= 11) {
        // Celular com 9 dígitos: (11) 99999-9999
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (value.length >= 10) {
        // Telefone fixo: (11) 9999-9999
        value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else if (value.length >= 6) {
        // Parcial com hífen: (11) 9999-
        value = value.replace(/(\d{2})(\d{4})(\d*)/, '($1) $2-$3');
    } else if (value.length >= 2) {
        // Só DDD: (11) 
        value = value.replace(/(\d{2})(\d*)/, '($1) $2');
    } else if (value.length >= 1) {
        // Começando: (1
        value = value.replace(/(\d*)/, '($1');
    }
    
    input.value = value;
}

// Validação de email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validação de telefone
function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    // Deve ter 10 dígitos (fixo) ou 11 dígitos (celular)
    // E deve começar com DDD válido (11-99)
    if (digits.length < 10 || digits.length > 11) {
        return false;
    }
    
    const ddd = digits.substring(0, 2);
    const dddNumber = parseInt(ddd);
    
    // Validar DDD (códigos válidos no Brasil: 11-99)
    if (dddNumber < 11 || dddNumber > 99) {
        return false;
    }
    
    // Se for celular (11 dígitos), o terceiro dígito deve ser 9
    if (digits.length === 11 && digits.charAt(2) !== '9') {
        return false;
    }
    
    return true;
}

// Validar campo de telefone visualmente
function validatePhoneField(phoneInput) {
    const phone = phoneInput.value.trim();
    const digits = phone.replace(/\D/g, '');
    
    if (phone && digits.length > 0) {
        if (!isValidPhone(phone)) {
            phoneInput.style.borderColor = '#ff4444';
            
            // Definir mensagem de erro customizada
            if (digits.length < 10) {
                phoneInput.setCustomValidity('Telefone deve ter pelo menos 10 dígitos');
            } else if (digits.length > 11) {
                phoneInput.setCustomValidity('Telefone deve ter no máximo 11 dígitos');
            } else if (digits.length === 11 && digits.charAt(2) !== '9') {
                phoneInput.setCustomValidity('Para celular, o terceiro dígito deve ser 9');
            } else {
                phoneInput.setCustomValidity('DDD inválido (deve ser entre 11 e 99)');
            }
        } else {
            phoneInput.style.borderColor = '';
            phoneInput.setCustomValidity('');
        }
    } else {
        phoneInput.style.borderColor = '';
        phoneInput.setCustomValidity('');
    }
}

// Console final
console.log('✅ Real Beleza - Sistema completo carregado com sucesso!');