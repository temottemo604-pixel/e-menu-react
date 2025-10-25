INSERT INTO users (email, password_hash, role) VALUES
('admin@e-menu.local', '$2y$10$Wz9w5fRB3Xf3O6nS4u2vve9JxD9YkPqk3t0r9b9W0E4wsgkE1J5pK', 'superuser');
-- password is: admin123

INSERT INTO plans (name, max_categories, max_items, max_options_per_item, max_images_per_item, allow_reviews, allow_statistics, allow_custom_colors, allow_multilang) VALUES
('Free', 5, 20, 3, 2, 1, 1, 0, 0),
('Pro', 20, 200, 10, 10, 1, 1, 1, 1);
