namespace EngineeringConcepts.DesignPatterns.Exercise5_Decorator;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 5: Decorator Pattern ==");

        // Base: email only
        INotifier emailOnly = new EmailNotifier();
        Console.WriteLine("Email only:");
        emailOnly.Send("Your order has shipped.");

        // Layered: email + SMS + Slack, all triggered from a single Send() call
        INotifier fullyDecorated = new SlackNotifierDecorator(
            new SmsNotifierDecorator(
                new EmailNotifier()));

        Console.WriteLine("\nEmail + SMS + Slack:");
        fullyDecorated.Send("Your order has been delivered.");

        Console.WriteLine();
    }
}
