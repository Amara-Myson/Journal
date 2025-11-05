const generalPage = document.getElementById('generalPage');
const privatePage = document.getElementById('privatePage');
const privateBtn = document.getElementById('privateBtn');
const logoutBtn = document.getElementById('logoutBtn');
const passwordModal = document.getElementById('passwordModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const passwordInput = document.getElementById('passwordInput');
const savePasswordBtn = document.getElementById('savePasswordBtn');
const cancelBtn = document.getElementById('cancelBtn');

const generalInput = document.getElementById('generalInput');
const privateInput = document.getElementById('privateInput');
const generalAddBtn = document.getElementById('generalAddBtn');
const privateAddBtn = document.getElementById('privateAddBtn');
const generalNotes = document.getElementById('generalNotes');
const privateNotes = document.getElementById('privateNotes');

let generalNotesData = [];
let privateNotesData = [];
let isPasswordMode = 'set';

function loadNotes() {
    const savedGeneralNotes = localStorage.getItem('generalNotes');
    const savedPrivateNotes = localStorage.getItem('privateNotes');
    
    if (savedGeneralNotes) {
        generalNotesData = JSON.parse(savedGeneralNotes);
        renderNotes(generalNotesData, generalNotes, 'general');
    }
    
    if (savedPrivateNotes) {
        privateNotesData = JSON.parse(savedPrivateNotes);
        renderNotes(privateNotesData, privateNotes, 'private');
    }
}

function saveNotes(type) {
    if (type === 'general') {
        localStorage.setItem('generalNotes', JSON.stringify(generalNotesData));
    } else {
        localStorage.setItem('privateNotes', JSON.stringify(privateNotesData));
    }
}

function addNote(text, type) {
    const note = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    if (type === 'general') {
        generalNotesData.push(note);
        saveNotes('general');
        renderNotes(generalNotesData, generalNotes, 'general');
    } else {
        privateNotesData.push(note);
        saveNotes('private');
        renderNotes(privateNotesData, privateNotes, 'private');
    }
}

function updateNote(id, type) {
    const notesArray = type === 'general' ? generalNotesData : privateNotesData;
    const note = notesArray.find(n => n.id === id);
    
    if (note) {
        const newText = prompt('Update your note:', note.text);
        if (newText !== null && newText.trim() !== '') {
            note.text = newText.trim();
            saveNotes(type);
            renderNotes(notesArray, type === 'general' ? generalNotes : privateNotes, type);
        }
    }
}

function toggleComplete(id, type) {
    const notesArray = type === 'general' ? generalNotesData : privateNotesData;
    const note = notesArray.find(n => n.id === id);
    
    if (note) {
        note.completed = !note.completed;
        saveNotes(type);
        renderNotes(notesArray, type === 'general' ? generalNotes : privateNotes, type);
    }
}

function deleteNote(id, type) {
    if (type === 'general') {
        generalNotesData = generalNotesData.filter(n => n.id !== id);
        saveNotes('general');
        renderNotes(generalNotesData, generalNotes, 'general');
    } else {
        privateNotesData = privateNotesData.filter(n => n.id !== id);
        saveNotes('private');
        renderNotes(privateNotesData, privateNotes, 'private');
    }
}

function renderNotes(notesArray, container, type) {
    container.innerHTML = '';
    
    notesArray.forEach(note => {
        const noteEl = document.createElement('div');
        noteEl.className = 'note';
        
        const contentEl = document.createElement('div');
        contentEl.className = `note-content ${note.completed ? 'completed' : ''}`;
        contentEl.textContent = note.text;
        
        const actionsEl = document.createElement('div');
        actionsEl.className = 'note-actions';
        
        const updateBtn = document.createElement('button');
        updateBtn.className = 'note-btn update-btn';
        updateBtn.innerHTML = '✏️';
        updateBtn.title = 'Update note';
        updateBtn.onclick = () => updateNote(note.id, type);
        
        const checkBtn = document.createElement('button');
        checkBtn.className = 'note-btn check-btn';
        checkBtn.innerHTML = '✓';
        checkBtn.title = 'Mark as complete';
        checkBtn.onclick = () => toggleComplete(note.id, type);
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'note-btn delete-btn';
        deleteBtn.innerHTML = '🗑️';
        deleteBtn.title = 'Delete note';
        deleteBtn.onclick = () => deleteNote(note.id, type);
        
        actionsEl.appendChild(updateBtn);
        actionsEl.appendChild(checkBtn);
        actionsEl.appendChild(deleteBtn);
        
        noteEl.appendChild(contentEl);
        noteEl.appendChild(actionsEl);
        
        container.appendChild(noteEl);
    });
}

generalAddBtn.addEventListener('click', () => {
    const text = generalInput.value.trim();
    if (text) {
        addNote(text, 'general');
        generalInput.value = '';
    }
});

generalInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        generalAddBtn.click();
    }
});

privateAddBtn.addEventListener('click', () => {
    const text = privateInput.value.trim();
    if (text) {
        addNote(text, 'private');
        privateInput.value = '';
    }
});

privateInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        privateAddBtn.click();
    }
});

privateBtn.addEventListener('click', () => {
    const savedPassword = localStorage.getItem('journalPassword');
    
    if (!savedPassword) {
        isPasswordMode = 'set';
        modalTitle.textContent = 'Set Password';
        modalDescription.textContent = 'Create a password to protect your private thoughts';
        passwordInput.value = '';
        passwordModal.classList.remove('hidden');
        passwordInput.focus();
    } else {
        isPasswordMode = 'login';
        modalTitle.textContent = 'Enter Password';
        modalDescription.textContent = 'Enter your password to access private thoughts';
        passwordInput.value = '';
        passwordModal.classList.remove('hidden');
        passwordInput.focus();
    }
});

savePasswordBtn.addEventListener('click', () => {
    const password = passwordInput.value.trim();
    
    if (!password) {
        alert('Please enter a password');
        return;
    }
    
    if (isPasswordMode === 'set') {
        localStorage.setItem('journalPassword', password);
        isPasswordMode = 'login';
        modalTitle.textContent = 'Enter Password';
        modalDescription.textContent = 'Password saved! Now log in to access private thoughts';
        passwordInput.value = '';
        passwordInput.focus();
    } else {
        const savedPassword = localStorage.getItem('journalPassword');
        if (password === savedPassword) {
            passwordModal.classList.add('hidden');
            generalPage.classList.add('hidden');
            privatePage.classList.remove('hidden');
        } else {
            alert('Incorrect password');
            passwordInput.value = '';
            passwordInput.focus();
        }
    }
});

passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        savePasswordBtn.click();
    }
});

cancelBtn.addEventListener('click', () => {
    passwordModal.classList.add('hidden');
    passwordInput.value = '';
});

logoutBtn.addEventListener('click', () => {
    privatePage.classList.add('hidden');
    generalPage.classList.remove('hidden');
});

loadNotes();
