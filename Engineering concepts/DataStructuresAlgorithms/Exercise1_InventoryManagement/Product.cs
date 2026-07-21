namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise1_InventoryManagement;

/*
 * Exercise 1: Inventory Management System
 * ----------------------------------------
 * Why data structures/algorithms matter here:
 *   A warehouse can hold thousands of SKUs. The data structure chosen
 *   directly determines how fast we can add, update, delete, and look
 *   up a product. A Dictionary<TKey, TValue> (hash map) gives O(1)
 *   average-case add/update/delete/lookup by ProductId, which beats a
 *   List<T> (O(n) lookup/delete via linear scan for an arbitrary id).
 *
 * Chosen data structure: Dictionary<int, Product>, keyed by ProductId.
 */

public class Product
{
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public decimal Price { get; set; }

    public override string ToString() =>
        $"[{ProductId}] {ProductName} | Qty: {Quantity} | Price: {Price:C}";
}
