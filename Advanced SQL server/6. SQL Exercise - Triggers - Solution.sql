/* =========================================================
   Employee Management System - SQL Server Exercises - SOLUTION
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
(2, 'Finance'),
(3, 'IT'),
(4, 'Marketing');

INSERT INTO Employees (EmployeeID, FirstName, LastName, DepartmentID, Salary, JoinDate) VALUES
(1, 'John', 'Doe', 1, 5000.00, '2022-01-15'),
(2, 'Jane', 'Smith', 2, 6000.00, '2021-03-22'),
(3, 'Michael', 'Johnson', 3, 7000.00, '2020-07-30'),
(4, 'Emily', 'Davis', 4, 5500.00, '2019-11-05');


/* =========================================================
   Exercise 1: Create an AFTER Trigger
   Goal: Log salary changes in the Employees table.
   ========================================================= */

CREATE TABLE EmployeeChanges (
    ChangeID INT IDENTITY(1,1) PRIMARY KEY,
    EmployeeID INT,
    OldSalary DECIMAL(10,2),
    NewSalary DECIMAL(10,2),
    ChangeDate DATETIME DEFAULT GETDATE()
);
GO

CREATE TRIGGER trg_LogSalaryChange
ON Employees
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    IF UPDATE(Salary)
    BEGIN
        INSERT INTO EmployeeChanges (EmployeeID, OldSalary, NewSalary)
        SELECT i.EmployeeID, d.Salary, i.Salary
        FROM inserted i
        JOIN deleted d ON d.EmployeeID = i.EmployeeID
        WHERE i.Salary <> d.Salary;
    END
END;
GO

-- Test
UPDATE Employees SET Salary = 5200.00 WHERE EmployeeID = 1;
SELECT * FROM EmployeeChanges;
GO


/* =========================================================
   Exercise 2: Create an INSTEAD OF Trigger
   Goal: Prevent deletions from the Employees table.
   ========================================================= */

CREATE TRIGGER trg_PreventEmployeeDelete
ON Employees
INSTEAD OF DELETE
AS
BEGIN
    SET NOCOUNT ON;
    RAISERROR ('Deleting employee records is not allowed.', 16, 1);
    ROLLBACK TRANSACTION;
END;
GO

-- Test (this will be blocked)
-- DELETE FROM Employees WHERE EmployeeID = 4;


/* =========================================================
   Exercise 3: Create a LOGON Trigger
   Goal: Restrict logins during a maintenance window (2 AM - 3 AM).
   Note: LOGON triggers are server-scoped (not database-scoped).
   ========================================================= */

CREATE TRIGGER trg_RestrictLoginMaintenanceWindow
ON ALL SERVER
FOR LOGON
AS
BEGIN
    IF CAST(GETDATE() AS TIME) BETWEEN '02:00:00' AND '03:00:00'
    BEGIN
        RAISERROR ('Login denied. The database is under maintenance (2 AM - 3 AM).', 16, 1);
        ROLLBACK;
    END
END;
GO

-- To remove later if needed:
-- DROP TRIGGER trg_RestrictLoginMaintenanceWindow ON ALL SERVER;


/* =========================================================
   Exercise 4: Modify a Trigger using SSMS
   Goal: Update trg_LogSalaryChange to also log the DepartmentID.
   (SSMS steps: Object Explorer -> Databases -> <DB> -> Tables ->
    Employees -> Triggers -> right-click trg_LogSalaryChange -> Modify)
   Below is the T-SQL equivalent of that modification.
   ========================================================= */

ALTER TABLE EmployeeChanges ADD DepartmentID INT;
GO

ALTER TRIGGER trg_LogSalaryChange
ON Employees
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    IF UPDATE(Salary)
    BEGIN
        INSERT INTO EmployeeChanges (EmployeeID, OldSalary, NewSalary, DepartmentID)
        SELECT i.EmployeeID, d.Salary, i.Salary, i.DepartmentID
        FROM inserted i
        JOIN deleted d ON d.EmployeeID = i.EmployeeID
        WHERE i.Salary <> d.Salary;
    END
END;
GO


/* =========================================================
   Exercise 5: Delete a Trigger
   (SSMS steps: Object Explorer -> Triggers -> right-click -> Delete)
   T-SQL equivalent:
   ========================================================= */

DROP TRIGGER trg_PreventEmployeeDelete;
GO


/* =========================================================
   Exercise 6: Create a Trigger to Update a Computed Column
   Goal: Maintain an AnnualSalary column via trigger when Salary
         changes (instead of a native computed column, per the
         exercise wording).
   ========================================================= */

ALTER TABLE Employees ADD AnnualSalary DECIMAL(10,2) NULL;
GO

-- Backfill existing rows
UPDATE Employees SET AnnualSalary = Salary * 12;
GO

CREATE TRIGGER trg_UpdateAnnualSalary
ON Employees
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    IF UPDATE(Salary)
    BEGIN
        UPDATE e
        SET e.AnnualSalary = i.Salary * 12
        FROM Employees e
        JOIN inserted i ON i.EmployeeID = e.EmployeeID;
    END
END;
GO

-- Test
UPDATE Employees SET Salary = 5300.00 WHERE EmployeeID = 1;
SELECT EmployeeID, Salary, AnnualSalary FROM Employees;
GO
