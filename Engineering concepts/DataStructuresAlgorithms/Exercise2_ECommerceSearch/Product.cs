namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise2_ECommerceSearch;

/*
 * Exercise 2: E-commerce Platform Search Function
 * -------------------------------------------------
 * Big O notation describes how an algorithm's running time (or space)
 * grows as the input size n grows, ignoring constant factors. It lets us
 * compare algorithms independent of hardware.
 *
 *   Linear Search:  Best O(1), Average O(n), Worst O(n)
 *   Binary Search:  Best O(1), Average O(log n), Worst O(log n)
 *                   (requires the data to be sorted first)
 */

public class Product
{
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;

    public override string ToString() => $"[{ProductId}] {ProductName} ({Category})";
}
