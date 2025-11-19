// Binary Animation Generator - scrambles like building towers
const binaryLeft = document.getElementById('binary-left');
const binaryRight = document.getElementById('binary-right');

function createBinaryTower(container, columnIndex, totalColumns) {
  const column = document.createElement('div');
  column.className = 'binary-column';
  
  const digitsPerColumn = Math.floor(window.innerHeight / 27); // approximate digits that fit
  let digits = [];
  
  for (let i = 0; i < digitsPerColumn; i++) {
    const span = document.createElement('span');
    span.className = 'binary-digit';
    span.style.opacity = '0';
    column.appendChild(span);
    digits.push(span);
  }
  
  container.appendChild(column);
  
  // Animate building up with scramble effect
  function animateTower() {
    let currentDigit = 0;
    const delay = columnIndex * 200; // stagger columns from left to right
    
    setTimeout(() => {
      // Build up phase
      const buildInterval = setInterval(() => {
        if (currentDigit < digits.length) {
          const span = digits[currentDigit];
          const color = Math.random() > 0.5 ? '#0ff' : '#0f0';
          const digit = Math.random() > 0.5 ? '1' : '0';
          
          // Scramble effect
          let scrambleCount = 0;
          const scrambleInterval = setInterval(() => {
            span.textContent = Math.random() > 0.5 ? '1' : '0';
            span.style.color = Math.random() > 0.5 ? '#0ff' : '#0f0';
            span.style.opacity = '1';
            scrambleCount++;
            
            if (scrambleCount > 5) {
              clearInterval(scrambleInterval);
              span.textContent = digit;
              span.style.color = color;
            }
          }, 30);
          
          currentDigit++;
        } else {
          clearInterval(buildInterval);
          
          // Wait at top, then tear down
          setTimeout(() => {
            currentDigit = digits.length - 1;
            const tearDownInterval = setInterval(() => {
              if (currentDigit >= 0) {
                const span = digits[currentDigit];
                
                // Scramble on way down
                let scrambleCount = 0;
                const scrambleInterval = setInterval(() => {
                  span.textContent = Math.random() > 0.5 ? '1' : '0';
                  span.style.color = Math.random() > 0.5 ? '#0ff' : '#0f0';
                  scrambleCount++;
                  
                  if (scrambleCount > 3) {
                    clearInterval(scrambleInterval);
                    span.style.opacity = '0';
                  }
                }, 30);
                
                currentDigit--;
              } else {
                clearInterval(tearDownInterval);
                // Restart after a pause
                setTimeout(animateTower, 2000);
              }
            }, 40);
          }, 3000);
        }
      }, 40);
    }, delay);
  }
  
  animateTower();
}

// Create 5 columns per side
for (let i = 0; i < 5; i++) {
  createBinaryTower(binaryLeft, i, 5);
  createBinaryTower(binaryRight, i, 5);
}

// Scramble letters (header + card hover)
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
function scrambleText(element, finalText, delay = 30) {
  if (!element) return;
  let iteration = 0;
  clearInterval(element._scrambleInterval);
  element._scrambleInterval = setInterval(() => {
    element.innerText = finalText
      .split("")
      .map((char, index) =>
        index < iteration
          ? finalText[index]
          : letters[Math.floor(Math.random() * letters.length)]
      )
      .join("");
    if (iteration >= finalText.length)
      clearInterval(element._scrambleInterval);
    iteration += 1 / 3;
  }, delay);
}
scrambleText(document.getElementById("scramble"), "My Portfolio", 40);

// DOM refs
const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdownContent = document.querySelector(".dropdown-content");
const viewArtBtn = document.getElementById("view-art-btn");
const flipContainer = document.getElementById("flip-container");
const flipInner = document.querySelector(".flip-inner");
const frontPanel = document.querySelector(".front-panel");
const backPanel = document.querySelector(".back-panel");

const overlay = document.getElementById("overlay");
const overlayContent = document.getElementById("overlay-content");
const overlayTitle = document.getElementById("overlay-title");
const overlayDescription = document.getElementById("overlay-description");
const overlayImages = document.getElementById("overlay-images");
const overlayImagesGrid = document.getElementById("overlay-images-grid");
const closeBtn = document.getElementById("close-btn");

let currentProject = null;
let isTransitioning = false;

// Dropdown toggle
dropdownBtn.addEventListener("click", () => {
  dropdownContent.classList.toggle("open");
});

// Flip container height helper
function updateFlipContainerHeight() {
  if (!frontPanel || !backPanel || !flipContainer) return;
  const frontHeight = frontPanel.scrollHeight;
  const backHeight = backPanel.scrollHeight;
  const h = Math.max(frontHeight, backHeight, 240);
  flipContainer.style.height = h + "px";
}

window.addEventListener("load", () => {
  updateFlipContainerHeight();
  document
    .querySelectorAll(".front-panel img, .back-panel img")
    .forEach((img) => {
      if (!img.complete) img.addEventListener("load", updateFlipContainerHeight);
    });
});

window.addEventListener("resize", () => {
  clearTimeout(window._flipResizeTimeout);
  window._flipResizeTimeout = setTimeout(updateFlipContainerHeight, 120);
});

// Attach scramble on hover for cards
function attachCardHoverScramble() {
  document
    .querySelectorAll(".front-panel .card, .back-panel .card")
    .forEach((card) => {
      const heading = card.querySelector("h2");
      if (!heading) return;
      const text = heading.textContent;
      card.onmouseenter = () => scrambleText(heading, text, 30);
    });
}
attachCardHoverScramble();

function showProject(title, description, images = [], direction = "right", video = null) {
  if (isTransitioning) return;
  isTransitioning = true;

  overlayContent.classList.remove("slide-out-left", "slide-out-right");

  // Set title, description
  overlayTitle.textContent = title;
  overlayDescription.innerHTML = description;

  // 1. Clear previous image content
  overlayImages.innerHTML = ""; 
  overlayImagesGrid.innerHTML = "";

  if (images.length > 0) {
    // 2. Handle the Main Poster Image (First image in the array)
    const mainPosterSrc = images[0].trim();
    const mainImg = document.createElement("img");
    mainImg.src = mainPosterSrc;
    mainImg.alt = title + " poster";
    
    // Append the main image to the main container
    overlayImages.appendChild(mainImg);

    // 3. Handle the 2x2 Grid Images (Images from index 1 to 4)
    // .slice(1, 5) ensures we get images at index 1, 2, 3, and 4
    // 3. Handle the 2x2 Grid Images (Images from index 1 to 4)
// Use .slice(1) if you want ALL subsequent images, or .slice(1, 5) for only 4 images
const gridImages = images.slice(1, 5); 

gridImages.forEach((src) => {
    const gridImg = document.createElement("img");
    const imageSrc = src.trim();
    gridImg.src = imageSrc;
    gridImg.alt = title + " detail";
    
    // 💡 NEW: Add click listener to open full-size image in lightbox
    gridImg.style.cursor = 'pointer'; 
    gridImg.addEventListener('click', () => {
        openLightbox(imageSrc);
    });
    
    // Append grid images to the grid container
    overlayImagesGrid.appendChild(gridImg);
});
    
    
    // 4. Append the grid container back to the main overlay images container
    if (gridImages.length > 0) {
      overlayImages.appendChild(overlayImagesGrid);
    }
  }

  // Video
  const overlayVideo = document.getElementById("overlay-video");
  if (video) {
    // Setting the source for the new <video> tag
    overlayVideo.src = video; 
    // Ensure video element is displayed
    overlayVideo.style.display = "block";
    // When we set the source, manually call load() to ensure controls are visible
    overlayVideo.load(); 
  } else {
    overlayVideo.src = "";
    overlayVideo.style.display = "none";
 }

 // Show overlay
 overlay.classList.add("active");
 setTimeout(() => { isTransitioning = false; }, 450);
} 

// Card click handler
function attachCardClicks() {
  document.querySelectorAll(".front-panel .card, .back-panel .card").forEach((card) => {
    card.onclick = (ev) => {
      if (flipContainer.classList.contains("animating")) return;
      const title = card.getAttribute("data-title") || card.querySelector("h2")?.textContent || "Untitled";
      const desc = card.getAttribute("data-description") || "No description available.";
      const images = card.getAttribute("data-images") ? card.getAttribute("data-images").split(",") : [];
      const video = card.getAttribute("data-video") || null;
      currentProject = title;
      showProject(title, desc, images, "right", video);
      ev.stopPropagation();
    };
  });
}
attachCardClicks();

// Close overlay handlers
closeBtn.addEventListener("click", () => {
  overlay.classList.remove("active");
  currentProject = null;
});

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.classList.remove("active");
    currentProject = null;
  }
});

// DOM Refs for Lightbox
const imageLightbox = document.getElementById('image-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

// Function to open the lightbox
function openLightbox(src) {
    lightboxImage.src = src;
    imageLightbox.classList.add('visible');
}

// Function to close the lightbox
function closeLightbox() {
    imageLightbox.classList.remove('visible');
    // Clear the source to save memory/prevent accidental loading
    setTimeout(() => { lightboxImage.src = ""; }, 300);
}

// Attach event listeners to close the lightbox
lightboxCloseBtn.addEventListener('click', closeLightbox);
imageLightbox.addEventListener('click', (e) => {
    // Closes if the user clicks the dark area, but not the image itself
    if (e.target === imageLightbox) {
        closeLightbox();
    }
});

// Flip button (projects to art)
viewArtBtn.addEventListener("click", () => {
  updateFlipContainerHeight();
  flipContainer.classList.add("animating");
  flipContainer.classList.toggle("flipped");
  viewArtBtn.textContent = flipContainer.classList.contains("flipped")
    ? "▲ Back to Projects ▲"
    : "▼ View My Art ▼";

  setTimeout(() => {
    flipContainer.classList.remove("animating");
    updateFlipContainerHeight();
  }, 920);
});