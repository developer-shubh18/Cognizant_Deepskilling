namespace RetailInventory.Models;

// Lab 12: flat projection used to avoid circular-reference serialization
// issues when returning Product + Category data (e.g. from an API).
public class ProductDTO
{
    public string Name { get; set; } = string.Empty;
    public string CategoryName { get; set; } = string.Empty;
}
