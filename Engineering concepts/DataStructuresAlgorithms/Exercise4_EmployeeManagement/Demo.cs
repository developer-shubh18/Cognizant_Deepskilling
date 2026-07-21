namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise4_EmployeeManagement;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Exercise 4: Employee Management System ==");

        var manager = new EmployeeArrayManager(capacity: 2); // small capacity to show resizing

        manager.Add(new Employee { EmployeeId = 1, Name = "John Doe", Position = "Developer", Salary = 60000m });
        manager.Add(new Employee { EmployeeId = 2, Name = "Jane Smith", Position = "Analyst", Salary = 55000m });
        manager.Add(new Employee { EmployeeId = 3, Name = "Mike Brown", Position = "Manager", Salary = 80000m }); // triggers resize

        Console.WriteLine("All employees:");
        manager.Traverse(e => Console.WriteLine("  " + e));

        var found = manager.Search(2);
        Console.WriteLine("\nSearch for id=2: " + (found?.ToString() ?? "not found"));

        manager.Delete(1);
        Console.WriteLine("\nAfter deleting id=1:");
        manager.Traverse(e => Console.WriteLine("  " + e));

        Console.WriteLine("""

            Analysis:
              Add:      O(1) amortized (occasional O(n) resize when full)
              Search:   O(n) - linear scan, since a plain array has no
                        index by EmployeeId
              Traverse: O(n) - must visit every element
              Delete:   O(n) - find the element, then shift all following
                        elements left to close the gap

              Limitations of arrays: fixed size (growth requires a costly
              copy), and O(n) search/delete unless the array is sorted
              (allowing binary search) or paired with an auxiliary index.
              Arrays are best when the dataset size is roughly known
              upfront and access is mostly by position/index. For
              frequent lookups by EmployeeId, a Dictionary<int, Employee>
              (as used in Exercise 1) would be more efficient.
            """);
        Console.WriteLine();
    }
}
