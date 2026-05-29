document.addEventListener('DOMContentLoaded', () => {
    // 0. Resolve CLI download URL dynamically if hosted
    const cliCommandText = document.getElementById('cliCommand');
    if (cliCommandText && window.location.protocol.startsWith('http')) {
        const origin = window.location.origin;
        let pathname = window.location.pathname;
        if (pathname.endsWith('.html') || pathname.endsWith('.htm')) {
            pathname = pathname.substring(0, pathname.lastIndexOf('/'));
        }
        if (!pathname.endsWith('/')) {
            pathname += '/';
        }
        cliCommandText.textContent = `curl -L -O ${origin}${pathname}cc_2_testings.zip`;
    }

    // 1. Copy CLI Command Functionality
    const copyBtn = document.getElementById('copyBtn');
    const cliCommand = document.getElementById('cliCommand');
    
    if (copyBtn && cliCommand) {
        copyBtn.addEventListener('click', async () => {
            const commandText = cliCommand.textContent.trim();
            try {
                await navigator.clipboard.writeText(commandText);
                
                // Visual feedback state
                const copyText = copyBtn.querySelector('.copy-text');
                const originalText = copyText.textContent;
                
                // Add class for success coloring (using inline style fallback)
                copyBtn.style.borderColor = 'var(--success)';
                copyBtn.style.color = 'var(--success)';
                copyText.textContent = 'Copied!';
                
                // Revert state
                setTimeout(() => {
                    copyBtn.style.borderColor = '';
                    copyBtn.style.color = '';
                    copyText.textContent = originalText;
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    }

    // 2. FAQ Accordion Logic
    const faqTriggers = document.querySelectorAll('.faq-trigger');
    
    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.parentElement;
            const panel = item.querySelector('.faq-panel');
            const isActive = item.classList.contains('active');
            
            // Close other items
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-panel').style.maxHeight = null;
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                panel.style.maxHeight = null;
            } else {
                item.classList.add('active');
                panel.style.maxHeight = panel.scrollHeight + 'px';
            }
        });
    });

    // 3. Interactive Download Progress Animation
    const downloadBtn = document.getElementById('downloadBtn');
    
    if (downloadBtn) {
        let isDownloading = false;
        
        downloadBtn.addEventListener('click', (e) => {
            if (isDownloading) {
                // Prevent multi-triggering animation
                return;
            }
            
            isDownloading = true;
            const progressBar = downloadBtn.querySelector('.progress-bar');
            const btnSpan = downloadBtn.querySelector('.btn-content span');
            const originalBtnHtml = downloadBtn.querySelector('.btn-content').innerHTML;
            
            let progress = 0;
            progressBar.style.width = '0%';
            
            // Animate progress bar simulating a fast download setup
            const interval = setInterval(() => {
                progress += Math.floor(Math.random() * 8) + 4; // increment randomly
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    
                    // Successful animation trigger
                    progressBar.style.width = '100%';
                    btnSpan.textContent = 'Archived Downloaded';
                    
                    // Revert back button state after a delay
                    setTimeout(() => {
                        progressBar.style.width = '0%';
                        downloadBtn.querySelector('.btn-content').innerHTML = originalBtnHtml;
                        isDownloading = false;
                    }, 4000);
                } else {
                    progressBar.style.width = `${progress}%`;
                    btnSpan.textContent = `Preparing Download (${progress}%)`;
                }
            }, 80);
        });
    }
});
