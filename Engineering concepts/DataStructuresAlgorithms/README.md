# Data Structures & Algorithms — C# .NET

> Owner: Shubham Kumar
> Module: Engineering Concepts | Cognizant Deepskilling

7 exercises covering core data structures and algorithm design in C# (.NET 8). Each exercise is a self-contained folder with a `Demo.cs` entry point.

---

## Exercises

| # | Folder | Topic | Data Structure | Key Complexity |
|---|--------|-------|---------------|----------------|
| 1 | `Exercise1_InventoryManagement` | Inventory CRUD | `Dictionary<int, Product>` | Add / Update / Delete / Lookup — O(1) avg |
| 2 | `Exercise2_ECommerceSearch` | Product Search | Array | Linear Search O(n) · Binary Search O(log n) |
| 3 | `Exercise3_SortingOrders` | Order Sorting | Array | Bubble Sort O(n²) · Quick Sort O(n log n) |
| 4 | `Exercise4_EmployeeManagement` | Employee CRUD | Custom resizable array | Add O(1) amortized · Search / Delete O(n) |
| 5 | `Exercise5_TaskManagement` | Task CRUD | Singly Linked List | Add O(n) · Search / Delete O(n) |
| 6 | `Exercise6_LibraryManagement` | Book Search | `List<Book>` | Linear Search O(n) · Binary Search O(log n) |
| 7 | `Exercise7_FinancialForecasting` | Future Value | Recursion + Memoization | Recursive O(n) · Memoized O(1) repeat · Iterative O(n) O(1) space |

---

## Algorithm Notes

### Searching
- Linear Search — scans every element; works on unsorted data; O(n)
- Binary Search — halves the range each step; requires sorted data; O(log n)

### Sorting
- Bubble Sort — swaps adjacent elements; simple but slow; O(n²)
- Quick Sort — divide-and-conquer with pivot; fast in practice; O(n log n) avg

### Recursion vs Iteration (Exercise 7)
- Recursive — clean and readable; O(n) stack space; risk of `StackOverflowException` for large inputs
- Memoized — caches results; O(1) for repeated calls
- Iterative — O(1) space; safest for large `years` values

---

## How to Run

```bash
cd "Engineering concepts"
dotnet run
```

---

## Tech Stack

| Technology | Version |
|------------|---------|
| C# | 12 |
| .NET | 8.0 |
