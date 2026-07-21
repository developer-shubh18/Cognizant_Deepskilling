namespace EngineeringConcepts.DesignPatterns.Exercise5_Decorator;

/*
 * Decorator Pattern
 * ------------------
 * Attaches additional responsibilities to an object dynamically,
 * without modifying its class. Decorators wrap the original object and
 * implement the same interface, so they can be stacked/composed at
 * runtime - here, layering extra notification channels on top of a
 * base EmailNotifier.
 */

public interface INotifier
{
    void Send(string message);
}

public class EmailNotifier : INotifier
{
    public void Send(string message) => Console.WriteLine($"  [Email] {message}");
}
