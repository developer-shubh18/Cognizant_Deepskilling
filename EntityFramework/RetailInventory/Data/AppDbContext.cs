using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using RetailInventory.Models;

namespace RetailInventory.Data;

public class AppDbContext : DbContext
{
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<ProductDetail> ProductDetails => Set<ProductDetail>();
    public DbSet<Tag> Tags => Set<Tag>();

    // Lab 2: configure the connection. Reads from appsettings.json instead of
    // hardcoding the string directly in OnConfiguring.
    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        if (!optionsBuilder.IsConfigured)
        {
            var configuration = new ConfigurationBuilder()
                .SetBasePath(AppContext.BaseDirectory)
                .AddJsonFile("appsettings.json", optional: false)
                .Build();

            var connectionString = configuration.GetConnectionString("RetailInventoryDb");

            optionsBuilder.UseSqlServer(connectionString);

            // Lab 10 (optional): uncomment to enable lazy loading proxies.
            // Requires the Microsoft.EntityFrameworkCore.Proxies package and
            // navigation properties marked `virtual`.
            // optionsBuilder.UseLazyLoadingProxies().UseSqlServer(connectionString);
        }
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Lab 11: one-to-one Product <-> ProductDetail.
        modelBuilder.Entity<Product>()
            .HasOne(p => p.ProductDetail)
            .WithOne(pd => pd.Product)
            .HasForeignKey<ProductDetail>(pd => pd.ProductId);

        // Lab 11: many-to-many Product <-> Tag. EF Core 8 creates and manages
        // the join table automatically - no extra configuration required,
        // this call is here only to make the relationship explicit.
        modelBuilder.Entity<Product>()
            .HasMany(p => p.Tags)
            .WithMany(t => t.Products);

        // Lab 9: seed initial categories and products.
        // HasData requires literal values only - no navigation properties.
        modelBuilder.Entity<Category>().HasData(
            new Category { Id = 1, Name = "Electronics" },
            new Category { Id = 2, Name = "Groceries" }
        );

        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Name = "Smartphone", Price = 25000, CategoryId = 1, StockQuantity = 50 },
            new Product { Id = 2, Name = "Wheat Flour", Price = 800, CategoryId = 2, StockQuantity = 100 }
        );
    }
}
