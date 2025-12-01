/*****************************************************************************************
 * Objetivo --> Arquivo de integração entre Frontend e Backend
 * Data --> 25/11/2024
 * Autor --> Sistema de Agendamentos MyBia
 ****************************************************************************************/

// Configuração da API
const API_CONFIG = {
    baseURL: 'http://localhost:8080/v1',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

// Cache para serviços carregados da API
let SERVICES_CACHE = null;

// Mapeamento de serviços (será atualizado dinamicamente)
const SERVICES_MAP = {
    'Volume Russo': { id: 1, name: 'Extensão de Cílios Volume Russo', duration: 90 },
    'Fio a Fio': { id: 3, name: 'Extensão de Cílios Fio a Fio', duration: 90 },
    'Volume Brasileiro': { id: 4, name: 'Extensão de Cílios Volume Brasileiro', duration: 90 },
    'Volume Molhado': { id: 5, name: 'Extensão de Cílios Volume Molhado', duration: 90 },
    'Volume Híbrido': { id: 6, name: 'Extensão de Cílios Volume Híbrido', duration: 90 },
    'Volume Egípcio': { id: 7, name: 'Extensão de Cílios Volume Egípcio', duration: 90 },
    'Volume 4D': { id: 8, name: 'Extensão de Cílios Volume 4D', duration: 90 }
};

// Classe para gerenciar as chamadas da API
class MyBiaAPI {
    constructor() {
        this.baseURL = API_CONFIG.baseURL;
        this.headers = API_CONFIG.headers;
    }

    // Método genérico para fazer requisições
    async makeRequest(endpoint, method = 'GET', data = null) {
        try {
            const config = {
                method,
                headers: this.headers,
                signal: AbortSignal.timeout(API_CONFIG.timeout)
            };

            if (data && (method === 'POST' || method === 'PUT')) {
                config.body = JSON.stringify(data);
            }

            const response = await fetch(`${this.baseURL}${endpoint}`, config);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`Erro na requisição ${method} ${endpoint}:`, error);
            throw error;
        }
    }

    // ================================ CLIENTES ================================
    async createClient(clientData) {
        return await this.makeRequest('/cliente', 'POST', {
            nome: clientData.nome,
            telefone: clientData.telefone,
            email: clientData.email,
            data_cadastro: new Date().toISOString().split('T')[0]
        });
    }

    async getClients() {
        return await this.makeRequest('/clientes');
    }

    async getClientById(id) {
        return await this.makeRequest(`/cliente/${id}`);
    }

    // ================================ SERVIÇOS ================================
    async getServices() {
        return await this.makeRequest('/servicos');
    }

    async getServiceById(id) {
        return await this.makeRequest(`/servico/${id}`);
    }

    async createService(serviceData) {
        return await this.makeRequest('/servico', 'POST', serviceData);
    }

    // ================================ PROFISSIONAIS ================================
    async getProfessionals() {
        return await this.makeRequest('/profissionais');
    }

    async getProfessionalById(id) {
        return await this.makeRequest(`/profissional/${id}`);
    }

    // ================================ HORÁRIOS ================================
    async getAvailableSchedules() {
        return await this.makeRequest('/horarios');
    }

    async getAvailableSchedulesByDay(day) {
        return await this.makeRequest(`/horarios/dia/${day}`);
    }

    async getActiveSchedules() {
        return await this.makeRequest('/horarios/ativos');
    }

    // ================================ AGENDAMENTOS ================================
    async createAppointment(appointmentData) {
        return await this.makeRequest('/agendamento', 'POST', appointmentData);
    }

    async getAppointments() {
        return await this.makeRequest('/agendamentos');
    }

    async getAppointmentById(id) {
        return await this.makeRequest(`/agendamento/${id}`);
    }

    async getAppointmentsByDate(date) {
        return await this.makeRequest(`/agendamentos/data/${date}`);
    }

    async getAppointmentsByProfessional(professionalId, date = null) {
        let endpoint = `/agendamentos/profissional/${professionalId}`;
        if (date) {
            endpoint += `?data=${date}`;
        }
        return await this.makeRequest(endpoint);
    }

    async updateAppointment(id, appointmentData) {
        return await this.makeRequest(`/agendamento/${id}`, 'PUT', appointmentData);
    }

    async deleteAppointment(id) {
        return await this.makeRequest(`/agendamento/${id}`, 'DELETE');
    }

    // ================================ STATUS DA API ================================
    async checkAPIStatus() {
        return await this.makeRequest('');
    }

    async healthCheck() {
        return await this.makeRequest('/health');
    }
}

// Instância global da API
const myBiaAPI = new MyBiaAPI();

// Gerenciador de Agendamentos - Integrado com a interface
class AppointmentManager {
    constructor() {
        this.selectedService = null;
        this.selectedDate = null;
        this.selectedTime = null;
        this.clientData = null;
        this.professionalId = 1; // ID do profissional padrão
    }

    // Inicializar dados necessários
    async initialize() {
        try {
            // Verificar status da API
            await myBiaAPI.checkAPIStatus();
            console.log('✅ API conectada com sucesso');

            // Carregar serviços disponíveis
            const services = await this.loadServices();
            console.log('📋 Serviços carregados:', services?.length || 0);

            // Carregar horários disponíveis
            const schedules = await this.loadAvailableSchedules();
            console.log('⏰ Horários carregados:', schedules?.length || 0);
            
            // Carregar profissionais
            const professionals = await this.loadProfessionals();
            console.log('👥 Profissionais carregados:', professionals?.length || 0);

            return true;
        } catch (error) {
            console.error('❌ Erro ao conectar com a API:', error);
            this.showError('Erro de conexão com o servidor. Tente novamente mais tarde.');
            return false;
        }
    }
    
    // Carregar profissionais
    async loadProfessionals() {
        try {
            const response = await myBiaAPI.getProfessionals();
            if (response.status && response.profissionais) {
                console.log('Profissionais carregados:', response.profissionais);
                // Definir primeiro profissional como padrão se não houver um definido
                if (response.profissionais.length > 0 && !this.professionalId) {
                    this.professionalId = response.profissionais[0].id;
                }
                return response.profissionais;
            }
        } catch (error) {
            console.error('Erro ao carregar profissionais:', error);
            // Usar profissional padrão em caso de erro
            this.professionalId = 1;
        }
        return [];
    }

    // Carregar serviços do backend
    async loadServices() {
        try {
            const response = await myBiaAPI.getServices();
            if (response.status && response.servicos) {
                console.log('Serviços carregados:', response.servicos);
                
                // Atualizar cache de serviços
                SERVICES_CACHE = response.servicos;
                
                // Atualizar mapeamento dinâmico
                this.updateServicesMapping(response.servicos);
                
                return response.servicos;
            }
        } catch (error) {
            console.error('Erro ao carregar serviços:', error);
            // Se falhar, criar serviços padrão
            await this.createDefaultServices();
        }
    }
    
    // Atualizar mapeamento de serviços dinamicamente
    updateServicesMapping(servicos) {
        servicos.forEach(servico => {
            const serviceName = this.getServiceKeyByName(servico.nome_servico);
            if (serviceName) {
                SERVICES_MAP[serviceName] = {
                    id: servico.id,
                    name: servico.nome_servico,
                    duration: servico.duracao,
                    price: parseFloat(servico.preco)
                };
            }
        });
        console.log('Mapeamento de serviços atualizado:', SERVICES_MAP);
    }
    
    // Obter chave de serviço pelo nome
    getServiceKeyByName(nomeServico) {
        const mapping = {
            'Extensão de Cílios Volume Russo': 'Volume Russo',
            'Extensão de Cílios Fio a Fio': 'Fio a Fio', 
            'Extensão de Cílios Volume Brasileiro': 'Volume Brasileiro',
            'Extensão de Cílios Volume Molhado': 'Volume Molhado',
            'Extensão de Cílios Volume Híbrido': 'Volume Híbrido',
            'Extensão de Cílios Volume Egípcio': 'Volume Egípcio',
            'Extensão de Cílios Volume 4D': 'Volume 4D'
        };
        return mapping[nomeServico] || null;
    }

    // Criar serviços padrão se não existirem
    async createDefaultServices() {
        const defaultServices = [
            { nome_servico: 'Extensão de Cílios Volume Russo', preco: 280.00, duracao: 90, descricao: 'Técnica de extensão que aplica múltiplos fios sintéticos em cada cílio natural' },
            { nome_servico: 'Extensão de Cílios Fio a Fio', preco: 230.00, duracao: 90, descricao: 'Extensão onde um fio sintético é colado individualmente em cada cílio natural' },
            { nome_servico: 'Extensão de Cílios Volume Brasileiro', preco: 260.00, duracao: 90, descricao: 'Técnica que utiliza fios em formato de leque mais aberto e fino' },
            { nome_servico: 'Extensão de Cílios Volume Molhado', preco: 310.00, duracao: 90, descricao: 'Técnica que simula o efeito de cílios aglutinados como se estivessem molhados' },
            { nome_servico: 'Extensão de Cílios Volume Híbrido', preco: 280.00, duracao: 90, descricao: 'Combina o método fio a fio com o volume russo' },
            { nome_servico: 'Extensão de Cílios Volume Egípcio', preco: 280.00, duracao: 90, descricao: 'Técnica que usa fios pré-fabricados em formato de V' },
            { nome_servico: 'Extensão de Cílios Volume 4D', preco: 260.00, duracao: 90, descricao: 'Técnica de volume com 4 dimensões para efeito dramático' }
        ];

        for (const service of defaultServices) {
            try {
                await myBiaAPI.createService(service);
                console.log(`Serviço criado: ${service.nome_servico}`);
            } catch (error) {
                console.error(`Erro ao criar serviço ${service.nome_servico}:`, error);
            }
        }
    }

    // Carregar horários disponíveis
    async loadAvailableSchedules() {
        try {
            const response = await myBiaAPI.getActiveSchedules();
            if (response.status && response.horarios) {
                console.log('Horários disponíveis:', response.horarios);
                return response.horarios;
            }
        } catch (error) {
            console.error('Erro ao carregar horários:', error);
        }
    }

    // Buscar horários disponíveis por data
    async getAvailableTimesByDate(date) {
        try {
            // Converter data para o dia da semana
            const dayOfWeek = this.getDayOfWeek(date);
            const response = await myBiaAPI.getAvailableSchedulesByDay(dayOfWeek);
            
            if (response.status && response.horarios) {
                // Filtrar horários já agendados
                const appointments = await myBiaAPI.getAppointmentsByDate(date);
                const bookedTimes = appointments.agendamentos ? 
                    appointments.agendamentos.map(apt => apt.horario) : [];
                
                // Retornar apenas horários livres
                return response.horarios.filter(schedule => 
                    !bookedTimes.includes(schedule.horario_inicio)
                );
            }
            return [];
        } catch (error) {
            console.error('Erro ao buscar horários por data:', error);
            return [];
        }
    }

    // Criar agendamento
    async createAppointment(appointmentData) {
        try {
            console.log('📝 Iniciando criação de agendamento:', appointmentData);
            
            // 1. Primeiro, criar cliente
            const clientData = {
                nome: appointmentData.cliente.nome,
                telefone: appointmentData.cliente.telefone,
                email: appointmentData.cliente.email,
                data_cadastro: new Date().toISOString().split('T')[0]
            };
            
            console.log('👤 Criando cliente:', clientData);
            const clientResponse = await myBiaAPI.createClient(clientData);
            
            if (!clientResponse.status || !clientResponse.cliente) {
                throw new Error('Erro ao criar cliente: ' + (clientResponse.message || 'Cliente não retornado'));
            }
            
            const clientId = clientResponse.cliente.id;
            console.log('✅ Cliente criado com ID:', clientId);

            // 2. Buscar ID do serviço
            const serviceId = this.getServiceIdByName(appointmentData.servico);
            if (!serviceId) {
                throw new Error('Serviço não encontrado: ' + appointmentData.servico);
            }
            console.log('🔧 Serviço encontrado com ID:', serviceId);

            // 3. Criar agendamento com estrutura exata da API
            const agendamento = {
                id_cliente: clientId,
                id_servico: serviceId,
                id_profissional: this.professionalId, // ID do profissional padrão
                data_agendamento: appointmentData.data,
                horario: appointmentData.horario,
                status: 'agendado',
                observacoes: appointmentData.observacoes || ''
            };
            
            console.log('📅 Criando agendamento:', agendamento);
            const response = await myBiaAPI.createAppointment(agendamento);
            
            if (response.status && response.agendamento) {
                console.log('✅ Agendamento criado com sucesso:', response.agendamento);
                return response;
            } else {
                throw new Error(response.message || 'Erro ao criar agendamento na API');
            }
        } catch (error) {
            console.error('❌ Erro detalhado ao criar agendamento:', error);
            
            // Tratar erros específicos
            if (error.message && error.message.includes('Cliente')) {
                throw new Error('Erro ao processar dados do cliente. Verifique as informações.');
            } else if (error.message && error.message.includes('Serviço')) {
                throw new Error('Serviço selecionado não encontrado no sistema.');
            } else if (error.message && error.message.includes('horário')) {
                throw new Error('Horário não está mais disponível. Escolha outro horário.');
            } else {
                throw new Error('Erro no servidor: ' + (error.message || 'Tente novamente'));
            }
        }
    }

    // Utilitários
    getServiceIdByName(serviceName) {
        // Primeiro tentar no mapeamento local
        const serviceMap = SERVICES_MAP[serviceName];
        if (serviceMap) {
            return serviceMap.id;
        }
        
        // Se não encontrou, buscar no cache da API
        if (SERVICES_CACHE) {
            const service = SERVICES_CACHE.find(s => {
                return s.nome_servico.includes(serviceName) || 
                       serviceName.includes(s.nome_servico.split(' ').pop()) ||
                       this.normalizeServiceName(s.nome_servico) === this.normalizeServiceName(serviceName);
            });
            
            if (service) {
                console.log('🔍 Serviço encontrado no cache:', service);
                return service.id;
            }
        }
        
        console.error('❌ Serviço não encontrado:', serviceName);
        console.log('Serviços disponíveis:', Object.keys(SERVICES_MAP));
        return null;
    }
    
    // Normalizar nome de serviço para comparação
    normalizeServiceName(name) {
        return name.toLowerCase()
                  .replace(/extensão de cílios/g, '')
                  .replace(/volume/g, '')
                  .trim();
    }

    getDayOfWeek(date) {
        const days = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
        const dateObj = new Date(date);
        return days[dateObj.getDay()];
    }

    formatDate(date) {
        return new Date(date).toLocaleDateString('pt-BR');
    }

    formatTime(time) {
        return time.substring(0, 5); // Remove segundos se houver
    }

    // Mostrar erro na interface
    showError(message) {
        // Implementar notificação de erro na interface
        console.error('Erro:', message);
        // Pode ser expandido para mostrar toast/alert na tela
    }

    // Mostrar sucesso na interface
    showSuccess(message) {
        // Implementar notificação de sucesso na interface
        console.log('Sucesso:', message);
        // Pode ser expandido para mostrar toast/alert na tela
    }
}

// Instância global do gerenciador de agendamentos
const appointmentManager = new AppointmentManager();

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🚀 Inicializando integração com API...');
    
    // Aguardar um pouco para garantir que outros scripts carregaram
    setTimeout(async () => {
        const initialized = await appointmentManager.initialize();
        if (initialized) {
            console.log('✅ Sistema de agendamento inicializado com sucesso');
            // Aqui pode adicionar lógica adicional após inicialização
        }
    }, 1000);
});

// Exportar para uso global
window.MyBiaAPI = MyBiaAPI;
window.appointmentManager = appointmentManager;
window.myBiaAPI = myBiaAPI;

console.log('📡 Sistema de integração MyBia carregado!');