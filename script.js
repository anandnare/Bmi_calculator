document.getElementById('bmi-form').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateBMI();
});

document.getElementById('reset-btn').addEventListener('click', function() {
    // Hide the result container on reset
    document.getElementById('result-container').classList.add('hidden');
    // Optional: Reset status colors on screen
    document.getElementById('bmi-status').style.color = '';
});

function calculateBMI() {
    // 1. Get Input Values
    const gender = document.getElementById('gender').value;
    const age = parseInt(document.getElementById('age').value);
    const heightCm = parseFloat(document.getElementById('height-cm').value);
    const weightKg = parseFloat(document.getElementById('weight-kg').value);

    // 2. Simple Validation (More robust validation can be added)
    if (isNaN(age) || isNaN(heightCm) || isNaN(weightKg) || gender === '') {
        alert('Please fill in all fields with valid numbers.');
        return;
    }

    // 3. Convert Height from cm to meters
    const heightM = heightCm / 100; // Formula uses meters

    // 4. Calculate BMI: weight (kg) / [height (m)]^2
    const bmi = weightKg / (heightM * heightM);
    const roundedBMI = bmi.toFixed(1); // Round to one decimal place

    // 5. Determine BMI Category (WHO Standard for adults)
    const statusData = getBmiStatus(bmi);

    // 6. Display Results
    document.getElementById('bmi-value').textContent = roundedBMI;
    document.getElementById('bmi-status').textContent = statusData.status;
    
    // Set color based on status
    document.getElementById('bmi-status').style.color = statusData.color;
    
    // Show the result container
    document.getElementById('result-container').classList.remove('hidden');

    // Note on Gender/Age: While Gender and Age are collected for a 'professional' look and for future
    // enhancements (like specific child/elderly charts), the *standard* BMI calculation and
    // adult classification itself does not change based on these inputs.
}

function getBmiStatus(bmi) {
    let status = '';
    let color = '';

    if (bmi < 18.5) {
        status = 'Underweight';
        color = '#007bff'; // Blue
    } else if (bmi >= 18.5 && bmi < 24.9) {
        status = 'Healthy Weight (Good!)';
        color = '#28a745'; // Green
    } else if (bmi >= 25 && bmi < 29.9) {
        status = 'Overweight';
        color = '#ffc107'; // Yellow
    } else { // bmi >= 30
        status = 'Obese';
        color = '#dc3545'; // Red
    }

    return { status, color };
}
