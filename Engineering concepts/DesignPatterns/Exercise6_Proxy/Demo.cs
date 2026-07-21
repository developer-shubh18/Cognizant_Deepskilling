namespace EngineeringConcepts.DesignPatterns.Exercise6_Proxy;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 6: Proxy Pattern ==");

        IImage image = new ProxyImage("vacation-photo.jpg");

        Console.WriteLine("First call to Display() (should load from remote server):");
        image.Display();

        Console.WriteLine("\nSecond call to Display() (should use the cached image):");
        image.Display();

        Console.WriteLine();
    }
}
