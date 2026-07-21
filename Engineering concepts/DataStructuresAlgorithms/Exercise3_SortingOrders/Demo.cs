namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise3_SortingOrders;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Exercise 3: Sorting Customer Orders ==");

        var forBubble = new[]
        {
            new Order { OrderId = 1, CustomerName = "Alice", TotalPrice = 2500m },
            new Order { OrderId = 2, CustomerName = "Bob", TotalPrice = 800m },
            new Order { OrderId = 3, CustomerName = "Charlie", TotalPrice = 4200m },
            new Order { OrderId = 4, CustomerName = "David", TotalPrice = 150m },
            new Order { OrderId = 5, CustomerName = "Eva", TotalPrice = 3000m }
        };

        // Clone the same data for a fair comparison between the two algorithms
        var forQuick = forBubble.Select(o => new Order
        {
            OrderId = o.OrderId,
            CustomerName = o.CustomerName,
            TotalPrice = o.TotalPrice
        }).ToArray();

        Console.WriteLine("Original orders:");
        foreach (var o in forBubble) Console.WriteLine("  " + o);

        SortAlgorithms.BubbleSort(forBubble);
        Console.WriteLine("\nSorted with Bubble Sort (by TotalPrice ascending):");
        foreach (var o in forBubble) Console.WriteLine("  " + o);

        SortAlgorithms.QuickSort(forQuick);
        Console.WriteLine("\nSorted with Quick Sort (by TotalPrice ascending):");
        foreach (var o in forQuick) Console.WriteLine("  " + o);

        Console.WriteLine("""

            Analysis:
              Bubble Sort: O(n^2) average/worst case - compares and swaps
              adjacent elements repeatedly. Simple to write and reason
              about, but scales poorly: doubling the number of orders
              roughly quadruples the work.

              Quick Sort: O(n log n) average case - partitions around a
              pivot and recurses on each side. Scales much better for
              large numbers of orders, which is why it (or a similar
              O(n log n) algorithm like Merge Sort / Array.Sort in .NET,
              which uses an introspective sort) is generally preferred
              over Bubble Sort in production e-commerce systems where
              order volumes can be large and sorting happens frequently.
            """);
        Console.WriteLine();
    }
}
