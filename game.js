class Minecraft2Game {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.world = new Map();
        this.selectedBlock = 'grass';
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.player = {
            position: new THREE.Vector3(0, 20, 0),
            velocity: new THREE.Vector3(),
            onGround: false
        };
        this.keys = {};
        this.blockTypes = {
            grass: { color: 0x7cb342, texture: '🌱' },
            stone: { color: 0x757575, texture: '🪨' },
            wood: { color: 0x8d6e63, texture: '🪵' },
            sand: { color: 0xf4d03f, texture: '🏖️' },
            water: { color: 0x3498db, texture: '💧' }
        };
        
        this.init();
    }

    init() {
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupControls();
        this.setupLights();
        this.setupEventListeners();
        this.generateWorld();
        this.animate();
        this.hideLoadingScreen();
    }

    setupScene() {
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x87ceeb, 50, 200);
        this.scene.background = new THREE.Color(0x87ceeb);
    }

    setupCamera() {
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.copy(this.player.position);
    }

    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.getElementById('game-container').appendChild(this.renderer.domElement);
    }

    setupControls() {
        this.controls = new THREE.PointerLockControls(this.camera, document.body);
        
        document.addEventListener('click', () => {
            this.controls.lock();
        });

        this.controls.addEventListener('lock', () => {
            document.getElementById('ui-overlay').style.pointerEvents = 'none';
        });

        this.controls.addEventListener('unlock', () => {
            document.getElementById('ui-overlay').style.pointerEvents = 'auto';
        });
    }

    setupLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(50, 100, 50);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 500;
        directionalLight.shadow.camera.left = -100;
        directionalLight.shadow.camera.right = 100;
        directionalLight.shadow.camera.top = 100;
        directionalLight.shadow.camera.bottom = -100;
        this.scene.add(directionalLight);
    }

    setupEventListeners() {
        // Keyboard events
        document.addEventListener('keydown', (event) => {
            this.keys[event.code] = true;
            
            // Block selection
            if (event.code >= 'Digit1' && event.code <= 'Digit5') {
                const blockIndex = parseInt(event.code.slice(-1)) - 1;
                const blockTypes = Object.keys(this.blockTypes);
                if (blockIndex < blockTypes.length) {
                    this.selectBlock(blockTypes[blockIndex]);
                }
            }
        });

        document.addEventListener('keyup', (event) => {
            this.keys[event.code] = false;
        });

        // Mouse events
        document.addEventListener('mousedown', (event) => {
            if (this.controls.isLocked) {
                this.handleMouseClick(event);
            }
        });

        // Block selector clicks
        document.querySelectorAll('.block-option').forEach(option => {
            option.addEventListener('click', () => {
                const blockType = option.dataset.block;
                this.selectBlock(blockType);
            });
        });

        // Window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    selectBlock(blockType) {
        this.selectedBlock = blockType;
        document.querySelectorAll('.block-option').forEach(option => {
            option.classList.remove('active');
        });
        document.querySelector(`[data-block="${blockType}"]`).classList.add('active');
    }

    generateWorld() {
        const worldSize = 50;
        const height = 20;
        
        // Generate terrain using Perlin-like noise
        for (let x = -worldSize; x < worldSize; x++) {
            for (let z = -worldSize; z < worldSize; z++) {
                const heightValue = Math.floor(
                    (Math.sin(x * 0.1) + Math.cos(z * 0.1)) * 5 + 
                    Math.sin(x * 0.05) * Math.cos(z * 0.05) * 10 + 
                    height / 2
                );
                
                for (let y = 0; y <= heightValue; y++) {
                    let blockType = 'stone';
                    if (y === heightValue) {
                        blockType = 'grass';
                    } else if (y < heightValue - 3) {
                        blockType = 'stone';
                    }
                    
                    this.addBlock(x, y, z, blockType);
                }
            }
        }
    }

    addBlock(x, y, z, blockType = 'grass') {
        const key = `${x},${y},${z}`;
        if (this.world.has(key)) return;

        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshLambertMaterial({ 
            color: this.blockTypes[blockType].color 
        });
        
        const block = new THREE.Mesh(geometry, material);
        block.position.set(x, y, z);
        block.castShadow = true;
        block.receiveShadow = true;
        block.userData = { type: blockType };
        
        this.scene.add(block);
        this.world.set(key, block);
    }

    removeBlock(x, y, z) {
        const key = `${x},${y},${z}`;
        const block = this.world.get(key);
        if (block) {
            this.scene.remove(block);
            this.world.delete(key);
        }
    }

    handleMouseClick(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.scene.children);

        if (intersects.length > 0) {
            const intersect = intersects[0];
            const block = intersect.object;
            const position = block.position;

            if (event.button === 0) { // Left click - destroy
                this.removeBlock(position.x, position.y, position.z);
            } else if (event.button === 2) { // Right click - place
                const newPosition = intersect.point.add(intersect.face.normal.multiplyScalar(0.5));
                const x = Math.round(newPosition.x);
                const y = Math.round(newPosition.y);
                const z = Math.round(newPosition.z);
                this.addBlock(x, y, z, this.selectedBlock);
            }
        }
    }

    updatePlayerMovement() {
        const speed = 0.1;
        const jumpSpeed = 0.3;
        const gravity = 0.02;

        // Apply gravity
        if (!this.player.onGround) {
            this.player.velocity.y -= gravity;
        }

        // Handle movement
        if (this.keys['KeyW']) {
            this.player.velocity.z -= speed;
        }
        if (this.keys['KeyS']) {
            this.player.velocity.z += speed;
        }
        if (this.keys['KeyA']) {
            this.player.velocity.x -= speed;
        }
        if (this.keys['KeyD']) {
            this.player.velocity.x += speed;
        }
        if (this.keys['Space'] && this.player.onGround) {
            this.player.velocity.y = jumpSpeed;
            this.player.onGround = false;
        }

        // Apply velocity
        this.player.position.add(this.player.velocity);

        // Simple collision detection
        const playerX = Math.round(this.player.position.x);
        const playerY = Math.round(this.player.position.y);
        const playerZ = Math.round(this.player.position.z);

        // Check if player is on ground
        const groundKey = `${playerX},${playerY - 1},${playerZ}`;
        this.player.onGround = this.world.has(groundKey);

        // Update camera position
        this.camera.position.copy(this.player.position);
        this.camera.position.y += 1.8; // Eye height

        // Apply friction
        this.player.velocity.multiplyScalar(0.9);
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const progressBar = document.querySelector('.loading-progress');
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 2;
            progressBar.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                }, 500);
            }
        }, 50);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        
        this.updatePlayerMovement();
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize the game when the page loads
window.addEventListener('load', () => {
    new Minecraft2Game();
});