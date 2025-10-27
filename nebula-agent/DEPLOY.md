# Guia de Deploy - Nebula Agent v6.0

## Deploy no Render

### Pré-requisitos
- Conta no [Render.com](https://render.com)
- Repositório Git (GitHub, GitLab, ou Gitea)

### Passos para Deploy

1. **Preparar o Repositório**
   - Faça push do código para seu repositório Git
   - Certifique-se de que o arquivo `render.yaml` está na raiz do projeto

2. **Conectar ao Render**
   - Acesse [Render.com](https://render.com)
   - Clique em "New +" e selecione "Web Service"
   - Conecte seu repositório Git
   - Selecione a branch desejada

3. **Configurar o Serviço**
   - **Name**: `nebula-agent` (ou seu nome preferido)
   - **Runtime**: Python 3.11
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python application.py`
   - **Environment Variables**:
     - `OPENAI_API_KEY`: Sua chave da API OpenAI
     - `ALLOWED_ORIGINS`: `*` (ou seu domínio específico)
     - `PORT`: `8000`

4. **Deploy**
   - Clique em "Create Web Service"
   - Aguarde o build e deploy completar
   - Seu aplicativo estará disponível em `https://nebula-agent-xxxxx.onrender.com`

## Configuração Local

### Instalação

```bash
# Clone o repositório
git clone <seu-repositorio>
cd nebula-agent

# Crie um ambiente virtual
python -m venv venv
source venv/bin/activate  # No Windows: venv\Scripts\activate

# Instale as dependências
pip install -r requirements.txt
```

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
OPENAI_API_KEY=sua_chave_aqui
ALLOWED_ORIGINS=*
PORT=8000
```

### Executar Localmente

```bash
python application.py
```

O servidor estará disponível em `http://localhost:8000`

## Recursos Principais

- ✅ Interface responsiva com sidebar expansível/minimizável
- ✅ Exibição de créditos e planos
- ✅ Sugestões de uso
- ✅ Suporte multilíngue (PT, EN, ES)
- ✅ Integração com Scrumban Board
- ✅ Chat com IA baseado em OpenAI
- ✅ Histórico de conversas

## Troubleshooting

### Erro: "LLM não disponível"
- Verifique se a `OPENAI_API_KEY` está configurada corretamente
- Certifique-se de que tem saldo na sua conta OpenAI

### Erro de CORS
- Atualize a variável `ALLOWED_ORIGINS` no Render
- Para desenvolvimento local, use `*`
- Para produção, especifique seu domínio

### Porta já em uso
- Altere a variável `PORT` para outra porta disponível
- Padrão: 8000

## Suporte

Para mais informações, visite:
- [Render Documentation](https://render.com/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [OpenAI API Reference](https://platform.openai.com/docs)

