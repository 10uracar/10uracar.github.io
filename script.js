/* =========================================
   Onur Acar — Theme, Color & Profile System
========================================= */

const body = document.body;

const themeToggle = document.getElementById("theme-toggle");
const colorToggle = document.getElementById("color-toggle");
const colorPanel = document.getElementById("color-panel");
const colorOptions = document.querySelectorAll(".color-option");

const profileButton = document.getElementById("profile-open");
const profileLightbox = document.getElementById("profile-lightbox");
const profileBackdrop = document.querySelector(".profile-lightbox-backdrop");
const profileLightboxImage = document.getElementById("profile-lightbox-image");


// -----------------------------------------
// Tema
// -----------------------------------------

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    body.classList.add("light-mode");
    themeToggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';
} else {
    themeToggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 15.3A8.4 8.4 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z"/><path d="M16.5 3.5v3M15 5h3"/></svg>';
}

themeToggle.addEventListener("click", () => {

    body.classList.toggle("light-mode");

    const isLightMode = body.classList.contains("light-mode");

    themeToggle.innerHTML = isLightMode ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 15.3A8.4 8.4 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z"/><path d="M16.5 3.5v3M15 5h3"/></svg>';
    localStorage.setItem("theme", isLightMode ? "light" : "dark");

});


// -----------------------------------------
// Renk Sistemi
// -----------------------------------------

const colorThemes = ["galaxy", "gold", "mint", "sky", "winter"];
const savedColor = localStorage.getItem("color");

function applyColor(color) {

    const selectedColor =
        colorThemes.includes(color)
            ? color
            : "galaxy";

    body.classList.remove(
        "color-galaxy",
        "color-gold",
        "color-mint",
        "color-sky",
        "color-winter"
    );

    body.classList.add(`color-${selectedColor}`);

    colorOptions.forEach(option => {

        const isActive =
            option.dataset.color === selectedColor;

        option.classList.toggle("active", isActive);
        option.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

    localStorage.setItem("color", selectedColor);

}

applyColor(savedColor || "galaxy");


// -----------------------------------------
// Kar Efekti
// -----------------------------------------

const snowCanvas = document.getElementById("snow-canvas");
const snowContext = snowCanvas.getContext("2d", { alpha: true });
const snowToggle = document.getElementById("snow-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let snowEnabled = localStorage.getItem("snow") !== "false";
let snowflakes = [];
let snowFrame = null;
let snowWidth = 0;
let snowHeight = 0;
let previousSnowTime = 0;

function resizeSnowCanvas() {

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    snowWidth = window.innerWidth;
    snowHeight = window.innerHeight;
    snowCanvas.width = Math.round(snowWidth * pixelRatio);
    snowCanvas.height = Math.round(snowHeight * pixelRatio);
    snowCanvas.style.width = `${snowWidth}px`;
    snowCanvas.style.height = `${snowHeight}px`;
    snowContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const particleCount = snowWidth <= 600 ? 28 : 56;
    snowflakes = Array.from({ length: particleCount }, () => ({
        x: Math.random() * snowWidth,
        y: Math.random() * snowHeight,
        radius: 2.1 + Math.random() * 1.7,
        speed: 10 + Math.random() * 14,
        drift: -4 + Math.random() * 8,
        phase: Math.random() * Math.PI * 2
    }));

}

function drawSnow(time) {

    if (!snowEnabled || reducedMotion.matches) {
        snowFrame = null;
        snowContext.clearRect(0, 0, snowWidth, snowHeight);
        return;
    }

    const delta = previousSnowTime ? Math.min((time - previousSnowTime) / 1000, 0.05) : 0;
    previousSnowTime = time;
    snowContext.clearRect(0, 0, snowWidth, snowHeight);

    snowflakes.forEach(flake => {
        flake.y += flake.speed * delta;
        flake.x += (flake.drift + Math.sin(time / 1700 + flake.phase) * 3) * delta;

        if (flake.y > snowHeight + 4) {
            flake.y = -4;
            flake.x = Math.random() * snowWidth;
        }
        if (flake.x < -4) flake.x = snowWidth + 4;
        if (flake.x > snowWidth + 4) flake.x = -4;

        snowContext.save();
        snowContext.translate(flake.x, flake.y);
        snowContext.rotate(time / 4500 + flake.phase);
        snowContext.strokeStyle = `rgba(226, 246, 255, ${0.34 + flake.radius * 0.08})`;
        snowContext.lineWidth = Math.max(0.8, flake.radius * 0.42);
        snowContext.lineCap = "round";
        for (let arm = 0; arm < 6; arm += 1) {
            snowContext.save();
            snowContext.rotate(arm * Math.PI / 3);
            snowContext.beginPath();
            snowContext.moveTo(0, -flake.radius * 1.7);
            snowContext.lineTo(0, flake.radius * 1.7);
            snowContext.moveTo(0, -flake.radius * 0.85);
            snowContext.lineTo(-flake.radius * 0.42, -flake.radius * 1.25);
            snowContext.moveTo(0, -flake.radius * 0.85);
            snowContext.lineTo(flake.radius * 0.42, -flake.radius * 1.25);
            snowContext.stroke();
            snowContext.restore();
        }
        snowContext.restore();
    });

    snowFrame = window.requestAnimationFrame(drawSnow);

}

function setSnowEnabled(enabled) {

    snowEnabled = enabled;
    snowToggle.checked = enabled;
    localStorage.setItem("snow", String(enabled));

    if (!snowEnabled || reducedMotion.matches) {
        if (snowFrame !== null) window.cancelAnimationFrame(snowFrame);
        snowFrame = null;
        previousSnowTime = 0;
        snowContext.clearRect(0, 0, snowWidth, snowHeight);
    } else if (snowFrame === null) {
        previousSnowTime = 0;
        snowFrame = window.requestAnimationFrame(drawSnow);
    }

}

snowToggle.addEventListener("change", () => setSnowEnabled(snowToggle.checked));
window.addEventListener("resize", resizeSnowCanvas, { passive: true });
reducedMotion.addEventListener("change", () => setSnowEnabled(snowEnabled));
resizeSnowCanvas();
setSnowEnabled(snowEnabled);


function setColorPanel(open) {

    colorPanel.classList.toggle("is-open", open);
    colorPanel.setAttribute("aria-hidden", String(!open));
    colorToggle.setAttribute("aria-expanded", String(open));

}

colorToggle.addEventListener("click", event => {

    event.stopPropagation();

    const isOpen =
        colorPanel.classList.contains("is-open");

    setColorPanel(!isOpen);

});

colorOptions.forEach(option => {

    option.addEventListener("click", event => {

        event.stopPropagation();

        applyColor(option.dataset.color);
        setColorPanel(false);

    });

});

document.addEventListener("click", event => {

    if (
        colorPanel.classList.contains("is-open") &&
        !colorPanel.contains(event.target) &&
        event.target !== colorToggle
    ) {
        setColorPanel(false);
    }

});


// -----------------------------------------
// Profil Fotoğrafı Önizleme
// -----------------------------------------

let profileOrigin = null;
let profileOpen = false;
let profileAnimating = false;
let profileTransitionTimer = null;

function getProfileRect() {
    return document
        .querySelector(".profile-ring")
        .getBoundingClientRect();
}

function getTargetSize() {

    const maxWidth = Math.min(window.innerWidth * 0.82, 560);
    const maxHeight = Math.min(window.innerHeight * 0.78, 560);
    const size = Math.max(160, Math.min(maxWidth, maxHeight));

    return size;

}

function setLightboxSize(size) {

    profileLightboxImage.style.width = `${size}px`;
    profileLightboxImage.style.height = `${size}px`;

}

function setImageTransformFromOrigin(origin, targetSize) {

    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;

    const originCenterX = origin.left + origin.width / 2;
    const originCenterY = origin.top + origin.height / 2;

    const deltaX = originCenterX - viewportCenterX;
    const deltaY = originCenterY - viewportCenterY;
    const scale = origin.width / targetSize;

    profileLightboxImage.style.transform =
        `translate(-50%, -50%) translate(${deltaX}px, ${deltaY}px) scale(${scale})`;

}

function setImageTransformExpanded() {

    profileLightboxImage.style.transform =
        "translate(-50%, -50%) translate(0, 0) scale(1)";

}

function clearTransitionTimer() {

    if (profileTransitionTimer !== null) {
        clearTimeout(profileTransitionTimer);
        profileTransitionTimer = null;
    }

}

function finishOpen() {

    clearTransitionTimer();
    profileOpen = true;
    profileAnimating = false;

}

function finishClose() {

    clearTransitionTimer();

    // Önce mevcut kapanış animasyonunu tamamen görünür halde bitir.
    // Ardından lightbox'ı gizleyip başlangıç transformunu geçişsiz sıfırla.
    // Böylece fotoğrafın tekrar merkeze sıçramasına neden olan ikinci
    // animasyon oluşmaz.
    profileLightbox.classList.remove("is-visible");
    profileLightbox.setAttribute("aria-hidden", "true");

    body.classList.remove("lightbox-open");
    profileButton.classList.remove("is-lightbox-active");

    profileOpen = false;
    profileAnimating = false;
    profileOrigin = null;

    const previousTransition = profileLightboxImage.style.transition;

    profileLightboxImage.style.transition = "none";
    profileLightboxImage.style.transform =
        "translate(-50%, -50%) translate(0, 0) scale(0)";

    // Stil değişikliğinin uygulanmasını garanti ettikten sonra CSS
    // transition'ını geri ver.
    void profileLightboxImage.offsetWidth;
    profileLightboxImage.style.transition = previousTransition;

}

function openProfileLightbox() {

    if (profileAnimating || profileOpen) {
        return;
    }

    profileAnimating = true;
    profileOrigin = getProfileRect();

    const targetSize = getTargetSize();

    setLightboxSize(targetSize);
    setImageTransformFromOrigin(profileOrigin, targetSize);

    profileLightbox.classList.add("is-visible");
    profileLightbox.setAttribute("aria-hidden", "false");

    body.classList.add("lightbox-open");
    profileButton.classList.add("is-lightbox-active");

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            setImageTransformExpanded();
            profileLightboxImage.classList.add("is-expanded");

        });

    });

    clearTransitionTimer();
    profileTransitionTimer = setTimeout(finishOpen, 430);

}

function closeProfileLightbox() {

    if (!profileLightbox.classList.contains("is-visible") || profileAnimating || !profileOrigin) {
        return;
    }

    profileAnimating = true;

    const currentSize = profileLightboxImage.getBoundingClientRect().width;

    setLightboxSize(currentSize);

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            const origin = profileOrigin;
            const viewportCenterX = window.innerWidth / 2;
            const viewportCenterY = window.innerHeight / 2;

            const originCenterX = origin.left + origin.width / 2;
            const originCenterY = origin.top + origin.height / 2;

            const deltaX = originCenterX - viewportCenterX;
            const deltaY = originCenterY - viewportCenterY;
            const scale = origin.width / currentSize;

            profileLightboxImage.style.transform =
                `translate(-50%, -50%) translate(${deltaX}px, ${deltaY}px) scale(${scale})`;

            profileLightboxImage.classList.remove("is-expanded");

        });

    });

    clearTransitionTimer();
    profileTransitionTimer = setTimeout(finishClose, 430);

}

profileButton.addEventListener("click", openProfileLightbox);

profileBackdrop.addEventListener("click", closeProfileLightbox);

profileLightbox.addEventListener("click", event => {

    if (event.target !== profileLightboxImage) {
        closeProfileLightbox();
    }

});

profileLightboxImage.addEventListener("click", event => {
    event.stopPropagation();
});

// Sağ tık / sürükleyerek resim alma ve yeni sekmede açmayı engelle.
profileButton.addEventListener("contextmenu", event => {
    event.preventDefault();
});

profileLightboxImage.addEventListener("contextmenu", event => {
    event.preventDefault();
});

profileButton.addEventListener("dragstart", event => {
    event.preventDefault();
});

profileLightboxImage.addEventListener("dragstart", event => {
    event.preventDefault();
});

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        profileLightbox.classList.contains("is-visible") &&
        !profileAnimating
    ) {
        closeProfileLightbox();
    }

});

window.addEventListener("resize", () => {

    if (!profileLightbox.classList.contains("is-visible") || profileAnimating) {
        return;
    }

    const targetSize = getTargetSize();
    setLightboxSize(targetSize);
    setImageTransformExpanded();

});


// -----------------------------------------
// Reduced Motion
// -----------------------------------------

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reduce-motion");
}

