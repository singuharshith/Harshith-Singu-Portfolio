// === CINEMATIC DARK PORTFOLIO THREE.JS & UX INTERACTION ENGINE ===

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // ==========================================================================
    // 0. SCI-FI HUD AUDIO & LOGS SYSTEM (Web Audio Synthesis)
    // ==========================================================================
    let audioCtx = null;
    
    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }
    
    function playClickSound() {
        try {
            initAudio();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1100, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.04);
            
            gain.gain.setValueAtTime(0.012, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.04);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 0.04);
        } catch (e) {}
    }

    function playHoverSound() {
        try {
            initAudio();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(220, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.1);
            
            gain.gain.setValueAtTime(0.006, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 0.1);
        } catch (e) {}
    }



    // ==========================================================================
    // 1. TWO-LAYER MAGNETIC CUSTOM CURSOR & DYNAMIC GLOW HALO
    // ==========================================================================
    const cursor = document.getElementById('custom-cursor');
    const innerDot = cursor.querySelector('.cursor-inner');
    const outerRing = cursor.querySelector('.cursor-outer');
    
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let innerPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let outerPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    function updateCursor() {
        // Inner dot snaps instantly to mouse position
        innerPos.x = mouse.x;
        innerPos.y = mouse.y;
        innerDot.style.left = `${innerPos.x}px`;
        innerDot.style.top = `${innerPos.y}px`;

        // Outer ring follows with 0.1 magnetic lag interpolation (LERP)
        outerPos.x += (mouse.x - outerPos.x) * 0.12;
        outerPos.y += (mouse.y - outerPos.y) * 0.12;
        outerRing.style.left = `${outerPos.x}px`;
        outerRing.style.top = `${outerPos.y}px`;

        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Dynamic Hover Scaling & Subtle Audio Synthesis
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .pipeline-node, .chip-btn, .social-btn, .project-slide, .capability-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hovering');
            playHoverSound(); // Subtle sci-fi holographic tick sound
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovering');
        });
        el.addEventListener('click', () => {
            playClickSound(); // Soft high frequency click sound
        });
    });

    // ==========================================================================
    // 2. FIXED TOP HEADER SCROLL BLUR STATE
    // ==========================================================================
    const header = document.querySelector('.main-header');
    const scrollContainer = document.querySelector('.scroll-container');

    scrollContainer.addEventListener('scroll', () => {
        if (scrollContainer.scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 3. TYPEWRITER / CYCLING SPECIALIZATIONS (Hero Section)
    // ==========================================================================
    const typewriterText = document.getElementById('typewriter-text');
    const specializations = [
        "Computer Vision Systems.",
        "Generative AI Platforms.",
        "IoT Embedded Systems.",
        "Voice Intelligence Networks."
    ];
    let specIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function typeCycle() {
        const currentSpec = specializations[specIndex];
        
        if (isDeleting) {
            typewriterText.textContent = currentSpec.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typewriterText.textContent = currentSpec.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIndex === currentSpec.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of text
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            specIndex = (specIndex + 1) % specializations.length;
            typingSpeed = 500; // Pause before typing next text
        }

        setTimeout(typeCycle, typingSpeed);
    }
    if (typewriterText) {
        typeCycle();
    }

    // ==========================================================================
    // 4. INTERACTIVE AI DECISION PIPELINE FLOW
    // ==========================================================================
    const pipelineNodes = document.querySelectorAll('.pipeline-node');
    const pipelineLines = document.querySelectorAll('.pipeline-line');
    const pipelineStatus = document.getElementById('pipeline-status');

    const nodeSequence = ['input', 'vision', 'inference', 'decision', 'action'];
    const nodeStatusTexts = {
        'input': 'INGESTING TELEMETRY (CAMERA / SENSORS)',
        'vision': 'PROCESSING COMPUTER VISION LAYER (OPENCV)',
        'inference': 'RUNNING DEEP LEARNING INFERENCE (YOLOV8)',
        'decision': 'EVALUATING ACTION VECTORS (INTELLIGENT LOGIC)',
        'action': 'DISPATCHING REAL-WORLD ACTUATION (OUTPUT)'
    };

    pipelineNodes.forEach(node => {
        node.addEventListener('mouseenter', () => {
            const nodeId = node.getAttribute('data-node');
            const hoverIndex = nodeSequence.indexOf(nodeId);
            
            // Highlight nodes up to and including the hovered one
            pipelineNodes.forEach(n => {
                const nId = n.getAttribute('data-node');
                const nIdx = nodeSequence.indexOf(nId);
                if (nIdx <= hoverIndex) {
                    n.classList.add('active');
                } else {
                    n.classList.remove('active');
                }
            });

            // Highlight connections in between the active nodes
            pipelineLines.forEach((line, index) => {
                if (index < hoverIndex) {
                    line.classList.add('active');
                } else {
                    line.classList.remove('active');
                }
            });

            if (pipelineStatus) {
                pipelineStatus.textContent = nodeStatusTexts[nodeId] || `RESOLVING [${nodeId.toUpperCase()}]`;
                pipelineStatus.classList.add('highlight');
            }
        });

        node.addEventListener('mouseleave', () => {
            pipelineNodes.forEach(n => n.classList.remove('active'));
            pipelineLines.forEach(l => l.classList.remove('active'));
            
            if (pipelineStatus) {
                pipelineStatus.textContent = "STABLE (IDLE)";
                pipelineStatus.classList.remove('highlight');
            }
        });
    });

    // ==========================================================================
    // 5. PROJECTS FILTERING SYSTEM
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-slide');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 350);
                }
            });
        });
    });

    // ==========================================================================
    // 6. SCROLL-TRIGGERED STATS COUNTERS
    // ==========================================================================
    const statsCards = document.querySelectorAll('.stat-card');
    let countersTriggered = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersTriggered) {
                triggerStatsCounters();
                countersTriggered = true;
            }
        });
    }, { threshold: 0.35 });

    statsCards.forEach(card => statsObserver.observe(card));

    function triggerStatsCounters() {
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-val'));
            const suffix = stat.textContent.replace(/[0-9]/g, '');
            let count = 0;
            const duration = 2000;
            const stepTime = Math.max(Math.floor(duration / target), 15);

            const timer = setInterval(() => {
                count++;
                if (count >= target) {
                    stat.textContent = (target < 10 ? `0${target}` : target) + suffix;
                    clearInterval(timer);
                } else {
                    stat.textContent = (count < 10 ? `0${count}` : count) + suffix;
                }
            }, stepTime);
        });
    }

    // ==========================================================================
    // 7. SCROLL-DRAWN TIMELINE CENTER PATHWAY
    // ==========================================================================
    const timelineDrawPath = document.querySelector('.timeline-draw-path');
    const timelineSection = document.getElementById('timeline');

    if (timelineDrawPath && timelineSection && scrollContainer) {
        scrollContainer.addEventListener('scroll', () => {
            const rect = timelineSection.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            
            // Calculate progress based on how far the timeline has entered/exited the viewport
            const totalScrollable = rect.height + viewportHeight;
            const scrolledFromBottom = viewportHeight - rect.top;
            
            const pct = scrolledFromBottom / totalScrollable;
            const easedPct = Math.max(0, Math.min(1, pct));
            
            // SVG Path dashoffset scrubbing (Draws line downward)
            const offset = 1000 - (easedPct * 1000);
            timelineDrawPath.style.strokeDashoffset = offset;
        });
    }

    // ==========================================================================
    // 8. HIGH-PERFORMANCE WEBGL MORPHING BACKGROUND STORY
    // ==========================================================================
    const canvas = document.getElementById('webgl-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09070b, 0.015);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 24;

    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Initial Stardust coordinate positions (Sphere cluster layout)
    for (let i = 0; i < particleCount; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = 8 + Math.random() * 4;

        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);

        // Pure luxurious gold variations (100% warm gold, champagne, and copper accents)
        const colorRand = Math.random();
        if (colorRand < 0.82) {
            colors[i * 3] = 0.94;     // Primary Champagne Gold R (#ebd18c)
            colors[i * 3 + 1] = 0.80; // Champagne Gold G
            colors[i * 3 + 2] = 0.53; // Champagne Gold B
        } else if (colorRand < 0.94) {
            colors[i * 3] = 0.98;     // Ultra Bright Golden Core
            colors[i * 3 + 1] = 0.90;
            colors[i * 3 + 2] = 0.70;
        } else {
            colors[i * 3] = 0.78;     // Rich Amber Copper Highlight
            colors[i * 3 + 1] = 0.58;
            colors[i * 3 + 2] = 0.32;
        }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Material Texture - High Definition Soft Glowing Golden Bloom Radial Texture
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 64;
    pCanvas.height = 64;
    const pCtx = pCanvas.getContext('2d');
    const grad = pCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 254, 245, 1.0)');    // Radiant Pure Light Core
    grad.addColorStop(0.12, 'rgba(244, 218, 148, 0.9)'); // Champagne Gold Luminous Core
    grad.addColorStop(0.35, 'rgba(228, 189, 102, 0.35)'); // Golden Radiant Inner Glow
    grad.addColorStop(0.70, 'rgba(228, 189, 102, 0.12)'); // Cinematic Volumetric Outer Bloom Haze
    grad.addColorStop(1, 'rgba(228, 189, 102, 0.0)');     // Feathered Edge
    pCtx.fillStyle = grad;
    pCtx.fillRect(0, 0, 64, 64);
    const pTexture = new THREE.CanvasTexture(pCanvas);

    const material = new THREE.PointsMaterial({
        size: 0.24,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        map: pTexture
    });

    // Create mainGroup to hold stardust particles and connecting energy lines together
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    const particleSystem = new THREE.Points(geometry, material);
    mainGroup.add(particleSystem);

    // Create morphing connected energy wireframe lines segments
    const lineIndices = [];
    
    // Group 1: Facial Profile & Head Silhouette (indices 0 to 499)
    // Sub-path 1: Face Profile (0 to 119)
    for (let i = 0; i < 119; i++) {
        lineIndices.push(i, i + 1);
    }
    // Sub-path 2: Head contours (120 to 279) - divided into 4 lines of 40 particles each
    for (let line = 0; line < 4; line++) {
        const start = 120 + line * 40;
        for (let i = 0; i < 39; i++) {
            lineIndices.push(start + i, start + i + 1);
        }
    }
    // Sub-path 3: Hair/Filaments (280 to 379) - divided into 5 filaments of 20 particles each
    for (let line = 0; line < 5; line++) {
        const start = 280 + line * 20;
        for (let i = 0; i < 19; i++) {
            lineIndices.push(start + i, start + i + 1);
        }
    }
    // Sub-path 4: Jawline (380 to 499) - divided into 3 lines of 40 particles each
    for (let line = 0; line < 3; line++) {
        const start = 380 + line * 40;
        for (let i = 0; i < 39; i++) {
            lineIndices.push(start + i, start + i + 1);
        }
    }

    // Group 2: Torso & Shoulders (indices 500 to 1099)
    // Sub-path 1: Left & Right Shoulders and Arms (500 to 699) - divided into 2 lines of 100 particles each
    for (let line = 0; line < 2; line++) {
        const start = 500 + line * 100;
        for (let i = 0; i < 99; i++) {
            lineIndices.push(start + i, start + i + 1);
        }
    }
    // Sub-path 2: Torso Meridian Lines (700 to 1099) - divided into 8 lines of 50 particles each
    for (let line = 0; line < 8; line++) {
        const start = 700 + line * 50;
        for (let i = 0; i < 49; i++) {
            lineIndices.push(start + i, start + i + 1);
        }
    }

    // Group 3: Flowing AI Energy Lines / DNA Helices (indices 1100 to 1699)
    // Divided into 4 helical strands of 150 particles each
    for (let line = 0; line < 4; line++) {
        const start = 1100 + line * 150;
        for (let i = 0; i < 149; i++) {
            lineIndices.push(start + i, start + i + 1);
        }
    }

    // Group 4: Atmospheric Stardust (indices 1700 to 1999) - no lines connected!

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', geometry.getAttribute('position'));
    lineGeometry.setIndex(lineIndices);

    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0xd4af6a,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const energyLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    mainGroup.add(energyLines);

    // Dynamic 3D Meshes for sections
    // 1. Polar Depth Grid helper (About Section) - Softer holographic concentric geometry
    const polarGrid = new THREE.Group();
    const ringCount = 5;
    for (let r = 1; r <= ringCount; r++) {
        const radius = (r / ringCount) * 18;
        const ringGeom = new THREE.RingGeometry(radius - 0.05, radius + 0.05, 64);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0xd4af6a,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide
        });
        const ringMesh = new THREE.Mesh(ringGeom, ringMat);
        ringMesh.rotation.x = -Math.PI / 2;
        polarGrid.add(ringMesh);
    }

    // 8 radial perspective lines (rays) extending from center
    const radialGeom = new THREE.BufferGeometry();
    const radialPositions = [];
    const rayCount = 8;
    for (let r = 0; r < rayCount; r++) {
        const theta = (r / rayCount) * Math.PI * 2;
        radialPositions.push(0, 0, 0); // start at center
        radialPositions.push(Math.cos(theta) * 18, 0, Math.sin(theta) * 18); // end at outer radius
    }
    radialGeom.setAttribute('position', new THREE.Float32BufferAttribute(radialPositions, 3));
    const radialMat = new THREE.LineBasicMaterial({
        color: 0xd4af6a,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending
    });
    const radialLines = new THREE.LineSegments(radialGeom, radialMat);
    polarGrid.add(radialLines);

    polarGrid.position.y = -6.5;
    polarGrid.rotation.x = 0.2; // slight tilted perspective
    scene.add(polarGrid);

    // 2. Rotating Geometric Shapes (Skills Section)
    const geomGroup = new THREE.Group();
    const icosa = new THREE.Mesh(
        new THREE.IcosahedronGeometry(4, 1),
        new THREE.MeshBasicMaterial({ color: 0xd4af6a, wireframe: true, transparent: true, opacity: 0 })
    );
    const tetra = new THREE.Mesh(
        new THREE.TetrahedronGeometry(3, 1),
        new THREE.MeshBasicMaterial({ color: 0xe8c97a, wireframe: true, transparent: true, opacity: 0 })
    );
    icosa.position.x = -6;
    tetra.position.x = 6;
    geomGroup.add(icosa);
    geomGroup.add(tetra);
    scene.add(geomGroup);

    // Define 6 target coordinate states for morphological stardust scrub
    const spacing = 1.4;
    const gridSize = 45;
    
    function calculateMorphTarget(stateNum) {
        const targets = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount; i++) {
            let x, y, z;
            switch (stateNum) {
                case 0: { // HERO: Elegant Holographic AI Human Torso & Head Silhouette
                    if (i < 500) { // GROUP 1: Facial Profile and Head Silhouette (0 to 499)
                        if (i < 120) { // Sub-path 1: Face Profile (0 to 119)
                            const t = i / 119;
                            y = 3.0 + t * 3.0; // from chin (3.0) to top of head (6.0)
                            
                            // High-precision facial geometry profile curve
                            let faceZ = 0;
                            if (y > 5.2) { // Forehead dome
                                const pt = (y - 5.2) / 0.8;
                                faceZ = 1.15 * Math.cos(pt * Math.PI * 0.5);
                            } else if (y > 4.7) { // Brow and eye bridge indent
                                const pt = (y - 4.7) / 0.5;
                                faceZ = 0.75 + 0.4 * Math.sin(pt * Math.PI);
                            } else if (y > 4.15) { // Nose tip and base
                                const pt = (y - 4.15) / 0.55;
                                if (pt < 0.35) {
                                    faceZ = 0.75 + (pt / 0.35) * 1.05; // nose bridge rising to tip
                                } else {
                                    faceZ = 1.8 - ((pt - 0.35) / 0.65) * 1.05; // slopes down to eye bridge
                                }
                            } else if (y > 3.6) { // Lips and mouth
                                const pt = (y - 3.6) / 0.55;
                                faceZ = 0.75 + 0.32 * Math.sin(pt * Math.PI * 2.0);
                                if (pt > 0.4 && pt < 0.6) faceZ -= 0.18; // mouth slit
                            } else { // Chin protrusion
                                const pt = (y - 3.0) / 0.6;
                                faceZ = 0.2 + Math.sin(pt * Math.PI * 0.8) * 0.7;
                            }
                            
                            x = 0;
                            z = faceZ;
                        } else if (i < 280) { // Sub-path 2: Head contours (120 to 279)
                            // 4 vertical curves of 40 particles each
                            const lineIdx = Math.floor((i - 120) / 40);
                            const ptIdx = (i - 120) % 40;
                            const t = ptIdx / 39;
                            
                            y = 2.0 + t * 4.0; // neck (2.0) to top of head (6.0)
                            const headR = Math.sqrt(Math.max(0, 1 - Math.pow((y - 4.5) / 1.7, 2))) * 1.45;
                            const angles = [Math.PI * 0.15, Math.PI * 0.35, Math.PI * 0.5, Math.PI * 0.75];
                            const theta = angles[lineIdx];
                            
                            x = headR * Math.cos(theta);
                            z = headR * Math.sin(theta);
                        } else if (i < 380) { // Sub-path 3: Hair/Filaments (280 to 379)
                            // 5 filaments of 20 particles each flowing backwards
                            const lineIdx = Math.floor((i - 280) / 20);
                            const ptIdx = (i - 280) % 20;
                            const t = ptIdx / 19;
                            
                            y = 1.8 + t * 4.4; // back of neck to crown
                            const headR = Math.sqrt(Math.max(0, 1 - Math.pow((y - 4.2) / 1.8, 2))) * 1.5;
                            const theta = -Math.PI * 0.45 - lineIdx * 0.15 - t * 0.3; // sweeps backward
                            
                            x = headR * Math.cos(theta);
                            z = headR * Math.sin(theta);
                        } else { // Sub-path 4: Jawline (380 to 499)
                            // 3 lines of 40 particles each
                            const lineIdx = Math.floor((i - 380) / 40);
                            const ptIdx = (i - 380) % 40;
                            const t = ptIdx / 39;
                            
                            y = 2.0 + t * 1.5; // neck up to chin/jaw
                            const jawR = 0.52 + t * 0.8;
                            const angles = [Math.PI * 0.2, Math.PI * 0.4, Math.PI * 0.6];
                            const theta = angles[lineIdx] + (1 - t) * 0.3;
                            
                            x = jawR * Math.cos(theta);
                            z = jawR * Math.sin(theta) * 0.8;
                        }
                    } else if (i < 1100) { // GROUP 2: Torso and Shoulders Contours (500 to 1099)
                        if (i < 700) { // Sub-path 1: Left & Right Shoulders and Arms (500 to 699)
                            const side = (i < 600) ? -1 : 1;
                            const ptIdx = (i < 600) ? (i - 500) : (i - 600);
                            const t = ptIdx / 99;
                            
                            if (t < 0.45) { // collarbone sweep (center chest to shoulder tip)
                                const collarT = t / 0.45;
                                x = side * (collarT * 4.2);
                                y = 0.5 + collarT * 0.5;
                                z = 0.75 - collarT * 0.8;
                            } else { // arm descent (shoulder tip downward)
                                const armT = (t - 0.45) / 0.55;
                                x = side * (4.2 + armT * 0.9);
                                y = 1.0 - armT * 5.5;
                                z = -0.05 - armT * 0.4;
                            }
                        } else { // Sub-path 2: Torso Vertical Meridian Lines (700 to 1099)
                            // 8 lines of 50 particles each
                            const lineIdx = Math.floor((i - 700) / 50);
                            const ptIdx = (i - 700) % 50;
                            const t = ptIdx / 49;
                            
                            y = -4.5 + t * 6.5; // -4.5 to 2.0
                            let r = 0.95 + Math.sin(t * Math.PI * 0.8) * 1.55;
                            if (t > 0.8) {
                                r += (t - 0.8) * 2.4; // shoulder flare
                            }
                            
                            const theta = (lineIdx / 8) * Math.PI * 2;
                            x = r * Math.cos(theta);
                            z = r * 0.52 * Math.sin(theta);
                        }
                    } else if (i < 1700) { // GROUP 3: Flowing AI Energy Lines / DNA Helices (1100 to 1699)
                        // 4 helical strands of 150 particles each
                        const strandIdx = Math.floor((i - 1100) / 150);
                        const ptIdx = (i - 1100) % 150;
                        const t = ptIdx / 149;
                        
                        y = -4.8 + t * 10.6; // waist to above head
                        
                        let r = 1.35;
                        if (y < 2.0) { // Torso height
                            const torsoT = (y + 4.8) / 6.8;
                            r = 1.0 + Math.sin(torsoT * Math.PI * 0.8) * 1.6 + 0.35;
                            if (torsoT > 0.8) r += (torsoT - 0.8) * 2.4;
                        } else { // Head/neck height
                            const headT = Math.max(0, Math.min(1, (y - 2.0) / 3.8));
                            r = 0.55 + headT * 0.9 + 0.45;
                        }
                        
                        const angle = y * 1.45 + (strandIdx * Math.PI * 0.5);
                        x = r * Math.cos(angle);
                        z = r * Math.sin(angle);
                    } else { // GROUP 4: Atmospheric Stardust Wave Trails (1700 to 1999)
                        const trailIdx = Math.floor((i - 1700) / 100);
                        const ptIdx = (i - 1700) % 100;
                        const t = ptIdx / 99;
                        
                        // Sweeping horizontal lines from left (-14) to right (14)
                        x = -14.0 + t * 28.0;
                        
                        // Waving trails at different heights and depths
                        if (trailIdx === 0) {
                            y = 3.5 + Math.sin(t * Math.PI * 2.0) * 1.5;
                            z = -3.5;
                        } else if (trailIdx === 1) {
                            y = -1.5 + Math.cos(t * Math.PI * 2.0) * 1.2;
                            z = -1.8;
                        } else {
                            y = -5.5 + Math.sin(t * Math.PI * 2.5) * 1.8;
                            z = -5.0;
                        }
                    }
                    break;
                }
                    
                case 1: { // ABOUT: Holographic double-hemisphere cerebral brain
                    const isLeft = (i < 1000);
                    const sideSign = isLeft ? -1 : 1;
                    const indexInHem = isLeft ? i : (i - 1000);
                    
                    // Trace 10 cerebral pathways of 100 particles each
                    const pathIdx = Math.floor(indexInHem / 100);
                    const ptIdx = indexInHem % 100;
                    const t = ptIdx / 99;
                    
                    // Winding spherical spiral over a hemisphere
                    const radius = 3.8 + Math.sin(ptIdx * 0.28) * 0.45;
                    const phi = (pathIdx / 9) * Math.PI; // latitude from pole to pole
                    const theta = t * Math.PI * 1.1 + (pathIdx * 0.2); // winding longitude
                    
                    x = sideSign * 1.1 + radius * Math.sin(phi) * Math.cos(theta) * 0.82;
                    y = radius * Math.sin(phi) * Math.sin(theta);
                    z = radius * Math.cos(phi) * 0.82;
                    
                    // Add beautiful cerebral fold wrinkles
                    x += Math.sin(y * 1.5) * 0.22;
                    z += Math.cos(x * 1.5) * 0.22;
                    break;
                }
                    
                case 2: { // PROJECTS: Inference processor chip with circuitry motherboard
                    if (i < 800) { // Central grid processor board (800 particles)
                        const rowIdx = Math.floor(i / 40);
                        const colIdx = i % 40;
                        x = -8.0 + (colIdx / 39) * 16.0;
                        y = -8.0 + (rowIdx / 19) * 16.0;
                        z = (Math.sin(x * 0.4) * Math.cos(y * 0.4)) * 0.5; // curved surface
                    } else if (i < 2000) { // Orthogonal data pathways stretching out
                        const pathIdx = Math.floor((i - 800) / 100);
                        const ptIdx = (i - 800) % 100;
                        const t = ptIdx / 99;
                        
                        const angles = [0, Math.PI/4, Math.PI/2, 3*Math.PI/4, Math.PI, 5*Math.PI/4, 3*Math.PI/2, 7*Math.PI/4, 
                                        Math.PI/6, 5*Math.PI/6, 7*Math.PI/6, 11*Math.PI/6];
                        const theta = angles[pathIdx % 12];
                        
                        const startRadius = 8.0;
                        const length = 12.0;
                        const radius = startRadius + t * length;
                        
                        x = Math.cos(theta) * radius;
                        y = Math.sin(theta) * radius;
                        z = -0.5 + Math.sin(ptIdx * 0.2) * 0.1;
                    }
                    break;
                }
                    
                case 3: { // CAPABILITIES: Rotating 3D Hypercube Outline (Tesseract)
                    const tCorners = [
                        // Outer cube
                        [-5.5,-5.5,-5.5], [5.5,-5.5,-5.5], [5.5,5.5,-5.5], [-5.5,5.5,-5.5],
                        [-5.5,-5.5,5.5],  [5.5,-5.5,5.5],  [5.5,5.5,5.5],  [-5.5,5.5,5.5],
                        // Inner cube
                        [-2.8,-2.8,-2.8], [2.8,-2.8,-2.8], [2.8,2.8,-2.8], [-2.8,2.8,-2.8],
                        [-2.8,-2.8,2.8],  [2.8,-2.8,2.8],  [2.8,2.8,2.8],  [-2.8,2.8,2.8]
                    ];
                    
                    const tEdges = [
                        [0, 1], [1, 2], [2, 3], [3, 0],
                        [4, 5], [5, 6], [6, 7], [7, 4],
                        [0, 4], [1, 5], [2, 6], [3, 7],
                        [8, 9], [9, 10], [10, 11], [11, 8],
                        [12, 13], [13, 14], [14, 15], [15, 12],
                        [8, 12], [9, 13], [10, 14], [11, 15],
                        [0, 8], [1, 9], [2, 10], [3, 11],
                        [4, 12], [5, 13], [6, 14], [7, 15]
                    ];
                    
                    if (i < 1600) {
                        const edgeIdx = Math.floor(i / 50);
                        const ptIdx = i % 50;
                        const t = ptIdx / 49;
                        
                        const edge = tEdges[edgeIdx % 32];
                        const cA = tCorners[edge[0]];
                        const cB = tCorners[edge[1]];
                        
                        x = cA[0] * (1 - t) + cB[0] * t;
                        y = cA[1] * (1 - t) + cB[1] * t;
                        z = cA[2] * (1 - t) + cB[2] * t;
                    } else { // Ambient orbit stardust around hypercube
                        const seed = Math.sin(i) * 5000;
                        const rTheta = (seed - Math.floor(seed)) * Math.PI * 2;
                        const rRadius = 4.0 + (seed * 3.12 % 1) * 4.0;
                        x = Math.cos(rTheta) * rRadius;
                        y = ((seed * 7.54 % 1) - 0.5) * 10;
                        z = Math.sin(rTheta) * rRadius;
                    }
                    break;
                }
                    
                case 4: { // TIMELINE: Constellation timeline node pathway
                    if (i < 800) { // Vertical timeline spine (800 particles)
                        const t = i / 799;
                        x = Math.sin(i * 0.15) * 0.15;
                        y = -13.0 + t * 26.0; // height from -13.0 to 13.0
                        z = Math.cos(i * 0.15) * 0.15;
                    } else { // Horizontal extending branches pointing to cards (1200 particles)
                        const branchIdx = Math.floor((i - 800) / 100);
                        const ptIdx = (i - 800) % 100;
                        const t = ptIdx / 99;
                        
                        const isLeft = (branchIdx % 2 === 0);
                        const side = isLeft ? -1 : 1;
                        const branchHeight = -10.0 + (branchIdx * 1.8);
                        
                        x = side * (t * 11.5);
                        y = branchHeight + Math.sin(ptIdx * 0.2) * 0.08;
                        z = Math.cos(ptIdx * 0.2) * 0.08;
                    }
                    break;
                }
                    
                case 5: { // CONTACT: Saturn orbital rings & spherical center
                    if (i < 800) { // Core convergent sphere (800 particles)
                        const t = i / 799;
                        const phi = Math.acos(-1 + 2 * t);
                        const theta = Math.sqrt(800 * Math.PI) * phi;
                        const radius = 2.4 * Math.sin(t * Math.PI * 0.5);
                        
                        x = radius * Math.sin(phi) * Math.cos(theta);
                        y = radius * Math.sin(phi) * Math.sin(theta);
                        z = radius * Math.cos(phi);
                    } else { // Concentric rings (1200 particles)
                        const ringIdx = Math.floor((i - 800) / 300);
                        const ptIdx = (i - 800) % 300;
                        const theta = (ptIdx / 299) * Math.PI * 2;
                        
                        const radius = 5.2 + ringIdx * 2.2;
                        x = Math.cos(theta) * radius;
                        y = Math.sin(theta) * radius * 0.45;
                        z = Math.sin(theta) * radius * 0.45;
                    }
                    break;
                }
            }
            targets[i * 3] = x;
            targets[i * 3 + 1] = y;
            targets[i * 3 + 2] = z;
        }
        return targets;
    }

    const morphTargets = [
        calculateMorphTarget(0),
        calculateMorphTarget(1),
        calculateMorphTarget(2),
        calculateMorphTarget(3),
        calculateMorphTarget(4),
        calculateMorphTarget(5)
    ];

    let targetZ = 24;
    let targetXRot = 0;
    let targetYRot = 0;
    
    // Real-time mouse gravity pull coordinates
    let mouse3D = new THREE.Vector3();
    
    window.addEventListener('mousemove', (e) => {
        // Map viewport coords to normalized 3D space (-1 to +1)
        mouse3D.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse3D.y = -(e.clientY / window.innerHeight) * 2 + 1;
        mouse3D.z = 0.5; // Project depth
    });

    // Scrolling speed tracking for vertical stardust speed warp
    let scrollVelocity = 0;
    let currentVelocity = 0;
    let lastScrollTop = 0;
    
    scrollContainer.addEventListener('scroll', () => {
        const scrollTop = scrollContainer.scrollTop;
        scrollVelocity = Math.abs(scrollTop - lastScrollTop);
        lastScrollTop = scrollTop;
    });

    // Hover interactive tracking for projects section WebGL reaction
    let activeProjectHover = null;
    const hoverCards = document.querySelectorAll('.project-slide');
    
    hoverCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            if (index === 0) activeProjectHover = 'aura';
            else if (index === 1) activeProjectHover = 'hawker';
            else if (index === 2) activeProjectHover = 'hand';
            else if (index === 3) activeProjectHover = 'lock';
        });
        card.addEventListener('mouseleave', () => {
            activeProjectHover = null;
        });
    });

    let time = 0;
    let morphIndex = 0;
    let blendProgress = 0;

    // Real-time scroll mapping observer
    scrollContainer.addEventListener('scroll', () => {
        const scrollTop = scrollContainer.scrollTop;
        const maxScroll = scrollContainer.scrollHeight - scrollContainer.clientHeight;
        if (maxScroll <= 0) return;
        const progress = scrollTop / maxScroll; // range from 0.0 to 1.0

        // Maps 0-1 progress continuously across all 6 sections (morph states 0 to 5)
        const totalStates = 6;
        const stateRaw = progress * (totalStates - 1);
        morphIndex = Math.floor(stateRaw);
        blendProgress = stateRaw - morphIndex;

        // Smoothly adjust Atmosphere / Fog Color based on sections to keep it consistently warm and cinematic
        if (morphIndex === 4) {
            // Warm charcoal-gold haze for Timeline
            scene.fog.color.setHex(0x0e0a0d);
            renderer.setClearColor(0x0e0a0d, 0.0);
        } else if (morphIndex === 0) {
            // Radiant warm gold-charcoal haze for Hero section
            scene.fog.color.setHex(0x130f16);
            renderer.setClearColor(0x130f16, 0.0);
        } else {
            // Warm Velvet Midnight Charcoal
            scene.fog.color.setHex(0x09070b);
            renderer.setClearColor(0x09070b, 0.0);
        }

        // Layout Balancing: Shift both stardust and lines together (via mainGroup) to the right next to Hero text
        let targetX = 0;
        if (morphIndex === 0) {
            targetX = (1 - blendProgress) * 4.6; // broad right-alignment
        }
        mainGroup.position.x += (targetX - mainGroup.position.x) * 0.08;

        // Smoothly adjust wireframe lines opacity based on section
        let targetLineOpacity = 0.25;
        if (morphIndex === 0) { // Hero
            targetLineOpacity = 0.28 * (1 - blendProgress) + 0.15 * blendProgress;
        } else if (morphIndex === 1) { // About
            targetLineOpacity = 0.15 * (1 - blendProgress) + 0.20 * blendProgress;
        } else if (morphIndex === 2) { // Projects
            targetLineOpacity = 0.20 * (1 - blendProgress) + 0.35 * blendProgress;
        } else if (morphIndex === 3) { // Capabilities
            targetLineOpacity = 0.35 * (1 - blendProgress) + 0.20 * blendProgress;
        } else if (morphIndex === 4) { // Timeline
            targetLineOpacity = 0.20 * (1 - blendProgress) + 0.30 * blendProgress;
        } else { // Contact
            targetLineOpacity = 0.30;
        }
        lineMaterial.opacity = targetLineOpacity;

        // Fade in Mesh overlays depending on scroll position
        // About Section: Polar Grid (State 1) - Dampened to extremely subtle 6% max opacity
        let gridOpacity = 0;
        if (morphIndex === 0) {
            gridOpacity = blendProgress * 0.06;
        } else if (morphIndex === 1) {
            gridOpacity = (1 - blendProgress) * 0.06;
        }
        
        polarGrid.children.forEach(child => {
            if (child.material) {
                child.material.opacity = gridOpacity;
            }
        });

        // Skills Section: Geometric Shapes (State 3)
        if (morphIndex === 2) {
            icosa.material.opacity = blendProgress * 0.5;
            tetra.material.opacity = blendProgress * 0.5;
        } else if (morphIndex === 3) {
            icosa.material.opacity = (1 - blendProgress) * 0.5;
            tetra.material.opacity = (1 - blendProgress) * 0.5;
        } else {
            icosa.material.opacity = 0;
            tetra.material.opacity = 0;
        }
    });

    function animate() {
        requestAnimationFrame(animate);
        time += 0.025;

        // Continuous stardust position coordinates morphing
        const posArray = geometry.attributes.position.array;
        const targetA = morphTargets[morphIndex];
        const targetB = morphTargets[Math.min(morphIndex + 1, 5)];
        const blend = blendProgress;

        // Cinematic scrolling velocity LERP & Y-stretching
        currentVelocity += (scrollVelocity - currentVelocity) * 0.05;
        scrollVelocity *= 0.95; // decay scroll rate
        const warpFactor = 1.0 + Math.min(currentVelocity * 0.05, 1.8);

        // Dynamic stardust particle sizing per section to maintain consistent richness
        let baseSize = 0.28;
        if (morphIndex === 0) {
            baseSize = 0.38 + Math.sin(time * 2) * 0.06; // Radiant, breathing Hero silhouette
        } else if (morphIndex === 2) {
            baseSize = 0.36 + Math.sin(time * 4) * 0.05; // Powerful, energetic Projects chip
        } else if (morphIndex === 5) {
            baseSize = 0.34 + Math.sin(time * 3) * 0.04; // Core Saturn sphere & rings
        } else if (morphIndex === 3) {
            baseSize = 0.32; // Crisp rotating hypercube tesseract
        } else if (morphIndex === 1 || morphIndex === 4) {
            baseSize = 0.30; // Detailed Brain / Timeline constellation
        }
        
        if (activeProjectHover !== null) {
            material.size = baseSize + Math.sin(time * 6) * 0.04;
        } else {
            material.size = baseSize;
        }

        // Convert normalized 3D mouse coordinates to camera viewport coordinates
        const mouseWorld = mouse3D.clone().unproject(camera);
        const mouseDir = mouseWorld.sub(camera.position).normalize();
        const dist = -camera.position.z / mouseDir.z;
        const mousePos = camera.position.clone().add(mouseDir.multiplyScalar(dist));

        for (let i = 0; i < particleCount; i++) {
            const idx = i * 3;
            // Morph interpolation target
            const targetX = targetA[idx] * (1 - blend) + targetB[idx] * blend;
            const targetY = targetA[idx + 1] * (1 - blend) + targetB[idx + 1] * blend;
            const targetZ = targetA[idx + 2] * (1 - blend) + targetB[idx + 2] * blend;

            // Travel toward the morph coordinates
            posArray[idx] += (targetX - posArray[idx]) * 0.08;
            
            // Apply vertical scrolling stardust stretch/warp factor
            let deltaY = (targetY - posArray[idx + 1]) * 0.08;
            posArray[idx + 1] += deltaY * warpFactor;
            
            posArray[idx + 2] += (targetZ - posArray[idx + 2]) * 0.08;

            // --- CINEMATIC PROJECT HOVER PARTICLES DEPLOYMENT PROTOCOLS ---
            if (activeProjectHover === 'aura') {
                // Audio frequencies ripples
                posArray[idx + 1] += Math.sin(posArray[idx] * 0.6 + time * 3.5) * 0.06;
            } else if (activeProjectHover === 'hawker') {
                // Object CV scanline snaps
                const snapY = Math.round(posArray[idx + 1] / 3) * 3;
                posArray[idx + 1] += (snapY - posArray[idx + 1]) * 0.15;
                posArray[idx] += Math.sin(time * 5 + posArray[idx + 1]) * 0.05;
            } else if (activeProjectHover === 'hand') {
                // Biomechanical coiling spirals
                const angle = time * 2.5 + posArray[idx + 1] * 0.12;
                const targetSpiralX = Math.cos(angle) * 7.5;
                const targetSpiralZ = Math.sin(angle) * 7.5;
                posArray[idx] += (targetSpiralX - posArray[idx]) * 0.08;
                posArray[idx + 2] += (targetSpiralZ - posArray[idx + 2]) * 0.08;
            } else if (activeProjectHover === 'lock') {
                // PCB alarm telemetry push pulses
                const dx = posArray[idx];
                const dy = posArray[idx + 1];
                const dz = posArray[idx + 2];
                const dist = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1;
                posArray[idx] += (dx / dist) * 0.18;
                posArray[idx + 1] += (dy / dist) * 0.18;
                posArray[idx + 2] += (dz / dist) * 0.18;
            } else {
                // Default section-specific movements to keep every section coordinated, alive, and immersive
                if (morphIndex === 0) { // HERO: Silhouette, helices, and background waving currents
                    if (i >= 1100 && i < 1700) { // GROUP 3: Helical energy lines flow upward and spin!
                        const strandIdx = Math.floor((i - 1100) / 150);
                        const currY = posArray[idx + 1];
                        const angle = currY * 1.45 + (strandIdx * Math.PI * 0.5) + time * 1.5;
                        
                        let r = 1.35;
                        if (currY < 2.0) {
                            const torsoT = (currY + 4.8) / 6.8;
                            r = 1.0 + Math.sin(torsoT * Math.PI * 0.8) * 1.6 + 0.35;
                            if (torsoT > 0.8) r += (torsoT - 0.8) * 2.4;
                        } else {
                            const headT = Math.max(0, Math.min(1, (currY - 2.0) / 3.8));
                            r = 0.55 + headT * 0.9 + 0.45;
                        }
                        
                        const targetXAnim = r * Math.cos(angle);
                        const targetZAnim = r * Math.sin(angle);
                        
                        posArray[idx] += (targetXAnim - posArray[idx]) * 0.15;
                        posArray[idx + 2] += (targetZAnim - posArray[idx + 2]) * 0.15;
                        posArray[idx + 1] += Math.sin(time * 0.8 + i) * 0.005;
                    } else if (i < 1100) { // GROUP 1 & 2: Human Torso & Head Silhouette
                        posArray[idx + 1] += Math.sin(posArray[idx] * 0.25 + time * 0.9) * 0.015;
                        posArray[idx] += Math.cos(posArray[idx + 1] * 0.25 + time * 0.9) * 0.015;
                    } else { // GROUP 4: Atmospheric Stardust Wave Trails horizontal flowing drift
                        const trailIdx = Math.floor((i - 1700) / 100);
                        const ptIdx = (i - 1700) % 100;
                        const t = ptIdx / 99;
                        
                        const speedOffset = time * 0.15;
                        const animatedT = (t + speedOffset) % 1.0;
                        const animX = -14.0 + animatedT * 28.0;
                        
                        let animY;
                        if (trailIdx === 0) {
                            animY = 3.5 + Math.sin(animatedT * Math.PI * 2.0 + time * 0.5) * 1.5;
                        } else if (trailIdx === 1) {
                            animY = -1.5 + Math.cos(animatedT * Math.PI * 2.0 + time * 0.5) * 1.2;
                        } else {
                            animY = -5.5 + Math.sin(animatedT * Math.PI * 2.5 + time * 0.5) * 1.8;
                        }
                        
                        posArray[idx] += (animX - posArray[idx]) * 0.08;
                        posArray[idx + 1] += (animY - posArray[idx + 1]) * 0.08;
                    }
                } else if (morphIndex === 1) { // ABOUT: Brain hemisphere breathing waves
                    posArray[idx] += Math.sin(posArray[idx + 1] * 0.35 + time * 0.8) * 0.012;
                    posArray[idx + 2] += Math.cos(posArray[idx] * 0.35 + time * 0.8) * 0.012;
                } else if (morphIndex === 2) { // PROJECTS: Processor signal flow & grid power waves
                    if (i >= 800) { // Circuit buslines flowing outwards continuously
                        const pathIdx = Math.floor((i - 800) / 100);
                        const ptIdx = (i - 800) % 100;
                        const speedOffset = time * 0.18;
                        const animatedT = ((ptIdx / 99) + speedOffset) % 1.0;
                        const radius = 8.0 + animatedT * 12.0;
                        
                        const angles = [0, Math.PI/4, Math.PI/2, 3*Math.PI/4, Math.PI, 5*Math.PI/4, 3*Math.PI/2, 7*Math.PI/4, 
                                        Math.PI/6, 5*Math.PI/6, 7*Math.PI/6, 11*Math.PI/6];
                        const theta = angles[pathIdx % 12];
                        const targetXFlow = Math.cos(theta) * radius;
                        const targetYFlow = Math.sin(theta) * radius;
                        
                        posArray[idx] += (targetXFlow - posArray[idx]) * 0.12;
                        posArray[idx + 1] += (targetYFlow - posArray[idx + 1]) * 0.12;
                    } else { // Central grid breathing pulses
                        posArray[idx + 2] += Math.sin(posArray[idx] * 0.45 + time * 1.5) * 0.015;
                    }
                } else if (morphIndex === 3) { // CAPABILITIES: Rotating Tesseract elegant pulsing warp
                    posArray[idx] += Math.sin(time * 0.8 + i) * 0.01;
                    posArray[idx + 1] += Math.cos(time * 0.8 + i) * 0.01;
                } else if (morphIndex === 4) { // TIMELINE: Constellation achievement soft wavy drift
                    posArray[idx + 1] += Math.sin(time * 0.6 + posArray[idx] * 0.12) * 0.012;
                    posArray[idx] += Math.cos(time * 0.6 + posArray[idx + 1] * 0.12) * 0.012;
                } else if (morphIndex === 5) { // CONTACT: Concentric Saturn Rings 3D orbital spin & Core pulse
                    if (i >= 800) { // Concentric rings orbital spin
                        const ringIdx = Math.floor((i - 800) / 300);
                        const ptIdx = (i - 800) % 300;
                        const orbitalSpeed = 0.42 / (ringIdx + 1); // inner rings spin faster
                        const theta = (ptIdx / 299) * Math.PI * 2 + time * orbitalSpeed;
                        const radius = 5.2 + ringIdx * 2.2;
                        
                        const targetXOrb = Math.cos(theta) * radius;
                        const targetYOrb = Math.sin(theta) * radius * 0.45;
                        const targetZOrb = Math.sin(theta) * radius * 0.45;
                        
                        posArray[idx] += (targetXOrb - posArray[idx]) * 0.12;
                        posArray[idx + 1] += (targetYOrb - posArray[idx + 1]) * 0.12;
                        posArray[idx + 2] += (targetZOrb - posArray[idx + 2]) * 0.12;
                    } else { // Core sphere breathing pulse
                        posArray[idx] += Math.sin(time * 1.2 + i) * 0.008;
                        posArray[idx + 1] += Math.cos(time * 1.2 + i) * 0.008;
                    }
                }
            }

            // --- HERO SECTION MOUSE GRAVITY PULL & RIPPLE ---
            if (morphIndex === 0) {
                const px = posArray[idx];
                const py = posArray[idx + 1];
                const pz = posArray[idx + 2];

                const dx = mousePos.x - px;
                const dy = mousePos.y - py;
                const dz = mousePos.z - pz;
                const d = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (d < 5.0) {
                    const pullFactor = (5.0 - d) * 0.04;
                    posArray[idx] += dx * pullFactor;
                    posArray[idx + 1] += dy * pullFactor;
                }
            }
        }
        geometry.attributes.position.needsUpdate = true;

        // Apply smooth slow rotations to both particles and wireframe lines together
        mainGroup.rotation.y = time * 0.08;
        
        // About Section Polar Grid Helper slow spin
        polarGrid.rotation.y = time * 0.02;

        // Skills Geometric Shapes rotation
        if (icosa.material.opacity > 0) {
            icosa.rotation.y += 0.01;
            icosa.rotation.x += 0.005;
            tetra.rotation.y += 0.015;
            tetra.rotation.z += 0.008;
        }

        // Camera responsive parallax drift based on mouse coordinates
        camera.position.x += (mousePos.x * 0.25 - camera.position.x) * 0.04;
        camera.position.y += (mousePos.y * 0.25 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // ==========================================================================
    // 9. DYNAMIC SECTION OBSERVER FOR DIAMOND INDICATORS
    // ==========================================================================
    const scenes = document.querySelectorAll('.scroll-section');
    const navItems = document.querySelectorAll('#diamond-nav li');

    const sceneObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeScene = entry.target.getAttribute('data-scene');
                
                navItems.forEach(item => {
                    if (item.getAttribute('data-scene') === activeScene) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }
        });
    }, { threshold: 0.35 });

    scenes.forEach(scene => sceneObserver.observe(scene));

    // ==========================================================================
    // 10. FORM TRANSMISSION INTERFACE (EmailJS Integration)
    // ==========================================================================
    const form = document.getElementById('portfolio-contact-form');
    const feedback = document.getElementById('form-feedback');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('.form-submit');
            const submitText = submitBtn.querySelector('span');
            
            submitText.textContent = "TRANSMITTING...";
            submitBtn.style.pointerEvents = "none";
            submitBtn.style.opacity = "0.7";
            
            emailjs.sendForm('portfolio_messages', 'template_3dtewkk', form)
                .then(() => {
                    feedback.classList.remove('hide', 'error');
                    feedback.classList.add('success');
                    feedback.innerHTML = `<strong>Message transmitted successfully.</strong>`;
                    form.reset();
                })
                .catch((error) => {
                    console.error("EmailJS Error:", error);
                    feedback.classList.remove('hide', 'success');
                    feedback.classList.add('error');
                    feedback.innerHTML = `<strong>Transmission failed.</strong>`;
                })
                .finally(() => {
                    submitText.textContent = "SEND MESSAGE →";
                    submitBtn.style.pointerEvents = "auto";
                    submitBtn.style.opacity = "1";
                });
        });
    }
});
