/* =========================================================
   Employee Management System - SQL Server Cursor Exercises
   SOLUTION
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
(3, 'Bob', 'Johnson', 3, 5500.00, '2021-07-30');


/* =========================================================
   Exercise 1: Create a Cursor
   Goal: Iterate over all employees and print their details.
   ========================================================= */

DECLARE @EmployeeID INT, @FirstName VARCHAR(50), @LastName VARCHAR(50),
        @DepartmentID INT, @Salary DECIMAL(10,2), @JoinDate DATE;

DECLARE employee_cursor CURSOR FOR
    SELECT EmployeeID, FirstName, LastName, DepartmentID, Salary, JoinDate
    FROM Employees;

OPEN employee_cursor;

FETCH NEXT FROM employee_cursor
INTO @EmployeeID, @FirstName, @LastName, @DepartmentID, @Salary, @JoinDate;

WHILE @@FETCH_STATUS = 0
BEGIN
    PRINT 'EmployeeID: ' + CAST(@EmployeeID AS VARCHAR)
        + ', Name: ' + @FirstName + ' ' + @LastName
        + ', DepartmentID: ' + CAST(@DepartmentID AS VARCHAR)
        + ', Salary: ' + CAST(@Salary AS VARCHAR)
        + ', JoinDate: ' + CONVERT(VARCHAR, @JoinDate, 23);

    FETCH NEXT FROM employee_cursor
    INTO @EmployeeID, @FirstName, @LastName, @DepartmentID, @Salary, @JoinDate;
END;

CLOSE employee_cursor;
DEALLOCATE employee_cursor;
GO


/* =========================================================
   Exercise 2: Types of Cursors
   Goal: Declare STATIC, DYNAMIC, FORWARD_ONLY, and KEYSET cursors
         and compare their behavior.
   ========================================================= */

-- STATIC cursor: takes a snapshot at OPEN time; later changes to the
-- underlying data are NOT visible through the cursor.
DECLARE static_cursor CURSOR STATIC FOR
    SELECT EmployeeID, FirstName, LastName, DepartmentID, Salary, JoinDate
    FROM Employees;

-- DYNAMIC cursor: reflects all data changes (inserts/updates/deletes)
-- made to the underlying rows while the cursor is open.
DECLARE dynamic_cursor CURSOR DYNAMIC FOR
    SELECT EmployeeID, FirstName, LastName, DepartmentID, Salary, JoinDate
    FROM Employees;

-- FORWARD_ONLY cursor: can only FETCH NEXT (no scrolling backwards);
-- generally the fastest, most lightweight option.
DECLARE forward_only_cursor CURSOR FORWARD_ONLY FOR
    SELECT EmployeeID, FirstName, LastName, DepartmentID, Salary, JoinDate
    FROM Employees;

-- KEYSET cursor: membership and row order are fixed at OPEN time (like
-- STATIC), but updates to non-key columns made by other users ARE
-- visible; inserts made after opening are NOT visible, and deleted
-- rows show up as @@FETCH_STATUS = -2 when fetched.
DECLARE keyset_cursor CURSOR KEYSET FOR
    SELECT EmployeeID, FirstName, LastName, DepartmentID, Salary, JoinDate
    FROM Employees;

-- Example: open, fetch first row, close/deallocate each cursor
OPEN static_cursor;
FETCH NEXT FROM static_cursor;
CLOSE static_cursor;
DEALLOCATE static_cursor;

OPEN dynamic_cursor;
FETCH NEXT FROM dynamic_cursor;
CLOSE dynamic_cursor;
DEALLOCATE dynamic_cursor;

OPEN forward_only_cursor;
FETCH NEXT FROM forward_only_cursor;
CLOSE forward_only_cursor;
DEALLOCATE forward_only_cursor;

OPEN keyset_cursor;
FETCH NEXT FROM keyset_cursor;
CLOSE keyset_cursor;
DEALLOCATE keyset_cursor;
GO

/*
 Comparison summary:
 - STATIC:       Snapshot at open time. Cheapest to reason about;
                  no visibility of any later data changes. Scrollable.
 - DYNAMIC:      Most "live" - sees inserts, updates, deletes made by
                  anyone while cursor is open. Most resource-intensive.
 - FORWARD_ONLY:  Fastest/lightest; single direction (NEXT only);
                  can be combined with STATIC/DYNAMIC/KEYSET or used
                  as SQL Server's default "fast forward-only" cursor.
 - KEYSET:       Row membership/order fixed at open (via key values),
                  but sees updates to non-key column values made by
                  others; new inserts are invisible, deleted rows
                  appear as gaps (@@FETCH_STATUS = -2).
*/
