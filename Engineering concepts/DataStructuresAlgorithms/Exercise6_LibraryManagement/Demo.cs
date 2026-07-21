namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise6_LibraryManagement;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Exercise 6: Library Management System ==");

        var books = new List<Book>
        {
            new() { BookId = 1, Title = "Clean Code", Author = "Robert C. Martin" },
            new() { BookId = 2, Title = "The Pragmatic Programmer", Author = "Andrew Hunt" },
            new() { BookId = 3, Title = "Design Patterns", Author = "Gang of Four" },
            new() { BookId = 4, Title = "Refactoring", Author = "Martin Fowler" }
        };

        var linearResult = BookSearch.LinearSearchByTitle(books, "Refactoring");
        Console.WriteLine("Linear search for \"Refactoring\": " + (linearResult?.ToString() ?? "not found"));

        var sortedBooks = books.OrderBy(b => b.Title, StringComparer.OrdinalIgnoreCase).ToList();
        Console.WriteLine("\nSorted by title for binary search: " + string.Join(", ", sortedBooks.Select(b => b.Title)));

        var binaryResult = BookSearch.BinarySearchByTitle(sortedBooks, "Refactoring");
        Console.WriteLine("Binary search for \"Refactoring\": " + (binaryResult?.ToString() ?? "not found"));

        Console.WriteLine("""

            Analysis:
              Linear search: O(n) - fine for a small library catalog or
              one-off, unsorted lookups.
              Binary search: O(log n) - much faster once the catalog
              grows large, but requires the list to be kept sorted by
              title (or a title index/B-tree, which is effectively what
              a real database index provides).

              Use linear search for small collections or when the data
              changes so often that keeping it sorted isn't worth the
              cost. Use binary search (or a proper index) once the
              catalog is large and read-heavy, which is typical for a
              library system.
            """);
        Console.WriteLine();
    }
}
