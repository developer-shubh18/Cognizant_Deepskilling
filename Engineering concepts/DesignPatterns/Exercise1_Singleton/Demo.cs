namespace EngineeringConcepts.DesignPatterns.Exercise1_Singleton;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 1: Singleton Pattern ==");

        var logger1 = Logger.Instance;
        logger1.Log("Application started.");

        var logger2 = Logger.Instance;
        logger2.Log("Processing request.");

        // Prove that logger1 and logger2 are the SAME instance
        bool sameInstance = ReferenceEquals(logger1, logger2);
        Console.WriteLine($"\nlogger1 and logger2 are the same instance: {sameInstance}");
        Console.WriteLine($"Total log entries recorded (via one shared instance): {Logger.Instance.EntryCount}");
        Console.WriteLine();
    }
}
