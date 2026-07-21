# Entity Framework Core 8.0

> Owner: Shubham Kumar
> Module: Entity Framework Core | Cognizant Deepskilling

Hands-on labs covering EF Core 8.0 ORM with SQL Server, implemented as a single evolving console application.

---

## Project

| Folder | Description |
|--------|-------------|
| `RetailInventory/` | Console app implementing all 15 EF Core labs on a Retail Inventory schema |

Full details → [RetailInventory/README.md](RetailInventory/README.md)

---

## Labs Overview

| Lab | Topic |
|-----|-------|
| 1 | ORM concepts, EF Core vs EF6 |
| 2 | Models + DbContext |
| 3 | CLI Migrations |
| 4 | Insert data |
| 5 | Retrieve data |
| 6 | Update and delete |
| 7 | LINQ queries |
| 8 | Schema change (`StockQuantity`) |
| 9 | Seed data with `HasData()` |
| 10 | Eager / explicit / lazy loading |
| 11 | One-to-one & many-to-many relationships |
| 12 | DTO projection |
| 13 | `AsNoTracking` + compiled queries |
| 14 | Bulk operations (`EFCore.BulkExtensions`) |
| 15 | Concurrency with `RowVersion` |

---

## Quick Start

```bash
cd EntityFramework/RetailInventory
dotnet restore
dotnet ef migrations add InitialCreate
dotnet ef database update
dotnet run
```

---

## Tech Stack

| Technology | Version |
|------------|---------|
| C# / .NET | 8.0 |
| EF Core | 8.0 |
| SQL Server | 2019+ |
| EFCore.BulkExtensions | — |
