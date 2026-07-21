namespace EngineeringConcepts.DesignPatterns.Exercise4_Adapter;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 4: Adapter Pattern ==");

        IPaymentProcessor[] processors =
        {
            new PayPalAdapter(new PayPalGateway()),
            new StripeAdapter(new StripeGateway())
        };

        foreach (var processor in processors)
            processor.ProcessPayment(49.99m);

        Console.WriteLine();
    }
}
