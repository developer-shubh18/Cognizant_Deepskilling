
-- Database Schema
CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY,
    Name VARCHAR(100),
    Region VARCHAR(50)
);

CREATE TABLE Products (
    ProductID INT PRIMARY KEY,
    ProductName VARCHAR(100),
    Category VARCHAR(50),
    Price DECIMAL(10, 2)
);

CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT,
    OrderDate DATE,
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

CREATE TABLE OrderDetails (
    OrderDetailID INT PRIMARY KEY,
    OrderID INT,
    ProductID INT,
    Quantity INT,
    FOREIGN KEY (OrderID) REFERENCES Orders(OrderID),
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
);

-- Sample Data
INSERT INTO Customers (CustomerID, Name, Region) VALUES
(1, 'Alice', 'North'),
(2, 'Bob', 'South'),
(3, 'Charlie', 'East'),
(4, 'David', 'West');

INSERT INTO Products (ProductID, ProductName, Category, Price) VALUES
(1, 'Laptop', 'Electronics', 1200.00),
(2, 'Smartphone', 'Electronics', 800.00),
(3, 'Tablet', 'Electronics', 600.00),
(4, 'Headphones', 'Accessories', 150.00);

INSERT INTO Orders (OrderID, CustomerID, OrderDate) VALUES
(1, 1, '2023-01-15'),
(2, 2, '2023-02-20'),
(3, 3, '2023-03-25'),
(4, 4, '2023-04-30');

INSERT INTO OrderDetails (OrderDetailID, OrderID, ProductID, Quantity) VALUES
(1, 1, 1, 1),
(2, 2, 2, 2),
(3, 3, 3, 1),
(4, 4, 4, 3);

-- ==============================================================
-- Exercise 1: Creating a Non-Clustered Index
-- Goal: Create a non-clustered index on ProductName in Products
--       and compare query execution time before/after.
-- ==============================================================

-- Step 1: Query to fetch product details before index creation
-- (Turn on actual/estimated execution plan or SET STATISTICS TIME/IO ON
--  in SSMS to compare before vs. after.)
SET STATISTICS TIME ON;
SET STATISTICS IO ON;

SELECT * FROM Products WHERE ProductName = 'Laptop';

-- Step 2: Create a non-clustered index on ProductName
CREATE NONCLUSTERED INDEX IX_Products_ProductName
ON Products (ProductName);

-- Step 3: Query to fetch product details after index creation
-- Execution should now use an Index Seek instead of a Table Scan.
SELECT * FROM Products WHERE ProductName = 'Laptop';

SET STATISTICS TIME OFF;
SET STATISTICS IO OFF;


-- ==============================================================
-- Exercise 2: Creating a Clustered Index
-- Goal: Create a clustered index on OrderDate in Orders
--       and compare query execution time before/after.
-- Note: Orders already has a PRIMARY KEY (OrderID), which by default
--       creates a CLUSTERED index. A table can only have ONE clustered
--       index, so we must drop the existing one first (the PK is
--       converted to a NONCLUSTERED constraint instead).
-- ==============================================================

-- Step 1: Query to fetch orders before index creation
SELECT * FROM Orders WHERE OrderDate = '2023-01-15';

-- Step 2: Create a clustered index on OrderDate
-- Drop the default clustered PK index and recreate it as nonclustered,
-- then create the clustered index on OrderDate.
ALTER TABLE Orders DROP CONSTRAINT PK__Orders__C3905BAF0A124613; -- name varies; find actual name via:
-- SELECT name FROM sys.key_constraints WHERE parent_object_id = OBJECT_ID('Orders');

ALTER TABLE Orders ADD CONSTRAINT PK_Orders PRIMARY KEY NONCLUSTERED (OrderID);

CREATE CLUSTERED INDEX IX_Orders_OrderDate
ON Orders (OrderDate);

-- Step 3: Query to fetch orders after index creation
SELECT * FROM Orders WHERE OrderDate = '2023-01-15';


-- ==============================================================
-- Exercise 3: Creating a Composite Index
-- Goal: Composite index on CustomerID + OrderDate in Orders.
-- ==============================================================

-- Step 1: Query to fetch orders before index creation
SELECT * FROM Orders WHERE CustomerID = 1 AND OrderDate = '2023-01-15';

-- Step 2: Create a composite index on CustomerID and OrderDate
CREATE NONCLUSTERED INDEX IX_Orders_CustomerID_OrderDate
ON Orders (CustomerID, OrderDate);

-- Step 3: Query to fetch orders after index creation
SELECT * FROM Orders WHERE CustomerID = 1 AND OrderDate = '2023-01-15';

/*
 NOTE on Exercise 2's constraint name:
 SQL Server auto-generates PK constraint names (e.g. PK__Orders__...).
 Before running the DROP CONSTRAINT line, look up the actual name with:

   SELECT name
   FROM sys.key_constraints
   WHERE parent_object_id = OBJECT_ID('Orders');

 and substitute it into the ALTER TABLE ... DROP CONSTRAINT statement.
 Alternatively, name the constraint explicitly when creating the table
 (e.g. CONSTRAINT PK_Orders PRIMARY KEY (OrderID)) to avoid this lookup.
*/
