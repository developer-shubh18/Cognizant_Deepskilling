namespace RetailInventory.Models;

// Lab 11: many-to-many with Product (e.g. "On Sale", "New Arrival").
// EF Core 8 configures the join table automatically - no join entity needed.
public class Tag
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    public List<Product> Products { get; set; } = new();
}
