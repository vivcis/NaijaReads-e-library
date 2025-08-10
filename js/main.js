/**
 * MAIN.JS - NaijaReads Main Application Controller
 * Central coordinator for the Nigerian literature e-library platform
 * 
 * Features:
 * - Application initialization and coordination
 * - Book management and search functionality
 * - User interaction handling
 * - Local storage management
 * - API simulation for book data
 * - Reading list and favorites
 * - Download management
 * - Theme switching
 * - Performance monitoring
 */

class NaijaReadsApp {
    constructor() {
        this.appName = 'NaijaReads';
        this.version = '1.0.0';
        this.currentUser = null;
        this.books = [];
        this.searchResults = [];
        this.readingList = [];
        this.favorites = [];
        this.downloadedBooks = [];
        this.currentTheme = 'dark';
        this.isInitialized = false;
        
        this.init();
    }

    /**
     * Initialize the application
     */
    async init() {
        try {
            console.log(`🚀 Initializing ${this.appName} v${this.version}`);
            
            // Load data and settings
            await this.loadAppData();
            this.loadUserSettings();
            
            // Initialize core functionality
            this.initializeBookManagement();
            this.initializeUserFeatures();
            this.initializeThemeSystem();
            this.initializePerformanceMonitoring();
            
            // Setup event listeners
            this.bindGlobalEvents();
            
            // Mark as initialized
            this.isInitialized = true;
            
            // Trigger ready event
            this.dispatchAppEvent('app:ready');
            
            console.log(`✅ ${this.appName} initialized successfully`);
            
        } catch (error) {
            console.error('❌ Application initialization failed:', error);
            this.handleInitializationError(error);
        }
    }

    /**
     * Load application data (books, authors, etc.)
     */
    async loadAppData() {
        // Simulate API call to load Nigerian literature data
        this.books = this.generateNigerianBooks();
        
        console.log(`📚 Loaded ${this.books.length} Nigerian books`);
        
        // Load additional data
        await this.loadAuthors();
        await this.loadGenres();
        await this.loadFeaturedCollections();
        
        return true;
    }

    /**
     * Generate Nigerian literature database
     * @returns {Array} Array of Nigerian books
     */
    generateNigerianBooks() {
        return [
            {
                id: 'nga001',
                title: 'Things Fall Apart',
                author: 'Chinua Achebe',
                category: 'classic',
                price: 2500,
                rating: 4.8,
                reviews: 2847,
                description: 'A masterpiece of African literature, exploring the clash between traditional Igbo society and European colonialism.',
                publishYear: 1958,
                pages: 209,
                language: 'English',
                region: 'Southeast',
                awards: ['International Literary Prize', 'African Literature Award'],
                available: true,
                downloadable: true,
                featured: true
            },
            {
                id: 'nga002',
                title: 'Purple Hibiscus',
                author: 'Chimamanda Ngozi Adichie',
                category: 'contemporary',
                price: 3200,
                rating: 4.9,
                reviews: 1956,
                description: 'A powerful coming-of-age story set against the backdrop of political turmoil in Nigeria.',
                publishYear: 2003,
                pages: 307,
                language: 'English',
                region: 'Southeast',
                awards: ['Commonwealth Writers Prize', 'Hurston/Wright Legacy Award'],
                available: true,
                downloadable: true,
                featured: true
            },
            {
                id: 'nga003',
                title: 'Half of a Yellow Sun',
                author: 'Chimamanda Ngozi Adichie',
                category: 'contemporary',
                price: 3800,
                rating: 4.7,
                reviews: 2134,
                description: 'An epic tale of the Nigerian Civil War and its impact on ordinary lives.',
                publishYear: 2006,
                pages: 541,
                language: 'English',
                region: 'Southeast',
                awards: ['Orange Prize for Fiction', 'Anisfield-Wolf Book Award'],
                available: true,
                downloadable: true,
                featured: true
            },
            {
                id: 'nga004',
                title: 'The Palm-Wine Drinkard',
                author: 'Amos Tutuola',
                category: 'classic',
                price: 2800,
                rating: 4.3,
                reviews: 1423,
                description: 'A fantastical journey through Yoruba mythology and folklore.',
                publishYear: 1952,
                pages: 125,
                language: 'English',
                region: 'Southwest',
                awards: ['Pioneer African Literature Award'],
                available: true,
                downloadable: true,
                featured: false
            },
            {
                id: 'nga005',
                title: 'Lagos Wife',
                author: 'Vanessa Walters',
                category: 'contemporary',
                price: 4100,
                rating: 4.2,
                reviews: 892,
                description: 'A modern exploration of marriage, identity, and belonging in contemporary Lagos.',
                publishYear: 2021,
                pages: 328,
                language: 'English',
                region: 'Southwest',
                awards: ['Emerging Voices Award'],
                available: true,
                downloadable: true,
                featured: false
            },
            {
                id: 'nga006',
                title: 'You Must Set Forth at Dawn',
                author: 'Wole Soyinka',
                category: 'memoir',
                price: 3600,
                rating: 4.6,
                reviews: 1567,
                description: 'A memoir by Nigeria\'s Nobel Prize winner, chronicling his life and political activism.',
                publishYear: 2006,
                pages: 499,
                language: 'English',
                region: 'Southwest',
                awards: ['Nobel Prize in Literature', 'Anisfield-Wolf Lifetime Achievement Award'],
                available: true,
                downloadable: true,
                featured: true
            },
            {
                id: 'nga007',
                title: 'The Secret Lives of Baba Segi\'s Wives',
                author: 'Lola Shoneyin',
                category: 'contemporary',
                price: 3400,
                rating: 4.4,
                reviews: 1234,
                description: 'A compelling tale of polygamy, secrets, and women\'s resilience in modern Nigeria.',
                publishYear: 2010,
                pages: 256,
                language: 'English',
                region: 'Southwest',
                awards: ['PEN Oakland Award'],
                available: true,
                downloadable: true,
                featured: false
            },
            {
                id: 'nga008',
                title: 'Children of Blood and Bone',
                author: 'Tomi Adeyemi',
                category: 'young-adult',
                price: 4500,
                rating: 4.8,
                reviews: 3456,
                description: 'A fantasy epic inspired by West African mythology and the Yoruba culture.',
                publishYear: 2018,
                pages: 531,
                language: 'English',
                region: 'Diaspora',
                awards: ['Hugo Award Nomination', 'André Norton Award'],
                available: true,
                downloadable: true,
                featured: true
            },
            {
                id: 'nga009',
                title: 'Stay With Me',
                author: 'Ayọ̀bámi Adébáyọ̀',
                category: 'contemporary',
                price: 3900,
                rating: 4.5,
                reviews: 1789,
                description: 'A powerful debut exploring marriage, motherhood, and tradition in 1980s Nigeria.',
                publishYear: 2017,
                pages: 265,
                language: 'English',
                region: 'Southwest',
                awards: ['Baileys Women\'s Prize Longlist', 'Wellcome Book Prize'],
                available: true,
                downloadable: true,
                featured: false
            }
        ];
    }

    /**
     * Load authors data
     */
    async loadAuthors() {
        this.authors = [
            {
                id: 'auth001',
                name: 'Chinua Achebe',
                birthYear: 1930,
                deathYear: 2013,
                region: 'Southeast',
                biography: 'Often called the father of modern African literature...',
                booksCount: 5,
                awards: ['Man Booker International Prize'],
                image: 'images/authors/chinua-achebe.jpg'
            },
            {
                id: 'auth002',
                name: 'Chimamanda Ngozi Adichie',
                birthYear: 1977,
                region: 'Southeast',
                biography: 'One of the most prominent voices in contemporary African literature...',
                booksCount: 4,
                awards: ['MacArthur Fellowship', 'PEN Pinter Prize'],
                image: 'images/authors/chimamanda-adichie.jpg'
            },
            {
                id: 'auth003',
                name: 'Wole Soyinka',
                birthYear: 1934,
                region: 'Southwest',
                biography: 'The first African to win the Nobel Prize in Literature...',
                booksCount: 25,
                awards: ['Nobel Prize in Literature'],
                image: 'images/authors/wole-soyinka.jpg'
            }
        ];
        
        console.log(`👥 Loaded ${this.authors.length} Nigerian authors`);
    }

    /**
     * Load genres and categories
     */
    async loadGenres() {
        this.genres = [
            { id: 'classic', name: 'Classic Literature', count: 45 },
            { id: 'contemporary', name: 'Contemporary Fiction', count: 78 },
            { id: 'poetry', name: 'Poetry', count: 32 },
            { id: 'drama', name: 'Drama & Theatre', count: 28 },
            { id: 'young-adult', name: 'Young Adult', count: 15 },
            { id: 'memoir', name: 'Memoir & Biography', count: 22 },
            { id: 'folklore', name: 'Folklore & Mythology', count: 18 }
        ];
        
        console.log(`📖 Loaded ${this.genres.length} literary genres`);
    }

    /**
     * Load featured collections
     */
    async loadFeaturedCollections() {
        this.collections = [
            {
                id: 'coll001',
                name: 'Nobel Prize Winners',
                description: 'Nigerian authors who have won the Nobel Prize in Literature',
                books: ['nga006'],
                featured: true
            },
            {
                id: 'coll002',
                name: 'Contemporary Voices',
                description: 'Modern Nigerian authors reshaping African literature',
                books: ['nga002', 'nga003', 'nga009'],
                featured: true
            },
            {
                id: 'coll003',
                name: 'Young Adult Favorites',
                description: 'Nigerian literature for young readers',
                books: ['nga008'],
                featured: false
            }
        ];
        
        console.log(`📚 Loaded ${this.collections.length} book collections`);
    }

    /**
     * Initialize book management functionality
     */
    initializeBookManagement() {
        this.setupAdvancedSearch();
        this.setupBookFiltering();
        this.setupReadingFeatures();
        this.setupDownloadManager();
        
        console.log('📖 Book management initialized');
    }

    /**
     * Setup advanced search functionality
     */
    setupAdvancedSearch() {
        const searchInput = document.querySelector('.search-input');
        if (!searchInput) return;

        let searchTimeout;
        
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.performAdvancedSearch(e.target.value);
            }, 300);
        });

        // Advanced search filters
        this.searchFilters = {
            author: '',
            category: '',
            priceRange: { min: 0, max: 10000 },
            rating: 0,
            region: '',
            language: 'all',
            availability: 'all'
        };
    }

    /**
     * Perform advanced search with filters
     * @param {string} query - Search query
     */
    performAdvancedSearch(query) {
        const normalizedQuery = query.toLowerCase().trim();
        
        if (!normalizedQuery) {
            this.searchResults = [...this.books];
        } else {
            this.searchResults = this.books.filter(book => {
                const titleMatch = book.title.toLowerCase().includes(normalizedQuery);
                const authorMatch = book.author.toLowerCase().includes(normalizedQuery);
                const categoryMatch = book.category.toLowerCase().includes(normalizedQuery);
                const descriptionMatch = book.description.toLowerCase().includes(normalizedQuery);
                
                return titleMatch || authorMatch || categoryMatch || descriptionMatch;
            });
        }

        // Apply additional filters
        this.applySearchFilters();
        
        // Update UI
        this.displaySearchResults();
        
        console.log(`🔍 Search for "${query}" returned ${this.searchResults.length} results`);
    }

    /**
     * Apply search filters to results
     */
    applySearchFilters() {
        this.searchResults = this.searchResults.filter(book => {
            // Price filter
            if (book.price < this.searchFilters.priceRange.min || 
                book.price > this.searchFilters.priceRange.max) {
                return false;
            }
            
            // Rating filter
            if (book.rating < this.searchFilters.rating) {
                return false;
            }
            
            // Category filter
            if (this.searchFilters.category && book.category !== this.searchFilters.category) {
                return false;
            }
            
            // Author filter
            if (this.searchFilters.author && 
                !book.author.toLowerCase().includes(this.searchFilters.author.toLowerCase())) {
                return false;
            }
            
            // Region filter
            if (this.searchFilters.region && book.region !== this.searchFilters.region) {
                return false;
            }
            
            // Availability filter
            if (this.searchFilters.availability === 'available' && !book.available) {
                return false;
            }
            
            return true;
        });
    }

    /**
     * Display search results in UI
     */
    displaySearchResults() {
        const booksGrid = document.querySelector('.books-grid');
        if (!booksGrid) return;

        // Clear existing books
        booksGrid.innerHTML = '';
        
        if (this.searchResults.length === 0) {
            this.displayNoResults(booksGrid);
            return;
        }

        // Display filtered books
        this.searchResults.forEach((book, index) => {
            const bookElement = this.createBookCard(book);
            bookElement.style.animationDelay = `${index * 100}ms`;
            booksGrid.appendChild(bookElement);
        });

        // Trigger animations
        if (window.animationController) {
            setTimeout(() => {
                window.animationController.resetAnimations();
            }, 100);
        }
    }

    /**
     * Create book card element
     * @param {Object} book - Book data
     * @returns {Element} Book card element
     */
    createBookCard(book) {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.setAttribute('data-category', book.category);
        bookCard.setAttribute('data-aos', 'zoom-in');
        
        bookCard.innerHTML = `
            <div class="book-cover">
                <img src="images/book${Math.floor(Math.random() * 6) + 1}.jpg" alt="${book.title}" class="book-image">
                <div class="book-overlay">
                    <button class="read-btn" data-book-id="${book.id}">Read Now</button>
                    <button class="download-btn" data-book-id="${book.id}">Download</button>
                </div>
            </div>
            <div class="book-info">
                <h4 class="book-title">${book.title}</h4>
                <p class="book-author">${book.author}</p>
                <div class="book-meta">
                    <span class="book-category">${this.formatCategory(book.category)}</span>
                    <span class="book-price">₦${book.price.toLocaleString()}</span>
                </div>
                <div class="book-rating">
                    <span class="stars">${this.generateStars(book.rating)}</span>
                    <span class="rating-count">(${book.reviews.toLocaleString()} reviews)</span>
                </div>
                <div class="book-actions">
                    <button class="favorite-btn ${this.isFavorite(book.id) ? 'active' : ''}" data-book-id="${book.id}">
                        ${this.isFavorite(book.id) ? '❤️' : '🤍'}
                    </button>
                    <button class="add-to-list-btn ${this.isInReadingList(book.id) ? 'active' : ''}" data-book-id="${book.id}">
                        ${this.isInReadingList(book.id) ? '📚' : '📖'}
                    </button>
                </div>
            </div>
        `;

        // Bind event listeners
        this.bindBookCardEvents(bookCard, book);
        
        return bookCard;
    }

    /**
     * Bind events to book card elements
     * @param {Element} bookCard - Book card element
     * @param {Object} book - Book data
     */
    bindBookCardEvents(bookCard, book) {
        // Read button
        const readBtn = bookCard.querySelector('.read-btn');
        readBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.readBook(book.id);
        });

        // Download button
        const downloadBtn = bookCard.querySelector('.download-btn');
        downloadBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.downloadBook(book.id);
        });

        // Favorite button
        const favoriteBtn = bookCard.querySelector('.favorite-btn');
        favoriteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleFavorite(book.id);
        });

        // Add to reading list button
        const addToListBtn = bookCard.querySelector('.add-to-list-btn');
        addToListBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleReadingList(book.id);
        });
    }

    /**
     * Format category name for display
     * @param {string} category - Category ID
     * @returns {string} Formatted category name
     */
    formatCategory(category) {
        const categoryMap = {
            'classic': 'Classic',
            'contemporary': 'Contemporary',
            'poetry': 'Poetry',
            'drama': 'Drama',
            'young-adult': 'Young Adult',
            'memoir': 'Memoir',
            'folklore': 'Folklore'
        };
        
        return categoryMap[category] || category;
    }

    /**
     * Generate star rating display
     * @param {number} rating - Numeric rating
     * @returns {string} Star string
     */
    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        return '★'.repeat(fullStars) + 
               (hasHalfStar ? '☆' : '') + 
               '☆'.repeat(emptyStars);
    }

    /**
     * Display no results message
     * @param {Element} container - Container element
     */
    displayNoResults(container) {
        container.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">📚</div>
                <h3>No Books Found</h3>
                <p>Try adjusting your search terms or filters</p>
                <button class="clear-search-btn">Clear Search</button>
            </div>
        `;
        
        const clearBtn = container.querySelector('.clear-search-btn');
        clearBtn.addEventListener('click', () => {
            this.clearSearch();
        });
    }

    /**
     * Clear search and show all books
     */
    clearSearch() {
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.value = '';
        }
        
        this.searchResults = [...this.books];
        this.displaySearchResults();
    }

    /**
     * Setup book filtering functionality
     */
    setupBookFiltering() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const category = button.getAttribute('data-category');
                this.filterByCategory(category);
                this.setActiveFilter(button);
            });
        });
    }

    /**
     * Filter books by category
     * @param {string} category - Category to filter by
     */
    filterByCategory(category) {
        if (category === 'all') {
            this.searchResults = [...this.books];
        } else {
            this.searchResults = this.books.filter(book => book.category === category);
        }
        
        this.displaySearchResults();
        console.log(`📚 Filtered by category: ${category}`);
    }

    /**
     * Set active filter button
     * @param {Element} activeButton - Active button element
     */
    setActiveFilter(activeButton) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeButton.classList.add('active');
    }

    /**
     * Initialize reading features
     */
    setupReadingFeatures() {
        this.readingProgress = this.loadFromStorage('readingProgress') || {};
        this.bookmarks = this.loadFromStorage('bookmarks') || {};
        
        console.log('📖 Reading features initialized');
    }

    /**
     * Initialize download manager
     */
    setupDownloadManager() {
        this.downloadQueue = [];
        this.downloadedBooks = this.loadFromStorage('downloadedBooks') || [];
        
        console.log('💾 Download manager initialized');
    }

    /**
     * Initialize user features
     */
    initializeUserFeatures() {
        this.loadUserData();
        this.setupReadingList();
        this.setupFavorites();
        this.setupUserStats();
        
        console.log('👤 User features initialized');
    }

    /**
     * Load user data from storage
     */
    loadUserData() {
        this.readingList = this.loadFromStorage('readingList') || [];
        this.favorites = this.loadFromStorage('favorites') || [];
        this.userStats = this.loadFromStorage('userStats') || {
            booksRead: 0,
            pagesRead: 0,
            readingTime: 0,
            favoriteGenre: '',
            joinDate: new Date().toISOString()
        };
    }

    /**
     * Setup reading list functionality
     */
    setupReadingList() {
        // Reading list is managed through book card interactions
        console.log(`📚 Reading list loaded with ${this.readingList.length} books`);
    }

    /**
     * Setup favorites functionality
     */
    setupFavorites() {
        // Favorites are managed through book card interactions
        console.log(`❤️ Favorites loaded with ${this.favorites.length} books`);
    }

    /**
     * Setup user statistics tracking
     */
    setupUserStats() {
        // Track reading time, pages read, etc.
        this.startReadingSession();
    }

    /**
     * Start reading session tracking
     */
    startReadingSession() {
        this.sessionStartTime = Date.now();
        
        // Track every 30 seconds
        this.statsInterval = setInterval(() => {
            this.updateReadingStats();
        }, 30000);
    }

    /**
     * Update reading statistics
     */
    updateReadingStats() {
        const sessionTime = Date.now() - this.sessionStartTime;
        this.userStats.readingTime += sessionTime;
        
        this.saveToStorage('userStats', this.userStats);
        this.sessionStartTime = Date.now();
    }

    /**
     * Read a book
     * @param {string} bookId - Book ID
     */
    readBook(bookId) {
        const book = this.books.find(b => b.id === bookId);
        if (!book) return;

        // Update reading progress
        if (!this.readingProgress[bookId]) {
            this.readingProgress[bookId] = {
                currentPage: 1,
                totalPages: book.pages,
                startDate: new Date().toISOString(),
                lastRead: new Date().toISOString(),
                completed: false
            };
        }

        // Simulate book reader
        this.openBookReader(book);
        
        // Update stats
        this.userStats.booksRead++;
        this.saveToStorage('readingProgress', this.readingProgress);
        this.saveToStorage('userStats', this.userStats);
        
        console.log(`📖 Opening book: ${book.title}`);
    }

    /**
     * Download a book
     * @param {string} bookId - Book ID
     */
    downloadBook(bookId) {
        const book = this.books.find(b => b.id === bookId);
        if (!book || !book.downloadable) return;

        // Check if already downloaded
        if (this.downloadedBooks.includes(bookId)) {
            this.showNotification('Book already downloaded!', 'info');
            return;
        }

        // Add to download queue
        this.downloadQueue.push(bookId);
        this.processDownloadQueue();
        
        console.log(`💾 Downloading book: ${book.title}`);
    }

    /**
     * Process download queue
     */
    processDownloadQueue() {
        if (this.downloadQueue.length === 0) return;
        
        const bookId = this.downloadQueue.shift();
        const book = this.books.find(b => b.id === bookId);
        
        // Simulate download progress
        this.simulateDownload(book).then(() => {
            this.downloadedBooks.push(bookId);
            this.saveToStorage('downloadedBooks', this.downloadedBooks);
            
            this.showNotification(`"${book.title}" downloaded successfully!`, 'success');
            
            // Process next in queue
            if (this.downloadQueue.length > 0) {
                setTimeout(() => this.processDownloadQueue(), 1000);
            }
        });
    }

    /**
     * Simulate download process
     * @param {Object} book - Book object
     * @returns {Promise} Download promise
     */
    simulateDownload(book) {
        return new Promise((resolve) => {
            // Simulate download time based on book size
            const downloadTime = Math.max(1000, book.pages * 10);
            
            setTimeout(() => {
                resolve();
            }, downloadTime);
        });
    }

    /**
     * Toggle favorite status
     * @param {string} bookId - Book ID
     */
    toggleFavorite(bookId) {
        const index = this.favorites.indexOf(bookId);
        
        if (index === -1) {
            this.favorites.push(bookId);
            this.showNotification('Added to favorites!', 'success');
        } else {
            this.favorites.splice(index, 1);
            this.showNotification('Removed from favorites', 'info');
        }
        
        this.saveToStorage('favorites', this.favorites);
        this.updateBookCardStates();
        
        console.log(`❤️ Toggled favorite for book: ${bookId}`);
    }

    /**
     * Toggle reading list status
     * @param {string} bookId - Book ID
     */
    toggleReadingList(bookId) {
        const index = this.readingList.indexOf(bookId);
        
        if (index === -1) {
            this.readingList.push(bookId);
            this.showNotification('Added to reading list!', 'success');
        } else {
            this.readingList.splice(index, 1);
            this.showNotification('Removed from reading list', 'info');
        }
        
        this.saveToStorage('readingList', this.readingList);
        this.updateBookCardStates();
        
        console.log(`📚 Toggled reading list for book: ${bookId}`);
    }

    /**
     * Check if book is in favorites
     * @param {string} bookId - Book ID
     * @returns {boolean} Is favorite
     */
    isFavorite(bookId) {
        return this.favorites.includes(bookId);
    }

    /**
     * Check if book is in reading list
     * @param {string} bookId - Book ID
     * @returns {boolean} Is in reading list
     */
    isInReadingList(bookId) {
        return this.readingList.includes(bookId);
    }

    /**
     * Update book card states after changes
     */
    updateBookCardStates() {
        document.querySelectorAll('.book-card').forEach(card => {
            const readBtn = card.querySelector('.read-btn');
            const bookId = readBtn.getAttribute('data-book-id');
            
            const favoriteBtn = card.querySelector('.favorite-btn');
            const addToListBtn = card.querySelector('.add-to-list-btn');
            
            // Update favorite button
            if (this.isFavorite(bookId)) {
                favoriteBtn.textContent = '❤️';
                favoriteBtn.classList.add('active');
            } else {
                favoriteBtn.textContent = '🤍';
                favoriteBtn.classList.remove('active');
            }
            
            // Update reading list button
            if (this.isInReadingList(bookId)) {
                addToListBtn.textContent = '📚';
                addToListBtn.classList.add('active');
            } else {
                addToListBtn.textContent = '📖';
                addToListBtn.classList.remove('active');
            }
        });
    }

    /**
     * Open book reader interface
     * @param {Object} book - Book object
     */
    openBookReader(book) {
        // Future: Implement actual book reader
        this.showNotification(`Opening "${book.title}" by ${book.author}`, 'success');
        
        // Simulate reader opening
        console.log(`📖 Book reader opened for: ${book.title}`);
    }

    /**
     * Initialize theme system
     */
    initializeThemeSystem() {
        this.themes = ['dark', 'light', 'sepia'];
        this.currentTheme = this.loadFromStorage('theme') || 'dark';
        
        this.applyTheme(this.currentTheme);
        this.setupThemeSwitcher();
        
        console.log(`🎨 Theme system initialized with: ${this.currentTheme}`);
    }

    /**
     * Apply theme to document
     * @param {string} theme - Theme name
     */
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        this.saveToStorage('theme', theme);
    }

    /**
     * Setup theme switcher
     */
    setupThemeSwitcher() {
        // Add theme switcher to UI if needed
        const themeSwitcher = document.createElement('div');
        themeSwitcher.className = 'theme-switcher';
        themeSwitcher.innerHTML = `
            <button class="theme-btn" data-theme="dark">🌙</button>
            <button class="theme-btn" data-theme="light">☀️</button>
            <button class="theme-btn" data-theme="sepia">📜</button>
        `;
        
        // Add to header
        const header = document.querySelector('.header-content');
        if (header) {
            header.appendChild(themeSwitcher);
        }
        
        // Bind events
        themeSwitcher.addEventListener('click', (e) => {
            if (e.target.classList.contains('theme-btn')) {
                const theme = e.target.getAttribute('data-theme');
                this.applyTheme(theme);
            }
        });
    }

    /**
     * Initialize performance monitoring
     */
    initializePerformanceMonitoring() {
        this.performanceMetrics = {
            loadTime: 0,
            searchTime: 0,
            renderTime: 0,
            memoryUsage: 0
        };
        
        this.trackLoadTime();
        this.setupPerformanceObserver();
        
        console.log('📊 Performance monitoring initialized');
    }

    /**
     * Track application load time
     */
    trackLoadTime() {
        const loadTime = performance.now();
        this.performanceMetrics.loadTime = loadTime;
        
        console.log(`⚡ App loaded in ${loadTime.toFixed(2)}ms`);
    }

    /**
     * Setup performance observer
     */
    setupPerformanceObserver() {
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    this.processPerformanceEntry(entry);
                }
            });
            
            observer.observe({ entryTypes: ['navigation', 'resource', 'measure'] });
        }
    }

    /**
     * Process performance entry
     * @param {PerformanceEntry} entry - Performance entry
     */
    processPerformanceEntry(entry) {
        // Log significant performance events
        if (entry.duration > 100) {
            console.log(`⚠️ Slow operation detected: ${entry.name} (${entry.duration.toFixed(2)}ms)`);
        }
    }

    /**
     * Bind global application events
     */
    bindGlobalEvents() {
        // Handle app visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.handleAppPause();
            } else {
                this.handleAppResume();
            }
        });
        
        // Handle errors
        window.addEventListener('error', (error) => {
            this.handleError(error);
        });
        
        // Handle unhandled promise rejections
        window.addEventListener('unhandledrejection', (event) => {
            this.handleError(event.reason);
        });
        
        // Handle beforeunload for cleanup
        window.addEventListener('beforeunload', () => {
            this.cleanup();
        });
        
        console.log('🌐 Global events bound');
    }

    /**
     * Handle app pause (when tab becomes hidden)
     */
    handleAppPause() {
        // Save current state
        this.saveAppState();
        
        // Pause non-essential operations
        if (this.statsInterval) {
            clearInterval(this.statsInterval);
        }
        
        console.log('⏸️ App paused');
    }

    /**
     * Handle app resume (when tab becomes visible)
     */
    handleAppResume() {
        // Resume operations
        this.startReadingSession();
        
        console.log('▶️ App resumed');
    }

    /**
     * Handle application errors
     * @param {Error} error - Error object
     */
    handleError(error) {
        console.error('❌ Application error:', error);
        
        // Log error for analytics
        this.logError(error);
        
        // Show user-friendly error message
        this.showNotification('Something went wrong. Please try again.', 'error');
    }

    /**
     * Log error for analytics
     * @param {Error} error - Error object
     */
    logError(error) {
        const errorLog = {
            message: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        // Store in local storage for now
        const errors = this.loadFromStorage('errorLog') || [];
        errors.push(errorLog);
        this.saveToStorage('errorLog', errors);
    }

    /**
     * Handle initialization error
     * @param {Error} error - Error object
     */
    handleInitializationError(error) {
        document.body.innerHTML = `
            <div class="error-screen">
                <h1>🚫 Initialization Failed</h1>
                <p>NaijaReads could not start properly.</p>
                <button onclick="location.reload()">Retry</button>
            </div>
        `;
    }

    /**
     * Save app state
     */
    saveAppState() {
        const appState = {
            currentPage: window.navigationManager?.currentPage || 'home',
            searchQuery: document.querySelector('.search-input')?.value || '',
            scrollPosition: window.scrollY,
            timestamp: new Date().toISOString()
        };
        
        this.saveToStorage('appState', appState);
    }

    /**
     * Load user settings
     */
    loadUserSettings() {
        this.settings = this.loadFromStorage('userSettings') || {
            language: 'en',
            autoDownload: false,
            notifications: true,
            theme: 'dark',
            fontSize: 'medium',
            readingMode: 'comfortable'
        };
        
        console.log('⚙️ User settings loaded');
    }

    /**
     * Save to local storage
     * @param {string} key - Storage key
     * @param {*} data - Data to save
     */
    saveToStorage(key, data) {
        try {
            localStorage.setItem(`naijareads_${key}`, JSON.stringify(data));
        } catch (error) {
            console.warn('💾 Failed to save to storage:', error);
        }
    }

    /**
     * Load from local storage
     * @param {string} key - Storage key
     * @returns {*} Loaded data
     */
    loadFromStorage(key) {
        try {
            const data = localStorage.getItem(`naijareads_${key}`);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.warn('💾 Failed to load from storage:', error);
            return null;
        }
    }

    /**
     * Show notification to user
     * @param {string} message - Notification message
     * @param {string} type - Notification type
     */
    showNotification(message, type = 'info') {
        // Use animation controller if available
        if (window.animationController) {
            window.animationController.showNotification(message, type);
        } else {
            console.log(`📢 ${type.toUpperCase()}: ${message}`);
        }
    }

    /**
     * Dispatch custom app event
     * @param {string} eventName - Event name
     * @param {*} detail - Event detail
     */
    dispatchAppEvent(eventName, detail = {}) {
        const event = new CustomEvent(eventName, { detail });
        document.dispatchEvent(event);
    }

    /**
     * Get app statistics
     * @returns {Object} App statistics
     */
    getAppStats() {
        return {
            totalBooks: this.books.length,
            totalAuthors: this.authors?.length || 0,
            userStats: this.userStats,
            performance: this.performanceMetrics,
            version: this.version
        };
    }

    /**
     * Cleanup application resources
     */
    cleanup() {
        // Clear intervals
        if (this.statsInterval) {
            clearInterval(this.statsInterval);
        }
        
        // Save final state
        this.saveAppState();
        this.updateReadingStats();
        
        console.log('🧹 App cleanup completed');
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.naijaReadsApp = new NaijaReadsApp();
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NaijaReadsApp;
}