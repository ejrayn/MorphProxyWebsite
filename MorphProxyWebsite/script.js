document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Smooth Scrolling and Active Link Tracking (V3.0 Refined) ---
    const navLinks = document.querySelectorAll('.nav-link-item');
    const sections = document.querySelectorAll('section'); // Targeting all main sections

    // Smooth scroll handler
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); 
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth' 
            });
        });
    });

    // Intersection Observer for Active Link Highlighting
    const linkObserverOptions = {
        root: null,
        rootMargin: '-40% 0px -40% 0px', // Center-based detection
        threshold: 0 
    };

    const linkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const id = entry.target.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link-item[href="#${id}"]`);

            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
    }, linkObserverOptions);

    sections.forEach(section => {
        if(section.id) linkObserver.observe(section);
    });

    // --- 2. Scroll-Reveal Animation ---
    const animatedElements = document.querySelectorAll('[data-animation="reveal"]');

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible'); 
                observer.unobserve(entry.target); 
            }
        });
    }, revealObserverOptions);

    animatedElements.forEach(element => {
        revealObserver.observe(element);
    });
    
    // --- 3. Dynamic Counters ---
    const memberCountElement = document.getElementById('member-count');
    const playerCountElement = document.getElementById('player-count');
    let currentMemberCount = 526; 
    let currentPlayerCount = 47; 

    function updateCounters() {
        // Discord Members: fluctuate between 520 and 535
        const memberChange = Math.floor(Math.random() * 5) - 2; 
        currentMemberCount = Math.min(535, Math.max(520, currentMemberCount + memberChange)); 
        memberCountElement.textContent = currentMemberCount;

        // Live Players: fluctuate between 40 and 60
        const playerChange = Math.floor(Math.random() * 7) - 3; 
        currentPlayerCount = Math.min(60, Math.max(40, currentPlayerCount + playerChange)); 
        playerCountElement.textContent = currentPlayerCount;
    }

    // Update the counts every 3-5 seconds
    setInterval(updateCounters, 4000); 


    // --- 4. Command Console Simulation (V3.0 OMEGA) ---
    const consoleInput = document.getElementById('console-input');
    const consoleOutput = document.getElementById('console-output');

    function executeCommand(command) {
        let response = '';
        const prompt = '<span class="prompt">MORPH_V3.0 &gt; </span>'; 
        
        // Append user command to output
        consoleOutput.innerHTML += `<br><span class="prompt">USER &gt; </span> ${command}`;

        command = command.trim().toUpperCase();

        if (command === 'HELP') {
            response = 'Available Commands: STATUS, INIT, TRACE, ACCESS, EXIT.';
        } else if (command === 'STATUS') {
            response = 'System Status: GT-Core OMEGA Online. Latency: <span class="success-color">1ms</span>. Bypass: STABLE.';
        } else if (command === 'INIT') {
            response = 'Initializing OMEGA core protocols... [ <span class="success-color">SUCCESS</span> ]. Patch verification complete.';
        } else if (command === 'TRACE') {
            response = 'Tracing connection route... <span class="highlight-text">OMEGA Key</span> verified. Route secured. (SUB-1MS LINK)';
        } else if (command === 'ACCESS') {
            response = `ACCESS GRANTED: Acquire your <span class="highlight-dls">100 DLs</span> OMEGA Key via Discord.`;
        } else if (command === 'EXIT') {
             response = 'Closing console session. End of transmission.';
             consoleInput.disabled = true;
        } else {
            response = `ERROR: Command '${command}' not recognized. Type HELP.`;
        }
        
        // Append response to output
        consoleOutput.innerHTML += `<br>${prompt} ${response}`;
        
        // Scroll to the bottom
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }

    consoleInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            const command = consoleInput.value;
            if (command) {
                executeCommand(command);
                consoleInput.value = ''; // Clear input
            }
        }
    });

});