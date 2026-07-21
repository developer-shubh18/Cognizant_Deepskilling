namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise2_ECommerceSearch;

public static class SearchAlgorithms
{
    /// <summary>
    /// Linear search over an unsorted array. Time complexity: O(n).
    /// Checks each element in turn until a match is found.
    /// </summary>
    public static int LinearSearch(Product[] products, string name)
    {
        for (int i = 0; i < products.Length; i++)
        {
            if (products[i].ProductName.Equals(name, StringComparison.OrdinalIgnoreCase))
                return i;
        }
        return -1;
    }

    /// <summary>
    /// Binary search over an array sorted by ProductName.
    /// Time complexity: O(log n). Repeatedly halves the search range.
    /// </summary>
    public static int BinarySearch(Product[] sortedProducts, string name)
    {
        int low = 0, high = sortedProducts.Length - 1;

        while (low <= high)
        {
            int mid = low + (high - low) / 2;
            int comparison = string.Compare(sortedProducts[mid].ProductName, name, StringComparison.OrdinalIgnoreCase);

            if (comparison == 0)
                return mid;
            if (comparison < 0)
                low = mid + 1;
            else
                high = mid - 1;
        }

        return -1;
    }
}
