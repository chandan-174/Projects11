// Pricing Calculation Logic
const PRICING_CONFIG = {
    // Base prices per unit
    users: 1,           // $1 per user
    storage: 2.99,      // $2.99 per GB
    features: 5,        // $5 per 10% increment
    
    // Discount factors
    storageDiscount: {
        500: 0.9,       // 10% discount at 500GB
        2000: 0.8,      // 20% discount at 2000GB
        5000: 0.7       // 30% discount at 5000GB
    },
    
    annualDiscount: 0.8 // 20% off annual
};

class PricingCalculator {
    constructor() {
        this.usersSlider = document.getElementById('users-slider');
        this.storageSlider = document.getElementById('storage-slider');
        this.featuresSlider = document.getElementById('features-slider');
        this.monthlyRadio = document.getElementById('monthly');
        this.annualRadio = document.getElementById('annual');
        
        this.usersValue = document.getElementById('users-value');
        this.storageValue = document.getElementById('storage-value');
        this.featuresValue = document.getElementById('features-value');
        
        this.priceAmount = document.getElementById('price-amount');
        this.pricePeriod = document.getElementById('price-period');
        
        this.breakdownUsers = document.getElementById('breakdown-users');
        this.breakdownStorage = document.getElementById('breakdown-storage');
        this.breakdownFeatures = document.getElementById('breakdown-features');
        this.breakdownUsersPrice = document.getElementById('breakdown-users-price');
        this.breakdownStoragePrice = document.getElementById('breakdown-storage-price');
        this.breakdownFeaturesPrice = document.getElementById('breakdown-features-price');
        this.breakdownDiscount = document.getElementById('breakdown-discount');
        this.discountItem = document.getElementById('discount-item');
        
        this.initEventListeners();
        this.updatePricing();
    }
    
    initEventListeners() {
        this.usersSlider.addEventListener('input', () => this.updatePricing());
        this.storageSlider.addEventListener('input', () => this.updatePricing());
        this.featuresSlider.addEventListener('input', () => this.updatePricing());
        this.monthlyRadio.addEventListener('change', () => this.updatePricing());
        this.annualRadio.addEventListener('change', () => this.updatePricing());
    }
    
    calculateStorageDiscount(storageGB) {
        const discounts = PRICING_CONFIG.storageDiscount;
        if (storageGB >= 5000) return discounts[5000];
        if (storageGB >= 2000) return discounts[2000];
        if (storageGB >= 500) return discounts[500];
        return 1; // No discount
    }
    
    formatPrice(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }
    
    formatNumber(num) {
        return new Intl.NumberFormat('en-US').format(num);
    }
    
    calculateMonthlyPrice() {
        const users = parseInt(this.usersSlider.value);
        const storage = parseInt(this.storageSlider.value);
        const features = parseInt(this.featuresSlider.value);
        
        // Calculate individual components
        const usersPrice = users * PRICING_CONFIG.users;
        const storageDiscount = this.calculateStorageDiscount(storage);
        const storagePrice = storage * PRICING_CONFIG.storage * storageDiscount;
        const featuresPrice = (features / 10) * PRICING_CONFIG.features;
        
        const monthlyPrice = usersPrice + storagePrice + featuresPrice;
        
        return {
            users: usersPrice,
            storage: storagePrice,
            features: featuresPrice,
            monthly: monthlyPrice,
            usersCount: users,
            storageGB: storage,
            featuresPercent: features
        };
    }
    
    updatePricing() {
        const pricing = this.calculateMonthlyPrice();
        const isAnnual = this.annualRadio.checked;
        
        // Update display values
        this.usersValue.textContent = this.formatNumber(pricing.usersCount);
        this.storageValue.textContent = this.formatNumber(pricing.storageGB);
        this.featuresValue.textContent = pricing.featuresPercent;
        
        // Calculate final price
        let finalPrice = pricing.monthly;
        let annualTotal = finalPrice * 12;
        let discountAmount = 0;
        
        if (isAnnual) {
            discountAmount = annualTotal * (1 - PRICING_CONFIG.annualDiscount);
            finalPrice = annualTotal - discountAmount;
            finalPrice = Math.round(finalPrice);
            this.pricePeriod.textContent = '/year';
            this.discountItem.style.display = 'flex';
            this.breakdownDiscount.textContent = `-${this.formatPrice(discountAmount)}`;
        } else {
            finalPrice = Math.round(finalPrice);
            this.pricePeriod.textContent = '/month';
            this.discountItem.style.display = 'none';
        }
        
        // Update main price display
        this.priceAmount.textContent = this.formatNumber(finalPrice);
        
        // Update breakdown
        this.breakdownUsers.textContent = this.formatNumber(pricing.usersCount);
        this.breakdownStorage.textContent = this.formatNumber(pricing.storageGB);
        this.breakdownFeatures.textContent = pricing.featuresPercent;
        
        const monthlyBreakdown = pricing.monthly;
        let usersBreakdown = pricing.users;
        let storageBreakdown = pricing.storage;
        let featuresBreakdown = pricing.features;
        
        if (isAnnual) {
            const annualFactor = PRICING_CONFIG.annualDiscount;
            usersBreakdown = pricing.users * 12 * annualFactor;
            storageBreakdown = pricing.storage * 12 * annualFactor;
            featuresBreakdown = pricing.features * 12 * annualFactor;
        }
        
        this.breakdownUsersPrice.textContent = this.formatPrice(usersBreakdown);
        this.breakdownStoragePrice.textContent = this.formatPrice(storageBreakdown);
        this.breakdownFeaturesPrice.textContent = this.formatPrice(featuresBreakdown);
        
        this.addPriceAnimation();
    }
    
    addPriceAnimation() {
        this.priceAmount.style.animation = 'none';
        setTimeout(() => {
            this.priceAmount.style.animation = 'priceUpdate 0.5s ease';
        }, 10);
    }
}

// Initialize calculator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new PricingCalculator();
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// CSS Animation for price updates
const style = document.createElement('style');
style.textContent = `
    @keyframes priceUpdate {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        50% {
            transform: scale(1.1);
            opacity: 0.8;
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
