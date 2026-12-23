const searchBox = document.getElementById('searchBox');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

searchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    searchBox.classList.toggle('active');
    if (searchBox.classList.contains('active')) {
        searchInput.focus(); 
    }
});

searchBox.addEventListener('click', (e) => {
    e.stopPropagation();
});

document.addEventListener('click', () => {
    searchBox.classList.remove('active');
});


const revealElements = document.querySelectorAll('.scroll-reveal');

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(el => observer.observe(el));

// book description
const bookItems = document.querySelectorAll('.book-item');
const bookModal = document.getElementById('bookModal');
const closeModal = document.getElementById('closeModal');
const modalCartBtn = document.getElementById('modalCartBtn');

function showAddedFeedback(btn) {
    const originalText = btn.textContent;
    btn.textContent = '✓ Added!';
    btn.classList.add('added');
    setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('added');
    }, 1200);
}

    // click book item open modal
    bookItems.forEach(item => {
        item.addEventListener('click', () => {
            document.getElementById('modalTitle').textContent = item.dataset.title || '';
            document.getElementById('modalAuthor').textContent = 'By ' + (item.dataset.author || '');
            document.getElementById('modalCategory').textContent = item.dataset.category || '';
            if (document.getElementById('modalPrice')) {
                document.getElementById('modalPrice').textContent = item.dataset.price || '';
            }
            document.getElementById('modalImg').src = item.dataset.img || '';
            document.getElementById('modalDesc').textContent = item.dataset.desc || '';
            bookModal.classList.add('open');
        });

    //Click add to cart button
    const cardBtn = item.querySelector('.add-cart-btn');
        if (cardBtn) {
            cardBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showAddedFeedback(cardBtn);
            });
        }
    });

    // click modal-cart-btn
    if (modalCartBtn) {
        modalCartBtn.addEventListener('click', () => {
            showAddedFeedback(modalCartBtn);
        });
    }

    // close modal
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            bookModal.classList.remove('open');
        });
    }

    if (bookModal) {
        bookModal.addEventListener('click', (e) => {
            if (e.target === bookModal) {
                bookModal.classList.remove('open');
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && bookModal.classList.contains('open')) {
            bookModal.classList.remove('open');
        }
    });

    // submit review (error)
    const reviewForm = document.getElementById('reviewForm');
    const reviewList = document.getElementById('reviewList');

    function appendReviewCard(name, rating, comment, isNew = false) {
        const card = document.createElement('div');
        card.className = 'review-item' + (isNew ? ' new-review-anim' : '');

        const starsDiv = document.createElement('div');
        starsDiv.className = 'stars';
        starsDiv.textContent = rating;

        const textP = document.createElement('p');
        textP.className = 'review-text';
        textP.textContent = `"${comment}"`;

        const infoDiv = document.createElement('div');
        infoDiv.className = 'reviewer-info';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'reviewer-name';
        nameSpan.textContent = name;

        const tagSpan = document.createElement('span');
        tagSpan.className = 'reviewer-tag';
        tagSpan.textContent = 'Community Reader';

        infoDiv.appendChild(nameSpan);
        infoDiv.appendChild(tagSpan);
        card.appendChild(starsDiv);
        card.appendChild(textP);
        card.appendChild(infoDiv);

        reviewList.appendChild(card);
    }

    const savedReviews = JSON.parse(localStorage.getItem('bookly_reviews') || '[]');
    savedReviews.forEach(r => appendReviewCard(r.name, r.rating, r.comment, false));

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('reviewerName').value.trim();
            const rating = document.getElementById('reviewRating').value;
            const comment = document.getElementById('reviewComment').value.trim();

            if (!name || !comment) return;

            appendReviewCard(name, rating, comment, true);

            savedReviews.push({ name, rating, comment });
            localStorage.setItem('bookly_reviews', JSON.stringify(savedReviews));

            reviewForm.reset();
        });
    }

    // search book output
    const homeView = document.getElementById('homeView');
    const searchView = document.getElementById('searchView');
    const searchResultsList = document.getElementById('searchResultsList');
    const searchResultTitle = document.getElementById('searchResultTitle');
    const searchResultCount = document.getElementById('searchResultCount');
    const backHomeBtn = document.getElementById('backHomeBtn');

    function bindBookCardEvents(card) {
        card.addEventListener('click', () => {
            document.getElementById('modalTitle').textContent = card.dataset.title || '';
            document.getElementById('modalAuthor').textContent = 'By ' + (card.dataset.author || '');
            document.getElementById('modalCategory').textContent = card.dataset.category || '';
            if (document.getElementById('modalPrice')) {
                document.getElementById('modalPrice').textContent = card.dataset.price || '';
            }
            document.getElementById('modalImg').src = card.dataset.img || '';
            document.getElementById('modalDesc').textContent = card.dataset.desc || '';
            bookModal.classList.add('open');
        });

        const btn = card.querySelector('.add-cart-btn');
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                showAddedFeedback(btn);
            });
        }
    }

    function showSearchResults(rawKeyword) {
        const keyword = rawKeyword.trim().toLowerCase();

        if (!keyword) {
            homeView.style.display = 'block';
            searchView.style.display = 'none';
            return;
        }

        homeView.style.display = 'none';
        searchView.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });

        searchResultTitle.textContent = `Search Results for "${rawKeyword.trim()}"`;
        searchResultsList.innerHTML = '';

        const allHomeBooks = document.querySelectorAll('#homeView .book-item');
        let matchCount = 0;

        allHomeBooks.forEach(book => {
            const title = (book.dataset.title || '').toLowerCase();
            const author = (book.dataset.author || '').toLowerCase();
            const category = (book.dataset.category || '').toLowerCase();

            if (title.includes(keyword) || author.includes(keyword) || category.includes(keyword)) {
                const clonedCard = book.cloneNode(true);
                clonedCard.classList.add('is-visible'); 
                bindBookCardEvents(clonedCard);          
                searchResultsList.appendChild(clonedCard);
                matchCount++;
            }
        });

        searchResultCount.textContent = `Found ${matchCount} book(s)`;

        if (matchCount === 0) {
            searchResultsList.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #7a6652;">No matching books found. Try another keyword!</p>`;
        }
    }

    if (searchInput) {
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                showSearchResults(searchInput.value);
                searchBox.classList.remove('active'); 
            }
        });
    }

    if (backHomeBtn) {
        backHomeBtn.addEventListener('click', () => {
            searchView.style.display = 'none';
            homeView.style.display = 'block';
            searchInput.value = '';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
