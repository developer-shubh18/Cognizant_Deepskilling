namespace EngineeringConcepts.DesignPatterns.Exercise9_Command;

/*
 * Command Pattern
 * ----------------
 * Encapsulates a request (an action + its receiver) as an object, so
 * that the invoker (here: RemoteControl) doesn't need to know anything
 * about how the action is actually carried out. This decouples the
 * object that triggers an action from the object that performs it, and
 * makes it easy to support things like queuing, logging, or undo.
 */

public interface ICommand
{
    void Execute();
}

// Receiver: the object that actually knows how to perform the operations.
public class Light
{
    private readonly string _location;

    public Light(string location) => _location = location;

    public void TurnOn() => Console.WriteLine($"  [Light:{_location}] Turned ON.");
    public void TurnOff() => Console.WriteLine($"  [Light:{_location}] Turned OFF.");
}
