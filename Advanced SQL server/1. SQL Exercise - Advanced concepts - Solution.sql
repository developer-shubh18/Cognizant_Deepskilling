/* =========================================================
   Advanced SQL Exercises for Online Retail Store - SOLUTION
   ========================================================= */

-- ---------- Schema ----------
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

-- ---------- Sample Data ----------
INSERT INTO Customers (CustomerID, Name, Region) VALUES
(1, 'Alice', 'North'),
(2, 'Bob', 'South'),
(3, 'Charlie', 'East'),
(4, 'David', 'West');

INSERT INTO Products (ProductID, ProductName, Category, Price) VALUES
(1, 'Laptop', 'Electronics', 1200.00),
(2, 'Smartphone', 'Electronics', 800.00),
(3, 'Tablet', 'Electronics', 600.00),
(4, 'Headphones', 'Accessories', 150.00),
(5, 'Monitor', 'Electronics', 300.00),
(6, 'Keyboard', 'Accessories', 50.00),
(7, 'Mouse', 'Accessories', 25.00),
(8, 'Desk Chair', 'Furniture', 220.00),
(9, 'Bookshelf', 'Furniture', 180.00),
(10, 'Standing Desk', 'Furniture', 450.00);

INSERT INTO Orders (OrderID, CustomerID, OrderDate) VALUES
(1, 1, '2025-01-05'),
(2, 2, '2025-01-12'),
(3, 3, '2025-01-18'),
(4, 4, '2025-01-22'),
(5, 1, '2025-02-03'),
(6, 2, '2025-02-10');

INSERT INTO OrderDetails (OrderDetailID, OrderID, ProductID, Quantity) VALUES
(1, 1, 1, 1),
(2, 1, 6, 2),
(3, 2, 2, 1),
(4, 3, 3, 2),
(5, 4, 4, 3),
(6, 5, 8, 1),
(7, 5, 9, 1),
(8, 6, 5, 2);


/* =========================================================
   Exercise 1: Ranking and Window Functions
   Goal: ROW_NUMBER(), RANK(), DENSE_RANK(), OVER(), PARTITION BY
   Find the top 3 most expensive products in each category.
   ========================================================= */

SELECT
    ProductID,
    ProductName,
    Category,
    Price,
    ROW_NUMBER() OVER (PARTITION BY Category ORDER BY Price DESC) AS RowNum,
    RANK()       OVER (PARTITION BY Category ORDER BY Price DESC) AS RankNum,
    DENSE_RANK() OVER (PARTITION BY Category ORDER BY Price DESC) AS DenseRankNum
FROM Products
ORDER BY Category, Price DESC;

-- Only the top 3 per category (using ROW_NUMBER to break ties uniquely)
WITH RankedProducts AS (
    SELECT
        ProductID,
        ProductName,
        Category,
        Price,
        ROW_NUMBER() OVER (PARTITION BY Category ORDER BY Price DESC) AS RowNum
    FROM Products
)
SELECT ProductID, ProductName, Category, Price, RowNum
FROM RankedProducts
WHERE RowNum <= 3
ORDER BY Category, RowNum;


/* =========================================================
   Exercise 2: GROUPING SETS, CUBE, ROLLUP
   Goal: Total quantity sold by Region and Category.
   ========================================================= */

-- Base join
-- Orders -> OrderDetails -> Products -> (Region comes from Customers via Orders)
-- GROUPING SETS: totals by Region, by Category, and by both
SELECT
    c.Region,
    p.Category,
    SUM(od.Quantity) AS TotalQuantity
FROM Orders o
JOIN Customers c   ON c.CustomerID = o.CustomerID
JOIN OrderDetails od ON od.OrderID = o.OrderID
JOIN Products p    ON p.ProductID = od.ProductID
GROUP BY GROUPING SETS (
    (c.Region, p.Category),
    (c.Region),
    (p.Category),
    ()
)
ORDER BY c.Region, p.Category;

-- ROLLUP: subtotals per Region, then grand total
SELECT
    c.Region,
    p.Category,
    SUM(od.Quantity) AS TotalQuantity
FROM Orders o
JOIN Customers c   ON c.CustomerID = o.CustomerID
JOIN OrderDetails od ON od.OrderID = o.OrderID
JOIN Products p    ON p.ProductID = od.ProductID
GROUP BY ROLLUP (c.Region, p.Category)
ORDER BY c.Region, p.Category;

-- CUBE: all combinations of Region and Category
SELECT
    c.Region,
    p.Category,
    SUM(od.Quantity) AS TotalQuantity
FROM Orders o
JOIN Customers c   ON c.CustomerID = o.CustomerID
JOIN OrderDetails od ON od.OrderID = o.OrderID
JOIN Products p    ON p.ProductID = od.ProductID
GROUP BY CUBE (c.Region, p.Category)
ORDER BY c.Region, p.Category;


/* =========================================================
   Exercise 3: CTEs and MERGE
   ========================================================= */

-- a) Recursive CTE to generate a calendar table for Jan 2025
WITH CalendarCTE AS (
    SELECT CAST('2025-01-01' AS DATE) AS CalendarDate
    UNION ALL
    SELECT DATEADD(DAY, 1, CalendarDate)
    FROM CalendarCTE
    WHERE CalendarDate < '2025-01-31'
)
SELECT CalendarDate
FROM CalendarCTE
OPTION (MAXRECURSION 100);

-- b) MERGE to update/insert product prices from a staging table
CREATE TABLE StagingProducts (
    ProductID INT PRIMARY KEY,
    ProductName VARCHAR(100),
    Category VARCHAR(50),
    Price DECIMAL(10, 2)
);

INSERT INTO StagingProducts (ProductID, ProductName, Category, Price) VALUES
(1, 'Laptop', 'Electronics', 1150.00),   -- price update
(2, 'Smartphone', 'Electronics', 820.00), -- price update
(11, 'Webcam', 'Accessories', 60.00);     -- new product

MERGE INTO Products AS target
USING StagingProducts AS source
    ON target.ProductID = source.ProductID
WHEN MATCHED THEN
    UPDATE SET
        target.ProductName = source.ProductName,
        target.Category    = source.Category,
        target.Price        = source.Price
WHEN NOT MATCHED BY TARGET THEN
    INSERT (ProductID, ProductName, Category, Price)
    VALUES (source.ProductID, source.ProductName, source.Category, source.Price);

SELECT * FROM Products ORDER BY ProductID;


/* =========================================================
   Exercise 4: PIVOT and UNPIVOT
   Goal: Monthly sales quantity per product, pivoted then unpivoted.
   ========================================================= */

-- Aggregate sales by Product and Month first
WITH MonthlySales AS (
    SELECT
        p.ProductName,
        DATENAME(MONTH, o.OrderDate) AS SalesMonth,
        SUM(od.Quantity) AS TotalQty
    FROM Orders o
    JOIN OrderDetails od ON od.OrderID = o.OrderID
    JOIN Products p      ON p.ProductID = od.ProductID
    GROUP BY p.ProductName, DATENAME(MONTH, o.OrderDate)
)
-- PIVOT: rows -> columns (one column per month)
SELECT ProductName, [January], [February]
FROM MonthlySales
PIVOT (
    SUM(TotalQty) FOR SalesMonth IN ([January], [February])
) AS PivotTable;

-- UNPIVOT: convert the pivoted data back into row format
WITH PivotedSales AS (
    SELECT ProductName, [January], [February]
    FROM (
        SELECT
            p.ProductName,
            DATENAME(MONTH, o.OrderDate) AS SalesMonth,
            od.Quantity
        FROM Orders o
        JOIN OrderDetails od ON od.OrderID = o.OrderID
        JOIN Products p      ON p.ProductID = od.ProductID
    ) src
    PIVOT (
        SUM(Quantity) FOR SalesMonth IN ([January], [February])
    ) AS pvt
)
SELECT ProductName, SalesMonth, TotalQty
FROM PivotedSales
UNPIVOT (
    TotalQty FOR SalesMonth IN ([January], [February])
) AS UnpivotTable;


/* =========================================================
   Exercise 5: Using CTE to Simplify a Query
   Goal: Customers who have placed more than 3 orders.
   (Sample data above has at most 2 orders/customer -- add more
   rows if you want non-empty results; query is correct as-is.)
   ========================================================= */

WITH CustomerOrderCounts AS (
    SELECT
        o.CustomerID,
        COUNT(o.OrderID) AS OrderCount
    FROM Orders o
    GROUP BY o.CustomerID
)
SELECT
    c.CustomerID,
    c.Name,
    coc.OrderCount
FROM CustomerOrderCounts coc
JOIN Customers c ON c.CustomerID = coc.CustomerID
WHERE coc.OrderCount > 3;
