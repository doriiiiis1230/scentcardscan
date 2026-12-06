const FRAGRANCE_DATA = {
    "wood-sage-sea-salt": {
        id: "wood-sage-sea-salt",
        zhName: "Wood Sage & Sea Salt",
        enName: "Wood Sage & Sea Salt Cologne",
        family: "Herbal & Fresh",
        cardFile: "Images/鼠尾草與海鹽.png",
        outerShape: "Soaring seabird outline (divided into coloring sections across wings, chest, and tail feathers)",
        innerPattern: "45° parallel diagonal strokes and symmetrical diamond leaf veins, paired with open spaces for free blending",
        geometryNote: "The seabird silhouette symbolizes freedom and coastal breeze, while internal herbal lines and geometric divisions guide coloring and highlight whether strokes stay inside borders or blend freely.",
        topNote: { name: "Ambrette Seeds", desc: "Light, gently warm seed notes opening the coastal air." },
        heartNote: { name: "Sea Salt", desc: "Crisp, pure mineral salinity that awakens the senses and breathing rhythm." },
        baseNote: { name: "Sage", desc: "Dry, tranquil herbal woodiness leaving an open, natural trail." },
        story: "Escaping along a quiet coastline where waves meet rugged rocks, sea salt and sage mingle in a free-spirited, effortless, and vibrant breeze.",
        pairings: ["wild-bluebell", "oud-bergamot", "dark-amber-ginger-lily"]
    },
    "english-pear-freesia": {
        id: "english-pear-freesia",
        zhName: "English Pear & Freesia",
        enName: "English Pear & Freesia Cologne",
        family: "Fruity & Floral",
        cardFile: "Images/英國梨與小蒼蘭.png",
        outerShape: "Plump Williams pear droplet outline with divided leaf sections",
        innerPattern: "Soft curves, spirals, and geometric textures intersecting across zones",
        geometryNote: "A rounded ripe fruit silhouette anchors the composition with layered sections suited to observing color lightness and warmth shifts.",
        topNote: { name: "King William Pear", desc: "Crisp, freshly picked orchard fruit that is bright and sweet without being heavy." },
        heartNote: { name: "Freesia", desc: "Fresh white floral bouquet that feels delicate, graceful, and layered." },
        baseNote: { name: "Patchouli", desc: "Warm woody depth grounding the sweet fruit and florals for lasting wear." },
        story: "Like golden early-autumn sunlight across an orchard, ripe Williams pear meets pure white freesia in a bright, gentle, and refined scent.",
        pairings: ["lime-basil-mandarin", "orange-blossom"]
    },
    "lime-basil-mandarin": {
        id: "lime-basil-mandarin",
        zhName: "Lime Basil & Mandarin",
        enName: "Lime Basil & Mandarin Cologne",
        family: "Citrus",
        cardFile: "Images/青檸羅勒與柑橘.jpg",
        outerShape: "Combined outline of halved citrus and basil leaves",
        innerPattern: "Radial lines, dot matrices, and geometric facets",
        geometryNote: "Radial lines and dot patterns echo zesty citrus oils, reflecting high chroma and direct, candid emotional expression.",
        topNote: { name: "Mandarin", desc: "Vibrant, lively citrus peel aroma that immediately uplifts the mind." },
        heartNote: { name: "Basil", desc: "Crisp, slightly spicy green basil adding sharp character." },
        baseNote: { name: "Amberwood", desc: "Gentle woody warmth supporting bright citrus for longer-lasting freshness." },
        story: "A signature scent swept by Caribbean breezes, where bright tangy citrus meets peppery green basil in an energizing, clear fragrance.",
        pairings: ["english-pear-freesia", "oud-bergamot"]
    },
    "orange-blossom": {
        id: "orange-blossom",
        zhName: "Orange Blossom",
        enName: "Orange Blossom Cologne",
        family: "Floral",
        cardFile: "Images/橙花.jpg",
        outerShape: "Blooming five-petal orange blossom and dewdrop outline",
        innerPattern: "Concentric petal arcs and fine stippled textures",
        geometryNote: "Arcs and stippling radiating outward evoke clean luminosity and gentle warmth, fitting delicate, optimistic, and warm dispositions.",
        topNote: { name: "Clementine Flower", desc: "Clear, luminous petal notes bringing morning-light brightness." },
        heartNote: { name: "Orange Blossom", desc: "Crisp, clean white-floral radiance with graceful depth." },
        baseNote: { name: "Lilac", desc: "Soft floral notes with a subtle sweet finish for a warm impression." },
        story: "Pure radiance across a sun-drenched garden, where orange blossom and dewy petals weave a bright, gentle afternoon stroll.",
        pairings: ["english-pear-freesia", "wild-bluebell"]
    },
    "wild-bluebell": {
        id: "wild-bluebell",
        zhName: "Wild Bluebell",
        enName: "Wild Bluebell Cologne",
        family: "Floral",
        cardFile: "Images/藍風鈴.jpg",
        outerShape: "Drooping cluster of bell-shaped blossoms outline",
        innerPattern: "Light cascading curves and delicate stippled zones",
        geometryNote: "Delicate drooping flower contours and fine grids reflect gentle empathy, quiet perception, and attentive observation.",
        topNote: { name: "Bluebell", desc: "Sweet, dewy blue blossom notes that feel airy and pure." },
        heartNote: { name: "Persimmon", desc: "Soft fruity sweetness blending with florals for gentle warmth." },
        baseNote: { name: "White Musk", desc: "Soft powdery musk base resting quietly on skin like morning dew." },
        story: "Wild bluebells blooming in a hidden woodland glade, carrying sweet dew and breeze in a light, natural, poetic scent.",
        pairings: ["wood-sage-sea-salt", "orange-blossom"]
    },
    "blackberry-bay": {
        id: "blackberry-bay",
        zhName: "Blackberry & Bay",
        enName: "Blackberry & Bay Cologne",
        family: "Fruity",
        cardFile: "Images/黑莓與月桂葉.jpg",
        outerShape: "Blackberry cluster and bay leaf branch outline",
        innerPattern: "Hexagonal honeycomb micro-grids and plump droplet swirls",
        geometryNote: "Combined berry clusters and leaves balance lively fruitiness with crisp greenery, ideal for multi-layered color choices.",
        topNote: { name: "Blackberry", desc: "Rich, tart-sweet dark berry aroma that feels vivid, lively, and youthful." },
        heartNote: { name: "Bay Leaf", desc: "Crisp, subtly spicy green leaf balancing sweetness with freshness." },
        baseNote: { name: "Cedarwood", desc: "Dry, steady wood base giving the fragrance clean depth." },
        story: "A vivid childhood memory of picking blackberries, where tart-sweet berry juice meets crisp bay leaf in a bright, balanced scent.",
        pairings: ["wood-sage-sea-salt", "english-pear-freesia"]
    },
    "peony-blush-suede": {
        id: "peony-blush-suede",
        zhName: "Peony & Blush Suede",
        enName: "Peony & Blush Suede Cologne",
        family: "Floral",
        cardFile: "Images/牡丹與胭紅麂絨.jpg",
        outerShape: "Full double-petal peony blossom outline",
        innerPattern: "Multi-layered concentric petal curves and fine textures",
        geometryNote: "Layered petals create rich visual divisions suited to romantic intuition, aesthetic sensitivity, and emotional depth.",
        topNote: { name: "Red Apple", desc: "Crisp, lightly sweet fruit opening with playful brightness." },
        heartNote: { name: "Peony", desc: "Delicate, full-blown peony florals that feel soft, charming, and feminine." },
        baseNote: { name: "Suede", desc: "Supple, fine suede texture wrapping the florals in a plush finish." },
        story: "Tender blooming peony petals brushing soft suede, blending romantic florals with tactile warmth in an elegant, inviting scent.",
        pairings: ["myrrh-tonka", "orange-blossom"]
    },
    "oud-bergamot": {
        id: "oud-bergamot",
        zhName: "Oud & Bergamot",
        enName: "Oud & Bergamot Cologne Intense",
        family: "Woody & Amber",
        cardFile: "Images/烏木與佛手柑.jpg",
        outerShape: "Ancient gnarled tree silhouette outline",
        innerPattern: "Geometric crystals, angled facets, and stacked lines",
        geometryNote: "A grounded tree structure symbolizes inner steadiness and depth, pairing well with cool, dark, or high-contrast colors to read composure and conviction.",
        topNote: { name: "Bergamot", desc: "Bright, fresh citrus bringing a spark of light to deep woods." },
        heartNote: { name: "Oud", desc: "Mysterious, precious agarwood notes with deep, resonant strength." },
        baseNote: { name: "Cedarwood", desc: "Substantial, steady wood finish creating a calm, confident presence." },
        story: "Between mysterious woods and bright bergamot lies a composed, deep, and independent character that never follows the crowd.",
        pairings: ["wood-sage-sea-salt", "lime-basil-mandarin"]
    },
    "myrrh-tonka": {
        id: "myrrh-tonka",
        zhName: "Myrrh & Tonka",
        enName: "Myrrh & Tonka Cologne Intense",
        family: "Woody & Amber",
        cardFile: "Images/沒藥與零陵香.jpg",
        outerShape: "Classic hourglass and incense-wisp silhouette outline",
        innerPattern: "Geometric planes, angled facets, and layered lines",
        geometryNote: "A silhouette evoking ritual and flowing time reflects deep emotion, inner cultivation, and appreciation for quality living.",
        topNote: { name: "Lavender", desc: "Soft herbal notes opening with calm and stillness." },
        heartNote: { name: "Myrrh", desc: "Warm, rich resinous notes radiating mysterious, comforting warmth." },
        baseNote: { name: "Tonka Bean", desc: "Almond- and vanilla-warmed finish that lingers richly with depth." },
        story: "Warm resin from Namibian myrrh trees interwoven with tonka bean, enveloping like twilight warmth—rich, deep, and unforgettable.",
        pairings: ["peony-blush-suede", "dark-amber-ginger-lily"]
    },
    "dark-amber-ginger-lily": {
        id: "dark-amber-ginger-lily",
        zhName: "Dark Amber & Ginger Lily",
        enName: "Dark Amber & Ginger Lily Cologne Intense",
        family: "Woody & Amber",
        cardFile: "Images/黑琥珀與野薑花.jpg",
        outerShape: "Spread-wing nocturnal butterfly outline",
        innerPattern: "Geometric facets, intersecting lines, and layered blocks",
        geometryNote: "Spread wings paired with deep amber and wood motifs suit minimalist, mysterious, clear-boundary, or high-contrast color choices.",
        topNote: { name: "Black Cardamom", desc: "Subtly spicy opening with a mysterious, intriguing tension." },
        heartNote: { name: "Ginger Lily", desc: "Floral notes touched with crisp spice, adding nimble depth to dark amber." },
        baseNote: { name: "Kyara Incense", desc: "Rich, steady amber and incense base projecting quiet, strong presence." },
        story: "Blending deep amber and ginger lily into a mysterious, serene, and richly layered aroma.",
        pairings: ["wood-sage-sea-salt", "myrrh-tonka"]
    }
};

const MOOD_PRESETS = {
    warm: {
        label: "Warm Vitality",
        tip: "Favoring warm tones (red, orange, yellow) often reflects outgoing drive and expressive warmth, pairing well with bright fruity or citrus scents."
    },
    calm: {
        label: "Serene Calm",
        tip: "Favoring cool or natural tones (green, blue) often reflects inner peace and empathy, pairing well with herbal woods or fresh florals."
    },
    mystic: {
        label: "Deep Intuition",
        tip: "Favoring violet, dark tones, or high contrast often reflects keen intuition and distinct aesthetics, great for exploring woody amber and layering."
    },
    free: {
        label: "Free Spirit",
        tip: "Enjoying stepping outside borders, open space, or free blending often reflects flexible imagination and an unhurried creative rhythm."
    }
};

let activeCameraStream = null;
let activeCameraModal = null;

async function openCameraWithFlash() {
    if (navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function") {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: { ideal: "environment" },
                    advanced: [{ torch: true }]
                },
                audio: false
            });

            const videoTrack = stream.getVideoTracks()[0];
            if (videoTrack && typeof videoTrack.applyConstraints === "function") {
                try {
                    await videoTrack.applyConstraints({
                        advanced: [{ torch: true }]
                    });
                } catch (_) {
                    // Torch constraint unsupported on this lens/device; keep camera stream open
                }
            }

            showLiveCameraOverlay(stream);
            return;
        } catch (_) {
            // Fall back to standard file/camera input when getUserMedia or torch is unavailable/denied
        }
    }

    const cameraInput = document.getElementById("cameraInput");
    if (cameraInput) {
        cameraInput.click();
    }
}

function showLiveCameraOverlay(stream) {
    stopLiveCameraOverlay();
    activeCameraStream = stream;

    const modal = document.createElement("div");
    modal.id = "liveCameraModal";
    modal.style.cssText = [
        "position: fixed",
        "inset: 0",
        "z-index: 9999",
        "background: rgba(28, 25, 23, 0.92)",
        "display: flex",
        "flex-direction: column",
        "align-items: center",
        "justify-content: center",
        "gap: 14px",
        "padding: 16px"
    ].join(";");

    const video = document.createElement("video");
    video.autoplay = true;
    video.playsInline = true;
    video.muted = true;
    video.srcObject = stream;
    video.style.cssText = [
        "width: 100%",
        "max-width: 460px",
        "max-height: 68vh",
        "object-fit: cover",
        "border-radius: 14px",
        "border: 1.5px solid #E7E5E4",
        "background: #1C1917"
    ].join(";");

    const controls = document.createElement("div");
    controls.style.cssText = "display: flex; gap: 10px; width: 100%; max-width: 460px;";

    const captureBtn = document.createElement("button");
    captureBtn.type = "button";
    captureBtn.textContent = "Capture Photo";
    captureBtn.style.cssText = [
        "flex: 1",
        "padding: 12px 16px",
        "border-radius: 10px",
        "border: none",
        "background: #FFFFFF",
        "color: #1C1917",
        "font-weight: 700",
        "font-size: 14px",
        "cursor: pointer"
    ].join(";");

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Cancel";
    closeBtn.style.cssText = [
        "padding: 12px 16px",
        "border-radius: 10px",
        "border: 1px solid #A8A29E",
        "background: transparent",
        "color: #FFFFFF",
        "font-weight: 600",
        "font-size: 14px",
        "cursor: pointer"
    ].join(";");

    captureBtn.onclick = function () {
        const vw = video.videoWidth || 400;
        const vh = video.videoHeight || 400;
        const snapCanvas = document.createElement("canvas");
        snapCanvas.width = vw;
        snapCanvas.height = vh;
        const snapCtx = snapCanvas.getContext("2d");
        snapCtx.drawImage(video, 0, 0, vw, vh);
        const dataUrl = snapCanvas.toDataURL("image/jpeg", 0.92);

        stopLiveCameraOverlay();
        processImageDataUrl(dataUrl);
    };

    closeBtn.onclick = function () {
        stopLiveCameraOverlay();
    };

    controls.appendChild(captureBtn);
    controls.appendChild(closeBtn);
    modal.appendChild(video);
    modal.appendChild(controls);
    document.body.appendChild(modal);
    activeCameraModal = modal;
}

function stopLiveCameraOverlay() {
    if (activeCameraStream) {
        activeCameraStream.getTracks().forEach((track) => {
            try {
                if (typeof track.applyConstraints === "function") {
                    track.applyConstraints({ advanced: [{ torch: false }] }).catch(() => {});
                }
            } catch (_) {}
            track.stop();
        });
        activeCameraStream = null;
    }
    if (activeCameraModal && activeCameraModal.parentNode) {
        activeCameraModal.parentNode.removeChild(activeCameraModal);
        activeCameraModal = null;
    }
}

function processImageDataUrl(dataUrl) {
    const img = new Image();
    img.onload = function () {
        document.getElementById("previewImage").src = dataUrl;
        document.getElementById("upload-section").classList.add("hidden");
        document.getElementById("loading-section").classList.remove("hidden");

        setTimeout(() => {
            analyzeFourDimensions(img);
            document.getElementById("loading-section").classList.add("hidden");
            document.getElementById("result-section").classList.remove("hidden");
        }, 1800);
    };
    img.src = dataUrl;
}

function selectMood(moodKey, btnEl) {
    document.querySelectorAll(".mood-pill").forEach((btn) => btn.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    const preset = MOOD_PRESETS[moodKey] || MOOD_PRESETS.warm;
    const tipEl = document.getElementById("moodPreviewTip");
    if (tipEl) {
        tipEl.innerHTML = `<strong>${preset.label}:</strong> ${preset.tip}`;
    }
}

function getScentUrl(scentId) {
    return `scent-detail.html?scent=${encodeURIComponent(scentId)}`;
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        processImageDataUrl(e.target.result);
    };
    reader.readAsDataURL(file);
}

function analyzeFourDimensions(img) {
    const canvas = document.getElementById("analysisCanvas");
    const ctx = canvas.getContext("2d");

    const size = 400;
    const totalPixels = size * size;
    canvas.width = size;
    canvas.height = size;
    ctx.drawImage(img, 0, 0, size, size);

    const data = ctx.getImageData(0, 0, size, size).data;

    // 0 = 白色區(white), 1 = 印刷黑線與抗鋸齒邊界(border), 2 = 有效彩色(color)
    let grid = new Uint8Array(totalPixels);
    let chromaticCounts = { redOrange: 0, yellow: 0, green: 0, blue: 0, purple: 0 };
    let darkPixels = 0;
    let lowLightPixels = 0;
    let coloredPixels = 0;

    let highSatPixels = 0;
    let lowSatPixels = 0;
    let neonPixels = 0;
    let sampleColors = [];

    for (let i = 0; i < totalPixels; i++) {
        const idx = i * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        const [hNorm, s, l] = rgbToHsl(r, g, b);
        const h = hNorm * 360;

        if (l > 0.80 && s < 0.25) {
            grid[i] = 0;
        } else if (s < 0.26 || l < 0.45) {
            grid[i] = 1;
            if (l < 0.30 && s < 0.30) darkPixels++;
            if (l < 0.42) lowLightPixels++;
        } else {
            grid[i] = 2;
            coloredPixels++;

            if (s >= 0.55 && l >= 0.45 && l <= 0.88) neonPixels++;

            if (s >= 0.45) highSatPixels++;
            else lowSatPixels++;

            if (sampleColors.length < 4 && coloredPixels % 2500 === 0) {
                sampleColors.push(`rgb(${r},${g},${b})`);
            }

            if (h >= 345 || h < 38) chromaticCounts.redOrange++;
            else if (h >= 38 && h < 70) chromaticCounts.yellow++;
            else if (h >= 70 && h < 165) chromaticCounts.green++;
            else if (h >= 165 && h < 255) chromaticCounts.blue++;
            else chromaticCounts.purple++;
        }
    }

    let safeBlackEdges = 0;
    let directSpillEdges = 0;

    for (let y = 2; y < size - 2; y++) {
        for (let x = 2; x < size - 2; x++) {
            const i = y * size + x;
            if (grid[i] === 0) {
                const n1 = grid[i - 1], n2 = grid[i + 1], n3 = grid[i - size], n4 = grid[i + size];
                if (n1 === 1 || n2 === 1 || n3 === 1 || n4 === 1) {
                    safeBlackEdges++;
                } else if (
                    (n1 === 2 && grid[i - 2] === 2) ||
                    (n2 === 2 && grid[i + 2] === 2) ||
                    (n3 === 2 && grid[i - size * 2] === 2) ||
                    (n4 === 2 && grid[i + size * 2] === 2)
                ) {
                    directSpillEdges++;
                }
            }
        }
    }

    const isStructured = safeBlackEdges >= directSpillEdges * 1.5;
    const isNeonInDark = (lowLightPixels / totalPixels > 0.18) && (neonPixels > 180);
    const isIntentionalHeavyBlack = (darkPixels / totalPixels > 0.38) && (coloredPixels < darkPixels * 0.45) && !isNeonInDark;

    const sortedChromatic = Object.entries(chromaticCounts).sort((a, b) => b[1] - a[1]);
    let primaryKey = "green";
    let accentKey = null;

    if (isIntentionalHeavyBlack) {
        primaryKey = "dark";
        if (sortedChromatic[0][1] > 300) accentKey = sortedChromatic[0][0];
    } else if (sortedChromatic[0][1] > 0) {
        primaryKey = sortedChromatic[0][0];
        if (sortedChromatic[1] && sortedChromatic[1][1] > 250) {
            accentKey = sortedChromatic[1][0];
        }
    }

    const primaryPsychology = {
        redOrange: { tag: "Outgoing Warmth", trait: "energetic, proactive, and expressive, naturally engaging with the world through warmth, directness, and contagious presence" },
        yellow: { tag: "Optimistic Spark", trait: "optimistic, curious, and imaginative, with flexible thinking that spots inspiration in everyday details and small moments" },
        green: { tag: "Gentle Balance", trait: "warm, empathetic, and attentive to inner harmony and security, offering calm, grounded companionship to others" },
        blue: { tag: "Calm Structure", trait: "composed, rational, and order-oriented, maintaining clear observation and judgment even under pressure" },
        purple: { tag: "Intuitive Depth", trait: "intuitively sensitive with a strong artistic sensibility, drawn to soul resonance, distinct beauty, and depth beyond surface labels" },
        dark: { tag: "Independent Minimal", trait: "independent and self-assured with clear personal boundaries, favoring a clean, concise, and grounded style" }
    };

    const accentPsychology = {
        redOrange: "carry an inner spark eager to break routine and dive into passionate action, lighting up quickly when something excites you",
        yellow: "hold onto curiosity and playfulness, looking for fresh surprises and creative sparks beyond fixed plans",
        green: "deeply desire quiet restoration and peaceful breathing room to let your mind and body slow down",
        blue: "keep a quiet wish for solitary reflection and mental clarity alongside social engagement",
        purple: "hold romantic intuition and nuanced feelings that resist being boxed into a single label or stereotype",
        dark: "possess steady inner strength to protect your own pace, boundaries, and personal order"
    };

    let dim1Text = `Based on the primary color distribution in your artwork, your outward presence leans toward being <strong>${primaryPsychology[primaryKey].trait}</strong>.`;
    if (accentKey && accentKey !== primaryKey) {
        dim1Text += ` Meanwhile, accent colors in finer details reveal that you <strong>${accentPsychology[accentKey]}</strong>—this interplay of primary and accent hues gives your character both clear identity and rich layers.`;
    } else {
        dim1Text += ` Your palette stays remarkably consistent overall, showing strong alignment between your inner mood and outward expression in a pure, focused, authentic state.`;
    }

    const totalSatArea = highSatPixels + lowSatPixels;
    const highSatRatio = totalSatArea > 0 ? Math.round((highSatPixels / totalSatArea) * 100) : 50;
    const lowSatRatio = 100 - highSatRatio;

    let dim2Tag = "";
    let dim2Text = "";

    if (isNeonInDark) {
        dim2Tag = "High Contrast";
        dim2Text = "You illuminate vivid high-chroma colors against a deep dark ground, creating a dynamic contrast of calm depth with bright sparks. You may seem understated at first glance, yet bring striking creativity and drive when it counts.";
    } else if (highSatRatio >= 60) {
        dim2Tag = `High Chroma ${highSatRatio}%`;
        dim2Text = `Roughly ${highSatRatio}% of the colored area uses vivid high chroma, reflecting direct, candid, and confident emotional expression—you enjoy presenting what you love openly and naturally stand out with lively energy.`;
    } else if (lowSatRatio >= 60) {
        dim2Tag = `Soft Chroma ${lowSatRatio}%`;
        dim2Text = `Roughly ${lowSatRatio}% of the colors lean toward soft, muted chroma, reflecting a nuanced, thoughtful nature that values texture, breathing room, and atmosphere—preferring calm, meaningful connection over loud display.`;
    } else {
        dim2Tag = `Balanced ${highSatRatio}:${lowSatRatio}`;
        dim2Text = `Vivid and soft tones are evenly balanced (${highSatRatio}% : ${lowSatRatio}%), showing adaptable rhythm between active engagement and quiet recharging.`;
    }

    const dim3Tag = isStructured ? "Inside Borders" : "Free Blending";
    const dim3Text = isStructured
        ? "Most colors sit neatly inside outlines with even strokes, reflecting respect for structure and detail, steady follow-through, and strong self-discipline. You tend to see boundaries and context clearly before moving forward."
        : "Your strokes show outward reach, free blending, or open breaks, reflecting adaptability, flexibility, and an unhurried rhythm—you prefer interpreting the page organically rather than feeling confined by rigid lines.";

    const activeColorCategories = sortedChromatic.filter(c => c[1] > 800).length;
    const isImaginative = activeColorCategories >= 3 || primaryKey === "purple" || isNeonInDark;
    const dim4Tag = isImaginative ? "Imaginative" : "Grounded";
    const dim4Text = isImaginative
        ? "You combine varied hues or unconventional color pairings, showing lively intuitive associations and a distinctive aesthetic eye that connects ideas, moods, and stories in fresh ways."
        : "You lean toward natural, harmonious, and intuitive color choices, reflecting a grounded, clear-headed temperament that appreciates real everyday moments with steady care.";

    const summaryProfiles = {
        redOrange: {
            mbti: "ENFJ / ESFP · Passionate Catalyst",
            title: "“Spark of Warm Energy”",
            scentHtml: "✨ <strong>Signature Pairing:</strong> Layer lively <strong>Lime Basil & Mandarin</strong> with sweet <strong>English Pear & Freesia</strong> to echo your bright vitality and warm magnetism.",
            scents: ["lime-basil-mandarin", "english-pear-freesia"]
        },
        yellow: {
            mbti: "ENFP / ENTP · Inspiration Dreamer",
            title: "“Free Spirit in Morning Light”",
            scentHtml: "✨ <strong>Signature Pairing:</strong> Pair bright <strong>English Pear & Freesia</strong> with pure <strong>Orange Blossom</strong> to highlight your curiosity, optimism, and creative sparks.",
            scents: ["english-pear-freesia", "orange-blossom"]
        },
        green: {
            mbti: "ISFJ / INFJ · Natural Healer",
            title: "“Keeper of the Forest Breeze”",
            scentHtml: "✨ <strong>Signature Pairing:</strong> Combine <strong>Wood Sage & Sea Salt</strong> with dewy <strong>Wild Bluebell</strong> for a soothing, gentle, and restorative aura.",
            scents: ["wood-sage-sea-salt", "wild-bluebell"]
        },
        blue: {
            mbti: "INTJ / ISTJ · Calm Strategist",
            title: "“Architect of Deep Stillness”",
            scentHtml: "✨ <strong>Signature Pairing:</strong> Blend <strong>Wood Sage & Sea Salt</strong> with grounded <strong>Oud & Bergamot</strong> for calm clarity and understated depth.",
            scents: ["wood-sage-sea-salt", "oud-bergamot"]
        },
        purple: {
            mbti: "INFP / INFJ · Intuitive Artist",
            title: "“Seeker of Twilight Poetry”",
            scentHtml: "✨ <strong>Signature Pairing:</strong> Layer soft <strong>Peony & Blush Suede</strong> with warm <strong>Myrrh & Tonka</strong> to express romantic intuition and nuanced depth.",
            scents: ["peony-blush-suede", "myrrh-tonka"]
        },
        dark: {
            mbti: "INTP / ISTP · Independent Minimalist",
            title: "“Shaper of Steady Contours”",
            scentHtml: "✨ <strong>Signature Pairing:</strong> Pair deep <strong>Dark Amber & Ginger Lily</strong> with crisp <strong>Wood Sage & Sea Salt</strong> for an independent, clean, and layered presence.",
            scents: ["dark-amber-ginger-lily", "wood-sage-sea-salt"]
        }
    };

    let profile = summaryProfiles[primaryKey];
    if (isNeonInDark) {
        profile = {
            mbti: "INTJ / ENTP · Contrast Trailblazer",
            title: "“Bright Spark in the Night”",
            scentHtml: "✨ <strong>Signature Pairing:</strong> Layer bright <strong>Lime Basil & Mandarin</strong> over deep <strong>Oud & Bergamot</strong> to capture calm depth paired with bold contrast.",
            scents: ["lime-basil-mandarin", "oud-bergamot"]
        };
    }

    document.getElementById("resultMBTI").innerText = profile.mbti;
    document.getElementById("resultTitle").innerText = profile.title;

    document.getElementById("tagDim1").innerText = primaryPsychology[primaryKey].tag;
    document.getElementById("textDim1").innerHTML = dim1Text;

    document.getElementById("tagDim2").innerText = dim2Tag;
    document.getElementById("textDim2").innerText = dim2Text;

    document.getElementById("tagDim3").innerText = dim3Tag;
    document.getElementById("textDim3").innerText = dim3Text;

    document.getElementById("tagDim4").innerText = dim4Tag;
    document.getElementById("textDim4").innerText = dim4Text;

    const linksHtml = profile.scents
        .map((scentId, idx) => {
            const info = FRAGRANCE_DATA[scentId];
            const btnClass = idx === 0 ? "scent-detail-btn" : "scent-detail-btn secondary";
            return `<a href="${getScentUrl(scentId)}" class="${btnClass}">View ${info.zhName} Guide & Card →</a>`;
        })
        .join("");

    document.getElementById("scentAdvice").innerHTML = `
        <p>${profile.scentHtml}</p>
        <div class="scent-links-row">${linksHtml}</div>
    `;

    const swatchesContainer = document.getElementById("colorSwatches");
    swatchesContainer.innerHTML = "";
    const fallbackPalette = ["#1C1917", "#D9F99D", "#606C38", "#1D3557"];
    const displayColors = sampleColors.length >= 2 ? sampleColors : fallbackPalette;
    displayColors.forEach((color) => {
        const div = document.createElement("div");
        div.className = "color-swatch";
        div.style.backgroundColor = color;
        swatchesContainer.appendChild(div);
    });
}

function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return [h, s, l];
}

function resetApp() {
    stopLiveCameraOverlay();
    document.getElementById("result-section").classList.add("hidden");
    document.getElementById("upload-section").classList.remove("hidden");
    document.getElementById("cameraInput").value = "";
}

function renderScentDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("scent");
    const scent = FRAGRANCE_DATA[requestedId] || FRAGRANCE_DATA["wood-sage-sea-salt"];

    document.title = `${scent.zhName} - Fragrance Guide & Geometric Scent Card`;
    document.getElementById("scentFamilyBadge").textContent = scent.family;
    document.getElementById("scentZhTitle").textContent = scent.zhName;
    document.getElementById("scentEnTitle").textContent = scent.enName;
    document.getElementById("scentStory").textContent = scent.story;

    document.getElementById("topNoteName").textContent = scent.topNote.name;
    document.getElementById("topNoteDesc").textContent = scent.topNote.desc;
    document.getElementById("heartNoteName").textContent = scent.heartNote.name;
    document.getElementById("heartNoteDesc").textContent = scent.heartNote.desc;
    document.getElementById("baseNoteName").textContent = scent.baseNote.name;
    document.getElementById("baseNoteDesc").textContent = scent.baseNote.desc;

    const cardImg = document.getElementById("scentCardImg");
    cardImg.style.opacity = "0";
    cardImg.onload = function () {
        cardImg.style.opacity = "1";
    };
    cardImg.src = encodeURI(scent.cardFile);
    cardImg.alt = `${scent.zhName} Geometric Scent Card`;
    document.getElementById("scentOuterShape").textContent = `Outer Silhouette:\n${scent.outerShape}`;
    document.getElementById("scentInnerPattern").textContent = `Inner Pattern:\n${scent.innerPattern}`;
    document.getElementById("scentGeometryNote").textContent = scent.geometryNote;

    const pairingContainer = document.getElementById("scentPairings");
    pairingContainer.innerHTML = "";
    (scent.pairings || []).forEach((pairId) => {
        const pairItem = FRAGRANCE_DATA[pairId];
        if (!pairItem) return;
        const link = document.createElement("a");
        link.href = getScentUrl(pairId);
        link.className = "pairing-pill";
        link.textContent = `Pair with ${pairItem.zhName} →`;
        pairingContainer.appendChild(link);
    });
}

function renderScentCardsGallery() {
    const grid = document.getElementById("allScentsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    Object.values(FRAGRANCE_DATA).forEach((item) => {
        const card = document.createElement("div");
        card.className = "scent-gallery-card";
        card.innerHTML = `
            <div>
                <img src="${encodeURI(item.cardFile)}" alt="${item.zhName} Geometric Scent Card">
                <div style="margin-top: 10px;">
                    <span class="scent-family-badge" style="font-size: 11px;">${item.family}</span>
                    <h3 style="font-size: 16px; font-weight: 700; color: #1C1917; margin-top: 6px;">${item.zhName}</h3>
                    <p style="font-size: 12px; color: #78716C; margin-top: 2px;">${item.enName}</p>
                    <p style="font-size: 12.5px; color: #57534E; margin-top: 6px; line-height: 1.5;">${item.outerShape}</p>
                </div>
            </div>
            <a href="${getScentUrl(item.id)}" class="scent-detail-btn" style="justify-content: center;">
                View Fragrance & Scent Card →
            </a>
        `;
        grid.appendChild(card);
    });
}