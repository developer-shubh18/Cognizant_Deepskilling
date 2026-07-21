namespace RetailInventory.Models;

// Lab 11: one-to-one relationship with Product (e.g. warranty info).
public class ProductDetail
{
    public int ProductDetailId { get; set; }
    public string WarrantyInfo { get; set; } = string.Empty;

    public int ProductId { get; set; }
    public Product? Product { get; set; }
}
