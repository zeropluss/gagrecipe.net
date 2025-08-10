// GAG Recipe - Main JavaScript
class GAGRecipeApp {
  constructor() {
    this.init();
  }

  init() {
    this.setupMobileMenu();
    this.setupNavigation();
    this.setupFilters();
    this.setupSearch();
    this.setupAnimations();
    this.setupLazyLoading();
    this.setupBackToTop();
    this.setupSmoothScrolling();
  }

  // Mobile Menu Toggle
  setupMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.nav-menu');

    if (toggle && menu) {
      // 防止快速点击导致的抖动
      let isToggling = false;
      
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        
        if (isToggling) return;
        isToggling = true;
        
        menu.classList.toggle('active');
        toggle.textContent = menu.classList.contains('active') ? '✕' : '☰';
        
        // 短暂延迟后重置标志
        setTimeout(() => {
          isToggling = false;
        }, 300);
      });

      // 点击菜单外部时关闭菜单
      document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
          menu.classList.remove('active');
          toggle.textContent = '☰';
        }
      });
    }
  }

  // Navigation Enhancement
  setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      // 防抖动处理
      let clickTimeout;
      
      link.addEventListener('click', (e) => {
        // 清除之前的超时
        if (clickTimeout) {
          clearTimeout(clickTimeout);
        }
        
        // 添加点击反馈
        link.style.transform = 'translateY(0) translateZ(0)';
        
        // 短暂延迟后恢复
        clickTimeout = setTimeout(() => {
          link.style.transform = '';
        }, 150);
        
        // 如果是移动端，关闭菜单
        const menu = document.querySelector('.nav-menu');
        const toggle = document.querySelector('.mobile-menu-toggle');
        if (menu && menu.classList.contains('active')) {
          menu.classList.remove('active');
          if (toggle) toggle.textContent = '☰';
        }
      });

      // 防止双击选中文本
      link.addEventListener('selectstart', (e) => {
        e.preventDefault();
      });
    });
  }

  // Recipe Filters
  setupFilters() {
    const filterButton = document.querySelector('.filter-button');
    const difficultyFilter = document.querySelector('#difficulty-filter');
    const timeFilter = document.querySelector('#time-filter');
    const searchInput = document.querySelector('#recipe-search');

    if (filterButton) {
      filterButton.addEventListener('click', () => {
        this.applyFilters();
      });
    }

    // Real-time search
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchRecipes(e.target.value);
      });
    }
  }

  applyFilters() {
    const difficulty = document.querySelector('#difficulty-filter')?.value || 'all';
    const time = document.querySelector('#time-filter')?.value || 'all';
    const recipes = document.querySelectorAll('.recipe-card');

    recipes.forEach(recipe => {
      let show = true;

      // Difficulty filter
      if (difficulty !== 'all') {
        const recipeDifficulty = recipe.dataset.difficulty;
        if (recipeDifficulty !== difficulty) {
          show = false;
        }
      }

      // Time filter
      if (time !== 'all') {
        const recipeTime = parseInt(recipe.dataset.time);
        switch (time) {
          case 'quick':
            if (recipeTime > 5) show = false;
            break;
          case 'medium':
            if (recipeTime <= 5 || recipeTime > 7) show = false;
            break;
          case 'long':
            if (recipeTime <= 7) show = false;
            break;
        }
      }

      recipe.style.display = show ? 'block' : 'none';
    });

    this.updateResultsCount();
  }

  searchRecipes(query) {
    const recipes = document.querySelectorAll('.recipe-card');
    const searchTerm = query.toLowerCase();

    recipes.forEach(recipe => {
      const title = recipe.querySelector('.card-title')?.textContent.toLowerCase() || '';
      const ingredients = recipe.querySelector('.recipe-ingredients')?.textContent.toLowerCase() || '';
      
      const matches = title.includes(searchTerm) || ingredients.includes(searchTerm);
      recipe.style.display = matches ? 'block' : 'none';
    });

    this.updateResultsCount();
  }

  updateResultsCount() {
    const visibleRecipes = document.querySelectorAll('.recipe-card:not([style*="display: none"])');
    const countElement = document.querySelector('.results-count');
    
    if (countElement) {
      countElement.textContent = `Showing ${visibleRecipes.length} recipes`;
    }
  }

  // Search Functionality
  setupSearch() {
    const searchForm = document.querySelector('.search-form');
    
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchForm.querySelector('input').value;
        this.performSearch(query);
      });
    }
  }

  performSearch(query) {
    // Implement search functionality
    console.log('Searching for:', query);
  }

  // Scroll Animations
  setupAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.card, .section').forEach(el => {
      observer.observe(el);
    });
  }

  // Lazy Loading for Images
  setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src], img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          
          // Handle data-src lazy loading
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          
          // Add loaded class for animations
          img.classList.add('loaded');
          img.classList.remove('lazy');
          
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.1
    });

    images.forEach(img => {
      img.classList.add('lazy');
      imageObserver.observe(img);
    });
  }

  // Back to Top Button
  setupBackToTop() {
    // Create back to top button if it doesn't exist
    let backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) {
      backToTopBtn = document.createElement('button');
      backToTopBtn.className = 'back-to-top';
      backToTopBtn.innerHTML = '↑';
      backToTopBtn.setAttribute('aria-label', 'Back to top');
      document.body.appendChild(backToTopBtn);
    }

    // Show/hide button based on scroll position
    window.addEventListener('scroll', Utils.throttle(() => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, 100));

    // Smooth scroll to top when clicked
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Smooth Scrolling for Anchor Links
  setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// Recipe Data Management
class RecipeManager {
  constructor() {
    this.recipes = this.loadRecipes();
  }

  loadRecipes() {
    // This would typically load from an API or JSON file
    return [
      {
        id: 'burger',
        name: 'Burger',
        difficulty: 'hard',
        time: 10,
        ingredients: ['Pepper', 'Corn', 'Tomato'],
        rarity: 'Legendary',
        description: 'A delicious burger recipe from Grow a Garden game'
      },
      {
        id: 'pizza',
        name: 'Pizza',
        difficulty: 'medium',
        time: 7,
        ingredients: ['Tomato', 'Corn', 'Pepper'],
        rarity: 'Rare',
        description: 'Classic pizza recipe with game ingredients'
      },
      {
        id: 'sushi',
        name: 'Sushi',
        difficulty: 'medium',
        time: 7,
        ingredients: ['Bamboo', 'Corn'],
        rarity: 'Normal',
        description: 'Traditional sushi made with bamboo and corn'
      },
      {
        id: 'ice-cream',
        name: 'Ice Cream',
        difficulty: 'easy',
        time: 5,
        ingredients: ['Corn', 'Watermelon'],
        rarity: 'Uncommon',
        description: 'Sweet ice cream perfect for hot days'
      },
      {
        id: 'cake',
        name: 'Cake',
        difficulty: 'hard',
        time: 8,
        ingredients: ['Kiwi', 'Banana'],
        rarity: 'Legendary',
        description: 'Delightful cake with tropical fruits'
      }
    ];
  }

  getRecipe(id) {
    return this.recipes.find(recipe => recipe.id === id);
  }

  getRecipesByDifficulty(difficulty) {
    return this.recipes.filter(recipe => recipe.difficulty === difficulty);
  }

  searchRecipes(query) {
    const searchTerm = query.toLowerCase();
    return this.recipes.filter(recipe => 
      recipe.name.toLowerCase().includes(searchTerm) ||
      recipe.ingredients.some(ingredient => 
        ingredient.toLowerCase().includes(searchTerm)
      )
    );
  }
}

// Utility Functions
class Utils {
  static formatTime(minutes) {
    return `${minutes} min`;
  }

  static getDifficultyClass(difficulty) {
    return `difficulty-${difficulty.toLowerCase()}`;
  }

  static capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  static throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// SEO and Analytics
class SEOManager {
  static updatePageTitle(title) {
    document.title = title;
  }

  static updateMetaDescription(description) {
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }

  static addStructuredData(data) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  const app = new GAGRecipeApp();
  window.recipeManager = new RecipeManager();
  
  // Add some global utilities
  window.utils = Utils;
  window.seoManager = SEOManager;
});

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GAGRecipeApp, RecipeManager, Utils, SEOManager };
}
