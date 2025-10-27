// ===============================
// Nebula i18n (Internationalization) v6.0
// Suporte multilíngue
// ===============================

const translations = {
  pt: {
    placeholder: "Digite sua mensagem ou descreva a tela para análise...",
    send: "✈️ Enviar",
    clear: "🗑️ Limpar",
    newTask: "New Task",
    search: "Search",
    library: "Library",
    allTasks: "All Tasks",
    shareNebula: "Share Nebula",
    getCredits: "Get 500 credits",
    scrumbanBoard: "Scrumban Board",
    todo: "A Fazer",
    blocked: "Impedimento",
    inprogress: "Em Progresso",
    done: "Finalizado",
    searchTasks: "Buscar tarefas...",
    gherkin: "Gherkin",
    tests: "Testes",
    completed: "Concluídos",
    libraryTitle: "Library - All Tasks",
    clearHistoryConfirm: "Tem certeza que deseja limpar o histórico de conversa?",
    historyCleared: "🌌 <strong>Histórico limpo!</strong><br>Iniciamos uma nova conversa. Como posso ajudar?",
    connectionError: "⚠️ <strong>Erro de Conexão</strong><br>Não consegui conectar ao servidor. Verifique se o backend está rodando.",
    invalidMessage: "Por favor, envie uma mensagem válida.",
    greeting: "👋 <strong>Olá! Sou a Nebula Agent v6.0</strong><br>Sou uma assistente inteligente especializada em automação de testes e geração de cenários Gherkin.<br>Como posso ajudar você hoje?"
  },
  en: {
    placeholder: "Type your message or describe the screen for analysis...",
    send: "✈️ Send",
    clear: "🗑️ Clear",
    newTask: "New Task",
    search: "Search",
    library: "Library",
    allTasks: "All Tasks",
    shareNebula: "Share Nebula",
    getCredits: "Get 500 credits",
    scrumbanBoard: "Scrumban Board",
    todo: "To Do",
    blocked: "Blocked",
    inprogress: "In Progress",
    done: "Done",
    searchTasks: "Search tasks...",
    gherkin: "Gherkin",
    tests: "Tests",
    completed: "Completed",
    libraryTitle: "Library - All Tasks",
    clearHistoryConfirm: "Are you sure you want to clear the conversation history?",
    historyCleared: "🌌 <strong>History cleared!</strong><br>We started a new conversation. How can I help?",
    connectionError: "⚠️ <strong>Connection Error</strong><br>I couldn't connect to the server. Check if the backend is running.",
    invalidMessage: "Please send a valid message.",
    greeting: "👋 <strong>Hello! I'm Nebula Agent v6.0</strong><br>I'm an intelligent assistant specialized in test automation and Gherkin scenario generation.<br>How can I help you today?"
  },
  es: {
    placeholder: "Escribe tu mensaje o describe la pantalla para análisis...",
    send: "✈️ Enviar",
    clear: "🗑️ Limpiar",
    newTask: "Nueva Tarea",
    search: "Buscar",
    library: "Biblioteca",
    allTasks: "Todas las Tareas",
    shareNebula: "Compartir Nebula",
    getCredits: "Obtener 500 créditos",
    scrumbanBoard: "Tablero Scrumban",
    todo: "Por Hacer",
    blocked: "Bloqueado",
    inprogress: "En Progreso",
    done: "Hecho",
    searchTasks: "Buscar tareas...",
    gherkin: "Gherkin",
    tests: "Pruebas",
    completed: "Completado",
    libraryTitle: "Biblioteca - Todas las Tareas",
    clearHistoryConfirm: "¿Estás seguro de que deseas limpiar el historial de conversación?",
    historyCleared: "🌌 <strong>¡Historial limpiado!</strong><br>Iniciamos una nueva conversación. ¿Cómo puedo ayudarte?",
    connectionError: "⚠️ <strong>Error de Conexión</strong><br>No pude conectarme al servidor. Verifica si el backend está en ejecución.",
    invalidMessage: "Por favor, envía un mensaje válido.",
    greeting: "👋 <strong>¡Hola! Soy Nebula Agent v6.0</strong><br>Soy una asistente inteligente especializada en automatización de pruebas y generación de escenarios Gherkin.<br>¿Cómo puedo ayudarte hoy?"
  }
};

// Detectar idioma do navegador
function getDefaultLanguage() {
  const browserLang = navigator.language || navigator.userLanguage;
  const langCode = browserLang.split('-')[0].toLowerCase();
  return translations[langCode] ? langCode : 'pt';
}

let currentLanguage = getDefaultLanguage();

function t(key) {
  return translations[currentLanguage][key] || translations['pt'][key] || key;
}

function updateUILanguage() {
  const userInput = document.getElementById("userInput");
  if (userInput) {
    userInput.placeholder = t('placeholder');
  }
  
  const sendBtn = document.getElementById("sendBtn");
  if (sendBtn) {
    sendBtn.textContent = t('send');
  }
  
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");
  if (clearHistoryBtn) {
    clearHistoryBtn.textContent = t('clear');
  }
}

function changeLanguage(langCode) {
  if (translations[langCode]) {
    currentLanguage = langCode;
    updateUILanguage();
    console.log(`✅ Idioma alterado para: ${langCode}`);
  }
}

