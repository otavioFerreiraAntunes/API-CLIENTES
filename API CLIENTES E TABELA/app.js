// ============================================================
// APP.JS - Arquivo Principal da Aplicação (SQLite)
// ============================================================

// Importar o Express
const express = require('express');
const app = express();
const PORT = 3000;

// ============================================================
// MIDDLEWARES
// ============================================================

// Middleware para processar JSON no body das requisições
app.use(express.json());

// Middleware para logging (opcional, mas útil para debug)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// ============================================================
// IMPORTAR ROTAS
// ============================================================

// Importar as rotas de clientes (corrigido o caminho)
const clientesRoutes = require('../API CLIENTES E TABELA/src/routes/clientesRoutes');

// ============================================================
// REGISTRAR ROTAS
// ============================================================

// Todas as rotas de clientes ficarão disponíveis em /clientes
app.use('/clientes', clientesRoutes);

// ============================================================
// ROTA RAIZ (Boas-vindas)
// ============================================================

app.get('/', (req, res) => {
    res.json({ 
        mensagem: 'API de Clientes com SQLite - Bem-vindo!',
        versao: '1.0',
        banco: 'SQLite',
        rotas_disponiveis: {
            listar_todos: 'GET /clientes',
            buscar_por_id: 'GET /clientes/:id',
            buscar_por_email: 'GET /clientes/email/:email',
            criar: 'POST /clientes',
            atualizar: 'PUT /clientes/:id',
            deletar: 'DELETE /clientes/:id'
        }
    });
});

// ============================================================
// MIDDLEWARE PARA ROTAS NÃO ENCONTRADAS (404)
// ============================================================

app.use((req, res) => {
    res.status(404).json({
        erro: 'Rota não encontrada',
        mensagem: `A rota ${req.method} ${req.url} não existe`
    });
});

// ============================================================
// MIDDLEWARE PARA TRATAMENTO DE ERROS GLOBAIS
// ============================================================

app.use((err, req, res, next) => {
    console.error('Erro na aplicação:', err);
    res.status(500).json({
        erro: 'Erro interno do servidor',
        mensagem: err.message
    });
});

// ============================================================
// INICIAR O SERVIDOR
// ============================================================

app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('🚀 Servidor rodando!');
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`💾 Banco de Dados: SQLite`);
    console.log(`📂 Arquivo do banco: database.db`);
    console.log('='.repeat(50));
    console.log('='.repeat(50));
});