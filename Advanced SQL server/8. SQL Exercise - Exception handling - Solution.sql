/* =========================================================
   Employee Management System SQL Server Exercises - SOLUTION
   ========================================================= */

-- ---------- Database Schema ----------
CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100) NOT NULL
);

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    FirstName VARCHAR(50),
    LastName VARCHAR(50),
    Email VARCHAR(100) UNIQUE,
    Salary DECIMAL(10, 2),
    DepartmentID INT,
    FOREIGN KEY (DepartmentID) REFERENCES Departments(DepartmentID)
);

CREATE TABLE AuditLog (
    LogID INT IDENTITY(1,1) PRIMARY KEY,
    Action VARCHAR(100),
    ErrorMessage VARCHAR(4000),
    ActionDate DATETIME DEFAULT GETDATE()
);

-- ---------- Sample Data ----------
INSERT INTO Departments (DepartmentID, DepartmentName) VALUES
(1, 'HR'),
(2, 'Finance'),
(3, 'IT'),
(4, 'Marketing');

INSERT INTO Employees (EmployeeID, FirstName, LastName, Email, Salary, DepartmentID) VALUES
(1, 'John', 'Doe', 'john.doe@example.com', 5000.00, 1),
(2, 'Jane', 'Smith', 'jane.smith@example.com', 6000.00, 2);


/* =========================================================
   Question 1: Basic TRY...CATCH for Error Logging
   ========================================================= */

CREATE PROCEDURE AddEmployee
    @EmployeeID INT,
    @FirstName VARCHAR(50),
    @LastName VARCHAR(50),
    @Email VARCHAR(100),
    @Salary DECIMAL(10,2),
    @DepartmentID INT
AS
BEGIN
    BEGIN TRY
        INSERT INTO Employees (EmployeeID, FirstName, LastName, Email, Salary, DepartmentID)
        VALUES (@EmployeeID, @FirstName, @LastName, @Email, @Salary, @DepartmentID);
    END TRY
    BEGIN CATCH
        INSERT INTO AuditLog (Action, ErrorMessage)
        VALUES ('AddEmployee', ERROR_MESSAGE());
    END CATCH
END;
GO

-- Test: duplicate email triggers the CATCH block
EXEC AddEmployee 3, 'Dup', 'Email', 'john.doe@example.com', 4500.00, 1;
SELECT * FROM AuditLog;
GO


/* =========================================================
   Question 2: Using THROW to Re-raise Errors
   ========================================================= */

ALTER PROCEDURE AddEmployee
    @EmployeeID INT,
    @FirstName VARCHAR(50),
    @LastName VARCHAR(50),
    @Email VARCHAR(100),
    @Salary DECIMAL(10,2),
    @DepartmentID INT
AS
BEGIN
    BEGIN TRY
        INSERT INTO Employees (EmployeeID, FirstName, LastName, Email, Salary, DepartmentID)
        VALUES (@EmployeeID, @FirstName, @LastName, @Email, @Salary, @DepartmentID);
    END TRY
    BEGIN CATCH
        INSERT INTO AuditLog (Action, ErrorMessage)
        VALUES ('AddEmployee', ERROR_MESSAGE());

        THROW; -- re-raise the original error to the caller
    END CATCH
END;
GO

-- Test (caller sees the error AND it's logged)
-- EXEC AddEmployee 3, 'Dup', 'Email', 'john.doe@example.com', 4500.00, 1;


/* =========================================================
   Question 3: Custom Error with RAISERROR
   ========================================================= */

ALTER PROCEDURE AddEmployee
    @EmployeeID INT,
    @FirstName VARCHAR(50),
    @LastName VARCHAR(50),
    @Email VARCHAR(100),
    @Salary DECIMAL(10,2),
    @DepartmentID INT
AS
BEGIN
    BEGIN TRY
        IF @Salary <= 0
        BEGIN
            RAISERROR ('Salary must be greater than zero.', 16, 1);
            RETURN;
        END

        INSERT INTO Employees (EmployeeID, FirstName, LastName, Email, Salary, DepartmentID)
        VALUES (@EmployeeID, @FirstName, @LastName, @Email, @Salary, @DepartmentID);
    END TRY
    BEGIN CATCH
        INSERT INTO AuditLog (Action, ErrorMessage)
        VALUES ('AddEmployee', ERROR_MESSAGE());

        THROW;
    END CATCH
END;
GO

-- Test
-- EXEC AddEmployee 3, 'Bad', 'Salary', 'bad.salary@example.com', -100.00, 1;


/* =========================================================
   Question 4: Nested TRY...CATCH with RAISERROR
   ========================================================= */

CREATE PROCEDURE TransferEmployee
    @EmployeeID INT,
    @NewDepartmentID INT
AS
BEGIN
    BEGIN TRY
        BEGIN TRY
            IF NOT EXISTS (SELECT 1 FROM Departments WHERE DepartmentID = @NewDepartmentID)
            BEGIN
                RAISERROR ('Target department does not exist.', 16, 1);
            END

            UPDATE Employees
            SET DepartmentID = @NewDepartmentID
            WHERE EmployeeID = @EmployeeID;
        END TRY
        BEGIN CATCH
            -- Inner CATCH: log then re-raise to the outer block
            INSERT INTO AuditLog (Action, ErrorMessage)
            VALUES ('TransferEmployee (inner)', ERROR_MESSAGE());

            THROW;
        END CATCH
    END TRY
    BEGIN CATCH
        -- Outer CATCH: final handling / re-raise to caller
        INSERT INTO AuditLog (Action, ErrorMessage)
        VALUES ('TransferEmployee (outer)', ERROR_MESSAGE());

        THROW;
    END CATCH
END;
GO

-- Test
-- EXEC TransferEmployee @EmployeeID = 1, @NewDepartmentID = 99;


/* =========================================================
   Question 5: Logging All Errors in a Transaction
   ========================================================= */

CREATE PROCEDURE BatchInsertEmployees
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION;

        INSERT INTO Employees (EmployeeID, FirstName, LastName, Email, Salary, DepartmentID)
        VALUES (10, 'Alan', 'Turing', 'alan.turing@example.com', 7000.00, 3);

        INSERT INTO Employees (EmployeeID, FirstName, LastName, Email, Salary, DepartmentID)
        VALUES (11, 'Ada', 'Lovelace', 'ada.lovelace@example.com', 7200.00, 3);

        -- Simulate a failure: duplicate email of an existing row
        INSERT INTO Employees (EmployeeID, FirstName, LastName, Email, Salary, DepartmentID)
        VALUES (12, 'Dup', 'Row', 'alan.turing@example.com', 6800.00, 3);

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;

        INSERT INTO AuditLog (Action, ErrorMessage)
        VALUES ('BatchInsertEmployees', ERROR_MESSAGE());
    END CATCH
END;
GO

-- Test: no rows should be inserted (all-or-nothing) and one AuditLog row logged
EXEC BatchInsertEmployees;
SELECT * FROM Employees WHERE EmployeeID IN (10, 11, 12); -- expect no rows
SELECT * FROM AuditLog;
GO


/* =========================================================
   Question 6: Dynamic RAISERROR with Severity and State
   ========================================================= */

ALTER PROCEDURE AddEmployee
    @EmployeeID INT,
    @FirstName VARCHAR(50),
    @LastName VARCHAR(50),
    @Email VARCHAR(100),
    @Salary DECIMAL(10,2),
    @DepartmentID INT
AS
BEGIN
    BEGIN TRY
        IF @Salary < 0
        BEGIN
            -- Severe error: negative salary is invalid, stop execution
            RAISERROR ('Salary cannot be negative.', 16, 1);
            RETURN;
        END
        ELSE IF @Salary < 1000
        BEGIN
            -- Warning only: low salary, but still allow the insert
            RAISERROR ('Warning: Salary is unusually low.', 10, 1) WITH NOWAIT;
        END

        INSERT INTO Employees (EmployeeID, FirstName, LastName, Email, Salary, DepartmentID)
        VALUES (@EmployeeID, @FirstName, @LastName, @Email, @Salary, @DepartmentID);
    END TRY
    BEGIN CATCH
        INSERT INTO AuditLog (Action, ErrorMessage)
        VALUES ('AddEmployee', ERROR_MESSAGE());

        THROW;
    END CATCH
END;
GO

-- Test: severity 10 (warning) - row is still inserted
EXEC AddEmployee 20, 'Low', 'Salary', 'low.salary@example.com', 500.00, 1;

-- Test: severity 16 (error) - blocked, logged
-- EXEC AddEmployee 21, 'Neg', 'Salary', 'neg.salary@example.com', -50.00, 1;
GO
