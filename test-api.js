// Teste da API para verificar funcionamento
async function testAPI() {
    const API_BASE = 'http://localhost:8080/v1';
    
    try {
        console.log('🧪 Testando API...');
        
        // 1. Testar status da API
        const statusResponse = await fetch(`${API_BASE}`);
        const statusData = await statusResponse.json();
        console.log('✅ Status da API:', statusData);
        
        // 2. Testar criação de cliente
        const clientData = {
            nome: 'Cliente Teste',
            telefone: '11999999999',
            email: 'teste@email.com',
            data_cadastro: '2025-11-26'
        };
        
        const clientResponse = await fetch(`${API_BASE}/cliente`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(clientData)
        });
        
        const clientResult = await clientResponse.json();
        console.log('👤 Resultado criação cliente:', clientResult);
        
        if (clientResult.status && clientResult.cliente) {
            // 3. Testar criação de agendamento
            const appointmentData = {
                id_cliente: clientResult.cliente.id,
                id_servico: 1, // Volume Russo
                id_profissional: 1,
                data_agendamento: '2025-11-27',
                horario: '15:30:00',
                status: 'agendado',
                observacoes: 'Teste de agendamento'
            };
            
            const appointmentResponse = await fetch(`${API_BASE}/agendamento`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(appointmentData)
            });
            
            const appointmentResult = await appointmentResponse.json();
            console.log('📅 Resultado criação agendamento:', appointmentResult);
        }
        
    } catch (error) {
        console.error('❌ Erro no teste:', error);
    }
}

// Executar teste quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(testAPI, 2000); // Aguardar 2 segundos após carregamento
});