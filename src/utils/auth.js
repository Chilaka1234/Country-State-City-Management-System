// Authentication utility functions

export const setCookie = (name, value, days = 7) => {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  document.cookie = `${name}=${value};${expires};path=/`;
};

export const getCookie = (name) => {
  const nameEQ = `${name}=`;
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.indexOf(nameEQ) === 0) {
      return cookie.substring(nameEQ.length);
    }
  }
  return null;
};

export const deleteCookie = (name) => {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
};

export const saveUserCredentials = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  
  // Check if user already exists
  if (users.some(u => u.email === email)) {
    return { success: false, message: "User already exists" };
  }
  
  // Hash password (simple for demo - use bcrypt in production)
  const hashedPassword = btoa(password);
  
  users.push({ email, password: hashedPassword, createdAt: new Date().toISOString() });
  localStorage.setItem("users", JSON.stringify(users));
  
  return { success: true, message: "Account created successfully" };
};

export const verifyCredentials = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email);
  
  if (!user) {
    return { success: false, message: "User not found" };
  }
  
  const hashedPassword = btoa(password);
  if (user.password !== hashedPassword) {
    return { success: false, message: "Invalid password" };
  }
  
  return { success: true, user: { email } };
};

export const loginUser = (email, password) => {
  const result = verifyCredentials(email, password);
  
  if (!result.success) {
    return result;
  }
  
  // Set cookie and localStorage
  setCookie("userEmail", email);
  localStorage.setItem("currentUser", JSON.stringify(result.user));
  
  return { success: true, message: "Logged in successfully" };
};

export const logoutUser = () => {
  deleteCookie("userEmail");
  localStorage.removeItem("currentUser");
};

export const getCurrentUser = () => {
  const userJson = localStorage.getItem("currentUser");
  return userJson ? JSON.parse(userJson) : null;
};

export const isUserLoggedIn = () => {
  return getCookie("userEmail") !== null && getCurrentUser() !== null;
};
