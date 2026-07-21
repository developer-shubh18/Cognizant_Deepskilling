using System.ComponentModel.DataAnnotations;

namespace RetailInventory.Models;

// Grows across the labs:
//  - Lab 2:  Id, Name, Price, CategoryId, Category (one-to-many with Category)
//  - Lab 8:  StockQuantity
//  - Lab 11: ProductDetail (one-to-one), Tags (many-to-many)
//  - Lab 15: RowVersion (optimistic concurrency)
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal Price { get; set; }

    public int CategoryId { get; set; }
    public Category? Category { get; set; }

    public int StockQuantity { get; set; }

    public ProductDetail? ProductDetail { get; set; }

    public List<Tag> Tags { get; set; } = new();

    [Timestamp]
    public byte[]? RowVersion { get; set; }
}
