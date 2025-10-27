// ===============================
// Nebula Sidebar Logic v6.0
// Gerenciamento de expansão/colapso e status de créditos
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.getElementById("mainContent");
    const sidebarToggle = document.getElementById("sidebarToggle");
    const creditsDisplay = document.getElementById("creditsDisplay");
    const planNameDisplay = document.getElementById("planNameDisplay");
    const sidebarFooter = document.querySelector(".sidebar-footer");

    // Função para buscar o status de créditos e plano
    async function fetchBillingStatus() {
        try {
            const response = await fetch(window.location.origin + "/billing/status");
            if (!response.ok) {
                throw new Error("Erro ao buscar status de billing");
            }
            const data = await response.json();
            
            // Atualiza a exibição de créditos
            if (creditsDisplay) {
                creditsDisplay.textContent = `${data.credits} créditos`;
            }

            // Atualiza a exibição do plano
            if (planNameDisplay) {
                planNameDisplay.textContent = data.plan.charAt(0).toUpperCase() + data.plan.slice(1);
            }

        } catch (error) {
            console.error("Erro ao carregar status de billing:", error);
            if (creditsDisplay) {
                creditsDisplay.textContent = "Erro ao carregar";
            }
            if (planNameDisplay) {
                planNameDisplay.textContent = "Erro";
            }
        }
    }

    // Função para alternar o estado da sidebar
    function toggleSidebar() {
        const isCollapsed = sidebar.classList.toggle("collapsed");
        
        // Atualiza o ícone do botão
        sidebarToggle.innerHTML = isCollapsed ? "▶️" : "◀️";
        
        // Esconde ou mostra elementos na sidebar colapsada
        const elementsToHide = document.querySelectorAll(".sidebar-nav .nav-label, .sidebar-title, .plan-selector, .sidebar-history, .sidebar-footer-btn, .sidebar-bottom-icons");
        elementsToHide.forEach(el => {
            el.style.display = isCollapsed ? "none" : "";
        });

        // Ajuste especial para o footer
        if (sidebarFooter) {
            sidebarFooter.style.flexDirection = isCollapsed ? "column" : "row";
        }
        
        // Ajuste especial para o logo
        const logoContainer = document.querySelector(".sidebar-logo-container");
        if (logoContainer) {
            logoContainer.style.margin = isCollapsed ? "0 auto" : "";
        }
    }

    // Event Listeners
    if (sidebarToggle) {
        sidebarToggle.addEventListener("click", toggleSidebar);
    }

    // Inicialização
    fetchBillingStatus();
    
    // Atualiza o status a cada 30 segundos
    setInterval(fetchBillingStatus, 30000);
});
