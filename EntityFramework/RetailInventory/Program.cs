using System.Diagnostics;
using EFCore.BulkExtensions;
using Microsoft.EntityFrameworkCore;
using RetailInventory.Data;
using RetailInventory.Models;

namespace RetailInventory;

// Guided hands-on for EF Core 8.0 - each LabN_... method below corresponds to
// one lab from "EF Core 8.0 HOL.pdf". Labs 1, 3, 8, 9 and 11 are mostly
// conceptual / schema / CLI steps and are covered in README.md and in the
// model + OnModelCreating configuration instead of a runnable method.
public static class Program
{
    public static async Task Main(string[] args)
    {
        while (true)
        {
            Console.WriteLine();
            Console.WriteLine("=== EF Core 8.0 Retail Inventory - Hands-On Labs ===");
            Console.WriteLine(" 4  - Insert initial data (AddRangeAsync)");
            Console.WriteLine(" 5  - Retrieve data (ToListAsync / FindAsync / FirstOrDefaultAsync)");
            Console.WriteLine(" 6  - Update and delete records");
            Console.WriteLine(" 7  - LINQ queries (Where / OrderBy / Select DTO)");
            Console.WriteLine("10  - Eager vs explicit loading");
            Console.WriteLine("11  - One-to-one and many-to-many relationships");
            Console.WriteLine("12  - Project into DTOs (avoid circular references)");
            Console.WriteLine("13  - AsNoTracking and compiled queries");
            Console.WriteLine("14  - Bulk operations (EFCore.BulkExtensions)");
            Console.WriteLine("15  - Concurrency handling with RowVersion");
            Console.WriteLine(" 0  - Exit");
            Console.Write("Choose a lab: ");

            string? choice = Console.ReadLine();
            Console.WriteLine();

            try
            {
                switch (choice)
                {
                    case "4": await Lab4_InsertInitialData(); break;
                    case "5": await Lab5_RetrieveData(); break;
                    case "6": await Lab6_UpdateAndDelete(); break;
                    case "7": await Lab7_LinqQueries(); break;
                    case "10": await Lab10_LoadingStrategies(); break;
                    case "11": await Lab11_Relationships(); break;
                    case "12": await Lab12_DtoProjection(); break;
                    case "13": await Lab13_TrackingAndCompiledQueries(); break;
                    case "14": await Lab14_BulkOperations(); break;
                    case "15": await Lab15_ConcurrencyHandling(); break;
                    case "0": return;
                    default: Console.WriteLine("Unknown option."); break;
                }
            }
            catch (Exception ex)
            {
                // Most likely cause: no SQL Server / LocalDB reachable yet, or
                // migrations haven't been applied. See README.md "Getting it
                // running" section.
                Console.WriteLine($"Lab failed: {ex.GetType().Name}: {ex.Message}");
            }
        }
    }

    // Lab 4: Inserting Initial Data into the Database
    private static async Task Lab4_InsertInitialData()
    {
        using var context = new AppDbContext();

        var electronics = new Category { Name = "Electronics" };
        var groceries = new Category { Name = "Groceries" };

        await context.Categories.AddRangeAsync(electronics, groceries);

        var product1 = new Product { Name = "Laptop", Price = 75000, Category = electronics, StockQuantity = 20 };
        var product2 = new Product { Name = "Rice Bag", Price = 1200, Category = groceries, StockQuantity = 200 };

        await context.Products.AddRangeAsync(product1, product2);
        await context.SaveChangesAsync();

        Console.WriteLine($"Inserted categories: {electronics.Name}, {groceries.Name}");
        Console.WriteLine($"Inserted products: {product1.Name}, {product2.Name}");
    }

    // Lab 5: Retrieving Data from the Database
    private static async Task Lab5_RetrieveData()
    {
        using var context = new AppDbContext();

        var products = await context.Products.ToListAsync();
        foreach (var p in products)
            Console.WriteLine($"{p.Name} - Rs.{p.Price}");

        var product = await context.Products.FindAsync(1);
        Console.WriteLine($"Found by id 1: {product?.Name}");

        var expensive = await context.Products.FirstOrDefaultAsync(p => p.Price > 50000);
        Console.WriteLine($"First expensive product (> 50000): {expensive?.Name}");
    }

    // Lab 6: Updating and Deleting Records
    private static async Task Lab6_UpdateAndDelete()
    {
        using var context = new AppDbContext();

        var product = await context.Products.FirstOrDefaultAsync(p => p.Name == "Laptop");
        if (product != null)
        {
            product.Price = 70000;
            await context.SaveChangesAsync();
            Console.WriteLine($"Updated {product.Name} price to {product.Price}");
        }

        var toDelete = await context.Products.FirstOrDefaultAsync(p => p.Name == "Rice Bag");
        if (toDelete != null)
        {
            context.Products.Remove(toDelete);
            await context.SaveChangesAsync();
            Console.WriteLine($"Deleted {toDelete.Name}");
        }
    }

    // Lab 7: Writing Queries with LINQ
    private static async Task Lab7_LinqQueries()
    {
        using var context = new AppDbContext();

        var filtered = await context.Products
            .Where(p => p.Price > 1000)
            .OrderByDescending(p => p.Price)
            .ToListAsync();

        Console.WriteLine("Products over 1000, most expensive first:");
        foreach (var p in filtered)
            Console.WriteLine($"  {p.Name} - {p.Price}");

        var productSummaries = await context.Products
            .Select(p => new { p.Name, p.Price })
            .ToListAsync();

        Console.WriteLine("Name/Price projection:");
        foreach (var p in productSummaries)
            Console.WriteLine($"  {p.Name}: {p.Price}");
    }

    // Lab 10: Eager, Lazy, and Explicit Loading
    private static async Task Lab10_LoadingStrategies()
    {
        using var context = new AppDbContext();

        // Eager loading - Category comes back with each Product in one query.
        var products = await context.Products
            .Include(p => p.Category)
            .ToListAsync();

        Console.WriteLine("Eager loaded:");
        foreach (var p in products)
            Console.WriteLine($"  {p.Name} -> {p.Category?.Name}");

        // Explicit loading - load the related Category only when asked for.
        var first = await context.Products.FirstAsync();
        await context.Entry(first).Reference(p => p.Category).LoadAsync();

        Console.WriteLine($"Explicitly loaded category for {first.Name}: {first.Category?.Name}");

        // Lazy loading is intentionally not wired up here - see the commented
        // UseLazyLoadingProxies() line in AppDbContext.OnConfiguring and mark
        // navigation properties `virtual` if you want to enable it.
    }

    // Lab 11: Configuring One-to-One and Many-to-Many Relationships
    private static async Task Lab11_Relationships()
    {
        using var context = new AppDbContext();

        var product = await context.Products.FirstOrDefaultAsync();
        if (product == null)
        {
            Console.WriteLine("No products found - run Lab 4 first.");
            return;
        }

        // One-to-one: attach a ProductDetail.
        if (await context.ProductDetails.FirstOrDefaultAsync(pd => pd.ProductId == product.Id) is null)
        {
            context.ProductDetails.Add(new ProductDetail
            {
                ProductId = product.Id,
                WarrantyInfo = "1 year manufacturer warranty"
            });
        }

        // Many-to-many: tag the product. EF Core 8 manages the join table automatically.
        var onSaleTag = await context.Tags.FirstOrDefaultAsync(t => t.Name == "On Sale")
                        ?? new Tag { Name = "On Sale" };

        if (!product.Tags.Any(t => t.Name == onSaleTag.Name))
            product.Tags.Add(onSaleTag);

        await context.SaveChangesAsync();

        var reloaded = await context.Products
            .Include(p => p.ProductDetail)
            .Include(p => p.Tags)
            .FirstAsync(p => p.Id == product.Id);

        Console.WriteLine($"{reloaded.Name} warranty: {reloaded.ProductDetail?.WarrantyInfo}");
        Console.WriteLine($"{reloaded.Name} tags: {string.Join(", ", reloaded.Tags.Select(t => t.Name))}");
    }

    // Lab 12: Navigating Circular References (via DTO projection)
    private static async Task Lab12_DtoProjection()
    {
        using var context = new AppDbContext();

        var productDTOs = await context.Products
            .Select(p => new ProductDTO
            {
                Name = p.Name,
                CategoryName = p.Category!.Name
            })
            .ToListAsync();

        Console.WriteLine("Product DTOs (safe to serialize - no circular refs):");
        foreach (var dto in productDTOs)
            Console.WriteLine($"  {dto.Name} ({dto.CategoryName})");

        // Alternative mentioned in the hands-on: put [JsonIgnore] on the
        // navigation property you don't want serialized back out, e.g.
        // on Product.Category or Category.Products, instead of projecting.
    }

    // Lab 13: Query Caching and Tracking Behavior
    private static readonly Func<AppDbContext, decimal, IAsyncEnumerable<Product>> _expensiveProductsQuery =
        EF.CompileAsyncQuery((AppDbContext ctx, decimal price) =>
            ctx.Products.Where(p => p.Price > price));

    private static async Task Lab13_TrackingAndCompiledQueries()
    {
        using var context = new AppDbContext();

        // AsNoTracking - for read-only reports, skips EF's change tracking overhead.
        var products = await context.Products
            .AsNoTracking()
            .ToListAsync();
        Console.WriteLine($"Read {products.Count} products with AsNoTracking.");

        // Compiled query - the LINQ expression is compiled once and reused,
        // avoiding re-translation to SQL on every call.
        var result = new List<Product>();
        await foreach (var product in _expensiveProductsQuery(context, 10000m))
            result.Add(product);

        Console.WriteLine($"Compiled query found {result.Count} product(s) over 10000.");
    }

    // Lab 14: Batch Processing and Bulk Operations
    private static async Task Lab14_BulkOperations()
    {
        using var context = new AppDbContext();

        var productList = await context.Products.ToListAsync();
        foreach (var p in productList)
            p.StockQuantity += 10;

        // Bulk update - one round trip regardless of how many rows.
        var bulkStopwatch = Stopwatch.StartNew();
        await context.BulkUpdateAsync(productList);
        bulkStopwatch.Stop();
        Console.WriteLine($"BulkUpdateAsync for {productList.Count} products: {bulkStopwatch.ElapsedMilliseconds} ms");

        // Compare with regular SaveChangesAsync - one round trip per changed row.
        foreach (var p in productList)
            p.StockQuantity += 1;

        var normalStopwatch = Stopwatch.StartNew();
        await context.SaveChangesAsync();
        normalStopwatch.Stop();
        Console.WriteLine($"SaveChangesAsync for {productList.Count} products: {normalStopwatch.ElapsedMilliseconds} ms");
    }

    // Lab 15: Handling Concurrency with RowVersion
    private static async Task Lab15_ConcurrencyHandling()
    {
        using var contextA = new AppDbContext();
        using var contextB = new AppDbContext();

        var productA = await contextA.Products.FirstOrDefaultAsync();
        var productB = await contextB.Products.FirstOrDefaultAsync();

        if (productA == null || productB == null)
        {
            Console.WriteLine("No products found - run Lab 4 first.");
            return;
        }

        // Simulate two employees loading the same product, then both saving.
        productA.StockQuantity -= 1;
        await contextA.SaveChangesAsync();
        Console.WriteLine("First update succeeded.");

        try
        {
            productB.StockQuantity -= 1;
            await contextB.SaveChangesAsync();
            Console.WriteLine("Second update succeeded (no conflict).");
        }
        catch (DbUpdateConcurrencyException)
        {
            Console.WriteLine("Concurrency conflict detected - contextB's RowVersion was stale.");
        }
    }
}
