namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise1_InventoryManagement;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Exercise 1: Inventory Management System ==");

        var inventory = new Inventory();
        inventory.AddProduct(new Product { ProductId = 1, ProductName = "Laptop", Quantity = 10, Price = 55000m });
        inventory.AddProduct(new Product { ProductId = 2, ProductName = "Mouse", Quantity = 100, Price = 500m });
        inventory.AddProduct(new Product { ProductId = 3, ProductName = "Keyboard", Quantity = 50, Price = 1200m });

        Console.WriteLine("Initial inventory:");
        foreach (var p in inventory.GetAll())
            Console.WriteLine("  " + p);

        inventory.UpdateProduct(2, newQuantity: 90, newPrice: 480m);
        Console.WriteLine("\nAfter updating Mouse (id=2): " + inventory.GetProduct(2));

        inventory.DeleteProduct(3);
        Console.WriteLine("\nAfter deleting Keyboard (id=3):");
        foreach (var p in inventory.GetAll())
            Console.WriteLine("  " + p);

        Console.WriteLine("""

            Analysis:
              Add/Update/Delete/Lookup by ProductId are all O(1) average
              case with Dictionary<int, Product>, versus O(n) with a plain
              List<Product> scanned linearly by id. The trade-off is that
              a Dictionary does not preserve insertion or sorted order,
              which is fine here since the warehouse looks products up by
              id, not by position.
            """);
        Console.WriteLine();
    }
}
