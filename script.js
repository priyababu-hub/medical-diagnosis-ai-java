document.addEventListener('DOMContentLoaded', () => {
    const predictBtn = document.getElementById('predictBtn');
    const resetBtn = document.getElementById('resetBtn');
    const resultsSection = document.getElementById('resultsSection');
    const diseaseName = document.getElementById('diseaseName');
    const confidencePercent = document.getElementById('confidencePercent');
    const confidenceCircle = document.getElementById('confidenceCircle');
    const precautionText = document.getElementById('precautionText');
    
    // Circle progress calculation
    const radius = confidenceCircle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    confidenceCircle.style.strokeDasharray = `${circumference} ${circumference}`;

    function setProgress(percent) {
        const offset = circumference - (percent / 100 * circumference);
        confidenceCircle.style.strokeDashoffset = offset;
    }

    // Knowledge Base (Simplified version of the ML logic from Java)
    const medicalData = {
        'Flu': {
            pattern: [1, 1, 1, 1, 0], // fever, cough, headache, fatigue, vomiting
            precaution: 'Drink plenty of fluids, get lots of rest, and take over-the-counter pain relievers if needed.'
        },
        'Cold': {
            pattern: [1, 1, 0, 0, 0],
            precaution: 'Stay hydrated, rest, and use saline nose drops or steam inhalation for congestion.'
        },
        'Migraine': {
            pattern: [0, 0, 1, 1, 1],
            precaution: 'Rest in a quiet, dark room. Apply a cold compress to your head or neck.'
        },
        'Dengue': {
            pattern: [1, 0, 1, 1, 1],
            precaution: 'Consult a doctor immediately. Stay hydrated and monitor platelet levels.'
        },
        'Allergy': {
            pattern: [0, 1, 1, 0, 0],
            precaution: 'Avoid known allergens and take antihistamines as prescribed by a physician.'
        }
    };

    function calculatePrediction() {
        const inputs = [
            document.getElementById('fever').checked ? 1 : 0,
            document.getElementById('cough').checked ? 1 : 0,
            document.getElementById('headache').checked ? 1 : 0,
            document.getElementById('fatigue').checked ? 1 : 0,
            document.getElementById('vomiting').checked ? 1 : 0
        ];

        // Check if no symptoms are selected
        if (inputs.every(v => v === 0)) {
            alert('Please select at least one symptom.');
            return;
        }

        let bestDisease = "";
        let bestScore = -1;

        // Simple matching logic similar to the Java Naive Bayes implementation
        for (const [disease, data] of Object.entries(medicalData)) {
            let matches = 0;
            for (let i = 0; i < inputs.length; i++) {
                if (inputs[i] === data.pattern[i]) {
                    matches++;
                }
            }
            
            // Score calculation (matches / total symptoms)
            // Weighting current selected symptoms slightly higher
            let score = matches / inputs.length;
            
            if (score > bestScore) {
                bestScore = score;
                bestDisease = disease;
            }
        }

        // Add some "AI randomness" or slight variation for realism if multiple matches exist
        // or just use the best match. Using the best match for consistency with the prompt.
        
        displayResults(bestDisease, bestScore * 100);
    }

    function displayResults(name, confidence) {
        // Show section with animation
        resultsSection.classList.remove('hidden');
        resultsSection.style.display = 'block';
        setTimeout(() => {
            resultsSection.style.opacity = '1';
            resultsSection.style.transform = 'translateY(0)';
        }, 10);

        // Update content
        diseaseName.textContent = name;
        precautionText.textContent = medicalData[name].precaution;
        
        // Animate percentage and circle
        let currentPerc = 0;
        const targetPerc = Math.round(confidence);
        const interval = setInterval(() => {
            if (currentPerc >= targetPerc) {
                clearInterval(interval);
            } else {
                currentPerc++;
                confidencePercent.textContent = `${currentPerc}%`;
                setProgress(currentPerc);
            }
        }, 20);

        // Scroll to results on mobile
        if (window.innerWidth <= 768) {
            resultsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    predictBtn.addEventListener('click', calculatePrediction);

    resetBtn.addEventListener('click', () => {
        document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
        resultsSection.style.opacity = '0';
        resultsSection.style.transform = 'translateY(20px)';
        setTimeout(() => {
            resultsSection.classList.add('hidden');
            resultsSection.style.display = 'none';
        }, 300);
    });
});
