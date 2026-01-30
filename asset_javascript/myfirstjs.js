// calculator.js - South African Rand version
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const ageSlider = document.getElementById('age');
    const ageValue = document.getElementById('age-value');
    const carValueInput = document.getElementById('carValue');
    const licenseYes = document.getElementById('license-yes');
    const licenseNo = document.getElementById('license-no');
    const coverageSelect = document.getElementById('coverage');
    const claimsSelect = document.getElementById('claims');
    const premiumAmount = document.getElementById('premium-amount');
    const annualAmount = document.getElementById('annual-amount');
    
    // Breakdown elements
    const baseRateElement = document.getElementById('base-rate');
    const ageFactorElement = document.getElementById('age-factor');
    const carValueFactorElement = document.getElementById('car-value-factor');
    const licenseFactorElement = document.getElementById('license-factor');
    const coverageFactorElement = document.getElementById('coverage-factor');
    const claimsFactorElement = document.getElementById('claims-factor');
    const totalPremiumElement = document.getElementById('total-premium');
    
    // Reset button
    const resetButton = document.getElementById('reset-calculator');
    
    // Premium calculation constants for South African context
    const BASE_RATE = 350; // Base monthly premium in ZAR
    const AGE_FACTOR_YOUNG = 1.8;   // Under 25 (higher risk in SA context)
    const AGE_FACTOR_MID = 1.0;     // 25-65
    const AGE_FACTOR_SENIOR = 1.4;  // Over 65
    const CAR_VALUE_PERCENTAGE = 0.0035; // 4.2% annual = 0.35% monthly (adjusted for SA)
    const NO_LICENSE_MULTIPLIER = 2.8;   // 180% increase (stricter in SA)
    const COVERAGE_MULTIPLIERS = {
        'third-party': 0.6,
        'comprehensive': 1.0,
        'premium': 1.5
    };
    const CLAIMS_MULTIPLIERS = {
        '0': 1.0,
        '1': 1.2,
        '2': 1.5,
        '3': 2.0
    };
    
    // Initialize calculator
    updatePremium();
    
    // Event Listeners
    ageSlider.addEventListener('input', function() {
        ageValue.textContent = this.value;
        updatePremium();
    });
    
    carValueInput.addEventListener('input', updatePremium);
    
    licenseYes.addEventListener('click', function() {
        licenseYes.classList.add('active');
        licenseNo.classList.remove('active');
        updatePremium();
    });
    
    licenseNo.addEventListener('click', function() {
        licenseNo.classList.add('active');
        licenseYes.classList.remove('active');
        updatePremium();
    });
    
    coverageSelect.addEventListener('change', updatePremium);
    claimsSelect.addEventListener('change', updatePremium);
    
    resetButton.addEventListener('click', resetCalculator);
    
    // Format currency for South African Rand
    function formatZAR(amount) {
        return new Intl.NumberFormat('en-ZA', {
            style: 'currency',
            currency: 'ZAR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }
    
    // Premium Calculation Function
    function updatePremium() {
        // Get input values
        const age = parseInt(ageSlider.value);
        const carValue = parseFloat(carValueInput.value) || 0;
        const hasLicense = licenseYes.classList.contains('active');
        const coverageLevel = coverageSelect.value;
        const claims = claimsSelect.value;
        
        // Calculate base components
        let baseRate = BASE_RATE;
        let ageFactor = calculateAgeFactor(age);
        let carValueFactor = carValue * CAR_VALUE_PERCENTAGE;
        let licenseFactor = hasLicense ? 0 : (baseRate + carValueFactor) * (NO_LICENSE_MULTIPLIER - 1);
        let coverageMultiplier = COVERAGE_MULTIPLIERS[coverageLevel];
        let claimsMultiplier = CLAIMS_MULTIPLIERS[claims];
        
        // Calculate total premium
        let subtotal = baseRate + ageFactor + carValueFactor + licenseFactor;
        let coverageAdjusted = subtotal * coverageMultiplier;
        let total = coverageAdjusted * claimsMultiplier;
        
        // Round to 2 decimal places
        total = Math.round(total * 100) / 100;
        let claimsFactorAmount = coverageAdjusted * (claimsMultiplier - 1);
        
        // Update UI
        updateDisplay(
            baseRate, 
            ageFactor, 
            carValueFactor, 
            licenseFactor, 
            coverageMultiplier,
            claimsFactorAmount,
            total
        );
    }
    
    // Calculate age-based premium factor for SA context
    function calculateAgeFactor(age) {
        let factor;
        
        if (age < 25) {
            factor = BASE_RATE * (AGE_FACTOR_YOUNG - 1);
        } else if (age > 65) {
            factor = BASE_RATE * (AGE_FACTOR_SENIOR - 1);
        } else {
            factor = 0; // No additional factor for middle age
        }
        
        return factor;
    }
    
    // Update all display elements with ZAR formatting
    function updateDisplay(baseRate, ageFactor, carValueFactor, licenseFactor, coverageMultiplier, claimsFactorAmount, total) {
        // Update main premium display
        premiumAmount.textContent = formatZAR(total);
        annualAmount.textContent = formatZAR(total * 12);
        
        // Update breakdown with ZAR formatting
        baseRateElement.textContent = formatZAR(baseRate);
        ageFactorElement.textContent = ageFactor >= 0 ? `+${formatZAR(ageFactor)}` : `${formatZAR(ageFactor)}`;
        carValueFactorElement.textContent = `+${formatZAR(carValueFactor)}`;
        licenseFactorElement.textContent = licenseFactor > 0 ? `+${formatZAR(licenseFactor)}` : formatZAR(0);
        
        // Coverage factor is multiplicative, so we show it differently
        const coverageEffect = (coverageMultiplier - 1) * 100;
        if (coverageEffect > 0) {
            coverageFactorElement.textContent = `+${coverageEffect.toFixed(0)}%`;
        } else if (coverageEffect < 0) {
            coverageFactorElement.textContent = `${coverageEffect.toFixed(0)}%`;
        } else {
            coverageFactorElement.textContent = `0%`;
        }
        
        // Claims factor
        claimsFactorElement.textContent = claimsFactorAmount > 0 ? `+${formatZAR(claimsFactorAmount)}` : formatZAR(0);
        
        totalPremiumElement.textContent = formatZAR(total);
        
        // Add visual feedback for premium change
        premiumAmount.style.transform = 'scale(1.1)';
        premiumAmount.style.color = '#E03C31'; // SA red for animation
        setTimeout(() => {
            premiumAmount.style.transform = 'scale(1)';
            premiumAmount.style.color = '#007749';
        }, 300);
    }
    
    // Reset calculator to default values
    function resetCalculator() {
        ageSlider.value = 30;
        ageValue.textContent = '30';
        carValueInput.value = '250000';
        licenseYes.classList.add('active');
        licenseNo.classList.remove('active');
        coverageSelect.value = 'comprehensive';
        claimsSelect.value = '0';
        
        // Reset animation
        premiumAmount.style.color = '#E03C31';
        setTimeout(() => {
            updatePremium();
            premiumAmount.style.color = '#007749';
        }, 300);
    }
});