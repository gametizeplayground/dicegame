// Game State Management
class DiceBoardGame {
    constructor() {
        this.currentPosition = 1; // Start at tile 01
        this.totalPoints = 0;
        this.remainingChances = 1000000;
        this.isRolling = false;
        this.gameHistory = [];
        this.playerName = '';
        this.playerEmail = '';
        
        // Lap completion tracking
        this.lapCount = 0;
        this.lastLapPosition = 1; // Track position when last lap was completed
        
        // Check-in system
        this.checkinDays = 0;
        this.lastCheckinDate = null;
        this.checkinRewards = [2, 3, 3, 2, 2, 5, 6];
        
        // Mission completion tracking
        this.missionsCompleted = {
            share: false,
            invite: false,
            eventCheckin: false
        };
        
        // Tile configuration - matches actual HTML tile numbering
        this.tileOrder = [
            1, 2, 3, 4, 5, 6, 7, 8, 9, 14, 15, 16, 17, 18, 19, 20
        ];
        
        // Quiz questions database
        this.quizQuestions = [
            {
                question: "What year was Skechers founded?",
                answers: ["1990", "1992", "1995", "1998"],
                correct: 1
            },
            {
                question: "What is Skechers' most famous shoe line?",
                answers: ["D'Lites", "Go Walk", "Memory Foam", "Air Max"],
                correct: 0
            },
            {
                question: "Which celebrity has been a long-time Skechers spokesperson?",
                answers: ["Kim Kardashian", "Demi Lovato", "Britney Spears", "Taylor Swift"],
                correct: 1
            },
            {
                question: "What is the name of Skechers' comfort technology?",
                answers: ["Air Cushion", "Memory Foam", "Gel Technology", "Boost"],
                correct: 1
            },
            {
                question: "Where is Skechers' headquarters located?",
                answers: ["New York", "Los Angeles", "Chicago", "Miami"],
                correct: 1
            },
            {
                question: "What does the 'S' in Skechers stand for?",
                answers: ["Style", "Speed", "Sport", "Sneakers"],
                correct: 2
            },
            {
                question: "Which sport is Skechers most associated with?",
                answers: ["Basketball", "Running", "Walking", "Tennis"],
                correct: 2
            },
            {
                question: "What is the name of Skechers' kids' shoe line?",
                answers: ["Kids Skechers", "Skechers Jr", "Twinkle Toes", "Light Up"],
                correct: 2
            },
            {
                question: "Which material is commonly used in Skechers shoes?",
                answers: ["Leather", "Canvas", "Mesh", "All of the above"],
                correct: 3
            },
            {
                question: "What is Skechers' signature comfort feature?",
                answers: ["Arch Support", "Memory Foam Insole", "Cushioned Heel", "Breathable Upper"],
                correct: 1
            }
        ];
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateUI();
        
        // Show login page by default
        this.showLoginPage();
        
        // Position player token on Start tile (tile 01) immediately and with multiple fallbacks
        this.positionPlayerToken();
        
        // Delay initial positioning to ensure DOM is fully rendered and sized
        setTimeout(() => {
            this.positionPlayerToken();
        }, 100);
        
        setTimeout(() => {
            this.positionPlayerToken();
        }, 500);
        
        setTimeout(() => {
            this.positionPlayerToken();
        }, 1000);
        
        // Also position on window load as backup
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.positionPlayerToken();
            }, 100);
        });
        
        // Force positioning on DOM ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(() => {
                    this.positionPlayerToken();
                }, 200);
            });
        } else {
            setTimeout(() => {
                this.positionPlayerToken();
            }, 200);
        }
        
        // Additional positioning on resize
        window.addEventListener('resize', () => {
            setTimeout(() => {
                this.positionPlayerToken();
            }, 100);
        });
    }
    
    // Login functionality
    showLoginPage() {
        const loginContainer = document.getElementById('loginContainer');
        const gameContainer = document.getElementById('gameContainer');
        
        if (loginContainer) {
            loginContainer.style.display = 'flex';
        }
        if (gameContainer) {
            gameContainer.style.display = 'none';
        }
    }
    
    hideLoginPage() {
        const loginContainer = document.getElementById('loginContainer');
        const gameContainer = document.getElementById('gameContainer');
        
        if (loginContainer) {
            loginContainer.style.display = 'none';
        }
        if (gameContainer) {
            gameContainer.style.display = 'block';
        }
    }
    
    validateLoginForm() {
        const nameInput = document.getElementById('playerName');
        const emailInput = document.getElementById('playerEmail');
        
        let isValid = true;
        
        // Clear previous error states
        nameInput.style.borderColor = 'var(--accent-color)';
        emailInput.style.borderColor = 'var(--accent-color)';
        
        // Validate name
        if (!nameInput.value.trim()) {
            nameInput.style.borderColor = '#E74C3C';
            this.showNotification('Please enter your name', 'error');
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            emailInput.style.borderColor = '#E74C3C';
            this.showNotification('Please enter your email', 'error');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value)) {
            emailInput.style.borderColor = '#E74C3C';
            this.showNotification('Please enter a valid email address', 'error');
            isValid = false;
        }
        
        return isValid;
    }
    
    handleLogin() {
        if (!this.validateLoginForm()) {
            return;
        }
        
        const nameInput = document.getElementById('playerName');
        const emailInput = document.getElementById('playerEmail');
        
        // Store player information
        this.playerName = nameInput.value.trim();
        this.playerEmail = emailInput.value.trim();
        
        // Show success message
        this.showNotification(`Welcome ${this.playerName}! Let's start playing!`, 'success');
        
        // Hide login page and show game
        setTimeout(() => {
            this.hideLoginPage();
        }, 1000);
    }
    
    
    setupEventListeners() {
        // Login button
        document.getElementById('startGameBtn').addEventListener('click', () => this.handleLogin());
        
        // Login form - Enter key support
        document.getElementById('playerName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleLogin();
            }
        });
        
        document.getElementById('playerEmail').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleLogin();
            }
        });
        
        // Dice roll
        document.getElementById('dice').addEventListener('click', () => this.rollDice());
        
        
        // Modal controls
        document.getElementById('closeQuizModal').addEventListener('click', () => this.closeModal('quizModal'));
        document.getElementById('closeInfoModal').addEventListener('click', () => this.closeModal('infoModal'));
        document.getElementById('closeChancesModal').addEventListener('click', () => this.closeModal('chancesModal'));
        document.getElementById('closeRulesModal').addEventListener('click', () => this.closeModal('rulesModal'));
        document.getElementById('closeRewardsModal').addEventListener('click', () => this.closeModal('rewardsModal'));
        document.getElementById('closeNoChancesModal').addEventListener('click', () => this.closeModal('noChancesModal'));
        
        // No chances modal controls
        document.getElementById('checkinBtn').addEventListener('click', () => this.handleCheckin());
        document.getElementById('shareBtn').addEventListener('click', () => this.showShareOptions());
        document.getElementById('inviteBtn').addEventListener('click', () => this.handleInviteFriends());
        document.getElementById('eventCheckinBtn').addEventListener('click', () => this.handleEventCheckin());
        
        // Dock buttons
        document.getElementById('rulesBtn').addEventListener('click', () => this.openModal('rulesModal'));
        document.getElementById('chancesBtn').addEventListener('click', () => this.openNoChancesModal());
        document.getElementById('rewardsBtn').addEventListener('click', () => this.openModal('rewardsModal'));
        
        // Quiz answers
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('answer-btn')) {
                this.handleQuizAnswer(e.target);
            }
        });
        
        // Chances spin
        document.getElementById('spinBtn').addEventListener('click', () => this.spinChanceWheel());
        
        // Rewards redemption
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('redeem-btn')) {
                this.redeemReward(e.target);
            }
        });
        
        // Center tile play button
        document.querySelector('.play-overlay').addEventListener('click', () => this.playCenterVideo());
        
        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target.id);
            }
        });
    }
    
    rollDice() {
        if (this.isRolling) return;
        
        // Check if no chances left
        if (this.remainingChances <= 0) {
            this.openNoChancesModal();
            return;
        }
        
        this.isRolling = true;
        const dice = document.getElementById('dice');
        const diceElement = dice;
        
        // Add rolling animation to button
        diceElement.classList.add('rolling');
        
        // Show 3D dice
        this.show3DDice();
        
        // Generate random number
        const rollResult = Math.floor(Math.random() * 6) + 1;
        
        // Start 3D dice rolling animation
        setTimeout(() => {
            this.roll3DDice(rollResult);
        }, 100);
        
        // Hide 3D dice and show result
        setTimeout(() => {
            this.hide3DDice();
            diceElement.classList.remove('rolling');
            
            // Move player
            setTimeout(() => {
                this.movePlayer(rollResult);
                this.isRolling = false;
            }, 500);
        }, 2500);
        
        // Update remaining chances
        this.remainingChances = Math.max(0, this.remainingChances - 1);
        this.updateUI();
    }
    
    showDiceFace(face) {
        const dice = document.getElementById('dice');
        const faces = dice.querySelectorAll('.dice-face');
        
        // Hide all faces
        faces.forEach(face => face.style.display = 'none');
        
        // Show the rolled face
        const targetFace = dice.querySelector(`[data-face="${face}"]`);
        if (targetFace) {
            targetFace.style.display = 'flex';
        }
    }
    
    show3DDice() {
        const dice3DContainer = document.getElementById('dice3DContainer');
        const dice3D = document.getElementById('dice3D');
        
        if (dice3DContainer && dice3D) {
            // Initialize dice position properly
            dice3D.style.transform = 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)';
            dice3D.classList.remove('rolling');
            
            // Show all faces initially for rolling effect
            const allFaces = dice3D.querySelectorAll('.dice-face');
            allFaces.forEach(faceElement => {
                faceElement.style.display = 'flex';
            });
            
            // Show the container
            dice3DContainer.classList.add('show');
        }
    }
    
    roll3DDice(result) {
        const dice3D = document.getElementById('dice3D');
        
        if (dice3D) {
            // Show all faces during rolling animation for visual effect
            const allFaces = dice3D.querySelectorAll('.dice-face');
            allFaces.forEach(faceElement => {
                faceElement.style.display = 'flex';
            });
            
            // Add rolling animation
            dice3D.classList.add('rolling');
            
            // Set final rotation based on result
            setTimeout(() => {
                this.set3DDiceFace(result);
            }, 2000);
        }
    }
    
    set3DDiceFace(face) {
        const dice3D = document.getElementById('dice3D');
        
        if (dice3D) {
            // Remove rolling animation
            dice3D.classList.remove('rolling');
            
            // Hide all faces first
            const allFaces = dice3D.querySelectorAll('.dice-face');
            allFaces.forEach(faceElement => {
                faceElement.style.display = 'none';
            });
            
            // Show only the correct face
            const targetFace = dice3D.querySelector(`.dice-face-${face}`);
            if (targetFace) {
                targetFace.style.display = 'flex';
            }
            
            // Set proper rotation to show the face correctly
            const rotations = {
                1: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)',
                2: 'rotateX(0deg) rotateY(90deg) rotateZ(0deg)',
                3: 'rotateX(0deg) rotateY(180deg) rotateZ(0deg)',
                4: 'rotateX(0deg) rotateY(270deg) rotateZ(0deg)',
                5: 'rotateX(90deg) rotateY(0deg) rotateZ(0deg)',
                6: 'rotateX(-90deg) rotateY(0deg) rotateZ(0deg)'
            };
            
            dice3D.style.transform = rotations[face] || 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)';
        }
    }
    
    hide3DDice() {
        const dice3DContainer = document.getElementById('dice3DContainer');
        
        if (dice3DContainer) {
            dice3DContainer.classList.remove('show');
        }
    }
    
    movePlayer(steps) {
        const startPosition = this.currentPosition;
        const currentIndex = this.tileOrder.indexOf(startPosition);
        const newIndex = (currentIndex + steps) % this.tileOrder.length;
        const finalPosition = this.tileOrder[newIndex];
        
        // Check for lap completion
        this.checkLapCompletion(startPosition, finalPosition, steps);
        
        // Update current position
        this.currentPosition = finalPosition;
        
        // Animate movement
        this.animateMovement(startPosition, finalPosition, steps);
        
        // Handle tile interaction after movement animation completes
        setTimeout(() => {
            this.handleTileInteraction(finalPosition);
        }, steps * 200 + 500);
    }
    
    animateMovement(from, to, steps) {
        const playerToken = document.getElementById('playerToken');
        
        let currentStep = 0;
        const fromIndex = this.tileOrder.indexOf(from);
        
        const stepInterval = setInterval(() => {
            if (currentStep >= steps) {
                clearInterval(stepInterval);
                // Ensure final position is set correctly
                this.positionTokenOnTile(to);
                return;
            }
            
            // Calculate the next position in sequence using tile order
            const nextIndex = (fromIndex + currentStep + 1) % this.tileOrder.length;
            const actualPos = this.tileOrder[nextIndex];
            
            // Position token directly
            this.positionTokenOnTile(actualPos);
            
            currentStep++;
        }, 200);
    }
    
    positionTokenOnTile(tileNumber) {
        const playerToken = document.getElementById('playerToken');
        const tile = document.querySelector(`[data-tile="${tileNumber.toString().padStart(2, '0')}"]`);
        
        if (!playerToken) {
            console.error('Player token not found');
            return;
        }
        
        if (!tile) {
            console.error('Tile not found for position:', tileNumber);
            console.error('Available tiles:', Array.from(document.querySelectorAll('[data-tile]')).map(t => t.getAttribute('data-tile')));
            return;
        }
        
        // Get the board container
        const boardContainer = document.querySelector('.board-container');
        if (!boardContainer) {
            console.error('Board container not found');
            return;
        }
        
        // Use a more reliable positioning method with requestAnimationFrame
        requestAnimationFrame(() => {
            const rect = tile.getBoundingClientRect();
            const boardRect = boardContainer.getBoundingClientRect();
            
            // Check if elements have valid dimensions
            if (rect.width === 0 || rect.height === 0 || boardRect.width === 0 || boardRect.height === 0) {
                console.warn('Elements not yet rendered, retrying...');
                setTimeout(() => this.positionTokenOnTile(tileNumber), 50);
                return;
            }
            
            // Calculate exact center position relative to board container
            const centerX = rect.left + rect.width / 2 - boardRect.left;
            const centerY = rect.top + rect.height / 2 - boardRect.top;
            
            // Ensure we have valid center coordinates
            if (isNaN(centerX) || isNaN(centerY) || centerX < 0 || centerY < 0) {
                console.warn('Invalid center coordinates, retrying...', { centerX, centerY, rect, boardRect });
                setTimeout(() => this.positionTokenOnTile(tileNumber), 50);
                return;
            }
            
            // Apply positioning with proper centering
            playerToken.style.left = centerX + 'px';
            playerToken.style.top = centerY + 'px';
            playerToken.style.transform = 'translate(-70%, -70%)';
            
            // Debug logging
            console.log('Positioning token:', {
                tileNumber: tileNumber,
                centerX: centerX,
                centerY: centerY,
                tileRect: { width: rect.width, height: rect.height, left: rect.left, top: rect.top },
                boardRect: { width: boardRect.width, height: boardRect.height, left: boardRect.left, top: boardRect.top }
            });
        });
    }
    
    positionPlayerToken() {
        // Ensure we're positioning on the correct tile
        console.log('Positioning player token on tile:', this.currentPosition);
        console.log('Looking for tile with data-tile:', this.currentPosition.toString().padStart(2, '0'));
        
        // Verify the Start tile exists
        const startTile = document.querySelector('[data-tile="01"][data-type="start"]');
        if (startTile) {
            console.log('Start tile found:', startTile);
        } else {
            console.error('Start tile not found!');
        }
        
        // Force positioning on tile 01 (start tile) initially
        this.positionTokenOnTile(1);
    }
    
    handleTileInteraction(position) {
        const tile = document.querySelector(`[data-tile="${position.toString().padStart(2, '0')}"]`);
        if (!tile) return;
        
        const tileType = tile.getAttribute('data-type');
        
        switch (tileType) {
            case 'start':
                this.handleStartTile();
                break;
            case 'quiz':
                this.handleQuizTile();
                break;
            case 'info':
                this.handleInfoTile();
                break;
            case 'chances':
                this.handleChancesTile();
                break;
            case 'blank':
                this.handleBlankTile();
                break;
        }
    }
    
    checkLapCompletion(startPosition, finalPosition, steps) {
        // Check if player has moved past the start tile (position 1) during this move
        const startIndex = this.tileOrder.indexOf(1); // Start tile index
        const startPosIndex = this.tileOrder.indexOf(startPosition);
        const finalPosIndex = this.tileOrder.indexOf(finalPosition);
        
        // If we started before the start tile and ended at or after it, we completed a lap
        if (startPosIndex < startIndex && finalPosIndex >= startIndex) {
            this.lapCount++;
            this.lastLapPosition = finalPosition;
            
            // Award 50 points for lap completion
            this.totalPoints += 50;
            this.showNotification(`🎉 Lap ${this.lapCount} completed! You earned 50 points!`, "success");
            this.updateUI();
        }
    }

    handleStartTile() {
        this.showNotification("Welcome back to the start! You've completed a full lap!", "success");
    }
    
    handleQuizTile() {
        const question = this.quizQuestions[Math.floor(Math.random() * this.quizQuestions.length)];
        this.openQuizModal(question);
    }
    
    handleInfoTile() {
        const infoMessages = [
            "Did you know? Skechers was founded in 1992 in Manhattan Beach, California!",
            "Fun fact: The name 'Skechers' comes from the word 'skecher' meaning someone who sits around.",
            "Tip: Skechers Memory Foam technology provides all-day comfort for your feet!",
            "Interesting: Skechers has been a sponsor of major marathons and walking events worldwide!",
            "Fact: Skechers' signature 'S' logo represents the brand's commitment to style and comfort!",
            "Did you know? Skechers offers shoes for all ages, from kids to seniors!",
            "Fun fact: The Skechers Go Walk series revolutionized the walking shoe industry!",
            "Tip: Skechers shoes are designed with both fashion and function in mind!",
            "Interesting: Skechers has collaborated with celebrities like Demi Lovato and Britney Spears!",
            "Fact: Skechers is one of the fastest-growing footwear brands in the world!"
        ];
        
        const randomMessage = infoMessages[Math.floor(Math.random() * infoMessages.length)];
        this.openInfoModal(randomMessage);
    }
    
    handleChancesTile() {
        this.openChancesModal();
    }
    
    handleBlankTile() {
        this.showNotification("Safe space! Nothing happens here.", "info");
    }
    
    openQuizModal(question) {
        document.getElementById('quizQuestion').textContent = question.question;
        const answersContainer = document.getElementById('quizAnswers');
        answersContainer.innerHTML = '';
        
        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.setAttribute('data-answer', index);
            button.textContent = `${String.fromCharCode(65 + index)}) ${answer}`;
            answersContainer.appendChild(button);
        });
        
        this.openModal('quizModal');
    }
    
    openInfoModal(message) {
        document.getElementById('infoContent').innerHTML = `
            <i class="fas fa-info-circle"></i>
            <p>${message}</p>
        `;
        this.openModal('infoModal');
    }
    
    openChancesModal() {
        this.openModal('chancesModal');
    }
    
    handleQuizAnswer(button) {
        const answerIndex = parseInt(button.getAttribute('data-answer'));
        const question = this.quizQuestions.find(q => 
            document.getElementById('quizQuestion').textContent === q.question
        );
        
        if (!question) return;
        
        const answerButtons = document.querySelectorAll('.answer-btn');
        answerButtons.forEach(btn => {
            btn.disabled = true;
            if (parseInt(btn.getAttribute('data-answer')) === question.correct) {
                btn.classList.add('correct');
            } else if (parseInt(btn.getAttribute('data-answer')) === answerIndex && answerIndex !== question.correct) {
                btn.classList.add('incorrect');
            }
        });
        
        if (answerIndex === question.correct) {
            const points = 50;
            this.totalPoints += points;
            this.showNotification(`Correct! You earned ${points} points!`, "success");
        } else {
            this.showNotification("Incorrect answer. Better luck next time!", "error");
        }
        
        this.updateUI();
        
        setTimeout(() => {
            this.closeModal('quizModal');
        }, 2000);
    }
    
    spinChanceWheel() {
        const spinBtn = document.getElementById('spinBtn');
        const wheel = document.getElementById('spinningWheel');
        
        spinBtn.disabled = true;
        spinBtn.textContent = 'SPINNING...';
        
        // Random rotation - the wheel spins clockwise, so we need to calculate the final position
        const rotations = 5 + Math.random() * 5; // 5-10 rotations
        const finalAngle = Math.random() * 360;
        const totalRotation = rotations * 360 + finalAngle;
        
        wheel.style.transform = `rotate(${totalRotation}deg)`;
        
        setTimeout(() => {
            // Determine points based on final angle
            // Since the wheel spins clockwise, we need to calculate which section the pointer points to
            const normalizedAngle = (360 - (finalAngle % 360)) % 360;
            const points = this.calculateWheelPoints(normalizedAngle);
            
            this.totalPoints += points;
            this.showNotification(`Congratulations! You won ${points} points!`, "success");
            
            this.updateUI();
            this.closeModal('chancesModal');
            
            // Reset wheel
            setTimeout(() => {
                wheel.style.transform = 'rotate(0deg)';
                wheel.style.transition = 'none';
                spinBtn.disabled = false;
                spinBtn.textContent = 'SPIN';
            }, 1000);
        }, 3000);
    }
    
    calculateWheelPoints(angle) {
        // The pointer is at the top (0 degrees), so we need to map the angle correctly
        // Each section is 60 degrees wide
        const sections = [
            { start: 0, end: 60, points: 10 },      // Red section
            { start: 60, end: 120, points: 25 },    // Teal section
            { start: 120, end: 180, points: 50 },   // Blue section
            { start: 180, end: 240, points: 100 },  // Green section
            { start: 240, end: 300, points: 150 },  // Yellow section
            { start: 300, end: 360, points: 200 }   // Purple section
        ];
        
        for (const section of sections) {
            if (angle >= section.start && angle < section.end) {
                return section.points;
            }
        }
        return 10; // Default fallback
    }
    
    redeemReward(button) {
        const cost = parseInt(button.getAttribute('data-cost'));
        
        if (this.totalPoints >= cost) {
            this.totalPoints -= cost;
            this.showNotification(`Reward redeemed for ${cost} points!`, "success");
            this.updateUI();
        } else {
            this.showNotification("Not enough points for this reward!", "error");
        }
    }
    
    playCenterVideo() {
        this.showNotification("Playing educational content about healthy lifestyle choices!", "info");
        // Here you would integrate with actual video content
    }
    
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.style.display = 'block';
        modal.classList.add('fade-in');
        
        // Update rewards modal with current points
        if (modalId === 'rewardsModal') {
            document.getElementById('totalPoints').textContent = this.totalPoints;
        }
    }
    
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.style.display = 'none';
        modal.classList.remove('fade-in');
    }
    
    updateUI() {
        document.getElementById('totalPoints').textContent = this.totalPoints;
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#27AE60' : type === 'error' ? '#E74C3C' : '#3498DB'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            animation: slideInRight 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // No Chances Modal Functions
    openNoChancesModal() {
        this.updateNoChancesModal();
        this.openModal('noChancesModal');
    }
    
    updateNoChancesModal() {
        // Update chances balance
        document.getElementById('modalTotalChances').textContent = this.remainingChances;
        
        // Update check-in status
        document.getElementById('checkinDays').textContent = this.checkinDays;
        
        // Update check-in calendar
        this.updateCheckinCalendar();
        
        // Update check-in button
        this.updateCheckinButton();
        
        // Update mission buttons
        this.updateMissionButtons();
    }
    
    updateCheckinCalendar() {
        const today = new Date().toDateString();
        const isNewDay = this.lastCheckinDate !== today;
        
        // Reset if new day
        if (isNewDay && this.checkinDays >= 7) {
            this.checkinDays = 0;
        }
        
        const calendarDays = document.querySelectorAll('.checkin-day');
        calendarDays.forEach((day, index) => {
            const dayNumber = index + 1;
            day.classList.remove('claimed', 'today');
            
            if (dayNumber <= this.checkinDays) {
                day.classList.add('claimed');
            } else if (dayNumber === this.checkinDays + 1 && isNewDay) {
                day.classList.add('today');
            }
        });
    }
    
    updateCheckinButton() {
        const checkinBtn = document.getElementById('checkinBtn');
        const today = new Date().toDateString();
        const isNewDay = this.lastCheckinDate !== today;
        
        if (!isNewDay) {
            checkinBtn.textContent = 'Already Checked In Today';
            checkinBtn.disabled = true;
        } else if (this.checkinDays >= 7) {
            checkinBtn.textContent = 'Check In Today';
            checkinBtn.disabled = false;
        } else {
            checkinBtn.textContent = 'Check In Today';
            checkinBtn.disabled = false;
        }
    }
    
    updateMissionButtons() {
        const shareBtn = document.getElementById('shareBtn');
        const inviteBtn = document.getElementById('inviteBtn');
        const eventCheckinBtn = document.getElementById('eventCheckinBtn');
        
        // Update share button
        if (this.missionsCompleted.share) {
            shareBtn.textContent = 'Claimed';
            shareBtn.disabled = true;
            shareBtn.classList.add('claimed');
        } else {
            shareBtn.textContent = 'Share';
            shareBtn.disabled = false;
            shareBtn.classList.remove('claimed');
        }
        
        // Update invite button
        if (this.missionsCompleted.invite) {
            inviteBtn.textContent = 'Claimed';
            inviteBtn.disabled = true;
            inviteBtn.classList.add('claimed');
        } else {
            inviteBtn.textContent = 'Invite';
            inviteBtn.disabled = false;
            inviteBtn.classList.remove('claimed');
        }
        
        // Update event check-in button
        if (this.missionsCompleted.eventCheckin) {
            eventCheckinBtn.textContent = 'Claimed';
            eventCheckinBtn.disabled = true;
            eventCheckinBtn.classList.add('claimed');
        } else {
            eventCheckinBtn.textContent = 'Scan QR';
            eventCheckinBtn.disabled = false;
            eventCheckinBtn.classList.remove('claimed');
        }
    }
    
    handleCheckin() {
        const today = new Date().toDateString();
        const isNewDay = this.lastCheckinDate !== today;
        
        if (!isNewDay) {
            this.showNotification('You have already checked in today!', 'error');
            return;
        }
        
        // Reset if completed 7 days
        if (this.checkinDays >= 7) {
            this.checkinDays = 0;
        }
        
        // Increment check-in days
        this.checkinDays++;
        this.lastCheckinDate = today;
        
        // Award chances
        const reward = this.checkinRewards[this.checkinDays - 1];
        this.remainingChances += reward;
        
        // Update UI
        this.updateUI();
        this.updateNoChancesModal();
        
        this.showNotification(`Check-in successful! You earned ${reward} chances!`, 'success');
    }
    
    showShareOptions() {
        // Create share options modal
        const shareModal = document.createElement('div');
        shareModal.className = 'share-options';
        shareModal.innerHTML = `
            <div class="share-options-content">
                <h3>Share with Friends</h3>
                <div class="share-buttons">
                    <button class="share-btn" data-platform="whatsapp">
                        <i class="fab fa-whatsapp"></i>
                        WhatsApp
                    </button>
                    <button class="share-btn" data-platform="facebook">
                        <i class="fab fa-facebook"></i>
                        Facebook
                    </button>
                    <button class="share-btn" data-platform="instagram">
                        <i class="fab fa-instagram"></i>
                        Instagram
                    </button>
                    <button class="share-btn" data-platform="copy">
                        <i class="fas fa-copy"></i>
                        Copy Link
                    </button>
                </div>
                <button class="close-share-btn" id="closeShareBtn">Close</button>
            </div>
        `;
        
        document.body.appendChild(shareModal);
        
        // Add event listeners
        shareModal.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const platform = e.currentTarget.getAttribute('data-platform');
                this.handleShare(platform);
            });
        });
        
        shareModal.querySelector('#closeShareBtn').addEventListener('click', () => {
            document.body.removeChild(shareModal);
        });
        
        // Close on outside click
        shareModal.addEventListener('click', (e) => {
            if (e.target === shareModal) {
                document.body.removeChild(shareModal);
            }
        });
    }
    
    handleShare(platform) {
        const gameUrl = window.location.href;
        const shareText = "Check out this awesome Skechers Dice Game! Play now and earn rewards!";
        
        let shareUrl = '';
        
        switch(platform) {
            case 'whatsapp':
                shareUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + gameUrl)}`;
                break;
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(gameUrl)}`;
                break;
            case 'instagram':
                // Instagram doesn't support direct URL sharing, so we'll copy to clipboard
                this.copyToClipboard(shareText + ' ' + gameUrl);
                this.showNotification('Link copied to clipboard! Paste it in Instagram.', 'success');
                return;
            case 'copy':
                this.copyToClipboard(shareText + ' ' + gameUrl);
                this.showNotification('Link copied to clipboard!', 'success');
                return;
        }
        
        if (shareUrl) {
            window.open(shareUrl, '_blank');
        }
        
        // Award chances for sharing
        this.remainingChances += 2;
        this.missionsCompleted.share = true;
        this.updateUI();
        this.updateNoChancesModal();
        
        this.showNotification('Shared successfully! You earned 2 chances!', 'success');
        
        // Close share modal
        const shareModal = document.querySelector('.share-options');
        if (shareModal) {
            document.body.removeChild(shareModal);
        }
    }
    
    handleInviteFriends() {
        const gameUrl = window.location.href;
        const inviteText = "Join me in playing the Skechers Dice Game! Use this link to start playing and earning rewards!";
        
        this.copyToClipboard(inviteText + ' ' + gameUrl);
        this.showNotification('Invite link copied to clipboard! Share it with your friends.', 'success');
        
        // Award chances for inviting
        this.remainingChances += 3;
        this.missionsCompleted.invite = true;
        this.updateUI();
        this.updateNoChancesModal();
        
        this.showNotification('Invite sent! You earned 3 chances!', 'success');
    }
    
    handleEventCheckin() {
        // Simulate QR code scanning for event check-in
        this.showEventCheckinModal();
    }
    
    showEventCheckinModal() {
        // Create QR scanner modal
        const qrModal = document.createElement('div');
        qrModal.className = 'qr-scanner-modal';
        qrModal.innerHTML = `
            <div class="qr-scanner-content">
                <h3>Event Check-in</h3>
                <div class="qr-scanner-area">
                    <div class="qr-scanner-box">
                        <video id="qrVideo" autoplay playsinline></video>
                        <canvas id="qrCanvas" style="display: none;"></canvas>
                        <div class="qr-overlay">
                            <div class="qr-frame"></div>
                            <p>Position QR code within the frame</p>
                        </div>
                    </div>
                </div>
                <div class="qr-scanner-buttons">
                    <button class="qr-scan-btn" id="startScanBtn">Start Camera</button>
                    <button class="qr-cancel-btn" id="cancelQrBtn">Cancel</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(qrModal);
        
        // Add event listeners
        document.getElementById('startScanBtn').addEventListener('click', () => {
            this.startCameraScan(qrModal);
        });
        
        document.getElementById('cancelQrBtn').addEventListener('click', () => {
            this.stopCameraScan();
            document.body.removeChild(qrModal);
        });
        
        // Close on outside click
        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                this.stopCameraScan();
                document.body.removeChild(qrModal);
            }
        });
    }
    
    async startCameraScan(modal) {
        const video = document.getElementById('qrVideo');
        const canvas = document.getElementById('qrCanvas');
        const startBtn = document.getElementById('startScanBtn');
        
        try {
            // Request camera access
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { 
                    facingMode: 'environment', // Use back camera on mobile
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                } 
            });
            
            video.srcObject = stream;
            startBtn.textContent = 'Scanning...';
            startBtn.disabled = true;
            
            // Start QR code detection
            this.startQRDetection(video, canvas, modal);
            
        } catch (error) {
            console.error('Error accessing camera:', error);
            this.showNotification('Camera access denied. Please allow camera access to scan QR codes.', 'error');
            
            // Fallback to simulate scan
            setTimeout(() => {
                this.completeEventCheckin();
                document.body.removeChild(modal);
            }, 2000);
        }
    }
    
    startQRDetection(video, canvas, modal) {
        const context = canvas.getContext('2d');
        let scanning = true;
        
        const scanFrame = () => {
            if (!scanning) return;
            
            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                
                // Simple QR code detection simulation
                // In a real implementation, you would use a QR code library like jsQR
                const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
                
                // For demo purposes, we'll simulate QR detection after 3 seconds
                if (Math.random() < 0.1) { // 10% chance per frame to simulate detection
                    this.handleQRDetected(modal);
                    return;
                }
            }
            
            requestAnimationFrame(scanFrame);
        };
        
        // Start scanning
        scanFrame();
        
        // Auto-detect after 5 seconds for demo purposes
        setTimeout(() => {
            if (scanning) {
                this.handleQRDetected(modal);
            }
        }, 5000);
    }
    
    handleQRDetected(modal) {
        this.stopCameraScan();
        this.showNotification('QR Code detected! Processing check-in...', 'success');
        
        setTimeout(() => {
            this.completeEventCheckin();
            document.body.removeChild(modal);
        }, 1500);
    }
    
    stopCameraScan() {
        const video = document.getElementById('qrVideo');
        if (video && video.srcObject) {
            const tracks = video.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            video.srcObject = null;
        }
    }
    
    completeEventCheckin() {
        // Award points for event check-in
        this.totalPoints += 100;
        this.missionsCompleted.eventCheckin = true;
        this.updateUI();
        this.updateNoChancesModal();
        
        this.showNotification('Event check-in successful! You earned 100 points!', 'success');
    }
    
    copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
    }
}

// Customization Manager
class GameCustomizer {
    constructor() {
        this.currentTheme = 'default';
        this.init();
    }
    
    init() {
        this.loadCustomization();
    }
    
    applyTheme(theme) {
        document.body.className = `theme-${theme}`;
        this.currentTheme = theme;
        localStorage.setItem('gameTheme', theme);
    }
    
    loadCustomization() {
        const savedTheme = localStorage.getItem('gameTheme');
        if (savedTheme) {
            this.applyTheme(savedTheme);
        }
    }
    
    customizeBanner(title, subtitle, backgroundColor, textColor) {
        const banner = document.getElementById('gameBanner');
        
        if (title) {
            banner.innerHTML = `<h1>${title}</h1>`;
        }
        
        if (subtitle) {
            banner.innerHTML += `<p>${subtitle}</p>`;
        }
        
        if (backgroundColor) {
            banner.style.background = backgroundColor;
        }
        
        if (textColor) {
            banner.style.color = textColor;
        }
    }
    
    customizeBranding(logoUrl, companyName, gameTitle) {
        // Legacy method for backward compatibility
        if (gameTitle) {
            this.customizeBanner(gameTitle);
        }
    }
}

// Animation CSS
const animationCSS = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;

// Add animation styles
const styleSheet = document.createElement('style');
styleSheet.textContent = animationCSS;
document.head.appendChild(styleSheet);

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.game = new DiceBoardGame();
    window.customizer = new GameCustomizer();
    
    // Example customization (can be removed in production)
    // window.customizer.customizeBranding(
    //     'https://example.com/logo.png',
    //     'Your Company',
    //     'Custom Game Title'
    // );
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DiceBoardGame, GameCustomizer };
}
