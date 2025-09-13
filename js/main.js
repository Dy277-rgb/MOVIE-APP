        // ================================= 
        // MOVIE DATABASE
        // ================================= 
        const movies = [
            {
                id: 1,
                title: "Nature VDO",
                genre: "Sci-Fi Adventure",
                category: "sci-fi",
                rating: 4.8,
                duration: "2h 45min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "The heavens are telling of the glory of God; And their expanse is declaring the work of His hands. Day to day pours forth speech, And night to night reveals knowledge. There is no speech, nor are there words; Their voice is not heard. Their line has gone out through all the earth, And their utterances to the end of the world. Ps.19",
                poster: "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630", // Perfect size
                posterType: "image",
                videoUrl: "https://cdn.pixabay.com/video/2020/01/18/31377-386628887_tiny.mp4",        // ✅ YouTube URL for full movie
                trailerUrl: "https://cdn.pixabay.com/video/2020/01/18/31377-386628887_tiny.mp4",     // ✅ YouTube URL for trailer
                type: "youtube",  // ⭐ Set to "youtube"
                featured: true
            },
            {
                id: 2,
                title: "Shadow Protocol",
                genre: "Action Thriller",
                category: "action",
                rating: 4.6,
                duration: "2h 15min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "An elite operative must uncover a conspiracy that threatens global security. Agent Marcus Kane races against time to expose a shadow organization that has infiltrated the highest levels of government, using cutting-edge technology and deadly precision. High-octane action sequences and intricate plot twists make this a must-watch thriller.",
                poster: "https://png.pngtree.com/thumb_back/fh260/background/20230411/pngtree-nature-forest-sun-ecology-image_2256183.jpg",
                posterType: "image",
                videoUrl: "https://cdn.pixabay.com/video/2024/06/10/216134_tiny.mp4",        // ✅ YouTube URL for full movie
                trailerUrl: "https://cdn.pixabay.com/video/2024/06/10/216134_tiny.mp4",     // ✅ YouTube URL for trailer
                type: "youtube",  // ⭐ Set to "youtube"
                featured: true
            },
            {
                id: 3,
                title: "Mystic Realms",
                genre: "Fantasy Epic",
                category: "fantasy",
                rating: 4.9,
                duration: "3h 10min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "Ancient magic awakens in a world where mythical creatures roam free. Princess Elara must unite the divided kingdoms and master the forbidden arts to defeat the rising darkness that threatens to consume all realms. An epic tale of courage, magic, and destiny with breathtaking cinematography and unforgettable characters.",
                poster: "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=1024x1024&w=0&k=20&c=z8_rWaI8x4zApNEEG9DnWlGXyDIXe-OmsAyQ5fGPVV8=",
                posterType:"image",
                videoUrl: "https://cdn.pixabay.com/video/2023/03/09/153976-817104245_tiny.mp4",
                trailerUrl: "https://cdn.pixabay.com/video/2023/03/09/153976-817104245_tiny.mp4",
                type: "vimeo",
                featured: true
            },
            {
                id: 4,
                title: "Digital Hearts",
                genre: "Romantic Drama",
                category: "romance",
                rating: 4.4,
                duration: "1h 55min",
                year: "2024",
                language: "English",
                quality: "HD",
                description: "A touching story of love found in the most unexpected digital spaces. When AI developer Alex creates an advanced virtual companion, the line between artificial and authentic emotions becomes beautifully blurred in this modern love story. A heartwarming exploration of connection in the digital age.",
                poster: "https://static.vecteezy.com/system/resources/thumbnails/006/107/642/small_2x/blue-sky-background-with-the-sunshine-free-vector.jpg",
                posterType:"image",
                videoUrl: "https://cdn.pixabay.com/video/2022/11/22/140111-774507949_tiny.mp4",
                trailerUrl: "https://cdn.pixabay.com/video/2022/11/22/140111-774507949_tiny.mp4",
                type: "youtube",
                featured: false
            },
            {
                id: 5,
                title: "Cosmic Storm",
                genre: "Space Opera",
                category: "sci-fi",
                rating: 4.7,
                duration: "2h 30min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "Humanity's last hope lies in a daring mission across the galaxy. Captain Nova Sterling leads a diverse crew through dangerous cosmic phenomena to establish humanity's first colony beyond the solar system. Spectacular space battles and deep character development in this epic space adventure.",
                poster: "https://media.istockphoto.com/id/182493016/photo/sky-and-grass-backround.jpg?s=612x612&w=0&k=20&c=u9Hk93MPbXqjOTTEFNGMq7JJJ46HDBlnqiG7dvrbu9w=",
                posterType:"image",
                videoUrl: "https://cdn.pixabay.com/video/2024/06/10/216058_tiny.mp4",
                trailerUrl: "https://cdn.pixabay.com/video/2024/06/10/216058_tiny.mp4",
                type: "mp4",
                featured: true
            },
            {
                id: 6,
                title: "Neon Nights",
                genre: "Cyberpunk Thriller",
                category: "thriller",
                rating: 4.5,
                duration: "2h 20min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "In a dystopian future, one hacker holds the key to freedom. Maya Zero must navigate the neon-lit streets of Neo-Tokyo, using her exceptional skills to bring down a corrupt mega-corporation that controls every aspect of society. A visually stunning cyberpunk masterpiece with cutting-edge special effects.",
                poster: "https://images.stockcake.com/public/b/2/1/b21c66e5-b33d-4880-8058-c0c55dbed8c6_large/fiery-sunset-sky-stockcake.jpg",
                posterType:"image",
                videoUrl: "https://cdn.pixabay.com/video/2024/02/21/201308-915375262_tiny.mp4",
                trailerUrl: "https://cdn.pixabay.com/video/2024/02/21/201308-915375262_tiny.mp4",
                type: "youtube",
                featured: false
            },
            {
                id: 7,
                title: "Thunder Valley",
                genre: "Western Action",
                category: "action",
                rating: 4.3,
                duration: "2h 05min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "A lone gunslinger seeks justice in the lawless frontier. Jake Thunderbolt returns to his hometown to confront the corrupt sheriff and his gang who destroyed his family, bringing old-west justice to Thunder Valley. Classic western storytelling with modern cinematography and intense action sequences.",
                poster: "🤠",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                type: "mp4",
                featured: false
            },
            {
                id: 8,
                title: "Ocean's Mystery",
                genre: "Adventure Thriller",
                category: "thriller",
                rating: 4.6,
                duration: "2h 25min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "Deep beneath the Pacific, ancient secrets await discovery. Marine biologist Dr. Luna Tide leads an expedition to investigate mysterious signals from the ocean depths, uncovering a civilization that challenges everything we know about Earth's history. Underwater adventure meets science fiction in this thrilling exploration.",
                poster: "🌊",
                videoUrl: "https://www.youtube.com/embed/M7lc1UVf-VE",
                trailerUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
                type: "youtube",
                featured: false
            },
            {
                id: 9,
                title: "Starlight Academy",
                genre: "Fantasy Romance",
                category: "romance",
                rating: 4.2,
                duration: "2h 10min",
                year: "2024",
                language: "English",
                quality: "HD",
                description: "Magic and love intertwine at the prestigious academy for gifted individuals. Luna discovers her extraordinary powers while navigating complex relationships and ancient prophecies that could determine the fate of both magical and mundane worlds. A enchanting blend of fantasy and romance with stunning magical effects.",
                poster: "✨",
                videoUrl: "https://player.vimeo.com/video/76979871",
                trailerUrl: "https://www.youtube.com/embed/YE7VzlLtp-4",
                type: "vimeo",
                featured: false
            },
            {
                id: 10,
                title: "Velocity Rush",
                genre: "Racing Action",
                category: "action",
                rating: 4.4,
                duration: "1h 58min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "High-speed thrills and underground racing circuits collide in this adrenaline-fueled adventure. Street racer Rio Santos must win the ultimate race to save his family's garage from corporate takeover. Fast cars, intense racing sequences, and heart-pounding action throughout.",
                poster: "🏎️",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                trailerUrl: "https://www.youtube.com/embed/hFZFjoX2cGg",
                type: "mp4",
                featured: false
            },
            {
                id: 11,
                title: "Time Fragments",
                genre: "Sci-Fi Mystery",
                category: "sci-fi",
                rating: 4.7,
                duration: "2h 35min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "When time itself begins to fracture, a brilliant physicist must piece together the fragments of reality. Dr. Amelia Cross discovers that someone is manipulating the timeline, causing paradoxes that threaten the fabric of existence. Mind-bending plot twists and spectacular time-travel effects.",
                poster: "⏰",
                videoUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
                trailerUrl: "https://www.youtube.com/embed/M7lc1UVf-VE",
                type: "youtube",
                featured: false
            },
            {
                id: 12,
                title: "Emerald Crown",
                genre: "Fantasy Adventure",
                category: "fantasy",
                rating: 4.5,
                duration: "2h 55min",
                year: "2024",
                language: "English",
                quality: "4K Ultra HD",
                description: "A quest for the legendary Emerald Crown takes our heroes through enchanted forests and treacherous mountains. Young warrior Kai must overcome ancient curses and magical beasts to claim his rightful place as protector of the realm. Epic fantasy adventure with stunning practical and digital effects.",
                poster: "👑",
                videoUrl: "https://player.vimeo.com/video/76979871",
                trailerUrl: "https://www.youtube.com/embed/YE7VzlLtp-4",
                type: "vimeo",
                featured: false
            }
        ];

        // ================================= 
        // GLOBAL VARIABLES
        // ================================= 
        let currentMovie = null;
        let currentVideoType = 'trailer';
        let currentFilter = 'all';
        let displayedMovies = 6;
        let searchQuery = '';
        let watchlist = JSON.parse(localStorage.getItem('cinemahub_watchlist') || '[]');
        let isLoading = false;

        // ================================= 
        // UTILITY FUNCTIONS
        // ================================= 
        function createStars(rating) {
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            let stars = '';
            
            // Add full stars
            for (let i = 0; i < fullStars; i++) {
                stars += '★';
            }
            
            // Add half star if needed
            if (hasHalfStar) {
                stars += '☆';
            }
            
            // Fill remaining with empty stars to make 5 total
            const remaining = 5 - fullStars - (hasHalfStar ? 1 : 0);
            for (let i = 0; i < remaining; i++) {
                stars += '☆';
            }
            
            return stars;
        }

        function debounce(func, wait) {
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

        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // ================================= 
        // VIDEO FUNCTIONS
        // ================================= 
        function getVideoHTML(movie, type) {
            const videoUrl = type === 'trailer' ? movie.trailerUrl : movie.videoUrl;
            const videoType = movie.type;
            
            if (videoType === 'youtube') {
                return `<iframe 
                    src="${videoUrl}?autoplay=0&controls=1&rel=0&modestbranding=1" 
                    allowfullscreen 
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    title="${movie.title} - ${type === 'trailer' ? 'Trailer' : 'Full Movie'}"
                    loading="lazy">
                </iframe>`;
            } else if (videoType === 'vimeo') {
                return `<iframe 
                    src="${videoUrl}?autoplay=0&title=1&byline=1&portrait=1" 
                    allowfullscreen
                    title="${movie.title} - ${type === 'trailer' ? 'Trailer' : 'Full Movie'}"
                    loading="lazy">
                </iframe>`;
            } else if (videoType === 'mp4') {
                return `<video 
                    controls 
                    preload="metadata" 
                    controlsList="nodownload"
                    poster="/path/to/poster.jpg">
                    <source src="${videoUrl}" type="video/mp4">
                    <track kind="captions" src="/path/to/captions.vtt" srclang="en" label="English">
                    <p>Your browser doesn't support HTML video. <a href="${videoUrl}">Download the video</a> instead.</p>
                </video>`;
            }
            return '<div class="video-placeholder"><div class="loading-spinner"></div><p>Video format not supported</p></div>';
        }

        function switchVideo(type, event) {
            if (!currentMovie) return;
            
            currentVideoType = type;
            const videoContainer = document.getElementById('videoContainer');
            
            // Update tab appearance
            document.querySelectorAll('.video-tab').forEach(tab => {
                tab.classList.remove('active');
                tab.setAttribute('aria-selected', 'false');
            });
            
            if (event && event.target) {
                event.target.classList.add('active');
                event.target.setAttribute('aria-selected', 'true');
            }
            
            // Show loading state
            videoContainer.innerHTML = '<div class="video-placeholder"><div class="loading-spinner"></div><p>Loading video...</p></div>';
            
            // Load video after a short delay for better UX
            setTimeout(() => {
                videoContainer.innerHTML = getVideoHTML(currentMovie, type);
            }, 800);
        }

        function playVideo() {
            const video = document.querySelector('#videoContainer video');
            if (video) {
                if (video.paused) {
                    video.play().catch(e => {
                        console.log('Playback failed:', e);
                        showNotification('Unable to play video. Please try again.', 'error');
                    });
                } else {
                    video.pause();
                }
            } else {
                showNotification('Please use the video player controls to play/pause', 'info');
            }
        }

        function downloadVideo() {
            if (!currentMovie) return;
            
            if (currentMovie.type === 'mp4') {
                const videoUrl = currentVideoType === 'trailer' ? currentMovie.trailerUrl : currentMovie.videoUrl;
                const link = document.createElement('a');
                link.href = videoUrl;
                link.download = `${currentMovie.title}_${currentVideoType}.mp4`;
                link.style.display = 'none';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                showNotification('Download started!', 'success');
            } else {
                showNotification('Download is only available for MP4 videos. For YouTube/Vimeo videos, please use online downloaders or visit the original source.', 'info');
            }
        }

        // ================================= 
        // MOVIE FILTERING & RENDERING
        // ================================= 
        function filterMovies(category, event) {
            currentFilter = category;
            displayedMovies = 6;
            searchQuery = '';
            
            // Clear search input
            const searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.value = '';
            
            // Update active tab
            document.querySelectorAll('.filter-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            if (event && event.target) {
                event.target.classList.add('active');
            }
            
            renderMovies();
        }

        function getFilteredMovies() {
            let filteredMovies = [...movies];
            
            // Apply category filter
            if (currentFilter !== 'all') {
                filteredMovies = filteredMovies.filter(movie => movie.category === currentFilter);
            }
            
            // Apply search filter
            if (searchQuery.trim() !== '') {
                const query = searchQuery.toLowerCase().trim();
                filteredMovies = filteredMovies.filter(movie => 
                    movie.title.toLowerCase().includes(query) ||
                    movie.genre.toLowerCase().includes(query) ||
                    movie.description.toLowerCase().includes(query) ||
                    movie.year.includes(query)
                );
            }
            
            return filteredMovies;
        }

        function renderMovies() {
            const moviesGrid = document.getElementById('moviesGrid');
            const loadMoreBtn = document.getElementById('loadMoreBtn');
            
            if (!moviesGrid) return;
            
            const filteredMovies = getFilteredMovies();
            const moviesToShow = filteredMovies.slice(0, displayedMovies);
            
            // Clear grid
            moviesGrid.innerHTML = '';
            
            // Show no results message
            if (filteredMovies.length === 0) {
                moviesGrid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem;">
                        <h3 style="color: rgba(255,255,255,0.6); font-size: 2rem; margin-bottom: 1rem;">No movies found</h3>
                        <p style="color: rgba(255,255,255,0.4); font-size: 1.2rem;">Try adjusting your search or filter criteria</p>
                    </div>
                `;
                if (loadMoreBtn) loadMoreBtn.style.display = 'none';
                return;
            }
            
            // Render movies
            moviesToShow.forEach((movie) => {
                const movieCard = createMovieCard(movie);
                moviesGrid.appendChild(movieCard);
            });
            
            // Show/hide load more button
            const hasMoreMovies = filteredMovies.length > displayedMovies;
            if (loadMoreBtn) {
                loadMoreBtn.style.display = hasMoreMovies ? 'inline-flex' : 'none';
                loadMoreBtn.disabled = isLoading;
                loadMoreBtn.innerHTML = isLoading ? 
                    '<div class="loading"></div> Loading...' : 
                    '📽️ Load More Movies';
            }
        }

        function createMovieCard(movie) {
            const movieCard = document.createElement('div');
            movieCard.className = 'movie-card';
            movieCard.setAttribute('data-movie-id', movie.id);
            
            // Determine poster content
            let posterContent = '';
            let posterClass = 'movie-poster';
            
            if (movie.posterType === 'image' && movie.poster.startsWith('http')) {
                posterContent = `<img src="${movie.poster}" alt="${movie.title} poster" loading="lazy" onerror="this.style.display='none'; this.parentElement.innerHTML='🎬'; this.parentElement.className='movie-poster emoji-poster';">`;
                posterClass = 'movie-poster has-image';
            } else {
                posterContent = movie.poster || '🎬';
                posterClass = 'movie-poster emoji-poster';
            }
            
            movieCard.innerHTML = `
                <div class="${posterClass}">
                    ${posterContent}
                    <div class="movie-quality">${movie.quality}</div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <p class="movie-genre">${movie.genre}</p>
                    <div class="movie-rating">
                        <span class="stars">${createStars(movie.rating)}</span>
                        <span class="rating-number">${movie.rating}</span>
                    </div>
                    <p class="movie-description">${movie.description}</p>
                    <div class="movie-buttons">
                        <button class="watch-button" onclick="showMovieDetails(${movie.id})" aria-label="Watch ${movie.title}">
                            🎬 Watch Now
                        </button>
                        <button class="info-button" onclick="showMovieDetails(${movie.id})" aria-label="More info about ${movie.title}">
                            ℹ️
                        </button>
                    </div>
                </div>
            `;
            
            return movieCard;
        }

        function loadMoreMovies() {
            if (isLoading) return;
            
            isLoading = true;
            displayedMovies += 6;
            
            // Simulate loading delay for better UX
            setTimeout(() => {
                renderMovies();
                isLoading = false;
            }, 500);
        }

        // ================================= 
        // SEARCH FUNCTIONALITY
        // ================================= 
        function setupSearch() {
            const searchInput = document.getElementById('searchInput');
            if (!searchInput) return;
            
            const debouncedSearch = debounce((query) => {
                searchQuery = query;
                displayedMovies = 6;
                renderMovies();
            }, 300);
            
            searchInput.addEventListener('input', function(e) {
                const query = e.target.value.toLowerCase().trim();
                debouncedSearch(query);
            });
            
            searchInput.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    e.target.value = '';
                    searchQuery = '';
                    displayedMovies = 6;
                    renderMovies();
                    e.target.blur();
                }
            });
        }

        // ================================= 
        // WATCHLIST FUNCTIONS
        // ================================= 
        function addToWatchlist() {
            if (!currentMovie) return;
            
            const movieId = currentMovie.id;
            const isInWatchlist = watchlist.includes(movieId);
            
            if (isInWatchlist) {
                watchlist = watchlist.filter(id => id !== movieId);
                showNotification('Removed from watchlist', 'success');
            } else {
                watchlist.push(movieId);
                showNotification('Added to watchlist', 'success');
            }
            
            // Save to localStorage
            localStorage.setItem('cinemahub_watchlist', JSON.stringify(watchlist));
            
            // Update button
            updateWatchlistButton();
        }

        function updateWatchlistButton() {
            if (!currentMovie) return;
            
            const watchlistBtn = document.getElementById('watchlistBtn');
            if (watchlistBtn) {
                const isInWatchlist = watchlist.includes(currentMovie.id);
                watchlistBtn.innerHTML = isInWatchlist ? '💔 Remove' : '❤️ Watchlist';
                watchlistBtn.setAttribute('aria-label', isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist');
            }
        }

        function shareMovie() {
            if (!currentMovie) return;
            
            const shareData = {
                title: currentMovie.title,
                text: `Check out "${currentMovie.title}" - ${currentMovie.description.substring(0, 100)}...`,
                url: window.location.href + `?movie=${currentMovie.id}`
            };
            
            if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
                navigator.share(shareData).catch(err => {
                    console.log('Error sharing:', err);
                    fallbackShare(shareData);
                });
            } else {
                fallbackShare(shareData);
            }
        }

        function fallbackShare(shareData) {
            const shareText = `${shareData.text} ${shareData.url}`;
            
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(shareText).then(() => {
                    showNotification('Movie link copied to clipboard!', 'success');
                }).catch(err => {
                    console.log('Failed to copy:', err);
                    promptShare(shareText);
                });
            } else {
                promptShare(shareText);
            }
        }

        function promptShare(shareText) {
            const textArea = document.createElement('textarea');
            textArea.value = shareText;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            
            try {
                document.execCommand('copy');
                showNotification('Movie link copied!', 'success');
            } catch (err) {
                prompt('Copy this link to share:', shareText);
            }
            
            document.body.removeChild(textArea);
        }

        // ================================= 
        // MODAL FUNCTIONS
        // ================================= 
        function showMovieDetails(movieId) {
            const movie = movies.find(m => m.id === movieId);
            if (!movie) return;
            
            currentMovie = movie;
            const modal = document.getElementById('movieModal');
            
            // Populate modal content
            document.getElementById('modalTitle').textContent = movie.title;
            document.getElementById('modalDescription').textContent = movie.description;
            document.getElementById('modalGenre').textContent = movie.genre;
            document.getElementById('modalRating').textContent = `${movie.rating} ${createStars(movie.rating)}`;
            document.getElementById('modalDuration').textContent = movie.duration;
            document.getElementById('modalYear').textContent = movie.year;
            document.getElementById('modalLanguage').textContent = movie.language;
            document.getElementById('modalQuality').textContent = movie.quality;
            
            // Reset video tabs
            currentVideoType = 'trailer';
            document.querySelectorAll('.video-tab').forEach(tab => {
                tab.classList.remove('active');
                tab.setAttribute('aria-selected', 'false');
            });
            document.querySelector('.video-tab').classList.add('active');
            document.querySelector('.video-tab').setAttribute('aria-selected', 'true');
            
            // Load trailer
            const videoContainer = document.getElementById('videoContainer');
            videoContainer.innerHTML = '<div class="video-placeholder"><div class="loading-spinner"></div><p>Loading trailer...</p></div>';
            setTimeout(() => {
                videoContainer.innerHTML = getVideoHTML(movie, 'trailer');
            }, 500);
            
            // Update watchlist button
            updateWatchlistButton();
            
            // Show modal
            modal.style.display = 'block';
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            
            // Focus management
            const closeBtn = modal.querySelector('.close');
            if (closeBtn) closeBtn.focus();
            
            // Update URL (optional)
            if (history.pushState) {
                history.pushState({movieId}, movie.title, `?movie=${movieId}`);
            }
        }

        function closeModal() {
            const modal = document.getElementById('movieModal');
            const videoContainer = document.getElementById('videoContainer');
            
            // Stop videos
            videoContainer.innerHTML = '<div class="video-placeholder"><p>Video stopped</p></div>';
            
            // Hide modal
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = 'auto';
            
            // Reset URL
            if (history.pushState) {
                history.pushState({}, 'CinemaHub', window.location.pathname);
            }
            
            currentMovie = null;
        }

        // ================================= 
        // NOTIFICATION SYSTEM
        // ================================= 
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: ${type === 'success' ? '#4ecdc4' : type === 'error' ? '#ff6b6b' : '#feca57'};
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                font-weight: bold;
                z-index: 10000;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                max-width: 300px;
                word-wrap: break-word;
            `;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);
            
            // Auto remove
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        }

        // ================================= 
        // STATISTICS ANIMATION
        // ================================= 
        function animateStats() {
            const statItems = document.querySelectorAll('.stat-item h3[data-count]');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = entry.target;
                        const count = parseInt(target.getAttribute('data-count'));
                        animateNumber(target, count);
                        observer.unobserve(target);
                    }
                });
            });
            
            statItems.forEach(item => observer.observe(item));
        }

        function animateNumber(element, target) {
            const duration = 2000;
            const start = performance.now();
            const startValue = 0;
            
            function update(currentTime) {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(startValue + (target - startValue) * easeOut);
                
                if (target >= 1000) {
                    element.textContent = (current / 1000).toFixed(1) + 'K+';
                } else if (target >= 100) {
                    element.textContent = current + 'M+';
                } else {
                    element.textContent = current.toFixed(1) + '★';
                }
                
                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }
            
            requestAnimationFrame(update);
        }

        // ================================= 
        // SCROLL EFFECTS
        // ================================= 
        function setupScrollEffects() {
            let ticking = false;
            
            function updateScrollEffects() {
                const header = document.getElementById('header');
                const scrolled = window.scrollY;
                
                if (scrolled > 100) {
                    header.style.background = 'rgba(0, 0, 0, 0.95)';
                    header.style.backdropFilter = 'blur(20px)';
                } else {
                    header.style.background = 'rgba(0, 0, 0, 0.9)';
                    header.style.backdropFilter = 'blur(15px)';
                }
                
                ticking = false;
            }
            
            function requestScrollUpdate() {
                if (!ticking) {
                    requestAnimationFrame(updateScrollEffects);
                    ticking = true;
                }
            }
            
            window.addEventListener('scroll', requestScrollUpdate);
        }

        // ================================= 
        // SMOOTH SCROLLING
        // ================================= 
        function setupSmoothScrolling() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        const headerHeight = document.getElementById('header').offsetHeight;
                        const targetPosition = target.offsetTop - headerHeight - 20;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        // ================================= 
        // MODAL EVENT HANDLERS
        // ================================= 
        function setupModalHandlers() {
            const modal = document.getElementById('movieModal');
            
            // Close modal when clicking outside
            window.addEventListener('click', function(event) {
                if (event.target === modal) {
                    closeModal();
                }
            });
            
            // Keyboard navigation
            document.addEventListener('keydown', function(event) {
                if (modal.style.display === 'block') {
                    if (event.key === 'Escape') {
                        closeModal();
                    }
                }
            });
            
            // Handle browser back/forward
            window.addEventListener('popstate', function(event) {
                if (event.state && event.state.movieId) {
                    showMovieDetails(event.state.movieId);
                } else if (modal.style.display === 'block') {
                    closeModal();
                }
            });
        }

        // ================================= 
        // MOBILE MENU
        // ================================= 
        function setupMobileMenu() {
            const mobileToggle = document.getElementById('mobileMenuToggle');
            const navLinks = document.getElementById('navLinks');
            
            if (mobileToggle && navLinks) {
                mobileToggle.addEventListener('click', function() {
                    const isOpen = navLinks.style.display === 'flex';
                    navLinks.style.display = isOpen ? 'none' : 'flex';
                    navLinks.style.flexDirection = 'column';
                    navLinks.style.position = 'absolute';
                    navLinks.style.top = '100%';
                    navLinks.style.left = '0';
                    navLinks.style.right = '0';
                    navLinks.style.background = 'rgba(0, 0, 0, 0.95)';
                    navLinks.style.padding = '1rem';
                    navLinks.style.backdropFilter = 'blur(15px)';
                    
                    // Animate hamburger
                    const spans = mobileToggle.querySelectorAll('span');
                    if (!isOpen) {
                        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                        spans[1].style.opacity = '0';
                        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
                    } else {
                        spans.forEach(span => {
                            span.style.transform = '';
                            span.style.opacity = '';
                        });
                    }
                });
            }
        }

        // ================================= 
        // URL PARAMETERS
        // ================================= 
        function handleURLParams() {
            const urlParams = new URLSearchParams(window.location.search);
            const movieId = urlParams.get('movie');
            
            if (movieId) {
                const id = parseInt(movieId);
                const movie = movies.find(m => m.id === id);
                if (movie) {
                    // Delay to ensure page is loaded
                    setTimeout(() => {
                        showMovieDetails(id);
                    }, 500);
                }
            }
        }

        // ================================= 
        // PERFORMANCE OPTIMIZATIONS
        // ================================= 
        function setupIntersectionObserver() {
            const movieCards = document.querySelectorAll('.movie-card');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px'
            });
            
            movieCards.forEach(card => observer.observe(card));
        }

        // ================================= 
        // ERROR HANDLING
        // ================================= 
        function setupErrorHandling() {
            window.addEventListener('error', function(event) {
                console.error('Global error:', event.error);
                showNotification('Something went wrong. Please refresh the page.', 'error');
            });
            
            window.addEventListener('unhandledrejection', function(event) {
                console.error('Unhandled promise rejection:', event.reason);
                showNotification('Network error. Please check your connection.', 'error');
            });
        }

        // ================================= 
        // INITIALIZATION
        // ================================= 
        function init() {
            // Render initial content
            renderMovies();
            
            // Setup all functionality
            setupSearch();
            setupSmoothScrolling();
            setupScrollEffects();
            setupModalHandlers();
            setupMobileMenu();
            setupErrorHandling();
            
            // Handle URL parameters
            handleURLParams();
            
            // Setup animations
            setTimeout(() => {
                animateStats();
            }, 500);
            
            // Log initialization
            console.log('🎬 CinemaHub initialized successfully!');
            console.log(`📊 Total movies: ${movies.length}`);
            console.log(`❤️ Watchlist items: ${watchlist.length}`);
            console.log(`🔍 Search ready`);
            console.log(`📱 Mobile responsive`);
            console.log(`♿ Accessibility features enabled`);
        }

        // ================================= 
        // DOM READY
        // ================================= 
        document.addEventListener('DOMContentLoaded', init);

        // ================================= 
        // GLOBAL API (for external use)
        // ================================= 
        window.CinemaHub = {
            // Data
            movies,
            watchlist,
            currentMovie,
            
            // Core functions
            showMovie: showMovieDetails,
            filterMovies,
            searchMovies: (query) => {
                searchQuery = query;
                renderMovies();
            },
            
            // Utility functions
            addToWatchlist,
            shareMovie,
            getRandomMovies: (count = 3) => {
                return [...movies].sort(() => 0.5 - Math.random()).slice(0, count);
            },
            getTopRated: (minRating = 4.5) => {
                return movies.filter(movie => movie.rating >= minRating);
            },
            getByGenre: (genre) => {
                return movies.filter(movie => 
                    movie.genre.toLowerCase().includes(genre.toLowerCase())
                );
            },
            
            // Statistics
            getStats: () => ({
                totalMovies: movies.length,
                watchlistCount: watchlist.length,
                averageRating: (movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length).toFixed(1),
                genres: [...new Set(movies.map(movie => movie.category))]
            })
        };

        // ================================= 
        // SERVICE WORKER (for PWA features)
        // ================================= 
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(function(registration) {
                    console.log('ServiceWorker registration successful');
                }).catch(function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                });
            });
        }