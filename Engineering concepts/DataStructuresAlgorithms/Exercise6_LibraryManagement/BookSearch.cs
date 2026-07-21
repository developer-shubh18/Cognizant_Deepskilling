namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise6_LibraryManagement;

/*
 * Linear search: checks each book in turn until a title matches.
 *   Time complexity: O(n). Works on any order (sorted or not).
 *
 * Binary search: repeatedly halves the search range.
 *   Time complexity: O(log n). Requires the books to be sorted by
 *   Title beforehand.
 */

public static class BookSearch
{
    public static Book? LinearSearchByTitle(List<Book> books, string title)
    {
        foreach (var book in books)
        {
            if (book.Title.Equals(title, StringComparison.OrdinalIgnoreCase))
                return book;
        }
        return null;
    }

    public static Book? BinarySearchByTitle(List<Book> sortedBooks, string title)
    {
        int low = 0, high = sortedBooks.Count - 1;

        while (low <= high)
        {
            int mid = low + (high - low) / 2;
            int comparison = string.Compare(sortedBooks[mid].Title, title, StringComparison.OrdinalIgnoreCase);

            if (comparison == 0)
                return sortedBooks[mid];
            if (comparison < 0)
                low = mid + 1;
            else
                high = mid - 1;
        }

        return null;
    }
}
