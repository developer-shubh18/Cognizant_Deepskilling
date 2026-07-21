namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise2_ECommerceSearch;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Exercise 2: E-commerce Platform Search Function ==");

        // Array for linear search (arbitrary order)
        var products = new[]
        {
            new Product { ProductId = 1, ProductName = "Tablet", Category = "Electronics" },
            new Product { ProductId = 2, ProductName = "Headphones", Category = "Accessories" },
            new Product { ProductId = 3, ProductName = "Laptop", Category = "Electronics" },
            new Product { ProductId = 4, ProductName = "Charger", Category = "Accessories" },
            new Product { ProductId = 5, ProductName = "Smartphone", Category = "Electronics" }
        };

        int linearIndex = SearchAlgorithms.LinearSearch(products, "Laptop");
        Console.WriteLine(linearIndex >= 0
            ? $"Linear search found: {products[linearIndex]}"
            : "Linear search: not found");

        // Sorted array (by ProductName) for binary search
        var sortedProducts = products.OrderBy(p => p.ProductName, StringComparer.OrdinalIgnoreCase).ToArray();
        Console.WriteLine("\nSorted for binary search: " + string.Join(", ", sortedProducts.Select(p => p.ProductName)));

        int binaryIndex = SearchAlgorithms.BinarySearch(sortedProducts, "Laptop");
        Console.WriteLine(binaryIndex >= 0
            ? $"Binary search found: {sortedProducts[binaryIndex]}"
            : "Binary search: not found");

        Console.WriteLine("""

            Analysis:
              Linear search: O(n) - checks every element in the worst case;
              works on unsorted data, no setup cost.
              Binary search: O(log n) - much faster for large n, but the
              data must be sorted first (sorting itself costs O(n log n)
              once, then each subsequent search is O(log n)).

              For an e-commerce platform with a large, mostly-static
              catalog that is searched far more often than it changes,
              keeping the catalog sorted (or indexed) and using binary
              search (or a proper search index/database index) is far
              more scalable than linear search.
            """);
        Console.WriteLine();
    }
}
