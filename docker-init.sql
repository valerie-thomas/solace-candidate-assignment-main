-- Initialize the advocates table
CREATE TABLE IF NOT EXISTS advocates (
    id SERIAL PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    city TEXT NOT NULL,
    degree TEXT NOT NULL,
    payload JSONB NOT NULL DEFAULT '[]',
    years_of_experience INTEGER NOT NULL,
    phone_number BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert seed data from db/seed/advocates.ts
INSERT INTO advocates (first_name, last_name, city, degree, payload, years_of_experience, phone_number) VALUES
('John', 'Doe', 'New York', 'MD', '["Bipolar", "LGBTQ"]'::jsonb, 10, 5551234567),
('Jane', 'Smith', 'Los Angeles', 'PhD', '["Medication/Prescribing", "Suicide History/Attempts"]'::jsonb, 8, 5559876543),
('Alice', 'Johnson', 'Chicago', 'MSW', '["General Mental Health (anxiety, depression, stress, grief, life transitions)", "Men''s issues"]'::jsonb, 5, 5554567890),
('Michael', 'Brown', 'Houston', 'MD', '["Relationship Issues (family, friends, couple, etc)", "Trauma & PTSD"]'::jsonb, 12, 5556543210),
('Emily', 'Davis', 'Phoenix', 'PhD', '["Personality disorders", "Personal growth"]'::jsonb, 7, 5553210987),
('Chris', 'Martinez', 'Philadelphia', 'MSW', '["Substance use/abuse", "Pediatrics"]'::jsonb, 9, 5557890123),
('Jessica', 'Taylor', 'San Antonio', 'MD', '["Women''s issues (post-partum, infertility, family planning)", "Chronic pain"]'::jsonb, 11, 5554561234),
('David', 'Harris', 'San Diego', 'PhD', '["Weight loss & nutrition", "Eating disorders"]'::jsonb, 6, 5557896543),
('Laura', 'Clark', 'Dallas', 'MSW', '["Diabetic Diet and nutrition", "Coaching (leadership, career, academic and wellness)"]'::jsonb, 4, 5550123456),
('Daniel', 'Lewis', 'San Jose', 'MD', '["Life coaching", "Obsessive-compulsive disorders"]'::jsonb, 13, 5553217654),
('Sarah', 'Lee', 'Austin', 'PhD', '["Neuropsychological evaluations & testing (ADHD testing)", "Attention and Hyperactivity (ADHD)"]'::jsonb, 10, 5551238765),
('James', 'King', 'Jacksonville', 'MSW', '["Sleep issues", "Schizophrenia and psychotic disorders"]'::jsonb, 5, 5556540987),
('Megan', 'Green', 'San Francisco', 'MD', '["Learning disorders", "Domestic abuse"]'::jsonb, 14, 5559873456),
('Joshua', 'Walker', 'Columbus', 'PhD', '["Bipolar", "Medication/Prescribing"]'::jsonb, 9, 5556781234),
('Amanda', 'Hall', 'Fort Worth', 'MSW', '["General Mental Health (anxiety, depression, stress, grief, life transitions)", "Trauma & PTSD"]'::jsonb, 3, 5559872345);

