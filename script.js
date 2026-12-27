const imageUpload = document.getElementById("imageUpload");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const prediction = document.getElementById("prediction");

let model;

async function loadModel() {
    try {
        model = await tmImage.load(
            "./my-model/model.json",
            "./my-model/metadata.json"
        );
        console.log("AI Model Loaded Successfully");
    } catch (error) {
        prediction.textContent = "Model loading failed. Check model files.";
        console.error(error);
    }
}

imageUpload.addEventListener("change", function() {
    const file = imageUpload.files[0];

    if (file) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
        analyzeBtn.disabled = false;
        prediction.textContent = "Image ready for analysis.";
    }
});

analyzeBtn.addEventListener("click", async function() {
    if (!model) {
        prediction.textContent = "AI model is still loading.";
        return;
    }

    prediction.textContent = "Analyzing image...";

    const results = await model.predict(preview);

    results.sort((a, b) => b.probability - a.probability);

    const best = results[0];
    const second = results[1];

    prediction.innerHTML =
        `<strong>${best.className}</strong><br>
        Confidence: ${(best.probability * 100).toFixed(2)}%<br>
        Other class confidence: ${(second.probability * 100).toFixed(2)}%`;
});

loadModel();