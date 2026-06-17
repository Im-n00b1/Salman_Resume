// --- Salman's Portfolio & Resume Interactive Scripts ---

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initPrint();
    initSkillAnimation();
});

// --- Theme Toggle Logic ---
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check local storage or user preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fas fa-sun';
    } else {
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fas fa-moon';
    }
    
    // Toggle click handler
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        if (document.body.classList.contains('light-theme')) {
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// --- Print Resume Trigger ---
function initPrint() {
    const printBtn = document.getElementById('print-resume');
    printBtn.addEventListener('click', () => {
        window.print();
    });
}

// --- Skill Meter Viewport Observer ---
function initSkillAnimation() {
    const meterFills = document.querySelectorAll('.meter .fill');
    
    // Reset width to animate it when it enters viewport
    meterFills.forEach(fill => {
        const targetWidth = fill.style.width;
        fill.style.width = '0%';
        fill.dataset.targetWidth = targetWidth; // Store target width
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                fill.style.width = fill.dataset.targetWidth;
                observer.unobserve(fill); // Animate once
            }
        });
    }, { threshold: 0.1 });
    
    meterFills.forEach(fill => observer.observe(fill));
}

// --- Vibe Coding Terminal workflows ---
const workflows = {
    broll: [
        { text: '$ run prompt_to_video --prompt "cinematic dolly shot of New Delhi skyline at sunset, 35mm lens, terracotta warm colors" --model runway-gen3', type: 'cmd' },
        { text: 'Connecting to Runway ML API...', type: 'sys' },
        { text: 'Analyzing creative parameters... (Seed: 4092102947)', type: 'sys' },
        { text: 'Generating 4-second video asset...', type: 'sys' },
        { text: 'Render Frame [||||||||||||||||||||] 100% in 4.8s', type: 'sys' },
        { text: 'Performing upscale and frame interpolation (60fps)...', type: 'sys' },
        { text: 'Asset generated successfully: /assets/gen_sunset_delhi_35mm.mp4', type: 'out' },
        { text: '$ play /assets/gen_sunset_delhi_35mm.mp4 --loop', type: 'cmd' },
        { text: 'Status: Video injected into B-roll pool.', type: 'sys' }
    ],
    autocut: [
        { text: '$ python autocut.py --input raw_shoot_1080p.mp4 --threshold -30db --margin 0.3s', type: 'cmd' },
        { text: 'Analyzing raw audio tracks for active speech segments...', type: 'sys' },
        { text: 'Identified 18 silent gaps (duration > 1.2s)...', type: 'sys' },
        { text: 'Executing FFmpeg timeline slice commands...', type: 'sys' },
        { text: 'Processing segments: 1/18... 5/18... 12/18... Done.', type: 'sys' },
        { text: 'Stitching video tracks without re-encoding...', type: 'sys' },
        { text: 'Raw video length: 14:25 | Cutdown draft length: 04:12', type: 'out' },
        { text: 'Timeline exported: /exports/rough_cut_timeline.xml', type: 'out' },
        { text: 'Status: Sent to DaVinci Resolve workspace via API.', type: 'sys' }
    ],
    agent: [
        { text: '$ node agent_reels_producer.js --topic "Visual Storytelling in 2026" --tone "inspiring"', type: 'cmd' },
        { text: 'Agent [Narrator-Pro] online. Generating narration script...', type: 'sys' },
        { text: 'Script Hook: "The camera captures what is, but AI paints what could be..."', type: 'code' },
        { text: 'Synthesizing clone voice via ElevenLabs API...', type: 'sys' },
        { text: 'Audio generated: /temp/voiceover_narration.mp3', type: 'sys' },
        { text: 'Parsing audio timeline. Aligning B-roll from /assets/gen_sunset_delhi_35mm.mp4...', type: 'sys' },
        { text: 'Applying smart captions with auto-highlighting...', type: 'sys' },
        { text: 'Encoding short-form video: 1080x1920 (9:16 vertical)...', type: 'sys' },
        { text: 'Finished file: /exports/shorts/storytelling_2026.mp4', type: 'out' },
        { text: 'Status: Reel ready for scheduled upload. (100% automated)', type: 'sys' }
    ]
};

let terminalBusy = false;

function runWorkflow(key) {
    if (terminalBusy) return;
    
    const terminalBody = document.getElementById('terminal-body');
    const workflow = workflows[key];
    if (!workflow) return;
    
    terminalBusy = true;
    
    // Disable action buttons during run
    const buttons = document.querySelectorAll('.term-btn');
    buttons.forEach(btn => btn.style.opacity = '0.5');
    
    // Clear terminal body except header echo
    terminalBody.innerHTML = '<div class="terminal-line"><span class="prompt">$</span> echo "Activating automation script..."</div>';
    
    let lineIdx = 0;
    
    function printNextLine() {
        if (lineIdx >= workflow.length) {
            // Re-enable buttons
            buttons.forEach(btn => btn.style.opacity = '1');
            terminalBusy = false;
            
            // Add trailing prompt cursor
            const cursorLine = document.createElement('div');
            cursorLine.className = 'terminal-line';
            cursorLine.innerHTML = '<span class="prompt">$</span> _';
            terminalBody.appendChild(cursorLine);
            terminalBody.scrollTop = terminalBody.scrollHeight;
            return;
        }
        
        const line = workflow[lineIdx];
        const lineEl = document.createElement('div');
        lineEl.className = 'terminal-line ' + line.type;
        
        if (line.type === 'cmd') {
            lineEl.innerHTML = `<span class="prompt">$</span> ${line.text.replace('$ ', '')}`;
        } else {
            lineEl.textContent = line.text;
        }
        
        terminalBody.appendChild(lineEl);
        terminalBody.scrollTop = terminalBody.scrollHeight;
        
        lineIdx++;
        
        // Dynamic timing for more realistic feel
        let delay = 600;
        if (line.type === 'cmd') delay = 400;
        if (line.text.includes('|||||||||')) delay = 1000;
        if (line.text.includes('Processing')) delay = 800;
        
        setTimeout(printNextLine, delay);
    }
    
    setTimeout(printNextLine, 300);
}
