// Product data
const products = [
    { id: 1, name: "F1 Racing Stripes", description: "F1 aesthetic stripes with chequered racing pattern and racing livery sticker vibes", image: "f1-racing.jpg" },
    { id: 2, name: "Minions Cute", description: "Minions aesthetic yellow with kawaii minion icons and cartoon yellow sticker set", image: "minions.jpg" },
    { id: 3, name: "Anime & Manga", description: "Anime sticker aesthetic with speed lines neon and katakana typography holo", image: "anime.jpg" },
    { id: 4, name: "Y2K Chrome", description: "Y2K holographic chrome with iridescent gradient sticker and chrome wordmark", image: "y2k-chrome.jpg" },
    { id: 5, name: "Coquette Bows", description: "Coquette bow pastel with ribbon lace pearls and girly aesthetic stickers", image: "coquette.jpg" },
    { id: 6, name: "Navratri Glam", description: "Bandhani pattern with mirror work motif and rangoli border garba design", image: "navratri.jpg" },
    { id: 7, name: "Beach Vibes", description: "Summer beach aesthetic with ocean waves and tropical paradise vibes", image: "beach.jpg" },
    { id: 8, name: "Cars & Speed", description: "Racing cars aesthetic with speed lines and automotive passion design", image: "cars.jpg" },
    { id: 9, name: "Chrome Finish", description: "Premium chrome finish with metallic shine and luxury aesthetic appeal", image: "chrome.jpg" },
    { id: 10, name: "Cute Kawaii", description: "Adorable kawaii aesthetic with pastel colors and cute character designs", image: "cute.jpg" },
    { id: 11, name: "Disco Balls", description: "Retro disco ball aesthetic with sparkles and dance floor party vibes", image: "disco-balls.jpg" },
    { id: 12, name: "Floral Beauty", description: "Beautiful flower patterns with botanical elegance and natural charm", image: "flowers.jpg" },
    { id: 13, name: "Football Fever", description: "Sports football aesthetic with team spirit and athletic energy design", image: "football.jpg" },
    { id: 14, name: "Marvel Heroes", description: "Superhero marvel aesthetic with comic book style and heroic designs", image: "marvel.jpg" },
    { id: 15, name: "Navratri Lights", description: "Festival lights aesthetic with colorful illumination and celebration vibes", image: "navratri-lights.jpg" },
    { id: 16, name: "Seashells", description: "Ocean seashells aesthetic with coastal beauty and marine elegance", image: "seashells.jpg" },
    { id: 17, name: "Vogue Fashion", description: "High fashion vogue aesthetic with runway style and glamorous appeal", image: "vogue.jpg" },
    { id: 18, name: "Custom Design", description: "Upload your own design or let us create one for you", isCustom: true }
];

const PRICE_PER_ITEM = 50;
const WHATSAPP_NUMBER = "+91 7744020601";

let currentProductId = null;

// Navratri designs data
const navratriDesigns = [
    { day: 1, color: "white", name: "White", goddess: "Maa Shailputri", meaning: "Purity and Peace", date: "September 22, 2025", images: ["white1.jpg", "white2.jpg"] },
    { day: 2, color: "red", name: "Red", goddess: "Maa Brahmacharini", meaning: "Passion and Strength", date: "September 23, 2025", images: ["red.jpg", "red2.jpg"] },
    { day: 3, color: "royal-blue", name: "Royal Blue", goddess: "Maa Chandraghanta", meaning: "Tranquility and Depth", date: "September 24, 2025", images: ["royalblue1.jpg", "royalblue2.jpg"] },
    { day: 4, color: "yellow", name: "Yellow", goddess: "Maa Kushmanda", meaning: "Joy and Optimism", date: "September 25, 2025", images: ["yellow1.jpg", "yellow2.jpg"] },
    { day: 5, color: "green", name: "Green", goddess: "Maa Skandamata", meaning: "Growth and Harmony", date: "September 26, 2025", images: ["green1.jpg", "green2.jpg"] },
    { day: 6, color: "grey", name: "Grey", goddess: "Maa Katyayani", meaning: "Balance and Wisdom", date: "September 27, 2025", images: ["grey1.jpg", "grey2.jpg"] },
    { day: 7, color: "orange", name: "Orange", goddess: "Maa Kalaratri", meaning: "Energy and Enthusiasm", date: "September 28, 2025", images: ["orange1.jpg", "orange2.jpg"] },
    { day: 8, color: "peacock-green", name: "Peacock Green", goddess: "Maa Mahagauri", meaning: "Beauty and Grace", date: "September 29, 2025", images: ["peacockgreen1.jpg", "peacockgreen2.jpg"] },
    { day: 9, color: "pink", name: "Pink", goddess: "Maa Siddhidatri", meaning: "Love and Compassion", date: "September 30, 2025", images: ["pink1.jpg", "pink2.jpg"] }
];

// DOM Elements - Will be initialized after DOM loads
let modal, modalTitle, customerNameInput, customerPhoneInput, quantitySelect, totalPriceSpan, customDesignUpload, customDesignFiles, filePreview;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    setupEventListeners();
    updateQuantityOptions();
    addInteractiveFeatures();
});

// Initialize DOM elements
function initializeElements() {
    modal = document.getElementById('orderModal');
    modalTitle = document.getElementById('modalTitle');
    customerNameInput = document.getElementById('customerName');
    customerPhoneInput = document.getElementById('customerPhone');
    quantitySelect = document.getElementById('quantity');
    totalPriceSpan = document.getElementById('totalPrice');
    customDesignUpload = document.getElementById('customDesignUpload');
    customDesignFiles = document.getElementById('customDesignFiles');
    filePreview = document.getElementById('filePreview');
    
    console.log('DOM elements initialized:', {
        modal: !!modal,
        modalTitle: !!modalTitle,
        customerNameInput: !!customerNameInput,
        customerPhoneInput: !!customerPhoneInput,
        quantitySelect: !!quantitySelect,
        totalPriceSpan: !!totalPriceSpan,
        customDesignUpload: !!customDesignUpload,
        customDesignFiles: !!customDesignFiles,
        filePreview: !!filePreview
    });
}

// Event listeners
function setupEventListeners() {
    // Quantity change listener
    if (quantitySelect) {
        quantitySelect.addEventListener('change', updateTotalPrice);
    }
    
    // Form validation
    if (customerNameInput) {
        customerNameInput.addEventListener('input', validateForm);
    }
    if (customerPhoneInput) {
        customerPhoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
            validateForm();
        });
    }
    
    // File upload handling
    if (customDesignFiles) {
        customDesignFiles.addEventListener('change', handleFileUpload);
    }
    
    // Modal close on background click
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeOrderModal();
            }
        });
    }
    
    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeOrderModal();
        }
    });
}

// Make functions globally available
window.scrollToProducts = scrollToProducts;
window.openOrderModal = openOrderModal;
window.closeOrderModal = closeOrderModal;
window.sendWhatsAppOrder = sendWhatsAppOrder;
window.viewImage = viewImage;
window.closeImageModal = closeImageModal;
window.orderFromImageModal = orderFromImageModal;
window.openNavratriOrderModal = openNavratriOrderModal;
window.viewNavratriImage = viewNavratriImage;

// Smooth scroll to products section
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Open order modal
function openOrderModal(productId) {
    console.log('Opening modal for product:', productId);
    
    if (!modal) {
        console.error('Modal element not found');
        return;
    }
    
    currentProductId = productId;
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Set modal title
    if (modalTitle) {
        modalTitle.textContent = `Pre-Order: ${product.name}`;
    }
    
    // Show/hide custom design section
    if (customDesignUpload) {
        if (product.isCustom) {
            customDesignUpload.classList.remove('hidden');
        } else {
            customDesignUpload.classList.add('hidden');
        }
    }
    
    // Reset form
    resetForm();
    
    // Show modal
    modal.classList.remove('hidden');
    
    // Focus on name input
    if (customerNameInput) {
        setTimeout(() => customerNameInput.focus(), 100);
    }
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
    
    console.log('Modal opened successfully');
}

// Close order modal
function closeOrderModal() {
    if (modal) {
        modal.classList.add('hidden');
    }
    currentProductId = null;
    resetForm();
    
    // Restore body scrolling
    document.body.style.overflow = '';
    
    console.log('Modal closed');
}

// Reset form
function resetForm() {
    if (customerNameInput) customerNameInput.value = '';
    if (customerPhoneInput) customerPhoneInput.value = '';
    if (quantitySelect) quantitySelect.value = '1';
    
    const customNotesTextarea = document.getElementById('customDesignNotes');
    if (customNotesTextarea) customNotesTextarea.value = '';
    
    // Clear file uploads and preview
    if (customDesignFiles) customDesignFiles.value = '';
    if (filePreview) filePreview.innerHTML = '';
    
    updateTotalPrice();
    validateForm();
}

// Handle file upload and preview
function handleFileUpload(event) {
    const files = event.target.files;
    if (!files || !filePreview) return;
    
    filePreview.innerHTML = '';
    
    Array.from(files).forEach((file, index) => {
        if (file.size > 10 * 1024 * 1024) { // 10MB limit
            alert(`File "${file.name}" is too large. Please choose files under 10MB.`);
            return;
        }
        
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        
        const fileName = document.createElement('span');
        fileName.className = 'file-name';
        fileName.textContent = file.name;
        
        const fileSize = document.createElement('span');
        fileSize.className = 'file-size';
        fileSize.textContent = `(${(file.size / 1024 / 1024).toFixed(2)} MB)`;
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'file-remove';
        removeBtn.textContent = '×';
        removeBtn.type = 'button';
        removeBtn.onclick = () => removeFile(index);
        
        fileItem.appendChild(fileName);
        fileItem.appendChild(fileSize);
        fileItem.appendChild(removeBtn);
        
        // Show image preview for image files
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = document.createElement('img');
                img.className = 'file-thumbnail';
                img.src = e.target.result;
                img.alt = file.name;
                fileItem.insertBefore(img, fileName);
            };
            reader.readAsDataURL(file);
        }
        
        filePreview.appendChild(fileItem);
    });
}

// Remove file from preview
function removeFile(indexToRemove) {
    if (!customDesignFiles || !filePreview) return;
    
    const dt = new DataTransfer();
    const files = customDesignFiles.files;
    
    Array.from(files).forEach((file, index) => {
        if (index !== indexToRemove) {
            dt.items.add(file);
        }
    });
    
    customDesignFiles.files = dt.files;
    handleFileUpload({ target: customDesignFiles });
}

// Update quantity options in select
function updateQuantityOptions() {
    if (!quantitySelect) return;
    
    quantitySelect.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `${i} piece${i > 1 ? 's' : ''} - ₹${i * PRICE_PER_ITEM}`;
        quantitySelect.appendChild(option);
    }
}

// Update total price
function updateTotalPrice() {
    if (!quantitySelect || !totalPriceSpan) return;
    
    const quantity = parseInt(quantitySelect.value) || 1;
    const total = quantity * PRICE_PER_ITEM;
    totalPriceSpan.textContent = `₹${total}`;
}

// Form validation
function validateForm() {
    if (!customerNameInput || !customerPhoneInput) return;
    
    const name = customerNameInput.value.trim();
    const phone = customerPhoneInput.value.trim();
    
    // Name validation
    if (name.length < 2) {
        customerNameInput.setCustomValidity('Please enter a valid name (at least 2 characters)');
    } else {
        customerNameInput.setCustomValidity('');
    }
    
    // Phone validation (basic Indian mobile number format)
    const phoneDigits = phone.replace(/\D/g, '');
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneDigits)) {
        customerPhoneInput.setCustomValidity('Please enter a valid 10-digit mobile number');
    } else {
        customerPhoneInput.setCustomValidity('');
    }
    
    // Enable/disable submit button
    const submitBtn = document.querySelector('.modal-footer .btn--primary');
    const isValid = name.length >= 2 && phoneRegex.test(phoneDigits);
    
    if (submitBtn) {
        submitBtn.disabled = !isValid;
    }
    
    return isValid;
}

// Format phone number input
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.slice(-10);
    }
    
    // Format as: 98765 43210
    if (value.length > 5) {
        value = value.slice(0, 5) + ' ' + value.slice(5);
    }
    
    input.value = value;
}

// Send WhatsApp order
function sendWhatsAppOrder() {
    console.log('Sending WhatsApp order...');
    
    if (!currentProductId) {
        alert('Please select a product first');
        return;
    }
    
    const product = products.find(p => p.id === currentProductId);
    if (!product) {
        alert('Product not found');
        return;
    }
    
    if (!customerNameInput || !customerPhoneInput || !quantitySelect) {
        alert('Form elements not found');
        return;
    }
    
    const name = customerNameInput.value.trim();
    const phone = customerPhoneInput.value.trim();
    const quantity = parseInt(quantitySelect.value) || 1;
    const total = quantity * PRICE_PER_ITEM;
    const customNotesTextarea = document.getElementById('customDesignNotes');
    const customNotes = customNotesTextarea ? customNotesTextarea.value.trim() : '';
    const uploadedFiles = customDesignFiles ? customDesignFiles.files : null;
    
    // Validate required fields
    if (!name || !phone) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Basic phone validation
    const phoneDigits = phone.replace(/\D/g, '');
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneDigits)) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    // Create WhatsApp message
    let message = `🎊 *Navratri 2025 Dandiya Skin Pre-Order* 🎊\n\n`;
    message += `👋 *Customer Details:*\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n\n`;
    message += `🎯 *Order Details:*\n`;
    message += `Design: ${product.name}\n`;
    message += `Description: ${product.description}\n`;
    message += `Quantity: ${quantity} piece${quantity > 1 ? 's' : ''}\n`;
    message += `Price per piece: ₹${PRICE_PER_ITEM}\n`;
    message += `*Total Amount: ₹${total}*\n\n`;
    
    if (product.isCustom && customNotes) {
        message += `✨ *Custom Design Notes:*\n${customNotes}\n\n`;
    }
    
    if (product.isCustom && uploadedFiles && uploadedFiles.length > 0) {
        message += `📎 *Design Files Uploaded:* ${uploadedFiles.length} file(s)\n`;
        Array.from(uploadedFiles).forEach((file, index) => {
            message += `${index + 1}. ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)\n`;
        });
        message += `\n*Note:* Please share these files via WhatsApp after sending this message.\n\n`;
    }
    
    message += `📅 *Delivery:* Before September 28, 2025\n`;
    message += `💳 *Payment:* After order confirmation\n\n`;
    message += `🚚 *Free shipping across India*\n\n`;
    message += `Thank you for choosing Stix 'N' Vibes! 🙏\n`;
    message += `We'll confirm your order and share payment details soon.`;
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodedMessage}`;
    
    console.log('Opening WhatsApp with URL:', whatsappUrl);
    
    // Show loading state
    showWhatsAppLoading();
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Close modal after opening WhatsApp
    setTimeout(() => {
        closeOrderModal();
        showOrderConfirmation();
    }, 1000);
}

// Show loading state for WhatsApp button
function showWhatsAppLoading() {
    const submitBtn = document.querySelector('.modal-footer .btn--primary');
    if (submitBtn) {
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Opening WhatsApp...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
}

// Show order confirmation
function showOrderConfirmation() {
    const confirmationMessage = `🎉 Order initiated successfully!\n\nYou'll be redirected to WhatsApp where you can:\n• Review your order details\n• Send the message to confirm\n• Receive payment instructions\n\nThank you for choosing Stix 'N' Vibes!`;
    alert(confirmationMessage);
}

// Add interactive features
function addInteractiveFeatures() {
    // Add hover effects to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add scroll animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('.products, .navratri-colors, .features, .pricing');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Add current day highlighting for Navratri colors
    highlightCurrentNavratriDay();
    
    // Add festive animation
    addFestiveAnimation();
}

// Highlight current Navratri day
function highlightCurrentNavratriDay() {
    const today = new Date();
    const navratriStartDate = new Date('2025-09-22');
    const daysDiff = Math.floor((today - navratriStartDate) / (1000 * 60 * 60 * 24));
    
    // If it's during Navratri (days 0-8), highlight the current day
    if (daysDiff >= 0 && daysDiff <= 8) {
        const colorCards = document.querySelectorAll('.color-card');
        if (colorCards[daysDiff]) {
            colorCards[daysDiff].style.border = '3px solid var(--color-primary)';
            colorCards[daysDiff].style.boxShadow = '0 0 20px rgba(33, 128, 141, 0.3)';
            
            // Create today indicator
            const todayIndicator = document.createElement('div');
            todayIndicator.textContent = 'TODAY';
            todayIndicator.style.cssText = `
                position: absolute;
                top: 10px;
                right: 10px;
                background: var(--color-primary);
                color: white;
                border-radius: 50%;
                width: 60px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 10px;
                font-weight: bold;
                border-radius: 10px;
            `;
            
            colorCards[daysDiff].style.position = 'relative';
            colorCards[daysDiff].appendChild(todayIndicator);
        }
    }
}

// Add festive animation to hero section
function addFestiveAnimation() {
    const festivePattern = document.querySelector('.festive-pattern');
    if (festivePattern) {
        setInterval(() => {
            const rotation = Math.random() * 10 - 5;
            const scale = 1 + Math.random() * 0.1;
            festivePattern.style.transform = `rotate(${rotation}deg) scale(${scale})`;
        }, 3000);
    }
}

// Add keyboard navigation for modal
document.addEventListener('keydown', function(e) {
    if (modal && !modal.classList.contains('hidden')) {
        if (e.key === 'Tab') {
            // Handle tab navigation within modal
            const focusableElements = modal.querySelectorAll('input, select, button, textarea');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
        
        if (e.key === 'Enter' && document.activeElement && document.activeElement.classList.contains('btn--primary')) {
            e.preventDefault();
            sendWhatsAppOrder();
        }
    }
});

// Debug function to check if everything is working
function debugApp() {
    console.log('Debug Info:', {
        productsCount: products.length,
        modalExists: !!modal,
        currentProductId,
        WHATSAPP_NUMBER,
        PRICE_PER_ITEM
    });
}

// Make debug function available globally
window.debugApp = debugApp;

// Image viewer functionality
let currentImageProductId = null;

function viewImage(imageSrc, designName) {
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const imageModalTitle = document.getElementById('imageModalTitle');
    
    if (!imageModal || !modalImage || !imageModalTitle) {
        console.error('Image modal elements not found');
        return;
    }
    
    // Find the product ID from the image source
    const product = products.find(p => p.image && imageSrc.includes(p.image));
    currentImageProductId = product ? product.id : null;
    
    modalImage.src = imageSrc;
    modalImage.alt = designName;
    imageModalTitle.textContent = designName;
    
    imageModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    const imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.classList.add('hidden');
    }
    currentImageProductId = null;
    document.body.style.overflow = '';
}

function orderFromImageModal() {
    if (currentImageProductId) {
        closeImageModal();
        openOrderModal(currentImageProductId);
    }
}

// Close image modal on background click
document.addEventListener('DOMContentLoaded', function() {
    const imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.addEventListener('click', function(e) {
            if (e.target === imageModal) {
                closeImageModal();
            }
        });
    }
    
    // Close gallery modal on background click
    const galleryModal = document.getElementById('navratri-gallery');
    if (galleryModal) {
        galleryModal.addEventListener('click', function(e) {
            if (e.target === galleryModal) {
                closeNavratriGallery();
            }
        });
    }
    
    // Close modals with Escape key and add gallery navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (imageModal && !imageModal.classList.contains('hidden')) {
                closeImageModal();
            }
            const navratriGallery = document.getElementById('navratri-gallery');
            if (navratriGallery && navratriGallery.style.display === 'block') {
                closeNavratriGallery();
            }
        }
        
        // Gallery keyboard navigation (only when gallery is open)
        const navratriGallery = document.getElementById('navratri-gallery');
        if (navratriGallery && navratriGallery.style.display === 'block' && currentGallery) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevGalleryImage();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextGalleryImage();
            }
        }
    });
    
    // Initialize Navratri carousels
    initializeNavratriCarousels();
});

// Navratri-specific functions
function viewNavratriImage(imageSrc, designName) {
    viewImage(imageSrc, designName);
}

// Navratri Carousel Functions
let navratriCarouselIntervals = {};
let currentGallery = null;

// Show specific image in navratri carousel
function showNavratriImage(day, imageIndex) {
    const carousel = document.querySelector(`.navratri-carousel[data-day="${day}"]`);
    if (!carousel) return;
    
    const images = carousel.querySelectorAll('.navratri-image');
    const dots = carousel.querySelectorAll('.dot');
    
    // Hide all images
    images.forEach(img => img.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Show selected image
    if (images[imageIndex]) {
        images[imageIndex].classList.add('active');
        dots[imageIndex].classList.add('active');
    }
}

// Auto-swipe functionality for navratri carousel
function startNavratriAutoSwipe(day) {
    const carousel = document.querySelector(`.navratri-carousel[data-day="${day}"]`);
    if (!carousel) return;
    
    const images = carousel.querySelectorAll('.navratri-image');
    if (images.length <= 1) return;
    
    let currentIndex = 0;
    
    navratriCarouselIntervals[day] = setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        showNavratriImage(day, currentIndex);
    }, 3000); // Switch every 3 seconds
}

// Stop auto-swipe for specific day
function stopNavratriAutoSwipe(day) {
    if (navratriCarouselIntervals[day]) {
        clearInterval(navratriCarouselIntervals[day]);
        delete navratriCarouselIntervals[day];
    }
}

// Enhanced gallery viewer for multiple images
function openNavratriGallery(day, startIndex = 0) {
    const design = navratriDesigns.find(d => d.day === day);
    if (!design || !design.images || design.images.length === 0) return;
    
    currentGallery = {
        images: design.images.map(img => `images/navratri/${img}`),
        currentIndex: startIndex,
        title: design.goddess,
        day: day,
        previousFocus: document.activeElement // Store previous focus for restoration
    };
    
    showGalleryImage();
    const galleryModal = document.getElementById('navratri-gallery');
    if (galleryModal) {
        galleryModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Set focus to modal for accessibility
        const closeButton = galleryModal.querySelector('.modal-close');
        if (closeButton) closeButton.focus();
        
        // Add ARIA attributes
        galleryModal.setAttribute('role', 'dialog');
        galleryModal.setAttribute('aria-modal', 'true');
        galleryModal.setAttribute('aria-labelledby', 'gallery-title');
    }
}

// Gallery navigation
function showGalleryImage() {
    const modal = document.getElementById('navratri-gallery');
    if (!modal || !currentGallery) return;
    
    const img = modal.querySelector('.gallery-image');
    const title = modal.querySelector('.gallery-title');
    const counter = modal.querySelector('.gallery-counter');
    
    if (currentGallery && currentGallery.images[currentGallery.currentIndex]) {
        if (img) {
            img.src = currentGallery.images[currentGallery.currentIndex];
            img.alt = `${currentGallery.title} - Design ${currentGallery.currentIndex + 1}`;
        }
        if (title) title.textContent = currentGallery.title;
        if (counter) counter.textContent = `${currentGallery.currentIndex + 1} / ${currentGallery.images.length}`;
    }
}

function nextGalleryImage() {
    if (currentGallery && currentGallery.images.length > 1) {
        currentGallery.currentIndex = (currentGallery.currentIndex + 1) % currentGallery.images.length;
        showGalleryImage();
    }
}

function prevGalleryImage() {
    if (currentGallery && currentGallery.images.length > 1) {
        currentGallery.currentIndex = (currentGallery.currentIndex - 1 + currentGallery.images.length) % currentGallery.images.length;
        showGalleryImage();
    }
}

function closeNavratriGallery() {
    const galleryModal = document.getElementById('navratri-gallery');
    if (galleryModal) {
        galleryModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
        
        // Remove ARIA attributes
        galleryModal.removeAttribute('role');
        galleryModal.removeAttribute('aria-modal');
        galleryModal.removeAttribute('aria-labelledby');
    }
    
    // Restore focus to previous element for accessibility
    if (currentGallery && currentGallery.previousFocus) {
        currentGallery.previousFocus.focus();
    }
    
    currentGallery = null;
}

// Order from gallery
function orderNavratriFromGallery() {
    if (currentGallery && currentGallery.day) {
        const design = navratriDesigns.find(d => d.day === currentGallery.day);
        if (design) {
            closeNavratriGallery();
            openNavratriOrderModal(design.day, design.name.toLowerCase().replace(' ', '-'));
        }
    }
}

// Initialize all navratri carousels on page load
function initializeNavratriCarousels() {
    // Start auto-swipe for all navratri carousels
    for (let day = 1; day <= 9; day++) {
        const carousel = document.querySelector(`.navratri-carousel[data-day="${day}"]`);
        if (carousel) {
            // Add ARIA labels for accessibility
            carousel.setAttribute('role', 'region');
            carousel.setAttribute('aria-label', `Day ${day} Navratri design carousel`);
            
            // Add touch gesture support for mobile
            let touchStartX = 0;
            let touchEndX = 0;
            
            carousel.addEventListener('touchstart', function(e) {
                touchStartX = e.changedTouches[0].screenX;
                stopNavratriAutoSwipe(day); // Pause auto-swipe during touch
            }, { passive: true });
            
            carousel.addEventListener('touchend', function(e) {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe(day);
                // Resume auto-swipe after a delay
                setTimeout(() => startNavratriAutoSwipe(day), 3000);
            }, { passive: true });
            
            function handleSwipe(day) {
                const swipeThreshold = 50; // Minimum swipe distance
                const swipeDistance = touchStartX - touchEndX;
                
                if (Math.abs(swipeDistance) > swipeThreshold) {
                    const currentActive = carousel.querySelector('.navratri-image.active');
                    const images = carousel.querySelectorAll('.navratri-image');
                    const currentIndex = Array.from(images).indexOf(currentActive);
                    
                    if (swipeDistance > 0) {
                        // Swiped left - show next image
                        const nextIndex = (currentIndex + 1) % images.length;
                        showNavratriImage(day, nextIndex);
                    } else {
                        // Swiped right - show previous image
                        const prevIndex = (currentIndex - 1 + images.length) % images.length;
                        showNavratriImage(day, prevIndex);
                    }
                }
            }
            
            // Add keyboard navigation
            carousel.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const currentActive = carousel.querySelector('.navratri-image.active');
                    const images = carousel.querySelectorAll('.navratri-image');
                    const currentIndex = Array.from(images).indexOf(currentActive);
                    const prevIndex = (currentIndex - 1 + images.length) % images.length;
                    showNavratriImage(day, prevIndex);
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    const currentActive = carousel.querySelector('.navratri-image.active');
                    const images = carousel.querySelectorAll('.navratri-image');
                    const currentIndex = Array.from(images).indexOf(currentActive);
                    const nextIndex = (currentIndex + 1) % images.length;
                    showNavratriImage(day, nextIndex);
                }
            });
            
            // Make carousel focusable for keyboard navigation
            carousel.setAttribute('tabindex', '0');
            
            // Add hover pause functionality
            carousel.addEventListener('mouseenter', () => stopNavratriAutoSwipe(day));
            carousel.addEventListener('mouseleave', () => startNavratriAutoSwipe(day));
            
            // Pause on focus for accessibility
            carousel.addEventListener('focus', () => stopNavratriAutoSwipe(day));
            carousel.addEventListener('blur', () => startNavratriAutoSwipe(day));
            
            // Start auto-swipe
            startNavratriAutoSwipe(day);
        }
    }
}

function openNavratriOrderModal(day, color) {
    const navratriDesign = navratriDesigns.find(d => d.day === day);
    if (!navratriDesign) {
        console.error('Navratri design not found for day:', day);
        return;
    }
    
    console.log('Opening Navratri order modal for:', navratriDesign);
    
    if (!modal) {
        console.error('Modal element not found');
        return;
    }
    
    // Set a special ID to indicate this is a Navratri order
    currentProductId = `navratri-${day}`;
    
    // Set modal title
    if (modalTitle) {
        modalTitle.textContent = `Pre-Order: Day ${day} - ${navratriDesign.name} (${navratriDesign.goddess})`;
    }
    
    // Hide custom design section for Navratri orders
    if (customDesignUpload) {
        customDesignUpload.classList.add('hidden');
    }
    
    // Reset form
    resetForm();
    
    // Show modal
    modal.classList.remove('hidden');
    
    // Focus on name input
    if (customerNameInput) {
        setTimeout(() => customerNameInput.focus(), 100);
    }
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
    
    console.log('Navratri modal opened successfully');
}

// Override sendWhatsAppOrder to handle Navratri designs
const originalSendWhatsAppOrder = sendWhatsAppOrder;
window.sendWhatsAppOrder = function() {
    // Check if this is a Navratri order
    if (currentProductId && currentProductId.startsWith('navratri-')) {
        sendNavratriWhatsAppOrder();
    } else {
        originalSendWhatsAppOrder();
    }
};

function sendNavratriWhatsAppOrder() {
    console.log('Sending Navratri WhatsApp order...');
    
    if (!currentProductId || !currentProductId.startsWith('navratri-')) {
        alert('Please select a Navratri design first');
        return;
    }
    
    const day = parseInt(currentProductId.replace('navratri-', ''));
    const navratriDesign = navratriDesigns.find(d => d.day === day);
    if (!navratriDesign) {
        alert('Navratri design not found');
        return;
    }
    
    if (!customerNameInput || !customerPhoneInput || !quantitySelect) {
        alert('Form elements not found');
        return;
    }
    
    const name = customerNameInput.value.trim();
    const phone = customerPhoneInput.value.trim();
    const quantity = parseInt(quantitySelect.value) || 1;
    const total = quantity * PRICE_PER_ITEM;
    
    // Validate required fields
    if (!name || !phone) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Basic phone validation
    const phoneDigits = phone.replace(/\D/g, '');
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneDigits)) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    // Create WhatsApp message for Navratri design
    let message = `🎊 *Navratri 2025 Special Design Pre-Order* 🎊\n\n`;
    message += `👋 *Customer Details:*\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n\n`;
    message += `🕉️ *Navratri Design Details:*\n`;
    message += `Day ${navratriDesign.day} - ${navratriDesign.name}\n`;
    message += `Goddess: ${navratriDesign.goddess}\n`;
    message += `Significance: ${navratriDesign.meaning}\n`;
    message += `Festival Date: ${navratriDesign.date}\n`;
    message += `Quantity: ${quantity} piece${quantity > 1 ? 's' : ''}\n`;
    message += `Price per piece: ₹${PRICE_PER_ITEM}\n`;
    message += `*Total Amount: ₹${total}*\n\n`;
    message += `📅 *Delivery:* Before September 28, 2025\n`;
    message += `💳 *Payment:* After order confirmation\n\n`;
    message += `🚚 *Free shipping across India*\n\n`;
    message += `Thank you for choosing Stix 'N' Vibes for your Navratri celebrations! 🙏\n`;
    message += `We'll confirm your order and share payment details soon.`;
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodedMessage}`;
    
    console.log('Opening WhatsApp with Navratri URL:', whatsappUrl);
    
    // Show loading state
    showWhatsAppLoading();
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Close modal after opening WhatsApp
    setTimeout(() => {
        closeOrderModal();
        showOrderConfirmation();
    }, 1000);
}