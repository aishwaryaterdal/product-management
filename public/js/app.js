const API_URL = '/api';

// Helper to get token
const getToken = () => localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')).token : null;

// Helper for authorized fetch
const authFetch = async (url, options = {}) => {
    const token = getToken();
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        ...options,
        headers
    });

    if (response.status === 401) {
        logout();
        window.location.href = '/login.html';
        return;
    }

    return response;
};

const login = async (email, password) => {
    try {
        const res = await fetch(`${API_URL}/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!res.ok) throw new Error('Invalid email or password');

        const data = await res.json();
        localStorage.setItem('userInfo', JSON.stringify(data));
        window.location.href = '/';
    } catch (err) {
        throw err; // Re-throw to handle in UI
    }
};

const register = async (name, email, password) => {
    try {
        const res = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        if (!res.ok) throw new Error('Registration failed');

        const data = await res.json();
        localStorage.setItem('userInfo', JSON.stringify(data));
        window.location.href = '/';
    } catch (err) {
        throw err;
    }
};

const logout = () => {
    localStorage.removeItem('userInfo');
    window.location.href = '/login.html';
};

const addToCart = (product) => {
    let cartItems = localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [];
    const existItem = cartItems.find(x => x.product === product._id);

    if (existItem) {
        cartItems = cartItems.map(x => x.product === existItem.product ? { ...x, qty: x.qty + 1 } : x);
    } else {
        cartItems.push({
            product: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            qty: 1
        });
    }

    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    alert('Product added to cart');
};

const deleteProduct = async (id) => {
    try {
        const res = await authFetch(`${API_URL}/products/${id}`, {
            method: 'DELETE',
        });
        if (!res.ok) throw new Error('Failed to delete');
        return true;
    } catch (error) {
        alert(error.message);
        return false;
    }
};

const updateProduct = async (product) => {
    try {
        const res = await authFetch(`${API_URL}/products/${product._id}`, {
            method: 'PUT',
            body: JSON.stringify(product),
        });

        if (!res.ok) throw new Error('Update failed');

        alert('Product updated successfully');
        window.location.href = '/admin.html';
    } catch (error) {
        alert(error.message);
    }
};

const updateNav = () => {
    const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;
    const navAuth = document.getElementById('nav-auth');

    let html = '';
    if (userInfo) {
        html += `<li><a href="#" onclick="logout()">Logout</a></li>`;
        if (userInfo.isAdmin) {
            html += `<li><a href="/admin.html">Admin</a></li>`;
        }
    } else {
        html += `<li><a href="/login.html">Login</a></li>`;
    }
    navAuth.innerHTML = html;
};
