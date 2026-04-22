USE appointments_db;

-- Insert admin user
INSERT INTO users (
  fullName,
  username,
  email,
  password,
  role,
  createdAt,
  updatedAt
) VALUES (
  'Administrator',
  'AdminUser',
  'admin@example.com',
  '$2b$10$e0NR4nZ6N0wKq1k4EYBLETymFcpnSUsctNk6heAQ7EzxKJ0C5EvhW',
  'admin',
  NOW(),
  NOW()
);