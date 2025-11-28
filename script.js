// Rotating 3D Model Showcase
let currentModelIndex = 0;
const modelItems = document.querySelectorAll('.model-item');
const totalModels = modelItems.length;

function rotateModels() {
    modelItems[currentModelIndex].classList.remove('active');
    currentModelIndex = (currentModelIndex + 1) % totalModels;
    modelItems[currentModelIndex].classList.add('active');
}

// Rotate models every 4 seconds
setInterval(rotateModels, 4000);

// Interactive Location Mapper
const mapPlaceholder = document.getElementById('mapPlaceholder');
const locationMarker = document.getElementById('locationMarker');
const latitudeInput = document.getElementById('latitude');
const longitudeInput = document.getElementById('longitude');
const locationName = document.getElementById('locationName');
const elevationRange = document.getElementById('elevationRange');
const areaCoverage = document.getElementById('areaCoverage');
const recommendedScale = document.getElementById('recommendedScale');

// Sample location data for demonstration
const locationData = {
    'mountain': { name: 'Mountain Range', elevation: '2,500 - 4,200m', area: '25 km²', scale: '1:5000' },
    'coast': { name: 'Coastal Region', elevation: '0 - 150m', area: '15 km²', scale: '1:2500' },
    'urban': { name: 'Urban Landscape', elevation: '50 - 200m', area: '10 km²', scale: '1:1000' },
    'valley': { name: 'Valley System', elevation: '800 - 1,800m', area: '30 km²', scale: '1:5000' }
};

mapPlaceholder.addEventListener('click', function(e) {
    const rect = mapPlaceholder.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate relative position (0-1)
    const relX = x / rect.width;
    const relY = y / rect.height;
    
    // Convert to approximate lat/long (demo coordinates)
    const lat = (relY * 180 - 90).toFixed(4);
    const lon = (relX * 360 - 180).toFixed(4);
    
    // Update inputs
    latitudeInput.value = lat;
    longitudeInput.value = lon;
    
    // Show marker
    locationMarker.style.display = 'block';
    locationMarker.style.left = (relX * 100) + '%';
    locationMarker.style.top = (relY * 100) + '%';
    
    // Determine location type based on click position
    let locationType = 'mountain';
    if (relY > 0.7) locationType = 'coast';
    else if (relX > 0.6 && relX < 0.8) locationType = 'urban';
    else if (relY > 0.4 && relY < 0.6) locationType = 'valley';
    
    // Update location info
    const data = locationData[locationType];
    locationName.textContent = data.name;
    elevationRange.textContent = data.elevation;
    areaCoverage.textContent = data.area;
    recommendedScale.textContent = data.scale;
    
    // Add visual feedback
    mapPlaceholder.style.boxShadow = '0 0 20px rgba(2, 136, 209, 0.5)';
    setTimeout(() => {
        mapPlaceholder.style.boxShadow = '';
    }, 500);
});

// Material Selection Configurator
const materialType = document.getElementById('materialType');
const colorButtons = document.querySelectorAll('.color-btn');
const scaleSelect = document.getElementById('scale');
const modelSize = document.getElementById('modelSize');
const sizeValue = document.getElementById('sizeValue');
const verticalExag = document.getElementById('verticalExag');
const exagValue = document.getElementById('exagValue');
const previewTerrain = document.getElementById('previewTerrain');
const addToCartBtn = document.getElementById('addToCart');

// Color selection
colorButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        colorButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const color = this.dataset.color;
        updatePreviewColor(color);
    });
});

function updatePreviewColor(color) {
    const colors = {
        'brown': ['#5D4037', '#8D6E63', '#5D4037'],
        'green': ['#2E7D32', '#4CAF50', '#2E7D32'],
        'blue': ['#0288D1', '#03A9F4', '#0288D1'],
        'black': ['#212121', '#424242', '#212121']
    };
    
    const colorSet = colors[color] || colors['brown'];
    previewTerrain.style.background = `linear-gradient(135deg, ${colorSet[0]} 0%, ${colorSet[1]} 50%, ${colorSet[0]} 100%)`;
}

// Model size slider
modelSize.addEventListener('input', function() {
    const size = this.value;
    sizeValue.textContent = `${size}cm × ${size}cm`;
    
    // Update preview size
    const baseSize = size * 6.67; // Scale factor
    previewTerrain.style.width = baseSize + 'px';
    previewTerrain.style.height = baseSize + 'px';
});

// Vertical exaggeration slider
verticalExag.addEventListener('input', function() {
    const exag = parseFloat(this.value);
    exagValue.textContent = `${exag}×`;
    
    // Update terrain shape based on exaggeration
    const exagPercent = (exag - 1) * 25; // Convert to percentage
    const topPoint = 20 - exagPercent;
    previewTerrain.style.clipPath = `polygon(30% ${70 + exagPercent}%, 50% ${topPoint}%, 70% ${70 + exagPercent}%, 60% ${80 + exagPercent}%, 40% ${80 + exagPercent}%)`;
});

// Material type change
materialType.addEventListener('change', function() {
    // Could add material-specific visual changes here
    console.log('Material changed to:', this.value);
});

// Scale change
scaleSelect.addEventListener('change', function() {
    // Update recommended size based on scale
    console.log('Scale changed to:', this.value);
});

// Add to cart functionality
addToCartBtn.addEventListener('click', function() {
    const config = {
        material: materialType.value,
        color: document.querySelector('.color-btn.active').dataset.color,
        scale: scaleSelect.value,
        size: modelSize.value,
        verticalExag: verticalExag.value,
        location: {
            lat: latitudeInput.value,
            lon: longitudeInput.value
        }
    };
    
    // Visual feedback
    this.textContent = 'Added to Cart!';
    this.style.backgroundColor = '#4CAF50';
    
    setTimeout(() => {
        this.textContent = 'Add to Cart';
        this.style.backgroundColor = '';
    }, 2000);
    
    console.log('Configuration:', config);
    // In a real application, this would send data to a backend
});

// Smooth scrolling for navigation links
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

// Initialize preview with default values
updatePreviewColor('brown');

// Add parallax effect on scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Add intersection observer for fade-in animations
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

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(card);
});

