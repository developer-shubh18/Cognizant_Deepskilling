# EF Core 8.0 Retail Inventory - Hands-On Labs

> Owner: Shubham Kumar

One evolving console app that implements all 15 labs from `EF Core 8.0 HOL.pdf`,
since the labs build on the same `RetailInventory` project rather than being
independent exercises. The **final** schema (with `StockQuantity`, `ProductDetail`,
`Tags`, and `RowVersion` already included) lives here; each lab's logic is a
separate method in `Program.cs`, run from a small console menu.

## Lab -> code map

| Lab | What it covers | Where |
|---|---|---|
| 1 | What is ORM, EF Core vs EF6, EF Core 8 features | Conceptual - see notes below |
| 2 | Models + DbContext | `Models/Category.cs`, `Models/Product.cs`, `Data/AppDbContext.cs` |
| 3 | EF Core CLI migrations | Run yourself - see "Getting it running" |
| 4 | Insert initial data | `Program.Lab4_InsertInitialData` |
| 5 | Retrieve data (Find/FirstOrDefault/ToListAsync) | `Program.Lab5_RetrieveData` |
| 6 | Update and delete | `Program.Lab6_UpdateAndDelete` |
| 7 | LINQ queries | `Program.Lab7_LinqQueries` |
| 8 | Schema change (add `StockQuantity`) | Already in `Models/Product.cs` - create the migration yourself |
| 9 | Seed data with `HasData()` | `AppDbContext.OnModelCreating` |
| 10 | Eager / explicit / lazy loading | `Program.Lab10_LoadingStrategies` |
| 11 | One-to-one & many-to-many relationships | `Models/ProductDetail.cs`, `Models/Tag.cs`, `AppDbContext.OnModelCreating`, `Program.Lab11_Relationships` |
| 12 | DTO projection to avoid circular refs | `Models/ProductDTO.cs`, `Program.Lab12_DtoProjection` |
| 13 | `AsNoTracking` + compiled queries | `Program.Lab13_TrackingAndCompiledQueries` |
| 14 | Bulk operations (`EFCore.BulkExtensions`) | `Program.Lab14_BulkOperations` |
| 15 | Concurrency with `RowVersion` | `Models/Product.cs` (`[Timestamp]`), `Program.Lab15_ConcurrencyHandling` |

## Lab 1 notes (conceptual - no code)

- **ORM**: maps C# classes to relational tables so you work with objects
  instead of hand-written SQL - gains: productivity, maintainability,
  abstraction from the underlying database.
- **EF Core vs EF6**: EF Core is cross-platform and lightweight, supports
  LINQ, async queries, and compiled queries; EF6 is Windows-only, more mature,
  less flexible.
- **EF Core 8 features used here**: automatic many-to-many join tables (Lab 11),
  compiled queries (Lab 13). JSON column mapping and interceptors are EF Core 8
  features not otherwise used in these labs.

## Getting it running

This was written and organized without a .NET SDK, SQL Server, or network
access available, so **none of it has been built, restored, or run**. To get
it going on your machine:

1. **Point at your database.** Edit the connection string in `appsettings.json`
   (defaults to LocalDB: `(localdb)\mssqllocaldb`). Update it if you're using
   a different SQL Server instance.

2. **Restore packages:**
   ```
   cd RetailInventory
   dotnet restore
   ```

3. **Install the EF Core CLI tool** (Lab 3), if you don't already have it:
   ```
   dotnet tool install --global dotnet-ef
   ```

4. **Create and apply the initial migration** (Lab 3 - this also creates the
   `StockQuantity` column from Lab 8, the `ProductDetail`/`Tag` tables from
   Lab 11, the seed data from Lab 9, and the `RowVersion` column from Lab 15,
   since they're already part of the model):
   ```
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```
   If you'd rather reproduce the labs' incremental migration history, split
   this into separate migrations as you enable each feature (e.g. add
   `StockQuantity` -> `dotnet ef migrations add AddStockQuantity`, then add the
   relationships -> `dotnet ef migrations add AddProductDetailAndTags`, etc.).

5. **Run it:**
   ```
   dotnet run
   ```
   and pick a lab number from the menu. Run them in order (4, 5, 6, ...) the
   first time, since later labs assume earlier ones have inserted data.

## Notes on Lab 14 (EFCore.BulkExtensions)

`EFCore.BulkExtensions` is free for the core bulk operations used here
(`BulkUpdateAsync`); some advanced features are licensed. See the
[project's repo](https://github.com/borisdj/EFCore.BulkExtensions) if
`dotnet restore` reports a licensing issue for your SQL Server edition.

## Note on Lab 13's compiled query

The hands-on doc's pseudo-code for the compiled query didn't quite match
valid C# (garbled by a PDF-to-text conversion). The corrected, compilable
version is in `Program.cs`:

```csharp
private static readonly Func<AppDbContext, decimal, IAsyncEnumerable<Product>> _expensiveProductsQuery =
    EF.CompileAsyncQuery((AppDbContext ctx, decimal price) =>
        ctx.Products.Where(p => p.Price > price));
```
