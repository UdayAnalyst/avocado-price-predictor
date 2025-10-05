document.getElementById('predictionForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        'Total Volume': parseFloat(document.getElementById('Total Volume').value),
        'Total Bags': parseFloat(document.getElementById('Total Bags').value),
        'year': parseInt(document.getElementById('year').value),
        'region': document.getElementById('region').value,
        'month': parseInt(document.getElementById('month').value),
        'dayofweek': parseInt(document.getElementById('dayofweek').value),
        'weekofyear': parseInt(document.getElementById('weekofyear').value)
    };
    
    // Change button text to show loading
    const button = document.querySelector('.predict-btn');
    const originalText = button.textContent;
    button.textContent = 'Predicting... ⏳';
    button.disabled = true;
    
    try {
        // Send POST request to Flask API
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        // Display the predicted price
        document.getElementById('predictedPrice').textContent = result.predicted_price.toFixed(2);
        document.getElementById('result').classList.remove('hidden');
        
        // Scroll to result smoothly
        document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
        
    } catch (error) {
        alert('Error predicting price. Please check your input and try again.');
        console.error('Error:', error);
    } finally {
        // Reset button
        button.textContent = originalText;
        button.disabled = false;
    }
});
