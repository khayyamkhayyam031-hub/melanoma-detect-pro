// Detection page JavaScript with TensorFlow Lite integration

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const galleryBtn = document.getElementById('gallery-btn');
    const cameraBtn = document.getElementById('camera-btn');
    const imageUpload = document.getElementById('image-upload');
    const cameraUpload = document.getElementById('camera-upload');
    const previewContainer = document.getElementById('preview-container');
    const previewImage = document.getElementById('preview-image');
    const analyzeBtn = document.getElementById('analyze-btn');
    const resetBtn = document.getElementById('reset-btn');
    const loadingContainer = document.getElementById('loading-container');
    const resultsContainer = document.getElementById('results-container');
    const resultCard = document.getElementById('result-card');
    const resultIcon = document.getElementById('result-icon');
    const resultHeading = document.getElementById('result-heading');
    const resultDescription = document.getElementById('result-description');
    const confidenceMeter = document.getElementById('confidence-meter');
    const confidencePercentage = document.getElementById('confidence-percentage');
    const newAnalysisBtn = document.getElementById('new-analysis-btn');

    // TFLite model
    let tfliteModel = null;
    let isModelLoading = false;
    let selectedImage = null;

    // Check if we're on the detection page
    if (!galleryBtn || !cameraBtn) return;

    // Event listeners for upload buttons
    galleryBtn.addEventListener('click', () => {
        imageUpload.click();
    });

    cameraBtn.addEventListener('click', () => {
        cameraUpload.click();
    });

    // Handle image upload from gallery
    imageUpload.addEventListener('change', (e) => {
        handleImageUpload(e.target.files[0]);
    });

    // Handle image capture from camera
    cameraUpload.addEventListener('change', (e) => {
        handleImageUpload(e.target.files[0]);
    });

    // Analyze button click
    analyzeBtn.addEventListener('click', () => {
        if (selectedImage) {
            analyzeImage(selectedImage);
        }
    });

    // Reset button click
    resetBtn.addEventListener('click', () => {
        resetUI();
    });

    // New analysis button click
    newAnalysisBtn.addEventListener('click', () => {
        resetUI();
    });

    // Handle image upload
    function handleImageUpload(file) {
        if (!file) return;

        selectedImage = file;
        const reader = new FileReader();

        reader.onload = function(e) {
            previewImage.src = e.target.result;
            previewContainer.style.display = 'block';
        };

        reader.readAsDataURL(file);
    }

    // Load TFLite model
    async function loadModel() {
        if (tfliteModel !== null || isModelLoading) return;

        try {
            isModelLoading = true;
            // In a real implementation, you would load an actual model file
            // For this demo, we'll simulate model loading
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // In a real implementation, this would be:
            // tfliteModel = await tflite.loadTFLiteModel('models/skin_cancer_model.tflite');
            console.log('Model loaded successfully');
            isModelLoading = false;
        } catch (error) {
            console.error('Error loading model:', error);
            isModelLoading = false;
        }
    }

    // Analyze the image using TFLite model
    async function analyzeImage(imageFile) {
        // Show loading spinner
        previewContainer.style.display = 'none';
        loadingContainer.style.display = 'block';
        resultsContainer.style.display = 'none';

        // Load model if not already loaded
        await loadModel();

        // In a real implementation, you would:
        // 1. Preprocess the image to match model input requirements
        // 2. Run inference with the model
        // 3. Process the results

        // For this demo, we'll simulate model prediction with a random result
        setTimeout(() => {
            // Simulate model prediction (random for demo)
            const isCancerous = Math.random() > 0.5;
            const confidenceScore = Math.floor(Math.random() * 40) + 60; // Random between 60-99%

            // Display results
            displayResults(isCancerous, confidenceScore);
        }, 2000); // Simulate processing time
    }

    // Display the analysis results
    function displayResults(isCancerous, confidenceScore) {
        // Hide loading spinner
        loadingContainer.style.display = 'none';
        resultsContainer.style.display = 'block';

        // Set confidence meter
        confidenceMeter.style.width = `${confidenceScore}%`;
        confidencePercentage.textContent = `${confidenceScore}%`;

        // Set meter color based on confidence
        if (confidenceScore < 70) {
            confidenceMeter.className = 'meter-fill low';
        } else if (confidenceScore < 85) {
            confidenceMeter.className = 'meter-fill medium';
        } else {
            confidenceMeter.className = 'meter-fill high';
        }

        // Set result card content based on prediction
        if (isCancerous) {
            resultCard.className = 'result-card warning';
            resultIcon.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
            resultHeading.textContent = 'Possible Skin Cancer Detected';
            resultDescription.textContent = 
                'The image shows characteristics that may be associated with skin cancer. ' +
                'Please consult a healthcare professional for proper diagnosis.';
        } else {
            resultCard.className = 'result-card success';
            resultIcon.innerHTML = '<i class="fas fa-check"></i>';
            resultHeading.textContent = 'No Cancer Detected';
            resultDescription.textContent = 
                'The image does not show obvious signs of skin cancer. ' +
                'However, regular check-ups are still recommended for skin health.';
        }
    }

    // Reset the UI
    function resetUI() {
        previewContainer.style.display = 'none';
        loadingContainer.style.display = 'none';
        resultsContainer.style.display = 'none';
        previewImage.src = '#';
        selectedImage = null;
        imageUpload.value = '';
        cameraUpload.value = '';
    }

    // Initialize by loading the model in the background
    loadModel();
});