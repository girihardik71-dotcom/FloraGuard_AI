// DOM Elements
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const previewImg = document.getElementById('preview-img');
const imagePreviewDiv = document.querySelector('.image-preview');
const removeBtn = document.querySelector('.remove-btn');
const analyzeBtn = document.getElementById('analyze-btn');
const symptomText = document.getElementById('symptom-text');
const soilPhInput = document.getElementById('soil-ph');
const phValDisplay = document.getElementById('ph-val');
const soilMoisture = document.getElementById('soil-moisture');
const soilTemp = document.getElementById('soil-temp');
const soilType = document.getElementById('soil-type');

// Soil Input Listener
if (soilPhInput) {
    soilPhInput.addEventListener('input', (e) => {
        phValDisplay.textContent = parseFloat(e.target.value).toFixed(1);
    });
}

// Results Elements
const resultPlaceholder = document.querySelector('.result-placeholder');
const resultLoading = document.querySelector('.result-loading');
const resultContent = document.querySelector('.result-content');

// Mock Knowledge Base
const diseaseDB = [
    {
        name: "Powdery Mildew",
        keywords: ["white", "powder", "spots", "dust", "fungus"],
        description: "A common fungal disease that appears as white, powdery spots on leaves and stems. It thrives in warm, dry climates with high humidity.",
        solutions: [
            "Remove and destroy infected leaves.",
            "Improve air circulation around the plant.",
            "Apply neem oil or a baking soda solution (1 tsp baking soda per quart of water)."
        ],
        fertilizer: {
            name: "Potassium Bicarbonate Fungicide",
            note: "Acts as a cure and leaf strengthener."
        },
        severity: "critical"
    },
    {
        name: "Root Rot",
        keywords: ["brown", "mushy", "roots", "wilting", "yellow", "smell"],
        description: "A condition caused by overwatering or poor drainage, leading to decaying roots and inability to absorb nutrients.",
        solutions: [
            "Stop watering immediately and let soil dry.",
            "Repot into fresh, well-draining soil.",
            "Trim away black, mushy roots before replanting."
        ],
        fertilizer: {
            name: "Mycorrhizal Fungi Additive",
            note: "Promotes healthy new root growth."
        },
        severity: "critical"
    },
    {
        name: "Aphid Infestation",
        keywords: ["bugs", "insects", "green", "sticky", "honeydew", "curled"],
        description: "Small sap-sucking insects that cluster on new growth. They excrete sticky 'honeydew' which attracts ants and mold.",
        solutions: [
            "Spray with a strong stream of water to dislodge them.",
            "Release ladybugs or lacewings (natural predators).",
            "Use insecticidal soap or neem oil spray."
        ],
        fertilizer: {
            name: "Balanced N-P-K (10-10-10)",
            note: "To support recovery after pest stress."
        },
        severity: "critical"
    },
    {
        name: "Nitrogen Deficiency",
        keywords: ["pale", "light green", "stunted", "slow", "old leaves"],
        description: "The plant lacks nitrogen, a key nutrient for green leafy growth. Older leaves turn pale yellow while new leaves remain green but small.",
        solutions: [
            "Check soil pH to ensure nutrient absorption.",
            "Add organic compost to the soil surface.",
            "Apply a nitrogen-rich fertilizer immediately."
        ],
        fertilizer: {
            name: "Blood Meal or Fish Emulsion",
            note: "High nitrogen content for rapid greening."
        },
        severity: "warning" // Using a different style for deficiency? Defaulting to critical style for now
    },
    {
        name: "Healthy Plant",
        keywords: ["good", "green", "strong", "growing", "fine"],
        description: "Your plant appears to be in good health! Keep up the regular maintenance routine.",
        solutions: [
            "Continue regular watering schedule.",
            "Ensure adequate sunlight exposure.",
            "Wipe leaves to keep them dust-free."
        ],
        fertilizer: {
            name: "Slow-Release Granules",
            note: "For general maintenance and steady growth."
        },
        severity: "healthy"
    }
];

// State
let currentMode = 'image'; // 'image' or 'text'
let currentFile = null;

// Tab Switching
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update UI
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');

        // Update State
        currentMode = btn.dataset.tab;
        resetResults();
    });
});

// Drag & Drop
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        handleFile(e.dataTransfer.files[0]);
    }
});

fileInput.addEventListener('change', () => {
    if (fileInput.files.length) {
        handleFile(fileInput.files[0]);
    }
});

function handleFile(file) {
    if (!file.type.startsWith('image/')) return;

    currentFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImg.src = e.target.result;
        imagePreviewDiv.classList.remove('hidden');
        document.querySelector('.upload-content').style.display = 'none';
    };
    reader.readAsDataURL(file);
    resetResults();
}

removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentFile = null;
    fileInput.value = '';
    imagePreviewDiv.classList.add('hidden');
    document.querySelector('.upload-content').style.display = 'block';
    resetResults();
});

function resetResults() {
    resultPlaceholder.classList.add('active');
    resultLoading.classList.remove('active');
    resultContent.classList.remove('active');
}

// Logic: Analyze
analyzeBtn.addEventListener('click', () => {
    // Validation
    if (currentMode === 'image' && !currentFile) {
        alert("Please upload an image first.");
        return;
    }
    if (currentMode === 'text' && !symptomText.value.trim()) {
        alert("Please describe the symptoms.");
        return;
    }
    // Soil mode is always valid as it has default values

    // Start Simulation
    resultPlaceholder.classList.remove('active');
    resultContent.classList.remove('active');
    resultLoading.classList.add('active');

    // Simulate Network Delay (2-3 seconds)
    setTimeout(() => {
        runAnalysis();
    }, 2500);
});

function runAnalysis() {
    let result = null;

    if (currentMode === 'text') {
        const text = symptomText.value.toLowerCase();
        // Simple keyword matching coverage
        result = diseaseDB.find(d => d.keywords.some(k => text.includes(k)));
    } else if (currentMode === 'image') {
        const fileName = currentFile.name.toLowerCase();
        result = diseaseDB.find(d => d.keywords.some(k => fileName.includes(k)));

        if (!result) {
            const diseases = diseaseDB.filter(d => d.name !== "Healthy Plant");
            result = diseases[Math.floor(Math.random() * diseases.length)];
        }
    } else if (currentMode === 'soil') {
        result = analyzeSoil();
    }

    // Default Fallback
    if (!result) {
        result = diseaseDB.find(d => d.name === "Healthy Plant"); // Fallback or Unknown
    }

    displayResults(result);
}

function analyzeSoil() {
    const ph = parseFloat(soilPhInput.value);
    const moisture = soilMoisture.value;
    const temp = parseInt(soilTemp.value);
    const type = soilType.value;

    let diagnosis = {
        name: "Optimal Soil Health",
        description: `Your ${type} soil is within the ideal parameters for most plants.`,
        solutions: [
            "Maintain current watering schedule.",
            "Monitor seasonally for changes.",
            "Add organic matter annually to maintain structure."
        ],
        fertilizer: {
            name: "Balanced Organic Compost",
            note: "To maintain current nutrient levels."
        },
        severity: "healthy"
    };

    // pH Logic
    if (ph < 6.0) {
        diagnosis = {
            name: "Acidic Soil Detected",
            description: `The pH level (${ph}) is too low for most plants, limiting calcium and magnesium absorption.`,
            solutions: [
                "Apply Garden Lime (Calcitic or Dolomitic).",
                "Add wood ash (sparingly).",
                "Reduce use of ammonium-based fertilizers."
            ],
            fertilizer: {
                name: "Lime Amendment",
                note: "Raises pH to a neutral range."
            },
            severity: "critical"
        };
    } else if (ph > 7.5) {
        diagnosis = {
            name: "Alkaline Soil Detected",
            description: `The pH level (${ph}) is too high, potentially causing iron chlorosis (yellowing leaves).`,
            solutions: [
                "Apply Elemental Sulfur.",
                "Add peat moss or composted pine needles.",
                "Use acidifying fertilizers."
            ],
            fertilizer: {
                name: "Elemental Sulfur",
                note: "Lowers pH gradually."
            },
            severity: "critical"
        };
    }
    // Moisture Logic (override if healthy so far)
    else if (moisture === 'dry') {
        diagnosis = {
            name: "Soil Under-Watered",
            description: "Soil moisture is critically low. Nutrients cannot be transported to roots in dry soil.",
            solutions: [
                "Deep water immediately.",
                "Apply mulch to retain moisture.",
                "Consider a drip irrigation system."
            ],
            fertilizer: {
                name: "Liquid Seaweed Extract",
                note: "Helps reduce drought stress."
            },
            severity: "warning"
        };
    } else if (moisture === 'wet') {
        diagnosis = {
            name: "Waterlogged Soil",
            description: "Excess moisture detected. This can lead to root rot and fungal diseases.",
            solutions: [
                "Stop watering and allow to dry out.",
                "Aerate the soil to improve drainage.",
                "Add perlite or sand if the problem persists."
            ],
            fertilizer: {
                name: "No Fertilizer",
                note: "Avoid fertilizing until moisture normalizes."
            },
            severity: "critical"
        };
    }

    return diagnosis;
}

function displayResults(data) {
    resultLoading.classList.remove('active');
    resultContent.classList.add('active');

    // Populate data
    document.getElementById('disease-name').textContent = data.name;
    document.getElementById('disease-desc').textContent = data.description;

    // Status Badge
    const badge = document.querySelector('.status-badge');
    badge.className = 'status-badge'; // reset
    if (data.severity === 'healthy') {
        badge.classList.add('healthy');
        badge.innerHTML = '<i class="fa-solid fa-check"></i> ' + (currentMode === 'soil' ? 'Good Condition' : 'Healthy');
    } else if (data.severity === 'warning') {
        badge.classList.add('critical');
        badge.style.borderColor = 'orange'; // Override for warning
        badge.style.color = 'orange';
        badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Attention Needed';
    } else {
        badge.classList.add('critical');
        badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> ' + (currentMode === 'soil' ? 'Issue Detected' : 'Disease Detected');
    }

    // Confidence (Mock)
    const confidenceText = document.querySelector('.confidence-meter span:first-child');
    if (confidenceText) {
        confidenceText.textContent = currentMode === 'soil' ? 'Accuracy' : 'Confidence';
    }

    const confidence = Math.floor(Math.random() * (98 - 85) + 85);
    document.querySelector('.meter-bar .fill').style.width = `${confidence}%`;
    document.querySelector('.confidence-meter span:last-child').textContent = `${confidence}%`;

    // Solutions
    const solutionList = document.getElementById('solution-list');
    solutionList.innerHTML = '';
    data.solutions.forEach(sol => {
        const li = document.createElement('li');
        li.textContent = sol;
        solutionList.appendChild(li);
    });

    // Fertilizer
    document.getElementById('fertilizer-name').textContent = data.fertilizer.name;
    document.getElementById('fertilizer-note').textContent = data.fertilizer.note;

    // Update headers based on mode
    const diagnosisHeader = document.querySelector('.analysis-card:first-child h4');
    const solutionHeader = document.querySelector('.analysis-card:nth-child(2) h4');
    const fertilizerHeader = document.querySelector('.analysis-card:last-child h4');

    if (currentMode === 'soil') {
        diagnosisHeader.innerHTML = '<i class="fa-solid fa-flask"></i> Soil Status';
        solutionHeader.innerHTML = '<i class="fa-solid fa-clipboard-check"></i> Recommended Actions';
        fertilizerHeader.innerHTML = '<i class="fa-solid fa-seedling"></i> Recommended Amendment';
    } else {
        diagnosisHeader.innerHTML = '<i class="fa-solid fa-stethoscope"></i> Diagnosis';
        solutionHeader.innerHTML = '<i class="fa-solid fa-flask"></i> Recommended Solution';
        fertilizerHeader.innerHTML = '<i class="fa-solid fa-seedling"></i> Fertilizer Suggestion';
    }
}

// Expert Consultation Logic
const consultSubmitBtn = document.getElementById('consult-submit-btn');
const consultName = document.getElementById('consult-name');
const consultContext = document.getElementById('consult-context');
const consultQuery = document.getElementById('consult-query');
const consultResponseArea = document.getElementById('consult-response-area');
const expertToggles = document.querySelectorAll('.expert-btn');
const contextLabel = document.getElementById('context-label');

let currentExpert = 'plant'; // 'plant' or 'soil'

// Expert Toggle Logic
expertToggles.forEach(btn => {
    btn.addEventListener('click', () => {
        expertToggles.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentExpert = btn.dataset.expert;

        // Update UI Context
        if (currentExpert === 'soil') {
            contextLabel.textContent = "Soil Type / Texture";
            consultContext.placeholder = "e.g. Clay, Sandy, Potting Mix";
        } else {
            contextLabel.textContent = "Plant Name";
            consultContext.placeholder = "e.g. Tomato Plant";
        }
    });
});

if (consultSubmitBtn) {
    consultSubmitBtn.addEventListener('click', () => {
        // Validation
        if (!consultName.value.trim() || !consultContext.value.trim() || !consultQuery.value.trim()) {
            alert("Please fill in all fields.");
            return;
        }

        // UI Loading
        consultSubmitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        consultSubmitBtn.disabled = true;

        // Simulate Expert Thinking
        setTimeout(() => {
            generateExpertResponse(consultName.value, consultContext.value, consultQuery.value);

            // Reset Button
            consultSubmitBtn.innerHTML = 'Submit Question <i class="fa-solid fa-paper-plane"></i>';
            consultSubmitBtn.disabled = false;

            // Clear Inputs
            consultQuery.value = '';
        }, 3000);
    });
}

function generateExpertResponse(name, context, query) {
    let responses = [];
    let expertName = "";
    let expertRole = "";
    let picIcon = "";

    if (currentExpert === 'plant') {
        expertName = "Dr. Green (AI Botanist)";
        expertRole = "Senior Plant Pathologist";
        picIcon = "fa-user-doctor";
        responses = [
            `Hello ${name}, based on your description of the ${context}, this sounds like a nutrient lockout caused by pH imbalance. Try flushing the soil with pH-balanced water (6.0-6.5).`,
            `Hi ${name}! It looks like your ${context} might be suffering from environmental stress. Ensure it's not in direct draft or close to a heat source.`,
            `Greetings ${name}. For a ${context} with symptoms like "${query.substring(0, 20)}...", I'd recommend checking for spider mites on the underside of leaves.`
        ];
    } else {
        expertName = "Dr. Brown (AI Agronomist)";
        expertRole = "Soil Health Specialist";
        picIcon = "fa-mound";
        responses = [
            `Hello ${name}. For ${context} soil exhibiting these issues, I strongly recommend a complete N-P-K soil test. In the meantime, adding organic compost can never hurt logic.`,
            `Hi ${name}, if your ${context} soil feels ${query.includes('wet') ? 'waterlogged' : 'compacted'}, try aerating it with a garden fork and mixing in some perlite to improve drainage.`,
            `Greetings ${name}. It sounds like your ${context} soil might be depleted of micronutrients. consider adding rock dust or kelp meal to restore the mineral balance.`
        ];
    }

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const responseHTML = `
        <div class="expert-message">
            <div class="expert-profile">
                <div class="profile-pic" style="width:40px;height:40px;border-radius:50%;background:${currentExpert === 'soil' ? '#8B4513' : '#00d68f'};display:flex;align-items:center;justify-content:center;color:#fff"><i class="fa-solid ${picIcon}"></i></div>
                <div>
                    <span class="expert-name">${expertName}</span>
                    <span class="expert-role">${expertRole}</span>
                </div>
            </div>
            <p class="response-text">${randomResponse}</p>
        </div>
    `;

    // Remove empty state if exists
    if (consultResponseArea.querySelector('.empty-state')) {
        consultResponseArea.innerHTML = '';
    }

    // Append new message
    consultResponseArea.innerHTML = responseHTML + consultResponseArea.innerHTML;
}

// Navigation Logic (SPA View Switcher)
const navLinks = document.querySelectorAll('.nav-link, .nav-link-btn');
const views = {
    home: document.getElementById('view-home'),
    analysis: document.getElementById('view-analysis')
};
const homeStartBtn = document.getElementById('home-start-btn');

function switchView(viewName) {
    if (!views[viewName]) return;

    // Update Nav State
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.view === viewName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update View State
    Object.keys(views).forEach(key => {
        if (key === viewName) {
            views[key].classList.add('active-view');
            // Animate
            views[key].style.animation = 'none';
            views[key].offsetHeight; /* trigger reflow */
            views[key].style.animation = 'fadeIn 0.4s ease-out';
        } else {
            views[key].classList.remove('active-view');
        }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event Listeners for Nav
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.dataset.view;
        if (view) switchView(view);
    });
});

if (homeStartBtn) {
    homeStartBtn.addEventListener('click', () => {
        switchView('analysis');
    });
}

