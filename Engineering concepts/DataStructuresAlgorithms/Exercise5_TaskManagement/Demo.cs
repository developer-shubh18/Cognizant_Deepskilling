namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise5_TaskManagement;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Exercise 5: Task Management System ==");

        var tasks = new TaskLinkedList();
        tasks.Add(new TaskItem { TaskId = 1, TaskName = "Design database schema", Status = "Done" });
        tasks.Add(new TaskItem { TaskId = 2, TaskName = "Implement API endpoints", Status = "In Progress" });
        tasks.Add(new TaskItem { TaskId = 3, TaskName = "Write unit tests", Status = "Pending" });

        Console.WriteLine("All tasks:");
        tasks.Traverse(t => Console.WriteLine("  " + t));

        var found = tasks.Search(2);
        Console.WriteLine("\nSearch for id=2: " + (found?.ToString() ?? "not found"));

        tasks.Delete(1);
        Console.WriteLine("\nAfter deleting id=1:");
        tasks.Traverse(t => Console.WriteLine("  " + t));

        Console.WriteLine("""

            Analysis:
              Add (at tail): O(n) here since we walk to find the tail
                (could be O(1) if we kept a tail pointer).
              Search:   O(n)
              Traverse: O(n)
              Delete:   O(n)

              Advantages of linked lists over arrays for dynamic data:
                - No fixed capacity; growing the list never requires a
                  bulk copy the way a full array does.
                - Inserting/removing a node once you're positioned at it
                  is O(1) (just relinking pointers), vs. an array which
                  needs an O(n) shift of subsequent elements.
              Trade-off: no O(1) random access by index, and slightly
              higher memory overhead per element (the Next pointer).
            """);
        Console.WriteLine();
    }
}
