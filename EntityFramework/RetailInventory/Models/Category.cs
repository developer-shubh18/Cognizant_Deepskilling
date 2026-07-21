namespace RetailInventory.Models;

// Lab 2: Category side of the Category <-> Product one-to-many relationship.
public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    public List<Product> Products { get; set; } = new();
}
