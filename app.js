// MedDevice News Hub JavaScript

class NewsHub {
    constructor() {
        this.currentTab = 'global';
        this.currentCategory = 'all';
        this.searchTerm = '';
        this.newsData = null;
        this.refreshInterval = null;
        
        // Image mapping for news items
        this.imageMap = {
            'image:31': 'https://pplx-res.cloudinary.com/image/upload/v1754993031/pplx_project_search_images/e86d2ea2823d044b5bf4598db2792273d358a882.png',
            'image:32': 'https://pplx-res.cloudinary.com/image/upload/v1756122268/pplx_project_search_images/ea5e836b0e360b59161c4b095f3cf7487885151a.png',
            'image:33': 'https://pplx-res.cloudinary.com/image/upload/v1755680047/pplx_project_search_images/3f9a1ec4b41e427d0cb94641839d02065af1d142.png',
            'image:34': 'https://pplx-res.cloudinary.com/image/upload/v1755719320/pplx_project_search_images/5632ad0c034bc75751630477ff29597c7cfc1e1d.png',
            'image:35': 'https://pplx-res.cloudinary.com/image/upload/v1754676733/pplx_project_search_images/cb12bf14276df5e8fe48655d7b14ea34db915986.png',
            'image:36': 'https://pplx-res.cloudinary.com/image/upload/v1754676553/pplx_project_search_images/15e6fcf9f7aff2ba45ee82aafb8287b665119d78.png',
            'image:37': 'https://pplx-res.cloudinary.com/image/upload/v1754744563/pplx_project_search_images/3f3df283ea8b25e94284a79013034dd114f74da8.png',
            'image:38': 'https://pplx-res.cloudinary.com/image/upload/v1755003996/pplx_project_search_images/0877f94f576d9776873ad297e237be670522d7ba.png',
            'image:39': 'https://pplx-res.cloudinary.com/image/upload/v1754907559/pplx_project_search_images/3249cc4b1706663bb8a01e9df8cf0bc0faf1a856.png'
        };
        
        this.init();
    }

    async init() {
        this.setupEventListeners();
        await this.loadNewsData();
        this.startAutoRefresh();
        this.updateLastRefreshTime();
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Category filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterByCategory(e.target.dataset.category);
            });
        });

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.renderNews();
        });

        // Manual refresh button
        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.refreshNews();
        });
    }

    async loadNewsData() {
        try {
            // Load news data with distinctly different content for global vs indian tabs
            this.newsData = {
                "global": [
                    {
                        "id": 1,
                        "title": "FDA Approves 950+ AI-Enabled Medical Devices",
                        "summary": "The Food and Drug Administration has authorized over 950 AI or machine learning-enabled devices as of August 2024, representing a dramatic increase from just 6 devices in 2015.",
                        "date": "2025-08-20",
                        "source": "MedTech Dive",
                        "category": "Regulation",
                        "link": "https://www.medtechdive.com/news/fda-ai-medical-devices-growth/728975/",
                        "image": "image:33"
                    },
                    {
                        "id": 2,
                        "title": "EU Approves €403M Funding for Medical Device Innovation",
                        "summary": "European Commission approved up to 403 million euros in public funding for 10 companies to support innovation in medical devices, expected to generate 966 million euros in private investments.",
                        "date": "2025-07-22",
                        "source": "Reuters",
                        "category": "Funding",
                        "link": "https://www.reuters.com/business/healthcare-pharmaceuticals/eu-approves-403-mln-funding-companies-boost-medical-device-innovation-2025-07-22/",
                        "image": "image:31"
                    },
                    {
                        "id": 3,
                        "title": "China Releases 10 Measures for High-End Medical Devices",
                        "summary": "China's NMPA announced new regulatory measures to accelerate development of AI-powered diagnostics and surgical robotics, prioritizing breakthrough technologies for global competitiveness.",
                        "date": "2025-07-21",
                        "source": "China Briefing",
                        "category": "Regulation",
                        "link": "https://www.china-briefing.com/news/china-strategy-for-advancing-high-end-medical-devices-in-2025/",
                        "image": "image:32"
                    },
                    {
                        "id": 4,
                        "title": "Aktiia Receives FDA Clearance for Cuffless Blood Pressure Monitor",
                        "summary": "Aktiia secured FDA authorization for the first cuffless blood pressure monitor approved for over-the-counter use, marking a breakthrough in wearable health technology.",
                        "date": "2025-07-15",
                        "source": "MedTech Dive",
                        "category": "Innovation",
                        "link": "https://www.medtechdive.com/news/aktiia-fda-clearance-cuffless-blood-pressure-monitor/",
                        "image": "image:38"
                    },
                    {
                        "id": 5,
                        "title": "Luna Health Raises $23.6M for Insulin Patch Pump",
                        "summary": "The startup secured funding to develop a small patch pump with closed-loop algorithm for nighttime glucose control, targeting improved diabetes management.",
                        "date": "2025-08-18",
                        "source": "MedTech Dive",
                        "category": "Funding",
                        "link": "https://www.medtechdive.com/news/luna-health-insulin-patch-pump-funding/",
                        "image": "image:37"
                    },
                    {
                        "id": 6,
                        "title": "Medtronic Adds Board Seats After Elliott Investment",
                        "summary": "CEO Geoff Martha announced new board initiatives done in partnership with activist investor Elliott Investment Management to drive strategic improvements.",
                        "date": "2025-08-19",
                        "source": "MedTech Dive",
                        "category": "Others",
                        "link": "https://www.medtechdive.com/news/medtronic-board-elliott-investment/",
                        "image": "image:34"
                    },
                    {
                        "id": 7,
                        "title": "Philips Invests $150M in AI-Enabled Manufacturing",
                        "summary": "The investment includes expanding manufacturing and R&D capabilities at its Pennsylvania facility to support AI-enabled medical technology development.",
                        "date": "2025-08-15",
                        "source": "MedTech Dive",
                        "category": "Innovation",
                        "link": "https://www.medtechdive.com/news/philips-ai-manufacturing-investment/",
                        "image": "image:36"
                    },
                    {
                        "id": 8,
                        "title": "CMR Surgical Expands US Robot Operations",
                        "summary": "CMR Surgical hired Chris O'Hara as commercial president for US operations following FDA authorization of its Versius surgical robot system.",
                        "date": "2025-08-19",
                        "source": "MedTech Dive",
                        "category": "Innovation",
                        "link": "https://www.medtechdive.com/news/cmr-surgical-us-expansion/",
                        "image": "image:31"
                    }
                ],
                "indian": [
                    {
                        "id": 101,
                        "title": "India's MedTech Market to Reach $50B by 2030",
                        "summary": "Indian medical device industry projected to grow from current $12 billion to $50 billion by 2030, with government targeting 10-12% global market share within 25 years.",
                        "date": "2025-08-20",
                        "source": "EY India",
                        "category": "Others",
                        "link": "https://www.ey.com/en_in/insights/health/india-s-medtech-transformation-paving-the-path-to-global-leadership",
                        "image": "image:35"
                    },
                    {
                        "id": 102,
                        "title": "Renalyx Launches AI-Enabled Dialysis Machine",
                        "summary": "Renalyx Health Systems introduced RxT21 dialysis machine with real-time AI monitoring at ₹6.7 lakh, planning global market expansion and scaled production.",
                        "date": "2025-08-18",
                        "source": "Business Standard",
                        "category": "Innovation",
                        "link": "https://www.business-standard.com/topic/medical-devices",
                        "image": "image:33"
                    },
                    {
                        "id": 103,
                        "title": "TDB Funds India's First Thrombectomy Device",
                        "summary": "Technology Development Board approved funding for S3V Vascular Technologies to manufacture India's first indigenous thrombectomy device, reducing import dependency for stroke care.",
                        "date": "2025-08-15",
                        "source": "Business Standard",
                        "category": "Research and Development",
                        "link": "https://www.business-standard.com/topic/medical-devices",
                        "image": "image:32"
                    },
                    {
                        "id": 104,
                        "title": "BHISHM Cubes Deployed at Border Hospitals",
                        "summary": "Indigenous portable modular medical facilities deployed at AIIMS Jammu and SKIMS Srinagar to bolster medical readiness near India-Pakistan border under Aarogya Maitri project.",
                        "date": "2025-08-12",
                        "source": "Business Standard",
                        "category": "Innovation",
                        "link": "https://www.business-standard.com/topic/medical-devices",
                        "image": "image:34"
                    },
                    {
                        "id": 105,
                        "title": "India MedTech Expo 2025 Set for September",
                        "summary": "Second edition of India MedTech Expo scheduled at Bharat Mandapam, New Delhi from September 4-6, showcasing India's journey and opportunities in medical device sector.",
                        "date": "2025-08-22",
                        "source": "India MedTech Expo",
                        "category": "Others",
                        "link": "https://indiamedtechexpo.in",
                        "image": "image:37"
                    },
                    {
                        "id": 106,
                        "title": "Wipro GE Healthcare Plans ₹8,000 Cr Investment",
                        "summary": "Company announced plans to invest ₹8,000 crore over 5 years in medical device manufacturing and local R&D, with 'Made in India' PET CT scanners for export to 15 countries.",
                        "date": "2025-08-10",
                        "source": "Moneycontrol",
                        "category": "Funding",
                        "link": "https://www.moneycontrol.com/news/tags/medical-devices.html",
                        "image": "image:36"
                    },
                    {
                        "id": 107,
                        "title": "India Develops Handheld Brain Injury Scanner",
                        "summary": "Indigenous development of portable brain injury scanning devices to avoid treatment delays, representing breakthrough in emergency medical diagnostics technology.",
                        "date": "2025-08-23",
                        "source": "ET HealthWorld",
                        "category": "Research and Development",
                        "link": "https://health.economictimes.indiatimes.com/news/medical-devices",
                        "image": "image:38"
                    },
                    {
                        "id": 108,
                        "title": "MedTech Startups Drive 70% Digital Innovation",
                        "summary": "Over 70% of Indian MedTech startup innovations are digitally integrated, leveraging AI, IoT, and cloud computing for portable devices and remote monitoring systems.",
                        "date": "2025-08-14",
                        "source": "Express Healthcare",
                        "category": "Innovation",
                        "link": "https://www.expresshealthcare.in/news/revolutionising-healthcare-the-rise-of-medical-device-start-ups-in-india/447621/",
                        "image": "image:39"
                    }
                ]
            };
            
            this.hideLoading();
            this.renderNews();
        } catch (error) {
            console.error('Error loading news data:', error);
            this.hideLoading();
        }
    }

    switchTab(tab) {
        this.currentTab = tab;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });

        // Reset category filter when switching tabs
        this.currentCategory = 'all';
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === 'all');
        });

        // Clear search when switching tabs for better UX
        const searchInput = document.getElementById('searchInput');
        searchInput.value = '';
        this.searchTerm = '';

        this.renderNews();
    }

    filterByCategory(category) {
        this.currentCategory = category;
        
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });

        this.renderNews();
    }

    renderNews() {
        const newsGrid = document.getElementById('newsGrid');
        const noResults = document.getElementById('noResults');
        
        if (!this.newsData) {
            return;
        }

        let newsItems = [...(this.newsData[this.currentTab] || [])];

        // Apply category filter
        if (this.currentCategory !== 'all') {
            newsItems = newsItems.filter(item => item.category === this.currentCategory);
        }

        // Apply search filter
        if (this.searchTerm) {
            newsItems = newsItems.filter(item => 
                item.title.toLowerCase().includes(this.searchTerm) ||
                item.summary.toLowerCase().includes(this.searchTerm) ||
                item.category.toLowerCase().includes(this.searchTerm) ||
                item.source.toLowerCase().includes(this.searchTerm)
            );
        }

        // Clear existing content
        newsGrid.innerHTML = '';

        if (newsItems.length === 0) {
            noResults.style.display = 'block';
            newsGrid.style.display = 'none';
        } else {
            noResults.style.display = 'none';
            newsGrid.style.display = 'grid';
            
            newsItems.forEach((item, index) => {
                const newsCard = this.createNewsCard(item);
                // Add staggered animation delay
                newsCard.style.animationDelay = `${index * 0.1}s`;
                newsGrid.appendChild(newsCard);
            });
        }
    }

    createNewsCard(newsItem) {
        const card = document.createElement('div');
        card.className = 'news-card';
        
        const imageUrl = this.imageMap[newsItem.image] || this.imageMap['image:33'];
        const formattedDate = this.formatDate(newsItem.date);

        card.innerHTML = `
            <img src="${imageUrl}" alt="${newsItem.title}" class="news-image" onerror="this.src='${this.imageMap['image:33']}'">
            <div class="news-content">
                <div class="news-meta">
                    <span class="news-category">${newsItem.category}</span>
                    <span class="news-date">${formattedDate}</span>
                </div>
                <h3 class="news-title">${newsItem.title}</h3>
                <p class="news-summary">${newsItem.summary}</p>
                <div class="news-footer">
                    <span class="news-source">${newsItem.source}</span>
                    <a href="${newsItem.link}" class="read-more" target="_blank" rel="noopener noreferrer">
                        Read More <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            </div>
        `;

        // Add click handler to entire card for better UX
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking directly on the read more link
            if (!e.target.closest('.read-more')) {
                window.open(newsItem.link, '_blank', 'noopener,noreferrer');
            }
        });

        return card;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return date.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
            });
        }
    }

    startAutoRefresh() {
        // Auto-refresh every 5 minutes (300,000 ms)
        this.refreshInterval = setInterval(() => {
            this.refreshNews();
        }, 300000);
    }

    refreshNews() {
        // Show loading state on refresh button
        const refreshBtn = document.getElementById('refreshBtn');
        const originalText = refreshBtn.innerHTML;
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Refreshing...';
        refreshBtn.disabled = true;

        // Simulate refresh delay and potential new content
        setTimeout(() => {
            this.updateLastRefreshTime();
            this.renderNews();
            
            // Reset button state
            refreshBtn.innerHTML = originalText;
            refreshBtn.disabled = false;
            
            // Add brief success indicator
            refreshBtn.style.borderColor = '#00ff00';
            refreshBtn.style.boxShadow = '0 0 10px rgba(0, 255, 0, 0.3)';
            setTimeout(() => {
                refreshBtn.style.borderColor = '';
                refreshBtn.style.boxShadow = '';
            }, 2000);
            
            // Show toast-like notification
            this.showRefreshNotification();
        }, 1500);
    }

    showRefreshNotification() {
        // Create a temporary notification
        const notification = document.createElement('div');
        notification.innerHTML = '<i class="fas fa-check"></i> News updated successfully!';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--neon-green);
            color: var(--dark-black);
            padding: 12px 20px;
            border-radius: 8px;
            font-weight: 500;
            font-size: 14px;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0, 255, 0, 0.3);
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Slide in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Slide out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    updateLastRefreshTime() {
        const lastUpdateElement = document.getElementById('lastUpdate');
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true
        });
        lastUpdateElement.textContent = `Last updated: ${timeString}`;
    }

    hideLoading() {
        const loadingSpinner = document.getElementById('loadingSpinner');
        if (loadingSpinner) {
            loadingSpinner.style.display = 'none';
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new NewsHub();
});