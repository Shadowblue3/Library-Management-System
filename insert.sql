ALTER SESSION SET CONTAINER=xepdb1;

INSERT INTO employees (employee_id, first_name, last_name, hire_date, salary, department) 
VALUES (101, 'John', 'Doe', TO_DATE('2023-01-15', 'YYYY-MM-DD'), 65000.00, 'IT');

INSERT INTO employees (employee_id, first_name, last_name, hire_date, salary, department) 
VALUES (102, 'Jane', 'Smith', TO_DATE('2022-11-01', 'YYYY-MM-DD'), 82000.50, 'Finance');

INSERT INTO employees (employee_id, first_name, last_name, hire_date, salary, department) 
VALUES (103, 'Michael', 'Johnson', TO_DATE('2024-03-10', 'YYYY-MM-DD'), 55000.00, 'HR');

INSERT INTO employees (employee_id, first_name, last_name, hire_date, salary, department) 
VALUES (104, 'Emily', 'Davis', TO_DATE('2020-07-22', 'YYYY-MM-DD'), 95000.00, 'IT');