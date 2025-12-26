// Mode toggle functionality with localStorage
const modeToggle = document.getElementById('modeToggle');
const body = document.body;

// Load saved mode
if (localStorage.getItem('lightMode') === 'true') {
    body.classList.add('light-mode');
    modeToggle.textContent = '🌙';
}

modeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    modeToggle.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('lightMode', isLight);
});

// BMI Reset function
function resetBMI() {
    document.getElementById('height').value = '';
    document.getElementById('weight').value = '';
    document.getElementById('bmiResult').style.display = 'none';
}

// BMI Calculation
function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    
    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        document.getElementById('bmiResult').innerHTML = 'Please enter valid values';
        document.getElementById('bmiResult').style.display = 'block';
        return;
    }
    
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const roundedBMI = bmi.toFixed(1);
    
    let category = '';
    let categoryClass = '';
    
    if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'bmi-underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal weight';
        categoryClass = 'bmi-normal';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        categoryClass = 'bmi-overweight';
    } else {
        category = 'Obese';
        categoryClass = 'bmi-obese';
    }
    
    document.getElementById('bmiResult').innerHTML = `
        Your BMI is <strong>${roundedBMI}</strong><br><br>
        <span class="${categoryClass}">${category}</span>
    `;
    document.getElementById('bmiResult').style.display = 'block';
}

// Calories Calculation (Mifflin-St Jeor Equation)
function calculateCalories() {
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const activity = document.getElementById('activity').value;
    
    // Get weight and height from BMI calculator fields
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    
    if (isNaN(age) || isNaN(weight) || isNaN(height) || age <= 0 || weight <= 0 || height <= 0) {
        document.getElementById('calorieResult').innerHTML = 'Please enter valid values in all fields';
        document.getElementById('calorieResult').style.display = 'block';
        return;
    }
    
    // Calculate BMR
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    // Activity multipliers
    const activityMultipliers = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725,
        'veryActive': 1.9
    };
    
    const tdee = bmr * activityMultipliers[activity];
    const roundedCalories = Math.round(tdee);
    
    document.getElementById('calorieResult').innerHTML = `
        Your daily calorie needs: <strong>${roundedCalories} kcal</strong>
    `;
    document.getElementById('calorieResult').style.display = 'block';
}

// Protein Calculation
function calculateProtein() {
    const weight = parseFloat(document.getElementById('proteinWeight').value);
    const goal = document.getElementById('goal').value;
    const activityLevel = document.getElementById('activityLevel').value;
    
    if (isNaN(weight) || weight <= 0) {
        document.getElementById('proteinResult').innerHTML = 'Please enter a valid weight';
        document.getElementById('proteinResult').style.display = 'block';
        return;
    }
    
    // Protein per kg based on goal and activity
    let proteinPerKg;
    if (goal === 'lose') {
        proteinPerKg = 2.2; // Higher for weight loss
    } else if (goal === 'gain') {
        proteinPerKg = 2.0; // High for muscle gain
    } else {
        proteinPerKg = 1.6; // Maintenance
    }
    
    // Adjust based on activity level
    if (activityLevel === 'active') proteinPerKg += 0.2;
    if (activityLevel === 'veryActive') proteinPerKg += 0.4;
    
    const protein = weight * proteinPerKg;
    const roundedProtein = Math.round(protein);
    
    document.getElementById('proteinResult').innerHTML = `
        Your daily protein needs: <strong>${roundedProtein}g</strong>
    `;
    document.getElementById('proteinResult').style.display = 'block';
}

// Function to animate bars in visualization
function animateBars(containerId, value) {
    const bars = document.querySelectorAll(`#${containerId} .bar`);
    const maxValue = Math.max(50, value); // Ensure some variation
    
    bars.forEach((bar, index) => {
        // Calculate height based on value and position
        const heightPercent = Math.min(100, (value / maxValue) * (70 + index * 10));
        bar.style.height = '0%';
        
        // Animate to calculated height
        setTimeout(() => {
            bar.style.height = `${heightPercent}%`;
        }, 100 * index);
    });
}

// Function to open calculator page
function openCalculator(type) {
    document.getElementById('nav-buttons').style.display = 'none';
    document.getElementById('calculator-page').style.display = 'block';
    
    // Hide all calculators
    document.getElementById('bmi-calculator').style.display = 'none';
    document.getElementById('calories-calculator').style.display = 'none';
    document.getElementById('protein-calculator').style.display = 'none';
    
    // Show selected calculator
    document.getElementById(type + '-calculator').style.display = 'block';
}

// Function to go back to home
function goHome() {
    document.getElementById('calculator-page').style.display = 'none';
    document.getElementById('nav-buttons').style.display = 'grid';
}

// Initialize with light mode off
modeToggle.textContent = '☀️';