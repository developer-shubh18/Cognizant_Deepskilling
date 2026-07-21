namespace EngineeringConcepts.DesignPatterns.Exercise9_Command;

// Invoker: holds a command and triggers it, without knowing what it does.
public class RemoteControl
{
    private ICommand? _command;

    public void SetCommand(ICommand command) => _command = command;

    public void PressButton()
    {
        if (_command is null)
        {
            Console.WriteLine("  [RemoteControl] No command set.");
            return;
        }

        _command.Execute();
    }
}
