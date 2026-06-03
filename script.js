// ========== 1. MOCK DATA (6+ NOTÍCIAS BASEADAS NO CONTEÚDO DO PDF) ==========
const newsData = [
  {
    id: 1,
    title: "Turismo Rural vs Agroturismo: entenda as diferenças",
    description: "Turismo rural é o guarda-chuva; agroturismo foca na propriedade produtiva. Saiba qual experiência escolher.",
    category: "Conceito",
    date: "02 Jun 2026",
    icon: "fas fa-globe-americas"
  },
  {
    id: 2,
    title: "Agroturismo Ecológico: práticas sustentáveis no campo",
    description: "Agricultura orgânica, conservação de biodiversidade e educação ambiental são pilares do modelo ecológico.",
    category: "Sustentabilidade",
    date: "30 Mai 2026",
    icon: "fas fa-seedling"
  },
  {
    id: 3,
    title: "Paraná: roteiros imperdíveis de agroturismo perto de Curitiba",
    description: "Morretes, Antonina e Colombo (uva e vinho) oferecem vivências únicas na Serra do Mar.",
    category: "Destinos",
    date: "28 Mai 2026",
    icon: "fas fa-mountain"
  },
  {
    id: 4,
    title: "Serra Gaúcha: colheita de uva, morango e kiwi",
    description: "Gramado, Canela e roteiros de imersão na cultura vitivinícola – uma experiência ecológica e deliciosa.",
    category: "Experiência",
    date: "25 Mai 2026",
    icon: "fas fa-wine-bottle"
  },
  {
    id: 5,
    title: "Minas Gerais: circuito do café e queijo artesanal",
    description: "Propriedades do Sul de Minas unem turismo rural e agroturismo com muito sabor e tradição.",
    category: "Gastronomia",
    date: "22 Mai 2026",
    icon: "fas fa-cheese"
  },
  {
    id: 6,
    title: "Atividades típicas: ordenha, queijos e trilhas interpretativas",
    description: "Vivencie o dia a dia na roça: oficinas de permacultura, observação de aves e colheita de frutas.",
    category: "Roteiro",
    date: "19 Mai 2026",
    icon: "fas fa-hiking"
  },
  {
    id: 7,
    title: "Chapada Diamantina e Cerrado Mineiro: ecoturismo e cultura",
    description: "Agroturismo ecológico em cenários impressionantes, com imersão na produção de café e preservação ambiental.",
    category: "Aventura",
    date: "15 Mai 2026",
    icon: "fas fa-water"
  }
];

// ========== 2. RENDERIZAÇÃO DINÂMICA DOS CARDS ==========
function renderNewsCards() {
  const feedContainer = document.getElementById('newsFeed');
  if (!feedContainer) return;

  const cardsHTML = newsData.map(news => `
    <article class="news-card">
      <div class="card-img">
        <i class="${news.icon}"></i>
      </div>
      <div class="card-content">
        <span class="card-category">${news.category}</span>
        <h3 class="card-title">${news.title}</h3>
        <p class="card-desc">${news.description}</p>
        <div class="card-meta">
          <span><i class="far fa-calendar-alt"></i> ${news.date}</span>
          <span><i class="far fa-bookmark"></i> Agroturismo</span>
        </div>
      </div>
    </article>
  `).join('');

  feedContainer.innerHTML = cardsHTML;
}

// ========== 3. MENU HAMBÚRGUER (ABRIR/FECHAR) ==========
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    // Abrir/fechar menu
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      // Alternar ícone (opcional)
      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    // Fechar menu ao clicar em um link (melhor usabilidade)
    const menuLinks = navMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      });
    });

    // Fechar menu ao clicar fora (clique no documento)
    document.addEventListener('click', (event) => {
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }
}

// ========== 4. DARK MODE COM LOCALSTORAGE ==========
function initDarkMode() {
  const darkToggle = document.getElementById('darkModeToggle');
  const isDarkStored = localStorage.getItem('darkMode') === 'true';
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Aplicar tema inicial
  if (isDarkStored || (!('darkMode' in localStorage) && prefersDark)) {
    document.body.classList.add('dark');
    updateDarkModeIcon(true);
  } else {
    document.body.classList.remove('dark');
    updateDarkModeIcon(false);
  }

  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('darkMode', isDark);
      updateDarkModeIcon(isDark);
    });
  }
}

function updateDarkModeIcon(isDark) {
  const toggleBtn = document.getElementById('darkModeToggle');
  if (!toggleBtn) return;
  const icon = toggleBtn.querySelector('i');
  if (isDark) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
}

// ========== 5. INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', () => {
  renderNewsCards();      // Renderiza as 7 notícias (mock)
  initMobileMenu();       // Lógica do menu hambúrguer
  initDarkMode();         // Dark mode + localStorage
});