
use sfas_db;
CREATE TABLE income_expense (

    transaction_id BIGINT AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT NOT NULL,

    transaction_type ENUM('INCOME','EXPENSE') NOT NULL,

    category VARCHAR(100) NOT NULL,

    amount DECIMAL(12,2) NOT NULL,

    description VARCHAR(255),

    transaction_date DATE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE

);