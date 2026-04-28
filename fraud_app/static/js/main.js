document.getElementById('prediction-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Show loader and hide previous result
    document.getElementById('loader').style.display = 'block';
    document.getElementById('result-container').style.display = 'none';
    
    try {
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        setTimeout(() => {
            document.getElementById('loader').style.display = 'none';
            const container = document.getElementById('result-container');
            const badge = document.getElementById('result-badge');
            const details = document.getElementById('result-details');
            
            container.style.display = 'block';
            
            if (result.prediction === 1) {
                badge.className = 'result-badge fraud';
                badge.textContent = 'FRAUD DETECTED';
                details.textContent = `High risk detected. Fraud Probability: ${(result.fraud_probability * 100).toFixed(2)}%`;
                // Add a red glow effect to the cube in 3D scene
                if (window.cube) window.cube.material.color.setHex(0xff416c);
            } else {
                badge.className = 'result-badge normal';
                badge.textContent = 'SECURE TRANSACTION';
                details.textContent = `Transaction verified. Fraud Probability: ${(result.fraud_probability * 100).toFixed(2)}%`;
                if (window.cube) window.cube.material.color.setHex(0x00f2fe);
            }
        }, 1500); // Simulate network delay for better UX
        
    } catch (error) {
        console.error('Error:', error);
        alert('Prediction failed. Please try again.');
        document.getElementById('loader').style.display = 'none';
    }
});
