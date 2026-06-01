ALTER SESSION SET CONTAINER=xepdb1;

CREATE TABLE employees (
    employee_id NUMBER(5) PRIMARY KEY,
    first_name VARCHAR2(50),
    last_name VARCHAR2(50) NOT NULL,
    hire_date DATE,
    salary NUMBER(10, 2),
    department VARCHAR2(50)
);