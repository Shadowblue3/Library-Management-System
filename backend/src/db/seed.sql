-- backend/src/db/seed.sql

ALTER SESSION SET CONTAINER=xepdb1;

-- Categories
INSERT INTO categories (name) VALUES ('Fiction');
INSERT INTO categories (name) VALUES ('Non-Fiction');
INSERT INTO categories (name) VALUES ('Science');
INSERT INTO categories (name) VALUES ('History');

-- Authors
INSERT INTO authors (first_name, last_name) VALUES ('George', 'Orwell');
INSERT INTO authors (first_name, last_name) VALUES ('Stephen', 'Hawking');
INSERT INTO authors (first_name, last_name) VALUES ('J.K.', 'Rowling');

-- Books
INSERT INTO books (title, isbn, category_id, author_id, publication_year, total_copies, available_copies) 
VALUES ('1984', '9780451524935', 1, 1, 1949, 5, 5);

INSERT INTO books (title, isbn, category_id, author_id, publication_year, total_copies, available_copies) 
VALUES ('A Brief History of Time', '9780553380163', 3, 2, 1988, 3, 3);

-- Members
INSERT INTO members (first_name, last_name, email, phone) 
VALUES ('John', 'Smith', 'john.smith@email.com', '123-456-7890');

INSERT INTO members (first_name, last_name, email, phone) 
VALUES ('Alice', 'Johnson', 'alice.j@email.com', '987-654-3210');

-- Users (Password is 'admin123' - Hashing would normally be done in backend)
-- For seed, we can insert a known hash if we want to bypass backend registration initially.
-- Assuming bcrypt hash for 'admin123' is '$2b$10$EpjXWzO2yzPO2ls.O5r62uO.n/h/h8F.vR7j1uC/K7yFvY4MvO6W6'
INSERT INTO users (username, password_hash, role) 
VALUES ('admin', '$2b$10$EpjXWzO2yzPO2ls.O5r62uO.n/h/h8F.vR7j1uC/K7yFvY4MvO6W6', 'admin');

COMMIT;
