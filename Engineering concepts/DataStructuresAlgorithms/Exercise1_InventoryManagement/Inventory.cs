namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise1_InventoryManagement;

public class Inventory
{
    // Dictionary gives O(1) average time for Add / Update / Delete / Lookup by key.
    private readonly Dictionary<int, Product> _products = new();

    /// <summary>Time complexity: O(1) average.</summary>
    public void AddProduct(Product product)
    {
        if (_products.ContainsKey(product.ProductId))
            throw new InvalidOperationException($"Product {product.ProductId} already exists.");

        _products[product.ProductId] = product;
    }

    /// <summary>Time complexity: O(1) average.</summary>
    public void UpdateProduct(int productId, int newQuantity, decimal newPrice)
    {
        if (!_products.TryGetValue(productId, out var product))
            throw new KeyNotFoundException($"Product {productId} not found.");

        product.Quantity = newQuantity;
        product.Price = newPrice;
    }

    /// <summary>Time complexity: O(1) average.</summary>
    public void DeleteProduct(int productId)
    {
        if (!_products.Remove(productId))
            throw new KeyNotFoundException($"Product {productId} not found.");
    }

    /// <summary>Time complexity: O(1) average.</summary>
    public Product? GetProduct(int productId) =>
        _products.TryGetValue(productId, out var product) ? product : null;

    public IEnumerable<Product> GetAll() => _products.Values;
}
