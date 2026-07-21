namespace EngineeringConcepts.DesignPatterns.Exercise1_Singleton;

/*
 * Singleton Pattern
 * ------------------
 * Ensures a class has only one instance throughout the application
 * lifecycle, and provides a global access point to it. Useful for
 * things like a shared logging utility, where having multiple
 * independent instances could cause inconsistent or interleaved output.
 *
 * C# implementation notes:
 *   - Private constructor prevents external instantiation.
 *   - A static, lazily-initialized field holds the single instance.
 *   - Lazy<T> gives thread-safe, on-demand initialization without
 *     manual locking.
 */

public sealed class Logger
{
    private static readonly Lazy<Logger> _instance = new(() => new Logger());

    public static Logger Instance => _instance.Value;

    private readonly List<string> _logEntries = new();

    // Private constructor: only this class can create an instance.
    private Logger()
    {
    }

    public void Log(string message)
    {
        var entry = $"[{DateTime.Now:HH:mm:ss}] {message}";
        _logEntries.Add(entry);
        Console.WriteLine(entry);
    }

    public int EntryCount => _logEntries.Count;
}
