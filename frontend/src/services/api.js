const rawApiBase = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').trim();
export const API_ORIGIN = rawApiBase.replace(/\/+$/, '').replace(/\/api$/, '');
const BASE_URL = `${API_ORIGIN}/api`;

export const getAssetUrl = (assetPath) => {
  if (!assetPath) return '';
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const normalizedPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${API_ORIGIN}${normalizedPath}`;
};

// Helper to get auth headers automatically
const getAuthHeaders = (isFormData = false) => {
  const token = localStorage.getItem('token');
  const headers = {};
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  
  return headers;
};

export const apiService = {
  // 🔐 Login API Call
  loginUser: async (email, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed!');
    return data;
  },

  // 📝 Register API Call
  registerUser: async (name, email, password) => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Registration failed!');
    return data;
  },

  // 🔬 Scan & Predict API Call
  uploadScan: async (imageFile, notes = '') => {
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('notes', notes);

      const response = await fetch(`${BASE_URL}/scan/upload`, {
        method: 'POST',
        headers: getAuthHeaders(true), // true passed for multipart/form-data
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Scan prediction failed!');
      return data;
    } catch (error) {
      console.error('❌ API Service Error:', error.message);
      throw error;
    }
  }
};