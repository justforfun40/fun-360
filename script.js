document.addEventListener('DOMContentLoaded', () => {
    // ---- Elements ----
    // Page 1
    const passcodeDisplay = document.getElementById('passcode-display');
    const keys = document.querySelectorAll('.key');
    const passError = document.getElementById('pass-error');
    const hintBtn = document.getElementById('hint-btn');
    const hintMsg = document.getElementById('hint-msg');
    
    const passcodeSection = document.getElementById('passcode-section');
    const captchaSection = document.getElementById('captcha-section');
    const captchaInput = document.getElementById('captcha-input');
    const captchaError = document.getElementById('captcha-error');
    const captchaSubmit = document.getElementById('captcha-submit');

    // Pages
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');

    // Page 2
    const flipCards = document.querySelectorAll('.flip-card');
    const flipPopup = document.getElementById('flip-popup');
    const popupOkiee = document.getElementById('popup-okiee');
    const finalCardsMsg = document.getElementById('final-cards-msg');
    const nextToPage3Btn = document.getElementById('next-to-page3');

    // Page 3
    const cakeWrapper = document.getElementById('cake-wrapper');
    const happyBdayText = document.getElementById('happy-bday-text');
    const letterBtn = document.getElementById('letter-btn');
    const letterOverlay = document.getElementById('letter-overlay');
    const typewriterText = document.getElementById('typewriter-text');
    const typewriterSig = document.getElementById('typewriter-sig');

    // Animations Containers
    const petalsContainer = document.getElementById('petals-container');
    const blastContainer = document.getElementById('blast-container');

    // ---- Variables ----
    let currentPasscode = '';
    const correctPasscode = '360';
    let flippedCardsCount = 0;
    let petalInterval;

    // ---- PAGE 1 LOGIC ----
    
    // Keypad Logic
    keys.forEach(key => {
        key.addEventListener('click', () => {
            if (key.classList.contains('clear-btn')) {
                currentPasscode = '';
                passcodeDisplay.value = '';
                passError.style.opacity = '0';
            } else if (key.classList.contains('enter-btn')) {
                checkPasscode();
            } else {
                if (currentPasscode.length < 10) {
                    currentPasscode += key.getAttribute('data-val');
                    passcodeDisplay.value = currentPasscode;
                    passError.style.opacity = '0';
                }
            }
        });
    });

    function checkPasscode() {
        if (currentPasscode === correctPasscode) {
            passcodeSection.classList.add('hidden');
            captchaSection.classList.remove('hidden');
        } else {
            passError.style.opacity = '1';
            currentPasscode = '';
            passcodeDisplay.value = '';
        }
    }

    hintBtn.addEventListener('click', () => {
        hintMsg.classList.remove('hidden');
    });

    // Captcha Logic
    captchaSubmit.addEventListener('click', () => {
        const ans = captchaInput.value.trim();
        if (ans === '9') {
            captchaError.style.opacity = '0';
            transitionToPage2();
        } else {
            captchaError.style.opacity = '1';
            captchaInput.value = '';
        }
    });

    // ---- ANIMATIONS ----
    function startPetals() {
        const colors = ['#ffffff', '#ffb7c5', '#ff8fab', '#ff0000'];
        petalInterval = setInterval(() => {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            
            // Random properties
            const size = Math.random() * 10 + 5; // 5px to 15px
            petal.style.width = `${size}px`;
            petal.style.height = `${size}px`;
            
            petal.style.left = `${Math.random() * 100}vw`;
            petal.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            const duration = Math.random() * 3 + 3; // 3s to 6s
            petal.style.animationDuration = `${duration}s`;
            
            petalsContainer.appendChild(petal);
            
            // Remove petal after animation
            setTimeout(() => {
                petal.remove();
            }, duration * 1000);
            
        }, 150); // Create a new petal every 150ms
    }

    function stopPetals() {
        clearInterval(petalInterval);
        // Let existing petals finish and fade
        setTimeout(() => {
            petalsContainer.innerHTML = '';
        }, 6000);
    }

    function startBlast() {
        const colors = ['#ffcc00', '#ff0000', '#ffffff', '#ffb7c5', '#4ecdc4'];
        
        // Continuous bombing effect
        setInterval(() => {
            const numParticles = Math.floor(Math.random() * 8) + 4;
            for(let i=0; i<numParticles; i++) {
                const paper = document.createElement('div');
                paper.classList.add('blast-paper');
                
                const startX = Math.random() * 100 + 'vw';
                const startY = '-10vh';
                
                paper.style.left = startX;
                paper.style.top = startY;
                paper.style.bottom = 'auto'; // override css bottom
                
                const tx = (Math.random() - 0.5) * 50 + 'vw';
                const ty = (Math.random() * 100) + 20 + 'vh'; 
                
                paper.style.setProperty('--tx', tx);
                paper.style.setProperty('--ty', ty);
                paper.style.background = colors[Math.floor(Math.random() * colors.length)];
                
                paper.style.animationDelay = `0s`;
                paper.style.animationDuration = `${Math.random() * 2 + 2}s`;
                
                blastContainer.appendChild(paper);
                
                setTimeout(() => {
                    paper.remove();
                }, 4500);
            }
        }, 300); // Trigger a new bomb every 300ms
    }


    // ---- PAGE TRANSITIONS ----
    function transitionToPage2() {
        page1.classList.remove('active');
        setTimeout(() => {
            page1.classList.add('hidden');
            page2.classList.remove('hidden');
            // Allow display to render before transitioning opacity
            setTimeout(() => {
                page2.classList.add('active');
                startPetals();
                initPage2();
            }, 50);
        }, 1000); // Wait for fade out
    }

    // ---- PAGE 2 LOGIC ----
    function initPage2() {
        // Show popup after 3 seconds
        setTimeout(() => {
            flipPopup.classList.remove('hidden');
        }, 3000);

        popupOkiee.addEventListener('click', () => {
            flipPopup.classList.add('hidden');
        });

        // Flip Cards Logic
        flipCards.forEach(card => {
            card.addEventListener('click', function() {
                if (!this.classList.contains('flipped')) {
                    this.classList.add('flipped');
                    flippedCardsCount++;
                    
                    if (flippedCardsCount === 3) {
                        setTimeout(() => {
                            finalCardsMsg.classList.remove('hidden');
                            nextToPage3Btn.disabled = false;
                        }, 1000);
                    }
                }
            });
        });

        nextToPage3Btn.addEventListener('click', transitionToPage3);
    }


    // ---- PAGE 3 LOGIC ----
    function transitionToPage3() {
        page2.classList.remove('active');
        stopPetals();
        
        setTimeout(() => {
            page2.classList.add('hidden');
            page3.classList.remove('hidden');
            
            setTimeout(() => {
                page3.classList.add('active');
                startBlast();
                initPage3();
            }, 50);
        }, 1000);
    }

    function initPage3() {
        cakeWrapper.classList.remove('hidden');
        
        // Wait for cake animation to finish (approx 3.5s total including delays)
        setTimeout(() => {
            happyBdayText.classList.remove('hidden');
            letterBtn.classList.remove('hidden');
        }, 4000);

        letterBtn.addEventListener('click', () => {
            letterOverlay.classList.remove('hidden');
            typeLetter();
        });
    }

    // ---- TYPEWRITER EFFECT ----
    const letterContent = `Happpyyyyy Birthdayyyyy jiiiiiooooooiioo....<br>
okay.....cool.....fine.....nice....ahaaa.....okayy....okayyy...cool.....<br>
I hope I get more chances to annoy you…..and try to survive them all😌.....<br>
and I hope we bunk more classes and still somehow survive the exams😭<br>
and Stop copying me okay....?? Uhh copy cat 🙀,<br>
Also, try learning how to turn ON the stove🔥,<br>
and I hope that NUN never comes into you again 🙏,<br>
May you always be surrounded by Good and kind creatures....like me😌<br>
May your delulu come trululu😭🙏`;

    function typeLetter() {
        // Prevent re-typing if already typed
        if (typewriterText.innerHTML !== '') return;

        let i = 0;
        let isTag = false;
        let text = '';
        
        // Disable scroll inside overlay during typing if needed, but not critical
        
        function typeWriter() {
            if (i < letterContent.length) {
                const char = letterContent.charAt(i);
                
                if (char === '<') isTag = true;
                
                text += char;
                typewriterText.innerHTML = text;
                
                if (char === '>') isTag = false;
                
                i++;
                
                // Random typing speed for realism (faster if inside a tag)
                const speed = isTag ? 0 : Math.random() * 40 + 30;
                setTimeout(typeWriter, speed);
            } else {
                // Done typing, show signature
                setTimeout(() => {
                    typewriterSig.classList.remove('hidden');
                    typewriterSig.style.animation = 'fadeIn 1s forwards';
                }, 500);
            }
        }
        
        // Start typing after a short delay
        setTimeout(typeWriter, 500);
    }
});
