namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise3_SortingOrders;

/*
 * Sorting algorithms overview (as required by the exercise):
 *
 *   Bubble Sort:    Repeatedly swaps adjacent out-of-order elements.
 *                   Time: O(n^2) average/worst, O(n) best (already sorted).
 *                   Simple but inefficient for large datasets.
 *
 *   Insertion Sort: Builds the sorted array one element at a time by
 *                   inserting each new element into its correct position.
 *                   Time: O(n^2) average/worst, O(n) best. Efficient for
 *                   small or nearly-sorted datasets.
 *
 *   Quick Sort:     Divide-and-conquer; picks a pivot, partitions the
 *                   array around it, then recursively sorts partitions.
 *                   Time: O(n log n) average, O(n^2) worst (rare, with a
 *                   poor pivot choice). Generally the fastest in practice.
 *
 *   Merge Sort:     Divide-and-conquer; splits the array in half,
 *                   recursively sorts each half, then merges them.
 *                   Time: O(n log n) always (stable, predictable), but
 *                   uses O(n) extra space for merging.
 */

public static class SortAlgorithms
{
    /// <summary>Bubble Sort by TotalPrice ascending. Time: O(n^2).</summary>
    public static void BubbleSort(Order[] orders)
    {
        int n = orders.Length;
        for (int i = 0; i < n - 1; i++)
        {
            bool swapped = false;
            for (int j = 0; j < n - i - 1; j++)
            {
                if (orders[j].TotalPrice > orders[j + 1].TotalPrice)
                {
                    (orders[j], orders[j + 1]) = (orders[j + 1], orders[j]);
                    swapped = true;
                }
            }
            if (!swapped) break; // already sorted, stop early
        }
    }

    /// <summary>Quick Sort by TotalPrice ascending. Time: O(n log n) average.</summary>
    public static void QuickSort(Order[] orders) => QuickSort(orders, 0, orders.Length - 1);

    private static void QuickSort(Order[] orders, int low, int high)
    {
        if (low < high)
        {
            int pivotIndex = Partition(orders, low, high);
            QuickSort(orders, low, pivotIndex - 1);
            QuickSort(orders, pivotIndex + 1, high);
        }
    }

    private static int Partition(Order[] orders, int low, int high)
    {
        decimal pivot = orders[high].TotalPrice;
        int i = low - 1;

        for (int j = low; j < high; j++)
        {
            if (orders[j].TotalPrice <= pivot)
            {
                i++;
                (orders[i], orders[j]) = (orders[j], orders[i]);
            }
        }

        (orders[i + 1], orders[high]) = (orders[high], orders[i + 1]);
        return i + 1;
    }
}
