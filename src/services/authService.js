/**
 * Service xử lý authentication
 * Giả lập API calls cho đăng nhập
 */

// Giả lập database user
const MOCK_USERS = {
  'admin@test.com': {
    password: '123456',
    role: 'admin',
    name: 'Admin User',
    id: 1
  },
  'user@test.com': {
    password: '123456', 
    role: 'user',
    name: 'Regular User',
    id: 2
  }
};

/**
 * Giả lập API login
 * @param {string} email - Email đăng nhập
 * @param {string} password - Mật khẩu  
 * @param {string} requestedRole - Role được yêu cầu (admin/user)
 * @returns {Promise} - Promise resolve với user data hoặc reject với lỗi
 */
export const login = async (email, password, requestedRole) => {
  // Giả lập delay API call
  await new Promise(resolve => setTimeout(resolve, 1000));

  const user = MOCK_USERS[email.toLowerCase()];

  // Kiểm tra user tồn tại
  if (!user) {
    throw new Error('Email không tồn tại trong hệ thống');
  }

  // Kiểm tra password
  if (user.password !== password) {
    throw new Error('Mật khẩu không chính xác');
  }

  // Kiểm tra role khớp với yêu cầu
  if (user.role !== requestedRole) {
    throw new Error(`Bạn không có quyền đăng nhập với vai trò ${requestedRole}`);
  }

  // Tạo mock token
  const token = `mock_token_${user.id}_${Date.now()}`;

  return {
    user: {
      id: user.id,
      email: email,
      name: user.name,
      role: user.role
    },
    token: token,
    expiresIn: 3600 // 1 hour
  };
};

/**
 * Giả lập API logout
 * @returns {Promise} - Promise resolve khi logout thành công
 */
export const logout = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return { success: true };
};

/**
 * Giả lập verify token
 * @param {string} token - Token cần verify
 * @returns {Promise} - Promise resolve với user data nếu token hợp lệ
 */
export const verifyToken = async (token) => {
  await new Promise(resolve => setTimeout(resolve, 200));
  
  if (!token || !token.startsWith('mock_token_')) {
    throw new Error('Token không hợp lệ');
  }

  // Extract user id from token
  const parts = token.split('_');
  const userId = parseInt(parts[2]);
  
  // Find user by id
  const user = Object.values(MOCK_USERS).find(u => u.id === userId);
  
  if (!user) {
    throw new Error('Token không hợp lệ');
  }

  return {
    id: user.id,
    email: Object.keys(MOCK_USERS).find(email => MOCK_USERS[email].id === userId),
    name: user.name,
    role: user.role
  };
};
