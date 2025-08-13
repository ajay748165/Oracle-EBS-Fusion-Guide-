document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    
    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            contentSections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
    
    // Smooth scrolling for anchor links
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
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.system-card, .usage-card, .integration-card, .tool-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add click-to-copy functionality for code blocks
    const codeBlocks = document.querySelectorAll('.code-block');
    codeBlocks.forEach(block => {
        block.style.cursor = 'pointer';
        block.title = 'Click to copy';
        
        block.addEventListener('click', function() {
            const text = this.textContent;
            navigator.clipboard.writeText(text).then(() => {
                // Show feedback
                const originalBg = this.style.backgroundColor;
                this.style.backgroundColor = '#d4edda';
                this.style.borderColor = '#c3e6cb';
                
                setTimeout(() => {
                    this.style.backgroundColor = originalBg;
                    this.style.borderColor = '#e9ecef';
                }, 1000);
            });
        });
    });
    
    // Progressive disclosure for complex sections
    const toggleButtons = document.querySelectorAll('[data-toggle]');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-toggle');
            const target = document.getElementById(targetId);
            
            if (target) {
                target.style.display = target.style.display === 'none' ? 'block' : 'none';
                this.textContent = target.style.display === 'none' ? 'Show Details' : 'Hide Details';
            }
        });
    });
    
    // Add search functionality
    function addSearchFunctionality() {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <div class="search-box">
                <input type="text" id="searchInput" placeholder="Search content..." />
                <i class="fas fa-search"></i>
            </div>
        `;
        
        // Add search styles
        const searchStyles = `
            .search-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 1000;
            }
            
            .search-box {
                position: relative;
                display: flex;
                align-items: center;
            }
            
            #searchInput {
                padding: 10px 40px 10px 15px;
                border: 2px solid #667eea;
                border-radius: 25px;
                outline: none;
                width: 250px;
                font-size: 14px;
                transition: all 0.3s ease;
            }
            
            #searchInput:focus {
                box-shadow: 0 0 10px rgba(102, 126, 234, 0.3);
            }
            
            .search-box i {
                position: absolute;
                right: 15px;
                color: #667eea;
            }
            
            .highlight {
                background-color: yellow;
                padding: 2px 4px;
                border-radius: 3px;
            }
            
            @media (max-width: 768px) {
                .search-container {
                    position: relative;
                    top: auto;
                    right: auto;
                    margin: 20px 0;
                    text-align: center;
                }
                
                #searchInput {
                    width: 100%;
                    max-width: 300px;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = searchStyles;
        document.head.appendChild(styleSheet);
        
        document.body.appendChild(searchContainer);
        
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const searchTerm = this.value.toLowerCase().trim();
                
                if (searchTerm.length > 2) {
                    highlightSearchResults(searchTerm);
                } else {
                    clearHighlights();
                }
            }, 300);
        });
    }
    
    function highlightSearchResults(searchTerm) {
        clearHighlights();
        
        const walker = document.createTreeWalker(
            document.querySelector('main'),
            NodeFilter.SHOW_TEXT,
            null,
            false
        );
        
        const textNodes = [];
        let node;
        
        while (node = walker.nextNode()) {
            if (node.textContent.toLowerCase().includes(searchTerm)) {
                textNodes.push(node);
            }
        }
        
        textNodes.forEach(textNode => {
            const parent = textNode.parentNode;
            const text = textNode.textContent;
            const regex = new RegExp(`(${searchTerm})`, 'gi');
            const highlightedText = text.replace(regex, '<span class="highlight">$1</span>');
            
            const wrapper = document.createElement('span');
            wrapper.innerHTML = highlightedText;
            parent.replaceChild(wrapper, textNode);
        });
    }
    
    function clearHighlights() {
        const highlights = document.querySelectorAll('.highlight');
        highlights.forEach(highlight => {
            const parent = highlight.parentNode;
            parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
            parent.normalize();
        });
    }
    
    // Initialize search functionality
    addSearchFunctionality();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Escape to clear search
        if (e.key === 'Escape') {
            const searchInput = document.getElementById('searchInput');
            if (searchInput && document.activeElement === searchInput) {
                searchInput.value = '';
                clearHighlights();
                searchInput.blur();
            }
        }
    });
    
    // Add print functionality
    function addPrintStyles() {
        const printStyles = `
            @media print {
                .navigation, .search-container, .footer {
                    display: none !important;
                }
                
                .content-section {
                    display: block !important;
                    page-break-inside: avoid;
                }
                
                .system-card, .usage-card, .integration-card {
                    break-inside: avoid;
                    box-shadow: none;
                    border: 1px solid #ddd;
                }
                
                .hero {
                    background: #667eea !important;
                    -webkit-print-color-adjust: exact;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = printStyles;
        document.head.appendChild(styleSheet);
    }
    
    addPrintStyles();
    
    // Add loading animation for dynamic content
    function showLoading(element) {
        element.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
    }
    
    function hideLoading(element, content) {
        element.innerHTML = content;
    }
    
    // Add tooltips for technical terms
    const technicalTerms = {
        'EBS': 'E-Business Suite - Oracle\'s integrated suite of business applications',
        'Fusion': 'Oracle Fusion Applications - Oracle\'s cloud-based enterprise applications',
        'OIC': 'Oracle Integration Cloud - Oracle\'s cloud-based integration platform',
        'HCM': 'Human Capital Management - HR and workforce management applications',
        'ERP': 'Enterprise Resource Planning - Business process management software',
        'CX': 'Customer Experience - Customer relationship management applications',
        'SCM': 'Supply Chain Management - Supply chain and logistics applications'
    };
    
    function addTooltips() {
        Object.keys(technicalTerms).forEach(term => {
            const regex = new RegExp(`\\b${term}\\b`, 'g');
            const walker = document.createTreeWalker(
                document.querySelector('main'),
                NodeFilter.SHOW_TEXT,
                null,
                false
            );
            
            const textNodes = [];
            let node;
            
            while (node = walker.nextNode()) {
                if (regex.test(node.textContent)) {
                    textNodes.push(node);
                }
            }
            
            textNodes.forEach(textNode => {
                const parent = textNode.parentNode;
                const text = textNode.textContent;
                const tooltipText = text.replace(regex, `<span class="tooltip" title="${technicalTerms[term]}">${term}</span>`);
                
                if (tooltipText !== text) {
                    const wrapper = document.createElement('span');
                    wrapper.innerHTML = tooltipText;
                    parent.replaceChild(wrapper, textNode);
                }
            });
        });
        
        // Add tooltip styles
        const tooltipStyles = `
            .tooltip {
                border-bottom: 1px dotted #667eea;
                cursor: help;
                position: relative;
            }
            
            .tooltip:hover::after {
                content: attr(title);
                position: absolute;
                bottom: 100%;
                left: 50%;
                transform: translateX(-50%);
                background: #333;
                color: white;
                padding: 8px 12px;
                border-radius: 4px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            }
            
            .tooltip:hover::before {
                content: '';
                position: absolute;
                bottom: 100%;
                left: 50%;
                transform: translateX(-50%);
                border: 5px solid transparent;
                border-top-color: #333;
                margin-bottom: -5px;
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = tooltipStyles;
        document.head.appendChild(styleSheet);
    }
    
    // Initialize tooltips after a short delay to ensure DOM is ready
    setTimeout(addTooltips, 1000);
});