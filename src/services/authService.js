/**
 * Mock Authentication Service
 * Uses localStorage to simulate user registration and login.
 * In production, replace with actual backend API calls.
 */

const USERS_KEY = 'cinevault_users';
const TOKEN_KEY = 'cinevault_token';
const CURRENT_USER_KEY = 'cinevault_current_user';

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function generateToken(user) {
    // Simple JWT-like token (base64-encoded payload)
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(
        JSON.stringify({
            id: user.email,
            name: user.name,
            iat: Date.now(),
            exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
        })
    );
    const signature = btoa('cinevault-secret-signature');
    return `${header}.${payload}.${signature}`;
}

export function register({ name, email, password }) {
    const users = getUsers();

    // Check if user already exists
    if (users.find((u) => u.email === email)) {
        throw new Error('An account with this email already exists.');
    }

    // Validate inputs
    if (!name || name.trim().length < 2) {
        throw new Error('Name must be at least 2 characters.');
    }
    if (!email || !email.includes('@')) {
        throw new Error('Please enter a valid email address.');
    }
    if (!password || password.length < 6) {
        throw new Error('Password must be at least 6 characters.');
    }

    const newUser = {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password, // In production, hash this!
        createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    return { success: true, message: 'Registration successful!' };
}

export function login({ email, password }) {
    const users = getUsers();

    const user = users.find(
        (u) => u.email === email.toLowerCase().trim() && u.password === password
    );

    if (!user) {
        throw new Error('Invalid email or password.');
    }

    const token = generateToken(user);
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify({ name: user.name, email: user.email })
    );

    return { success: true, token, user: { name: user.name, email: user.email } };
}

export function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
}

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function getCurrentUser() {
    try {
        const user = localStorage.getItem(CURRENT_USER_KEY);
        return user ? JSON.parse(user) : null;
    } catch {
        return null;
    }
}

export function isAuthenticated() {
    const token = getToken();
    if (!token) return false;

    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        // Check if token is expired
        if (payload.exp && payload.exp < Date.now()) {
            logout();
            return false;
        }
        return true;
    } catch {
        logout();
        return false;
    }
}
