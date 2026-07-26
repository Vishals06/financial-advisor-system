use sfas_db;
CREATE TABLE financial_goals (

    goal_id BIGINT AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT NOT NULL,

    goal_name VARCHAR(100) NOT NULL,

    target_amount DECIMAL(12,2) NOT NULL,

    current_amount DECIMAL(12,2) DEFAULT 0,

    target_date DATE,

    status ENUM('ACTIVE','COMPLETED') DEFAULT 'ACTIVE',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE
 
);
SELECT * FROM financial_goals;