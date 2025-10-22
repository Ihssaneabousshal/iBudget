CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
SELECT uuid_generate_v4() as generated_uuid;

CREATE TYPE exp_type AS ENUM ('Deposit', 'Essential', 'Discretionary');

-- CREATE TYPE dep_type AS ENUM ('Salary', 'Passive Income', 'Reimbursements','Other');
-- CREATE TYPE ess_type AS ENUM ('Rent/Mortgage', 'Utilities', 'Groceries','Transportation', 'Insurance','Debt','Other');
-- CREATE TYPE disc_type AS ENUM ('Restaurants', 'Entertainment', 'Shopping','Travel', 'Hobbies','Subscription','Other');
-- CONSTRAINT chk_Frequency CHECK (Frequency IN ('Daily', 'Weekly', 'Monthly', 'Yearly'))
-- )

CREATE TABLE users (
  id  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  username VARCHAR NOT NULL,
  email VARCHAR NOT NULL UNIQUE,
  password VARCHAR NOT NULL,  
);

CREATE TABLE transactions (
  id  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id serial references users(id),
  createdat DATE NOT NULL DEFAULT CURRENT_DATE,
  updatedat DATE NOT NULL DEFAULT CURRENT_DATE,
  description VARCHAR NOT NULL,
  category exp_type NOT NULL,
  subcategory VARCHAR NOT NULL,
  amount NUMERIC NOT NULL
)

INSERT INTO users(username,email,password) VALUES ('ihsabe','ih@mail.com', 'ihsane');


INSERT INTO transactions(user_id , description , category , subcategory , amount) VALUES('bfec8d61-f959-45d4-bcdf-d1839e6f15b2' , 'first','Discretionary' , 'Other' , 190)


ALTER TABLE transactions
ADD amount numeric ;

ALTER TABLE transactions ALTER COLUMN amount SET NOT NULL



SELECT category , subcategory,
	SUM(amount) AS total_amt
	FROM transactions
WHERE user_id = 'bfec8d61-f959-45d4-bcdf-d1839e6f15b2'
GROUP BY ROLLUP(category,subcategory);
	

UPDATE table_name
SET column1 = value1, column2 = value2, 
WHERE condition;