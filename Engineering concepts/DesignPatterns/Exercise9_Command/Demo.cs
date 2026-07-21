namespace EngineeringConcepts.DesignPatterns.Exercise9_Command;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 9: Command Pattern ==");

        var livingRoomLight = new Light("Living Room");
        var remote = new RemoteControl();

        remote.SetCommand(new LightOnCommand(livingRoomLight));
        remote.PressButton();

        remote.SetCommand(new LightOffCommand(livingRoomLight));
        remote.PressButton();

        Console.WriteLine();
    }
}
