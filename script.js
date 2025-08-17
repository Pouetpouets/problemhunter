// Simulate a local database for problems
let problems = [
    {
        id: 1,
        title: "Hard to manage my emails",
        description: "I receive too many emails and have trouble organizing them. I often lose important messages.",
        category: "productivity",
        frequency: "daily",
        impact: "high",
        date: new Date('2024-08-15')
    },
    {
        id: 2,
        title: "Paid parking in my city",
        description: "It's very difficult to find free parking spaces. The rates are excessive.",
        category: "transport",
        frequency: "daily",
        impact: "medium",
        date: new Date('2024-08-14')
    },
    {
        id: 3,
        title: "Forgetting to take my medications",
        description: "I often forget to take my medications at the right times. I would like an automatic reminder.",
        category: "health",
        frequency: "weekly",
        impact: "critical",
        date: new Date('2024-08-13')
    }
];

// Function to format date
function formatDate(date) {
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Function to get category emoji
function getCategoryEmoji(category) {
    const emojis = {
        'productivity': '⚡',
        'finance': '💰',
        'health': '🏥',
        'transport': '🚗',
        'communication': '💬',
        'education': '📚',
        'other': '🔧'
    };
    return emojis[category] || '🔧';
}

// Function to get frequency text
function getFrequencyText(frequency) {
    const texts = {
        'daily': 'Every day',
        'weekly': 'Every week',
        'monthly': 'Every month',
        'occasionally': 'Occasionally'
    };
    return texts[frequency] || frequency;
}

// Function to display problems
function displayProblems() {
    const problemsList = document.getElementById('problems-list');
    if (!problemsList) return;

    // Sort by date (most recent first)
    const sortedProblems = problems.sort((a, b) => b.date - a.date);

    problemsList.innerHTML = sortedProblems.map(problem => `
        <div class="problem-card">
            <div class="problem-title">
                ${getCategoryEmoji(problem.category)} ${problem.title}
            </div>
            <div class="problem-description">
                ${problem.description}
            </div>
            <div class="problem-meta">
                <span class="problem-category">${problem.category}</span>
                <span class="problem-frequency">${getFrequencyText(problem.frequency)}</span>
            </div>
            <div style="margin-top: 0.5rem; font-size: 0.8rem; color: #636e72;">
                Shared on ${formatDate(problem.date)}
            </div>
        </div>
    `).join('');
}

// Function to handle form submission
function handleFormSubmission(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newProblem = {
        id: problems.length + 1,
        title: formData.get('title'),
        description: formData.get('description'),
        category: formData.get('category'),
        frequency: formData.get('frequency'),
        impact: formData.get('impact'),
        email: formData.get('email'),
        date: new Date()
    };

    // Add the new problem to the list
    problems.unshift(newProblem);

    // Save to localStorage
    localStorage.setItem('problemsData', JSON.stringify(problems));

    // Reset the form
    event.target.reset();

    // Show success message
    showSuccessMessage();

    // Update problems display
    displayProblems();

    // Scroll to problems section
    document.getElementById('problems').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Function to show success message
function showSuccessMessage() {
    // Create the message
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #00b894 0%, #00cec9 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 184, 148, 0.3);
        z-index: 10000;
        font-weight: bold;
        animation: slideDown 0.5s ease-out;
    `;
    message.textContent = '✅ Your problem has been submitted successfully!';

    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translate(-50%, -20px);
            }
            to {
                opacity: 1;
                transform: translate(-50%, 0);
            }
        }
    `;
    document.head.appendChild(style);

    // Add message to DOM
    document.body.appendChild(message);

    // Remove message after 3 seconds
    setTimeout(() => {
        message.style.animation = 'slideDown 0.5s ease-out reverse';
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 500);
    }, 3000);
}

// Function to handle smooth scrolling
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Function to load data from localStorage
function loadProblemsFromStorage() {
    const storedProblems = localStorage.getItem('problemsData');
    if (storedProblems) {
        try {
            const parsedProblems = JSON.parse(storedProblems);
            // Convert string dates to Date objects
            problems = parsedProblems.map(problem => ({
                ...problem,
                date: new Date(problem.date)
            }));
        } catch (error) {
            console.error('Error loading data:', error);
        }
    }
}

// Function to add animations to visible elements
function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    const elementsToAnimate = document.querySelectorAll('.problem-card, .step');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialization function
function init() {
    // Load saved data
    loadProblemsFromStorage();

    // Display existing problems
    displayProblems();

    // Setup smooth navigation
    setupSmoothScrolling();

    // Add animations
    addScrollAnimations();

    // Handle form submission
    const form = document.getElementById('problem-form');
    if (form) {
        form.addEventListener('submit', handleFormSubmission);
    }
}

// Launch initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Function to export data (for admin use)
function exportProblems() {
    const dataStr = JSON.stringify(problems, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'problems-export.json';
    link.click();
}

// Add export function to global scope for admin use
window.exportProblems = exportProblems;