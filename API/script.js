const userGrid = document.getElementById('user-grid');
const refreshBtn = document.getElementById('refresh-btn');
const loader = document.getElementById('loader');

/**
 * Fetches users and updates the UI
 */
async function loadUsers() {
    // Show loader, clear grid
    userGrid.innerHTML = '';
    loader.classList.remove('hidden');

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) throw new Error('Network response was not ok');

        const users = await response.json();

        // Map over users and generate HTML strings
        const userHTML = users.map(user => `
            <div class="user-card">
                <h3>${user.name}</h3>
                <div class="info-row"><strong>Email:</strong> ${user.email}</div>
                <div class="info-row"><strong>City:</strong> ${user.address.city}</div>
            </div>
        `).join('');

        userGrid.innerHTML = userHTML;

    } catch (error) {
        userGrid.innerHTML = `<p style="color: red; text-align: center;">Error: ${error.message}</p>`;
    } finally {
        // Hide loader regardless of success or failure
        loader.classList.add('hidden');
    }
}

// Event Listeners
refreshBtn.addEventListener('click', loadUsers);

// Initial Load
loadUsers();