
// ========================================
// CHROMA — Color Harmony Studio
// ========================================

const $ = id => document.getElementById(id);

const wheel = $("color-wheel");
const harmony = $("harmony");
const saturation = $("saturation");
const lightness = $("lightness");
const palette = $("palette");

let baseColor = 8;
let language = "bg";
let currentPalette = [];

// ========================================
// 1. COLOR WHEEL — RYB
// ========================================

const colors = [
    { hue: 60, bg: "Жълто", en: "Yellow" },
    { hue: 45, bg: "Жълто-оранжево", en: "Yellow-orange" },
    { hue: 30, bg: "Оранжево", en: "Orange" },
    { hue: 15, bg: "Червено-оранжево", en: "Red-orange" },
    { hue: 0, bg: "Червено", en: "Red" },
    { hue: 320, bg: "Червено-виолетово", en: "Red-violet" },
    { hue: 280, bg: "Виолетово", en: "Violet" },
    { hue: 255, bg: "Синьо-виолетово", en: "Blue-violet" },
    { hue: 225, bg: "Синьо", en: "Blue" },
    { hue: 180, bg: "Синьо-зелено", en: "Blue-green" },
    { hue: 120, bg: "Зелено", en: "Green" },
    { hue: 85, bg: "Жълто-зелено", en: "Yellow-green" }
];

// ========================================
// 2. COLOR HARMONIES
// ========================================

const harmonies = {

    monochromatic: {
        offsets: [0],
        bg: "Монохроматична",
        en: "Monochromatic",
        descriptionBG:
            "Един основен цвят с различни степени на светлота. Създава единство, баланс и визуална цялост.",
        descriptionEN:
            "A single hue with different lightness levels, creating unity, balance and visual consistency."
    },

    analogous: {
        offsets: [-1, 0, 1],
        bg: "Аналогова",
        en: "Analogous",
        descriptionBG:
            "Три съседни цвята върху цветното колело. Създават плавни преходи и естествена хармония.",
        descriptionEN:
            "Three neighboring colors on the color wheel, creating smooth transitions and natural harmony."
    },

    complementary: {
        offsets: [0, 6],
        bg: "Комплементарна",
        en: "Complementary",
        descriptionBG:
            "Два противоположни цвята върху цветното колело. Създават силен контраст и визуална динамика.",
        descriptionEN:
            "Two opposite colors on the color wheel, creating strong contrast and visual energy."
    },

    split: {
        offsets: [0, 5, 7],
        bg: "Разделена комплементарна",
        en: "Split Complementary",
        descriptionBG:
            "Основен цвят и двата съседни на неговия противоположен цвят. Осигурява контраст с по-меко въздействие.",
        descriptionEN:
            "A base color combined with the two neighbors of its complementary color."
    },

    triadic: {
        offsets: [0, 4, 8],
        bg: "Триадна",
        en: "Triadic",
        descriptionBG:
            "Три цвята, разположени на равни разстояния върху цветното колело. Създават динамична и балансирана композиция.",
        descriptionEN:
            "Three evenly spaced colors on the color wheel, creating a dynamic and balanced composition."
    },

    tetradic: {
        offsets: [0, 2, 6, 8],
        bg: "Тетрадна",
        en: "Tetradic",
        descriptionBG:
            "Две комплементарни двойки, образуващи правоъгълник върху цветното колело.",
        descriptionEN:
            "Two complementary pairs forming a rectangle on the color wheel."
    },

    square: {
        offsets: [0, 3, 6, 9],
        bg: "Квадратна",
        en: "Square",
        descriptionBG:
            "Четири цвята, разположени на равни разстояния. Предлага богата и разнообразна палитра.",
        descriptionEN:
            "Four evenly spaced colors, offering a rich and diverse palette."
    },

    "double-split": {
        offsets: [-1, 1, 5, 7],
        bg: "Двойно разделена комплементарна",
        en: "Double Split Complementary",
        descriptionBG:
            "Четири цвята, разположени от двете страни на една комплементарна ос.",
        descriptionEN:
            "Four colors positioned on either side of a complementary axis."
    },

    warm: {
        offsets: [0, 1, 2, 3, 4],
        bg: "Топла",
        en: "Warm Harmony",
        descriptionBG:
            "Жълти, оранжеви и червени тонове, създаващи усещане за топлина, светлина и енергия.",
        descriptionEN:
            "Yellow, orange and red hues that evoke warmth, light and energy."
    },

    cool: {
        offsets: [6, 7, 8, 9, 10],
        bg: "Студена",
        en: "Cool Harmony",
        descriptionBG:
            "Виолетови, сини и зелени тонове, създаващи усещане за спокойствие и дълбочина.",
        descriptionEN:
            "Violet, blue and green hues that evoke calmness and depth."
    }
};

// ========================================
// 3. TRANSLATIONS
// ========================================

const translations = {

    bg: {
        "intro-text": "Открий хармонията на цветовете.",
        "harmony-label": "Цветова хармония",
        "saturation-label": "Наситеност",
        "lightness-label": "Светлота",
        "reset-btn": "Нулиране",
        "palette-title": "Твоята цветова палитра",
        "copy-btn": "Копирай цветовете",
        "download-btn": "Запази като PNG",
        "random-btn": "Случайна палитра",
        "info-title": "За цветовата хармония",
        selected: "Основен цвят",
        copied: "Копирано!",
        fixed: "Фиксирана цветова група",
        copyError: "Копирането не е достъпно."
    },

    en: {
        "intro-text": "Explore the art of color.",
        "harmony-label": "Color Harmony",
        "saturation-label": "Saturation",
        "lightness-label": "Lightness",
        "reset-btn": "Reset",
        "palette-title": "Your Color Palette",
        "copy-btn": "Copy Colors",
        "download-btn": "Save as PNG",
        "random-btn": "Random Palette",
        "info-title": "About Color Harmony",
        selected: "Base color",
        copied: "Copied!",
        fixed: "Fixed color group",
        copyError: "Clipboard is unavailable."
    }
};

function setLanguage(lang) {

    language = lang;
    document.documentElement.lang = lang;

    Object.entries(translations[lang]).forEach(
        ([id, value]) => {
            if ($(id)) {
                $(id).textContent = value;
            }
        }
    );

    Array.from(harmony.options).forEach(option => {
        option.textContent = harmonies[option.value][lang];
    });

    $("lang-bg").classList.toggle("active", lang === "bg");
    $("lang-en").classList.toggle("active", lang === "en");

    $("lang-bg").setAttribute("aria-pressed", lang === "bg");
    $("lang-en").setAttribute("aria-pressed", lang === "en");

    update();
}

// ========================================
// 4. COLOR CONVERSION
// ========================================

function hslToRgb(h, s, l) {

    s /= 100;
    l /= 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;

    let r = 0;
    let g = 0;
    let b = 0;

    if (h < 60) {
        [r, g, b] = [c, x, 0];
    } else if (h < 120) {
        [r, g, b] = [x, c, 0];
    } else if (h < 180) {
        [r, g, b] = [0, c, x];
    } else if (h < 240) {
        [r, g, b] = [0, x, c];
    } else if (h < 300) {
        [r, g, b] = [x, 0, c];
    } else {
        [r, g, b] = [c, 0, x];
    }

    return [r, g, b].map(
        value => Math.round((value + m) * 255)
    );
}

function rgbToHex(r, g, b) {

    return "#" + [r, g, b]
        .map(value => value.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase();
}

function createColor(h, s, l) {

    const rgb = hslToRgb(h, s, l);

    return {
        hsl: `hsl(${h}, ${s}%, ${l}%)`,
        rgb: `rgb(${rgb.join(", ")})`,
        hex: rgbToHex(...rgb)
    };
}

// ========================================
// 5. SELECTED COLORS
// ========================================

function getSelectedIndices() {

    const type = harmony.value;

    if (type === "warm" || type === "cool") {
        return harmonies[type].offsets;
    }

    return harmonies[type].offsets.map(
        offset => (baseColor + offset + 12) % 12
    );
}

// ========================================
// 6. DRAW COLOR WHEEL
// ========================================

const SVG_NS = "http://www.w3.org/2000/svg";

function svgElement(tag, attributes) {

    const element = document.createElementNS(SVG_NS, tag);

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });

    return element;
}

function polar(radius, angle) {

    const radians = angle * Math.PI / 180;

    return {
        x: 180 + radius * Math.cos(radians),
        y: 180 + radius * Math.sin(radians)
    };
}

function segmentPath(index) {

    const start = index * 30 - 105;
    const end = start + 30;

    const a = polar(170, start);
    const b = polar(170, end);
    const c = polar(95, end);
    const d = polar(95, start);

    return `
        M ${a.x} ${a.y}
        A 170 170 0 0 1 ${b.x} ${b.y}
        L ${c.x} ${c.y}
        A 95 95 0 0 0 ${d.x} ${d.y}
        Z
    `;
}

function drawWheel() {

    wheel.innerHTML = "";

    const s = Number(saturation.value);
    const l = Number(lightness.value);
    const selected = getSelectedIndices();

    const fixedGroup =
        harmony.value === "warm" ||
        harmony.value === "cool";

    colors.forEach((color, index) => {

        const segment = svgElement("path", {
            d: segmentPath(index),
            fill: `hsl(${color.hue}, ${s}%, ${l}%)`,
            stroke: "#ffffff",
            "stroke-width": 2,
            tabindex: 0,
            role: "button",
            "aria-label": color[language],
            "aria-disabled": fixedGroup,
            "aria-pressed": selected.includes(index)
        });

        function chooseColor() {

            if (fixedGroup) return;

            baseColor = index;
            update();

            wheel.querySelectorAll("path")[index]?.focus();
        }

        segment.addEventListener("click", chooseColor);

        segment.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                chooseColor();
            }
        });

        wheel.appendChild(segment);
    });

    const points = selected.map(index =>
        polar(132.5, index * 30 - 90)
    );

    if (points.length > 1 && !fixedGroup) {

        const shape = svgElement(
            points.length === 2 ? "polyline" : "polygon",
            {
                points: points.map(p => `${p.x},${p.y}`).join(" "),
                fill: "none",
                stroke: "#333333",
                "stroke-width": 2,
                "stroke-linejoin": "round",
                "pointer-events": "none"
            }
        );

        wheel.appendChild(shape);
    }

    points.forEach((point, index) => {

        const marker = svgElement("circle", {
            cx: point.x,
            cy: point.y,
            r: 9,
            fill: `hsl(${colors[selected[index]].hue}, ${s}%, ${l}%)`,
            stroke: "#ffffff",
            "stroke-width": 3,
            "pointer-events": "none"
        });

        wheel.appendChild(marker);
    });

    const center = svgElement("circle", {
        cx: 180,
        cy: 180,
        r: 42,
        fill: fixedGroup
            ? "#eeeeee"
            : `hsl(${colors[baseColor].hue}, ${s}%, ${l}%)`,
        "pointer-events": "none"
    });

    wheel.appendChild(center);

    $("selected-color").textContent = fixedGroup
        ? translations[language].fixed
        : `${translations[language].selected}: ${colors[baseColor][language]}`;
}

// ========================================
// 7. GENERATE PALETTE
// ========================================

function generatePalette() {

    const s = Number(saturation.value);
    const l = Number(lightness.value);

    if (harmony.value === "monochromatic") {

        const hue = colors[baseColor].hue;

        const levels = [
            l + (100 - l) * 0.75,
            l + (100 - l) * 0.4,
            l,
            l * 0.65,
            l * 0.3
        ].map(value => Math.round(value));

        currentPalette = levels.map(
            level => createColor(hue, s, level)
        );

    } else {

        currentPalette = getSelectedIndices().map(
            index => createColor(colors[index].hue, s, l)
        );
    }

    renderPalette();
}

function renderPalette() {

    palette.innerHTML = "";

    currentPalette.forEach(color => {

        const swatch = document.createElement("div");

        swatch.className = "swatch";
        swatch.tabIndex = 0;
        swatch.setAttribute("role", "button");
        swatch.setAttribute("aria-label", color.hex);

        swatch.innerHTML = `
            <div class="swatch-color"
                 style="background: ${color.hex}">
            </div>

            <div class="swatch-info">
                <div class="hex-code">${color.hex}</div>
                <div class="rgb-code">${color.rgb}</div>
                <div class="hsl-code">${color.hsl}</div>
            </div>
        `;

        async function copySwatch() {

            const success = await copyText(color.hex);

            if (!success) return;

            const label = swatch.querySelector(".hex-code");

            label.textContent = translations[language].copied;

            setTimeout(() => {
                label.textContent = color.hex;
            }, 1000);
        }

        swatch.addEventListener("click", copySwatch);

        swatch.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                copySwatch();
            }
        });

        palette.appendChild(swatch);
    });
}

// ========================================
// 8. COPY COLORS
// ========================================

async function copyText(text) {

    try {

        await navigator.clipboard.writeText(text);
        return true;

    } catch {

        const textarea = document.createElement("textarea");

        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);

        textarea.select();

        let success = false;

        try {
            success = document.execCommand("copy");
        } catch {
            success = false;
        }

        textarea.remove();

        if (!success) {
            alert(translations[language].copyError);
        }

        return success;
    }
}

$("copy-btn").addEventListener("click", async () => {

    const text = currentPalette
        .map(color => color.hex)
        .join("\n");

    const success = await copyText(text);

    if (!success) return;

    $("copy-btn").textContent = translations[language].copied;

    setTimeout(() => {
        $("copy-btn").textContent =
            translations[language]["copy-btn"];
    }, 1500);
});

// ========================================
// 9. DOWNLOAD PALETTE AS PNG
// ========================================

$("download-btn").addEventListener("click", () => {

    const canvas = document.createElement("canvas");

    canvas.width = 1200;
    canvas.height = 600;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#f5f4f0";
    ctx.fillRect(0, 0, 1200, 600);

    ctx.fillStyle = "#252525";
    ctx.textAlign = "center";

    ctx.font = "40px Arial";
    ctx.fillText("CHROMA", 600, 65);

    ctx.font = "18px Arial";
    ctx.fillText("COLOR HARMONY STUDIO", 600, 100);

    const margin = 60;
    const width = (1200 - margin * 2) / currentPalette.length;

    currentPalette.forEach((color, index) => {

        const x = margin + index * width;

        ctx.fillStyle = color.hex;
        ctx.fillRect(x, 140, width, 320);

        ctx.fillStyle = "#252525";
        ctx.font = "22px Arial";
        ctx.fillText(color.hex, x + width / 2, 500);
    });

    ctx.font = "18px Arial";

    ctx.fillText(
        harmonies[harmony.value][language],
        600,
        560
    );

    const link = document.createElement("a");

    link.download = `chroma-${harmony.value}.png`;
    link.href = canvas.toDataURL("image/png");

    link.click();
});

// ========================================
// 10. RANDOM PALETTE
// ========================================

$("random-btn").addEventListener("click", () => {

    baseColor = Math.floor(Math.random() * 12);

    const types = Object.keys(harmonies);

    harmony.value = types[
        Math.floor(Math.random() * types.length)
    ];

    saturation.value =
        Math.floor(Math.random() * 51) + 50;

    lightness.value =
        Math.floor(Math.random() * 41) + 30;

    update();
});

// ========================================
// 11. RESET
// ========================================

$("reset-btn").addEventListener("click", () => {

    baseColor = 8;

    harmony.value = "complementary";
    saturation.value = 85;
    lightness.value = 50;

    update();
});

// ========================================
// 12. UPDATE APPLICATION
// ========================================

function update() {

    $("saturation-value").textContent =
        `${saturation.value}%`;

    $("lightness-value").textContent =
        `${lightness.value}%`;

    const description = harmonies[harmony.value];

    $("harmony-description").textContent =
        language === "bg"
            ? description.descriptionBG
            : description.descriptionEN;

    drawWheel();
    generatePalette();
}

// ========================================
// 13. EVENT LISTENERS
// ========================================

harmony.addEventListener("change", update);
saturation.addEventListener("input", update);
lightness.addEventListener("input", update);

$("lang-bg").addEventListener("click", () => {
    setLanguage("bg");
});

$("lang-en").addEventListener("click", () => {
    setLanguage("en");
});

// ========================================
// 14. INITIALIZE
// ========================================

setLanguage("bg");
