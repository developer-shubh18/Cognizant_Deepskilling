/* =========================================================
   Employee Management System - SQL Exercises - SOLUTION
   ========================================================= */

-- ---------- Database Schema ----------
CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100)
);

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    FirstName VARCHAR(50),
    LastName VARCHAR(50),
    DepartmentID INT FOREIGN KEY REFERENCES Departments(DepartmentID),
    Salary DECIMAL(10,2),
    JoinDate DATE
);

-- ---------- Sample Data ----------
INSERT INTO Departments (DepartmentID, DepartmentName) VALUES
(1, 'HR'),
(2, 'IT'),
(3, 'Finance');

INSERT INTO Employees (EmployeeID, FirstName, LastName, DepartmentID, Salary, JoinDate) VALUES
(1, 'John', 'Doe', 1, 5000.00, '2020-01-15'),
(2, 'Jane', 'Smith', 2, 6000.00, '2019-03-22'),
(3, 'Bob', 'Johnson', 3, 5500.00, '2021-07-01');


/* =========================================================
   Exercise 1: Create a Scalar Function
   ========================================================= */

CREATE FUNCTION fn_CalculateAnnualSalary (@Salary DECIMAL(10,2))
RETURNS DECIMAL(10,2)
AS
BEGIN
    RETURN @Salary * 12;
END;
GO

-- Test
SELECT EmployeeID, FirstName, LastName, dbo.fn_CalculateAnnualSalary(Salary) AS AnnualSalary
FROM Employees;
GO


/* =========================================================
   Exercise 2: Create a Table-Valued Function
   ========================================================= */

CREATE FUNCTION fn_GetEmployeesByDepartment (@DepartmentID INT)
RETURNS TABLE
AS
RETURN
(
    SELECT EmployeeID, FirstName, LastName, DepartmentID, Salary, JoinDate
    FROM Employees
    WHERE DepartmentID = @DepartmentID
);
GO

-- Test: employees from the IT department
SELECT * FROM dbo.fn_GetEmployeesByDepartment(2);
GO


/* =========================================================
   Exercise 3: Create a User-Defined Function
   ========================================================= */

CREATE FUNCTION fn_CalculateBonus (@Salary DECIMAL(10,2))
RETURNS DECIMAL(10,2)
AS
BEGIN
    RETURN @Salary * 0.10;
END;
GO

-- Test
SELECT EmployeeID, FirstName, LastName, dbo.fn_CalculateBonus(Salary) AS Bonus
FROM Employees;
GO


/* =========================================================
   Exercise 4: Modify a User-Defined Function
   ========================================================= */

ALTER FUNCTION fn_CalculateBonus (@Salary DECIMAL(10,2))
RETURNS DECIMAL(10,2)
AS
BEGIN
    RETURN @Salary * 0.15;
END;
GO

-- Test
SELECT EmployeeID, FirstName, LastName, dbo.fn_CalculateBonus(Salary) AS Bonus
FROM Employees;
GO


/* =========================================================
   Exercise 5: Delete a User-Defined Function
   Note: fn_CalculateTotalCompensation (Exercise 9) depends on
   fn_CalculateBonus, so this DROP is shown here per the exercise
   order, but must be re-created before running Exercises 9-10.
   ========================================================= */

DROP FUNCTION fn_CalculateBonus;
GO

-- Verify
SELECT name FROM sys.objects WHERE name = 'fn_CalculateBonus'; -- returns no rows
GO

-- Re-create so later exercises still work
CREATE FUNCTION fn_CalculateBonus (@Salary DECIMAL(10,2))
RETURNS DECIMAL(10,2)
AS
BEGIN
    RETURN @Salary * 0.15;
END;
GO


/* =========================================================
   Exercise 6: Execute a User-Defined Function
   ========================================================= */

SELECT EmployeeID, FirstName, LastName, dbo.fn_CalculateAnnualSalary(Salary) AS AnnualSalary
FROM Employees;
GO


/* =========================================================
   Exercise 7: Return Data from a Scalar Function
   ========================================================= */

SELECT dbo.fn_CalculateAnnualSalary(Salary) AS AnnualSalary
FROM Employees
WHERE EmployeeID = 1;
GO


/* =========================================================
   Exercise 8: Return Data from a Table-Valued Function
   ========================================================= */

SELECT * FROM dbo.fn_GetEmployeesByDepartment(3); -- Finance
GO


/* =========================================================
   Exercise 9: Create a Nested User-Defined Function
   ========================================================= */

CREATE FUNCTION fn_CalculateTotalCompensation (@Salary DECIMAL(10,2))
RETURNS DECIMAL(10,2)
AS
BEGIN
    RETURN dbo.fn_CalculateAnnualSalary(@Salary) + dbo.fn_CalculateBonus(@Salary);
END;
GO

-- Test
SELECT EmployeeID, FirstName, LastName, dbo.fn_CalculateTotalCompensation(Salary) AS TotalCompensation
FROM Employees;
GO


/* =========================================================
   Exercise 10: Modify a Nested User-Defined Function
   ========================================================= */

-- fn_CalculateTotalCompensation already calls fn_CalculateBonus, so
-- updating fn_CalculateBonus automatically changes the nested result.
-- To make the change explicit per the exercise, alter fn_CalculateBonus:
ALTER FUNCTION fn_CalculateBonus (@Salary DECIMAL(10,2))
RETURNS DECIMAL(10,2)
AS
BEGIN
    RETURN @Salary * 0.20; -- new bonus rate
END;
GO

-- Test: total compensation reflects the new bonus rate automatically
SELECT EmployeeID, FirstName, LastName, dbo.fn_CalculateTotalCompensation(Salary) AS TotalCompensation
FROM Employees;
GO
