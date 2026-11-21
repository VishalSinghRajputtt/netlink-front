/**
 * Netlink Theme Toggle Engine (Dark / Light Mode)
 * Saves preference in localStorage ('netlink-theme')
 * Default: Dark Mode (with glow features)
 */

(function initTheme() {
    // Check saved theme or default to 'dark' as requested
    const savedTheme = localStorage.getItem('netlink-theme');
    const theme = savedTheme ? savedTheme : 'dark';
    
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
        document.documentElement.classList.add('dark-theme');
    } else {
        document.documentElement.classList.remove('dark-theme');
    }
})();

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    if (newTheme === 'dark') {
        document.documentElement.classList.add('dark-theme');
    } else {
        document.documentElement.classList.remove('dark-theme');
    }
    
    try {
        localStorage.setItem('netlink-theme', newTheme);
    } catch (e) {
        console.warn('Could not save theme to localStorage:', e);
    }
    
    updateThemeUI(newTheme);
}

function updateThemeUI(theme) {
    const isDark = theme === 'dark';
    
    // Update all toggle buttons
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    });
    
    // Update header/nav logo images (leave footer-logo as white)
    const headerLogos = document.querySelectorAll('header .logo-img, nav .logo-img, nav .header-logo, .sidebar-header .logo-img');
    headerLogos.forEach(img => {
        img.src = isDark ? 'logo-white.png' : 'logo.png';
    });

    // Fallback for any other logo-img not in footer
    document.querySelectorAll('.logo-img:not(.footer-logo)').forEach(img => {
        if (!img.closest('footer')) {
            img.src = isDark ? 'logo-white.png' : 'logo.png';
        }
    });
}

// Sync UI once DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        updateThemeUI(currentTheme);
    });
} else {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    updateThemeUI(currentTheme);
}
